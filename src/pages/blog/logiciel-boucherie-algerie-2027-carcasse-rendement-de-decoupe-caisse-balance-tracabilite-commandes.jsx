import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-boucherie-algerie-2027-carcasse-rendement-de-decoupe-caisse-balance-tracabilite-commandes.mjs';

const SLUG = 'logiciel-boucherie-algerie-2027-carcasse-rendement-de-decoupe-caisse-balance-tracabilite-commandes';
const FIGURES = ['balance', 'rendement', 'etiquette', 'trace', 'commandes'];
const DATE = '2026-12-23';
const I = (x) => '\u2066' + x + '\u2069';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listSuperette: '/logiciels-superette-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listCom: '/logiciels-gestion-commerciale-algerie/',
  listResto: '/logiciels-restaurant-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  superette: '/blog/logiciel-superette-supermarche-algerie-2027-caisse-hors-ligne-code-barres-balance-dlc-marge-cloture/',
  agro: '/blog/logiciel-agroalimentaire-algerie-2027-tracabilite-des-lots-de-la-matiere-a-la-palette-rappel-rendement-controles-qualite-dlc-erp-production/',
  haccp: '/blog/logiciel-haccp-algerie-2027-application-mobile-releves-de-temperature-tracabilite-nettoyage/',
  boulangerie: '/blog/logiciel-boulangerie-patisserie-algerie-2027-production-du-jour-invendus-ruptures-commandes-de-gateaux-acompte-cout-de-revient-recette/',
  traiteur: '/blog/logiciel-traiteur-algerie-2027-devis-par-convive-fiches-techniques-bons-de-production-acomptes/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  b2b: '/blog/portail-de-commande-b2b-grossiste-algerie-2027-detaillants-commandent-eux-memes-prix-credit-heure-limite/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  stock: '/blog/stock-faux-dans-l-application-algerie-2027-journal-de-mouvements-reservations-inventaire-tournant-multi-depots-hors-ligne-ce-qu-on-construit/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel boucherie · Réception de la carcasse et lot, séance de découpe et bilan de poids, fiche de découpe de la boutique, rendement par séance et par fournisseur, haché et préparations, balance, étiquette et caisse sans réseau, traçabilité dans les deux sens, comptes des restaurants, commandes des jours chargés, application pour les clients, deux boutiques et une chambre froide, tableau du patron · Algérie · 2027',
    title: 'Logiciel boucherie en Algérie (2027) : de la carcasse aux morceaux, rendement de découpe, caisse et balance, traçabilité et commandes, et comment il est construit',
    dek: 'Logiciel boucherie en Algérie : ce que fait un logiciel de gestion de boucherie quand une carcasse entre et que trente morceaux sortent, quand personne ne peut dire jeudi si celle de lundi a rapporté quelque chose, quand deux carcasses du même poids n’ont pas donné le même poids à vendre, quand la balance imprime une étiquette que la caisse retape à la main, et quand on a promis plus d’épaules que les agneaux n’en ont. La réception, le poids d’arrivée et le lot ; la séance de découpe et son bilan de poids ; la fiche de découpe de la boutique ; le rendement par séance et par fournisseur ; le haché, les saucisses et les pièces marinées ; la balance, l’étiquette et la caisse, même sans réseau ; la traçabilité dans les deux sens ; les comptes des restaurants et des traiteurs ; les commandes des jours chargés, morceau par morceau ; l’application boucherie pour les clients ; deux boutiques et une chambre froide ; le tableau du patron ; la reprise du cahier ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Logiciel boucherie', 'Logiciel gestion boucherie', 'Logiciel caisse boucherie', 'Logiciel traçabilité boucherie', 'Application boucherie', 'Rendement de découpe', 'Balance connectée à la caisse', 'Étiquette et lot', 'Commandes de viande', 'Chambre froide'],
    intro: [
      `**Logiciel boucherie : c’est un outil qui suit la viande de la carcasse reçue jusqu’à l’étiquette vendue, en kilos.** Il note ce qui entre (le fournisseur, le poids, un numéro de lot) ; il pèse chaque séance de découpe et vérifie que tout le poids se retrouve, en morceaux, en haché, en os, en gras et en perte au froid ; il dit ce que chaque carcasse a vraiment donné à vendre ; il relie la balance, l’étiquette et la caisse ; il tient les comptes des restaurants ; et il ne laisse promettre, avant un jour chargé, que les morceaux qui existent.`,
      `Cette page s’adresse au patron d’une boucherie en Algérie : une boutique, ou deux ou trois avec une chambre froide commune ; de la viande rouge, de la volaille, du haché et des préparations ; des clients au comptoir, et des restaurants ou des traiteurs qui prennent à compte. Vous avez peut-être cherché « logiciel boucherie », « logiciel gestion boucherie », « logiciel caisse boucherie », « logiciel traçabilité boucherie » ou « application boucherie ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne donne aucun conseil d’hygiène, de température, de conservation, d’abattage ni de santé animale, et aucun avis religieux ; elle ne dit pas ce qu’une loi, une règle ou une administration demande à une boucherie, et un logiciel ne rend personne conforme. La fiscalité, la facturation, la comptabilité, la paie et les prix de la viande ne sont pas traités ici. Elle ne donne aucun montant. Tous les poids, tous les rendements et tous les comptes des exemples et des dessins sont des exemples construits : aucun n’est un repère du métier. Ce qui compte, ce sont les pesées de votre boutique.`,
    ],
    sections: [
      { heading: 'Huit scènes d’une boucherie, construites pour l’exemple', body: [
        `Voici une boucherie construite pour l’exemple : deux boutiques, une chambre froide, quatre bouchers, un cahier, et une caisse qui ne sait qu’additionner. Tout est inventé ; ce sont des exemples construits, les fournisseurs s’appellent Fournisseur 1 ou Fournisseur 2, les clients Restaurant A ou Restaurant B.`,
      ], list: [
        `**La carcasse de lundi.** Elle est entrée lundi, elle est vendue jeudi. A-t-elle rapporté quelque chose ? Le cahier dit ce qu’elle pesait ; la caisse dit ce qui a été encaissé dans la semaine. Entre les deux, rien.`,
        `**Le même poids, pas la même viande.** Deux demi-carcasses de 120 kg, deux fournisseurs, la même semaine. L’une a donné 90 kg à vendre, l’autre 84. Personne ne l’a remarqué, parce que personne ne l’a pesé.`,
        `**L’étiquette retapée.** La balance imprime 1,250 kg. À la caisse, quelqu’un lit l’étiquette et tape les chiffres. Un samedi, 1,250 devient 1,520.`,
        `**La page du restaurant.** Restaurant A prend de la viande chaque matin, « sur le cahier ». À la fin du mois, la page du 12 est tachée, celle du 13 a disparu.`,
        `**Quarante épaules, six agneaux.** La semaine avant l’Aïd, trois personnes prennent des commandes, chacune sur sa feuille. On a promis 40 épaules. Six agneaux en ont 12.`,
        `**Le haché de jeudi.** Un client appelle avec une question sur un haché. Il a été fait avec des morceaux de deux carcasses ; lesquelles, personne ne le sait plus.`,
        `**La boutique d’en face.** La deuxième boutique demande deux caisses de viande par téléphone. Elles partent dans un coffre de voiture. Le soir, il manque 30 kg quelque part, et chacun a raison.`,
        `**Le bon couteau est absent.** Le boucher le plus habile est en congé une semaine. Les parures augmentent. On le sent, on ne peut pas le montrer.`,
      ], after: [
        `Dans ces huit scènes, le métier n’est pas en cause. Ce qui manque, c’est un endroit où ce qui entre et ce qui sort se regardent. Un commerce ordinaire achète un article et vend le même ; un boucher achète une carcasse et vend trente morceaux au poids. C’est autour de cette différence qu’un logiciel de boucherie se construit.`,
      ] },
      { heading: 'Ce que tient un logiciel de gestion de boucherie, et comment il est construit', body: [
        `En une page, voici ce que tient l’outil. Chaque ligne est développée plus bas.`,
      ], list: [
        `**La réception :** le fournisseur, l’espèce, le poids à l’arrivée, le document qui accompagne la viande, un numéro de lot.`,
        `**La séance de découpe :** ce qui entre sur la table, chaque morceau pesé, et un écart à expliquer avant de fermer.`,
        `**Le rendement :** les kilos à vendre pour 100 kg reçus, par séance et par fournisseur.`,
        `**Les transformations :** le haché, les saucisses, les pièces marinées, chacun avec ses lots d’origine.`,
        `**La vente :** la balance, l’étiquette et la caisse, avec le lot, même quand le réseau tombe.`,
        `**La traçabilité :** d’une étiquette à sa carcasse, et d’une carcasse à toutes ses étiquettes.`,
        `**Les clients :** les comptes des restaurants, les commandes des jours chargés, et si vous le voulez, une application.`,
        `**Les boutiques :** les transferts pesés au départ et à l’arrivée, et le tableau du patron, en comptes et en kilos.`,
      ], after: [
        `**Comment il est construit :** un écran tactile au poste de découpe ; un autre au comptoir, relié à la balance et à l’imprimante d’étiquettes ; un écran web pour le bureau ; un téléphone pour les livraisons ; une seule base de données, où le stock est une suite de pesées signées, et non un chiffre que l’on corrige ; vos morceaux et vos fiches de découpe en réglages, pas en code.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il sait transformer une carcasse en morceaux comme vous le faites. Un logiciel fait pour votre boucherie se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'La réception : un poids, un document, un numéro de lot', body: [
        `Tout commence à la porte. Si le poids d’arrivée n’est pas noté au moment où la viande entre, aucun calcul ne tient ensuite.`,
      ], list: [
        `**Le fournisseur se choisit dans une liste,** l’espèce et la forme aussi : demi-carcasse, quartier, agneau entier, volaille en caisse.`,
        `**Le poids vient de la balance** quand elle est reliée, sinon il se tape ; le logiciel garde lequel des deux.`,
        `**Le poids annoncé et le poids pesé** se rangent côte à côte. S’ils diffèrent, la différence est écrite le jour même, avec le nom de la personne qui a pesé.`,
        `**Le document qui accompagne la viande** se photographie ; son numéro se saisit. Le logiciel les garde ; il ne dit pas quels documents il vous faut.`,
        `**Le numéro de lot est créé par la boutique :** dans nos exemples, L-0405 est entré le 05/04. Une étiquette solide se colle ou s’accroche, et ce numéro suit la viande jusqu’au comptoir.`,
      ], after: [
        `**Et en chambre froide ?** Une carcasse suspendue peut perdre du poids entre l’arrivée et la découpe. Si la boutique le souhaite, une pesée par jour suffit à le voir : 120 kg lundi, 118 kg jeudi, dans l’exemple. Ces 2 kg ont alors un nom, la perte au froid, et ne passent plus pour une erreur de découpe. Le logiciel enregistre des poids ; il ne dit ni combien de temps garder une viande, ni à quelle température. Les relevés de température ont leur propre page : [logiciel HACCP](${L.haccp}).`,
      ] },
      { heading: 'La séance de découpe : ce qui entre doit se retrouver', body: [
        `Une séance de découpe est la page centrale du logiciel. Elle s’ouvre sur un lot, elle a une personne, un poids de départ, et elle se ferme quand le poids est retrouvé : les morceaux à vendre, le haché et les parures, les os et le gras, la perte au froid. Ce qui reste est l’écart.`,
        `**Faites varier le poids des os et du gras : la balance penche du côté de ce qui manque, et la séance peut, ou ne peut pas, être fermée. Essayez 34 kg, puis 37.**`,
      ], visual: 'balance', after: [
        `Dans l’exemple, 120 kg reçus donnent 68 kg de morceaux, 16 kg de haché et de parures, 34 kg d’os et de gras et 2 kg perdus au froid : 68 + 16 + 34 + 2 = 120. Ces poids sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**La séance s’ouvre sur un lot :** on lit son étiquette, on pose la pièce, le poids de départ s’enregistre.`,
        `**Chaque bac passe sur la balance reliée :** le boucher touche l’image du morceau, le poids s’ajoute tout seul, le contenant est déduit.`,
        `**Le poids restant s’affiche en grand,** et il baisse à chaque pesée. C’est le seul chiffre à surveiller.`,
        `**Une pesée ne s’efface pas,** elle s’annule : le poids annulé, la personne et l’heure restent visibles.`,
        `**L’écart se compare à votre seuil** (1 kg dans l’exemple). Au-dessus, la séance reste ouverte, ou se ferme avec un motif écrit et un nom.`,
        `**Un poids en trop compte autant qu’un poids manquant :** un bac pesé deux fois fausse le stock aussi sûrement qu’un bac oublié.`,
        `**Une séance peut s’arrêter et reprendre :** la moitié ce matin, l’autre demain, avec le poids remis au froid entre les deux.`,
      ] },
      { heading: 'La fiche de découpe : vos morceaux, vos noms, votre façon', body: [
        `Deux boucheries de la même rue peuvent ne pas couper de la même manière, ni donner les mêmes noms aux morceaux. Le logiciel n’a donc pas de découpe à lui. Il lit votre fiche.`,
      ], list: [
        `**Une fiche par forme reçue :** la demi-carcasse, le quartier, l’agneau entier, le poulet. Elle liste les morceaux qui peuvent en sortir.`,
        `**Des noms à vous,** en arabe et en français, avec une photo prise dans votre boutique.`,
        `**Des pièces qui se comptent** en plus du poids : dans l’exemple, un agneau donne 2 épaules, 2 gigots, 2 carrés de côtes et 1 collier. C’est ce compte qui sert aux commandes.`,
        `**Des poids attendus tirés de vos séances passées,** affichés à côté des poids du jour, comme un repère et non comme un ordre.`,
        `**Des versions :** si vous changez de découpe en mai, les séances d’avril gardent la fiche d’avril.`,
        `**Des choix qui s’excluent :** une épaule vendue entière n’est plus une épaule pour le haché. La fiche connaît ces croisements.`,
      ], after: [
        `Cette fiche s’écrit avec le boucher, sur une vraie pièce, pendant une vraie séance. C’est la partie du projet que personne d’autre ne peut faire à votre place.`,
      ] },
      { heading: 'Le rendement : ce que chaque carcasse a vraiment donné', body: [
        `Une fois les séances pesées, une question ancienne trouve une réponse : sur 100 kg reçus, combien de kilos à vendre ? Le logiciel le compte par séance, par fournisseur, par espèce et par période, et compare la boutique à elle-même.`,
        `**Le dessin accroche huit séances construites pour l’exemple à un rail : plus l’étiquette est haute, plus il y a de viande à vendre. En bas, les deux demi-carcasses de 120 kg de la même semaine.**`,
      ], visual: 'rendement', after: [
        `Dans l’exemple, Fournisseur 1 donne 330 kg vendables sur 440 kg reçus, soit 75 kg pour 100 ; Fournisseur 2, 329 kg sur 470, soit 70 pour 100. **Ces nombres sont inventés et ne disent rien des vraies carcasses :** seules vos pesées comptent.`,
        `**Le logiciel montre l’écart, il n’en donne pas la cause.** Une séance plus basse peut tenir à l’animal, au parage demandé par un client, à la main qui coupe, ou à un bac oublié. On ouvre la séance, on regarde, on en parle. Les séances se lisent aussi par personne, pour organiser le travail et former, pas pour noter quelqu’un sur une seule journée. Avant de discuter avec un fournisseur, plusieurs séances valent mieux qu’une.`,
      ] },
      { heading: 'Haché, saucisses, pièces marinées : un nouveau lot, avec ses origines', body: [
        `Le haché est l’endroit où une traçabilité tenue de mémoire se perd : plusieurs morceaux entrent, un seul produit sort. Dans le logiciel, une transformation est une petite séance, avec des lots qui entrent et un lot qui naît.`,
      ], list: [
        `**On lit les étiquettes de ce qui entre :** 16 kg du lot L-0405 et 8 kg du lot L-0404, dans l’exemple.`,
        `**Le stock de départ baisse d’autant,** et le nouveau lot H-0408 naît avec 24 kg et ses deux origines.`,
        `**Une recette de la boutique** peut proposer les ingrédients ajoutés, avec leurs propres lots si vous les suivez. Le poids final se pèse ; il ne se devine pas.`,
        `**Une préparation faite à la demande** au comptoir se note en deux touches : le client choisit la pièce, elle est hachée devant lui, l’étiquette garde le lot de la pièce.`,
        `**Une pièce marinée** garde le lien avec sa pièce d’origine, même si elle change de nom et de bac.`,
        `**La date portée sur le lot est celle que la boutique fixe ;** le logiciel la rappelle, il ne la calcule pas à votre place.`,
      ], after: [
        `Une production plus grande, avec des palettes et des rappels de lots, relève d’une autre page : [logiciel agroalimentaire](${L.agro}).`,
      ] },
      { heading: 'La balance, l’étiquette et la caisse : trois appareils, une seule pesée', body: [
        `Au comptoir, un poids lu une fois ne devrait pas être tapé une deuxième fois. L’étiquette porte le morceau, le poids, le lot et la date d’emballage ; la caisse la lit, et la ligne est écrite.`,
        `**Le dessin suit un morceau de 1,250 kg, de la balance à la caisse, ouvre les treize chiffres de son code-barres, et montre trois façons de relier une balance.**`,
      ], visual: 'etiquette', after: [
        `**Peut-on relier votre balance ? Cela dépend de son modèle,** et cela se vérifie avant de signer le périmètre, sur l’appareil lui-même. Trois cas, puis deux précautions.`,
      ], ordered: [
        `**La balance a un protocole documenté :** le logiciel lui envoie les articles et reçoit les pesées. C’est la liaison la plus complète.`,
        `**La balance a un port série ou réseau :** le logiciel lit le poids affiché, et c’est lui qui imprime l’étiquette, avec le lot.`,
        `**La balance n’offre que ses étiquettes :** la caisse lit alors un code-barres qui contient l’article et le poids, ou l’article et le montant selon son réglage. Le format change d’un modèle à l’autre ; il se lit sur une vraie étiquette.`,
        `**Le lot demande sa propre place :** dans l’exemple, les treize chiffres sont pris par le préfixe, l’article, le poids et la clé de contrôle. Le lot passe par un second code, ou par un numéro d’étiquette que le logiciel connaît.`,
        `**Si aucun chemin n’existe,** mieux vaut le savoir au début : on change de balance, ou on accepte une saisie, et cela s’écrit.`,
      ] },
      { heading: 'Au comptoir : une caisse qui continue sans réseau, une liste de prix à un seul endroit', body: [
        `Le samedi matin, la file ne se soucie pas du réseau. La vente au comptoir se fait donc sur place, et se synchronise ensuite.`,
      ], list: [
        `**Le poste garde sur lui** les articles, les prix du jour, les lots ouverts et les comptes clients. Il vend, imprime et note, puis envoie quand le réseau revient, chaque ticket une seule fois.`,
        `**Le lot se choisit rarement :** quand un bac est mis en vitrine, on lit son étiquette, et les ventes de ce morceau le suivent jusqu’au bac suivant.`,
        `**La liste des prix du jour se change à un seul endroit,** pour toutes les boutiques, avec la personne et l’heure. La balance reçoit les nouveaux prix si sa liaison le permet ; sinon, le logiciel affiche la liste de ce qui reste à changer à la main.`,
        `**Un prix modifié au comptoir ou une ligne annulée** demande un motif, et reste visible.`,
        `**Ce qui sort sans être vendu** (un morceau repris pour le haché, une pièce écartée) se pèse aussi, avec sa raison.`,
      ], after: [
        `Vendre sans réseau, lire des codes-barres et clôturer une caisse sont expliqués en détail dans [logiciel de supérette](${L.superette}) et dans [application hors ligne et synchronisation](${L.horsligne}). L’impression elle-même a sa page : [tickets et étiquettes depuis une application](${L.imprimer}).`,
      ] },
      { heading: 'La traçabilité : la même question, posée dans les deux sens', body: [
        `Il y a deux questions, et un cahier répond mal aux deux. La première part de l’étiquette : d’où vient cette viande ? La seconde part de la carcasse : où est-elle allée ?`,
        `**Choisissez d’où part la question : le dessin allume le chemin dans les lots du 08/04/2027, construits pour l’exemple, et compte ce qu’il trouve.**`,
      ], visual: 'trace', after: [
        `**De l’étiquette vers la carcasse,** le chemin peut se dédoubler : un haché a deux origines. **De la carcasse vers les étiquettes,** il s’élargit : le lot L-0405 touche 68 kg de morceaux, mais aussi les 24 kg du haché entier, parce qu’on ne peut plus y séparer ses 16 kg. Les 34 kg d’os et de gras et les 2 kg perdus au froid de la même séance ne sont pas dessinés ; leur sortie est notée dans la séance.`,
        `Au comptoir, le logiciel connaît les étiquettes vendues, pas les personnes : un client de passage reste sans nom. Les restaurants, eux, sont connus par leurs bons de livraison. **Cette page décrit ce que l’outil retrouve ; elle ne dit pas ce qu’une règle demande,** ni ce qu’il faut faire d’un lot. La décision revient à la boutique et à ses interlocuteurs.`,
      ] },
      { heading: 'Restaurants et traiteurs : la fin de la page tachée', body: [
        `Un client en compte prend de la viande presque chaque matin et règle plus tard. Entre les deux, il faut que les deux côtés gardent la même liste.`,
      ], list: [
        `**La commande de la veille** arrive par téléphone, par message ou par un lien, et se range au même endroit : le morceau, la préparation, le poids voulu, l’heure.`,
        `**Le bon de livraison se fait depuis les pesées,** pas depuis la commande : 10 kg demandés, 10,4 kg pesés, 10,4 kg écrits, avec le lot.`,
        `**La signature se prend sur un téléphone** à la livraison, avec le nom de la personne qui reçoit. Un refus partiel se note tout de suite, avec le poids repris.`,
        `**Le relevé du client** réunit ses bons sur une période ; il s’envoie en document, en arabe ou en français, et chaque ligne renvoie à un bon signé.`,
        `**Les prix convenus avec un client** sont à lui : ils s’appliquent à ses bons sans être tapés.`,
        `**Une limite ou un rappel** se fixe par client ; le logiciel prévient, le patron décide.`,
      ], after: [
        `Quand ces clients sont nombreux et veulent commander eux-mêmes : [portail de commande pour professionnels](${L.b2b}). Côté traiteur, la préparation d’un événement est décrite dans [logiciel traiteur](${L.traiteur}). La facture et ses règles sortent du cadre de cette page.`,
      ] },
      { heading: 'Ramadan, Aïd, mariages : promettre morceau par morceau', body: [
        `Une commande de quarante épaules ne se compare pas à un stock en kilos. Elle se compare à des agneaux, et chaque agneau n’a que deux épaules. La fiche de découpe fait ce calcul pendant que le client est encore au téléphone.`,
        `**Faites varier le nombre d’agneaux attendus : chaque case est une pièce demandée, pleine si elle est promise, en pointillés si elle attend. Essayez 6, puis 20.**`,
      ], visual: 'commandes', after: [
        `Avec 6 agneaux, 12 épaules sont promises et 28 attendent. Avec 20, toutes les commandes passent, mais il reste 14 gigots, 26 carrés et 11 colliers à vendre : la même fiche dit ce qui manque et ce qui restera. Commandes et fiche sont inventées. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une promesse réserve une pièce,** sur un animal attendu ou déjà en chambre froide. Deux vendeurs ne peuvent pas promettre la même, même s’ils prennent les commandes en même temps.`,
        `**Au-delà, la commande passe en liste d’attente,** avec son rang et son heure, et le client l’apprend tout de suite. On peut aussi lui proposer un autre morceau, libre celui-là.`,
        `**Si l’arrivage change,** les commandes concernées se voient en une liste, par ordre d’inscription, avec les numéros à appeler.`,
        `**Les retraits ont des créneaux,** avec un nombre de commandes par créneau que vous fixez.`,
        `**La liste de préparation du matin** regroupe les pièces par morceau, puis par client ; chaque paquet préparé reçoit son étiquette et son nom.`,
        `**Un acompte est un état de la commande :** demandé, reçu, rendu. Le logiciel le garde à côté des pièces promises.`,
        `**Après la fête,** les comptes restent : combien de demandes par morceau, combien d’attente, combien de retraits manqués. L’année suivante commence avec cela.`,
      ] },
      { heading: 'L’application boucherie : ce que fait le téléphone du client', body: [
        `Une application boucherie n’est pas une boutique en ligne ordinaire, parce que personne ne peut couper exactement un kilo. Le client commande un poids voulu ; il est servi à un poids réel. Toute l’application tient dans l’écart entre les deux.`,
      ], preOrdered: [
        `**Choisir le morceau,** avec sa photo et le nom qu’on lui donne chez vous, en arabe ou en français. Ce qui n’est plus disponible ne se propose pas.`,
        `**Dire la préparation :** entier, en tranches et de quelle épaisseur, en cubes, haché, désossé, avec ou sans os à part, en combien de paquets.`,
        `**Indiquer le poids voulu,** et la marge acceptée, par exemple 200 g en plus ou en moins.`,
        `**Choisir le retrait ou la livraison,** avec un créneau encore libre.`,
        `**Recevoir le poids réel après la pesée :** « demandé 2 kg, pesé 2,100 kg ». Si le poids sort de la marge, le client accepte ou refuse avant l’emballage.`,
        `**Suivre sa commande :** reçue, en préparation, prête, remise ; et recommander en une touche ce qu’il prend d’habitude.`,
      ], after: [
        `**Côté boutique,** les commandes de l’application tombent dans la même liste que celles du téléphone, et prennent sur les mêmes pièces : une épaule promise sur l’écran d’un client ne l’est plus au comptoir. La livraison à domicile ajoute une tournée, une adresse et un livreur.`,
        `**Faut-il commencer par là ?** Rarement. Une application qui promet des morceaux que personne ne compte crée des déceptions plus vite qu’un cahier. Elle vient quand les séances et les étiquettes tiennent. Un simple lien de commande, sans rien à installer, peut servir de première étape. Pour l’application elle-même : [applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Deux boutiques, une chambre froide : le transfert se pèse deux fois', body: [
        `Quand la viande change de boutique, elle change de responsable. Un appel téléphonique ne laisse pas de trace ; un transfert, si.`,
      ], list: [
        `**La boutique demande** sur son écran : quels morceaux, combien de kilos, pour quand.`,
        `**La chambre froide pèse au départ,** lit les lots, et imprime une liste pour le véhicule.`,
        `**La boutique pèse à l’arrivée.** Envoyé 30 kg, reçu 29,6 kg : la différence est écrite sur le transfert, avec deux noms, et non découverte à la fin du mois.`,
        `**Entre les deux, la viande est « en route » :** elle n’est ni dans un stock, ni dans l’autre, et le logiciel le dit.`,
        `**Un retour** suit le même chemin, dans l’autre sens.`,
        `**Chaque boutique voit le stock de l’autre** sans l’appeler, si vous l’autorisez.`,
      ], after: [
        `Pourquoi un stock devient faux, et comment une suite de mouvements l’évite : [le stock faux dans l’application](${L.stock}).`,
      ] },
      { heading: 'Des gants, des mains mouillées, deux langues : l’écran du poste de découpe', body: [
        `Un écran pensé pour un bureau ne tient pas une matinée à côté d’un billot. Celui-ci se dessine sur place, avec les personnes qui coupent.`,
      ], list: [
        `**De très gros boutons, une image par morceau,** et assez d’espace entre deux touches pour un doigt ganté.`,
        `**Deux touches par pesée :** le morceau, puis valider. Le poids vient de la balance.`,
        `**Une pédale ou un bouton extérieur** peut valider sans toucher l’écran, si vous le souhaitez.`,
        `**Un appareil protégé des éclaboussures,** fixé au mur ou sur un bras, choisi avec vous et essayé avec vos gants.`,
        `**L’arabe et le français** se changent d’une touche, au nom de la personne qui travaille.`,
        `**Une erreur se rattrape** depuis le même écran, sans appeler le bureau.`,
        `**Si l’écran tombe en panne,** une feuille prévue à l’avance prend le relais, et ses pesées se saisissent ensuite avec la mention « reprise ».`,
      ], after: [
        `L’essai qui compte est simple : une vraie séance, un samedi, sans que personne du projet n’explique rien.`,
      ] },
      { heading: 'Rôles, journal, et ce que le patron voit le matin', body: [
        `Le patron n’a pas à relire chaque pesée. Il a besoin de savoir, en une minute, où regarder aujourd’hui.`,
      ], list: [
        `**Le tableau, en comptes et en kilos :** les séances ouvertes, les écarts sans explication, les lots proches de la date fixée par la boutique, les commandes à préparer, les transferts pas encore reçus, les relevés de clients pas encore envoyés.`,
        `**Chaque nombre s’ouvre** sur la liste qui le compose.`,
        `**Des rôles :** le boucher voit ses séances ; le comptoir, la vente et les commandes ; le livreur, ses bons ; le patron, tout, y compris les prix d’achat.`,
        `**Un compte par personne,** ouvert par un code court ou un badge au poste de découpe, fermé le jour de son départ.`,
        `**Un journal** garde qui a changé un prix, annulé une pesée, fermé une séance avec un écart ou modifié une fiche, avec la valeur d’avant et l’heure.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Reprendre le cahier et le tableur', body: [
        `Un cahier de boucherie contient trois choses utiles : des noms de clients, des soldes, et des habitudes. Les trois se reprennent, mais pas de la même façon.`,
      ], preOrdered: [
        `**Les listes d’abord :** les morceaux, les fournisseurs, les clients en compte, depuis le tableur ou depuis la caisse actuelle si elle sait exporter.`,
        `**Les soldes des clients,** à une date choisie, relus avec chacun d’eux avant d’être inscrits.`,
        `**Le stock réel,** pesé un soir après la fermeture : c’est le point de départ. Les anciens lots reçoivent un numéro « avant reprise ».`,
        `**Pas d’historique inventé :** les carcasses d’avant n’ont pas été pesées en séance, elles n’auront pas de rendement. Le premier vrai chiffre arrive avec la première séance.`,
        `**Le cahier reste sur l’étagère,** en lecture, et cesse de se remplir le jour convenu.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : proposer, jamais peser', body: [
        `L’IA ne remplace ni la balance, ni l’œil du boucher. Elle peut préparer deux ou trois choses, qu’une personne confirme.`,
      ], list: [
        `**Proposer les morceaux à préparer** pour demain, d’après vos ventes passées, le jour de la semaine et les commandes déjà prises. Le boucher garde ou corrige.`,
        `**Lire le document du fournisseur** sur une photo : le numéro, la date, le poids annoncé sont proposés, à comparer au papier.`,
        `**Ranger une commande reçue en message** (« 3 kg de haché et une épaule coupée en quatre pour vendredi ») en lignes à valider.`,
        `**Répondre depuis vos données :** « quelles séances de mars ont eu plus de 1 kg d’écart ? » ; la réponse renvoie aux séances.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que vos prix et vos clients ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle,** et une proposition est utile seulement quand les pesées existent depuis quelques mois.`,
      ], after: [
        `Ce que fait Symloop dans ce domaine, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). D’autres usages, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Par où commencer : la séance d’abord, le reste ensuite', body: [
        `Une boucherie ne ferme pas une semaine pour changer d’outil. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Avant tout, essayer la balance :** un essai sur place pour savoir laquelle des trois liaisons est possible.`,
        `**Une première version :** la réception, le lot, la séance de découpe avec son écart, et le rendement. Une seule espèce, un seul poste, la grande boutique.`,
        `**Ensuite :** l’étiquette avec son lot, et la vente au comptoir.`,
        `**Puis :** le haché et les préparations, la traçabilité dans les deux sens, les comptes des restaurants.`,
        `**Avant le prochain jour chargé :** les commandes morceau par morceau, essayées sur un week-end ordinaire.`,
        `**Plus tard :** la deuxième boutique, l’application des clients, l’IA.`,
      ], after: [
        `**Ce qui peut attendre sans dommage :** les points de fidélité, les graphiques, la livraison à domicile. **Ce qui ne peut pas attendre :** une pesée au départ et une à l’arrivée. Sans elles, tout le reste décore un cahier.`,
      ] },
      { heading: 'Les meilleurs logiciels de boucherie : comment comparer, sans classement', body: [
        `Quel est le meilleur logiciel de boucherie, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de votre balance, de votre découpe et de vos clients.`,
        `**Un produit prêt à l’emploi suffit** s’il sait ouvrir une carcasse en morceaux avec votre fiche, s’il parle à votre balance, s’il vend sans réseau, si vos équipes l’utilisent en arabe et en français, et si vous récupérez vos données le jour où vous changez. **Un logiciel construit pour vous a du sens** quand votre découpe ne rentre pas dans le produit, quand deux boutiques partagent une chambre froide, quand les restaurants pèsent autant que le comptoir, quand les jours chargés se jouent à la pièce, ou quand vous voulez une application au nom de votre entreprise. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels de supérette en Algérie](${L.listSuperette})`,
        `[Logiciels de gestion de stock en Algérie](${L.listStock})`,
        `[Logiciels de gestion commerciale en Algérie](${L.listCom})`,
        `[Logiciels de restaurant en Algérie](${L.listResto})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de boucherie : elles situent les outils voisins et les sociétés qui construisent des logiciels. Pour juger un produit ou un prestataire, neuf questions à poser devant l’écran.`,
      ], ordered: [
        `**Montrez-moi une carcasse qui devient des morceaux.** Si la démonstration commence par un code-barres, ce n’est pas un logiciel de boucherie.`,
        `**Oubliez un bac exprès :** que dit le logiciel au moment de fermer la séance ?`,
        `**Branchez ma balance,** la mienne, pas celle de la démonstration.`,
        `**Faites un haché avec deux carcasses,** puis donnez-moi l’étiquette : d’où vient-il ?`,
        `**Partez de la carcasse :** où est-elle allée, en combien d’étiquettes et de bons ?`,
        `**Coupez le réseau** et vendez trois morceaux.`,
        `**Promettez quarante épaules** avec six agneaux.`,
        `**Donnez l’écran à mon boucher,** avec ses gants, en arabe.`,
        `**À qui appartiennent les données, le code et les comptes,** et comment récupère-t-on tout ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre boucherie', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour une boucherie, Symloop part de votre table de découpe et de votre balance : la réception et le lot, la séance et son écart, votre fiche de découpe, le rendement, l’étiquette et la caisse, la traçabilité, les comptes des restaurants, les commandes à la pièce, l’application des clients et le tableau du patron. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes au nom de votre entreprise.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit l’écran du poste de découpe, la caisse, l’application des clients et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de boucherie Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre boutique. Les écrans, les appareils reliés, les rôles, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure pour votre boucherie, une application mobile pour vos clients, ou un outil commun à plusieurs boutiques et à une chambre froide. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de boutiques et de postes de découpe, le modèle de votre balance (une photo de sa plaque suffit), et la dernière carcasse dont vous n’avez pas su dire ce qu’elle a donné. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de boucherie ?', a: `C’est un outil qui suit la viande en kilos, de la carcasse à l’étiquette : la réception et le lot, la séance de découpe et son bilan de poids, le rendement, le haché et les préparations, la balance, l’étiquette et la caisse, la traçabilité, les comptes des restaurants, les commandes et les transferts entre boutiques. On le cherche aussi sous les noms de logiciel gestion boucherie, logiciel caisse boucherie, logiciel traçabilité boucherie ou application boucherie.` },
        { q: 'Une caisse ordinaire ne suffit-elle pas à une boucherie ?', a: `Une caisse sait vendre un article acheté tel quel. Elle ne sait pas qu’une demi-carcasse de 120 kg est devenue des morceaux, du haché et des os. Si vous achetez votre viande déjà découpée et emballée, une bonne caisse reliée à une balance peut suffire : [logiciel de supérette](${L.superette}). Si vous découpez vous-même, il vous faut la séance de découpe.` },
        { q: 'Comment calculer le rendement d’une carcasse ?', a: `En pesant ce qui entre et tout ce qui sort. Dans l’exemple de la page, 120 kg reçus donnent 68 kg de morceaux et 16 kg de haché et de parures, soit 84 kg à vendre : 70 kg pour 100 kg reçus. Ce sont des nombres inventés. Votre repère est la suite de vos propres séances, pas un chiffre lu sur une page.` },
        { q: 'Que faire quand le poids ne se retrouve pas ?', a: `Le chercher le jour même, tant que les bacs sont sur la table. Le logiciel garde la séance ouverte si l’écart dépasse le seuil que vous avez choisi ; il signale aussi un poids en trop, souvent un bac pesé deux fois. Une séance peut se fermer avec un écart, mais avec un motif et un nom.` },
        { q: 'Peut-on relier la balance que j’ai déjà ?', a: `Cela dépend du modèle. Certaines ont un protocole documenté, d’autres un port série ou réseau qui donne le poids, d’autres seulement des étiquettes à code-barres que la caisse peut lire. On l’essaie sur votre appareil avant de signer le périmètre, et le résultat s’écrit.` },
        { q: 'Le logiciel fonctionne-t-il quand internet tombe ?', a: `Oui, s’il est construit pour cela : le poste garde les articles, les prix et les lots, vend et pèse sur place, puis envoie tout quand le réseau revient. Demandez à couper le réseau pendant la démonstration.` },
        { q: 'Comment retrouver la carcasse d’un haché ?', a: `Par son lot. Quand le haché est fait, on lit les étiquettes de ce qui entre ; le nouveau lot garde ses origines. Dans l’exemple, le haché H-0408 vient de deux carcasses, 16 kg de l’une et 8 kg de l’autre. Dans l’autre sens, la carcasse L-0405 mène à 71 étiquettes, 3 bons de livraison et 9 kg en stock.` },
        { q: 'Comment prendre les commandes de l’Aïd sans trop promettre ?', a: `En réservant des pièces, pas des kilos. La fiche de découpe dit combien d’épaules ou de gigots donne chaque agneau attendu ; chaque promesse en retire une, et la suite passe en liste d’attente. Dans l’exemple, 6 agneaux permettent 12 épaules sur 40 demandées ; il en faudrait 20 pour toutes.` },
        { q: 'Que fait une application boucherie pour les clients ?', a: `Le client choisit le morceau, la préparation et le poids voulu, puis un créneau de retrait ou de livraison. Après la pesée, il reçoit le poids réel, et on lui demande son accord si ce poids sort de la marge convenue. Les commandes prennent sur les mêmes pièces que celles du comptoir. C’est une option, à ajouter quand le reste tient.` },
        { q: 'Comment gérer les comptes des restaurants ?', a: `Un bon de livraison fait depuis les pesées, signé sur un téléphone, avec le poids réel et le lot ; puis un relevé qui réunit les bons d’une période. Les deux côtés regardent la même liste. Les règles de facturation ne sont pas traitées sur cette page.` },
        { q: 'Un logiciel met-il ma boucherie en règle ?', a: `Non. Un logiciel garde des poids, des lots, des dates et des noms, et les retrouve vite. Il ne dit pas ce qu’une règle d’hygiène, une loi ou une administration demande, et il ne rend personne conforme. Pour cela, adressez-vous aux services et aux professionnels concernés.` },
        { q: 'Qui peut développer un logiciel de boucherie en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre boutique se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec la liaison à la balance, la deuxième boutique, l’application des clients et l’IA ; il diminue quand la première version se limite à la réception, à la séance de découpe et au rendement. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Un boucher achète une carcasse et vend trente morceaux : c’est entre les deux que tout se joue.' },
      { after: 11, text: 'Une épaule promise se compte sur un agneau, pas sur un stock en kilos.' },
    ],
    cta: { eyebrow: 'Votre logiciel de boucherie', title: 'Parlons de votre découpe, de votre balance et de vos commandes', body: 'Envoyez trois lignes : le nombre de boutiques et de postes de découpe, le modèle de votre balance, et la dernière carcasse dont vous n’avez pas su dire ce qu’elle a donné. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: L.superette, kind: 'Supérette', name: 'Supérette et supermarché : caisse hors ligne, balance, clôture' },
      { href: L.agro, kind: 'Agroalimentaire', name: 'Traçabilité des lots, de la matière à la palette' },
      { href: L.haccp, kind: 'HACCP', name: 'Application HACCP : relevés de température, traçabilité, nettoyage' },
      { href: L.traiteur, kind: 'Traiteur', name: 'Logiciel traiteur : devis par convive, bons de production' },
      { href: L.boulangerie, kind: 'Boulangerie', name: 'Boulangerie-pâtisserie : production du jour, invendus, commandes' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },
  en: {
    kind: 'Butcher shop software · Carcass receiving and lot, cutting session and weight balance, the shop’s own cutting sheet, yield per session and per supplier, mince and preparations, scale, label and till without a network, traceability both ways, restaurant accounts, orders for busy days, customer app, two shops and one cold room, owner’s dashboard · Algeria · 2027',
    title: 'Butcher shop software in Algeria (2027): from carcass to cuts, cutting yield, till and scale, traceability and orders, and how it is built',
    dek: 'Butcher shop software in Algeria: what it does when one carcass comes in and thirty cuts go out, when nobody can say on Thursday whether Monday’s carcass earned anything, when two carcasses of the same weight did not give the same weight to sell, when the scale prints a label that the till has typed in again by hand, and when more shoulders have been promised than the lambs have. Receiving, the weight on arrival and the lot; the cutting session and its weight balance; the shop’s own cutting sheet; yield per session and per supplier; mince, sausages and marinated pieces; the scale, the label and the till, even without a network; traceability both ways; restaurant and caterer accounts; orders for busy days, cut by cut; the customer app; two shops and one cold room; the owner’s dashboard; taking over the notebook; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['Butcher shop software', 'Butcher management software', 'Butcher till software', 'Meat traceability software', 'Butcher shop app', 'Cutting yield', 'Scale connected to the till', 'Label and lot', 'Meat orders', 'Cold room'],
    intro: [
      `**Butcher shop software is a tool that follows meat from the carcass received to the label sold, in kilograms.** It records what comes in (the supplier, the weight, a lot number); it weighs each cutting session and checks that all the weight is found again, in cuts, mince, bones, fat and drying loss; it tells you what each carcass really gave you to sell; it connects the scale, the label and the till; it keeps the restaurants’ accounts; and before a busy day it only lets you promise cuts that exist.`,
      `This page is for the owner of a butcher’s shop in Algeria: one shop, or two or three with a shared cold room; red meat, poultry, mince and preparations; customers at the counter, and restaurants or caterers who buy on account. You may have searched in French for « logiciel boucherie », « logiciel gestion boucherie », « logiciel caisse boucherie », « logiciel traçabilité boucherie » or « application boucherie ». The page explains what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only about software.** It gives no advice on hygiene, temperature, storage time, slaughter or animal health, and no religious opinion; it does not say what a law, a rule or an authority asks of a butcher’s shop, and software does not make anyone compliant. Tax, invoicing, accounting, payroll and meat prices are not covered here. It gives no amounts of money. Every weight, every yield and every count in the examples and the drawings is a constructed example: none is a benchmark for the trade. What matters is what your own shop weighs.`,
    ],
    sections: [
      { heading: 'Eight scenes from a butcher’s shop, constructed for the example', body: [
        `Here is a butcher’s business constructed for the example: two shops, one cold room, four butchers, a notebook, and a till that can only add up. Everything is invented; these are constructed examples, the suppliers are called Supplier 1 or Supplier 2, and the customers Restaurant A or Restaurant B.`,
      ], list: [
        `**Monday’s carcass.** It came in on Monday and it is sold by Thursday. Did it earn anything? The notebook says what it weighed; the till says what was taken during the week. Between the two, nothing.`,
        `**The same weight, not the same meat.** Two half-carcasses of 120 kg, two suppliers, the same week. One gave 90 kg to sell, the other 84. Nobody noticed, because nobody weighed it.`,
        `**The label typed again.** The scale prints 1.250 kg. At the till, someone reads the label and types the figures. One Saturday, 1.250 becomes 1.520.`,
        `**The restaurant’s page.** Restaurant A takes meat every morning, “on the notebook”. At the end of the month, the page for the 12th is stained and the one for the 13th is gone.`,
        `**Forty shoulders, six lambs.** The week before Eid, three people take orders, each on their own sheet. Forty shoulders have been promised. Six lambs have twelve.`,
        `**Thursday’s mince.** A customer calls with a question about some mince. It was made with pieces from two carcasses; nobody remembers which ones.`,
        `**The shop across town.** The second shop asks for two crates of meat by phone. They leave in the boot of a car. In the evening 30 kg are missing somewhere, and everyone is right.`,
        `**The best knife is away.** The most skilled butcher is on leave for a week. Trimmings go up. You can feel it; you cannot show it.`,
      ], after: [
        `In these eight scenes, the craft is not the problem. What is missing is one place where what comes in and what goes out can be compared. An ordinary shop buys an item and sells the same item; a butcher buys a carcass and sells thirty cuts by weight. Butcher shop software is built around that difference.`,
      ] },
      { heading: 'What butcher management software holds, and how it is built', body: [
        `Here is what the tool holds, on one page. Each line is developed further down.`,
      ], list: [
        `**Receiving:** the supplier, the species, the weight on arrival, the document that comes with the meat, a lot number.`,
        `**The cutting session:** what goes onto the table, each cut weighed, and a gap to explain before closing.`,
        `**Yield:** the kilograms to sell for every 100 kg received, per session and per supplier.`,
        `**Transformations:** mince, sausages and marinated pieces, each with the lots it came from.`,
        `**Selling:** the scale, the label and the till, with the lot, even when the network goes down.`,
        `**Traceability:** from a label to its carcass, and from a carcass to all its labels.`,
        `**Customers:** restaurant accounts, orders for busy days and, if you want one, an app.`,
        `**Shops:** transfers weighed on departure and on arrival, and the owner’s dashboard, in counts and kilograms.`,
      ], after: [
        `**How it is built:** a touch screen at the cutting station; another at the counter, connected to the scale and the label printer; a web screen for the office; a phone for deliveries; a single database, where stock is a series of signed weighings and not a figure someone corrects; your cuts and your cutting sheets as settings, not as code.`,
        `**Who can build it in Algeria?** A ready-made product is right for you if it can turn a carcass into cuts the way you do. Software made for your own shop is a request for a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, without any ranking.`,
      ] },
      { heading: 'Receiving: a weight, a document, a lot number', body: [
        `Everything starts at the door. If the arrival weight is not written down when the meat comes in, no later calculation holds.`,
      ], list: [
        `**The supplier is chosen from a list,** and so are the species and the form: half-carcass, quarter, whole lamb, crated poultry.`,
        `**The weight comes from the scale** when it is connected, otherwise it is typed in; the software keeps a note of which.`,
        `**The announced weight and the measured weight** sit side by side. If they differ, the difference is written down the same day, with the name of the person who weighed.`,
        `**The document that comes with the meat** is photographed, and its number is entered. The software keeps them; it does not say which documents you need.`,
        `**The lot number is created by the shop:** in our examples, L-0405 came in on 05/04. A sturdy tag is stuck or hung on, and that number follows the meat to the counter.`,
      ], after: [
        `**And in the cold room?** A hanging carcass can lose weight between arrival and cutting. If the shop wishes, one weighing a day is enough to see it: 120 kg on Monday, 118 kg on Thursday, in the example. Those 2 kg then have a name, drying loss, and no longer look like a cutting mistake. The software records weights; it does not say how long to keep meat, or at what temperature. Temperature readings have their own page: [HACCP software](${L.haccp}).`,
      ] },
      { heading: 'The cutting session: what goes in has to be found again', body: [
        `A cutting session is the central page of the software. It opens on a lot, it has a person and a starting weight, and it closes when the weight has been found: the cuts to sell, the mince and trimmings, the bones and fat, the drying loss. What remains is the gap.`,
        `**Change the weight of bones and fat: the balance tips towards what is missing, and the session can, or cannot, be closed. Try 34 kg, then 37.**`,
      ], visual: 'balance', after: [
        `In the example, 120 kg received give 68 kg of cuts, 16 kg of mince and trimmings, 34 kg of bones and fat and 2 kg of drying loss: 68 + 16 + 34 + 2 = 120. These weights are invented. Here is how this part is built.`,
      ], ordered: [
        `**The session opens on a lot:** you read its tag, put the piece on the scale, and the starting weight is recorded.`,
        `**Each tray goes on the connected scale:** the butcher touches the picture of the cut, the weight is added by itself, the container is deducted.`,
        `**The remaining weight is shown in large figures,** and it goes down with each weighing. It is the only number to watch.`,
        `**A weighing is never erased,** it is cancelled: the cancelled weight, the person and the time stay visible.`,
        `**The gap is compared with your threshold** (1 kg in the example). Above it, the session stays open, or closes with a written reason and a name.`,
        `**Too much weight matters as much as missing weight:** a tray weighed twice distorts the stock as surely as a forgotten one.`,
        `**A session can stop and start again:** half this morning, the rest tomorrow, with the weight put back in the cold room in between.`,
      ] },
      { heading: 'The cutting sheet: your cuts, your names, your way', body: [
        `Two butcher’s shops on the same street may not cut in the same way, or use the same names. So the software has no cutting method of its own. It reads your sheet.`,
      ], list: [
        `**One sheet for each form received:** half-carcass, quarter, whole lamb, chicken. It lists the cuts that can come out of it.`,
        `**Names of your own,** in Arabic and in French, with a photo taken in your shop.`,
        `**Pieces that are counted** as well as weighed: in the example, one lamb gives 2 shoulders, 2 legs, 2 racks and 1 neck. That count is what orders use.`,
        `**Expected weights taken from your past sessions,** shown next to today’s weights, as a reference and not as an instruction.`,
        `**Versions:** if you change the way you cut in May, April’s sessions keep April’s sheet.`,
        `**Choices that exclude each other:** a shoulder sold whole is no longer a shoulder for mince. The sheet knows these overlaps.`,
      ], after: [
        `This sheet is written with the butcher, on a real piece, during a real session. It is the part of the project nobody else can do for you.`,
      ] },
      { heading: 'Yield: what each carcass really gave', body: [
        `Once sessions are weighed, an old question gets an answer: out of 100 kg received, how many kilograms can be sold? The software counts it per session, per supplier, per species and per period, and compares the shop with itself.`,
        `**The drawing hangs eight sessions, constructed for the example, on a rail: the higher the tag, the more meat there is to sell. Below, the two 120 kg half-carcasses from the same week.**`,
      ], visual: 'rendement', after: [
        `In the example, Supplier 1 gives 330 kg saleable out of 440 kg received, that is 75 kg per 100; Supplier 2 gives 329 kg out of 470, that is 70 per 100. **These numbers are invented and say nothing about real carcasses:** only your own weighings count.`,
        `**The software shows the difference; it does not give the cause.** A lower session may come from the animal, from trimming a customer asked for, from the hand that cuts, or from a forgotten tray. You open the session, look, and talk about it. Sessions can also be read by person, to organise the work and to train, not to grade someone on a single day. Before you raise it with a supplier, several sessions are worth more than one.`,
      ] },
      { heading: 'Mince, sausages, marinated pieces: a new lot, with its origins', body: [
        `Mince is where traceability kept in someone’s head gets lost: several pieces go in, a single product comes out. In the software, a transformation is a small session, with lots that go in and a lot that is born.`,
      ], list: [
        `**The labels of what goes in are read:** 16 kg from lot L-0405 and 8 kg from lot L-0404, in the example.`,
        `**The source stock goes down by the same weight,** and the new lot H-0408 is born with 24 kg and its two origins.`,
        `**A shop recipe** can suggest the added ingredients, with their own lots if you track them. The final weight is measured; it is not guessed.`,
        `**A preparation made on request** at the counter takes two taps: the customer chooses the piece, it is minced in front of them, and the label keeps the lot of that piece.`,
        `**A marinated piece** keeps its link with the original piece, even if its name and its tray change.`,
        `**The date on the lot is the one the shop sets;** the software reminds you of it, it does not work it out for you.`,
      ], after: [
        `Larger production, with pallets and lot recalls, belongs to another page: [food production software](${L.agro}).`,
      ] },
      { heading: 'Scale, label and till: three devices, one weighing', body: [
        `At the counter, a weight that has been read once should not be typed a second time. The label carries the cut, the weight, the lot and the packing date; the till reads it, and the line is written.`,
        `**The drawing follows a piece of 1.250 kg from the scale to the till, opens up the thirteen digits of its barcode, and shows three ways to connect a scale.**`,
      ], visual: 'etiquette', after: [
        `**Can your scale be connected? It depends on the model,** and it is checked before the scope is signed, on the device itself. Three cases, then two precautions.`,
      ], ordered: [
        `**The scale has a documented protocol:** the software sends it the articles and receives the weighings. This is the most complete connection.`,
        `**The scale has a serial or network port:** the software reads the weight displayed, and it is the software that prints the label, with the lot.`,
        `**The scale only offers its labels:** the till then reads a barcode that contains the article and the weight, or the article and the amount, depending on how it is set. The format changes from one model to another; it is read from a real label.`,
        `**The lot needs its own place:** in the example, the thirteen digits are taken by the prefix, the article, the weight and the check digit. The lot goes into a second code, or behind a label number that the software knows.`,
        `**If no route exists,** it is better to know at the start: you change the scale, or you accept typing the weight, and that is written down.`,
      ] },
      { heading: 'At the counter: a till that keeps going without a network, one price list in one place', body: [
        `On Saturday morning, the queue does not care about the network. So a counter sale is made on the spot, and synchronised afterwards.`,
      ], list: [
        `**The station keeps with it** the articles, the day’s prices, the open lots and the customer accounts. It sells, prints and records, then sends when the network returns, each receipt once only.`,
        `**The lot rarely has to be chosen:** when a tray goes into the display, its label is read, and sales of that cut follow it until the next tray.`,
        `**The day’s price list is changed in one place,** for all the shops, with the person and the time. The scale receives the new prices if its connection allows it; otherwise the software shows the list of what still has to be changed by hand.`,
        `**A price changed at the counter or a cancelled line** needs a reason, and stays visible.`,
        `**What leaves without being sold** (a piece taken back for mince, a piece set aside) is weighed too, with its reason.`,
      ], after: [
        `Selling without a network, reading barcodes and closing a till are explained in detail in [mini-market software](${L.superette}) and in [offline apps and synchronisation](${L.horsligne}). Printing has its own page: [receipts and labels from an application](${L.imprimer}).`,
      ] },
      { heading: 'Traceability: the same question, asked both ways', body: [
        `There are two questions, and a notebook answers both badly. The first starts from the label: where does this meat come from? The second starts from the carcass: where did it go?`,
        `**Choose where the question starts: the drawing lights up the path through the lots of 08/04/2027, constructed for the example, and counts what it finds.**`,
      ], visual: 'trace', after: [
        `**From the label back to the carcass,** the path can split: a mince has two origins. **From the carcass forward to the labels,** it widens: lot L-0405 touches 68 kg of cuts, but also the whole 24 kg of mince, because its 16 kg can no longer be separated there. The 34 kg of bones and fat and the 2 kg of drying loss from the same session are not drawn; where they went is noted in the session.`,
        `At the counter, the software knows the labels sold, not the people: a passing customer stays nameless. Restaurants, on the other hand, are known through their delivery notes. **This page describes what the tool can find; it does not say what a rule requires,** or what should be done with a lot. That decision belongs to the shop and the people it deals with.`,
      ] },
      { heading: 'Restaurants and caterers: the end of the stained page', body: [
        `An account customer takes meat almost every morning and pays later. In between, both sides need to keep the same list.`,
      ], list: [
        `**The order for the next day** comes by phone, by message or through a link, and lands in the same place: the cut, the preparation, the weight wanted, the time.`,
        `**The delivery note is made from the weighings,** not from the order: 10 kg asked for, 10.4 kg weighed, 10.4 kg written, with the lot.`,
        `**The signature is taken on a phone** at delivery, with the name of the person receiving. A partial refusal is recorded on the spot, with the weight taken back.`,
        `**The customer’s statement** gathers their notes over a period; it is sent as a document, in Arabic or in French, and each line leads to a signed note.`,
        `**Prices agreed with a customer** are theirs: they apply to that customer’s notes without being typed.`,
        `**A limit or a reminder** is set per customer; the software warns, the owner decides.`,
      ], after: [
        `When these customers are numerous and want to order by themselves: [ordering portal for business customers](${L.b2b}). On the caterer’s side, preparing an event is described in [catering software](${L.traiteur}). The invoice and its rules are outside the scope of this page.`,
      ] },
      { heading: 'Ramadan, Eid, weddings: promising cut by cut', body: [
        `An order for forty shoulders cannot be compared with a stock in kilograms. It is compared with lambs, and each lamb has only two shoulders. The cutting sheet does this calculation while the customer is still on the phone.`,
        `**Change the number of lambs expected: each box is a piece asked for, filled if it is promised, dotted if it is waiting. Try 6, then 20.**`,
      ], visual: 'commandes', after: [
        `With 6 lambs, 12 shoulders are promised and 28 are waiting. With 20, every order goes through, but 14 legs, 26 racks and 11 necks are left to sell: the same sheet says what is missing and what will be left. The orders and the sheet are invented. Here is how this part is built.`,
      ], ordered: [
        `**A promise reserves a piece,** on an animal that is expected or already in the cold room. Two sellers cannot promise the same one, even if they take orders at the same moment.`,
        `**Beyond that, the order goes onto a waiting list,** with its place and its time, and the customer is told straight away. They can also be offered another cut that is still free.`,
        `**If the delivery changes,** the orders concerned appear in one list, in the order they were taken, with the numbers to call.`,
        `**Pick-ups have time slots,** with a number of orders per slot that you set.`,
        `**The morning preparation list** groups the pieces by cut, then by customer; each packet prepared gets its label and its name.`,
        `**A deposit is a state of the order:** requested, received, returned. The software keeps it beside the pieces promised.`,
        `**After the holiday,** the counts remain: how many requests per cut, how many waiting, how many pick-ups missed. The following year starts with that.`,
      ] },
      { heading: 'The butcher shop app: what the customer’s phone does', body: [
        `A butcher shop app is not an ordinary online shop, because nobody can cut exactly one kilogram. The customer orders a weight they want; they are served a real weight. The whole app lives in the gap between the two.`,
      ], preOrdered: [
        `**Choose the cut,** with its photo and the name you use in your shop, in Arabic or in French. What is no longer available is not offered.`,
        `**Say how to prepare it:** whole, sliced and how thick, diced, minced, boned, with or without the bones on the side, in how many packets.`,
        `**Give the weight wanted,** and the margin accepted, for example 200 g more or less.`,
        `**Choose pick-up or delivery,** with a slot that is still free.`,
        `**Receive the real weight after weighing:** “asked for 2 kg, weighed 2.100 kg”. If the weight is outside the margin, the customer accepts or refuses before packing.`,
        `**Follow the order:** received, being prepared, ready, handed over; and reorder the usual in one tap.`,
      ], after: [
        `**On the shop’s side,** orders from the app land in the same list as orders by phone, and draw on the same pieces: a shoulder promised on a customer’s screen can no longer be promised at the counter. Home delivery adds a round, an address and a driver.`,
        `**Should you start there?** Rarely. An app that promises cuts nobody counts creates disappointment faster than a notebook does. It comes once sessions and labels hold. A simple ordering link, with nothing to install, can serve as a first step. For the app itself: [mobile applications](${L.mobile}).`,
      ] },
      { heading: 'Two shops, one cold room: a transfer is weighed twice', body: [
        `When meat changes shop, someone else becomes responsible for it. A phone call leaves no trace; a transfer does.`,
      ], list: [
        `**The shop asks** on its screen: which cuts, how many kilograms, for when.`,
        `**The cold room weighs on departure,** reads the lots, and prints a list for the vehicle.`,
        `**The shop weighs on arrival.** 30 kg sent, 29.6 kg received: the difference is written on the transfer, with two names, and not discovered at the end of the month.`,
        `**In between, the meat is “on its way”:** it is in neither stock, and the software says so.`,
        `**A return** follows the same path, the other way.`,
        `**Each shop sees the other’s stock** without calling, if you allow it.`,
      ], after: [
        `Why a stock figure becomes wrong, and how a series of movements prevents it: [wrong stock in the application](${L.stock}).`,
      ] },
      { heading: 'Gloves, wet hands, two languages: the screen at the cutting station', body: [
        `A screen designed for an office does not survive a morning beside a chopping block. This one is designed on site, with the people who cut.`,
      ], list: [
        `**Very large buttons, one picture per cut,** and enough space between two buttons for a gloved finger.`,
        `**Two taps per weighing:** the cut, then confirm. The weight comes from the scale.`,
        `**A pedal or an external button** can confirm without touching the screen, if you wish.`,
        `**A device protected from splashes,** fixed to the wall or on an arm, chosen with you and tried with your gloves.`,
        `**Arabic and French** switch with one tap, according to the person working.`,
        `**A mistake is put right** from the same screen, without calling the office.`,
        `**If the screen breaks down,** a sheet prepared in advance takes over, and its weighings are entered afterwards, marked “entered later”.`,
      ], after: [
        `The test that counts is simple: a real session, on a Saturday, with nobody from the project explaining anything.`,
      ] },
      { heading: 'Roles, the log, and what the owner sees in the morning', body: [
        `The owner does not need to read every weighing. They need to know, in one minute, where to look today.`,
      ], list: [
        `**The dashboard, in counts and kilograms:** open sessions, unexplained gaps, lots close to the date set by the shop, orders to prepare, transfers not yet received, customer statements not yet sent.`,
        `**Each number opens** onto the list behind it.`,
        `**Roles:** the butcher sees their sessions; the counter, sales and orders; the driver, their notes; the owner, everything, including purchase prices.`,
        `**One account per person,** opened with a short code or a badge at the cutting station, closed on the day they leave.`,
        `**A log** keeps who changed a price, cancelled a weighing, closed a session with a gap or modified a sheet, with the previous value and the time.`,
      ], after: [
        `The technical detail: [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'Taking over the notebook and the spreadsheet', body: [
        `A butcher’s notebook holds three useful things: customers’ names, balances, and habits. All three can be taken over, but not in the same way.`,
      ], preOrdered: [
        `**Lists first:** cuts, suppliers and account customers, from the spreadsheet or from the current till if it can export.`,
        `**Customers’ balances,** at a chosen date, read over with each of them before they are entered.`,
        `**The real stock,** weighed one evening after closing: this is the starting point. Older lots receive a “before takeover” number.`,
        `**No invented history:** earlier carcasses were not weighed in sessions, so they will have no yield. The first true figure comes with the first session.`,
        `**The notebook stays on the shelf,** for reading, and stops being filled in on the agreed day.`,
      ], after: [
        `The technical detail: [moving Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: suggesting, never weighing', body: [
        `AI replaces neither the scale nor the butcher’s eye. It can prepare a few things, which a person confirms.`,
      ], list: [
        `**Suggesting the cuts to prepare** for tomorrow, from your past sales, the day of the week and the orders already taken. The butcher keeps or corrects.`,
        `**Reading the supplier’s document** from a photo: the number, the date and the announced weight are suggested, to be compared with the paper.`,
        `**Sorting an order received by message** (“3 kg of mince and a shoulder cut in four for Friday”) into lines to confirm.`,
        `**Answering from your data:** “which sessions in March had a gap of more than 1 kg?”; the answer links to the sessions.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that your prices and your customers are not sent to a public AI service.`,
        `**This part is optional,** and a suggestion is only useful once there are a few months of weighings.`,
      ], after: [
        `What Symloop does in this field, including deploying a private model: [artificial intelligence](${L.ai}). Other uses, with their limits: [adding AI to an application](${L.ia}).`,
      ] },
      { heading: 'Where to start: the session first, the rest afterwards', body: [
        `A butcher’s shop does not close for a week to change tools. Here is an order that holds.`,
      ], preOrdered: [
        `**Before anything else, try the scale:** a test on site to find out which of the three connections is possible.`,
        `**A first version:** receiving, the lot, the cutting session with its gap, and the yield. One species, one station, the larger shop.`,
        `**Next:** the label with its lot, and the counter sale.`,
        `**Then:** mince and preparations, traceability both ways, restaurant accounts.`,
        `**Before the next busy day:** orders cut by cut, tried on an ordinary weekend.`,
        `**Later:** the second shop, the customer app, AI.`,
      ], after: [
        `**What can wait without harm:** loyalty points, charts, home delivery. **What cannot wait:** one weighing at the start and one at the end. Without them, everything else decorates a notebook.`,
      ] },
      { heading: 'The best butcher shop software: how to compare, without a ranking', body: [
        `Which is the best butcher shop software, and which company can develop one in Algeria? We rank nobody and name no product: the answer depends on your scale, your way of cutting and your customers.`,
        `**A ready-made product is enough** if it can open a carcass into cuts with your sheet, if it talks to your scale, if it sells without a network, if your teams use it in Arabic and in French, and if you can take your data back the day you change. **Software built for you makes sense** when your way of cutting does not fit the product, when two shops share a cold room, when restaurants weigh as much as the counter, when busy days are won piece by piece, or when you want an app in your company’s name. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Mini-market software in Algeria](${L.listSuperette})`,
        `[Stock management software in Algeria](${L.listStock})`,
        `[Business management software in Algeria](${L.listCom})`,
        `[Restaurant software in Algeria](${L.listResto})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Best software development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of butcher shop software: they show the neighbouring tools and the companies that build software. To judge a product or a provider, nine questions to ask in front of the screen.`,
      ], ordered: [
        `**Show me a carcass becoming cuts.** If the demonstration starts with a barcode, it is not butcher shop software.`,
        `**Forget a tray on purpose:** what does the software say when you close the session?`,
        `**Connect my scale,** mine, not the one used in the demonstration.`,
        `**Make mince from two carcasses,** then hand me the label: where does it come from?`,
        `**Start from the carcass:** where did it go, in how many labels and notes?`,
        `**Cut the network** and sell three pieces.`,
        `**Promise forty shoulders** with six lambs.`,
        `**Give the screen to my butcher,** with their gloves on, in Arabic.`,
        `**Who owns the data, the code and the accounts,** and how do we take everything back?`,
      ] },
      { heading: 'Symloop: a company to build your butcher shop software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a butcher’s shop, Symloop starts from your cutting table and your scale: receiving and the lot, the session and its gap, your cutting sheet, the yield, the label and the till, traceability, restaurant accounts, orders by the piece, the customer app and the owner’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your company’s name.** The code, the hosting and the app store accounts are opened in your company’s name. The software belongs to you, and you stay free to change provider.`,
        `**Web, mobile and AI in the same team.** The same team builds the cutting station screen, the till, the customer app and the AI assistance. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop butcher shop software: this page describes what would be built for your shop. The screens, the connected devices, the roles, the hosting and the launch are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software built for your butcher’s shop, a mobile app for your customers, or one tool shared by several shops and a cold room. If a ready-made product already follows the way you work, start with that.`,
        `For the details: [custom software and web platforms](${L.soft}), [mobile applications](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when working with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of shops and cutting stations, the model of your scale (a photo of its plate will do), and the last carcass for which you could not say what it gave. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is butcher shop software?', a: `It is a tool that follows meat in kilograms, from the carcass to the label: receiving and the lot, the cutting session and its weight balance, the yield, mince and preparations, the scale, the label and the till, traceability, restaurant accounts, orders and transfers between shops. People in Algeria also search for it in French as logiciel boucherie, logiciel gestion boucherie, logiciel caisse boucherie, logiciel traçabilité boucherie or application boucherie.` },
        { q: 'Is an ordinary till not enough for a butcher’s shop?', a: `A till can sell an item bought as it is. It does not know that a 120 kg half-carcass has become cuts, mince and bones. If you buy your meat already cut and packed, a good till connected to a scale may be enough: [mini-market software](${L.superette}). If you do the cutting yourself, you need the cutting session.` },
        { q: 'How do you calculate the yield of a carcass?', a: `By weighing what comes in and everything that goes out. In this page’s example, 120 kg received give 68 kg of cuts and 16 kg of mince and trimmings, so 84 kg to sell: 70 kg per 100 kg received. These numbers are invented. Your reference is the series of your own sessions, not a figure read on a page.` },
        { q: 'What if the weight cannot be found?', a: `Look for it the same day, while the trays are still on the table. The software keeps the session open if the gap is above the threshold you chose; it also flags too much weight, which can be a tray weighed twice. A session can be closed with a gap, but with a reason and a name.` },
        { q: 'Can the scale I already have be connected?', a: `It depends on the model. Some have a documented protocol, others a serial or network port that gives the weight, others only barcode labels that the till can read. It is tried on your device before the scope is signed, and the result is written down.` },
        { q: 'Does the software work when the internet goes down?', a: `Yes, if it is built for it: the station keeps the articles, the prices and the lots, sells and weighs on the spot, then sends everything when the network returns. Ask to have the network cut during the demonstration.` },
        { q: 'How do you find the carcass behind a mince?', a: `Through its lot. When the mince is made, the labels of what goes in are read; the new lot keeps its origins. In the example, mince H-0408 comes from two carcasses, 16 kg from one and 8 kg from the other. The other way round, carcass L-0405 leads to 71 labels, 3 delivery notes and 9 kg in stock.` },
        { q: 'How can Eid orders be taken without promising too much?', a: `By reserving pieces, not kilograms. The cutting sheet says how many shoulders or legs each expected lamb gives; each promise takes one away, and the rest goes onto a waiting list. In the example, 6 lambs cover 12 shoulders out of 40 requested; it would take 20 to cover them all.` },
        { q: 'What does a butcher shop app do for customers?', a: `The customer chooses the cut, the preparation and the weight wanted, then a pick-up or delivery slot. After weighing, they receive the real weight, and are asked to agree if it is outside the agreed margin. Orders draw on the same pieces as the counter. It is an option, to be added once the rest holds.` },
        { q: 'How are restaurant accounts managed?', a: `With a delivery note made from the weighings, signed on a phone, with the real weight and the lot; then a statement that gathers the notes for a period. Both sides look at the same list. Invoicing rules are not covered on this page.` },
        { q: 'Does software make my butcher’s shop compliant?', a: `No. Software keeps weights, lots, dates and names, and finds them quickly. It does not say what a hygiene rule, a law or an authority requires, and it does not make anyone compliant. For that, speak to the services and professionals concerned.` },
        { q: 'Who can develop butcher shop software in Algeria, and how much does it cost?', a: `A ready-made product is requested from its publisher. Software made for your shop is requested from a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to contact for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the scale connection, the second shop, the customer app and AI; it shrinks when the first version is limited to receiving, the cutting session and the yield. The price is written before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'A butcher buys one carcass and sells thirty cuts: everything is decided between the two.' },
      { after: 11, text: 'A promised shoulder is counted on a lamb, not on a stock in kilograms.' },
    ],
    cta: { eyebrow: 'Your butcher shop software', title: 'Let us talk about your cutting, your scale and your orders', body: 'Send three lines: the number of shops and cutting stations, the model of your scale, and the last carcass for which you could not say what it gave. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Also read', items: [
      { href: L.superette, kind: 'Mini-market', name: 'Mini-market and supermarket: offline till, scale, closing' },
      { href: L.agro, kind: 'Food production', name: 'Lot traceability, from raw material to pallet' },
      { href: L.haccp, kind: 'HACCP', name: 'HACCP application: temperature readings, traceability, cleaning' },
      { href: L.traiteur, kind: 'Catering', name: 'Catering software: quotes per guest, production sheets' },
      { href: L.boulangerie, kind: 'Bakery', name: 'Bakery and pastry: daily production, unsold goods, orders' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },
  ar: {
    kind: `برنامج محل الجزارة · استلام الذبيحة والدفعة، وحصة التقطيع وميزان الأوزان، وجدول التقطيع الخاص بالمحل، والمردود لكل حصة ولكل مورّد، والمفروم والتحضيرات، والميزان والملصق والصندوق دون شبكة، والتتبّع في الاتجاهين، وحسابات المطاعم، وطلبات أيام الذروة، وتطبيق الزبائن، ومحلان وغرفة تبريد واحدة، ولوحة صاحب المحل · الجزائر · ${I('2027')}`,
    title: `برنامج محل الجزارة في الجزائر (2027): من الذبيحة إلى القطع، ومردود التقطيع، والصندوق والميزان، والتتبّع والطلبات، وكيف يُبنى`,
    dek: `برنامج محل الجزارة في الجزائر (${I('logiciel boucherie')}): ما يفعله البرنامج حين تدخل ذبيحة واحدة وتخرج ثلاثون قطعة، وحين لا يستطيع أحد أن يقول يوم الخميس هل ربح المحل شيئاً من ذبيحة الاثنين، وحين لا تعطي ذبيحتان بالوزن نفسه الوزن نفسه للبيع، وحين يطبع الميزان ملصقاً يُعاد كتابته باليد على الصندوق، وحين تُوعَد أكتاف أكثر ممّا في الخرفان. الاستلام والوزن عند الوصول والدفعة؛ وحصة التقطيع وميزان أوزانها؛ وجدول التقطيع الخاص بالمحل؛ والمردود لكل حصة ولكل مورّد؛ والمفروم والنقانق والقطع المتبّلة؛ والميزان والملصق والصندوق، حتى دون شبكة؛ والتتبّع في الاتجاهين؛ وحسابات المطاعم ومموّني الحفلات؛ وطلبات أيام الذروة، قطعة بقطعة؛ وتطبيق الزبائن؛ ومحلان وغرفة تبريد واحدة؛ ولوحة صاحب المحل؛ واسترجاع الدفتر؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I('2026')}`, readTime: `${I('22')} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج محل الجزارة', 'برنامج تسيير الجزارة', 'صندوق محل الجزارة', 'تتبّع اللحوم', 'تطبيق الجزارة', 'مردود التقطيع', 'ربط الميزان بالصندوق', 'الملصق والدفعة', 'طلبات اللحم', `${I('logiciel boucherie')}`],
    intro: [
      `**برنامج محل الجزارة، أو «${I('logiciel boucherie')}» كما يُبحث عنه، أداة تتبع اللحم من الذبيحة المستلَمة إلى الملصق المبيع، بالكيلوغرام.** يسجّل ما يدخل (المورّد، والوزن، ورقم الدفعة)؛ ويزن كل حصة تقطيع ويتحقّق من أن الوزن كله موجود، قطعاً ومفروماً وعظماً ودهناً ونقص تبريد؛ ويقول ما أعطته كل ذبيحة فعلاً للبيع؛ ويربط الميزان بالملصق وبالصندوق؛ ويمسك حسابات المطاعم؛ ولا يسمح قبل يوم الذروة إلا بوعد القطع الموجودة.`,
      `هذه الصفحة موجّهة إلى صاحب محل جزارة في الجزائر: محل واحد، أو محلان أو ثلاثة بغرفة تبريد مشتركة؛ لحوم حمراء، ودواجن، ومفروم، وتحضيرات؛ وزبائن في المحل، ومطاعم أو مموّنو حفلات يشترون بالحساب. ربما بحثتم عن «برنامج محل الجزارة» أو «تطبيق الجزارة»، أو بالفرنسية عن ${I('« logiciel boucherie »')} أو ${I('« logiciel gestion boucherie »')} أو ${I('« logiciel caisse boucherie »')} أو ${I('« logiciel traçabilité boucherie »')} أو ${I('« application boucherie »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** فهي لا تعطي أي نصيحة في النظافة أو الحرارة أو مدّة الحفظ أو الذبح أو صحة الحيوان، ولا أي رأي ديني؛ ولا تقول ما يطلبه قانون أو قاعدة أو إدارة من محل جزارة، والبرنامج لا يجعل أحداً مطابقاً للقواعد. والجباية، والفوترة، والمحاسبة، والأجور، وأسعار اللحم لا تتناولها هذه الصفحة. ولا تعطي أي مبلغ. وكل الأوزان والمردودات والأعداد في الأمثلة والرسوم أمثلة مركّبة: ليس فيها مرجع للمهنة. وما يهمّ هو ما يزنه محلكم.`,
    ],
    sections: [
      { heading: `ثمانية مشاهد من محل جزارة، مركّبة للمثال`, body: [
        `هذه جزارة مركّبة للمثال: محلان، وغرفة تبريد واحدة، وأربعة جزّارين، ودفتر، وصندوق لا يعرف إلا الجمع. كل شيء مخترَع؛ وهي أمثلة مركّبة، المورّدون فيها اسمهم المورّد ${I('1')} أو المورّد ${I('2')}، والزبائن المطعم أ أو المطعم ب.`,
      ], list: [
        `**ذبيحة الاثنين.** دخلت يوم الاثنين، وبيعت مع يوم الخميس. هل ربح المحل منها شيئاً؟ الدفتر يقول كم كانت تزن؛ والصندوق يقول ما قُبض خلال الأسبوع. وبينهما، لا شيء.`,
        `**الوزن نفسه، لا اللحم نفسه.** نصفا ذبيحة، كل واحد ${I('120')} كغ، من مورّدَين، في الأسبوع نفسه. أعطى أحدهما ${I('90')} كغ للبيع، والآخر ${I('84')} كغ. ولم ينتبه أحد، لأن أحداً لم يزن.`,
        `**الملصق المكتوب مرة ثانية.** يطبع الميزان ${I('1.250')} كغ. وعلى الصندوق، يقرأ أحدهم الملصق ويكتب الأرقام. وفي أحد أيام السبت، تصير ${I('1.250')} هي ${I('1.520')}.`,
        `**صفحة المطعم.** يأخذ المطعم أ اللحم كل صباح «على الدفتر». وفي آخر الشهر، صفحة يوم ${I('12')} ملطّخة، وصفحة يوم ${I('13')} اختفت.`,
        `**أربعون كتفاً، وستة خرفان.** في الأسبوع الذي يسبق العيد، يأخذ ثلاثة أشخاص الطلبات، كلٌّ على ورقته. وُعد الزبائن بـ${I('40')} كتفاً. وفي ستة خرفان ${I('12')} كتفاً.`,
        `**مفروم يوم الخميس.** يتّصل زبون بسؤال عن لحم مفروم. صُنع من قطع ذبيحتين؛ ولم يعد أحد يعرف أي ذبيحتين.`,
        `**المحل الثاني.** يطلب المحل الثاني حاويتَي لحم بالهاتف. تذهبان في صندوق سيارة. وفي المساء ينقص ${I('30')} كغ في مكان ما، وكلٌّ على حق.`,
        `**صاحب اليد الماهرة غائب.** أمهر الجزّارين في عطلة أسبوعاً. تزيد القصاصات. يُحَسّ ذلك، ولا يمكن إظهاره.`,
      ], after: [
        `في هذه المشاهد الثمانية، ليست المهنة هي المشكلة. ما ينقص هو مكان واحد يُقابَل فيه ما يدخل بما يخرج. المتجر العادي يشتري سلعة ويبيع السلعة نفسها؛ أما الجزار فيشتري ذبيحة ويبيع ثلاثين قطعة بالوزن. وحول هذا الفرق يُبنى برنامج محل الجزارة.`,
      ] },
      { heading: `ما الذي يحفظه برنامج تسيير الجزارة، وكيف يُبنى`, body: [
        `هذا ما تحفظه الأداة، في صفحة واحدة. وكل سطر مفصَّل أدناه.`,
      ], list: [
        `**الاستلام:** المورّد، ونوع اللحم، والوزن عند الوصول، والوثيقة المرافقة للحم، ورقم الدفعة.`,
        `**حصة التقطيع:** ما يوضع على الطاولة، وكل قطعة موزونة، وفارق يجب تفسيره قبل الإقفال.`,
        `**المردود:** الكيلوغرامات القابلة للبيع من كل ${I('100')} كغ مستلَمة، لكل حصة ولكل مورّد.`,
        `**التحويلات:** المفروم، والنقانق، والقطع المتبّلة، ولكلٍّ منها دفعاتها الأصلية.`,
        `**البيع:** الميزان والملصق والصندوق، مع الدفعة، حتى حين تنقطع الشبكة.`,
        `**التتبّع:** من الملصق إلى ذبيحته، ومن الذبيحة إلى كل ملصقاتها.`,
        `**الزبائن:** حسابات المطاعم، وطلبات أيام الذروة، وتطبيق إذا أردتم.`,
        `**المحلات:** تحويلات موزونة عند الانطلاق وعند الوصول، ولوحة صاحب المحل، بالأعداد والكيلوغرامات.`,
      ], after: [
        `**كيف يُبنى:** شاشة لمس عند مركز التقطيع؛ وأخرى في المحل، مربوطة بالميزان وبطابعة الملصقات؛ وشاشة ويب للمكتب؛ وهاتف للتوصيل؛ وقاعدة بيانات واحدة، المخزون فيها سلسلة أوزان موقَّعة لا رقم يُصحَّح؛ وقطعكم وجداول تقطيعكم في الإعدادات، لا في الكود.`,
        `**من يستطيع بناءه في الجزائر؟** المنتَج الجاهز يناسبكم إذا كان يعرف تحويل الذبيحة إلى قطع كما تفعلون. والبرنامج المصنوع لمحلكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: `الاستلام: وزن، ووثيقة، ورقم دفعة`, body: [
        `كل شيء يبدأ عند الباب. فإذا لم يُسجَّل وزن الوصول لحظة دخول اللحم، لا يصحّ أي حساب بعده.`,
      ], list: [
        `**يُختار المورّد من قائمة،** وكذلك النوع والشكل: نصف ذبيحة، أو ربع، أو خروف كامل، أو دواجن في حاويات.`,
        `**يأتي الوزن من الميزان** إذا كان مربوطاً، وإلا فيُكتب؛ ويحفظ البرنامج أي الطريقتين استُعملت.`,
        `**الوزن المعلَن والوزن المقيس** يوضعان جنباً إلى جنب. فإذا اختلفا، يُكتب الفارق في اليوم نفسه، باسم من وزن.`,
        `**الوثيقة المرافقة للحم** تُصوَّر، ويُدخَل رقمها. يحفظها البرنامج؛ ولا يقول أي الوثائق تلزمكم.`,
        `**رقم الدفعة ينشئه المحل:** في أمثلتنا، دخلت الدفعة ${I('L-0405')} يوم ${I('05/04')}. تُلصق بطاقة متينة أو تُعلَّق، ويتبع هذا الرقم اللحم حتى البيع.`,
      ], after: [
        `**وفي غرفة التبريد؟** الذبيحة المعلّقة يمكن أن تفقد من وزنها بين الوصول والتقطيع. وإذا رغب المحل، تكفي وزنة واحدة في اليوم لرؤية ذلك: ${I('120')} كغ يوم الاثنين، و${I('118')} كغ يوم الخميس، في المثال. فيصير لهذين الكيلوغرامين اسم، هو نقص التبريد، ولا يبدوان خطأً في التقطيع. البرنامج يسجّل أوزاناً؛ ولا يقول كم يُحفظ اللحم، ولا في أي حرارة. وقراءات الحرارة لها صفحتها الخاصة: [برنامج ${I('HACCP')}](${L.haccp}).`,
      ] },
      { heading: `حصة التقطيع: ما يدخل يجب أن يُعثَر عليه`, body: [
        `حصة التقطيع هي الصفحة المركزية في البرنامج. تُفتح على دفعة، ولها شخص ووزن بداية، وتُقفل حين يُعثَر على الوزن: القطع المعدّة للبيع، والمفروم والقصاصات، والعظم والدهن، ونقص التبريد. وما يبقى هو الفارق.`,
        `**غيّروا وزن العظم والدهن: يميل الميزان نحو ما ينقص، ويمكن إقفال الحصة أو لا يمكن. جرّبوا ${I('34')} كغ، ثم ${I('37')}.**`,
      ], visual: 'balance', after: [
        `في المثال، تعطي ${I('120')} كغ مستلَمة ${I('68')} كغ من القطع، و${I('16')} كغ من المفروم والقصاصات، و${I('34')} كغ من العظم والدهن، و${I('2')} كغ من نقص التبريد: ${I('68 + 16 + 34 + 2 = 120')}. وهذه أوزان مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**تُفتح الحصة على دفعة:** تُقرأ بطاقتها، وتوضع القطعة على الميزان، ويُسجَّل وزن البداية.`,
        `**كل حاوية تمرّ على الميزان المربوط:** يلمس الجزار صورة القطعة، فيُضاف الوزن وحده، ويُطرح وزن الوعاء.`,
        `**الوزن المتبقّي يظهر بأرقام كبيرة،** وينقص مع كل وزنة. وهو الرقم الوحيد الذي يجب مراقبته.`,
        `**الوزنة لا تُمحى،** بل تُلغى: ويبقى الوزن الملغى والشخص والساعة ظاهرين.`,
        `**يُقارَن الفارق بالحدّ الذي تختارونه** (${I('1')} كغ في المثال). وفوقه تبقى الحصة مفتوحة، أو تُقفل بسبب مكتوب واسم.`,
        `**الوزن الزائد مهمّ مثل الوزن الناقص:** حاوية وُزنت مرتين تُفسد المخزون كما تُفسده حاوية منسيّة.`,
        `**يمكن أن تتوقّف الحصة ثم تُستأنف:** النصف هذا الصباح، والباقي غداً، مع تسجيل الوزن المُعاد إلى التبريد بينهما.`,
      ] },
      { heading: `جدول التقطيع: قطعكم، وأسماؤكم، وطريقتكم`, body: [
        `محلا جزارة في الشارع نفسه قد لا يقطّعان بالطريقة نفسها، ولا يسمّيان القطع بالأسماء نفسها. لذلك ليس للبرنامج طريقة تقطيع خاصة به. إنه يقرأ جدولكم.`,
      ], list: [
        `**جدول لكل شكل مستلَم:** نصف الذبيحة، والربع، والخروف الكامل، والدجاجة. ويضمّ القطع التي يمكن أن تخرج منه.`,
        `**أسماء خاصة بكم،** بالعربية والفرنسية، مع صورة ملتقطة في محلكم.`,
        `**قطع تُعَدّ** إضافةً إلى وزنها: في المثال، يعطي الخروف الواحد كتفين، وفخذين، وصفَّي ضلوع، ورقبة واحدة. وهذا العدد هو ما تستعمله الطلبات.`,
        `**أوزان متوقَّعة مأخوذة من حصصكم السابقة،** تظهر إلى جانب أوزان اليوم، مرجعاً لا أمراً.`,
        `**نُسَخ:** إذا غيّرتم طريقة التقطيع في ماي، تحتفظ حصص أفريل بجدول أفريل.`,
        `**اختيارات يستبعد بعضها بعضاً:** الكتف المبيعة كاملة لم تعد كتفاً للمفروم. والجدول يعرف هذه التقاطعات.`,
      ], after: [
        `يُكتب هذا الجدول مع الجزار، على قطعة حقيقية، خلال حصة حقيقية. وهو الجزء من المشروع الذي لا يستطيع أحد أن ينجزه مكانكم.`,
      ] },
      { heading: `المردود: ما أعطته كل ذبيحة فعلاً`, body: [
        `حين تُوزن الحصص، يجد سؤال قديم جوابه: من كل ${I('100')} كغ مستلَمة، كم كيلوغراماً يمكن بيعه؟ يحسبه البرنامج لكل حصة، ولكل مورّد، ولكل نوع، ولكل فترة، ويقارن المحل بنفسه.`,
        `**يعلّق الرسم ثماني حصص مركّبة للمثال على سكّة: كلما ارتفعت البطاقة، زاد اللحم القابل للبيع. وفي الأسفل، نصفا الذبيحة بوزن ${I('120')} كغ من الأسبوع نفسه.**`,
      ], visual: 'rendement', after: [
        `في المثال، يعطي المورّد ${I('1')} ما وزنه ${I('330')} كغ قابلة للبيع من ${I('440')} كغ مستلَمة، أي ${I('75')} كغ من كل ${I('100')}؛ ويعطي المورّد ${I('2')} ما وزنه ${I('329')} كغ من ${I('470')}، أي ${I('70')} من كل ${I('100')}. **هذه أعداد مخترَعة ولا تقول شيئاً عن الذبائح الحقيقية:** أوزانكم وحدها هي المعتمَدة.`,
        `**البرنامج يُظهر الفارق، ولا يعطي سببه.** فقد تأتي حصة أضعف من الحيوان، أو من تنظيف طلبه زبون، أو من اليد التي تقطّع، أو من حاوية منسيّة. تُفتح الحصة، ويُنظر فيها، ويُتحدَّث عنها. ويمكن أيضاً قراءة الحصص حسب الشخص، لتنظيم العمل وللتكوين، لا للحكم على أحد من يوم واحد. وقبل الحديث مع مورّد، حصص عدّة أفضل من حصة واحدة.`,
      ] },
      { heading: `المفروم والنقانق والقطع المتبّلة: دفعة جديدة، بأصولها`, body: [
        `المفروم هو المكان الذي يضيع فيه تتبّع محفوظ في الذاكرة: تدخل قطع عدّة، ويخرج منتَج واحد. وفي البرنامج، التحويل حصة صغيرة، بدفعات تدخل ودفعة تولد.`,
      ], list: [
        `**تُقرأ ملصقات ما يدخل:** ${I('16')} كغ من الدفعة ${I('L-0405')} و${I('8')} كغ من الدفعة ${I('L-0404')}، في المثال.`,
        `**ينقص مخزون المصدر بالوزن نفسه،** وتولد الدفعة الجديدة ${I('H-0408')} بوزن ${I('24')} كغ وبأصليها.`,
        `**يمكن لوصفة المحل** أن تقترح المكوّنات المضافة، بدفعاتها الخاصة إذا كنتم تتابعونها. والوزن النهائي يُوزن، ولا يُخمَّن.`,
        `**تحضير يُطلب في الحين** يُسجَّل بلمستين: يختار الزبون القطعة، وتُفرم أمامه، ويحفظ الملصق دفعة تلك القطعة.`,
        `**القطعة المتبّلة** تحتفظ بصلتها بالقطعة الأصلية، حتى لو تغيّر اسمها وحاويتها.`,
        `**التاريخ المسجَّل على الدفعة هو الذي يحدّده المحل؛** يذكّر به البرنامج، ولا يحسبه مكانكم.`,
      ], after: [
        `الإنتاج الأكبر، بطبالي نقل واسترجاع دفعات، موضوع صفحة أخرى: [برنامج الصناعات الغذائية](${L.agro}).`,
      ] },
      { heading: `الميزان والملصق والصندوق: ثلاثة أجهزة، ووزنة واحدة`, body: [
        `عند البيع، الوزن الذي قُرئ مرة لا ينبغي أن يُكتب مرة ثانية. يحمل الملصق القطعة والوزن والدفعة وتاريخ التغليف؛ ويقرؤه الصندوق، فيُكتب السطر.`,
        `**يتبع الرسم قطعة وزنها ${I('1.250')} كغ من الميزان إلى الصندوق، ويفتح الأرقام الثلاثة عشر في رمزها الشريطي، ويُظهر ثلاث طرق لربط الميزان.**`,
      ], visual: 'etiquette', after: [
        `**هل يمكن ربط ميزانكم؟ ذلك يتوقّف على طرازه،** ويُتحقَّق منه قبل توقيع نطاق العمل، على الجهاز نفسه. ثلاث حالات، ثم احتياطان.`,
      ], ordered: [
        `**للميزان بروتوكول موثَّق:** يرسل إليه البرنامج الأصناف ويتلقّى منه الأوزان. وهذا هو الربط الأكمل.`,
        `**للميزان منفذ تسلسلي أو شبكي:** يقرأ البرنامج الوزن المعروض، وهو الذي يطبع الملصق، مع الدفعة.`,
        `**الميزان لا يعطي إلا ملصقاته:** يقرأ الصندوق عندئذ رمزاً شريطياً فيه الصنف والوزن، أو الصنف والمبلغ، حسب ضبطه. والشكل يتغيّر من طراز إلى آخر؛ ويُقرأ على ملصق حقيقي.`,
        `**الدفعة تحتاج مكاناً خاصاً بها:** في المثال، تشغل البادئة والصنف والوزن ورقم التحقّق الأرقام الثلاثة عشر كلها. فتمرّ الدفعة في رمز ثانٍ، أو برقم ملصق يعرفه البرنامج.`,
        `**وإذا لم توجد أي طريقة،** فمعرفة ذلك في البداية أفضل: يُغيَّر الميزان، أو يُقبل إدخال الوزن باليد، ويُكتب ذلك.`,
      ] },
      { heading: `عند البيع: صندوق يستمرّ دون شبكة، وقائمة أسعار في مكان واحد`, body: [
        `صباح السبت، لا يهمّ الطابور أمر الشبكة. لذلك يتمّ البيع في مكانه، ثم تجري المزامنة بعده.`,
      ], list: [
        `**يحتفظ الجهاز عنده** بالأصناف، وأسعار اليوم، والدفعات المفتوحة، وحسابات الزبائن. يبيع ويطبع ويسجّل، ثم يرسل حين تعود الشبكة، كل تذكرة مرة واحدة فقط.`,
        `**نادراً ما تُختار الدفعة باليد:** حين توضع حاوية في واجهة العرض، يُقرأ ملصقها، وتتبعها مبيعات تلك القطعة حتى الحاوية التالية.`,
        `**قائمة أسعار اليوم تُغيَّر في مكان واحد،** لكل المحلات، مع الشخص والساعة. ويتلقّى الميزان الأسعار الجديدة إذا سمح ربطه بذلك؛ وإلا يعرض البرنامج قائمة ما بقي تغييره باليد.`,
        `**السعر المعدَّل عند البيع أو السطر الملغى** يحتاج سبباً، ويبقى ظاهراً.`,
        `**ما يخرج دون أن يُباع** (قطعة أُعيدت إلى المفروم، أو قطعة أُبعدت) يُوزن أيضاً، مع سببه.`,
      ], after: [
        `البيع دون شبكة، وقراءة الرموز الشريطية، وإقفال الصندوق مشروحة بالتفصيل في [برنامج السوبيرات](${L.superette}) وفي [التطبيق دون اتصال والمزامنة](${L.horsligne}). وللطباعة صفحتها: [طباعة التذاكر والملصقات من تطبيق](${L.imprimer}).`,
      ] },
      { heading: `التتبّع: السؤال نفسه، في الاتجاهين`, body: [
        `هناك سؤالان، والدفتر لا يحسن الجواب عن أيٍّ منهما. الأول ينطلق من الملصق: من أين جاء هذا اللحم؟ والثاني ينطلق من الذبيحة: إلى أين ذهبت؟`,
        `**اختاروا من أين ينطلق السؤال: يُضيء الرسم المسار بين دفعات يوم ${I('08/04/2027')}، المركّبة للمثال، ويعدّ ما يجده.**`,
      ], visual: 'trace', after: [
        `**من الملصق إلى الذبيحة،** قد يتفرّع المسار: للمفروم أصلان. **ومن الذبيحة إلى الملصقات،** يتّسع: الدفعة ${I('L-0405')} تمسّ ${I('68')} كغ من القطع، وتمسّ أيضاً المفروم كله، أي ${I('24')} كغ، لأن الجزء الذي جاء منها، وهو ${I('16')} كغ، لم يعد ممكناً فصله. أما ${I('34')} كغ من العظم والدهن و${I('2')} كغ من نقص التبريد في الحصة نفسها فليست مرسومة؛ وخروجها مسجَّل في الحصة.`,
        `في المحل، يعرف البرنامج الملصقات المبيعة لا الأشخاص: الزبون العابر يبقى بلا اسم. أما المطاعم فمعروفة بوصولات تسليمها. **هذه الصفحة تصف ما تجده الأداة؛ ولا تقول ما تطلبه قاعدة ما،** ولا ما يجب فعله بدفعة. فالقرار للمحل ولمن يتعامل معهم.`,
      ] },
      { heading: `المطاعم ومموّنو الحفلات: نهاية الصفحة الملطّخة`, body: [
        `الزبون بالحساب يأخذ اللحم كل صباح تقريباً ويدفع لاحقاً. وبين الأمرين، يجب أن يحتفظ الطرفان بالقائمة نفسها.`,
      ], list: [
        `**طلب الغد** يصل بالهاتف، أو برسالة، أو عبر رابط، ويوضع في المكان نفسه: القطعة، والتحضير، والوزن المطلوب، والساعة.`,
        `**وصل التسليم يُصنع من الأوزان،** لا من الطلب: طُلب ${I('10')} كغ، ووُزن ${I('10.4')} كغ، فيُكتب ${I('10.4')} كغ، مع الدفعة.`,
        `**التوقيع يؤخذ على هاتف** عند التسليم، مع اسم من يستلم. والرفض الجزئي يُسجَّل فوراً، مع الوزن المُسترجَع.`,
        `**كشف حساب الزبون** يجمع وصولاته في فترة؛ ويُرسل وثيقةً، بالعربية أو بالفرنسية، وكل سطر فيه يحيل إلى وصل موقَّع.`,
        `**الأسعار المتّفق عليها مع زبون** خاصة به: تُطبَّق على وصولاته دون أن تُكتب.`,
        `**الحدّ أو التذكير** يُضبط لكل زبون؛ البرنامج ينبّه، وصاحب المحل يقرّر.`,
      ], after: [
        `حين يكثر هؤلاء الزبائن ويريدون الطلب بأنفسهم: [بوابة الطلبات للمهنيين](${L.b2b}). ومن جهة مموّن الحفلات، يُوصف تحضير المناسبة في [برنامج مموّن الحفلات](${L.traiteur}). والفاتورة وقواعدها خارج إطار هذه الصفحة.`,
      ] },
      { heading: `رمضان، والعيد، والأعراس: الوعد قطعة بقطعة`, body: [
        `طلب أربعين كتفاً لا يُقارَن بمخزون بالكيلوغرام. بل يُقارَن بخرفان، ولكل خروف كتفان فقط. وجدول التقطيع يجري هذا الحساب والزبون ما زال على الهاتف.`,
        `**غيّروا عدد الخرفان المنتظرة: كل خانة قطعة مطلوبة، ممتلئة إذا كانت موعوداً بها، ومنقّطة إذا كانت تنتظر. جرّبوا ${I('6')}، ثم ${I('20')}.**`,
      ], visual: 'commandes', after: [
        `مع ${I('6')} خرفان، يُوعد بـ${I('12')} كتفاً وتنتظر ${I('28')}. ومع ${I('20')}، تمرّ كل الطلبات، لكن يبقى للبيع ${I('14')} فخذاً، و${I('26')} صفّ ضلوع، و${I('11')} رقبة: الجدول نفسه يقول ما ينقص وما سيبقى. والطلبات والجدول مخترَعة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**الوعد يحجز قطعة،** من حيوان منتظَر أو موجود في غرفة التبريد. ولا يستطيع بائعان أن يعدا بالقطعة نفسها، حتى لو أخذا الطلبين في اللحظة نفسها.`,
        `**وبعد ذلك، يدخل الطلب قائمة الانتظار،** برتبته وساعته، ويعرف الزبون ذلك فوراً. ويمكن أن تُقترح عليه قطعة أخرى ما زالت متاحة.`,
        `**إذا تغيّرت الكمية الواصلة،** تظهر الطلبات المعنية في قائمة واحدة، حسب ترتيب تسجيلها، مع الأرقام التي يجب الاتصال بها.`,
        `**للاستلام مواعيد،** بعدد طلبات تحدّدونه لكل موعد.`,
        `**قائمة تحضير الصباح** تجمع القطع حسب النوع، ثم حسب الزبون؛ وكل طرد جاهز يأخذ ملصقه واسمه.`,
        `**العربون حالة من حالات الطلب:** مطلوب، أو مستلَم، أو مُعاد. ويحفظه البرنامج إلى جانب القطع الموعود بها.`,
        `**وبعد العيد،** تبقى الأعداد: كم طلباً لكل قطعة، وكم في الانتظار، وكم استلاماً لم يتمّ. ومن هنا تبدأ السنة التالية.`,
      ] },
      { heading: `تطبيق الجزارة: ما يفعله هاتف الزبون`, body: [
        `تطبيق الجزارة ليس متجراً إلكترونياً عادياً، لأن أحداً لا يستطيع أن يقطع كيلوغراماً واحداً بالضبط. يطلب الزبون وزناً يريده، ويُخدَم بوزن حقيقي. والتطبيق كله يعيش في المسافة بينهما.`,
      ], preOrdered: [
        `**اختيار القطعة،** بصورتها وبالاسم المستعمل في محلكم، بالعربية أو بالفرنسية. وما لم يعد متاحاً لا يُعرض.`,
        `**تحديد التحضير:** كاملة، أو شرائح وبأي سُمك، أو مكعّبات، أو مفرومة، أو منزوعة العظم، والعظم على حدة أو بدونه، وفي كم طرد.`,
        `**كتابة الوزن المطلوب،** والهامش المقبول، مثلاً ${I('200')} غ زيادة أو نقصاناً.`,
        `**اختيار الاستلام أو التوصيل،** في موعد ما زال متاحاً.`,
        `**تلقّي الوزن الحقيقي بعد الوزن:** «المطلوب ${I('2')} كغ، والموزون ${I('2.100')} كغ». وإذا خرج الوزن عن الهامش، يقبل الزبون أو يرفض قبل التغليف.`,
        `**متابعة الطلب:** مستلَم، قيد التحضير، جاهز، مُسلَّم؛ وإعادة طلب المعتاد بلمسة واحدة.`,
      ], after: [
        `**من جهة المحل،** تصل طلبات التطبيق إلى القائمة نفسها التي تصلها طلبات الهاتف، وتأخذ من القطع نفسها: الكتف الموعود بها على شاشة زبون لا يمكن الوعد بها في المحل. ويضيف التوصيل إلى المنزل جولة وعنواناً وموصّلاً.`,
        `**هل يجب البدء بالتطبيق؟** نادراً. فالتطبيق الذي يعد بقطع لا يعدّها أحد يصنع الخيبة أسرع من الدفتر. ويأتي حين تستقرّ الحصص والملصقات. ويمكن لرابط طلب بسيط، دون تثبيت أي شيء، أن يكون خطوة أولى. وعن التطبيق نفسه: [تطبيقات الجوال](${L.mobile}).`,
      ] },
      { heading: `محلان وغرفة تبريد واحدة: التحويل يُوزن مرتين`, body: [
        `حين ينتقل اللحم من محل إلى آخر، ينتقل من مسؤول إلى آخر. والمكالمة الهاتفية لا تترك أثراً؛ أما التحويل فيترك.`,
      ], list: [
        `**يطلب المحل** على شاشته: أي قطع، وكم كيلوغراماً، ومتى.`,
        `**غرفة التبريد تزن عند الانطلاق،** وتقرأ الدفعات، وتطبع قائمة للمركبة.`,
        `**المحل يزن عند الوصول.** أُرسل ${I('30')} كغ، واستُلم ${I('29.6')} كغ: يُكتب الفارق على التحويل، باسمين، ولا يُكتشف في آخر الشهر.`,
        `**وبين الاثنين، اللحم «في الطريق»:** ليس في هذا المخزون ولا في ذاك، والبرنامج يقول ذلك.`,
        `**والإرجاع** يتبع الطريق نفسه، في الاتجاه الآخر.`,
        `**كل محل يرى مخزون الآخر** دون اتصال، إذا سمحتم بذلك.`,
      ], after: [
        `لماذا يصير المخزون خاطئاً، وكيف تمنع سلسلة الحركات ذلك: [المخزون الخاطئ في التطبيق](${L.stock}).`,
      ] },
      { heading: `قفازات وأيدٍ مبلّلة ولغتان: شاشة مركز التقطيع`, body: [
        `الشاشة المصمَّمة لمكتب لا تصمد صباحاً واحداً إلى جانب لوح التقطيع. وهذه تُرسم في المكان نفسه، مع من يقطّعون.`,
      ], list: [
        `**أزرار كبيرة جداً، وصورة لكل قطعة،** ومسافة كافية بين زرّين لإصبع في قفاز.`,
        `**لمستان لكل وزنة:** القطعة، ثم التأكيد. والوزن يأتي من الميزان.`,
        `**دوّاسة أو زرّ خارجي** يمكن أن يؤكّد دون لمس الشاشة، إذا رغبتم.`,
        `**جهاز محميّ من الرذاذ،** مثبَّت على الجدار أو على ذراع، يُختار معكم ويُجرَّب بقفازاتكم.`,
        `**العربية والفرنسية** تُبدَّلان بلمسة، حسب الشخص الذي يعمل.`,
        `**الخطأ يُصحَّح** من الشاشة نفسها، دون الاتصال بالمكتب.`,
        `**وإذا تعطّلت الشاشة،** تحلّ محلها ورقة مُعدّة مسبقاً، ثم تُدخَل أوزانها لاحقاً مع عبارة «أُدخل لاحقاً».`,
      ], after: [
        `الاختبار المهمّ بسيط: حصة حقيقية، يوم السبت، دون أن يشرح أحد من فريق المشروع شيئاً.`,
      ] },
      { heading: `الأدوار، والسجلّ، وما يراه صاحب المحل في الصباح`, body: [
        `لا يحتاج صاحب المحل إلى قراءة كل وزنة. إنه يحتاج أن يعرف، في دقيقة، أين ينظر اليوم.`,
      ], list: [
        `**اللوحة، بالأعداد والكيلوغرامات:** الحصص المفتوحة، والفوارق غير المفسَّرة، والدفعات القريبة من التاريخ الذي حدّده المحل، والطلبات التي يجب تحضيرها، والتحويلات التي لم تُستلَم بعد، وكشوف الزبائن التي لم تُرسل بعد.`,
        `**كل عدد يُفتح** على القائمة التي تكوّنه.`,
        `**أدوار:** يرى الجزار حصصه؛ ويرى البائع المبيعات والطلبات؛ ويرى الموصّل وصولاته؛ ويرى صاحب المحل كل شيء، ومنه أسعار الشراء.`,
        `**حساب لكل شخص،** يُفتح برمز قصير أو بشارة عند مركز التقطيع، ويُغلق يوم مغادرته.`,
        `**سجلّ** يحفظ من غيّر سعراً، أو ألغى وزنة، أو أقفل حصة بفارق، أو عدّل جدولاً، مع القيمة السابقة والساعة.`,
      ], after: [
        `التفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: `استرجاع الدفتر وجدول البيانات`, body: [
        `في دفتر الجزار ثلاثة أشياء مفيدة: أسماء الزبائن، والأرصدة، والعادات. وثلاثتها تُسترجَع، لكن ليس بالطريقة نفسها.`,
      ], preOrdered: [
        `**القوائم أولاً:** القطع، والمورّدون، والزبائن بالحساب، من جدول البيانات أو من الصندوق الحالي إذا كان يعرف التصدير.`,
        `**أرصدة الزبائن،** في تاريخ مختار، تُراجَع مع كل واحد منهم قبل تسجيلها.`,
        `**المخزون الحقيقي،** يُوزن في مساء بعد الإغلاق: وهو نقطة البداية. وتأخذ الدفعات القديمة رقماً بعبارة «قبل الاسترجاع».`,
        `**لا تاريخ مخترَعاً:** الذبائح السابقة لم تُوزن في حصص، فلن يكون لها مردود. وأول رقم حقيقي يأتي مع أول حصة.`,
        `**يبقى الدفتر على الرفّ،** للقراءة، ويتوقّف ملؤه في اليوم المتّفق عليه.`,
      ], after: [
        `التفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: `الذكاء الاصطناعي في مكانه: يقترح، ولا يزن أبداً`, body: [
        `الذكاء الاصطناعي لا يعوّض الميزان ولا عين الجزار. ويمكنه أن يُعدّ بعض الأشياء، ويؤكّدها شخص.`,
      ], list: [
        `**اقتراح القطع التي يجب تحضيرها** للغد، انطلاقاً من مبيعاتكم السابقة، ويوم الأسبوع، والطلبات المأخوذة. والجزار يُبقي أو يصحّح.`,
        `**قراءة وثيقة المورّد** من صورة: يُقترح الرقم والتاريخ والوزن المعلَن، لمقارنتها بالورقة.`,
        `**ترتيب طلب وصل برسالة** («${I('3')} كغ مفروم وكتف مقطّعة إلى أربعة ليوم الجمعة») في أسطر يجب تأكيدها.`,
        `**الجواب من بياناتكم:** «أي حصص مارس كان فيها فارق أكبر من ${I('1')} كغ؟»؛ والجواب يحيل إلى الحصص.`,
        `**يمكن نشر نموذج لغوي خاص** على خوادم مؤسستكم أو في أوروبا، حتى لا تُرسل أسعاركم وزبائنكم إلى خدمة ذكاء اصطناعي عمومية.`,
        `**هذا الجزء اختياري،** ولا يفيد الاقتراح إلا بعد بضعة أشهر من الأوزان.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في هذا المجال، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). واستعمالات أخرى، بحدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: `من أين تبدؤون: الحصة أولاً، والباقي بعدها`, body: [
        `محل الجزارة لا يغلق أسبوعاً لتغيير أداته. وهذا ترتيب يصمد.`,
      ], preOrdered: [
        `**قبل كل شيء، تجربة الميزان:** تجربة في المحل لمعرفة أي طرق الربط الثلاث ممكنة.`,
        `**نسخة أولى:** الاستلام، والدفعة، وحصة التقطيع بفارقها، والمردود. نوع واحد، ومركز تقطيع واحد، والمحل الأكبر.`,
        `**بعد ذلك:** الملصق بدفعته، والبيع في المحل.`,
        `**ثم:** المفروم والتحضيرات، والتتبّع في الاتجاهين، وحسابات المطاعم.`,
        `**قبل يوم الذروة التالي:** الطلبات قطعة بقطعة، مجرَّبة في نهاية أسبوع عادية.`,
        `**لاحقاً:** المحل الثاني، وتطبيق الزبائن، والذكاء الاصطناعي.`,
      ], after: [
        `**ما يمكن أن ينتظر دون ضرر:** نقاط الوفاء، والرسوم البيانية، والتوصيل إلى المنزل. **وما لا يمكن أن ينتظر:** وزنة في البداية ووزنة في النهاية. ودونهما، كل الباقي زينة على دفتر.`,
      ] },
      { heading: `أفضل برامج الجزارة: كيف تقارنون، دون ترتيب`, body: [
        `ما أفضل برنامج لمحل الجزارة، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على ميزانكم، وعلى طريقة تقطيعكم، وعلى زبائنكم.`,
        `**المنتَج الجاهز يكفي** إذا كان يعرف فتح ذبيحة إلى قطع بجدولكم، وإذا كان يتواصل مع ميزانكم، وإذا كان يبيع دون شبكة، وإذا كانت فرقكم تستعمله بالعربية والفرنسية، وإذا كنتم تسترجعون بياناتكم يوم تغيّرون. **والبرنامج المبنيّ لكم منطقي** حين لا يدخل تقطيعكم في المنتَج، وحين يتقاسم محلان غرفة تبريد، وحين يكون وزن المطاعم في نشاطكم مثل وزن المحل، وحين تُحسم أيام الذروة قطعة بقطعة، أو حين تريدون تطبيقاً باسم مؤسستكم. وانطلقوا من صفحات تعطي معاييرها، ومصادرها، وتاريخ التحقّق منها.`,
      ], list: [
        `[برامج السوبيرات في الجزائر](${L.listSuperette})`,
        `[برامج تسيير المخزون في الجزائر](${L.listStock})`,
        `[برامج التسيير التجاري في الجزائر](${L.listCom})`,
        `[برامج المطاعم في الجزائر](${L.listResto})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر نقاط تحقّق قبل التوقيع](${L.guide})`,
      ], after: [
        `ليست أي من هذه الصفحات قائمة ببرامج الجزارة: إنها تبيّن الأدوات المجاورة والشركات التي تبني البرمجيات. وللحكم على منتَج أو مزوّد، تسعة أسئلة تُطرح أمام الشاشة.`,
      ], ordered: [
        `**أروني ذبيحة تصير قطعاً.** إذا بدأ العرض برمز شريطي، فليس برنامج جزارة.`,
        `**انسوا حاوية عمداً:** ماذا يقول البرنامج عند إقفال الحصة؟`,
        `**اربطوا ميزاني أنا،** لا ميزان العرض.`,
        `**اصنعوا مفروماً من ذبيحتين،** ثم أعطوني الملصق: من أين جاء؟`,
        `**انطلقوا من الذبيحة:** إلى أين ذهبت، وفي كم ملصق وكم وصل؟`,
        `**اقطعوا الشبكة** وبيعوا ثلاث قطع.`,
        `**عِدوا بأربعين كتفاً** من ستة خرفان.`,
        `**أعطوا الشاشة للجزار الذي يعمل عندي،** بقفازاته، وبالعربية.`,
        `**لمن تعود البيانات، والكود، والحسابات،** وكيف نسترجع كل شيء؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج محل الجزارة الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I('100')} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لمحل جزارة، تنطلق ${I('Symloop')} من طاولة تقطيعكم ومن ميزانكم: الاستلام والدفعة، والحصة وفارقها، وجدول تقطيعكم، والمردود، والملصق والصندوق، والتتبّع، وحسابات المطاعم، والطلبات بالقطعة، وتطبيق الزبائن، ولوحة صاحب المحل. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسم مؤسستكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني شاشة مركز التقطيع، والصندوق، وتطبيق الزبائن، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جزارة جاهز من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لمحلكم. والشاشات، والأجهزة المربوطة، والأدوار، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس لمحل الجزارة الخاص بكم، أو تطبيق جوال لزبائنكم، أو أداة واحدة مشتركة بين محلات عدّة وغرفة تبريد. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المحلات ومراكز التقطيع، وطراز ميزانكم (تكفي صورة لوحته)، وآخر ذبيحة لم تعرفوا ما الذي أعطته. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `ما هو برنامج محل الجزارة؟`, a: `هو أداة تتبع اللحم بالكيلوغرام، من الذبيحة إلى الملصق: الاستلام والدفعة، وحصة التقطيع وميزان أوزانها، والمردود، والمفروم والتحضيرات، والميزان والملصق والصندوق، والتتبّع، وحسابات المطاعم، والطلبات، والتحويلات بين المحلات. ويُبحث عنه أيضاً بالفرنسية: ${I('logiciel boucherie')}، أو ${I('logiciel gestion boucherie')}، أو ${I('logiciel caisse boucherie')}، أو ${I('logiciel traçabilité boucherie')}، أو ${I('application boucherie')}.` },
        { q: `ألا يكفي صندوق عادي لمحل جزارة؟`, a: `الصندوق يعرف بيع سلعة اشتُريت كما هي. ولا يعرف أن نصف ذبيحة وزنه ${I('120')} كغ صار قطعاً ومفروماً وعظماً. وإذا كنتم تشترون اللحم مقطّعاً ومغلّفاً، فقد يكفي صندوق جيّد مربوط بميزان: [برنامج السوبيرات](${L.superette}). وإذا كنتم تقطّعون بأنفسكم، فتلزمكم حصة التقطيع.` },
        { q: `كيف يُحسب مردود الذبيحة؟`, a: `بوزن ما يدخل وكل ما يخرج. في مثال الصفحة، تعطي ${I('120')} كغ مستلَمة ${I('68')} كغ من القطع و${I('16')} كغ من المفروم والقصاصات، أي ${I('84')} كغ للبيع: ${I('70')} كغ من كل ${I('100')} كغ مستلَمة. وهذه أعداد مخترَعة. ومرجعكم هو سلسلة حصصكم أنتم، لا رقم مقروء في صفحة.` },
        { q: `ماذا نفعل حين لا نعثر على الوزن كله؟`, a: `تبحثون عنه في اليوم نفسه، والحاويات ما زالت على الطاولة. يُبقي البرنامج الحصة مفتوحة إذا تجاوز الفارق الحدّ الذي اخترتموه؛ وينبّه أيضاً إلى الوزن الزائد، وقد يكون حاوية وُزنت مرتين. ويمكن إقفال حصة بفارق، لكن بسبب واسم.` },
        { q: `هل يمكن ربط الميزان الذي أملكه؟`, a: `ذلك يتوقّف على الطراز. فلبعضها بروتوكول موثَّق، ولبعضها منفذ تسلسلي أو شبكي يعطي الوزن، وبعضها لا يعطي إلا ملصقات برمز شريطي يستطيع الصندوق قراءتها. ويُجرَّب ذلك على جهازكم قبل توقيع نطاق العمل، وتُكتب النتيجة.` },
        { q: `هل يعمل البرنامج حين ينقطع الإنترنت؟`, a: `نعم، إذا بُني لذلك: يحتفظ الجهاز بالأصناف والأسعار والدفعات، ويبيع ويزن في مكانه، ثم يرسل كل شيء حين تعود الشبكة. واطلبوا قطع الشبكة أثناء العرض.` },
        { q: `كيف نعرف ذبيحة لحم مفروم؟`, a: `من دفعته. حين يُصنع المفروم، تُقرأ ملصقات ما يدخل فيه؛ وتحفظ الدفعة الجديدة أصولها. في المثال، جاء المفروم ${I('H-0408')} من ذبيحتين، ${I('16')} كغ من الأولى و${I('8')} كغ من الثانية. وفي الاتجاه الآخر، تقود الذبيحة ${I('L-0405')} إلى ${I('71')} ملصقاً، و${I('3')} وصولات تسليم، و${I('9')} كغ في المخزون.` },
        { q: `كيف نأخذ طلبات العيد دون وعود زائدة؟`, a: `بحجز قطع، لا كيلوغرامات. يقول جدول التقطيع كم كتفاً أو فخذاً يعطي كل خروف منتظَر؛ وكل وعد ينقص منها واحدة، والباقي يدخل قائمة الانتظار. وفي المثال، تسمح ${I('6')} خرفان بـ${I('12')} كتفاً من ${I('40')} مطلوبة؛ ويلزم ${I('20')} خروفاً لتلبيتها كلها.` },
        { q: `ماذا يفعل تطبيق الجزارة للزبائن؟`, a: `يختار الزبون القطعة والتحضير والوزن الذي يريده، ثم موعداً للاستلام أو التوصيل. وبعد الوزن، يتلقّى الوزن الحقيقي، ويُطلب قبوله إذا خرج عن الهامش المتّفق عليه. وتأخذ الطلبات من القطع نفسها التي يبيعها المحل. وهو خيار يُضاف حين يستقرّ الباقي.` },
        { q: `كيف تُسيَّر حسابات المطاعم؟`, a: `بوصل تسليم يُصنع من الأوزان، ويُوقَّع على هاتف، بالوزن الحقيقي والدفعة؛ ثم بكشف يجمع وصولات فترة معيّنة. والطرفان ينظران إلى القائمة نفسها. وقواعد الفوترة لا تتناولها هذه الصفحة.` },
        { q: `هل يجعل البرنامج محلّي مطابقاً للقواعد؟`, a: `لا. البرنامج يحفظ أوزاناً ودفعات وتواريخ وأسماء، ويجدها بسرعة. ولا يقول ما تطلبه قاعدة نظافة أو قانون أو إدارة، ولا يجعل أحداً مطابقاً للقواعد. ولذلك توجّهوا إلى المصالح والمهنيين المعنيين.` },
        { q: `من يستطيع تطوير برنامج لمحل الجزارة في الجزائر، وكم يكلّف؟`, a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمحلكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I('100')} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع ربط الميزان، والمحل الثاني، وتطبيق الزبائن، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على الاستلام وحصة التقطيع والمردود. ويُكتب السعر قبل التوقيع، إلى جانب قائمة ما يشمله.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: `الجزار يشتري ذبيحة واحدة ويبيع ثلاثين قطعة: وبين الاثنتين يُحسم كل شيء.` },
      { after: 11, text: `الكتف الموعود بها تُعَدّ من خروف، لا من مخزون بالكيلوغرام.` },
    ],
    cta: { eyebrow: `برنامج محل الجزارة الخاص بكم`, title: `لنتحدث عن تقطيعكم، وميزانكم، وطلباتكم`, body: `أرسلوا ثلاثة أسطر: عدد المحلات ومراكز التقطيع، وطراز ميزانكم، وآخر ذبيحة لم تعرفوا ما الذي أعطته. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I('100')} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: L.superette, kind: `السوبيرات`, name: `السوبيرات والسوبرماركت: صندوق دون شبكة، وميزان، وإقفال` },
      { href: L.agro, kind: `الصناعات الغذائية`, name: `تتبّع الدفعات، من المادة الأولية إلى الطبلية` },
      { href: L.haccp, kind: `${I('HACCP')}`, name: `تطبيق ${I('HACCP')}: قراءات الحرارة، والتتبّع، والتنظيف` },
      { href: L.traiteur, kind: `مموّن الحفلات`, name: `برنامج مموّن الحفلات: عرض السعر لكل ضيف، ووصولات الإنتاج` },
      { href: L.boulangerie, kind: `المخبزة`, name: `المخبزة والحلويات: إنتاج اليوم، وغير المبيع، والطلبات` },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: `ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم` },
    ] },
  },
};

const KEYWORDS = "logiciel boucherie, logiciel gestion boucherie, logiciel caisse boucherie, logiciel traçabilité boucherie, application boucherie, logiciel boucherie algérie, logiciel boucherie 2027, logiciel boucherie charcuterie, rendement de découpe, rendement carcasse, calcul rendement carcasse, séance de découpe, fiche de découpe, perte au froid, balance connectée à la caisse, étiquette balance code-barres, étiquette de lot viande, traçabilité viande hachée, caisse boucherie hors ligne, commande agneau Aïd, commandes Ramadan boucherie, réservation morceaux, bon de livraison restaurant, compte client boucherie, transfert entre boutiques, chambre froide, application commande boucherie, livraison viande application, meilleur logiciel boucherie, qui peut développer un logiciel de boucherie en Algérie, butcher shop software Algeria, butcher management software, meat traceability software, butcher shop app, برنامج محل الجزارة, برنامج تسيير الجزارة, تطبيق الجزارة, تتبّع اللحوم";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
