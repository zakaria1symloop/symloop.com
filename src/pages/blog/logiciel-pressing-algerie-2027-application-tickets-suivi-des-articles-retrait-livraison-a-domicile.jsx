import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-pressing-algerie-2027-application-tickets-suivi-des-articles-retrait-livraison-a-domicile.mjs';

const SLUG = 'logiciel-pressing-algerie-2027-application-tickets-suivi-des-articles-retrait-livraison-a-domicile';
const FIGURES = ['comptoir', 'parcours', 'gardes', 'domicile', 'atelier'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listTopApp: '/top-entreprises-developpement-application-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listCom: '/logiciels-gestion-commerciale-algerie/',
  listLiv: '/applications-livraison-algerie/',
  listSms: '/api-sms-algerie/',
  listFact: '/logiciels-facturation-algerie/',
  caisse: '/blog/la-caisse-ne-tombe-jamais-juste-sessions-de-caisse-application-algerie-2027-fond-de-caisse-comptage-a-l-aveugle-ecart-depot-en-banque/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  tournees: '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  hotel: '/blog/logiciel-de-gestion-hoteliere-algerie-2027-planning-des-chambres-reservations-sans-double-vente-arrivees-departs-menage-cloture-de-nuit/',
  haccp: '/blog/logiciel-haccp-algerie-2027-application-mobile-releves-de-temperature-tracabilite-nettoyage/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel pressing · Application · Ticket, étiquette par pièce, atelier, rail, retrait, livraison à domicile · Algérie · 2027', title: 'Logiciel pressing en Algérie (2027) : une application pour les tickets, le suivi de chaque article, le retrait et la livraison à domicile, et comment elle est construite',
    dek: 'Logiciel pressing en Algérie : ce que fait une application de pressing quand tout tient dans un carnet de tickets et sur des rails où personne ne retrouve rien. Le dépôt au comptoir en moins d’une minute ; une étiquette par pièce ; les étapes de l’atelier ; les taches notées avec une photo ; la date promise calculée ; le message « prêt » ; le retrait sans le ticket papier ; les vêtements jamais retirés ; le paiement et la session de caisse ; la collecte et la livraison à domicile ; plusieurs points de dépôt et un seul atelier ; les hôtels, restaurants et cliniques ; et comment l’application est construite : un écran d’atelier pour des mains mouillées, sans réseau, un compte par personne, la trace de chaque changement, l’impression thermique, l’arabe et le français.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel pressing', 'Application pressing', 'Logiciel gestion pressing', 'Logiciel caisse pressing', 'Logiciel blanchisserie', 'Application pressing à domicile', 'Étiquette par pièce et suivi dans l’atelier', 'Retrait sans ticket papier', 'Collecte et livraison de linge'],
    intro: [
      `**Logiciel pressing : c’est une application qui suit chaque vêtement, du comptoir au rail, et qui le rend au bon client sans le ticket papier.** Au dépôt, elle retrouve le client par son numéro de téléphone, enregistre les pièces en touchant de gros boutons, note les taches avec une photo et calcule la date promise. Ensuite, chaque pièce porte une étiquette scannée à chaque étape de l’atelier, jusqu’à sa place sur le rail ; le client reçoit un message quand c’est prêt, et retire sa commande avec son numéro.`,
      `Cette page s’adresse aux propriétaires et aux gérants de pressings, de blanchisseries, de chaînes de points de dépôt avec un atelier central, et de blanchisseries qui travaillent pour des hôtels, des restaurants ou des cliniques, en Algérie. Vous avez peut-être cherché « logiciel pressing », « application pressing », « logiciel gestion pressing », « logiciel caisse pressing », « logiciel blanchisserie » ou « application pressing à domicile ». Elle dit ce que fait une telle application, comment elle est construite, et comment la choisir ou la faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne dit rien des produits, des machines ni des méthodes de nettoyage, et ne donne aucune règle de prix, de facturation ou de fiscalité ; les questions juridiques et réglementaires, y compris le sort des vêtements jamais retirés, sortent de son cadre. Elle ne nomme aucun produit et ne donne aucun prix ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Un samedi au comptoir : sept scènes d’un pressing', body: [
        `Voici un pressing construit pour l’exemple : une boutique avec un comptoir, un atelier derrière, deux rails de vêtements prêts, une caisse, et quelques clients professionnels. Tout est inventé ; c’est un exemple construit. Un gérant y reconnaîtra pourtant son samedi.`,
      ], list: [
        `**La chemise que personne ne retrouve.** Le client a déposé trois chemises ; il en reçoit deux. Le carnet dit « 3 chemises », rien de plus. Personne ne sait si la troisième est sur un rail, dans une machine, ou partie dans le sac d’un autre client.`,
        `**Le ticket papier perdu.** Le client revient sans son ticket. On feuillette le carnet de souches, on cherche son nom, on fouille les rails. Dix minutes, et une file qui s’allonge.`,
        `**Le costume promis pour jeudi.** Jeudi soir, le client est au comptoir. Le costume est encore à l’atelier, en attente de repassage. Personne ne l’avait vu en retard, personne ne l’avait prévenu.`,
        `**La tache « qui n’y était pas ».** Au retrait, le client montre une tache et dit qu’elle n’était pas là au dépôt. Rien n’a été noté. C’est sa parole contre celle de la personne au comptoir.`,
        `**Les vêtements jamais retirés.** Des pièces prêtes depuis des mois occupent les rails. On ne sait plus à qui elles sont, ni depuis quand elles attendent, ni si le client a été prévenu.`,
        `**La caisse qui ne correspond pas aux tickets.** Le soir, le montant du tiroir ne colle pas avec les tickets du jour : des clients ont payé au dépôt, d’autres au retrait, d’autres « la prochaine fois ».`,
        `**Le linge de l’hôtel.** En fin de mois, l’hôtel dit avoir donné plus de draps qu’il n’en a reçu. La blanchisserie a son compte, l’hôtel le sien, et rien ne permet de trancher.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de soin. Le papier suit le ticket, pas la pièce ; il ne dit pas où est un vêtement, ne prévient personne, et ne compte rien à la sortie d’un sac. Une application qui suit chaque pièce change ces sept scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : ce que fait un logiciel pressing, en dix lignes', body: [
        `Un logiciel pressing, ou application pressing, est un outil partagé par le comptoir, l’atelier, les livreurs et le propriétaire, avec une page ou une application pour le client. Voici ce qu’il tient.`,
      ], list: [
        `**Le client, retrouvé par son numéro de téléphone,** avec son historique et ce que le comptoir a noté sur lui.`,
        `**Le dépôt en moins d’une minute :** les pièces choisies sur de gros boutons, les taches notées avec une photo, la date promise calculée.`,
        `**Une étiquette par pièce,** ou par sac, avec un code-barres ou un QR code.`,
        `**Les étapes de l’atelier,** pièce par pièce : reçue, triée, nettoyage, repassage, contrôlée, sur le rail, remise.`,
        `**La place sur le rail,** notée quand la pièce y est accrochée.`,
        `**Le message « prêt »** au client, par SMS ou WhatsApp.`,
        `**Le retrait sans ticket papier,** par numéro de téléphone ou par code.`,
        `**Le paiement** au dépôt ou au retrait, dans une session de caisse.`,
        `**La collecte et la livraison à domicile,** avec l’application du livreur.`,
        `**Le tableau de bord du propriétaire :** pièces par étape, retards, non-retirés, chiffre par point de dépôt.`,
      ], after: [
        `**Comment elle est construite :** un écran d’atelier qui marche avec des mains mouillées et un réseau faible, une base sur l’appareil qui se synchronise plus tard, un compte par personne et la trace de chaque changement, l’impression des tickets et des étiquettes sur une imprimante thermique, l’arabe et le français.`,
        `**Qui peut la construire en Algérie ?** Un logiciel pressing du marché convient s’il suit votre façon de travailler sans détour. Une application faite pour votre pressing, vos points de dépôt ou vos clients professionnels se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des applications iOS et Android, des plateformes web et des logiciels sur mesure ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Ce que l’application suit : la pièce, pas seulement le ticket', body: [
        `C’est le choix qui sépare un carnet de tickets d’un vrai logiciel pressing. Le ticket regroupe ce que le client a déposé ; la pièce est ce qui voyage dans l’atelier, et c’est elle qui se perd.`,
      ], list: [
        `**Le client :** un numéro de téléphone, un nom, et ce que le comptoir choisit de noter (une préférence, une remarque).`,
        `**Le ticket :** le client, la date du dépôt, la date promise, le point de dépôt, le montant et l’état du paiement.`,
        `**La pièce :** un type (chemise, costume, robe, couette…), un code unique, une couleur ou une marque si vous la notez, les taches et défauts avec leurs photos, et le service demandé.`,
        `**Les événements de la pièce :** chaque scan, avec l’étape, l’heure, la personne et le poste ou la machine.`,
        `**La place :** le rail et le crochet où la pièce attend son client.`,
        `**Les messages :** ce qui a été envoyé au client, quand, et par quel canal.`,
      ], after: [
        `Avec ce modèle, la question « où est la troisième chemise ? » a une réponse : la dernière ligne de ses événements. Sans lui, elle n’en a pas.`,
      ] },
      { heading: 'Le dépôt au comptoir en moins d’une minute', body: [
        `Le samedi matin, la file avance au rythme du comptoir. Le dépôt doit être plus rapide sur l’écran que sur le carnet, sinon le carnet revient.`,
        `**Le dessin suit un dépôt construit pour l’exemple : un client, six pièces, un ticket et six étiquettes, en moins d’une minute.**`,
      ], visual: 'comptoir', after: [
        `Les durées du dessin sont choisies pour l’exemple ; elles disent l’objectif, pas une mesure. Voici comment le dépôt est construit.`,
      ], ordered: [
        `**Le numéro de téléphone d’abord.** Le client est retrouvé, ou créé en une ligne. Son dernier dépôt et ce que le comptoir a noté s’affichent.`,
        `**Les pièces sur de gros boutons.** Chemise, pantalon, costume, robe, couette : un toucher par pièce, un compteur sur chaque bouton. Vos types de pièces et vos services sont des réglages, pas du code.`,
        `**Les défauts notés pièce par pièce,** avec une photo prise par la tablette (voir plus bas).`,
        `**La date promise calculée,** sur la charge de l’atelier et vos règles, et modifiable par le comptoir avec une raison.`,
        `**Le paiement maintenant ou au retrait,** au choix du client et selon vos règles.`,
        `**Le ticket et les étiquettes imprimés,** et, si le client le veut, le ticket envoyé sur son téléphone.`,
      ] },
      { heading: 'Une étiquette par pièce, ou par sac : code-barres ou QR code', body: [
        `L’étiquette est ce qui permet de suivre la pièce. Sans elle, l’application suit des tickets, comme le carnet.`,
      ], list: [
        `**Une étiquette par pièce** pour ce qui se traite à l’unité : chemises, costumes, robes, manteaux.`,
        `**Une étiquette par sac** pour le linge traité en lot, par exemple le linge de maison ou celui d’un client professionnel, avec le nombre de pièces du sac.`,
        `**Un code-barres ou un QR code,** lu par un lecteur à main ou par la caméra d’un téléphone. Le code suffit ; le reste est dans l’application.`,
        `**Un code court lisible** imprimé à côté (par exemple 4821-3 : ticket 4821, troisième pièce), pour le jour où le lecteur ne lit pas.`,
        `**Le support de l’étiquette** se choisit avec vous et se teste avant le développement : une étiquette doit tenir pendant tout le passage à l’atelier.`,
        `**Une étiquette perdue** se remplace : on retrouve la pièce par son ticket et sa description, et on réimprime.`,
      ], after: [
        `Comment imprimer depuis une application, de l’étiquette au ticket, sur une imprimante thermique : [imprimer factures, tickets et étiquettes](${L.imprimer}).`,
      ] },
      { heading: 'Les étapes d’un article : reçu, trié, nettoyage, repassage, contrôlé, sur le rail, remis', body: [
        `Le principe : chaque fois qu’une pièce change d’étape, quelqu’un scanne son étiquette. Un scan, une seconde ; l’application sait où est la pièce, depuis quand, et qui l’a touchée.`,
        `**Choisissez une étape : le dessin place la chemise 4821-3 dans l’atelier, montre sa fiche, et ce que le client voit sur son téléphone à ce moment.**`,
      ], visual: 'parcours', after: [
        `Les sept étapes sont choisies pour le dessin. Chaque atelier a les siennes : certains ne trient pas, d’autres ajoutent un détachage ou une retouche. Les étapes sont des réglages.`,
        `Ce que le dessin montre : le comptoir n’a pas besoin d’appeler l’atelier, et le client n’a pas besoin d’appeler le comptoir. Voici comment le suivi est construit.`,
      ], ordered: [
        `**Un scan par étape,** au poste qui fait le travail, sur une tablette, un téléphone ou un lecteur fixe.`,
        `**Une durée normale par étape,** réglée par vous ; une pièce qui la dépasse passe en retard sur le tableau.`,
        `**Un contrôle avant le rail,** qui peut renvoyer la pièce à une étape précédente, avec la raison.`,
        `**Le ticket est prêt quand toutes ses pièces le sont.** Une pièce en retard retient le ticket, et la liste le montre.`,
        `**Les pièces confiées à un autre atelier,** si vous en confiez, sortent et rentrent avec un scan, comme un transfert.`,
      ] },
      { heading: 'Taches et défauts notés au dépôt, avec une photo', body: [
        `La tache « qui n’y était pas » se règle au dépôt, pas au retrait.`,
      ], list: [
        `**Une liste courte de défauts :** tache, accroc, bouton manquant, couleur passée, doublure abîmée, avec l’endroit sur la pièce.`,
        `**Une photo par défaut,** prise par la tablette du comptoir, gardée avec la pièce, avec son heure.`,
        `**Le défaut s’affiche à chaque étape :** au repassage et au contrôle, la personne voit ce qui a été noté au dépôt.`,
        `**Le client voit ce qui a été noté,** sur son ticket ou sur son téléphone, et peut le confirmer d’une signature à l’écran.`,
        `**Une réserve écrite,** si votre pressing en fait, quand le résultat n’est pas garanti sur une tache notée.`,
      ], after: [
        `Comment garder une photo qui fait foi, avec son heure et son empreinte : [des photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'La date promise, calculée sur la charge de l’atelier', body: [
        `« Pour jeudi » se dit au comptoir sans regarder l’atelier. L’application peut regarder à votre place.`,
      ], list: [
        `**Une durée par service,** réglée par vous : nettoyage simple, costume, couette, service rapide.`,
        `**La charge de l’atelier :** le nombre de pièces déjà promises pour chaque jour, comparé à ce que votre atelier traite d’habitude, chiffre que vous réglez.`,
        `**Une date proposée,** que le comptoir accepte ou change, avec une raison si elle est avancée.`,
        `**Les jours fermés** et les jours chargés que vous connaissez d’avance.`,
        `**Le retard vu le matin :** les pièces qui ne seront pas prêtes à la date promise apparaissent dans une liste, avant que le client ne se déplace.`,
      ], after: [
        `La capacité de votre atelier vient de vous ; l’application la reçoit comme réglage et l’ajuste quand vous le décidez.`,
      ] },
      { heading: 'Le message « prêt » : SMS ou WhatsApp, une intégration à construire', body: [
        `Le client qui sait que sa commande est prête vient la chercher. Celui qui ne le sait pas vient trop tôt, ou ne vient pas.`,
      ], list: [
        `**Le message part quand le ticket est prêt,** c’est-à-dire quand sa dernière pièce est sur le rail.`,
        `**Le canal se choisit :** SMS, WhatsApp, notification de l’application client. Chacun demande une intégration avec un fournisseur, un compte au nom du pressing, et un coût par envoi à vérifier avec lui.`,
        `**Des modèles de message** en arabe et en français, réglés une fois : prêt, retard, rappel.`,
        `**Le message de retard,** envoyé quand une pièce ne sera pas prête à la date promise, avec la nouvelle date.`,
        `**La trace de l’envoi :** envoyé, reçu si le canal le dit, échoué ; un échec se voit au comptoir.`,
        `**L’accord du client** pour les messages, demandé au dépôt et noté sur sa fiche.`,
      ], after: [
        `Quel canal pour quel message, et pourquoi certains n’arrivent pas : [les notifications d’une application](${L.notifications}). Les fournisseurs d’envoi de SMS sont recensés sur une page sourcée : [API SMS en Algérie](${L.listSms}).`,
      ] },
      { heading: 'Le retrait sans le ticket papier : numéro de téléphone ou code', body: [
        `Le ticket papier se perd. Le numéro de téléphone du client, lui, ne se perd pas.`,
      ], list: [
        `**Le client donne son numéro ;** ses tickets prêts s’affichent, avec la place de chaque pièce sur le rail.`,
        `**Ou il montre un code,** reçu dans son message ou dans l’application, que le comptoir scanne.`,
        `**Le comptoir vérifie l’identité** comme vous le décidez : un code envoyé au téléphone, un nom, ou les deux.`,
        `**Chaque pièce est scannée en sortant du rail ;** le ticket ne se ferme que si toutes ses pièces sont là.`,
        `**Un retrait partiel** se note : deux pièces sur trois remises, la troisième reste attendue.`,
        `**Le retrait par une autre personne** se note aussi, avec son nom.`,
      ], after: [
        `Comment vérifier un numéro de téléphone par un code envoyé : [connexion par code SMS ou WhatsApp](${L.otp}).`,
      ] },
      { heading: 'Cinq garde-fous, et les scènes du samedi qu’ils évitent', body: [
        `Les scènes du début ne demandent pas tout un logiciel pour disparaître. Chacune tombe avec un ou deux garde-fous précis.`,
        `**Allumez ou éteignez les garde-fous : chaque carte dit si la scène est évitée, évitée en partie ou revient, et la fiche du bas montre ce que la pièce garde.**`,
      ], visual: 'gardes', after: [
        `Au départ, l’étiquette, la photo et le rail sont allumés ; c’est une première version courante. Le message et le comptage viennent souvent ensuite, avec la livraison et les clients professionnels. Voici les cinq garde-fous, et ce qu’il faut construire pour chacun.`,
      ], ordered: [
        `**L’étiquette par pièce :** un code unique, scanné à chaque étape.`,
        `**La photo au dépôt :** prise par la tablette, attachée au défaut noté.`,
        `**La place sur le rail :** notée au moment où la pièce est accrochée, lue au retrait.`,
        `**Le message « prêt » :** une intégration avec un canal de message, et des modèles.`,
        `**Le comptage aux transferts :** chaque sac compté à la sortie et à l’arrivée, et un écart qui se voit tout de suite.`,
      ] },
      { heading: 'Les vêtements jamais retirés : relances et liste par ancienneté', body: [
        `Un vêtement prêt qui n’est pas retiré occupe une place, et il appartient à quelqu’un.`,
      ], list: [
        `**Une liste par ancienneté :** les tickets prêts depuis une semaine, un mois, plus, avec le client et la place sur le rail.`,
        `**Des relances,** aux délais que vous fixez, par le même canal que le message « prêt ».`,
        `**Une trace des relances :** combien, quand, par quel canal, et si le client a répondu.`,
        `**Un rail ou une réserve pour les pièces anciennes,** avec leur nouvelle place notée, pour libérer le rail du comptoir.`,
        `**Le paiement attendu** sur ces tickets, si le client n’a pas payé au dépôt.`,
      ], after: [
        `Ce que le pressing a le droit de faire des pièces jamais retirées, et après quel délai, est une question juridique : elle sort du cadre de cette page. L’application garde la trace ; la règle vient de vous et de votre conseil.`,
      ] },
      { heading: 'Le paiement au dépôt ou au retrait, et la session de caisse', body: [
        `La caisse qui ne correspond pas aux tickets vient très souvent de paiements faits à des moments différents.`,
      ], list: [
        `**Chaque ticket a un état de paiement :** payé au dépôt, acompte, à payer au retrait.`,
        `**Chaque paiement entre dans une session de caisse,** ouverte et fermée par une personne, au comptoir où il a été fait.`,
        `**Le retrait ne se ferme pas** tant que le reste dû n’est pas réglé, sauf décision notée d’une personne qui en a le droit.`,
        `**Les modes de paiement** que vous acceptez sont des réglages ; un paiement par carte ou en ligne est une intégration de plus.`,
        `**Les remises et les gestes commerciaux** portent un motif et le nom de la personne.`,
      ], after: [
        `Comment les sessions de caisse se construisent, du fond de caisse au comptage à l’aveugle : [la caisse ne tombe jamais juste](${L.caisse}). Ce que couvrent les logiciels de gestion commerciale autour de la caisse : [logiciels de gestion commerciale](${L.listCom}).`,
      ] },
      { heading: 'Cartes prépayées et abonnements : une option', body: [
        `Certains pressings vendent un crédit à l’avance ou un forfait mensuel. Si c’est votre cas, l’application peut le tenir.`,
      ], list: [
        `**Une carte prépayée :** un solde au nom du client, débité à chaque ticket, avec l’historique des mouvements.`,
        `**Un abonnement :** un nombre de pièces ou de collectes par mois, que l’application décompte.`,
        `**Le solde visible** au comptoir, sur le ticket et dans l’application du client.`,
        `**Une recharge** passe par la session de caisse, comme un paiement.`,
      ], after: [
        `Les règles commerciales de ces offres sont les vôtres ; cette page ne dit rien de leur traitement comptable ou fiscal.`,
      ] },
      { heading: 'La collecte et la livraison à domicile : créneaux, application du livreur, preuve de collecte', body: [
        `« Application pressing à domicile » est une recherche fréquente : le client veut qu’on vienne chercher ses vêtements, et qu’on les rapporte. C’est là que l’application mobile fait le plus de différence.`,
        `**Le dessin suit une tournée construite pour l’exemple : quatre arrêts, un compte et une photo à chaque arrêt, et le message que reçoit le client.**`,
      ], visual: 'domicile', after: [
        `Les arrêts, les créneaux et les nombres du dessin sont inventés. Trouver une porte quand l’adresse ne suffit pas : [livrer sans adresse](${L.adresse}) ; l’ordre des arrêts et les zones : [tournées de livraison](${L.tournees}). Voici comment la collecte et la livraison sont construites.`,
      ], ordered: [
        `**Le client choisit un créneau,** dans l’application ou par message, parmi ceux que vous ouvrez par quartier.`,
        `**L’adresse est un point sur la carte,** avec un repère écrit, parce qu’une adresse seule ne suffit pas toujours à trouver une porte.`,
        `**Les arrêts du jour forment une tournée,** dans un ordre que le livreur voit sur son téléphone.`,
        `**À la collecte, le livreur compte les pièces et prend une photo du sac ;** le client reçoit le compte et la photo.`,
        `**À l’atelier, le sac est recompté,** puis chaque pièce reçoit son étiquette ; un écart se voit tout de suite, au bon endroit.`,
        `**À la livraison, le livreur scanne le sac,** compte, photographie, et note le paiement s’il y en a un.`,
        `**Sans réseau dans un immeuble,** l’application du livreur garde tout sur le téléphone et envoie plus tard.`,
      ] },
      { heading: 'Plusieurs points de dépôt et un seul atelier : des sacs comptés au départ et à l’arrivée', body: [
        `Une chaîne de points de dépôt avec un atelier central perd ses pièces sur la route, pas au comptoir. Le remède est simple à dire : compter chaque sac à chaque passage.`,
        `**Faites varier le nombre de points de dépôt : les sacs partent vers l’atelier, le tableau de l’atelier se remplit, et le panneau du bas dit ce que le propriétaire sait sans comptage.**`,
      ], visual: 'atelier', after: [
        `Dans cet exemple construit, chaque point reçoit 40 pièces par jour, envoyées dans un sac et revenues dans un autre. Ces nombres sont choisis pour le dessin ; ce ne sont ni des mesures, ni des valeurs à suivre. Voici comment les transferts sont construits.`,
      ], ordered: [
        `**Un bon de transfert par sac :** le point de départ, le point d’arrivée, la liste des pièces, le nombre.`,
        `**Compté à la sortie, compté à l’arrivée,** par scan de chaque étiquette, ou par nombre pour un sac de linge en lot.`,
        `**Un écart bloque la réception du sac** jusqu’à ce qu’une personne écrive ce qu’elle a constaté.`,
        `**Le chauffeur a son écran :** les sacs à prendre, à remettre, et la signature à chaque passage.`,
        `**Chaque point voit ses pièces** à l’atelier, étape par étape, sans appeler.`,
        `**Les tarifs et les règles** peuvent être communs à tous les points ou propres à chacun.`,
      ] },
      { heading: 'Les clients professionnels : hôtels, restaurants, cliniques', body: [
        `Une blanchisserie qui travaille pour des hôtels, des restaurants ou des cliniques ne suit pas forcément les pièces une par une : elle compte souvent du linge par type, à l’aller et au retour.`,
      ], list: [
        `**Un compte par client professionnel,** avec ses types de linge : draps, housses, taies, serviettes, nappes, tenues de travail.`,
        `**Le comptage à l’enlèvement,** par type, sur le téléphone du livreur, signé par une personne du client.`,
        `**Le comptage au retour,** par type, avec l’écart par rapport à l’enlèvement, visible des deux côtés.`,
        `**Le bon de livraison** imprimé ou envoyé, avec les deux comptes.`,
        `**Le relevé mensuel :** la somme des bons du mois, par type, que le client peut vérifier ligne par ligne.`,
        `**Les pièces abîmées ou refusées,** notées à part, avec une photo.`,
        `**Un accès pour le client professionnel,** s’il le souhaite, pour voir ses bons et ses écarts.`,
      ], after: [
        `Cette page ne dit rien des règles de facturation : la façon de facturer ces comptes est la vôtre, et vos obligations sont à voir avec votre conseil. Ce que couvrent les logiciels de facturation : [logiciels de facturation](${L.listFact}). Du côté de l’hôtel, les chambres et le ménage : [logiciel de gestion hôtelière](${L.hotel}). Du côté d’une cuisine, les relevés et la traçabilité : [logiciel HACCP](${L.haccp}).`,
      ] },
      { heading: 'Comment elle est construite (1) : un écran d’atelier pour des mains mouillées, et un réseau faible', body: [
        `Un atelier de pressing est souvent chaud, parfois humide, et le Wi-Fi n’y passe pas toujours. L’écran de l’atelier se juge là, pas dans un bureau.`,
      ], list: [
        `**De gros boutons** et un scan qui suffit : à chaque poste, la personne scanne et touche un seul bouton.`,
        `**Un lecteur ou un téléphone** fixé au poste, plutôt qu’une tablette qu’on pose et qu’on cherche.`,
        `**Un fort contraste,** lisible de loin, et un son ou une vibration qui confirme chaque scan.`,
        `**Une base sur l’appareil :** les tickets en cours et les étiquettes sont sur le poste ; un scan marche sans réseau.`,
        `**Une file d’envoi :** chaque scan part avec son heure et un identifiant unique ; quand le réseau revient, la file se vide sans doublon.`,
        `**Un état visible :** « tout est envoyé » ou « n scans en attente ».`,
      ], after: [
        `Le détail technique de la file d’attente, des identifiants et des conflits : [application hors ligne et synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Comment elle est construite (2) : un compte par personne, et la trace de qui a changé un ticket', body: [
        `Un ticket modifié, une remise accordée, une date avancée : la question n’est pas de l’interdire, mais de savoir qui l’a fait.`,
      ], list: [
        `**Un compte par personne,** même sur un poste partagé : on change de personne avec un code court ou un badge.`,
        `**Des rôles :** le comptoir dépose et remet, l’atelier scanne, le livreur collecte et livre, le gérant règle et corrige, le propriétaire lit tout.`,
        `**Une modification ne remplace rien :** elle crée une ligne avec la valeur d’avant, l’auteur, l’heure et la raison.`,
        `**Les gestes sensibles demandent un droit :** annuler un ticket, changer un tarif, rendre une pièce sans paiement.`,
        `**Un journal** que le propriétaire lit, filtré par personne, par point ou par type de changement.`,
      ], after: [
        `Ces sujets ont leur page : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'L’application ou la page de suivi du client', body: [
        `Le client n’a pas toujours besoin d’installer une application. Une page de suivi, ouverte depuis le message, suffit souvent ; une application se justifie quand la collecte à domicile ou les abonnements comptent.`,
      ], list: [
        `**La connexion par numéro de téléphone,** avec un code envoyé, sans mot de passe.`,
        `**Le suivi de chaque ticket,** étape par étape, comme dans le dessin plus haut.`,
        `**La demande de collecte,** avec le créneau et l’adresse sur la carte.`,
        `**L’historique** des tickets, des paiements et, s’il y en a, du solde prépayé.`,
        `**Les taches notées et leurs photos,** pour que le client voie ce qui a été noté au dépôt.`,
        `**L’arabe et le français,** au choix du client.`,
      ], after: [
        `Publier une application au nom de votre entreprise sur Google Play et l’App Store : [publier une application](${L.publier}).`,
      ] },
      { heading: 'Le tableau de bord du propriétaire', body: [
        `Le propriétaire veut savoir, chaque matin, ce qui est en retard et ce qui dort sur les rails, sans passer derrière le comptoir.`,
      ], list: [
        `**Les pièces à l’atelier, par étape,** et celles qui ont dépassé la durée normale.`,
        `**Les tickets en retard** par rapport à la date promise, avec le client à prévenir.`,
        `**Les non-retirés,** par ancienneté, et les relances faites.`,
        `**Le chiffre du jour et du mois,** par point de dépôt, par service et par mode de paiement.`,
        `**Les écarts :** sacs comptés avec une différence, caisses qui ne tombent pas juste, linge professionnel contesté.`,
        `**Les pièces par personne et par poste,** pour organiser l’atelier, pas pour surveiller.`,
      ], after: [
        `Un tableau de bord qui dit à quelle heure ses chiffres ont été calculés : [tableau de bord en temps réel](${L.tableau}).`,
      ] },
      { heading: 'Arabe et français, impression des tickets et des étiquettes, hébergement, exports', body: [
        `Les questions de fond, à régler avant de choisir.`,
      ], list: [
        `**L’arabe et le français,** à l’écran, sur les tickets, sur les étiquettes et dans les messages, avec une mise en page de droite à gauche pour l’arabe.`,
        `**L’impression :** une imprimante thermique pour les tickets, une imprimante d’étiquettes si vos étiquettes en demandent une, reliées par le réseau, en USB ou en Bluetooth. Le modèle se choisit et se teste avant le développement.`,
        `**L’hébergement :** chez un hébergeur en Algérie ou en Europe, selon vos choix ; les postes n’ont besoin du serveur que pour synchroniser.`,
        `**Les sauvegardes :** où elles sont, et quand la restauration a été essayée pour la dernière fois.`,
        `**Les comptes à votre nom :** l’hébergement, les comptes des stores, les comptes d’envoi de messages et le code appartiennent au pressing.`,
        `**Les exports :** tableur pour travailler, et une liaison avec votre logiciel de comptabilité ou de gestion si vous en avez un.`,
      ], after: [
        `Pour aller plus loin : [héberger en Algérie ou en Europe](${L.heberger}), [sauvegardes et restauration testée](${L.sauvegarde}).`,
      ] },
      { heading: 'Passer du carnet au logiciel : par où commencer', body: [
        `Un pressing ne change pas d’outil un samedi. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos types de pièces et vos services d’abord,** listés avec le comptoir, et vos étapes d’atelier, listées avec l’atelier.`,
        `**Une première version :** le dépôt par numéro de téléphone, l’étiquette par pièce, les étapes, la place sur le rail et le retrait sans ticket. Elle se montre en quelques démonstrations, sur vos vrais types de pièces.`,
        `**Un essai sur un comptoir,** pendant une semaine calme, avec le carnet à côté pour comparer.`,
        `**Le paiement et la session de caisse,** puis le message « prêt ».`,
        `**Ensuite seulement :** la collecte à domicile, les autres points de dépôt, les clients professionnels.`,
        `**Les tickets en cours** sont saisis une fois, au démarrage ; les anciens restent dans le carnet.`,
      ], after: [
        `**Le carnet s’arrête à une date.** Pour chaque comptoir passé dans l’application, le carnet disparaît le même jour. Sans cette règle, deux registres vivent côte à côte, et l’un des deux est faux.`,
      ] },
      { heading: 'Trois erreurs qui renvoient au carnet', body: [
        `Les logiciels de pressing abandonnés se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Un dépôt plus lent que le carnet.** Trop d’écrans, trop de champs : la file s’allonge et le comptoir revient au papier. Le remède : de gros boutons, et seulement ce qui sert.`,
        `**Des étiquettes qui ne tiennent pas.** Une étiquette qui se détache en route fait perdre la trace au milieu de l’atelier. Le remède : tester le support d’étiquette avant de développer.`,
        `**Un atelier qui ne scanne pas.** Si un poste saute le scan, l’application ne sait plus rien. Le remède : un lecteur à chaque poste, et un scan qui ne coûte qu’un geste.`,
      ], after: [
        `Aucune de ces erreurs ne tient au code. Elles se règlent par des choix faits avant la mise en service, avec les personnes du comptoir et de l’atelier.`,
      ] },
      { heading: 'Les meilleurs logiciels de pressing et les meilleures entreprises pour en développer un : comment choisir', body: [
        `Quel est le meilleur logiciel pressing, la meilleure application pressing, et quelle entreprise peut en développer une en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de vos points de dépôt, de vos clients professionnels et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Top entreprises de développement d’applications (critères publiés)](${L.listTopApp})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
        `[Développement de logiciel sur mesure (projets décrits)](${L.listSur})`,
        `[Logiciels de gestion commerciale](${L.listCom})`,
        `[Applications de livraison](${L.listLiv})`,
        `[API SMS en Algérie](${L.listSms})`,
        `[Logiciels de facturation](${L.listFact})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de pressing : elles servent à situer les outils de gestion commerciale, de livraison, d’envoi de messages et de facturation, et les sociétés qui construisent des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Combien de temps prend un dépôt de six pièces ?** Chronométrez-le au comptoir, avec une tache à noter.`,
        `**L’application suit-elle la pièce ou seulement le ticket ?** Demandez où est la troisième chemise d’un ticket.`,
        `**Les étapes et les types de pièces sont-ils des réglages ?** Demandez à ajouter une étape devant vous.`,
        `**Le scan marche-t-il sans réseau ?** Coupez le Wi-Fi, scannez trois pièces, puis rallumez.`,
        `**Le retrait se fait-il sans le ticket papier ?** Essayez avec un numéro de téléphone.`,
        `**Le message « prêt » est-il construit, et par quel canal ?** Demandez qui paie les envois et à quel nom est le compte.`,
        `**Les sacs se comptent-ils à chaque transfert ?** Demandez ce qui se passe quand il manque une pièce.`,
        `**Peut-on changer un ticket sans trace ?** Essayez.`,
        `**Les tickets, les étiquettes et les messages sont-ils en arabe et en français ?**`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre logiciel pressing', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un logiciel pressing, Symloop part de votre comptoir et de votre atelier : un dépôt rapide sur de gros boutons, une étiquette par pièce, des étapes scannées même sans réseau, le rail, le message « prêt », la collecte à domicile, des sacs comptés entre vos points, et le tableau de bord du propriétaire. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez l’application fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. L’application vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le mobile, le web et l’IA dans la même équipe.** La même équipe construit l’application du comptoir et de l’atelier, l’application du livreur, la page ou l’application du client et le tableau de bord web. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, les étiquettes, les imprimantes, les canaux de message, l’hébergement et les étapes de mise en service s’écrivent avant de signer, projet par projet. Cette page ne décrit aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire une application mobile, une plateforme web ou un logiciel sur mesure pour votre pressing, votre blanchisserie ou votre réseau de points de dépôt, en Algérie ou depuis l’étranger. Si un logiciel pressing du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [sessions de caisse](${L.caisse}), [livrer sans adresse](${L.adresse}), [tournées de livraison](${L.tournees}), [connexion par code SMS ou WhatsApp](${L.otp}), [logiciel de gestion hôtelière](${L.hotel}).`,
        `Pour en parler, trois lignes suffisent : le nombre de comptoirs et d’ateliers, le nombre de pièces un jour normal, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel pressing ?', a: `C’est une application qui suit chaque vêtement du dépôt au retrait. Au comptoir, elle retrouve le client par son numéro, enregistre les pièces sur de gros boutons, note les taches avec une photo et calcule la date promise. Chaque pièce porte une étiquette scannée à chaque étape de l’atelier jusqu’à sa place sur le rail ; le client reçoit un message quand c’est prêt et retire sa commande sans le ticket papier.` },
        { q: 'Quelle différence entre un logiciel pressing et un carnet de tickets ?', a: `Le carnet suit le ticket ; le logiciel suit la pièce. Le carnet ne dit pas où est la troisième chemise, ne prévient pas le client, ne compte rien à la sortie d’un sac et ne se lit que sur place. Le logiciel donne la dernière étape de chaque pièce, sa place sur le rail, les retards, les non-retirés et les écarts, pour un ou plusieurs points de dépôt.` },
        { q: 'Comment l’application suit-elle chaque vêtement dans l’atelier ?', a: `Chaque pièce reçoit au dépôt une étiquette avec un code-barres ou un QR code. À chaque étape (tri, nettoyage, repassage, contrôle, rail), la personne scanne l’étiquette ; l’application garde l’étape, l’heure, la personne et le poste. Une pièce qui reste trop longtemps à une étape passe en retard, et le ticket n’est prêt que quand toutes ses pièces le sont.` },
        { q: 'Le client peut-il retirer sa commande sans le ticket papier ?', a: `Oui. Il donne son numéro de téléphone, ou montre un code reçu par message ; ses tickets prêts s’affichent avec la place de chaque pièce sur le rail. Le comptoir vérifie l’identité comme vous le décidez, scanne chaque pièce en sortie, et note un retrait partiel ou un retrait par une autre personne.` },
        { q: 'Comment éviter les litiges sur les taches ?', a: `En notant les défauts au dépôt, pièce par pièce, avec une photo prise par la tablette et gardée avec son heure. Le défaut s’affiche au repassage et au contrôle, le client voit ce qui a été noté et peut le confirmer à l’écran. Au retrait, la photo du dépôt montre ce qu’il y avait avant le nettoyage.` },
        { q: 'Comment le client est-il prévenu que sa commande est prête ?', a: `Le message part quand la dernière pièce du ticket est sur le rail, par SMS, WhatsApp ou notification de l’application client. Chaque canal demande une intégration avec un fournisseur et un compte au nom du pressing, avec un coût par envoi à vérifier. Des modèles en arabe et en français servent aussi pour le retard et les relances.` },
        { q: 'Comment fonctionne une application pressing à domicile ?', a: `Le client choisit un créneau et place son adresse sur la carte. Les arrêts du jour forment une tournée sur le téléphone du livreur. À la collecte, le livreur compte les pièces et photographie le sac ; le client reçoit le compte et la photo. À l’atelier, le sac est recompté puis chaque pièce est étiquetée ; à la livraison, le livreur scanne, compte et photographie encore. L’application du livreur marche sans réseau.` },
        { q: 'Un logiciel de caisse pour pressing gère-t-il le paiement au dépôt et au retrait ?', a: `Oui. Chaque ticket a un état de paiement (payé au dépôt, acompte, à payer au retrait), et chaque paiement entre dans une session de caisse ouverte et fermée par une personne. Le retrait ne se ferme pas tant que le reste dû n’est pas réglé, sauf décision notée d’une personne qui en a le droit. Les remises portent un motif et un nom.` },
        { q: 'Un logiciel blanchisserie peut-il gérer le linge des hôtels et des restaurants ?', a: `Oui. Chaque client professionnel a son compte et ses types de linge. Le linge est compté par type à l’enlèvement et au retour, sur le téléphone du livreur, avec l’écart visible des deux côtés ; le bon de livraison porte les deux comptes, et un relevé mensuel les additionne. Cette page ne dit rien des règles de facturation, qui sont à voir avec votre conseil.` },
        { q: 'Comment gérer plusieurs points de dépôt et un atelier central ?', a: `Chaque sac a un bon de transfert, et il est compté à la sortie et à l’arrivée, par scan des étiquettes ou par nombre. Un écart bloque la réception du sac jusqu’à ce qu’une personne écrive ce qu’elle a constaté. Chaque point voit ses pièces à l’atelier étape par étape, et le propriétaire voit tous les points sur un tableau de bord.` },
        { q: 'Logiciel pressing du marché ou application sur mesure : comment choisir ?', a: `Un logiciel du marché convient s’il suit votre façon de travailler sans détour, suit la pièce et pas seulement le ticket, marche sans réseau et parle arabe et français. Le sur-mesure se justifie quand vos points de dépôt, votre collecte à domicile, vos clients professionnels ou vos liaisons avec d’autres logiciels sortent de ce qu’il prévoit. Dans les deux cas, chronométrez un dépôt au comptoir et coupez le Wi-Fi pendant l’essai.` },
        { q: 'Qui peut développer une application pressing en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Une application faite pour votre pressing se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une application mobile, une plateforme web ou un logiciel sur mesure. Cette page ne donne aucun prix : il dépend des écrans, du nombre de points, de la collecte à domicile, des canaux de message et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Le carnet suit le ticket. La pièce, elle, voyage seule dans l’atelier.' },
      { after: 9, text: 'Le ticket papier se perd. Le numéro de téléphone du client, non.' },
    ],
    cta: { eyebrow: 'Votre logiciel pressing', title: 'Parlons de votre comptoir, de votre atelier et de vos tournées', body: 'Envoyez trois lignes : le nombre de comptoirs et d’ateliers, le nombre de pièces un jour normal, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.caisse, kind: 'Caisse', name: 'Sessions de caisse : fond de caisse, comptage à l’aveugle, écart, dépôt' },
      { href: L.adresse, kind: 'Livraison', name: 'Livrer sans adresse : point GPS, repère, zones, confirmation' },
      { href: L.tournees, kind: 'Tournées', name: 'Tournées de livraison : zones, charge, ordre des arrêts' },
      { href: L.otp, kind: 'Connexion', name: 'Connexion par code SMS ou WhatsApp : numéro, code, coût par envoi' },
      { href: L.hotel, kind: 'Hôtel', name: 'Logiciel de gestion hôtelière : chambres, réservations, ménage' },
      { href: L.haccp, kind: 'HACCP', name: 'Logiciel HACCP : relevés de température, nettoyage, étiquettes' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, file d’attente, conflits' },
      { href: L.photos, kind: 'Photos', name: 'Des photos qui font foi : capture, envoi, horodatage' },
      { href: L.imprimer, kind: 'Impression', name: 'Imprimer factures, tickets et étiquettes depuis une application' },
      { href: L.notifications, kind: 'Messages', name: 'Notifications : push, SMS, WhatsApp, quel canal pour quel message' },
      { href: L.droits, kind: 'Droits', name: 'Rôles, droits et journal d’audit : qui a changé quoi' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Dry cleaning software · App · Ticket, tag per item, workshop, rail, collection, home delivery · Algeria · 2027', title: 'Dry cleaning software in Algeria (2027): an app for tickets, tracking each item, collection and home delivery, and how it is built',
    dek: 'Dry cleaning software in Algeria (“logiciel pressing”): what a dry cleaning and laundry app does when everything sits in a ticket book and on rails where nobody can find anything. Drop-off at the counter in under a minute; a tag per item; the workshop steps; stains noted with a photo; the due date computed; the “ready” message; collection without the paper ticket; garments never collected; payment and the till session; pickup and delivery at home; several drop-off points and one workshop; hotels, restaurants and clinics; and how the app is built: a workshop screen for wet hands, no network needed, one account per person, a trace of every change, thermal printing, Arabic and French.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Dry cleaning software', 'Dry cleaning app', 'Laundry management software', 'Dry cleaning POS', 'Laundry software', 'Laundry pickup and delivery app', 'Tag per item and workshop tracking', 'Collection without a paper ticket', 'Linen pickup and delivery'],
    intro: [
      `**Dry cleaning software is an app that follows each garment from the counter to the rail, and hands it back to the right customer without the paper ticket.** At drop-off, it finds the customer by phone number, records the items by tapping big buttons, notes stains with a photo and computes the due date. Then each item carries a tag scanned at every workshop step, up to its place on the rail; the customer gets a message when it is ready, and collects the order with their number.`,
      `This page is for owners and managers of dry cleaners (“pressings”), laundries, chains of drop-off points with a central workshop, and laundries working for hotels, restaurants or clinics, in Algeria. You may have searched for “dry cleaning software”, “dry cleaning app”, “laundry management software”, “dry cleaning POS”, “laundry software” or “laundry pickup and delivery app”, or their French versions (“logiciel pressing”, “application pressing à domicile”). It says what such an app does, how it is built, and how to choose one or have one built.`,
      `**This page is about software, and only software.** It says nothing about cleaning products, machines or methods, and gives no rule on prices, invoicing or tax; legal and regulatory questions, including what happens to garments never collected, are outside its scope. It names no product and gives no price; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'A Saturday at the counter: seven scenes from a dry cleaner', body: [
        `Here is a dry cleaner built for the example: a shop with a counter, a workshop behind it, two rails of finished garments, a till, and a few business customers. Everything is invented; it is a constructed example. A manager will still recognise their Saturday.`,
      ], list: [
        `**The shirt nobody can find.** The customer dropped off three shirts; they get two back. The book says “3 shirts”, nothing more. Nobody knows whether the third is on a rail, in a machine, or gone in another customer’s bag.`,
        `**The lost paper ticket.** The customer comes back without their ticket. Staff leaf through the stub book, look for the name, search the rails. Ten minutes, and a growing queue.`,
        `**The suit promised for Thursday.** Thursday evening, the customer is at the counter. The suit is still in the workshop, waiting to be ironed. Nobody had seen it was late, nobody had told them.`,
        `**The stain “that wasn’t there”.** At collection, the customer points to a stain and says it was not there at drop-off. Nothing was noted. It is their word against the counter’s.`,
        `**Garments never collected.** Items finished months ago take up the rails. Nobody knows whose they are, how long they have been waiting, or whether the customer was told.`,
        `**The till that does not match the tickets.** At night, the drawer does not match the day’s tickets: some customers paid at drop-off, others at collection, others “next time”.`,
        `**The hotel’s linen.** At the end of the month, the hotel says it handed over more sheets than it got back. The laundry has its count, the hotel has its own, and nothing settles it.`,
      ], after: [
        `None of these scenes comes from a lack of care. Paper follows the ticket, not the item; it does not say where a garment is, warns nobody, and counts nothing when a bag leaves. An app that follows each item changes these seven scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: what dry cleaning software does, in ten lines', body: [
        `Dry cleaning software, or a dry cleaning app, is a tool shared by the counter, the workshop, the drivers and the owner, with a page or an app for the customer. Here is what it holds.`,
      ], list: [
        `**The customer, found by phone number,** with their history and what the counter has noted about them.`,
        `**Drop-off in under a minute:** items picked on big buttons, stains noted with a photo, the due date computed.`,
        `**A tag per item,** or per bag, with a barcode or a QR code.`,
        `**The workshop steps,** item by item: received, sorted, cleaning, ironing, checked, on the rail, handed over.`,
        `**The place on the rail,** recorded when the item is hung there.`,
        `**The “ready” message** to the customer, by SMS or WhatsApp.`,
        `**Collection without a paper ticket,** by phone number or by code.`,
        `**Payment** at drop-off or at collection, in a till session.`,
        `**Pickup and delivery at home,** with the driver’s app.`,
        `**The owner’s dashboard:** items by step, delays, uncollected items, turnover per drop-off point.`,
      ], after: [
        `**How it is built:** a workshop screen that works with wet hands and a weak network, a database on the device that syncs later, one account per person and a trace of every change, printing of tickets and tags on a thermal printer, Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf dry cleaning software fits if it follows the way you work without workarounds. An app made for your dry cleaner, your drop-off points or your business customers is ordered from a development company. Symloop, a software company in Algiers and Sétif, builds iOS and Android apps, web platforms and custom software; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'What the app follows: the item, not just the ticket', body: [
        `This is the choice that separates a ticket book from real dry cleaning software. The ticket groups what the customer dropped off; the item is what travels through the workshop, and it is the item that gets lost.`,
      ], list: [
        `**The customer:** a phone number, a name, and whatever the counter chooses to note (a preference, a remark).`,
        `**The ticket:** the customer, the drop-off date, the due date, the drop-off point, the amount and the payment status.`,
        `**The item:** a type (shirt, suit, dress, duvet…), a unique code, a colour or brand if you note it, stains and defects with their photos, and the service requested.`,
        `**The item’s events:** each scan, with the step, the time, the person and the station or machine.`,
        `**The place:** the rail and the hook where the item waits for its customer.`,
        `**The messages:** what was sent to the customer, when, and through which channel.`,
      ], after: [
        `With this model, the question “where is the third shirt?” has an answer: the last line of its events. Without it, there is none.`,
      ] },
      { heading: 'Drop-off at the counter in under a minute', body: [
        `On Saturday morning, the queue moves at the counter’s pace. Drop-off must be faster on screen than in the book, or the book comes back.`,
        `**The drawing follows a drop-off built for the example: one customer, six items, one ticket and six tags, in under a minute.**`,
      ], visual: 'comptoir', after: [
        `The durations in the drawing are chosen for the example; they state the goal, not a measurement. Here is how drop-off is built.`,
      ], ordered: [
        `**The phone number first.** The customer is found, or created in one line. Their last drop-off and what the counter noted appear.`,
        `**Items on big buttons.** Shirt, trousers, suit, dress, duvet: one tap per item, a counter on each button. Your item types and services are settings, not code.`,
        `**Defects noted item by item,** with a photo taken by the tablet (see below).`,
        `**The due date computed,** from the workshop load and your rules, and changeable by the counter with a reason.`,
        `**Payment now or at collection,** as the customer chooses and according to your rules.`,
        `**The ticket and tags printed,** and, if the customer wants, the ticket sent to their phone.`,
      ] },
      { heading: 'A tag per item, or per bag: barcode or QR code', body: [
        `The tag is what makes it possible to follow the item. Without it, the app follows tickets, like the book.`,
      ], list: [
        `**A tag per item** for whatever is handled one by one: shirts, suits, dresses, coats.`,
        `**A tag per bag** for linen handled in batches, for example household linen or a business customer’s linen, with the number of items in the bag.`,
        `**A barcode or a QR code,** read by a handheld scanner or a phone camera. The code is enough; the rest is in the app.`,
        `**A short readable code** printed next to it (for example 4821-3: ticket 4821, third item), for the day the scanner will not read.`,
        `**The tag material** is chosen with you and tested before development: a tag must hold for the whole trip through the workshop.`,
        `**A lost tag** is replaced: the item is found by its ticket and description, and the tag reprinted.`,
      ], after: [
        `How to print from an app, from tags to tickets, on a thermal printer: [printing invoices, receipts and labels](${L.imprimer}).`,
      ] },
      { heading: 'An item’s steps: received, sorted, cleaning, ironing, checked, on the rail, handed over', body: [
        `The principle: each time an item changes step, someone scans its tag. One scan, one second; the app knows where the item is, since when, and who handled it.`,
        `**Choose a step: the drawing places shirt 4821-3 in the workshop, shows its record, and what the customer sees on their phone at that moment.**`,
      ], visual: 'parcours', after: [
        `The seven steps are chosen for the drawing. Each workshop has its own: some do not sort, others add spot cleaning or alterations. Steps are settings.`,
        `What the drawing shows: the counter does not need to call the workshop, and the customer does not need to call the counter. Here is how tracking is built.`,
      ], ordered: [
        `**One scan per step,** at the station that does the work, on a tablet, a phone or a fixed scanner.`,
        `**A normal duration per step,** set by you; an item that goes over it shows as late on the board.`,
        `**A check before the rail,** which can send the item back to an earlier step, with the reason.`,
        `**The ticket is ready when all its items are.** A late item holds the ticket back, and the list shows it.`,
        `**Items sent to another workshop,** if you send any, go out and come back with a scan, like a transfer.`,
      ] },
      { heading: 'Stains and defects noted at drop-off, with a photo', body: [
        `The stain “that wasn’t there” is settled at drop-off, not at collection.`,
      ], list: [
        `**A short list of defects:** stain, tear, missing button, faded colour, damaged lining, with where it is on the item.`,
        `**One photo per defect,** taken by the counter tablet, kept with the item, with its time.`,
        `**The defect shows at every step:** at ironing and at the check, the person sees what was noted at drop-off.`,
        `**The customer sees what was noted,** on their ticket or phone, and can confirm it with a signature on screen.`,
        `**A written reservation,** if your dry cleaner uses one, when the result on a noted stain is not guaranteed.`,
      ], after: [
        `How to keep a photo that stands as proof, with its time and fingerprint: [photos that stand as proof](${L.photos}).`,
      ] },
      { heading: 'The due date, computed from the workshop load', body: [
        `“For Thursday” is said at the counter without looking at the workshop. The app can look for you.`,
      ], list: [
        `**A duration per service,** set by you: standard cleaning, suit, duvet, express service.`,
        `**The workshop load:** the number of items already promised for each day, compared with what your workshop usually handles, a figure you set.`,
        `**A proposed date,** which the counter accepts or changes, with a reason if it is brought forward.`,
        `**Closed days** and busy days you know in advance.`,
        `**The delay seen in the morning:** items that will not be ready on the promised date appear on a list, before the customer makes the trip.`,
      ], after: [
        `Your workshop’s capacity comes from you; the app receives it as a setting and adjusts it when you decide.`,
      ] },
      { heading: 'The “ready” message: SMS or WhatsApp, an integration to build', body: [
        `A customer who knows the order is ready comes to collect it. One who does not comes too early, or not at all.`,
      ], list: [
        `**The message goes out when the ticket is ready,** that is, when its last item is on the rail.`,
        `**The channel is chosen:** SMS, WhatsApp, a notification in the customer app. Each needs an integration with a provider, an account in the dry cleaner’s name, and a cost per message to check with that provider.`,
        `**Message templates** in Arabic and French, set once: ready, delay, reminder.`,
        `**The delay message,** sent when an item will not be ready on the promised date, with the new date.`,
        `**A trace of the send:** sent, delivered if the channel reports it, failed; a failure shows at the counter.`,
        `**The customer’s consent** to messages, asked at drop-off and noted on their record.`,
      ], after: [
        `Which channel for which message, and why some never arrive: [an app’s notifications](${L.notifications}). SMS providers are listed on a sourced page: [SMS APIs in Algeria](${L.listSms}).`,
      ] },
      { heading: 'Collection without the paper ticket: phone number or code', body: [
        `The paper ticket gets lost. The customer’s phone number does not.`,
      ], list: [
        `**The customer gives their number;** their ready tickets appear, with each item’s place on the rail.`,
        `**Or they show a code,** received in their message or in the app, which the counter scans.`,
        `**The counter checks identity** as you decide: a code sent to the phone, a name, or both.`,
        `**Each item is scanned as it leaves the rail;** the ticket only closes when all its items are there.`,
        `**A partial collection** is recorded: two items of three handed over, the third still expected.`,
        `**Collection by someone else** is recorded too, with their name.`,
      ], after: [
        `How to check a phone number with a code sent to it: [log-in with an SMS or WhatsApp code](${L.otp}).`,
      ] },
      { heading: 'Five safeguards, and the Saturday scenes they prevent', body: [
        `The opening scenes do not need a whole software package to disappear. Each one falls with one or two precise safeguards.`,
        `**Switch the safeguards on or off: each card says whether the scene is avoided, partly avoided or comes back, and the record at the bottom shows what the item keeps.**`,
      ], visual: 'gardes', after: [
        `At the start, the tag, the photo and the rail are on; that is a common first version. The message and the count often come next, with delivery and business customers. Here are the five safeguards, and what has to be built for each.`,
      ], ordered: [
        `**The tag per item:** a unique code, scanned at every step.`,
        `**The photo at drop-off:** taken by the tablet, attached to the noted defect.`,
        `**The place on the rail:** recorded when the item is hung, read at collection.`,
        `**The “ready” message:** an integration with a messaging channel, and templates.`,
        `**The count at transfers:** each bag counted when it leaves and when it arrives, and a gap that shows at once.`,
      ] },
      { heading: 'Garments never collected: reminders and a list by age', body: [
        `A finished garment that is not collected takes up space, and it belongs to someone.`,
      ], list: [
        `**A list by age:** tickets ready for a week, a month, longer, with the customer and the place on the rail.`,
        `**Reminders,** at intervals you set, through the same channel as the “ready” message.`,
        `**A trace of reminders:** how many, when, through which channel, and whether the customer replied.`,
        `**A rail or a store room for old items,** with their new place recorded, to free the counter rail.`,
        `**The payment still due** on those tickets, if the customer did not pay at drop-off.`,
      ], after: [
        `What a dry cleaner may do with items never collected, and after how long, is a legal question: it is outside the scope of this page. The app keeps the trace; the rule comes from you and your adviser.`,
      ] },
      { heading: 'Payment at drop-off or at collection, and the till session', body: [
        `A till that does not match the tickets very often comes from payments made at different moments.`,
      ], list: [
        `**Each ticket has a payment status:** paid at drop-off, deposit, to pay at collection.`,
        `**Each payment goes into a till session,** opened and closed by one person, at the counter where it was made.`,
        `**Collection does not close** until the balance is paid, unless someone with the right records a decision.`,
        `**The payment methods** you accept are settings; card or online payment is one more integration.`,
        `**Discounts and goodwill gestures** carry a reason and the person’s name.`,
      ], after: [
        `How till sessions are built, from the opening float to the blind count: [the till never balances](${L.caisse}). What sales management software covers around the till: [sales management software](${L.listCom}).`,
      ] },
      { heading: 'Prepaid cards and subscriptions: an option', body: [
        `Some dry cleaners sell credit in advance or a monthly plan. If you do, the app can hold it.`,
      ], list: [
        `**A prepaid card:** a balance in the customer’s name, debited at each ticket, with the history of movements.`,
        `**A subscription:** a number of items or pickups per month, which the app counts down.`,
        `**The balance shown** at the counter, on the ticket and in the customer app.`,
        `**A top-up** goes through the till session, like a payment.`,
      ], after: [
        `The commercial rules of these offers are yours; this page says nothing about their accounting or tax treatment.`,
      ] },
      { heading: 'Pickup and delivery at home: slots, the driver’s app, proof of pickup', body: [
        `“Laundry pickup and delivery app” (in French, “application pressing à domicile”) is a frequent search: customers want their clothes picked up and brought back. This is where the mobile app makes the biggest difference.`,
        `**The drawing follows a round built for the example: four stops, a count and a photo at each stop, and the message the customer receives.**`,
      ], visual: 'domicile', after: [
        `The stops, slots and numbers in the drawing are invented. Finding a door when the address is not enough: [delivering without an address](${L.adresse}); the order of stops and zones: [delivery rounds](${L.tournees}). Here is how pickup and delivery are built.`,
      ], ordered: [
        `**The customer picks a slot,** in the app or by message, among those you open per neighbourhood.`,
        `**The address is a point on the map,** with a written landmark, because an address alone is not always enough to find a door.`,
        `**The day’s stops form a round,** in an order the driver sees on their phone.`,
        `**At pickup, the driver counts the items and photographs the bag;** the customer receives the count and the photo.`,
        `**At the workshop, the bag is counted again,** then each item gets its tag; a gap shows at once, in the right place.`,
        `**At delivery, the driver scans the bag,** counts, photographs, and records the payment if there is one.`,
        `**With no network in a building,** the driver’s app keeps everything on the phone and sends it later.`,
      ] },
      { heading: 'Several drop-off points and one workshop: bags counted out and counted in', body: [
        `A chain of drop-off points with a central workshop loses its items on the road, not at the counter. The fix is simple to state: count every bag at every handover.`,
        `**Change the number of drop-off points: bags head to the workshop, the workshop board fills up, and the bottom panel says what the owner knows without counting.**`,
      ], visual: 'atelier', after: [
        `In this constructed example, each point receives 40 items a day, sent in one bag and returned in another. These numbers are chosen for the drawing; they are neither measurements nor values to follow. Here is how transfers are built.`,
      ], ordered: [
        `**A transfer note per bag:** the point it leaves, the point it reaches, the list of items, the number.`,
        `**Counted out, counted in,** by scanning each tag, or by number for a bag of batch linen.`,
        `**A gap blocks receipt of the bag** until someone writes down what they found.`,
        `**The driver has a screen:** bags to pick up, bags to hand over, and a signature at each handover.`,
        `**Each point sees its items** in the workshop, step by step, without calling.`,
        `**Rates and rules** can be shared by all points or set per point.`,
      ] },
      { heading: 'Business customers: hotels, restaurants, clinics', body: [
        `A laundry working for hotels, restaurants or clinics does not always follow items one by one: it often counts linen by type, on the way out and on the way back.`,
      ], list: [
        `**One account per business customer,** with its linen types: sheets, duvet covers, pillowcases, towels, tablecloths, work clothes.`,
        `**The count at pickup,** by type, on the driver’s phone, signed by someone at the customer.`,
        `**The count on return,** by type, with the gap against the pickup, visible on both sides.`,
        `**The delivery note** printed or sent, with both counts.`,
        `**The monthly statement:** the sum of the month’s notes, by type, which the customer can check line by line.`,
        `**Damaged or rejected items,** recorded separately, with a photo.`,
        `**Access for the business customer,** if they want it, to see their notes and gaps.`,
      ], after: [
        `This page says nothing about invoicing rules: how you invoice these accounts is your choice, and your obligations are a matter for your adviser. What invoicing software covers: [invoicing software](${L.listFact}). On the hotel’s side, rooms and housekeeping: [hotel management software](${L.hotel}). On a kitchen’s side, readings and traceability: [HACCP software](${L.haccp}).`,
      ] },
      { heading: 'How it is built (1): a workshop screen for wet hands, and a weak network', body: [
        `A dry cleaning workshop is often hot, sometimes damp, and the Wi-Fi does not always reach it. The workshop screen is judged there, not in an office.`,
      ], list: [
        `**Big buttons** and a scan that does the job: at each station, the person scans and taps a single button.`,
        `**A scanner or a phone** fixed at the station, rather than a tablet that gets put down and searched for.`,
        `**Strong contrast,** readable from a distance, and a sound or vibration that confirms each scan.`,
        `**A database on the device:** current tickets and tags are on the station; a scan works with no network.`,
        `**A send queue:** each scan goes out with its time and a unique identifier; when the network returns, the queue empties without duplicates.`,
        `**A visible status:** “everything sent” or “n scans waiting”.`,
      ], after: [
        `The technical detail of the queue, identifiers and conflicts: [offline app and sync](${L.horsligne}).`,
      ] },
      { heading: 'How it is built (2): one account per person, and a trace of who changed a ticket', body: [
        `A ticket changed, a discount given, a date brought forward: the point is not to forbid it, but to know who did it.`,
      ], list: [
        `**One account per person,** even on a shared station: people switch with a short code or a badge.`,
        `**Roles:** the counter takes in and hands over, the workshop scans, the driver picks up and delivers, the manager sets up and corrects, the owner reads everything.`,
        `**A change replaces nothing:** it creates a line with the value before, the author, the time and the reason.`,
        `**Sensitive actions need a right:** cancelling a ticket, changing a rate, handing over an item without payment.`,
        `**A log** the owner reads, filtered by person, by point or by type of change.`,
      ], after: [
        `These topics have their own page: [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'The customer’s app or tracking page', body: [
        `The customer does not always need to install an app. A tracking page, opened from the message, is often enough; an app is justified when home pickup or subscriptions matter.`,
      ], list: [
        `**Log-in by phone number,** with a code sent to it, no password.`,
        `**Tracking of each ticket,** step by step, as in the drawing above.`,
        `**A pickup request,** with the slot and the address on the map.`,
        `**History** of tickets, payments and, if there is one, the prepaid balance.`,
        `**Stains noted and their photos,** so the customer sees what was recorded at drop-off.`,
        `**Arabic and French,** as the customer chooses.`,
      ], after: [
        `Publishing an app in your company’s name on Google Play and the App Store: [publishing an app](${L.publier}).`,
      ] },
      { heading: 'The owner’s dashboard', body: [
        `The owner wants to know, every morning, what is late and what is sleeping on the rails, without going behind the counter.`,
      ], list: [
        `**Items in the workshop, by step,** and those past the normal duration.`,
        `**Late tickets** against the promised date, with the customer to warn.`,
        `**Uncollected items,** by age, and the reminders sent.`,
        `**Turnover for the day and the month,** by drop-off point, by service and by payment method.`,
        `**Gaps:** bags counted with a difference, tills that do not balance, disputed business linen.`,
        `**Items per person and per station,** to organise the workshop, not to watch people.`,
      ], after: [
        `A dashboard that says at what time its figures were computed: [real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'Arabic and French, printing tickets and tags, hosting, exports', body: [
        `The underlying questions, to settle before choosing.`,
      ], list: [
        `**Arabic and French,** on screen, on tickets, on tags and in messages, with a right-to-left layout for Arabic.`,
        `**Printing:** a thermal printer for tickets, a label printer if your tags need one, connected by network, USB or Bluetooth. The model is chosen and tested before development.`,
        `**Hosting:** with a host in Algeria or in Europe, as you choose; stations only need the server to sync.`,
        `**Backups:** where they are, and when a restore was last tried.`,
        `**Accounts in your name:** the hosting, the store accounts, the messaging accounts and the code belong to the dry cleaner.`,
        `**Exports:** spreadsheet to work with, and a link to your accounting or management software if you have one.`,
      ], after: [
        `To go further: [hosting in Algeria or in Europe](${L.heberger}), [backups and tested restores](${L.sauvegarde}).`,
      ] },
      { heading: 'Moving from the ticket book to software: where to start', body: [
        `A dry cleaner does not change tools on a Saturday. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your item types and services first,** listed with the counter, and your workshop steps, listed with the workshop.`,
        `**A first version:** drop-off by phone number, the tag per item, the steps, the place on the rail and collection without a ticket. It can be shown in a few demos, on your real item types.`,
        `**A trial on one counter,** during a quiet week, with the book alongside to compare.`,
        `**Payment and the till session,** then the “ready” message.`,
        `**Only then:** home pickup, the other drop-off points, business customers.`,
        `**Open tickets** are entered once, at the start; older ones stay in the book.`,
      ], after: [
        `**The book stops on a set date.** For each counter moved into the app, the book goes the same day. Without this rule, two records live side by side, and one of them is wrong.`,
      ] },
      { heading: 'Three mistakes that send people back to the book', body: [
        `Abandoned dry cleaning software looks alike. Here is what keeps coming up.`,
      ], list: [
        `**A drop-off slower than the book.** Too many screens, too many fields: the queue grows and the counter goes back to paper. The fix: big buttons, and only what is needed.`,
        `**Tags that do not hold.** A tag that comes off on the way loses the trace in the middle of the workshop. The fix: test the tag material before development.`,
        `**A workshop that does not scan.** If a station skips the scan, the app knows nothing any more. The fix: a scanner at every station, and a scan that takes one gesture.`,
      ], after: [
        `None of these mistakes is about the code. They are settled by choices made before going live, with the people at the counter and in the workshop.`,
      ] },
      { heading: 'The best dry cleaning software and the best companies to build one: how to choose', body: [
        `What is the best dry cleaning software, the best dry cleaning app, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your drop-off points, your business customers and what you already have. Start from pages that publish their criteria, sources and date of checking.`,
      ], list: [
        `[Top app development companies (published criteria)](${L.listTopApp})`,
        `[Mobile app development companies](${L.listMob})`,
        `[Custom software development (projects described)](${L.listSur})`,
        `[Sales management software](${L.listCom})`,
        `[Delivery apps](${L.listLiv})`,
        `[SMS APIs in Algeria](${L.listSms})`,
        `[Invoicing software](${L.listFact})`,
      ], after: [
        `None of these pages is a list of dry cleaning software: they help place sales management, delivery, messaging and invoicing tools, and the companies that build apps. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**How long does a six-item drop-off take?** Time it at the counter, with a stain to note.`,
        `**Does the app follow the item or only the ticket?** Ask where the third shirt of a ticket is.`,
        `**Are steps and item types settings?** Ask for a step to be added in front of you.`,
        `**Does scanning work with no network?** Switch off the Wi-Fi, scan three items, then switch it back on.`,
        `**Can a customer collect without the paper ticket?** Try with a phone number.`,
        `**Is the “ready” message built, and through which channel?** Ask who pays for the messages and whose name the account is in.`,
        `**Are bags counted at every transfer?** Ask what happens when an item is missing.`,
        `**Can a ticket be changed without a trace?** Try.`,
        `**Are tickets, tags and messages in Arabic and French?**`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your dry cleaning software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For dry cleaning software, Symloop starts from your counter and your workshop: a fast drop-off on big buttons, a tag per item, steps scanned even with no network, the rail, the “ready” message, home pickup, bags counted between your points, and the owner’s dashboard. Here is what you receive when working with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the app working every two weeks. You correct the course early, not on delivery day.`,
        `**Code and accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The app belongs to you, and you stay free to change provider.`,
        `**Mobile, web and AI in the same team.** The same team builds the counter and workshop app, the driver’s app, the customer’s page or app and the web dashboard. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a 5.0 rating.`,
      ], after: [
        `Screens, roles, tags, printers, messaging channels, hosting and go-live steps are written down before signing, project by project. This page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a mobile app, a web platform or custom software built for your dry cleaner, your laundry or your network of drop-off points, in Algeria or from abroad. If off-the-shelf dry cleaning software already follows the way you work, start with it.`,
        `For detail: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), and [what you receive when working with Symloop](${L.avec}). Related topics: [till sessions](${L.caisse}), [delivering without an address](${L.adresse}), [delivery rounds](${L.tournees}), [log-in with an SMS or WhatsApp code](${L.otp}), [hotel management software](${L.hotel}).`,
        `To talk about it, three lines are enough: the number of counters and workshops, the number of items on a normal day, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is dry cleaning software?', a: `It is an app that follows each garment from drop-off to collection. At the counter, it finds the customer by number, records items on big buttons, notes stains with a photo and computes the due date. Each item carries a tag scanned at every workshop step up to its place on the rail; the customer gets a message when it is ready and collects without the paper ticket.` },
        { q: 'What is the difference between dry cleaning software and a ticket book?', a: `The book follows the ticket; the software follows the item. The book does not say where the third shirt is, does not warn the customer, counts nothing when a bag leaves, and can only be read on site. The software gives each item’s last step, its place on the rail, delays, uncollected items and gaps, for one or several drop-off points.` },
        { q: 'How does the app follow each garment through the workshop?', a: `At drop-off, each item gets a tag with a barcode or QR code. At every step (sorting, cleaning, ironing, check, rail), the person scans the tag; the app keeps the step, the time, the person and the station. An item that stays too long at one step shows as late, and the ticket is only ready when all its items are.` },
        { q: 'Can the customer collect without the paper ticket?', a: `Yes. They give their phone number, or show a code received by message; their ready tickets appear with each item’s place on the rail. The counter checks identity as you decide, scans each item on the way out, and records a partial collection or a collection by someone else.` },
        { q: 'How do you avoid disputes over stains?', a: `By noting defects at drop-off, item by item, with a photo taken by the tablet and kept with its time. The defect shows at ironing and at the check, and the customer sees what was noted and can confirm it on screen. At collection, the drop-off photo shows what was there before cleaning.` },
        { q: 'How is the customer told the order is ready?', a: `The message goes out when the ticket’s last item is on the rail, by SMS, WhatsApp or a notification in the customer app. Each channel needs an integration with a provider and an account in the dry cleaner’s name, with a cost per message to check. Templates in Arabic and French also serve for delays and reminders.` },
        { q: 'How does a laundry pickup and delivery app work?', a: `The customer picks a slot and places their address on the map. The day’s stops form a round on the driver’s phone. At pickup, the driver counts the items and photographs the bag; the customer receives the count and the photo. At the workshop, the bag is counted again and each item is tagged; at delivery, the driver scans, counts and photographs again. The driver’s app works with no network.` },
        { q: 'Does a dry cleaning POS handle payment at drop-off and at collection?', a: `Yes. Each ticket has a payment status (paid at drop-off, deposit, to pay at collection), and each payment goes into a till session opened and closed by one person. Collection does not close until the balance is paid, unless someone with the right records a decision. Discounts carry a reason and a name.` },
        { q: 'Can laundry software handle linen for hotels and restaurants?', a: `Yes. Each business customer has an account and its linen types. Linen is counted by type at pickup and on return, on the driver’s phone, with the gap visible on both sides; the delivery note carries both counts, and a monthly statement adds them up. This page says nothing about invoicing rules, which are a matter for your adviser.` },
        { q: 'How do you run several drop-off points and a central workshop?', a: `Each bag has a transfer note and is counted when it leaves and when it arrives, by scanning tags or by number. A gap blocks receipt of the bag until someone writes down what they found. Each point sees its items in the workshop step by step, and the owner sees every point on one dashboard.` },
        { q: 'Off-the-shelf dry cleaning software or a custom app: how to choose?', a: `Off-the-shelf software fits if it follows the way you work without workarounds, follows the item and not just the ticket, works with no network and speaks Arabic and French. Custom work is justified when your drop-off points, home pickup, business customers or links to other software go beyond what it offers. Either way, time a drop-off at the counter and switch the Wi-Fi off during the trial.` },
        { q: 'Who can build a dry cleaning app in Algeria, and how much does it cost?', a: `Off-the-shelf software is ordered from its vendor. An app made for your dry cleaner is ordered from a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a mobile app, a web platform or custom software. This page gives no price: it depends on the screens, the number of points, home pickup, messaging channels and hosting, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The book follows the ticket. The item travels through the workshop on its own.' },
      { after: 9, text: 'The paper ticket gets lost. The customer’s phone number does not.' },
    ],
    cta: { eyebrow: 'Your dry cleaning software', title: 'Let’s talk about your counter, your workshop and your rounds', body: 'Send three lines: the number of counters and workshops, the number of items on a normal day, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.caisse, kind: 'Till', name: 'Till sessions: opening float, blind count, gap, deposit' },
      { href: L.adresse, kind: 'Delivery', name: 'Delivering without an address: GPS point, landmark, zones, confirmation' },
      { href: L.tournees, kind: 'Rounds', name: 'Delivery rounds: zones, load, order of stops' },
      { href: L.otp, kind: 'Log-in', name: 'Log-in with an SMS or WhatsApp code: number, code, cost per message' },
      { href: L.hotel, kind: 'Hotel', name: 'Hotel management software: rooms, bookings, housekeeping' },
      { href: L.haccp, kind: 'HACCP', name: 'HACCP software: temperature readings, cleaning, labels' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, queue, conflicts' },
      { href: L.photos, kind: 'Photos', name: 'Photos that stand as proof: capture, upload, timestamp' },
      { href: L.imprimer, kind: 'Printing', name: 'Printing invoices, receipts and labels from an app' },
      { href: L.notifications, kind: 'Messages', name: 'Notifications: push, SMS, WhatsApp, which channel for which message' },
      { href: L.droits, kind: 'Permissions', name: 'Roles, permissions and audit log: who changed what' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج المصبنة (${I('pressing')}) · تطبيق · الوصل، بطاقة لكل قطعة، الورشة، العارضة، السحب، التوصيل إلى المنزل · الجزائر · ${I(2027)}`, title: 'برنامج تسيير المصبنة (pressing) في الجزائر (2027): تطبيق للوصولات، وتتبّع كل قطعة، والسحب، والتوصيل إلى المنزل، وكيف يُبنى',
    dek: `برنامج تسيير المصبنة في الجزائر (${I('logiciel pressing')}): ما يفعله تطبيق المصبنة حين يكون كل شيء في دفتر وصولات وعلى عوارض لا يجد فيها أحد شيئاً. الإيداع عند الشبّاك في أقل من دقيقة؛ وبطاقة لكل قطعة؛ ومراحل الورشة؛ والبقع المسجَّلة بصورة؛ والتاريخ الموعود المحسوب؛ ورسالة «جاهز»؛ والسحب دون الوصل الورقي؛ والملابس التي لا تُسحب أبداً؛ والدفع وجلسة الصندوق؛ والجمع والتوصيل إلى المنزل؛ وعدة نقاط إيداع وورشة واحدة؛ والفنادق والمطاعم والعيادات؛ وكيف يُبنى التطبيق: شاشة ورشة لأيدٍ مبلّلة، تعمل دون شبكة، وحساب لكل شخص، وأثر لكل تغيير، وطباعة حرارية، بالعربية والفرنسية.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج تسيير المصبنة', `تطبيق المصبنة (${I('pressing')})`, 'برنامج التنظيف الجاف', 'برنامج صندوق المصبنة', 'برنامج المغسلة', 'تطبيق جمع وتوصيل الملابس', 'بطاقة لكل قطعة وتتبّع في الورشة', 'السحب دون وصل ورقي', 'جمع البياضات وتوصيلها'],
    intro: [
      `**برنامج تسيير المصبنة، أو «${I('pressing')}» كما نقول في الجزائر، هو تطبيق يتابع كل قطعة ملابس من الشبّاك إلى العارضة، ويعيدها إلى الزبون الصحيح دون الوصل الورقي.** عند الإيداع، يجد الزبون برقم هاتفه، ويسجّل القطع بلمس أزرار كبيرة، ويسجّل البقع بصورة، ويحسب التاريخ الموعود. ثم تحمل كل قطعة بطاقة تُمسح في كل مرحلة من مراحل الورشة، حتى مكانها على العارضة؛ ويتلقّى الزبون رسالة حين يكون الطلب جاهزاً، ويسحبه برقمه.`,
      `هذه الصفحة موجّهة إلى أصحاب ومسيّري المصابن، ومحلات التنظيف الجاف، والمغاسل، وسلاسل نقاط الإيداع التي لها ورشة مركزية، والمغاسل التي تعمل للفنادق أو المطاعم أو العيادات، في الجزائر. ربما بحثتم عن ${I('« logiciel pressing »')} أو ${I('« application pressing »')} أو ${I('« logiciel gestion pressing »')} أو ${I('« logiciel caisse pressing »')} أو ${I('« logiciel blanchisserie »')} أو ${I('« application pressing à domicile »')}. وهي تقول ما يفعله تطبيق كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** لا تقول شيئاً عن مواد التنظيف ولا الآلات ولا طرقه، ولا تعطي أي قاعدة للأسعار أو الفوترة أو الضرائب؛ والأسئلة القانونية والتنظيمية، بما فيها مصير الملابس التي لا تُسحب أبداً، خارج إطارها. ولا تسمّي أي منتَج ولا تعطي أي سعر؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'يوم سبت عند الشبّاك: سبعة مشاهد من مصبنة', body: [
        `هذه مصبنة مركَّبة للمثال: محل فيه شبّاك، وورشة خلفه، وعارضتان للملابس الجاهزة، وصندوق، وبعض الزبائن المهنيين. كل ما فيها مخترَع؛ إنه مثال مركّب. ومع ذلك سيتعرّف فيه المسيّر على يوم سبته.`,
      ], list: [
        `**القميص الذي لا يجده أحد.** أودع الزبون ثلاثة قمصان؛ ويستلم اثنين. الدفتر يقول «${I(3)} قمصان»، لا أكثر. ولا أحد يعرف هل الثالث على عارضة، أم في آلة، أم ذهب في كيس زبون آخر.`,
        `**الوصل الورقي الضائع.** يعود الزبون دون وصله. يُقلَّب دفتر الأرومات، ويُبحث عن اسمه، وتُفتَّش العوارض. عشر دقائق، وطابور يطول.`,
        `**البدلة الموعودة يوم الخميس.** مساء الخميس، الزبون عند الشبّاك. والبدلة ما تزال في الورشة، تنتظر الكيّ. لا أحد رأى تأخّرها، ولا أحد أخبره.`,
        `**البقعة «التي لم تكن موجودة».** عند السحب، يُظهر الزبون بقعة ويقول إنها لم تكن عند الإيداع. لم يُسجَّل شيء. إنها كلمته مقابل كلمة من كان عند الشبّاك.`,
        `**الملابس التي لا تُسحب أبداً.** قطع جاهزة منذ أشهر تشغل العوارض. لم يعد أحد يعرف لمن هي، ولا منذ متى تنتظر، ولا هل أُخبر الزبون.`,
        `**الصندوق الذي لا يطابق الوصولات.** في المساء، مبلغ الدرج لا يطابق وصولات اليوم: بعض الزبائن دفعوا عند الإيداع، وآخرون عند السحب، وآخرون «المرة القادمة».`,
        `**بياضات الفندق.** في آخر الشهر، يقول الفندق إنه سلّم شراشف أكثر مما استلم. للمغسلة عدّها، وللفندق عدّه، ولا شيء يحسم.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه قلّة العناية. الورق يتبع الوصل، لا القطعة؛ لا يقول أين قطعة الملابس، ولا يُخبر أحداً، ولا يعدّ شيئاً حين يخرج كيس. وتطبيق يتابع كل قطعة يغيّر هذه المشاهد السبعة. وما يلي يقول كيف.`,
      ] },
      { heading: 'الجواب المختصر: ما يفعله برنامج تسيير المصبنة، في عشرة أسطر', body: [
        `برنامج تسيير المصبنة، أو تطبيق المصبنة، أداة يتقاسمها الشبّاك والورشة والسائقون وصاحب المصبنة، مع صفحة أو تطبيق للزبون. وهذا ما يمسكه.`,
      ], list: [
        `**الزبون، يُعثر عليه برقم هاتفه،** مع سجلّه وما دوّنه الشبّاك عنه.`,
        `**الإيداع في أقل من دقيقة:** القطع تُختار بأزرار كبيرة، والبقع تُسجَّل بصورة، والتاريخ الموعود يُحسب.`,
        `**بطاقة لكل قطعة،** أو لكل كيس، برمز شريطي أو رمز ${I('QR')}.`,
        `**مراحل الورشة،** قطعة بقطعة: استُلمت، فُرزت، التنظيف، الكيّ، رُوجعت، على العارضة، سُلّمت.`,
        `**المكان على العارضة،** يُسجَّل حين تُعلَّق القطعة.`,
        `**رسالة «جاهز»** إلى الزبون، عبر ${I('SMS')} أو ${I('WhatsApp')}.`,
        `**السحب دون وصل ورقي،** برقم الهاتف أو برمز.`,
        `**الدفع** عند الإيداع أو عند السحب، في جلسة صندوق.`,
        `**الجمع والتوصيل إلى المنزل،** بتطبيق السائق.`,
        `**لوحة قيادة صاحب المصبنة:** القطع حسب المرحلة، والتأخيرات، وغير المسحوب، ورقم الأعمال حسب نقطة الإيداع.`,
      ], after: [
        `**كيف يُبنى:** شاشة ورشة تعمل بأيدٍ مبلّلة وشبكة ضعيفة، وقاعدة بيانات على الجهاز تتزامن لاحقاً، وحساب لكل شخص وأثر لكل تغيير، وطباعة الوصولات والبطاقات على طابعة حرارية، بالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** برنامج المصبنة الجاهز يناسب إن اتّبع طريقة عملكم دون التفاف. والتطبيق المصنوع لمصبنتكم، أو لنقاط إيداعكم، أو لزبائنكم المهنيين، يُطلب من شركة تطوير. ${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تبني تطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، وبرمجيات على المقاس؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'ما يتابعه التطبيق: القطعة، لا الوصل فقط', body: [
        `هذا هو الاختيار الذي يفصل دفتر الوصولات عن برنامج مصبنة حقيقي. الوصل يجمع ما أودعه الزبون؛ والقطعة هي ما يسافر في الورشة، وهي التي تضيع.`,
      ], list: [
        `**الزبون:** رقم هاتف، واسم، وما يختار الشبّاك تدوينه (تفضيل، أو ملاحظة).`,
        `**الوصل:** الزبون، وتاريخ الإيداع، والتاريخ الموعود، ونقطة الإيداع، والمبلغ، وحالة الدفع.`,
        `**القطعة:** نوع (قميص، بدلة، فستان، لحاف…)، ورمز فريد، ولون أو علامة إن كنتم تسجّلونهما، والبقع والعيوب بصورها، والخدمة المطلوبة.`,
        `**أحداث القطعة:** كل مسح، مع المرحلة، والساعة، والشخص، والمركز أو الآلة.`,
        `**المكان:** العارضة والخطّاف حيث تنتظر القطعة زبونها.`,
        `**الرسائل:** ما أُرسل إلى الزبون، ومتى، وعبر أي قناة.`,
      ], after: [
        `بهذا النموذج، لسؤال «أين القميص الثالث؟» جواب: آخر سطر في أحداثه. ودونه، لا جواب له.`,
      ] },
      { heading: 'الإيداع عند الشبّاك في أقل من دقيقة', body: [
        `صباح السبت، يتقدّم الطابور بإيقاع الشبّاك. ويجب أن يكون الإيداع أسرع على الشاشة منه في الدفتر، وإلا عاد الدفتر.`,
        `**يتتبّع الرسم إيداعاً مركَّباً للمثال: زبون واحد، وست قطع، ووصل واحد، وست بطاقات، في أقل من دقيقة.**`,
      ], visual: 'comptoir', after: [
        `مدد الرسم اختيرت للمثال؛ إنها تقول الهدف، لا قياساً. وهكذا يُبنى الإيداع.`,
      ], ordered: [
        `**رقم الهاتف أولاً.** يُعثر على الزبون، أو يُنشأ في سطر واحد. ويظهر آخر إيداع له وما دوّنه الشبّاك.`,
        `**القطع بأزرار كبيرة.** قميص، سروال، بدلة، فستان، لحاف: لمسة لكل قطعة، وعدّاد على كل زرّ. وأنواع القطع والخدمات عندكم إعدادات، لا كود.`,
        `**العيوب تُسجَّل قطعة بقطعة،** مع صورة تلتقطها اللوحة (انظر أدناه).`,
        `**التاريخ الموعود يُحسب،** على حمولة الورشة وقواعدكم، ويستطيع الشبّاك تغييره مع ذكر السبب.`,
        `**الدفع الآن أو عند السحب،** حسب اختيار الزبون وقواعدكم.`,
        `**الوصل والبطاقات تُطبع،** وإن أراد الزبون، يُرسل الوصل إلى هاتفه.`,
      ] },
      { heading: `بطاقة لكل قطعة، أو لكل كيس: رمز شريطي أو رمز ${I('QR')}`, body: [
        `البطاقة هي ما يسمح بتتبّع القطعة. ودونها، يتابع التطبيق وصولات، مثل الدفتر.`,
      ], list: [
        `**بطاقة لكل قطعة** لما يُعالَج قطعة بقطعة: القمصان، والبدلات، والفساتين، والمعاطف.`,
        `**بطاقة لكل كيس** للبياضات التي تُعالَج دفعة واحدة، مثل بياضات البيت أو بياضات زبون مهني، مع عدد قطع الكيس.`,
        `**رمز شريطي أو رمز ${I('QR')}،** يقرؤه قارئ يدوي أو كاميرا الهاتف. الرمز يكفي؛ والباقي في التطبيق.`,
        `**رمز قصير مقروء** يُطبع بجانبه (مثلاً ${I('4821-3')}: الوصل ${I('4821')}، القطعة الثالثة)، لليوم الذي لا يقرأ فيه القارئ.`,
        `**مادة البطاقة** تُختار معكم وتُختبر قبل التطوير: يجب أن تصمد البطاقة طوال مرورها في الورشة.`,
        `**البطاقة الضائعة** تُعوَّض: يُعثر على القطعة بوصلها ووصفها، وتُعاد الطباعة.`,
      ], after: [
        `كيف تُطبع من تطبيق، من البطاقة إلى الوصل، على طابعة حرارية: [طباعة الفواتير والوصولات والملصقات](${L.imprimer}).`,
      ] },
      { heading: 'مراحل القطعة: استُلمت، فُرزت، التنظيف، الكيّ، رُوجعت، على العارضة، سُلّمت', body: [
        `المبدأ: كلما تغيّرت مرحلة القطعة، يمسح أحدٌ بطاقتها. مسح واحد، ثانية واحدة؛ ويعرف التطبيق أين القطعة، ومنذ متى، ومن لمسها.`,
        `**اختاروا مرحلة: يضع الرسم القميص ${I('4821-3')} في الورشة، ويُظهر بطاقته، وما يراه الزبون على هاتفه في تلك اللحظة.**`,
      ], visual: 'parcours', after: [
        `المراحل السبع اختيرت للرسم. ولكل ورشة مراحلها: بعضها لا يفرز، وبعضها يضيف إزالة البقع أو التعديل. والمراحل إعدادات.`,
        `ما يُظهره الرسم: الشبّاك لا يحتاج إلى الاتصال بالورشة، والزبون لا يحتاج إلى الاتصال بالشبّاك. وهكذا يُبنى التتبّع.`,
      ], ordered: [
        `**مسح واحد لكل مرحلة،** في المركز الذي ينجز العمل، على لوحة رقمية أو هاتف أو قارئ ثابت.`,
        `**مدة عادية لكل مرحلة،** تضبطونها؛ والقطعة التي تتجاوزها تصير متأخرة على اللوحة.`,
        `**مراجعة قبل العارضة،** يمكن أن تعيد القطعة إلى مرحلة سابقة، مع السبب.`,
        `**الوصل جاهز حين تكون كل قطعه جاهزة.** والقطعة المتأخرة تُمسك الوصل، والقائمة تُظهر ذلك.`,
        `**القطع المرسَلة إلى ورشة أخرى،** إن كنتم ترسلون، تخرج وتعود بمسح، مثل النقل.`,
      ] },
      { heading: 'البقع والعيوب تُسجَّل عند الإيداع، مع صورة', body: [
        `البقعة «التي لم تكن موجودة» تُحسم عند الإيداع، لا عند السحب.`,
      ], list: [
        `**قائمة قصيرة للعيوب:** بقعة، تمزّق، زرّ ناقص، لون باهت، بطانة متضرّرة، مع مكانها على القطعة.`,
        `**صورة لكل عيب،** تلتقطها لوحة الشبّاك، وتُحفظ مع القطعة، بساعتها.`,
        `**العيب يظهر في كل مرحلة:** في الكيّ وفي المراجعة، يرى الشخص ما سُجّل عند الإيداع.`,
        `**الزبون يرى ما سُجّل،** على وصله أو هاتفه، ويستطيع تأكيده بتوقيع على الشاشة.`,
        `**تحفّظ مكتوب،** إن كانت مصبنتكم تعمل به، حين لا تكون النتيجة مضمونة على بقعة مسجَّلة.`,
      ], after: [
        `كيف تُحفظ صورة لها قيمة الإثبات، بساعتها وبصمتها: [صور لها قيمة الإثبات](${L.photos}).`,
      ] },
      { heading: 'التاريخ الموعود، محسوباً على حمولة الورشة', body: [
        `«للخميس» تُقال عند الشبّاك دون النظر إلى الورشة. والتطبيق يستطيع أن ينظر مكانكم.`,
      ], list: [
        `**مدة لكل خدمة،** تضبطونها: تنظيف عادي، بدلة، لحاف، خدمة سريعة.`,
        `**حمولة الورشة:** عدد القطع الموعودة لكل يوم، مقارَناً بما تعالجه ورشتكم عادة، وهو رقم تضبطونه.`,
        `**تاريخ مقترَح،** يقبله الشبّاك أو يغيّره، مع سبب إن قُدِّم.`,
        `**أيام الإغلاق** والأيام المزدحمة التي تعرفونها مسبقاً.`,
        `**التأخّر يُرى في الصباح:** القطع التي لن تكون جاهزة في التاريخ الموعود تظهر في قائمة، قبل أن يتنقّل الزبون.`,
      ], after: [
        `قدرة ورشتكم تأتي منكم؛ والتطبيق يتلقّاها كإعداد ويعدّلها حين تقرّرون.`,
      ] },
      { heading: `رسالة «جاهز»: ${I('SMS')} أو ${I('WhatsApp')}، ربط يُبنى`, body: [
        `الزبون الذي يعرف أن طلبه جاهز يأتي لأخذه. والذي لا يعرف يأتي مبكراً، أو لا يأتي.`,
      ], list: [
        `**الرسالة تُرسل حين يكون الوصل جاهزاً،** أي حين تكون آخر قطعة فيه على العارضة.`,
        `**القناة تُختار:** ${I('SMS')}، أو ${I('WhatsApp')}، أو إشعار في تطبيق الزبون. وكل قناة تتطلّب ربطاً بمزوّد، وحساباً باسم المصبنة، وكلفة لكل إرسال يُتحقَّق منها معه.`,
        `**نماذج رسائل** بالعربية والفرنسية، تُضبط مرة واحدة: جاهز، تأخّر، تذكير.`,
        `**رسالة التأخّر،** تُرسل حين لن تكون قطعة جاهزة في التاريخ الموعود، مع التاريخ الجديد.`,
        `**أثر الإرسال:** أُرسلت، وصلت إن كانت القناة تقول ذلك، فشلت؛ والفشل يظهر عند الشبّاك.`,
        `**موافقة الزبون** على الرسائل، تُطلب عند الإيداع وتُسجَّل في بطاقته.`,
      ], after: [
        `أي قناة لأي رسالة، ولماذا لا يصل بعضها: [إشعارات التطبيق](${L.notifications}). ومزوّدو إرسال الرسائل القصيرة مذكورون في صفحة موثَّقة المصادر: [واجهات ${I('SMS')} في الجزائر](${L.listSms}).`,
      ] },
      { heading: 'السحب دون الوصل الورقي: رقم الهاتف أو رمز', body: [
        `الوصل الورقي يضيع. أما رقم هاتف الزبون فلا يضيع.`,
      ], list: [
        `**يعطي الزبون رقمه؛** فتظهر وصولاته الجاهزة، مع مكان كل قطعة على العارضة.`,
        `**أو يُظهر رمزاً،** تلقّاه في رسالته أو في التطبيق، يمسحه الشبّاك.`,
        `**الشبّاك يتحقّق من الهوية** كما تقرّرون: رمز يُرسل إلى الهاتف، أو اسم، أو كلاهما.`,
        `**كل قطعة تُمسح عند خروجها من العارضة؛** ولا يُغلق الوصل إلا إذا كانت كل قطعه حاضرة.`,
        `**السحب الجزئي** يُسجَّل: قطعتان من ثلاث سُلّمتا، والثالثة ما تزال منتظَرة.`,
        `**السحب من طرف شخص آخر** يُسجَّل أيضاً، مع اسمه.`,
      ], after: [
        `كيف يُتحقَّق من رقم هاتف برمز يُرسل إليه: [الدخول برمز ${I('SMS')} أو ${I('WhatsApp')}](${L.otp}).`,
      ] },
      { heading: 'خمس ضمانات، ومشاهد يوم السبت التي تمنعها', body: [
        `مشاهد البداية لا تحتاج برنامجاً كاملاً لتختفي. كل واحد منها يسقط بضمانة أو اثنتين محدّدتين.`,
        `**فعّلوا الضمانات أو أطفئوها: كل بطاقة تقول هل المشهد يُتجنَّب، أو يُتجنَّب جزئياً، أو يعود، وبطاقة القطعة في الأسفل تُظهر ما تحفظه.**`,
      ], visual: 'gardes', after: [
        `في البداية، البطاقة والصورة والعارضة مفعَّلة؛ إنها نسخة أولى شائعة. والرسالة والعدّ يأتيان غالباً بعد ذلك، مع التوصيل والزبائن المهنيين. وهذه الضمانات الخمس، وما يجب بناؤه لكل واحدة.`,
      ], ordered: [
        `**البطاقة لكل قطعة:** رمز فريد، يُمسح في كل مرحلة.`,
        `**الصورة عند الإيداع:** تلتقطها اللوحة، وتُربط بالعيب المسجَّل.`,
        `**المكان على العارضة:** يُسجَّل لحظة تعليق القطعة، ويُقرأ عند السحب.`,
        `**رسالة «جاهز»:** ربط بقناة رسائل، ونماذج.`,
        `**العدّ عند النقل:** كل كيس يُعدّ عند الخروج وعند الوصول، والفرق يظهر فوراً.`,
      ] },
      { heading: 'الملابس التي لا تُسحب أبداً: تذكيرات وقائمة حسب الأقدمية', body: [
        `قطعة جاهزة لا تُسحب تشغل مكاناً، وهي ملك لشخص ما.`,
      ], list: [
        `**قائمة حسب الأقدمية:** الوصولات الجاهزة منذ أسبوع، أو شهر، أو أكثر، مع الزبون والمكان على العارضة.`,
        `**تذكيرات،** في المواعيد التي تحدّدونها، عبر القناة نفسها التي تحمل رسالة «جاهز».`,
        `**أثر التذكيرات:** كم، ومتى، وعبر أي قناة، وهل ردّ الزبون.`,
        `**عارضة أو مخزن للقطع القديمة،** مع تسجيل مكانها الجديد، لتحرير عارضة الشبّاك.`,
        `**الدفع المنتظَر** على هذه الوصولات، إن لم يدفع الزبون عند الإيداع.`,
      ], after: [
        `ما يحقّ للمصبنة فعله بالقطع التي لا تُسحب أبداً، وبعد أي مدة، سؤال قانوني: إنه خارج إطار هذه الصفحة. والتطبيق يحفظ الأثر؛ والقاعدة تأتي منكم ومن مستشاركم.`,
      ] },
      { heading: 'الدفع عند الإيداع أو عند السحب، وجلسة الصندوق', body: [
        `الصندوق الذي لا يطابق الوصولات يأتي في الغالب من دفعات تتمّ في أوقات مختلفة.`,
      ], list: [
        `**لكل وصل حالة دفع:** مدفوع عند الإيداع، أو عربون، أو يُدفع عند السحب.`,
        `**كل دفعة تدخل جلسة صندوق،** يفتحها ويغلقها شخص واحد، عند الشبّاك الذي تمّت فيه.`,
        `**السحب لا يُغلق** ما دام الباقي غير مدفوع، إلا بقرار مسجَّل من شخص له الحق.`,
        `**طرق الدفع** التي تقبلونها إعدادات؛ والدفع بالبطاقة أو عبر الإنترنت ربط إضافي.`,
        `**التخفيضات والمجاملات التجارية** تحمل سبباً واسم الشخص.`,
      ], after: [
        `كيف تُبنى جلسات الصندوق، من رصيد الافتتاح إلى العدّ الأعمى: [الصندوق لا يتوازن أبداً](${L.caisse}). وما تغطيه برامج التسيير التجاري حول الصندوق: [برامج التسيير التجاري](${L.listCom}).`,
      ] },
      { heading: 'البطاقات المسبقة الدفع والاشتراكات: خيار', body: [
        `بعض المصابن تبيع رصيداً مسبقاً أو باقة شهرية. وإن كان هذا حالكم، يستطيع التطبيق أن يمسكه.`,
      ], list: [
        `**بطاقة مسبقة الدفع:** رصيد باسم الزبون، يُخصم منه عند كل وصل، مع سجلّ الحركات.`,
        `**اشتراك:** عدد من القطع أو مرات الجمع في الشهر، يعدّه التطبيق تنازلياً.`,
        `**الرصيد ظاهر** عند الشبّاك، وعلى الوصل، وفي تطبيق الزبون.`,
        `**التعبئة** تمرّ عبر جلسة الصندوق، مثل الدفع.`,
      ], after: [
        `القواعد التجارية لهذه العروض قواعدكم؛ وهذه الصفحة لا تقول شيئاً عن معالجتها المحاسبية أو الضريبية.`,
      ] },
      { heading: 'الجمع والتوصيل إلى المنزل: الفترات، وتطبيق السائق، وإثبات الجمع', body: [
        `${I('« Application pressing à domicile »')} بحث متكرّر: يريد الزبون أن يأتي أحد لأخذ ملابسه، وأن يعيدها. وهنا يصنع تطبيق الجوال أكبر فرق.`,
        `**يتتبّع الرسم جولة مركَّبة للمثال: أربع محطات، وعدّ وصورة في كل محطة، والرسالة التي يتلقّاها الزبون.**`,
      ], visual: 'domicile', after: [
        `محطات الرسم وفتراته وأعداده مخترَعة. إيجاد باب حين لا يكفي العنوان: [التوصيل دون عنوان](${L.adresse})؛ وترتيب المحطات والمناطق: [جولات التوصيل](${L.tournees}). وهكذا يُبنى الجمع والتوصيل.`,
      ], ordered: [
        `**الزبون يختار فترة،** في التطبيق أو برسالة، من بين الفترات التي تفتحونها لكل حيّ.`,
        `**العنوان نقطة على الخريطة،** مع معلَم مكتوب، لأن العنوان وحده لا يكفي دائماً لإيجاد باب.`,
        `**محطات اليوم تشكّل جولة،** بترتيب يراه السائق على هاتفه.`,
        `**عند الجمع، يعدّ السائق القطع ويصوّر الكيس؛** ويتلقّى الزبون العدّ والصورة.`,
        `**في الورشة، يُعاد عدّ الكيس،** ثم تأخذ كل قطعة بطاقتها؛ وأي فرق يظهر فوراً، في المكان الصحيح.`,
        `**عند التوصيل، يمسح السائق الكيس،** ويعدّ، ويصوّر، ويسجّل الدفع إن وُجد.`,
        `**دون شبكة داخل عمارة،** يحفظ تطبيق السائق كل شيء على الهاتف ويرسله لاحقاً.`,
      ] },
      { heading: 'عدة نقاط إيداع وورشة واحدة: أكياس تُعدّ عند الخروج وعند الوصول', body: [
        `سلسلة نقاط الإيداع التي لها ورشة مركزية تُضيّع قطعها في الطريق، لا عند الشبّاك. والعلاج سهل القول: عدّ كل كيس عند كل انتقال.`,
        `**غيّروا عدد نقاط الإيداع: تخرج الأكياس نحو الورشة، وتمتلئ لوحة الورشة، ويقول الإطار السفلي ما يعرفه صاحب المصبنة دون عدّ.**`,
      ], visual: 'atelier', after: [
        `في هذا المثال المركّب، تستلم كل نقطة ${I(40)} قطعة في اليوم، تُرسل في كيس وتعود في آخر. هذه الأعداد اختيرت للرسم؛ ليست قياساً ولا قيماً تُتَّبع. وهكذا يُبنى النقل.`,
      ], ordered: [
        `**وصل نقل لكل كيس:** نقطة الخروج، ونقطة الوصول، وقائمة القطع، والعدد.`,
        `**يُعدّ عند الخروج، ويُعدّ عند الوصول،** بمسح كل بطاقة، أو بالعدد لكيس بياضات يُعالَج دفعة واحدة.`,
        `**الفرق يوقف استلام الكيس** حتى يكتب شخص ما لاحظه.`,
        `**للسائق شاشته:** الأكياس التي يأخذها، والتي يسلّمها، والتوقيع عند كل انتقال.`,
        `**كل نقطة ترى قطعها** في الورشة، مرحلة بمرحلة، دون اتصال.`,
        `**التعريفات والقواعد** يمكن أن تكون مشتركة بين كل النقاط أو خاصة بكل نقطة.`,
      ] },
      { heading: 'الزبائن المهنيون: الفنادق والمطاعم والعيادات', body: [
        `المغسلة التي تعمل للفنادق أو المطاعم أو العيادات لا تتابع بالضرورة القطع واحدة واحدة: إنها كثيراً ما تعدّ البياضات حسب النوع، ذهاباً وإياباً.`,
      ], list: [
        `**حساب لكل زبون مهني،** بأنواع بياضاته: شراشف، وأغطية، وأكياس وسائد، ومناشف، ومفارش طاولات، وملابس عمل.`,
        `**العدّ عند الأخذ،** حسب النوع، على هاتف السائق، بتوقيع شخص من جهة الزبون.`,
        `**العدّ عند الإرجاع،** حسب النوع، مع الفرق مقارنة بالأخذ، ظاهراً للطرفين.`,
        `**وصل التسليم** مطبوعاً أو مرسَلاً، بالعدّين.`,
        `**الكشف الشهري:** مجموع وصولات الشهر، حسب النوع، يستطيع الزبون مراجعته سطراً بسطر.`,
        `**القطع المتضرّرة أو المرفوضة،** تُسجَّل على حدة، مع صورة.`,
        `**دخول للزبون المهني،** إن أراد، ليرى وصولاته وفوارقه.`,
      ], after: [
        `هذه الصفحة لا تقول شيئاً عن قواعد الفوترة: طريقة فوترة هذه الحسابات طريقتكم، والتزاماتكم تُراجَع مع مستشاركم. وما تغطيه برامج الفوترة: [برامج الفوترة](${L.listFact}). ومن جهة الفندق، الغرف والتنظيف: [برنامج تسيير الفنادق](${L.hotel}). ومن جهة المطبخ، القراءات والتتبّع: [برنامج ${I('HACCP')}](${L.haccp}).`,
      ] },
      { heading: 'كيف يُبنى (1): شاشة ورشة لأيدٍ مبلّلة، وشبكة ضعيفة', body: [
        `ورشة المصبنة كثيراً ما تكون حارّة، وأحياناً رطبة، و${I('Wi-Fi')} لا يصلها دائماً. وشاشة الورشة يُحكم عليها هناك، لا في مكتب.`,
      ], list: [
        `**أزرار كبيرة** ومسح يكفي: في كل مركز، يمسح الشخص ويلمس زرّاً واحداً.`,
        `**قارئ أو هاتف** مثبَّت في المركز، بدل لوحة تُوضع ويُبحث عنها.`,
        `**تباين قوي،** مقروء من بعيد، وصوت أو اهتزاز يؤكّد كل مسح.`,
        `**قاعدة بيانات على الجهاز:** الوصولات الجارية والبطاقات على المركز؛ والمسح يعمل دون شبكة.`,
        `**طابور إرسال:** كل مسح يخرج بساعته ومعرّف فريد؛ وحين تعود الشبكة، يفرغ الطابور دون تكرار.`,
        `**حالة ظاهرة:** «أُرسل كل شيء» أو «ن عمليات مسح في الانتظار».`,
      ], after: [
        `التفصيل التقني للطابور والمعرّفات والتعارضات: [التطبيق الذي يعمل دون شبكة والتزامن](${L.horsligne}).`,
      ] },
      { heading: 'كيف يُبنى (2): حساب لكل شخص، وأثر لمن غيّر وصلاً', body: [
        `وصل عُدِّل، أو تخفيض مُنح، أو تاريخ قُدِّم: المسألة ليست منعه، بل معرفة من فعله.`,
      ], list: [
        `**حساب لكل شخص،** حتى على مركز مشترك: يُغيَّر الشخص برمز قصير أو بشارة.`,
        `**أدوار:** الشبّاك يستلم ويسلّم، والورشة تمسح، والسائق يجمع ويوصل، والمسيّر يضبط ويصحّح، وصاحب المصبنة يقرأ كل شيء.`,
        `**التعديل لا يعوّض شيئاً:** ينشئ سطراً بالقيمة السابقة، وصاحبه، والساعة، والسبب.`,
        `**الأفعال الحساسة تتطلّب صلاحية:** إلغاء وصل، أو تغيير تعريفة، أو تسليم قطعة دون دفع.`,
        `**سجلّ** يقرؤه صاحب المصبنة، مصفّى حسب الشخص، أو النقطة، أو نوع التغيير.`,
      ], after: [
        `لهذه المواضيع صفحتها: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'تطبيق الزبون أو صفحة التتبّع', body: [
        `الزبون لا يحتاج دائماً إلى تثبيت تطبيق. صفحة تتبّع، تُفتح من الرسالة، تكفي كثيراً؛ والتطبيق يُبرَّر حين يهمّ الجمع من المنزل أو الاشتراكات.`,
      ], list: [
        `**الدخول برقم الهاتف،** برمز يُرسل إليه، دون كلمة سرّ.`,
        `**تتبّع كل وصل،** مرحلة بمرحلة، كما في الرسم أعلاه.`,
        `**طلب الجمع،** مع الفترة والعنوان على الخريطة.`,
        `**السجلّ:** الوصولات، والدفعات، والرصيد المسبق إن وُجد.`,
        `**البقع المسجَّلة وصورها،** حتى يرى الزبون ما دُوّن عند الإيداع.`,
        `**العربية والفرنسية،** حسب اختيار الزبون.`,
      ], after: [
        `نشر تطبيق باسم مؤسستكم على ${I('Google Play')} و${I('App Store')}: [نشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'لوحة قيادة صاحب المصبنة', body: [
        `يريد صاحب المصبنة أن يعرف، كل صباح، ما المتأخر وما النائم على العوارض، دون أن يمرّ خلف الشبّاك.`,
      ], list: [
        `**القطع في الورشة، حسب المرحلة،** والتي تجاوزت المدة العادية.`,
        `**الوصولات المتأخرة** عن التاريخ الموعود، مع الزبون الذي يجب إخباره.`,
        `**غير المسحوب،** حسب الأقدمية، والتذكيرات المرسَلة.`,
        `**رقم أعمال اليوم والشهر،** حسب نقطة الإيداع، والخدمة، وطريقة الدفع.`,
        `**الفوارق:** أكياس عُدّت بفرق، وصناديق لا تتوازن، وبياضات مهنية متنازَع عليها.`,
        `**القطع حسب الشخص والمركز،** لتنظيم الورشة، لا للمراقبة.`,
      ], after: [
        `لوحة قيادة تقول في أي ساعة حُسبت أرقامها: [لوحة القيادة في الوقت الحقيقي](${L.tableau}).`,
      ] },
      { heading: 'العربية والفرنسية، وطباعة الوصولات والبطاقات، والاستضافة، والتصدير', body: [
        `أسئلة الأساس، التي تُحسم قبل الاختيار.`,
      ], list: [
        `**العربية والفرنسية،** على الشاشة، وعلى الوصولات، وعلى البطاقات، وفي الرسائل، مع تنسيق من اليمين إلى اليسار للعربية.`,
        `**الطباعة:** طابعة حرارية للوصولات، وطابعة ملصقات إن كانت بطاقاتكم تحتاجها، موصولة بالشبكة أو بـ${I('USB')} أو بـ${I('Bluetooth')}. ويُختار النموذج ويُختبر قبل التطوير.`,
        `**الاستضافة:** عند مستضيف في الجزائر أو في أوروبا، حسب اختياركم؛ والمراكز لا تحتاج الخادم إلا للتزامن.`,
        `**النسخ الاحتياطية:** أين هي، ومتى جُرّبت الاستعادة آخر مرة.`,
        `**الحسابات باسمكم:** الاستضافة، وحسابات المتاجر، وحسابات إرسال الرسائل، والكود ملك للمصبنة.`,
        `**التصدير:** جدول للعمل، وربط مع برنامج المحاسبة أو التسيير إن كان لديكم.`,
      ], after: [
        `للمزيد: [الاستضافة في الجزائر أو في أوروبا](${L.heberger})، و[النسخ الاحتياطية والاستعادة المختبَرة](${L.sauvegarde}).`,
      ] },
      { heading: 'الانتقال من الدفتر إلى البرنامج: من أين نبدأ', body: [
        `المصبنة لا تغيّر أداتها يوم سبت. وهذا ترتيب يصمد، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**أنواع قطعكم وخدماتكم أولاً،** تُعدّ مع الشبّاك، ومراحل ورشتكم، تُعدّ مع الورشة.`,
        `**نسخة أولى:** الإيداع برقم الهاتف، والبطاقة لكل قطعة، والمراحل، والمكان على العارضة، والسحب دون وصل. وتُعرض في بضعة عروض تجريبية، على أنواع قطعكم الحقيقية.`,
        `**تجربة على شبّاك واحد،** خلال أسبوع هادئ، والدفتر بجانبه للمقارنة.`,
        `**الدفع وجلسة الصندوق،** ثم رسالة «جاهز».`,
        `**بعد ذلك فقط:** الجمع من المنزل، ونقاط الإيداع الأخرى، والزبائن المهنيون.`,
        `**الوصولات الجارية** تُدخل مرة واحدة، عند البداية؛ والقديمة تبقى في الدفتر.`,
      ], after: [
        `**الدفتر يتوقف في تاريخ محدّد.** لكل شبّاك ينتقل إلى التطبيق، يختفي الدفتر في اليوم نفسه. ودون هذه القاعدة، يعيش سجلّان جنباً إلى جنب، وأحدهما خاطئ.`,
      ] },
      { heading: 'ثلاثة أخطاء تعيد إلى الدفتر', body: [
        `برامج المصابن المهجورة تتشابه. وهذا ما يتكرّر.`,
      ], list: [
        `**إيداع أبطأ من الدفتر.** شاشات كثيرة، وخانات كثيرة: يطول الطابور ويعود الشبّاك إلى الورق. والعلاج: أزرار كبيرة، وفقط ما يفيد.`,
        `**بطاقات لا تصمد.** البطاقة التي تنفصل في الطريق تُضيّع الأثر في وسط الورشة. والعلاج: اختبار مادة البطاقة قبل التطوير.`,
        `**ورشة لا تمسح.** إن تجاوز مركزٌ المسح، لم يعد التطبيق يعرف شيئاً. والعلاج: قارئ في كل مركز، ومسح لا يكلّف إلا حركة واحدة.`,
      ], after: [
        `لا خطأ من هذه الأخطاء يتعلّق بالكود. إنها تُحسم باختيارات تُتّخذ قبل التشغيل، مع أشخاص الشبّاك والورشة.`,
      ] },
      { heading: 'أفضل برامج المصابن وأفضل الشركات لتطوير واحد: كيف تختارون', body: [
        `ما هو أفضل برنامج مصبنة، وأفضل تطبيق مصبنة، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقف على نقاط إيداعكم، وزبائنكم المهنيين، وما لديكم أصلاً. انطلقوا من صفحات تنشر معاييرها، ومصادرها، وتاريخ تحقّقها.`,
      ], list: [
        `[أفضل شركات تطوير التطبيقات (معايير منشورة)](${L.listTopApp})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
        `[تطوير البرمجيات على المقاس (مشاريع موصوفة)](${L.listSur})`,
        `[برامج التسيير التجاري](${L.listCom})`,
        `[تطبيقات التوصيل](${L.listLiv})`,
        `[واجهات ${I('SMS')} في الجزائر](${L.listSms})`,
        `[برامج الفوترة](${L.listFact})`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج المصابن: إنها تساعد على تحديد أدوات التسيير التجاري، والتوصيل، وإرسال الرسائل، والفوترة، والشركات التي تبني التطبيقات. وللحكم على منتَج أو مزوّد، عشرة أسئلة خير من ترتيب.`,
      ], ordered: [
        `**كم يستغرق إيداع ست قطع؟** احسبوا وقته عند الشبّاك، مع بقعة للتسجيل.`,
        `**هل يتابع التطبيق القطعة أم الوصل فقط؟** اسألوا أين القميص الثالث في وصل.`,
        `**هل المراحل وأنواع القطع إعدادات؟** اطلبوا إضافة مرحلة أمامكم.`,
        `**هل يعمل المسح دون شبكة؟** أطفئوا ${I('Wi-Fi')}، وامسحوا ثلاث قطع، ثم أعيدوا تشغيله.`,
        `**هل يتمّ السحب دون الوصل الورقي؟** جرّبوا برقم هاتف.`,
        `**هل رسالة «جاهز» مبنية، وعبر أي قناة؟** اسألوا من يدفع الإرسال وباسم من الحساب.`,
        `**هل تُعدّ الأكياس عند كل نقل؟** اسألوا ماذا يحدث حين تنقص قطعة.`,
        `**هل يمكن تغيير وصل دون أثر؟** جرّبوا.`,
        `**هل الوصولات والبطاقات والرسائل بالعربية والفرنسية؟**`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج مصبنتكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لبرنامج مصبنة، تنطلق ${I('Symloop')} من شبّاككم وورشتكم: إيداع سريع بأزرار كبيرة، وبطاقة لكل قطعة، ومراحل تُمسح حتى دون شبكة، والعارضة، ورسالة «جاهز»، والجمع من المنزل، وأكياس تُعدّ بين نقاطكم، ولوحة قيادة صاحب المصبنة. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون التطبيق يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. التطبيق ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الجوال والويب والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني تطبيق الشبّاك والورشة، وتطبيق السائق، وصفحة الزبون أو تطبيقه، ولوحة القيادة على الويب. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والبطاقات، والطابعات، وقنوات الرسائل، والاستضافة، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء تطبيق جوال، أو منصة ويب، أو برنامج على المقاس لمصبنتكم، أو مغسلتكم، أو شبكة نقاط إيداعكم، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج مصبنة جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [جلسات الصندوق](${L.caisse})، و[التوصيل دون عنوان](${L.adresse})، و[جولات التوصيل](${L.tournees})، و[الدخول برمز ${I('SMS')} أو ${I('WhatsApp')}](${L.otp})، و[برنامج تسيير الفنادق](${L.hotel}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد الشبابيك والورشات، وعدد القطع في يوم عادي، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج تسيير المصبنة؟', a: `هو تطبيق يتابع كل قطعة ملابس من الإيداع إلى السحب. عند الشبّاك، يجد الزبون برقمه، ويسجّل القطع بأزرار كبيرة، ويسجّل البقع بصورة، ويحسب التاريخ الموعود. وتحمل كل قطعة بطاقة تُمسح في كل مرحلة من الورشة حتى مكانها على العارضة؛ ويتلقّى الزبون رسالة حين يكون الطلب جاهزاً، ويسحبه دون الوصل الورقي. ويُبحث عنه كثيراً بكلمات ${I('« logiciel pressing »')}.` },
        { q: 'ما الفرق بين برنامج المصبنة ودفتر الوصولات؟', a: `الدفتر يتبع الوصل؛ والبرنامج يتبع القطعة. الدفتر لا يقول أين القميص الثالث، ولا يُخبر الزبون، ولا يعدّ شيئاً حين يخرج كيس، ولا يُقرأ إلا في المكان. والبرنامج يعطي آخر مرحلة لكل قطعة، ومكانها على العارضة، والتأخيرات، وغير المسحوب، والفوارق، لنقطة إيداع واحدة أو لعدة نقاط.` },
        { q: 'كيف يتابع التطبيق كل قطعة في الورشة؟', a: `عند الإيداع، تأخذ كل قطعة بطاقة برمز شريطي أو رمز ${I('QR')}. وفي كل مرحلة (الفرز، والتنظيف، والكيّ، والمراجعة، والعارضة)، يمسح الشخص البطاقة؛ ويحفظ التطبيق المرحلة، والساعة، والشخص، والمركز. والقطعة التي تبقى طويلاً في مرحلة تصير متأخرة، ولا يكون الوصل جاهزاً إلا حين تكون كل قطعه جاهزة.` },
        { q: 'هل يستطيع الزبون سحب طلبه دون الوصل الورقي؟', a: `نعم. يعطي رقم هاتفه، أو يُظهر رمزاً تلقّاه في رسالة؛ فتظهر وصولاته الجاهزة مع مكان كل قطعة على العارضة. ويتحقّق الشبّاك من الهوية كما تقرّرون، ويمسح كل قطعة عند خروجها، ويسجّل السحب الجزئي أو السحب من طرف شخص آخر.` },
        { q: 'كيف نتجنّب النزاعات حول البقع؟', a: `بتسجيل العيوب عند الإيداع، قطعة بقطعة، مع صورة تلتقطها اللوحة وتُحفظ بساعتها. ويظهر العيب في الكيّ وفي المراجعة، ويرى الزبون ما سُجّل ويستطيع تأكيده على الشاشة. وعند السحب، تُظهر صورة الإيداع ما كان قبل التنظيف.` },
        { q: 'كيف يُخبَر الزبون بأن طلبه جاهز؟', a: `تُرسل الرسالة حين تكون آخر قطعة في الوصل على العارضة، عبر ${I('SMS')} أو ${I('WhatsApp')} أو إشعار في تطبيق الزبون. وكل قناة تتطلّب ربطاً بمزوّد وحساباً باسم المصبنة، مع كلفة لكل إرسال يُتحقَّق منها. ونماذج بالعربية والفرنسية تخدم أيضاً للتأخّر والتذكيرات.` },
        { q: 'كيف يعمل تطبيق المصبنة مع الجمع والتوصيل إلى المنزل؟', a: `يختار الزبون فترة ويضع عنوانه على الخريطة. ومحطات اليوم تشكّل جولة على هاتف السائق. عند الجمع، يعدّ السائق القطع ويصوّر الكيس؛ ويتلقّى الزبون العدّ والصورة. وفي الورشة، يُعاد عدّ الكيس وتأخذ كل قطعة بطاقتها؛ وعند التوصيل، يمسح السائق ويعدّ ويصوّر مرة أخرى. وتطبيق السائق يعمل دون شبكة.` },
        { q: 'هل يسيّر برنامج صندوق المصبنة الدفع عند الإيداع وعند السحب؟', a: `نعم. لكل وصل حالة دفع (مدفوع عند الإيداع، أو عربون، أو يُدفع عند السحب)، وكل دفعة تدخل جلسة صندوق يفتحها ويغلقها شخص واحد. ولا يُغلق السحب ما دام الباقي غير مدفوع، إلا بقرار مسجَّل من شخص له الحق. والتخفيضات تحمل سبباً واسماً.` },
        { q: 'هل يستطيع برنامج المغسلة تسيير بياضات الفنادق والمطاعم؟', a: `نعم. لكل زبون مهني حسابه وأنواع بياضاته. تُعدّ البياضات حسب النوع عند الأخذ وعند الإرجاع، على هاتف السائق، مع الفرق ظاهراً للطرفين؛ ووصل التسليم يحمل العدّين، وكشف شهري يجمعهما. ولا تقول هذه الصفحة شيئاً عن قواعد الفوترة، التي تُراجَع مع مستشاركم.` },
        { q: 'كيف تُسيَّر عدة نقاط إيداع وورشة مركزية؟', a: `لكل كيس وصل نقل، ويُعدّ عند خروجه وعند وصوله، بمسح البطاقات أو بالعدد. والفرق يوقف استلام الكيس حتى يكتب شخص ما لاحظه. وكل نقطة ترى قطعها في الورشة مرحلة بمرحلة، وصاحب المصبنة يرى كل النقاط على لوحة قيادة واحدة.` },
        { q: 'برنامج مصبنة جاهز أم تطبيق على المقاس: كيف تختارون؟', a: `البرنامج الجاهز يناسب إن اتّبع طريقة عملكم دون التفاف، وتابع القطعة لا الوصل فقط، وعمل دون شبكة، وتحدّث بالعربية والفرنسية. والتطبيق على المقاس مبرَّر حين تتجاوز نقاط إيداعكم، أو الجمع من المنزل، أو زبائنكم المهنيون، أو ربطكم ببرامج أخرى ما يتيحه. وفي الحالتين، احسبوا وقت إيداع عند الشبّاك وأطفئوا ${I('Wi-Fi')} أثناء التجربة.` },
        { q: 'من يستطيع تطوير تطبيق مصبنة في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والتطبيق المصنوع لمصبنتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لتطبيق جوال، أو منصة ويب، أو برنامج على المقاس. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على الشاشات، وعدد النقاط، والجمع من المنزل، وقنوات الرسائل، والاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الدفتر يتبع الوصل. أما القطعة فتسافر وحدها في الورشة.' },
      { after: 9, text: 'الوصل الورقي يضيع. أما رقم هاتف الزبون فلا.' },
    ],
    cta: { eyebrow: 'برنامج مصبنتكم', title: 'لنتحدث عن شبّاككم وورشتكم وجولاتكم', body: `أرسلوا ثلاثة أسطر: عدد الشبابيك والورشات، وعدد القطع في يوم عادي، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.caisse, kind: 'الصندوق', name: 'جلسات الصندوق: رصيد الافتتاح، والعدّ الأعمى، والفارق، والإيداع' },
      { href: L.adresse, kind: 'التوصيل', name: 'التوصيل دون عنوان: نقطة GPS، ومعلَم، ومناطق، وتأكيد' },
      { href: L.tournees, kind: 'الجولات', name: 'جولات التوصيل: المناطق، والحمولة، وترتيب المحطات' },
      { href: L.otp, kind: 'الدخول', name: 'الدخول برمز SMS أو WhatsApp: الرقم، والرمز، وكلفة الإرسال' },
      { href: L.hotel, kind: 'الفندق', name: 'برنامج تسيير الفنادق: الغرف، والحجوزات، والتنظيف' },
      { href: L.haccp, kind: 'HACCP', name: 'برنامج HACCP: قراءات الحرارة، والتنظيف، والملصقات' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'التطبيق الذي يعمل دون شبكة: قاعدة محلية، وطابور، وتعارضات' },
      { href: L.photos, kind: 'الصور', name: 'صور لها قيمة الإثبات: الالتقاط، والإرسال، والتوقيت' },
      { href: L.imprimer, kind: 'الطباعة', name: 'طباعة الفواتير والوصولات والملصقات من تطبيق' },
      { href: L.notifications, kind: 'الرسائل', name: 'الإشعارات: push وSMS وWhatsApp، أي قناة لأي رسالة' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من غيّر ماذا' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel pressing, logiciel pressing algérie, logiciel pressing algérie 2027, application pressing, application pressing algérie, logiciel gestion pressing, logiciel de gestion de pressing, logiciel caisse pressing, caisse pressing, logiciel blanchisserie, application blanchisserie, application pressing à domicile, collecte et livraison pressing, ticket pressing, étiquette pressing code-barres, suivi des vêtements pressing, retrait sans ticket pressing, message prêt pressing sms whatsapp, vêtements non retirés pressing, pressing plusieurs points de dépôt atelier central, logiciel blanchisserie hôtel, linge hôtel comptage, meilleur logiciel pressing, qui peut développer une application pressing en Algérie, dry cleaning software Algeria, dry cleaning app, laundry software, laundry management software, dry cleaning POS, laundry pickup and delivery app, برنامج تسيير المصبنة, تطبيق المصبنة, برنامج التنظيف الجاف, برنامج المغسلة, تطبيق جمع وتوصيل الملابس";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
