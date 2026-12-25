import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation.mjs';

const SLUG = 'logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation';
const FIGURES = ['fil', 'empreinte', 'marques', 'table', 'annees'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  ged: '/logiciels-ged-algerie/',
  cyber: '/entreprises-cybersecurite-algerie/',
  saasList: '/developpement-saas-algerie/',
  sms: '/api-sms-algerie/',
  contrats: '/blog/logiciel-gestion-des-contrats-algerie-2027-contratheque-echeances-preavis-reconduction-tacite-avenants-versions-alertes-obligations-responsable/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  achats: '/blog/tout-le-monde-achete-et-personne-ne-sait-combien-on-a-depense-demandes-d-achat-application-algerie-2027-approbation-budget-engage-bon-commande/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  intranet: '/blog/comment-creer-un-intranet-d-entreprise-en-algerie-2027-notes-de-service-documents-annuaire-demandes-internes-recherche-accuse-de-lecture/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  iaapp: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avocat: '/blog/logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  // official pages, read on 25 December 2026
  fips: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
  rfc3161: 'https://www.rfc-editor.org/rfc/rfc3161.html',
  rfc4998: 'https://www.rfc-editor.org/rfc/rfc4998.html',
  dss: 'https://ec.europa.eu/digital-building-blocks/DSS/webapp-demo/doc/dss-documentation.html',
  pdfinsec: 'https://www.pdf-insecurity.org/',
  nist: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
  keys: 'https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html',
  wcag: 'https://www.w3.org/TR/WCAG22/',
  agce: 'https://www.agce.dz/',
};

const CONTENT = {
  fr: {
    kind: 'Signature, parapheur, circuit de validation · Algérie · 2027',
    title: 'Logiciel de signature électronique en Algérie (2027) : créer un parapheur où rien n’attend dix-huit jours et où chacun sait quel fichier a été signé',
    dek: 'Signer prend dix secondes. Le document, lui, attend des jours sur un bureau, repart au début pour une annexe oubliée, puis change d’un chiffre entre deux signatures. Voici comment on construit un logiciel qui fait avancer le dossier et qui répond, des années plus tard, à la seule question qui compte : est-ce bien ce fichier-là ?',
    publishedAt: 'Décembre 2026', readTime: '28 min de lecture', author: 'Symloop', about: ['Logiciel de signature électronique', 'Logiciel signature électronique', 'Application signature électronique', 'Plateforme de signature électronique', 'Parapheur électronique', 'Logiciel parapheur électronique', 'Circuit de validation des documents', 'Signer un document en ligne', 'Signer un PDF', 'Signature électronique Algérie'],
    intro: [
      `**Un logiciel de signature électronique vaut la peine quand vos documents attendent, changent en chemin, ou sont contestés plus tard.** Deux problèmes se cachent derrière un seul mot. Le temps : la feuille dort sur un bureau, puis sur un autre. Et le fichier : le jour d’un désaccord, personne ne sait dire quelle version a été signée.`,
      `Vous dirigez une entreprise et vos contrats, vos commandes, vos notes attendent une signature. Ou vous êtes la personne qui court après les signatures, aux achats, aux ressources humaines, à la qualité. Ou vous devez relier la signature au logiciel de la maison. Ou vous voulez vendre un parapheur électronique à d’autres sociétés. Cette page est pour vous.`,
      `**Pour poser une signature sur un seul PDF sans conséquence, un lecteur de PDF suffit.** Prenez-le, vous n’avez pas besoin de nous. Et une précision tout de suite : cette page parle de technique, pas de droit. Quelle signature est acceptée pour quel document, c’est une question juridique. Faites-y répondre par écrit, par un avocat ou une avocate, **avant** de choisir l’outil, et demandez au destinataire (banque, administration, client étranger) ce qu’il accepte. Les exemples sont construits pour le calcul. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Deux parties, deux fichiers : 1 250 ou 1 520 cartons ?', body: [
        `Le camion arrive. Le client compte 1 250 cartons et dit que tout va bien. Le fournisseur, lui, dit que la commande était de 1 520 : les cartons qui manquent sont produits, ils attendent sur ses palettes.`,
        `Chacun ouvre son contrat. Les deux fichiers portent le même nom, la même date, la même signature en bas de page. Sur l’un, la ligne dit « Quantité : 1 250 cartons ». Sur l’autre, 1 520. Deux chiffres ont changé de place.`,
        `On regarde les signatures à la loupe. Elles sont identiques, au pixel près. Normal : c’est une image, collée deux fois. **Personne ne conteste la signature. On conteste le fichier.** Et une image de signature ne dit rien du fichier sur lequel elle est posée.`,
      ], after: [
        `Qui a raison ? Avec ces deux fichiers, on ne peut pas le savoir. C’est le premier problème de cette page. Le second est plus discret, et il coûte des journées à toute l’entreprise.`,
      ] },
      { heading: 'Dix secondes pour signer, dix-huit jours pour attendre', body: [
        `Suivons ce contrat avant le camion. Cinq bureaux doivent le voir. Voici l’attente dans chacun, en jours ouvrés : le service qui achète, 1 jour. Le juridique, 3. La finance, 2. La qualité, 2. La direction, 4. Cela fait 1 + 3 + 2 + 2 + 4 = 12 jours.`,
        `Sauf qu’en arrivant à la finance, quelqu’un remarque qu’une annexe manque. Le dossier repart au premier bureau. 1 + 3 + 2 = 6 jours pour rien. Puis tout recommence, avec l’annexe : 6 + 12 = 18.`,
        `**Trois décisions changent ce chemin. Cochez-les, une par une, et regardez la ligne d’encre raccourcir.**`,
      ], visual: 'fil', after: [
        `Un dossier incomplet qui ne peut pas partir : on gagne 6 jours. Trois bureaux qui lisent en même temps : l’étape dure autant que la personne la plus lente, 3 jours au lieu de 7, et l’on tombe aussi à 12. Une personne désignée d’avance qui signe quand la direction est absente : 1 jour au lieu de 4, donc 15.`,
        `Les deux premières décisions donnent 12 chacune, et 8 ensemble. Pas 6. Pourquoi ? La lecture en même temps fait gagner 4 jours sur le bon passage, et 2 sur le passage perdu. Si plus aucun dossier ne revient au départ, ces 2 jours-là n’existent plus : il n’y a rien à raccourcir. **Avec les trois décisions, 1 + 3 + 1 = 5 jours.**`,
        `Et les signatures elles-mêmes ? Cinq fois dix secondes. Moins d’une minute en tout. Un outil qui ne fait que rendre la signature plus rapide s’attaque donc à cette minute, pas aux dix-huit jours.`,
      ] },
      { heading: 'Un espace en trop, et ce n’est plus le même fichier', body: [
        `Revenons aux 1 250 cartons. Il existe un calcul qui prend un fichier, n’importe lequel, et rend 64 caractères. On l’appelle une empreinte. Le même fichier donne toujours la même empreinte. Un fichier différent, même d’un cheveu, en donne une autre, sans aucun rapport avec la première.`,
        `Celui que nous utilisons ici s’appelle SHA-256. Il est décrit dans une [norme publique du NIST](${L.fips}), l’institut américain des normes, qui le dit simplement : ces empreintes servent à détecter si un message a changé depuis qu’elles ont été calculées.`,
        `**Changez une chose dans la ligne du contrat, et comparez les deux papiers marbrés.** Ils ne sont pas décoratifs : chacun est dessiné par les octets de l’empreinte. Les empreintes sont réelles, seule la ligne est inventée.`,
      ], visual: 'empreinte', after: [
        `Rien n’a changé : les deux motifs sont identiques. Un seul espace ajouté à la fin, que l’œil ne voit pas : 61 caractères sur 64 diffèrent, et le motif n’a plus rien de commun. Deux chiffres échangés : 56 sur 64.`,
        `Vous pouvez refaire le calcul avec n’importe quel outil SHA-256, sur ce texte exact, espaces ordinaires et sans retour à la ligne : « Quantité : 1 250 cartons. Livraison : 12 janvier 2027. » Vous obtiendrez une empreinte qui commence par e5cbac17ccb0.`,
        `**Une signature sérieuse porte sur cette empreinte, pas sur le dessin de la page.** Si le client et le fournisseur avaient chacun gardé l’empreinte du fichier signé, la dispute aurait duré une minute : on calcule, on compare, et un seul des deux fichiers correspond.`,
      ] },
      { heading: 'Quatre choses que l’on appelle « signature électronique »', body: [
        `Quand une entreprise demande une application de signature électronique, elle peut penser à quatre objets très différents. Trouvez le vôtre avant de comparer des offres.`,
      ], list: [
        `**Une image collée.** On scanne une signature, on la pose sur une page. C’est un dessin. Il se copie en deux gestes.`,
        `**Une case cochée dans un logiciel.** « J’approuve », et le logiciel note quel compte a cliqué. Parfait pour une demande de congé ou une note interne.`,
        `**Un code reçu par SMS ou par e-mail.** On le recopie pour signer. Il indique que la personne tenait ce téléphone, ou ouvrait cette boîte, à ce moment-là.`,
        `**Une clé personnelle et un certificat.** La clé est un secret que seule la personne utilise. Le certificat est une carte de visite délivrée par un tiers, qui dit : cette clé appartient à cette personne. La signature est un calcul fait avec la clé sur l’empreinte du fichier.`,
      ], after: [
        `Les quatre ont leur place. Une note de service n’a pas besoin d’un certificat. Un contrat de plusieurs années mérite mieux qu’une image. **Le bon choix part du document et du risque, pas de l’outil que l’on vous montre.**`,
      ] },
      { heading: 'Cinq questions à poser à chaque marque', body: [
        `Laissons le droit de côté et restons sur ce que l’on peut vérifier. Devant un document marqué, posez cinq questions. Qui ? Quel fichier exactement ? Quand ? A-t-il changé depuis ? Et une personne extérieure peut-elle le contrôler sans vous le demander ?`,
        `**Choisissez une marque et regardez l’encre répondre.**`,
      ], visual: 'marques', after: [
        `L’image collée ne répond à aucune des cinq. La case cochée répond en partie à quatre d’entre elles, à une condition : que votre logiciel ait gardé l’empreinte du fichier au moment du clic. Et tout repose sur votre serveur. Si l’on vous croit, la réponse est bonne. Si l’on ne vous croit pas, vous n’avez rien d’autre à montrer.`,
        `Le code reçu obtient le même compte, quatre « en partie » et un « non ». Il renforce un seul mot, « qui ». Le NIST classe d’ailleurs [le code envoyé par le réseau téléphonique](${L.nist}) parmi les moyens à usage restreint, et écarte l’e-mail pour ce rôle. Le détail des codes, de leurs échecs et de la fraude est dans [la connexion par SMS ou WhatsApp](${L.otp}).`,
        `La clé avec certificat répond oui à quatre questions. Il reste « quand » : l’heure vient de l’ordinateur qui signe, sauf si un service extérieur ajoute la sienne. Nous y reviendrons.`,
        `**Ce tableau ne classe pas les signatures par valeur juridique.** Il dit ce que la technique permet de contrôler, rien de plus. Pour savoir ce qui est accepté chez vous, voyez votre avocat ou votre avocate. Pour les certificats, un endroit où poser la question en Algérie est le site de l’[Autorité gouvernementale de certification électronique](${L.agce}).`,
      ] },
      { heading: 'Le parapheur : un carton, des pages de buvard, et une question', body: [
        `Si le mot vous est nouveau, voici l’objet. Un parapheur est un grand cahier cartonné à pages de buvard rose. On glisse un document entre deux pages, et le cahier passe de bureau en bureau. Chacun ouvre, lit, signe, ferme. Le buvard empêche l’encre de tacher la page d’en face.`,
        `C’est une très bonne invention. Elle a un seul défaut : **on ne sait jamais où elle est.** Sur le bureau de la direction ? Dans une voiture ? Sous un autre parapheur ?`,
        `Un parapheur électronique garde le geste et répond à la question. Chaque document a une place, visible par les personnes concernées. On sait depuis quand il attend, et chez qui. Trois personnes peuvent lire en même temps. Et le document signé rejoint son dossier tout seul.`,
      ], after: [
        `Il ne fait pas tout. Ranger des milliers de fichiers pour les retrouver, c’est [l’archivage](${L.archiver}). Surveiller l’échéance et le préavis d’un contrat déjà signé, c’est [la gestion des contrats](${L.contrats}). Décider si une dépense est permise, c’est [la demande d’achat](${L.achats}). Le parapheur s’occupe d’un seul moment : entre « le document est prêt » et « le document est signé ».`,
      ] },
      { heading: 'Un visa, un avis, une signature : trois mots, trois boutons', body: [
        `Sur le papier, tout le monde griffonne au même endroit. Six mois plus tard, on demande au responsable qualité pourquoi il a « signé le contrat ». Il répond qu’il a seulement regardé les tolérances. Il a raison, et le papier ne le dit pas.`,
      ], list: [
        `**Le visa :** « j’ai vu ma partie, rien ne bloque ». Il concerne un métier : la finance pour le paiement, la qualité pour les tolérances.`,
        `**L’avis :** « voici ce que j’en pense ». Il peut être défavorable sans arrêter le dossier. La personne qui signe le lit avant.`,
        `**La signature :** « j’engage la société ». Elle appartient à très peu de gens.`,
        `**L’accusé de lecture :** « j’ai reçu ». Rien d’autre. Il trouve sa place dans [un intranet](${L.intranet}), pour une note de service.`,
      ], after: [
        `**Écrivez le mot exact sur le bouton.** « Donner mon visa » et « Signer pour la société » ne se ressemblent pas, et le doigt hésite au bon moment. Le bordereau final reprend ces mots, un par un.`,
      ] },
      { heading: 'Le circuit de validation, dessiné avec les personnes qui attendent', body: [
        `Ne le dessinez pas en réunion de direction. Prenez dix vrais dossiers du mois dernier et demandez, pour chacun : où a-t-il dormi, et pourquoi ? Vous aurez votre circuit de validation des documents en une matinée. Il tient en six règles.`,
      ], preOrdered: [
        `**La liste des pièces, vérifiée au départ.** Un contrat de fourniture demande ses annexes, son devis, l’identité du signataire d’en face. S’il en manque une, le bouton « Envoyer » reste gris et dit laquelle. C’est la décision qui fait gagner 6 jours dans notre exemple.`,
        `**L’un après l’autre, ou en même temps.** À la suite, si un avis dépend du précédent. En même temps, dans tous les autres cas. Posez la question pour chaque paire de bureaux.`,
        `**Un délai par type de document.** Une commande urgente et un contrat annuel n’ont pas la même horloge. Le délai s’affiche à la personne qui a le dossier, pas seulement à son chef.`,
        `**Une relance, puis une autre voie.** Un rappel court, un seul par jour, groupé. Au-delà du délai, le dossier va à la personne prévue pour cela. Le choix du canal est expliqué dans [push, SMS, WhatsApp](${L.notif}).`,
        `**Un refus qui dit pourquoi.** « Non » est inutile. « Non, le délai de paiement de l’article 7 ne correspond pas au devis » fait repartir le dossier dans l’heure. Le motif est obligatoire, et le premier bureau le lit tout de suite.`,
        `**Une sortie propre.** On peut annuler un dossier, avec un motif. Il reste visible, barré. Rien ne disparaît.`,
      ], after: [
        `**Moins il y a de bureaux, mieux c’est.** Si une personne n’a jamais rien refusé ni rien demandé, son étape est peut-être une habitude. Mettez-la en copie, et retirez-la du chemin.`,
      ] },
      { heading: 'Quand la personne qui signe est en déplacement', body: [
        `Quatre jours d’attente à la direction, ce n’est pas de la paresse : c’est un voyage, un salon, une grippe. La tentation, c’est un mot de passe griffonné, laissé à l’assistant. Ce jour-là, votre logiciel affirme que la directrice a signé alors qu’elle était dans l’avion.`,
        `La bonne réponse s’appelle une délégation, et elle se prépare **avant** l’absence :`,
      ], list: [
        `**Un nom.** Une personne précise, pas « le secrétariat ».`,
        `**Une date de début et une date de fin.** Une délégation sans fin est un pouvoir donné pour toujours, par oubli.`,
        `**Un périmètre.** Les bons de commande, oui. Les contrats de plus d’un an, non. Le logiciel applique la limite.`,
        `**Une trace visible.** Le document dit « signé par telle personne, par délégation de telle autre ». Jamais le nom de l’absente seule.`,
        `**Un retour en arrière simple.** Rentrée plus tôt, la personne reprend la main d’un geste.`,
      ], after: [
        `Savoir si une délégation est permise pour un type de document, et sous quelle forme, est encore une question pour votre avocat ou votre avocate. Le logiciel, lui, doit surtout rendre inutile le partage d’un mot de passe.`,
      ] },
      { heading: 'Qui peut engager la société : une liste, tenue par une seule personne', body: [
        `Demandez autour de vous qui a le droit de signer un contrat pour votre société. Si vous recevez trois réponses différentes, le logiciel ne pourra pas deviner la bonne.`,
      ], list: [
        `**La liste a un nom en face de chaque droit,** un type de document, une limite, une date de début.`,
        `**Une seule personne la tient,** et une seconde confirme chaque changement. Le gérant qui s’ajoute un droit tout seul, le soir, doit laisser une trace. Le principe est celui des [rôles et du journal](${L.roles}).`,
        `**Le départ de quelqu’un ferme ses droits le jour même,** à une date écrite, pas « quand on y pensera ». Les signatures déjà données restent.`,
        `**Ses dossiers en attente changent de mains** le même jour. Sinon, ils attendent quelqu’un qui ne reviendra pas.`,
        `**La liste d’hier reste lisible.** En 2030, on voudra savoir qui avait le droit de signer en mars 2027, pas qui l’a aujourd’hui.`,
      ] },
      { heading: 'Une fois parti, le fichier ne bouge plus', body: [
        `Au départ du circuit, le logiciel gèle le fichier et calcule son empreinte. Tout le monde lit et signe cette version-là. Quelqu’un veut corriger un chiffre ? Bien sûr. Mais on ne corrige pas un fichier que d’autres ont déjà signé : on crée la version 2.`,
        `La règle tient en une ligne. **Une nouvelle version annule les signatures déjà données. Rien d’autre ne les annule.** Voici cinq places autour d’une table, et deux personnes ont déjà signé. Choisissez l’incident.`,
      ], visual: 'table', after: [
        `Un refus suivi d’une correction, un chiffre changé : le fichier n’est plus le même, donc les 2 signatures sont à refaire, et il en faut 5 en tout. Une absence, un lien transféré, un départ le mois prochain : le fichier est intact, les 2 signatures tiennent, et il en reste 5 − 2 = 3 à recueillir.`,
        `Le logiciel doit aussi aider à signer vite la seconde fois. Il prévient les personnes qui avaient signé, leur montre **seulement ce qui a changé**, l’ancien texte à côté du nouveau, et leur redemande leur accord. Personne ne relit trente pages pour une virgule. Mais personne ne signe une virgule sans le savoir.`,
        `Alors, on peut être tenté de garder les signatures « parce que c’est une petite correction ». Refusez. C’est exactement ainsi que 1 250 devient 1 520.`,
      ] },
      { heading: 'Quand l’autre société doit signer aussi', body: [
        `Le fournisseur ne va pas créer un compte, choisir un mot de passe et confirmer son adresse pour signer une page. Si vous le lui demandez, il imprimera, signera au stylo et enverra une photo. Signer un document en ligne doit lui coûter moins d’effort que le papier.`,
      ], list: [
        `**Un lien personnel, à durée limitée.** Il ouvre ce document, et rien d’autre. Passé le délai, il s’éteint, et l’on en redemande un.`,
        `**Un code envoyé par un autre chemin.** Le lien par e-mail, le code sur le téléphone. Deux portes différentes.`,
        `**Aucun compte à créer.** Lire, demander une correction, signer, télécharger son exemplaire.`,
        `**Et si le lien est transféré ?** L’assistante de l’autre société l’envoie à sa direction : c’est normal, et même utile. Mais le lien seul ne signe rien. Sans le code envoyé à la personne prévue, il montre au mieux le document, ou rien du tout si vous le voulez. Si une autre personne doit signer, on change le nom proprement, et le bordereau le raconte.`,
        `**Le bon nom, demandé avant.** Qui signe chez vous, en quelle qualité ? Posez la question au départ. Elle évite la signature d’un commercial très aimable qui n’en avait pas le droit.`,
      ], after: [
        `Si vous échangez des documents toute l’année avec les mêmes clients, un lien à chaque fois finit par lasser : pensez alors à [un espace client](${L.espace}).`,
      ] },
      { heading: 'Le papier ne disparaît pas, il entre dans le dossier', body: [
        `Un client de Tiaret veut du papier. Un chauffeur n’a pas de smartphone. Une administration demande un original à l’encre. Votre logiciel doit vivre avec eux, sans les punir.`,
      ], preOrdered: [
        `**Le logiciel imprime la version gelée,** avec un numéro et une marque courte sur chaque page. On sait de quel fichier vient chaque feuille.`,
        `**La personne signe à la main.** Une ou plusieurs autres signent sur l’écran, sur le même dossier.`,
        `**Quelqu’un scanne, et ce quelqu’un a un nom.** Il vérifie trois choses : toutes les pages sont là, dans l’ordre, et le numéro est le bon. Puis il l’affirme d’un bouton.`,
        `**Le dossier dit la vérité.** « Trois signatures sur écran, une sur papier, scan contrôlé par telle personne, tel jour. » Et il indique dans quelle armoire se trouve la feuille.`,
      ], after: [
        `**Une photo de travers, envoyée par messagerie, n’est pas un scan contrôlé.** Acceptez-la pour dépanner si vous voulez, mais nommez-la autrement. Et gardez la feuille : savoir si l’on peut la jeter est une question juridique.`,
      ] },
      { heading: 'Signer sur un téléphone, sans signer trop vite', body: [
        `La directrice est dans un taxi, une main sur la poignée. Elle ouvre, elle fait défiler, elle signe. Facile. Trop facile, si le bouton est sous le pouce et le montant en page douze.`,
      ], list: [
        `**Lire d’abord.** Le document entier s’ouvre avant tout bouton. On peut agrandir. Les pages jamais affichées sont signalées, sans faire la morale.`,
        `**Le bouton loin du chemin du pouce.** Pas là où l’on fait défiler. Et jamais collé à « Refuser ».`,
        `**Un écran de confirmation qui répète l’essentiel :** le nom de l’autre partie, le montant ou la quantité, la version. « Vous signez pour la société : 1 250 cartons, version 2. »`,
        `**Dessiner sa signature avec le doigt est un geste, pas une preuve.** Il rassure, il ressemble au papier, et il se copie comme une image. Ce qui compte est ce que le logiciel enregistre autour. Proposez-le si vos clients y tiennent, jamais comme seul moyen : la norme [WCAG 2.2](${L.wcag}) demande une autre voie quand un geste de glisser n’est pas indispensable, et une relecture ou une confirmation avant un engagement.`,
        `**Le réseau peut tomber.** On lit sans réseau, mais on ne signe pas « dans le vide » : l’écran dit « signature envoyée, en attente du serveur », puis « enregistrée ». La mécanique est dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Un contrat en arabe, un contrat en français, un seul acte', body: [
        `Le contrat existe dans les deux langues. On corrige la version française un mardi soir. L’arabe, on verra demain. Deux mois après, l’une dit trente jours et l’autre quarante-cinq.`,
      ], list: [
        `**Les deux fichiers partent ensemble, ou pas du tout.** Le logiciel calcule deux empreintes et les met dans le même acte. Signer, c’est signer les deux.`,
        `**Changer une langue crée une nouvelle version des deux.** Même si l’autre n’a pas bougé, quelqu’un doit le confirmer.`,
        `**Laquelle fait foi ?** Cela s’écrit dans le contrat, par votre avocat ou votre avocate. Ce n’est pas au logiciel d’en décider, et il ne doit pas le laisser croire.`,
        `**Une relecture côte à côte.** Les nombres, les dates et les noms des deux versions sont alignés à l’écran. C’est là que se cachent les écarts.`,
        `**Un écran arabe vraiment écrit de droite à gauche.** Le menu, les étapes, les flèches. Mais les empreintes et les numéros se lisent toujours de gauche à droite.`,
      ], after: [
        `Pour un cabinet qui rédige toute la journée, le sujet est plus large : voyez [le logiciel d’avocat](${L.avocat}).`,
      ] },
      { heading: 'Deux cents bons de livraison, et un bouton dangereux', body: [
        `Fin de mois. Deux cents bons de livraison, quatre-vingts attestations, les bulletins de paie. Personne n’ouvrira tout. Le bouton « Tout signer » paraît une bonne idée. Il ne l’est pas.`,
      ], list: [
        `**La liste d’abord.** Une ligne par document : le nom, la quantité, la date. Le total en bas. Elle tient sur un écran que l’on fait défiler.`,
        `**Les exceptions en haut.** Le bon trois fois plus gros que les autres, le client nouveau, la date qui manque. Le logiciel les sort du lot, et elles se signent une par une.`,
        `**Le reste ensemble, avec le nombre écrit :** « Signer 194 documents ». Pas « Tout ».`,
        `**Une empreinte et une ligne de preuve par document.** On signe d’un geste, mais chaque bon garde sa propre trace. En contester un ne touche pas les autres.`,
        `**On peut s’arrêter au milieu.** Vingt signés, le téléphone sonne. Au retour, on reprend au vingt et unième.`,
      ] },
      { heading: 'Le bordereau : une page que l’on tend à quelqu’un qui doute', body: [
        `Le document signé voyage avec une seconde page, lisible par tous. Elle raconte l’histoire. Qui a visé, qui a signé, en quelle qualité, par délégation de qui, à quelle heure, dans quel ordre, sur quelle empreinte. Les refus et les versions précédentes y sont aussi.`,
        `**L’heure est celle du serveur, jamais celle du téléphone.** Un téléphone se règle à la main. Écrivez aussi le fuseau : un client à Marseille et une usine à Sétif n’ont pas toujours la même heure.`,
        `Reste une question gênante, à poser à tout fournisseur. Ce journal, qui le garde ? Vous. Et qui pourrait le modifier ? La personne qui gère le serveur. Le journal d’une société prouve beaucoup de choses à cette société, et beaucoup moins à la personne en face d’elle.`,
      ], list: [
        `**Donnez une copie à chaque partie, tout de suite.** Si l’autre société possède le fichier signé et son bordereau, vous ne pouvez plus les changer en silence.`,
        `**Enchaînez les lignes du journal.** Chaque ligne contient l’empreinte de la précédente. En retirer une casse toute la suite, et cela se voit.`,
        `**Faites dater l’empreinte par un tiers.** Un service d’horodatage reçoit l’empreinte, pas le document, et répond avec une preuve signée. Le protocole est public, la [RFC 3161](${L.rfc3161}) : il sert à prouver qu’une donnée existait avant un certain moment.`,
      ], after: [
        `Avec ces trois gestes, quelqu’un peut vérifier sans vous téléphoner. C’est la cinquième question de tout à l’heure, et c’est la plus précieuse.`,
      ] },
      { heading: 'Dans dix ans, la preuve sera-t-elle encore lisible ?', body: [
        `Un contrat peut servir longtemps. Or une preuve électronique vieillit, comme une encre au soleil. Pas parce que le fichier s’abîme : parce que ce qui l’entoure expire.`,
        `Un certificat a une date de fin. Après, le calcul fonctionne toujours, mais une question arrive : cette signature a-t-elle été faite avant ou après l’expiration ? Si rien ne le dit, on ne peut plus répondre. L’horodatage répond : « elle existait déjà ce jour-là ». Lui aussi a une fin. Alors on le renouvelle avant qu’il expire, en datant à nouveau l’ensemble. Le principe est décrit dans la [RFC 4998](${L.rfc4998}), qui traite des preuves à garder sur de longues périodes.`,
        `**Faites avancer les années, et regardez laquelle des trois encres pâlit.** Les durées sont choisies pour l’exemple. Les vôtres dépendent de vos fournisseurs.`,
      ], visual: 'annees', after: [
        `La signature seule tient 3 ans dans cet exemple. L’horodatée, 10. La troisième, renouvelée en année 9, va jusqu’à 9 + 10 = 19. **La différence entre la deuxième et la troisième n’est pas un meilleur outil. C’est quelqu’un qui a pensé à le faire en année 9.** Donnez cette tâche au logiciel, avec une alerte à une personne.`,
        `Que faut-il garder dans le fichier, dès le jour de la signature ? Le certificat de la personne et ceux des organismes au-dessus. La preuve que le certificat n’était pas annulé ce jour-là. L’horodatage. Le service disparaît ? Le fichier se suffit. La documentation du [service de signature de la Commission européenne](${L.dss}) détaille ces niveaux, du plus simple à celui que l’on redate régulièrement. C’est une référence technique européenne, pas une règle qui s’applique en Algérie.`,
        `Combien d’années garder quel document ? Encore une question pour votre conseil juridique ou comptable.`,
      ] },
      { heading: 'Ce que le logiciel ne doit pas garder', body: [
        `On demande une photo de la carte d’identité « au cas où ». Puis un selfie. Puis la position du téléphone. Trois ans après, votre serveur contient des centaines de pièces d’identité, et c’est vous qui en répondez.`,
      ], list: [
        `**Pas de photo de pièce d’identité par défaut.** Si un vrai besoin existe, écrivez lequel, qui la regarde, et quand elle s’efface. Une ligne « pièce vérifiée par telle personne, tel jour » peut suffire : posez la question à votre conseil.`,
        `**Pas les codes.** Une fois utilisé, un code n’a plus rien à faire dans la base.`,
        `**Pas de document en clair dans un e-mail.** Envoyez le lien, pas la pièce.`,
        `**Pas de brouillons éternels.** Une version refusée se garde le temps du dossier. Ensuite, son empreinte et le motif suffisent.`,
      ], after: [
        `**La donnée que vous n’avez pas ne peut pas fuir.** Où placer le reste, et pourquoi, est expliqué dans [Algérie ou Europe : où mettre les serveurs](${L.heberger}).`,
      ] },
      { heading: 'Les clés : là où il ne faut jamais les ranger', body: [
        `Une clé de signature est plus sensible qu’un mot de passe. Qui la possède signe à votre place, et le calcul dira que tout est en ordre.`,
      ], list: [
        `**Jamais dans le code de l’application.** Jamais dans un dossier partagé, jamais dans un e-mail, jamais sur la clé USB du tiroir. L’OWASP, une fondation qui publie des guides de sécurité, demande de [ranger les clés dans un coffre dédié](${L.keys}), et de ne donner à chacune qu’un seul usage.`,
        `**Dans un appareil fait pour cela.** Une carte, un jeton, ou un module chez un prestataire. La clé n’en sort pas : on lui envoie l’empreinte, il rend la signature.`,
        `**N’écrivez pas votre propre chiffrement.** Personne, nous compris. Achetez un service reconnu et appelez-le par son interface technique, son API. Votre logiciel garde le circuit, le service fait le calcul.`,
        `**Prévoyez la perte.** Un jeton oublié dans un hôtel : qui appeler, comment annuler le certificat, que deviennent les dossiers en cours ? Une demi-page, écrite avant.`,
      ], after: [
        `Le reste de la protection, accès, mises à jour, sauvegardes, est celui de [toute application sérieuse](${L.secu}).`,
      ] },
      { heading: 'Quand il ne faut rien construire', body: [
        `Voici les cas où un logiciel à vous serait une dépense inutile.`,
      ], list: [
        `**Quelques documents par mois.** Un outil existant et éprouvé fait le travail. Gardez votre argent.`,
        `**Une signature réglementée.** Si votre avocat ou votre avocate vous dit qu’un document demande un type précis de signature, passez par un prestataire reconnu pour cela. Ne le réinventez pas.`,
        `**Un circuit que personne ne sait décrire.** Un logiciel sur un désordre donne un désordre plus rapide. Essayez d’abord avec une feuille et une règle claire pendant quelques semaines.`,
        `**Un seul bureau qui bloque tout.** Si les dossiers dorment toujours au même endroit, commencez par une conversation. Une délégation écrite peut suffire.`,
      ], after: [
        `**À l’inverse, le projet se justifie quand plusieurs signes se rejoignent :** beaucoup de documents du même type, trois bureaux ou plus, des sites dans plusieurs villes, et des données déjà présentes dans votre logiciel, que l’on recopie à la main dans chaque contrat.`,
      ] },
      { heading: 'Construire, acheter, ou relier les deux', body: [
        `On pose la question comme un choix. Pourtant il y a deux objets, et ils ne se ressemblent pas.`,
      ], list: [
        `**Le circuit est à vous.** Vos bureaux, vos délais, vos délégations, vos types de documents, votre logiciel de gestion. Aucun fournisseur ne les connaît. C’est la partie qui mérite d’être construite, ou réglée finement.`,
        `**La signature est un métier spécialisé.** Certificats, coffres pour les clés, horodatage, formats, contrôles. C’est la partie qui mérite d’être achetée.`,
        `**La couture entre les deux** demande du soin. Votre logiciel prépare le fichier, le gèle, envoie son empreinte au service, reçoit la signature, la vérifie, et range le tout. Si vous changez de service un jour, le circuit ne bouge pas.`,
      ], after: [
        `Pour relier ce parapheur à l’ERP ou à la comptabilité que vous utilisez déjà, voyez [l’intégration par API d’un logiciel existant](${L.integrer}). **Le meilleur moment : la commande naît dans l’ERP, part à la signature, revient signée, et change d’état toute seule.** Personne ne télécharge ni ne renomme un fichier.`,
      ] },
      { heading: 'Votre propre outil, ou un produit pour cent sociétés', body: [
        `Vous voulez vendre une plateforme de signature électronique ? L’idée est bonne si vous choisissez un métier. Mais c’est un autre projet que le parapheur de votre entreprise.`,
      ], list: [
        `**Chaque société est isolée.** Un contrat affiché chez le mauvais client, et le produit est fini. Voyez [un SaaS où chaque client reste séparé](${L.multi}).`,
        `**Le circuit devient un réglage.** Vos clients le dessinent eux-mêmes. Il faut un écran simple, et une page d’essai où l’on voit le chemin avant de l’utiliser.`,
        `**Vous devenez le tiers.** On vous demandera ce que vous pouvez lire et modifier. Préparez une réponse courte, vraie, et contrôlable par quelqu’un d’autre.`,
        `**Le client doit pouvoir partir.** Tous ses fichiers signés et leurs bordereaux, dans un format que l’on ouvre sans vous. Une preuve qui meurt avec l’abonnement n’est pas une preuve.`,
        `**Un premier métier.** Le bâtiment et ses procès-verbaux, le transport et ses bons, la formation et ses attestations. Un métier précis vaut mieux qu’un « pour tout le monde ».`,
      ] },
      { heading: 'L’IA relit, elle ne signe pas', body: [
        `Il y a dans ce logiciel trois tâches ennuyeuses où l’IA rend service, et trois où elle n’a rien à faire.`,
      ], list: [
        `**Trouver la pièce manquante.** Le contrat cite une « annexe 3 », le dossier n’en a que deux. Elle le signale avant le départ. Rappelez-vous les 6 jours.`,
        `**Comparer deux versions.** La liste des différences, avec les deux textes. Une comparaison ordinaire, sans IA, trouve les caractères changés. L’IA ajoute : « le délai de paiement passe de 30 à 60 jours ».`,
        `**Résumer trente pages,** avec le numéro de page à côté de chaque phrase, pour que l’on puisse vérifier.`,
      ], after: [
        `**Elle ne signe pas. Elle n’approuve pas. Et elle ne dit pas si une clause est sans danger.** Cette dernière est la plus tentante, et la réponse sera fluide, sûre d’elle, et peut-être fausse. C’est le travail d’un avocat ou d’une avocate. Vos contrats sont confidentiels : l’IA peut tourner sur vos propres serveurs. Voyez [mettre de l’IA dans une application](${L.iaapp}) et [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Cinq nombres pour savoir si cela marche', body: [
        `Notez-les une fois avant de commencer, sur le papier. Sans ce point de départ, vous ne saurez jamais ce que le logiciel a changé.`,
      ], preOrdered: [
        `**Les jours d’attente par bureau.** Par bureau, pas en moyenne. Dans notre exemple, 4 jours sur 12 sont à la direction.`,
        `**Les dossiers renvoyés au départ,** et leur motif. Si « annexe manquante » revient, la liste de départ est incomplète.`,
        `**Les versions annulées après une signature.** Elles disent que les documents partent trop tôt.`,
        `**Les dossiers signés par délégation.** Zéro : personne n’ose l’utiliser. Trop : la limite est mal placée.`,
        `**Les documents signés hors du logiciel.** Le nombre que l’on oublie. S’il monte, l’outil gêne quelqu’un. Allez lui demander pourquoi.`,
      ] },
      { heading: 'Avancer d’une preuve à la suivante', body: [
        `Ne commencez pas par tous vos documents. Choisissez-en un seul type, celui qui vous fait le plus courir. À chaque étape, regardez une preuve, pas une présentation.`,
      ], preOrdered: [
        `**Un type de document, un circuit, le papier et l’écran côte à côte.** Preuve : les vrais dossiers passent par les deux chemins, jusqu’à ce que les deux donnent le même résultat.`,
        `**Le départ contrôlé.** Preuve : on envoie exprès un dossier sans annexe, et il ne part pas.`,
        `**Le fichier gelé.** Preuve : quelqu’un ajoute un espace dans une copie, et le logiciel dit que ce n’est pas le même fichier.`,
        `**L’incident.** Preuve : après deux signatures, on change un chiffre. Les deux personnes sont prévenues et doivent signer à nouveau.`,
        `**L’absence.** Preuve : la direction s’absente une semaine, et rien ne s’arrête ni ne s’invente.`,
        `**La personne extérieure.** Preuve : un vrai fournisseur signe sans aide et sans compte. On transfère son lien, et rien ne se signe.`,
        `**Le contrôle sans vous.** Preuve : vous donnez le fichier signé et son bordereau à quelqu’un d’une autre société, qui les vérifie avec un autre outil.`,
        `**Ensuite seulement, le deuxième type de document.**`,
      ], after: [
        `Si l’étape 1 montre que le circuit réel n’est pas celui que l’on croyait, tant mieux. Vous l’avez appris avec un seul type de document.`,
      ] },
      { heading: 'Ce qu’il y a dedans, sans jargon', body: [
        `Voici les pièces que vous devriez retrouver dans une offre.`,
      ], list: [
        `**Un espace de préparation :** le modèle, les pièces, la liste de contrôle, le circuit proposé.`,
        `**Une corbeille par personne :** ce que j’ai à lire, depuis quand, pour quand. C’est l’écran qui décidera si l’on aime votre outil.`,
        `**Une page web pour les personnes extérieures,** qui s’ouvre depuis un lien.`,
        `**Une application mobile,** si vos responsables sont sur la route. Voyez [notre travail sur le mobile](${L.mobile}).`,
        `**Un coffre pour les fichiers,** où l’on ajoute sans jamais écraser.`,
        `**Un journal** où l’on ajoute sans jamais effacer.`,
        `**Une liaison avec un service de signature et d’horodatage,** remplaçable.`,
        `**Une liaison avec vos logiciels :** ERP, ressources humaines, archives.`,
      ] },
      { heading: 'Pour la personne qui construira : douze points à ne pas négocier', body: [
        `À copier dans la demande, et à cocher pendant les essais.`,
      ], list: [
        `**L’empreinte se calcule sur les octets stockés.** Jamais sur un PDF régénéré plus tard : la même page, produite une seconde fois, n’a pas forcément les mêmes octets.`,
        `**Un stockage où l’on n’écrase pas.** Une version, un objet, un identifiant. La suppression est une action rare, tracée, avec un délai.`,
        `**Un journal en ajout seul,** enchaîné par empreintes, dont on dépose régulièrement la dernière valeur ailleurs.`,
        `**Une seule machine à états par document.** Brouillon, en circuit, refusé, signé, annulé. Les passages permis sont écrits en un seul endroit, côté serveur.`,
        `**Une action de signature que l’on peut répéter.** Une clé unique par envoi : appuyer deux fois signe une fois, et rend la même réponse.`,
        `**La signature et le changement d’état dans la même transaction.** Et un essai avec deux personnes qui agissent à la même seconde.`,
        `**Attention aux PDF signés.** Un PDF peut recevoir des ajouts après la signature : c’est prévu par le format. Des chercheurs ont montré comment [changer ce qu’affiche un PDF signé](${L.pdfinsec}) sans que certains lecteurs le signalent. Contrôlez donc les ajouts, et montrez ce qui était couvert par chaque signature.`,
        `**Un format connu.** Pour un PDF, regardez PAdES, et choisissez le niveau d’après la durée de conservation. Ne créez pas votre propre format.`,
        `**L’horodatage par un tiers,** selon la RFC 3161, demandé dès la signature et non la nuit suivante.`,
        `**Une vérification côté serveur.** Jamais un « valide » décidé par le téléphone. Et un écran qui distingue « valide », « invalide » et « impossible à vérifier ».`,
        `**Des essais méchants :** certificat expiré, certificat annulé, fichier coupé, page ajoutée, service d’horodatage muet, horloge fausse.`,
        `**Un export complet,** contrôlé par un autre outil que le vôtre, à chaque nouvelle version du logiciel.`,
      ] },
      { heading: 'Une page à remplir, la même pour chaque société', body: [
        `Recopiez, complétez, envoyez. Les réponses deviennent comparables.`,
      ], preOrdered: [
        `**Le premier type de document,** et combien par mois.`,
        `**Les bureaux qu’il traverse,** et les jours d’attente dans chacun, mesurés sur dix dossiers.`,
        `**Les pièces obligatoires** au départ.`,
        `**Qui vise, qui donne un avis, qui signe.** Avec ces mots-là.`,
        `**Qui remplace qui,** pour quels documents, avec quelle limite.`,
        `**Les personnes extérieures :** combien, dans quels pays, avec quel téléphone.`,
        `**La réponse écrite de votre avocat ou avocate** sur le type de signature, et celle de vos destinataires.`,
        `**Les langues,** et la version qui fait foi.`,
        `**Combien d’années** il faudra pouvoir vérifier.`,
        `**Les logiciels à relier.**`,
        `**Ce que l’on refuse de garder.**`,
        `**La première preuve demandée :** un seul type de document, papier et écran côte à côte, jusqu’au même résultat.`,
      ], after: [
        `Pour lire ensuite les réponses, voyez [le cahier des charges et trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un logiciel de signature électronique en Algérie', body: [
        `Cette page ne classe personne. Et nous le disons clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un outil de signature ou un parapheur.** Voici des listes, avec leurs sources, pour savoir qui appeler selon votre besoin.`,
      ], list: [
        `**Vous cherchez d’abord un rangement, avec un circuit dedans :** les [logiciels de GED et d’archivage](${L.ged}).`,
        `**Votre circuit est particulier et doit se relier à vos outils :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Vous voulez vendre le produit :** le [développement de SaaS](${L.saasList}).`,
        `**Vous voulez un contrôle indépendant :** les [entreprises de cybersécurité](${L.cyber}). Prenez une autre société que celle qui construit.`,
        `**Vous avez besoin d’envoyer des codes :** les [services de SMS](${L.sms}).`,
      ], after: [
        `Puis posez ces sept questions à chacune, et à nous aussi.`,
      ], ordered: [
        `**« Voici deux PDF. Un seul a été signé. Lequel ? »** Changez un espace, et regardez.`,
        `**« Deux personnes ont signé, je modifie un chiffre. Que deviennent leurs signatures ? »**`,
        `**« Avec tous les droits sur votre serveur, pouvez-vous changer l’heure d’une signature ? Comment le verrais-je ? »**`,
        `**« Où vit la clé, et qui peut l’utiliser ? »**`,
        `**« Je transfère mon lien à un collègue. Que voit-il ? »**`,
        `**« Si votre société ferme, comment vérifie-t-on nos contrats ? »**`,
        `**« Quelle partie construisez-vous, et quelle partie achetez-vous à un service reconnu ? »** Une réponse qui commence par « nous avons écrit notre propre chiffrement » mérite un silence, puis une autre société.`,
      ] },
      { heading: 'Symloop : commencez par nous montrer un dossier qui a traîné', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici comment nous travaillons.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** le type de document, les bureaux, les mots sur les boutons, la règle des versions.`,
        `**Une démonstration toutes les deux semaines.** Apportez un dossier sans annexe et un chiffre à changer.`,
        `**Le code et les comptes à votre nom.** Pour toute autre règle, sur les données ou sur un audit par exemple, faites-la écrire dans le périmètre.`,
        `**Une IA privée si vos contrats en ont besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** à lire par vous-même.`,
      ], after: [
        `Voyez notre [développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : un type de document, la liste des bureaux qu’il traverse, et les jours passés dans chacun la dernière fois. Et si un outil existant fait l’affaire, commencez par lui.`,
      ] },
      { heading: 'Questions que l’on nous pose sur la signature et le parapheur', faq: [
        { q: 'Existe-t-il un logiciel gratuit pour signer un PDF ?', a: `Oui. Pour poser une signature sur un seul PDF sans conséquence, un lecteur de PDF suffit. Un logiciel d’entreprise sert à autre chose : faire avancer des dossiers entre plusieurs bureaux, geler la version signée, gérer les absences et garder une preuve que d’autres peuvent contrôler.` },
        { q: 'La signature électronique est-elle valable en Algérie ?', a: `C’est une question juridique, et cette page n’y répond pas. Faites préciser par écrit, par un avocat ou une avocate, quel type de signature est accepté pour chacun de vos documents. Demandez aussi au destinataire ce qu’il accepte. Faites-le avant de choisir l’outil, pas après.` },
        { q: 'Une signature scannée et collée sur un document, est-ce une signature électronique ?', a: `On l’appelle parfois ainsi. Techniquement, c’est une image. Elle ne dit ni qui l’a posée, ni quand, ni sur quel fichier, et elle se copie sans effort. Sur nos cinq questions de contrôle, elle obtient cinq « non ». Pour sa valeur juridique, voyez votre conseil.` },
        { q: 'Quelle différence entre un parapheur électronique et une signature électronique ?', a: `Le parapheur est le chemin : qui lit, dans quel ordre, avec quel délai, et qui remplace qui. La signature est le geste final sur un fichier précis. Un parapheur peut se terminer par une simple approbation. Une signature peut exister sans circuit. Les entreprises qui attendent ont surtout un problème de chemin.` },
        { q: 'Que se passe-t-il si la direction est absente ?', a: `Une personne désignée d’avance signe à sa place, pour certains documents, entre deux dates. Le bordereau l’écrit : « par délégation ». Dans notre exemple, l’attente à la direction passe de 4 jours à 1. Ce qu’il faut éviter à tout prix, c’est le mot de passe prêté.` },
        { q: 'Peut-on modifier un document après une signature ?', a: `On peut créer une nouvelle version. Les signatures données sur l’ancienne ne passent pas sur la nouvelle : chaque personne est prévenue, voit ce qui a changé et signe à nouveau. Si le fichier est modifié en dehors du logiciel, son empreinte ne correspond plus, et cela se voit.` },
        { q: 'Un client étranger ou un fournisseur peut-il signer sans compte ?', a: `Oui, avec un lien personnel qui expire et un code envoyé par un autre chemin. Si le lien est transféré, il ne suffit pas pour signer. Pour un partenaire étranger, demandez d’abord quel type de signature sa société et sa banque acceptent : la réponse peut changer le choix du service.` },
        { q: 'Peut-on signer sur un téléphone ?', a: `Oui, si l’écran oblige à voir le document avant le bouton, et répète le nom de l’autre partie, le montant et la version avant de confirmer. Dessiner avec le doigt n’est pas une preuve en soi. Ce qui compte est l’identification, l’empreinte du fichier et l’heure du serveur.` },
        { q: 'Combien de temps peut-on vérifier une signature électronique ?', a: `Cela dépend de ce que l’on a gardé. Dans notre exemple, avec un certificat de 3 ans et un horodatage de 10 ans, la signature seule tient 3 ans, l’horodatée 10, et celle que l’on redate en année 9 va jusqu’à 19. Demandez à votre fournisseur ses durées réelles, et qui s’occupe du renouvellement.` },
        { q: 'Le logiciel peut-il gérer l’arabe et le français ?', a: `Oui. L’écran arabe s’inverse entièrement, et les deux versions d’un contrat partent ensemble, avec leurs deux empreintes dans le même acte. La version qui fait foi est écrite dans le contrat par votre avocat ou votre avocate, pas décidée par le logiciel.` },
        { q: 'Peut-on relier la signature à notre ERP ou à notre GED ?', a: `Oui, si ces outils ont une API ou au moins un export. Le document naît dans l’ERP, part dans le circuit, revient signé, change d’état et se range dans la GED avec son bordereau. Demandez à voir cette boucle entière dès la première démonstration, avec un vrai document.` },
        { q: 'Que préparer avant de contacter une société ?', a: `Dix dossiers récents d’un même type, avec les dates de passage dans chaque bureau. La liste des pièces obligatoires. Les noms des personnes qui signent et de celles qui les remplacent. La réponse écrite de votre conseil sur le type de signature. Et l’histoire du dernier document contesté.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Personne ne conteste la signature. On conteste le fichier.' },
      { after: 10, text: 'Une nouvelle version annule les signatures déjà données. Rien d’autre ne les annule.' },
      { after: 17, text: 'Une preuve électronique vieillit, comme une encre au soleil.' },
    ],
    cta: { eyebrow: 'Vos documents, vos bureaux, votre prochain contrat', title: 'Où votre dernier contrat a-t-il dormi le plus longtemps ?', body: 'Prenez-en un, notez les jours passés dans chaque bureau, et envoyez-nous cette petite liste. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.contrats, kind: 'Contrats', name: 'Après la signature : échéances, préavis, avenants' },
      { href: L.archiver, kind: 'Archives', name: 'Ranger et retrouver les documents, papier et numérique' },
      { href: L.achats, kind: 'Achats', name: 'La demande d’achat et le budget engagé' },
      { href: L.roles, kind: 'Droits', name: 'Qui voit quoi, qui modifie quoi : rôles et journal' },
      { href: L.espace, kind: 'Clients', name: 'Un espace où chaque client ne voit que le sien' },
      { href: L.integrer, kind: 'Liaison', name: 'Relier un logiciel existant par API' },
    ] },
  },
  en: {
    kind: 'Signature, signature book, approval workflow · Algeria · 2027',
    title: 'Electronic signature software in Algeria (2027): building an approval workflow where nothing waits eighteen days and everyone knows which file was signed',
    dek: 'Signing takes ten seconds. The document waits for days on a desk, goes back to the start over a forgotten annex, then changes by one figure between two signatures. Here is how to build software that keeps the file moving and that can answer, years later, the only question that counts: is it really this file?',
    publishedAt: 'December 2026', readTime: '28 min read', author: 'Symloop', about: ['Electronic signature software', 'E-signature app development', 'Document approval software', 'Sign documents online', 'Electronic signature platform', 'Approval workflow software', 'Digital signature book', 'PDF signing', 'Electronic signature Algeria'],
    intro: [
      `**Electronic signature software is worth having when your documents wait, change on the way, or are contested later.** Two problems hide behind one word. Time: the sheet sleeps on one desk, then on another. And the file: on the day of a disagreement, nobody can say which version was signed.`,
      `You run a company, and your contracts, orders and notes are waiting for a signature. Or you are the person who runs after signatures, in purchasing, human resources or quality. Or you must link signatures to the company’s own software. Or you want to sell document approval software to other companies. This page is for you.`,
      `**To put a signature on a single PDF of no consequence, a PDF reader is enough.** Take it, you do not need us. And one thing straight away: this page is about technology, not law. Which kind of signature is accepted for which document is a legal question. Have it answered in writing by a lawyer **before** choosing the tool, and ask the recipient (bank, administration, foreign client) what they accept. The examples are constructed for the calculation. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'Two parties, two files: 1,250 boxes or 1,520?', body: [
        `The lorry arrives. The client counts 1,250 boxes and says all is well. The supplier says the order was for 1,520: the missing boxes have been produced, they are waiting on the pallets.`,
        `Each side opens its contract. Both files have the same name, the same date, the same signature at the bottom of the page. In one, the line says “Quantity: 1,250 boxes”. In the other, 1,520. Two digits have changed places.`,
        `They look at the signatures through a magnifying glass. They are identical, down to the pixel. Of course they are: it is one image, pasted twice. **Nobody contests the signature. They contest the file.** And an image of a signature says nothing about the file it sits on.`,
      ], after: [
        `Who is right? With these two files, there is no way to know. That is the first problem of this page. The second is quieter, and it costs the whole company days.`,
      ] },
      { heading: 'Ten seconds to sign, eighteen days to wait', body: [
        `Let us follow this contract before the lorry. Five desks must see it. Here is the wait at each one, in working days: the department that is buying, 1 day. Legal, 3. Finance, 2. Quality, 2. The director, 4. That makes 1 + 3 + 2 + 2 + 4 = 12 days.`,
        `Except that when it reaches finance, somebody notices a missing annex. The file goes back to the first desk. 1 + 3 + 2 = 6 days for nothing. Then it all starts again, with the annex: 6 + 12 = 18.`,
        `**Three decisions change this path. Tick them, one by one, and watch the line of ink get shorter.**`,
      ], visual: 'fil', after: [
        `An incomplete file that cannot leave: 6 days saved. Three desks that read at the same time: the stage lasts as long as the slowest person, 3 days instead of 7, and the total also comes down to 12. A delegate named in advance who signs when the director is away: 1 day instead of 4, so 15.`,
        `The first two decisions give 12 each, and 8 together. Not 6. Why? Reading at the same time saves 4 days on the good passage, and 2 on the wasted one. If no file goes back to the start any more, those 2 days no longer exist: there is nothing left to shorten. **With all three decisions, 1 + 3 + 1 = 5 days.**`,
        `And the signatures themselves? Five times ten seconds. Less than one minute in all. A tool that only makes signing faster is working on that minute, not on the eighteen days.`,
      ] },
      { heading: 'One space too many, and it is no longer the same file', body: [
        `Back to the 1,250 boxes. There is a calculation that takes a file, any file, and returns 64 characters. It is called a fingerprint, or a hash. The same file always gives the same fingerprint. A different file, even by a hair, gives another one, with no resemblance to the first.`,
        `The one we use here is called SHA-256. It is described in a [public standard from NIST](${L.fips}), the American standards institute, which puts it simply: these fingerprints are used to detect whether a message has changed since they were calculated.`,
        `**Change one thing in the contract line, and compare the two marbled papers.** They are not decoration: each one is drawn by the bytes of the fingerprint. The fingerprints are real, only the line is invented.`,
      ], visual: 'empreinte', after: [
        `Nothing has changed: the two patterns are identical. One space added at the end, which no eye can see: 63 characters out of 64 differ, and the pattern has nothing in common any more. Two digits swapped: 61 out of 64.`,
        `You can redo the calculation with any SHA-256 tool, on this exact text, with ordinary spaces and no line break: “Quantity: 1,250 boxes. Delivery: 12 January 2027.” You will get a fingerprint that starts with 76dbc50d17e4.`,
        `**A serious signature is made on this fingerprint, not on the drawing of the page.** If client and supplier had each kept the fingerprint of the signed file, the dispute would have lasted a minute: calculate, compare, and only one of the two files matches.`,
      ] },
      { heading: 'Four things people call an “electronic signature”', body: [
        `When a company asks for an e-signature app, it may be thinking of four very different objects. Find yours before comparing offers.`,
      ], list: [
        `**A pasted image.** Somebody scans a signature and drops it on a page. It is a drawing. It can be copied in two gestures.`,
        `**A box ticked in a software.** “I approve”, and the software notes which account clicked. Perfect for a leave request or an internal note.`,
        `**A code received by SMS or e-mail.** The person types it to sign. It suggests that they held that phone, or opened that mailbox, at that moment.`,
        `**A personal key and a certificate.** The key is a secret that only that person uses. The certificate is a visiting card issued by a third party, which says: this key belongs to this person. The signature is a calculation made with the key on the fingerprint of the file.`,
      ], after: [
        `All four have their place. An internal memo does not need a certificate. A contract that runs for years deserves better than an image. **The right choice starts from the document and the risk, not from the tool you are being shown.**`,
      ] },
      { heading: 'Five questions to put to each mark', body: [
        `Let us leave the law aside and stay with what can be checked. In front of a marked document, ask five questions. Who? Which exact file? When? Has it changed since? And can an outside person check it without asking you?`,
        `**Choose a mark and watch the ink answer.**`,
      ], visual: 'marques', after: [
        `The pasted image answers none of the five. The ticked box partly answers four of them, on one condition: that your software kept the fingerprint of the file at the moment of the click. And everything rests on your server. If people believe you, the answer is good. If they do not, you have nothing else to show.`,
        `The code received gets the same count, four “partly” and one “no”. It strengthens a single word, “who”. NIST in fact lists [the code sent over the telephone network](${L.nist}) among restricted means, and rules e-mail out for this role. The detail of codes, their failures and fraud is in [login by SMS or WhatsApp](${L.otp}).`,
        `The key with a certificate answers yes to four questions. “When” remains: the time comes from the computer that signs, unless an outside service adds its own. We come back to that below.`,
        `**This table does not rank signatures by legal value.** It says what the technology lets you check, nothing more. To know what is accepted in your case, see your lawyer. For certificates, one place to ask in Algeria is the website of the [governmental authority for electronic certification](${L.agce}).`,
      ] },
      { heading: 'The signature book: a cardboard cover, blotting paper, and one question', body: [
        `In French, it is called a “parapheur”: a large cardboard book with pages of pink blotting paper. A document is slipped between two pages, and the book goes from desk to desk. Each person opens, reads, signs, closes. The blotting paper keeps the ink from marking the opposite page.`,
        `It is a very good invention. It has a single flaw: **nobody ever knows where it is.** On the director’s desk? In a car? Under another signature book?`,
        `The electronic version keeps the gesture and answers the question. Each document has a place, visible to the people concerned. They know how long it has been waiting, and with whom. Three people can read at the same time. And the signed document joins its file by itself.`,
      ], after: [
        `It does not do everything. Storing thousands of files so that they can be found again is [archiving](${L.archiver}). Watching the expiry and notice dates of a contract already signed is [contract management](${L.contrats}). Deciding whether an expense is allowed is [the purchase request](${L.achats}). The signature book deals with one moment only: between “the document is ready” and “the document is signed”.`,
      ] },
      { heading: 'A check, an opinion, a signature: three words, three buttons', body: [
        `On paper, everybody scribbles in the same place. Six months later, the quality manager is asked why they “signed the contract”. They answer that they only looked at the tolerances. They are right, and the paper does not say so.`,
      ], list: [
        `**The check:** “I have seen my part, nothing blocks”. It concerns one field: finance for the payment, quality for the tolerances.`,
        `**The opinion:** “here is what I think of it”. It can be unfavourable without stopping the file. The person who signs reads it first.`,
        `**The signature:** “I commit the company”. It belongs to very few people.`,
        `**The acknowledgement:** “I have received it”. Nothing else. Its place is in [an intranet](${L.intranet}), for an internal memo.`,
      ], after: [
        `**Write the exact word on the button.** “Confirm my check” and “Sign for the company” do not look alike, and the finger hesitates at the right moment. The final slip of proof repeats these words, one by one.`,
      ] },
      { heading: 'The approval workflow, drawn with the people who wait', body: [
        `Do not draw it in a board meeting. Take ten real files from last month and ask, for each one: where did it sleep, and why? You will have your document approval workflow in a morning. It fits in six rules.`,
      ], preOrdered: [
        `**The list of required documents, checked at departure.** A supply contract needs its annexes, its quotation, the name of the person signing on the other side. If one is missing, the “Send” button stays grey and says which. This is the decision that saves 6 days in our example.`,
        `**One after the other, or at the same time.** In a row, if one opinion depends on the previous one. At the same time, in every other case. Ask the question for each pair of desks.`,
        `**A time limit for each type of document.** An urgent order and a yearly contract do not run on the same clock. The limit is shown to the person who holds the file, not only to their manager.`,
        `**A reminder, then another way.** A short reminder, one a day, grouped. Past the limit, the file goes to the person planned for that. Choosing the channel is explained in [push, SMS, WhatsApp](${L.notif}).`,
        `**A refusal that says why.** “No” is useless. “No, the payment term in article 7 does not match the quotation” gets the file moving within the hour. The reason is mandatory, and the first desk reads it at once.`,
        `**A clean way out.** A file can be cancelled, with a reason. It stays visible, crossed out. Nothing disappears.`,
      ], after: [
        `**The fewer desks, the better.** If somebody has never refused or asked anything, their stage may be just a habit. Send them a copy, and take them off the path.`,
      ] },
      { heading: 'When the person who signs is travelling', body: [
        `Four days of waiting at the director’s desk is not laziness: it is a trip, a trade fair, the flu. The temptation is a password scribbled down and left with the assistant. On that day, your software states that the director signed while they were on a plane.`,
        `The right answer is called a delegation, and it is prepared **before** the absence:`,
      ], list: [
        `**A name.** One precise person, not “the secretary’s office”.`,
        `**A start date and an end date.** A delegation without an end is a power given for ever, by oversight.`,
        `**A scope.** Purchase orders, yes. Contracts of more than a year, no. The software applies the limit.`,
        `**A visible trace.** The document says “signed by this person, on behalf of that one”. Never the absent person’s name alone.`,
        `**An easy way back.** Home early, the person takes over again in one gesture.`,
      ], after: [
        `Whether a delegation is allowed for a type of document, and in what form, is again a question for your lawyer. The software’s job is above all to make sharing a password pointless.`,
      ] },
      { heading: 'Who can commit the company: one list, kept by one person', body: [
        `Ask around who has the right to sign a contract for your company. If you receive three different answers, the software cannot guess the right one.`,
      ], list: [
        `**The list has a name in front of each right,** a type of document, a limit, a start date.`,
        `**One person keeps it,** and a second one confirms each change. A manager who gives themselves a right, alone, one evening, must leave a trace. The principle is that of [roles and the audit log](${L.roles}).`,
        `**When somebody leaves, their rights close the same day,** on a written date, not “when we think of it”. The signatures already given remain.`,
        `**Their pending files change hands** the same day. Otherwise they wait for somebody who will not come back.`,
        `**Yesterday’s list stays readable.** In 2030, people will want to know who had the right to sign in March 2027, not who has it today.`,
      ] },
      { heading: 'Once it has left, the file no longer moves', body: [
        `When the workflow starts, the software freezes the file and calculates its fingerprint. Everyone reads and signs that version. Somebody wants to correct a figure? Of course. But nobody corrects a file that others have already signed: they create version 2.`,
        `The rule fits on one line. **A new version cancels the signatures already given. Nothing else cancels them.** Here are five places around a table, and two people have already signed. Choose the incident.`,
      ], visual: 'table', after: [
        `A refusal followed by a correction, a changed figure: the file is no longer the same, so the 2 signatures must be redone, and 5 are needed in all. An absence, a forwarded link, a departure next month: the file is intact, the 2 signatures stand, and 5 − 2 = 3 remain to be collected.`,
        `The software must also help people sign quickly the second time. It tells those who had signed, shows them **only what has changed**, the old text next to the new, and asks for their agreement again. Nobody rereads thirty pages for a comma. But nobody signs a comma without knowing it.`,
        `Then comes the temptation to keep the signatures “because it is a small correction”. Refuse. That is exactly how 1,250 becomes 1,520.`,
      ] },
      { heading: 'When the other company has to sign too', body: [
        `The supplier is not going to create an account, choose a password and confirm an address to sign one page. If you ask for that, they will print, sign with a pen and send a photo. Letting people sign documents online must cost them less effort than paper.`,
      ], list: [
        `**A personal link, valid for a limited time.** It opens this document, and nothing else. Past the limit it goes dark, and a new one can be requested.`,
        `**A code sent another way.** The link by e-mail, the code on the phone. Two different doors.`,
        `**No account to create.** Read, ask for a correction, sign, download their copy.`,
        `**And if the link is forwarded?** The assistant at the other company sends it to their director: that is normal, even useful. But the link alone signs nothing. Without the code sent to the person planned, it shows the document at best, or nothing at all if you prefer. If another person must sign, the name is changed properly, and the slip of proof tells the story.`,
        `**The right name, asked for beforehand.** Who signs on your side, and in what capacity? Ask at the start. It avoids the signature of a very kind salesperson who had no right to give it.`,
      ], after: [
        `If you exchange documents all year with the same clients, a link each time becomes tiring: think then of [a customer area](${L.espace}).`,
      ] },
      { heading: 'Paper does not disappear, it joins the file', body: [
        `A client in Tiaret wants paper. A driver has no smartphone. An administration asks for an original in ink. Your software must live with them, without punishing them.`,
      ], preOrdered: [
        `**The software prints the frozen version,** with a number and a short mark on each page. Everyone knows which file each sheet comes from.`,
        `**The person signs by hand.** One or several others sign on screen, on the same file.`,
        `**Somebody scans, and that somebody has a name.** They check three things: all the pages are there, in order, and the number is right. Then they state it with a button.`,
        `**The file tells the truth.** “Three signatures on screen, one on paper, scan checked by this person, on this day.” And it says in which cabinet the sheet is kept.`,
      ], after: [
        `**A crooked photo sent by chat is not a checked scan.** Accept it as a stopgap if you like, but give it another name. And keep the sheet: whether it can be thrown away is a legal question.`,
      ] },
      { heading: 'Signing on a phone, without signing too fast', body: [
        `The director is in a taxi, one hand on the handle. They open, they scroll, they sign. Easy. Too easy, if the button is under the thumb and the amount is on page twelve.`,
      ], list: [
        `**Read first.** The whole document opens before any button. It can be enlarged. Pages never displayed are pointed out, without a lecture.`,
        `**The button far from the thumb’s path.** Not where people scroll. And never right next to “Refuse”.`,
        `**A confirmation screen that repeats the essentials:** the name of the other party, the amount or quantity, the version. “You are signing for the company: 1,250 boxes, version 2.”`,
        `**Drawing a signature with a finger is a gesture, not a proof.** It reassures, it looks like paper, and it can be copied like an image. What counts is what the software records around it. Offer it if your clients care about it, never as the only way: the [WCAG 2.2](${L.wcag}) standard asks for another way when a dragging gesture is not essential, and for a review or a confirmation before a commitment.`,
        `**The network may drop.** People can read without a network, but they do not sign “into the void”: the screen says “signature sent, waiting for the server”, then “recorded”. The mechanics are in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'A contract in Arabic, a contract in French, a single act', body: [
        `The contract exists in both languages. Somebody corrects the French version on a Tuesday evening. The Arabic can wait until tomorrow. Two months later, one says thirty days and the other forty-five.`,
      ], list: [
        `**Both files leave together, or not at all.** The software calculates two fingerprints and puts them in the same act. Signing means signing both.`,
        `**Changing one language creates a new version of both.** Even if the other has not moved, somebody must confirm it.`,
        `**Which one prevails?** That is written in the contract, by your lawyer. It is not for the software to decide, and it must not let people think so.`,
        `**A side-by-side reading.** The numbers, dates and names of both versions are lined up on screen. That is where gaps hide.`,
        `**An Arabic screen truly written from right to left.** The menu, the stages, the arrows. But fingerprints and numbers are always read from left to right.`,
      ], after: [
        `For a firm that drafts all day long, the subject is wider: see [software for lawyers](${L.avocat}).`,
      ] },
      { heading: 'Two hundred delivery notes, and a dangerous button', body: [
        `End of the month. Two hundred delivery notes, eighty certificates, the payslips. Nobody will open them all. The “Sign all” button looks like a good idea. It is not.`,
      ], list: [
        `**The list first.** One line for each document: the name, the quantity, the date. The total at the bottom. It fits on a screen that people scroll.`,
        `**The exceptions on top.** The note three times bigger than the others, the new client, the missing date. The software takes them out of the batch, and they are signed one by one.`,
        `**The rest together, with the number written:** “Sign 194 documents”. Not “All”.`,
        `**One fingerprint and one line of proof for each document.** One gesture signs them, but each note keeps its own trace. Contesting one does not touch the others.`,
        `**People can stop half-way.** Twenty signed, the phone rings. On returning, they resume at the twenty-first.`,
      ] },
      { heading: 'The slip of proof: one page you hand to somebody who doubts', body: [
        `The signed document travels with a second page, readable by all. It tells the story. Who checked, who signed, in what capacity, on whose behalf, at what time, in what order, on which fingerprint. Refusals and earlier versions are there too.`,
        `**The time is the server’s, never the phone’s.** A phone can be set by hand. Write the time zone as well: a client in Marseille and a factory in Sétif do not always share the same hour.`,
        `One uncomfortable question remains. Who keeps this log? You do. And who could change it? Whoever runs the server. A company’s own log proves a great deal to that company, and much less to the person facing it.`,
      ], list: [
        `**Give each party a copy, straight away.** If the other company holds the signed file and its slip, you can no longer change them in silence.`,
        `**Chain the lines of the log.** Each line contains the fingerprint of the previous one. Taking one out breaks everything after it, and it shows.`,
        `**Have the fingerprint dated by a third party.** A time-stamping service receives the fingerprint, not the document, and answers with a signed proof. The protocol is public, [RFC 3161](${L.rfc3161}): it serves to prove that a piece of data existed before a certain moment.`,
      ], after: [
        `With these three gestures, somebody can check without calling you. That is the fifth question from earlier, and it is the most precious one.`,
      ] },
      { heading: 'In ten years, will the proof still be readable?', body: [
        `A contract can be needed for a long time. Yet an electronic proof ages, like ink in the sun. Not because the file wears out: because what surrounds it expires.`,
        `A certificate has an end date. After it, the calculation still works, but a question arises: was this signature made before or after the expiry? If nothing says so, nobody can answer any more. The time-stamp answers: “it already existed on that day”. It too has an end. So it is renewed before it expires, by dating the whole set again. The principle is described in [RFC 4998](${L.rfc4998}), which deals with proofs kept over long periods.`,
        `**Move the years forward, and watch which of the three inks fades.** The durations are chosen for the example. Yours depend on your suppliers.`,
      ], visual: 'annees', after: [
        `The signature alone holds for 3 years in this example. The time-stamped one, 10. The third, renewed in year 9, goes up to 9 + 10 = 19. **The difference between the second and the third is not a better tool. It is somebody who remembered to do it in year 9.** Give that task to the software, with an alert to a person.`,
        `What must be kept inside the file, from the day of signing? The person’s certificate and those of the bodies above it. The proof that the certificate had not been cancelled on that day. The time-stamp. The service disappears? The file stands on its own. The documentation of the [European Commission’s signature service](${L.dss}) details these levels, from the simplest to the one that is dated again regularly. It is a European technical reference, not a rule that applies in Algeria.`,
        `How many years to keep which document? Again a question for your legal or accounting adviser.`,
      ] },
      { heading: 'What the software must not keep', body: [
        `Somebody asks for a photo of the identity card “just in case”. Then a selfie. Then the phone’s position. Three years later, your server holds hundreds of identity documents, and you alone answer for them.`,
      ], list: [
        `**No photo of an identity document by default.** If a real need exists, write down which one, who looks at it, and when it is erased. A line saying “document checked by this person, on this day” may be enough: ask your adviser.`,
        `**No codes.** Once used, a code has no business in the database.`,
        `**No open document in an e-mail.** Send the link, not the file.`,
        `**No everlasting drafts.** A refused version is kept while the file is alive. After that, its fingerprint and the reason are enough.`,
      ], after: [
        `**Data you do not hold cannot leak.** Where to put the rest, and why, is explained in [Algeria or Europe: where to put the servers](${L.heberger}).`,
      ] },
      { heading: 'The keys: where never to put them', body: [
        `A signing key is more sensitive than a password. Whoever holds it signs in your place, and the calculation will say that everything is in order.`,
      ], list: [
        `**Never in the application’s code.** Never in a shared folder, never in an e-mail, never on the USB stick in the drawer. OWASP, a foundation that publishes security guides, asks for [keys to be stored in a dedicated vault](${L.keys}), and for each key to have a single use.`,
        `**In a device made for it.** A card, a token, or a module at a provider. The key never comes out: the fingerprint is sent to it, and it returns the signature.`,
        `**Do not write your own encryption.** Nobody should, us included. Buy a recognised service and call it through its technical interface, its API. Your software keeps the workflow, the service does the calculation.`,
        `**Plan for loss.** A token forgotten in a hotel: whom to call, how to cancel the certificate, what happens to the files in progress? Half a page, written beforehand.`,
      ], after: [
        `The rest of the protection, access, updates, backups, is that of [any serious application](${L.secu}).`,
      ] },
      { heading: 'When to build nothing', body: [
        `Here are the cases where software of your own would be a needless expense.`,
      ], list: [
        `**A few documents a month.** An existing, proven tool does the job. Keep your money.`,
        `**A regulated signature.** If your lawyer tells you that a document requires a precise type of signature, go through a provider recognised for it. Do not reinvent it.`,
        `**A workflow nobody can describe.** Software on top of disorder gives faster disorder. Try first with a sheet of paper and one clear rule for a few weeks.`,
        `**A single desk that blocks everything.** If files always sleep in the same place, start with a conversation. A written delegation may be enough.`,
      ], after: [
        `**On the other hand, the project makes sense when several signs meet:** many documents of the same type, three desks or more, sites in several cities, and data already in your software that somebody copies by hand into each contract.`,
      ] },
      { heading: 'Build, buy, or link the two', body: [
        `The question is asked as a choice. Yet there are two objects, and they are not alike.`,
      ], list: [
        `**The workflow is yours.** Your desks, your limits, your delegations, your types of document, your management software. No supplier knows them. This is the part worth building, or tuning finely.`,
        `**The signature is a specialised trade.** Certificates, vaults for keys, time-stamps, formats, checks. This is the part worth buying.`,
        `**The seam between the two** needs care. Your software prepares the file, freezes it, sends its fingerprint to the service, receives the signature, checks it, and files it all. If you change service one day, the workflow does not move.`,
      ], after: [
        `To link this signature book to the ERP or accounting software you already use, see [connecting existing software by API](${L.integrer}). **The best moment: the order is born in the ERP, leaves for signature, comes back signed, and changes status by itself.** Nobody downloads or renames a file.`,
      ] },
      { heading: 'Your own tool, or a product for a hundred companies', body: [
        `You want to sell an electronic signature platform, or invest in e-signature app development? The idea is good if you choose a trade. But it is a different project from your own company’s signature book.`,
      ], list: [
        `**Each company is isolated.** One contract displayed to the wrong client, and the product is finished. See [a SaaS where each client stays separate](${L.multi}).`,
        `**The workflow becomes a setting.** Your clients draw it themselves. It takes a simple screen, and a trial page where they see the path before using it.`,
        `**You become the third party.** People will ask what you can read and change. Prepare a short, true answer that somebody else can verify.`,
        `**The client must be able to leave.** All their signed files and slips of proof, in a format that opens without you. A proof that dies with the subscription is not a proof.`,
        `**A first trade.** Construction and its acceptance reports, transport and its delivery notes, training and its certificates. One precise trade is better than “for everybody”.`,
      ] },
      { heading: 'AI proofreads, it does not sign', body: [
        `In this software there are three tedious tasks where AI helps, and three where it has no place.`,
      ], list: [
        `**Finding the missing document.** The contract mentions an “annex 3”, the file has only two. It flags this before departure. Remember the 6 days.`,
        `**Comparing two versions.** The list of differences, with both texts. An ordinary comparison, without AI, finds the changed characters. AI adds: “the payment term goes from 30 to 60 days”.`,
        `**Summarising thirty pages,** with the page number next to each sentence, so that people can check.`,
      ], after: [
        `**It does not sign. It does not approve. And it does not say whether a clause is safe.** That last one is the most tempting, and the answer will be fluent, confident, and perhaps wrong. That is a lawyer’s work. Your contracts are confidential: AI can run on your own servers. See [adding AI to an application](${L.iaapp}) and [our work on AI](${L.ai}).`,
      ] },
      { heading: 'Five numbers that tell you whether it works', body: [
        `Write them down once before starting, on paper. Without that starting point, you will never know what the software changed.`,
      ], preOrdered: [
        `**Days waiting at each desk.** Desk by desk, not on average. In our example, 4 days out of 12 are at the director’s.`,
        `**Files sent back to the start,** and the reason. If “missing annex” keeps coming back, the departure list is incomplete.`,
        `**Versions cancelled after a signature.** They say that documents leave too early.`,
        `**Files signed by a delegate.** Zero: nobody dares to use it. Too many: the limit is in the wrong place.`,
        `**Documents signed outside the software.** The number people forget. If it rises, the tool is in somebody’s way. Go and ask them why.`,
      ] },
      { heading: 'Moving from one proof to the next', body: [
        `Do not start with all your documents. Choose a single type, the one that makes you run the most. At each step, look at a proof, not a presentation.`,
      ], preOrdered: [
        `**One type of document, one workflow, paper and screen side by side.** Proof: real files go through both paths, until both give the same result.`,
        `**A checked departure.** Proof: somebody deliberately sends a file without its annex, and it does not leave.`,
        `**The frozen file.** Proof: somebody adds a space in a copy, and the software says it is not the same file.`,
        `**The incident.** Proof: after two signatures, a figure is changed. Both people are told and must sign again.`,
        `**The absence.** Proof: the director is away for a week, and nothing stops and nothing is made up.`,
        `**The outside person.** Proof: a real supplier signs without help and without an account. Their link is forwarded, and nothing gets signed.`,
        `**The check without you.** Proof: you give the signed file and its slip to somebody at another company, who checks them with another tool.`,
        `**Only then, the second type of document.**`,
      ], after: [
        `If step 1 shows that the real workflow is not the one people believed, so much the better. You learned it with a single type of document.`,
      ] },
      { heading: 'What is inside, without jargon', body: [
        `Here are the parts you should find in an offer.`,
      ], list: [
        `**A preparation area:** the template, the documents, the checklist, the suggested workflow.`,
        `**An in-tray for each person:** what I have to read, since when, by when. This is the screen that will decide whether people like your tool.`,
        `**A web page for outside people,** which opens from a link.`,
        `**A mobile app,** if your managers are on the road. See [our work on mobile](${L.mobile}).`,
        `**A vault for files,** where things are added and never overwritten.`,
        `**A log** where things are added and never erased.`,
        `**A link to a signature and time-stamping service,** replaceable.`,
        `**A link to your software:** ERP, human resources, archives.`,
      ] },
      { heading: 'For the person who will build it: twelve points not to negotiate', body: [
        `To copy into the request, and to tick during the trials.`,
      ], list: [
        `**The fingerprint is calculated on the stored bytes.** Never on a PDF generated again later: the same page, produced a second time, does not necessarily have the same bytes.`,
        `**Storage that does not overwrite.** One version, one object, one identifier. Deletion is a rare, traced action, with a delay.`,
        `**An append-only log,** chained by fingerprints, whose latest value is regularly deposited elsewhere.`,
        `**A single state machine for each document.** Draft, in progress, refused, signed, cancelled. The allowed transitions are written in one place, on the server.`,
        `**A signing action that can be repeated.** One unique key for each submission: pressing twice signs once, and returns the same answer.`,
        `**The signature and the change of state in the same transaction.** And a trial with two people acting in the same second.`,
        `**Beware of signed PDFs.** A PDF can receive additions after signing: the format allows it. Researchers have shown how to [change what a signed PDF displays](${L.pdfinsec}) without some readers reporting it. So check the additions, and show what each signature covered.`,
        `**A known format.** For a PDF, look at PAdES, and choose the level from the time it must be kept. Do not create your own format.`,
        `**Time-stamping by a third party,** following RFC 3161, requested at the moment of signing and not the following night.`,
        `**Verification on the server.** Never a “valid” decided by the phone. And a screen that separates “valid”, “invalid” and “cannot be checked”.`,
        `**Nasty trials:** expired certificate, cancelled certificate, truncated file, added page, silent time-stamping service, wrong clock.`,
        `**A complete export,** checked by a tool other than yours, at each new version of the software.`,
      ] },
      { heading: 'One page to fill in, the same for every company', body: [
        `Copy, complete, send. The answers become comparable.`,
      ], preOrdered: [
        `**The first type of document,** and how many a month.`,
        `**The desks it goes through,** and the days of waiting at each, measured on ten files.`,
        `**The required documents** at departure.`,
        `**Who checks, who gives an opinion, who signs.** In those words.`,
        `**Who replaces whom,** for which documents, with what limit.`,
        `**The outside people:** how many, in which countries, with what phone.`,
        `**Your lawyer’s written answer** on the type of signature, and that of your recipients.`,
        `**The languages,** and the version that prevails.`,
        `**How many years** it must remain possible to check.`,
        `**The software to link.**`,
        `**What you refuse to keep.**`,
        `**The first proof requested:** a single type of document, paper and screen side by side, until the same result.`,
      ], after: [
        `To read the answers afterwards, see [the specification and three quotations](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build electronic signature software in Algeria', body: [
        `This page ranks nobody. And we say it clearly: **we have not checked which of these companies have already built a signing tool or an approval workflow.** Here are lists, with their sources, to know whom to call according to your need.`,
      ], list: [
        `**You mainly want a filing system, with a workflow inside:** [document management and archiving software](${L.ged}).`,
        `**Your workflow is particular and must connect to your tools:** [custom software development](${L.surMesure}).`,
        `**You want to sell the product:** [SaaS development](${L.saasList}).`,
        `**You want an independent check:** [cybersecurity companies](${L.cyber}). Take a different company from the one that builds.`,
        `**You need to send codes:** [SMS services](${L.sms}).`,
      ], after: [
        `Then ask each one these seven questions, and ask us too.`,
      ], ordered: [
        `**“Here are two PDFs. Only one was signed. Which one?”** Change a space, and watch.`,
        `**“Two people have signed, I change a figure. What becomes of their signatures?”**`,
        `**“With full rights on your server, can you change the time of a signature? How would I see it?”**`,
        `**“Where does the key live, and who can use it?”**`,
        `**“I forward my link to a colleague. What do they see?”**`,
        `**“If your company closes, how do we check our contracts?”**`,
        `**“Which part do you build, and which part do you buy from a recognised service?”** An answer that begins with “we wrote our own encryption” deserves a silence, then another company.`,
      ] },
      { heading: 'Symloop: start by showing us a file that dragged on', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is how we work.`,
      ], list: [
        `**A written scope before starting:** the type of document, the desks, the words on the buttons, the rule for versions.`,
        `**A demo every two weeks.** Bring a file without its annex and a figure to change.`,
        `**The code and the accounts in your name.** For any other rule, on data or on an audit for example, have it written in the scope.`,
        `**Private AI if your contracts need it,** on your servers or in Europe.`,
        `**A rating of 5.0 on Clutch,** to read for yourself.`,
      ], after: [
        `See our [software development](${L.soft}), then [write to us](${L.contact}) with three things: a type of document, the list of desks it goes through, and the days spent at each the last time. And if an existing tool does the job, start with that.`,
      ] },
      { heading: 'Questions we are asked about signing and approvals', faq: [
        { q: 'Is there free software to sign a PDF?', a: `Yes. To put a signature on a single PDF of no consequence, a PDF reader is enough. Company software serves another purpose: moving files between several desks, freezing the signed version, handling absences and keeping a proof that others can check.` },
        { q: 'Is an electronic signature valid in Algeria?', a: `That is a legal question, and this page does not answer it. Have a lawyer state in writing which type of signature is accepted for each of your documents. Also ask the recipient what they accept. Do it before choosing the tool, not after.` },
        { q: 'Is a scanned signature pasted on a document an electronic signature?', a: `People sometimes call it that. Technically, it is an image. It says neither who placed it, nor when, nor on which file, and it can be copied without effort. On our five checking questions, it gets five “no”. For its legal value, see your adviser.` },
        { q: 'What is the difference between an approval workflow and an electronic signature?', a: `The workflow is the path: who reads, in what order, within what limit, and who replaces whom. The signature is the final gesture on one precise file. A workflow can end with a simple approval. A signature can exist without a workflow. Companies that wait mainly have a path problem.` },
        { q: 'What happens if the director is away?', a: `A person named in advance signs in their place, for certain documents, between two dates. The slip of proof writes it down: “on behalf of”. In our example, the wait at the director’s desk goes from 4 days to 1. What must be avoided at all costs is the borrowed password.` },
        { q: 'Can a document be changed after a signature?', a: `A new version can be created. The signatures given on the old one do not carry over: each person is told, sees what has changed and signs again. If the file is changed outside the software, its fingerprint no longer matches, and it shows.` },
        { q: 'Can a foreign client or a supplier sign without an account?', a: `Yes, with a personal link that expires and a code sent another way. If the link is forwarded, it is not enough to sign. For a foreign partner, first ask which type of signature their company and their bank accept: the answer may change the choice of service.` },
        { q: 'Can people sign on a phone?', a: `Yes, if the screen makes them see the document before the button, and repeats the other party’s name, the amount and the version before confirming. Drawing with a finger is not a proof in itself. What counts is the identification, the fingerprint of the file and the server’s time.` },
        { q: 'How long can an electronic signature be checked?', a: `It depends on what was kept. In our example, with a certificate of 3 years and a time-stamp of 10 years, the signature alone holds for 3 years, the time-stamped one 10, and the one dated again in year 9 goes up to 19. Ask your supplier for their real durations, and who takes care of the renewal.` },
        { q: 'Can the software handle Arabic and French?', a: `Yes. The Arabic screen is fully mirrored, and the two versions of a contract leave together, with their two fingerprints in the same act. The version that prevails is written in the contract by your lawyer, not decided by the software.` },
        { q: 'Can signing be linked to our ERP or document management system?', a: `Yes, if these tools have an API or at least an export. The document is born in the ERP, enters the workflow, comes back signed, changes status and is filed with its slip of proof. Ask to see this whole loop from the first demo, with a real document.` },
        { q: 'What should we prepare before contacting a company?', a: `Ten recent files of the same type, with the dates they passed through each desk. The list of required documents. The names of the people who sign and of those who replace them. Your adviser’s written answer on the type of signature. And the story of the last contested document.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Nobody contests the signature. They contest the file.' },
      { after: 10, text: 'A new version cancels the signatures already given. Nothing else cancels them.' },
      { after: 17, text: 'An electronic proof ages, like ink in the sun.' },
    ],
    cta: { eyebrow: 'Your documents, your desks, your next contract', title: 'Where did your last contract sleep the longest?', body: 'Take one, write down the days spent at each desk, and send us that short list. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.contrats, kind: 'Contracts', name: 'After the signature: expiry, notice, amendments' },
      { href: L.archiver, kind: 'Archives', name: 'Filing and finding documents, paper and digital' },
      { href: L.achats, kind: 'Purchasing', name: 'The purchase request and the committed budget' },
      { href: L.roles, kind: 'Rights', name: 'Who sees what, who changes what: roles and log' },
      { href: L.espace, kind: 'Clients', name: 'An area where each client sees only their own' },
      { href: L.integrer, kind: 'Connection', name: 'Connecting existing software by API' },
    ] },
  },
  ar: {
    kind: 'التوقيع، دفتر التوقيعات، مسار الموافقة · الجزائر · 2027',
    title: 'برنامج التوقيع الإلكتروني في الجزائر (2027): إنشاء دفتر توقيعات إلكتروني لا ينتظر فيه شيء ثمانية عشر يوماً، ويعرف فيه الجميع أي ملف وُقّع',
    dek: 'التوقيع يأخذ عشر ثوانٍ. أما الوثيقة فتنتظر أياماً على مكتب، ثم تعود إلى البداية بسبب ملحق منسي، ثم يتغير فيها رقم بين توقيعين. إليكم كيف يُبنى برنامج يحرّك الملف، ويجيب بعد سنوات عن السؤال الوحيد المهم: هل هذا هو الملف نفسه فعلاً؟',
    publishedAt: 'ديسمبر 2026', readTime: '28 دقيقة قراءة', author: 'Symloop', about: ['برنامج التوقيع الإلكتروني', 'تطبيق التوقيع الإلكتروني', 'منصة التوقيع الإلكتروني', 'دفتر التوقيعات الإلكتروني', 'مسار المصادقة على الوثائق', 'منصة توقيع المستندات', 'توقيع وثيقة عبر الإنترنت', 'توقيع ملف PDF', 'التوقيع الإلكتروني في الجزائر'],
    intro: [
      `**برنامج التوقيع الإلكتروني يستحق العناء حين تنتظر وثائقكم، أو تتغير في الطريق، أو يُعترض عليها لاحقاً.** خلف كلمة واحدة تختبئ مشكلتان. الوقت: الورقة تنام على مكتب، ثم على مكتب آخر. والملف: يوم الخلاف، لا أحد يستطيع أن يقول أي نسخة وُقّعت.`,
      `أنتم تديرون شركة، وعقودكم وطلبياتكم ومذكراتكم تنتظر توقيعاً. أو أنتم من يركض خلف التوقيعات في المشتريات أو الموارد البشرية أو الجودة. أو عليكم ربط التوقيع ببرنامج الشركة. أو تريدون بيع دفتر توقيعات إلكتروني لشركات أخرى. هذه الصفحة لكم.`,
      `**لوضع توقيع على ملف PDF واحد لا تترتب عليه نتائج، يكفي قارئ PDF.** استعملوه، لستم بحاجة إلينا. وتوضيح من البداية: هذه الصفحة تتحدث عن التقنية لا عن القانون. أي نوع من التوقيع يُقبل لأي وثيقة؟ هذا سؤال قانوني. اطلبوا جواباً مكتوباً عنه من محامٍ أو محامية **قبل** اختيار الأداة، واسألوا الجهة المستلِمة (بنك، إدارة، زبون أجنبي) عمّا تقبله. الأمثلة مركّبة من أجل الحساب. والصفحات الرسمية المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'طرفان وملفان: 1250 كرتوناً أم 1520؟', body: [
        `تصل الشاحنة. يعدّ الزبون 1250 كرتوناً ويقول إن كل شيء على ما يرام. أما المورّد فيقول إن الطلبية كانت 1520: الكراتين الناقصة أُنتجت، وهي تنتظر على المنصّات.`,
        `يفتح كل طرف عقده. الملفان يحملان الاسم نفسه، والتاريخ نفسه، والتوقيع نفسه في أسفل الصفحة. في أحدهما يقول السطر «الكمية: 1250 كرتوناً». وفي الآخر 1520. رقمان تبادلا مكانيهما.`,
        `ننظر إلى التوقيعين بعدسة مكبّرة. إنهما متطابقان تماماً. أمر طبيعي: هي صورة واحدة أُلصقت مرتين. **لا أحد يعترض على التوقيع. الاعتراض على الملف.** وصورة التوقيع لا تقول شيئاً عن الملف الذي وُضعت عليه.`,
      ], after: [
        `من على حق؟ بهذين الملفين لا يمكن أن نعرف. هذه هي المشكلة الأولى في هذه الصفحة. أما الثانية فأقل ضجيجاً، وتكلّف الشركة كلها أياماً.`,
      ] },
      { heading: 'عشر ثوانٍ للتوقيع، وثمانية عشر يوماً للانتظار', body: [
        `لنتابع هذا العقد قبل الشاحنة. خمسة مكاتب يجب أن تراه. هذا هو الانتظار في كل منها، بأيام العمل: المصلحة التي تشتري، 1. القانونية، 3. المالية، 2. الجودة، 2. الإدارة، 4. المجموع 1 + 3 + 2 + 2 + 4 = 12 يوماً.`,
        `لكن حين يصل إلى المالية، يلاحظ أحدهم أن ملحقاً ناقص. يعود الملف إلى المكتب الأول. 1 + 3 + 2 = 6 أيام بلا فائدة. ثم يبدأ كل شيء من جديد، ومعه الملحق: 6 + 12 = 18.`,
        `**ثلاثة قرارات تغيّر هذا الطريق. أشّروا عليها واحداً واحداً، وانظروا إلى خط الحبر وهو يقصر.**`,
      ], visual: 'fil', after: [
        `ملف ناقص لا يستطيع أن ينطلق: نربح 6 أيام. ثلاثة مكاتب تقرأ في الوقت نفسه: تدوم المرحلة بقدر أبطأ شخص، أي 3 أيام بدل 7، فننزل أيضاً إلى 12. شخص معيَّن مسبقاً يوقّع حين تغيب الإدارة: يوم واحد بدل 4، أي 15.`,
        `القرار الأول وحده يعطي 12، والثاني وحده يعطي 12، ومعاً 8. لا 6. لماذا؟ القراءة في الوقت نفسه تربح 4 أيام في المرور الصحيح، ويومين في المرور الضائع. فإذا لم يعد أي ملف إلى البداية، لم يبقَ لهذين اليومين وجود، ولم يبقَ ما نقصّره. **ومع القرارات الثلاثة: 1 + 3 + 1 = 5 أيام.**`,
        `والتوقيعات نفسها؟ خمس مرات عشر ثوانٍ. أقل من دقيقة في المجموع. فالأداة التي تجعل التوقيع أسرع فقط تعالج هذه الدقيقة، لا الأيام الثمانية عشر.`,
      ] },
      { heading: 'مسافة زائدة واحدة، ولم يعد الملف نفسه', body: [
        `لنعد إلى الـ1250 كرتوناً. هناك حساب يأخذ ملفاً، أي ملف، ويعيد 64 رمزاً. يسمّى بصمة. الملف نفسه يعطي دائماً البصمة نفسها. والملف المختلف، ولو بشعرة، يعطي بصمة أخرى لا علاقة لها بالأولى.`,
        `الحساب الذي نستعمله هنا اسمه SHA-256. وهو موصوف في [معيار عمومي من NIST](${L.fips})، المعهد الأمريكي للمعايير، الذي يقولها ببساطة: هذه البصمات تُستعمل لكشف ما إذا تغيرت رسالة منذ حُسبت بصمتها.`,
        `**غيّروا شيئاً واحداً في سطر العقد، وقارنوا بين الورقتين المرمَّرتين.** ليستا للزينة: كل واحدة ترسمها بايتات البصمة. البصمات حقيقية، والسطر وحده مخترَع.`,
      ], visual: 'empreinte', after: [
        `لم يتغير شيء: الرسمان متطابقان. مسافة واحدة مضافة في الآخر، لا تراها العين: 59 رمزاً مختلفاً من 64، ولم يعد بين الرسمين أي شبه. رقمان تبادلا مكانيهما: 57 من 64.`,
        `يمكنكم إعادة الحساب بأي أداة SHA-256، على هذا النص بالضبط، بمسافات عادية ومن دون سطر جديد: «الكمية: 1250 كرتوناً. التسليم: 12 جانفي 2027.» ستحصلون على بصمة تبدأ بـ 6c8806a5a8b9.`,
        `**التوقيع الجدّي يقع على هذه البصمة، لا على رسم الصفحة.** لو احتفظ كل من الزبون والمورّد ببصمة الملف الموقَّع، لدام الخلاف دقيقة: نحسب، ونقارن، فلا يطابق إلا واحد من الملفين.`,
      ] },
      { heading: 'أربعة أشياء نسمّيها كلها «توقيعاً إلكترونياً»', body: [
        `حين تطلب شركة تطبيق التوقيع الإلكتروني، قد تفكر في أربعة أشياء مختلفة جداً. ابحثوا عن شيئكم قبل مقارنة العروض.`,
      ], list: [
        `**صورة ملصقة.** نمسح توقيعاً ضوئياً ونضعه على صفحة. هذا رسم. ويُنسخ في حركتين.`,
        `**خانة مؤشَّرة في برنامج.** «أوافق»، ويسجّل البرنامج أي حساب ضغط. ممتازة لطلب عطلة أو مذكرة داخلية.`,
        `**رمز يصل برسالة قصيرة أو بالبريد الإلكتروني.** يُكتب من أجل التوقيع. وهو يشير إلى أن الشخص كان يمسك ذلك الهاتف، أو يفتح ذلك البريد، في تلك اللحظة.`,
        `**مفتاح شخصي وشهادة.** المفتاح سرّ لا يستعمله إلا صاحبه. والشهادة بطاقة تعريف يصدرها طرف ثالث، تقول: هذا المفتاح لهذا الشخص. والتوقيع حساب يُجرى بالمفتاح على بصمة الملف.`,
      ], after: [
        `للأربعة مكانها. المذكرة الداخلية لا تحتاج إلى شهادة. والعقد الذي يدوم سنوات يستحق أكثر من صورة. **الاختيار الجيد يبدأ من الوثيقة ومن الخطر، لا من الأداة التي تُعرض عليكم.**`,
      ] },
      { heading: 'خمسة أسئلة نطرحها على كل علامة', body: [
        `لنترك القانون جانباً ونبقَ مع ما يمكن التحقق منه. أمام وثيقة عليها علامة، اطرحوا خمسة أسئلة. من؟ أي ملف بالضبط؟ متى؟ هل تغيّر منذ ذلك الحين؟ وهل يستطيع شخص من الخارج أن يتحقق من دون أن يسألكم؟`,
        `**اختاروا علامة، وانظروا كيف يجيب الحبر.**`,
      ], visual: 'marques', after: [
        `الصورة الملصقة لا تجيب عن أي سؤال من الخمسة. والخانة المؤشَّرة تجيب جزئياً عن أربعة، بشرط واحد: أن يكون برنامجكم قد احتفظ ببصمة الملف لحظة الضغط. وكل شيء يقوم على خادمكم. إن صدّقوكم فالجواب جيد. وإن لم يصدّقوكم، فليس لديكم شيء آخر تُظهرونه.`,
        `والرمز المستلَم يحصل على النتيجة نفسها: أربع «جزئياً» و«لا» واحدة. فهو يقوّي كلمة واحدة: «من». ويصنّف NIST [الرمز المرسَل عبر شبكة الهاتف](${L.nist}) ضمن الوسائل المقيَّدة الاستعمال، ويستبعد البريد الإلكتروني من هذا الدور. تفاصيل الرموز وأعطالها والاحتيال فيها موجودة في [الدخول برمز عبر SMS أو واتساب](${L.otp}).`,
        `والمفتاح مع الشهادة يجيب بنعم عن أربعة أسئلة. ويبقى «متى»: الساعة تأتي من الحاسوب الذي يوقّع، إلا إذا أضافت خدمة خارجية ساعتها. سنعود إلى ذلك.`,
        `**هذا الجدول لا يرتّب التوقيعات بحسب قيمتها القانونية.** إنه يقول ما تسمح التقنية بالتحقق منه، لا أكثر. لمعرفة ما هو مقبول في حالتكم، اسألوا محامياً أو محامية. وبخصوص الشهادات، من الأماكن التي يمكن طرح السؤال فيها في الجزائر موقع [السلطة الحكومية للتصديق الإلكتروني](${L.agce}).`,
      ] },
      { heading: 'دفتر التوقيعات: غلاف كرتوني، وورق نشّاف، وسؤال واحد', body: [
        `إن كانت الكلمة جديدة عليكم، فهذا هو الشيء. دفتر التوقيعات، أو «البارافور» كما يسمّى بالفرنسية، دفتر كبير بغلاف كرتوني وصفحات من ورق نشّاف وردي. تُوضع الوثيقة بين صفحتين، وينتقل الدفتر من مكتب إلى مكتب. كل واحد يفتح ويقرأ ويوقّع ويغلق. والورق النشّاف يمنع الحبر من تلطيخ الصفحة المقابلة.`,
        `إنه اختراع جيد جداً. فيه عيب واحد: **لا نعرف أبداً أين هو.** على مكتب الإدارة؟ في سيارة؟ تحت دفتر آخر؟`,
        `دفتر التوقيعات الإلكتروني يحتفظ بالحركة ويجيب عن السؤال. لكل وثيقة مكان يراه المعنيون بها. نعرف منذ متى تنتظر، وعند من. ويستطيع ثلاثة أشخاص القراءة في الوقت نفسه. والوثيقة الموقَّعة تلتحق بملفها وحدها.`,
      ], after: [
        `وهو لا يفعل كل شيء. ترتيب آلاف الملفات للعثور عليها لاحقاً هو [الأرشفة](${L.archiver}). ومراقبة نهاية عقد موقَّع وأجل الإشعار فيه هي [تسيير العقود](${L.contrats}). وتقرير ما إذا كانت نفقة مسموحة هو [طلب الشراء](${L.achats}). أما دفتر التوقيعات فيهتم بلحظة واحدة: بين «الوثيقة جاهزة» و«الوثيقة موقَّعة».`,
      ] },
      { heading: 'تأشيرة، ورأي، وتوقيع: ثلاث كلمات وثلاثة أزرار', body: [
        `على الورق، يخطّ الجميع في المكان نفسه. وبعد ستة أشهر، يُسأل مسؤول الجودة لماذا «وقّع العقد». فيجيب أنه نظر فقط إلى هوامش التفاوت. إنه على حق، والورق لا يقول ذلك.`,
      ], list: [
        `**التأشيرة:** «رأيت الجزء الذي يخصني، ولا شيء يمنع». وهي تخص مهنة: المالية للدفع، والجودة للتفاوت.`,
        `**الرأي:** «هذا ما أظنه». يمكن أن يكون سلبياً من دون أن يوقف الملف. ومن يوقّع يقرؤه قبل ذلك.`,
        `**التوقيع:** «ألتزم باسم الشركة». وهو لعدد قليل جداً من الناس.`,
        `**إشعار القراءة:** «وصلتني». لا شيء غير ذلك. ومكانه في [شبكة داخلية للشركة](${L.intranet})، من أجل مذكرة عمل.`,
      ], after: [
        `**اكتبوا الكلمة الدقيقة على الزر.** «أعطي تأشيرتي» و«أوقّع باسم الشركة» لا تتشابهان، والإصبع يتردد في اللحظة المناسبة. وكشف الإثبات النهائي يعيد هذه الكلمات واحدة واحدة.`,
      ] },
      { heading: 'مسار الموافقة، مرسوماً مع الذين ينتظرون', body: [
        `لا ترسموه في اجتماع الإدارة. خذوا عشرة ملفات حقيقية من الشهر الماضي، واسألوا عن كل واحد: أين نام، ولماذا؟ سيكون لديكم مسار المصادقة على الوثائق في صباح واحد. وهو يُختصر في ست قواعد.`,
      ], preOrdered: [
        `**قائمة الوثائق المطلوبة، تُراقَب عند الانطلاق.** عقد التوريد يحتاج إلى ملاحقه، وعرض سعره، واسم من يوقّع في الجهة المقابلة. إن نقص شيء، بقي زر «إرسال» رمادياً وقال ما الناقص. هذا هو القرار الذي يربح 6 أيام في مثالنا.`,
        `**واحداً بعد الآخر، أو في الوقت نفسه.** بالتتابع، إذا كان رأي يتوقف على الذي قبله. وفي الوقت نفسه، في كل الحالات الأخرى. اطرحوا السؤال على كل مكتبين معاً.`,
        `**أجل لكل نوع من الوثائق.** الطلبية المستعجلة والعقد السنوي ليست لهما الساعة نفسها. ويظهر الأجل لمن عنده الملف، لا لمسؤوله فقط.`,
        `**تذكير، ثم طريق آخر.** تذكير قصير، واحد في اليوم، مجمَّع. وبعد الأجل، يذهب الملف إلى الشخص المعيَّن لذلك. واختيار القناة مشروح في [الإشعارات وSMS وواتساب](${L.notif}).`,
        `**رفض يقول السبب.** «لا» بلا فائدة. أما «لا، أجل الدفع في المادة 7 لا يطابق عرض السعر» فتحرّك الملف خلال الساعة. السبب إلزامي، والمكتب الأول يقرؤه فوراً.`,
        `**خروج نظيف.** يمكن إلغاء ملف، مع ذكر السبب. ويبقى ظاهراً ومشطوباً. لا شيء يختفي.`,
      ], after: [
        `**كلما قلّت المكاتب كان أفضل.** إذا كان شخص لم يرفض شيئاً قط ولم يطلب شيئاً، فقد تكون مرحلته مجرد عادة. أرسلوا إليه نسخة، وأخرجوه من الطريق.`,
      ] },
      { heading: 'حين يكون من يوقّع في سفر', body: [
        `أربعة أيام انتظار عند الإدارة ليست كسلاً: إنها سفر، أو معرض، أو زكام. والإغراء هو كلمة مرور مكتوبة على ورقة تُترك عند المساعد. في ذلك اليوم، يؤكد برنامجكم أن المديرة وقّعت، بينما كانت في الطائرة.`,
        `الجواب الصحيح اسمه التفويض، ويُحضَّر **قبل** الغياب:`,
      ], list: [
        `**اسم.** شخص محدد، لا «الأمانة».`,
        `**تاريخ بداية وتاريخ نهاية.** التفويض بلا نهاية سلطة أُعطيت إلى الأبد، بسبب النسيان.`,
        `**حدود.** سندات الطلب، نعم. والعقود التي تتجاوز سنة، لا. والبرنامج يطبّق الحد.`,
        `**أثر ظاهر.** تقول الوثيقة «وقّعها فلان بتفويض من فلانة». ولا يظهر أبداً اسم الغائبة وحده.`,
        `**عودة سهلة.** إن رجع الشخص قبل الموعد، استعاد مكانه بحركة واحدة.`,
      ], after: [
        `هل التفويض مسموح لهذا النوع من الوثائق، وبأي شكل؟ هذا أيضاً سؤال لمحاميكم. أما البرنامج فعليه قبل كل شيء أن يجعل تقاسم كلمة المرور بلا داعٍ.`,
      ] },
      { heading: 'من يحق له أن يُلزم الشركة: قائمة واحدة يمسكها شخص واحد', body: [
        `اسألوا من حولكم من يحق له توقيع عقد باسم شركتكم. إن تلقيتم ثلاثة أجوبة مختلفة، فلن يستطيع البرنامج أن يخمّن الصحيح.`,
      ], list: [
        `**في القائمة اسم أمام كل حق،** ونوع وثيقة، وحد، وتاريخ بداية.`,
        `**يمسكها شخص واحد،** ويؤكد شخص ثانٍ كل تغيير. والمسيّر الذي يعطي نفسه حقاً، وحده، ذات مساء، يجب أن يترك أثراً. المبدأ هو مبدأ [الأدوار وسجل العمليات](${L.roles}).`,
        `**رحيل شخص يغلق حقوقه في اليوم نفسه،** بتاريخ مكتوب، لا «حين نتذكر». أما التوقيعات التي أعطاها فتبقى.`,
        `**ملفاته المنتظرة تنتقل إلى غيره** في اليوم نفسه. وإلا بقيت تنتظر من لن يعود.`,
        `**قائمة الأمس تبقى مقروءة.** في 2030 سيُسأل من كان يحق له التوقيع في مارس 2027، لا من يحق له اليوم.`,
      ] },
      { heading: 'بعد الانطلاق، لا يتحرك الملف', body: [
        `عند انطلاق المسار، يجمّد البرنامج الملف ويحسب بصمته. الجميع يقرؤون ويوقّعون تلك النسخة. هل يريد أحد تصحيح رقم؟ طبعاً. لكننا لا نصحح ملفاً وقّعه آخرون: ننشئ النسخة 2.`,
        `القاعدة في سطر واحد. **النسخة الجديدة تلغي التوقيعات المعطاة. ولا شيء غيرها يلغيها.** هذه خمسة أماكن حول طاولة، وقد وقّع شخصان. اختاروا الحادث.`,
      ], visual: 'table', after: [
        `رفض يتبعه تصحيح، أو رقم تغيّر: لم يعد الملف نفسه، فالتوقيعات المعطاة، وعددها 2، تُعاد، ونحتاج إلى 5 في المجموع. غياب، أو رابط أُعيد إرساله، أو مغادرة الشهر القادم: الملف سليم، والتوقيعات المعطاة قائمة، ويبقى 5 − 2 = 3 للجمع.`,
        `وعلى البرنامج أيضاً أن يساعد على التوقيع بسرعة في المرة الثانية. ينبّه من سبق أن وقّعوا، ويريهم **ما تغيّر فقط**، النص القديم بجانب الجديد، ويطلب موافقتهم من جديد. لا أحد يعيد قراءة ثلاثين صفحة من أجل فاصلة. لكن لا أحد يوقّع على فاصلة من دون أن يعلم.`,
        `ثم يأتي إغراء الاحتفاظ بالتوقيعات «لأنه تصحيح صغير». ارفضوا. هكذا بالضبط تصبح 1250 رقماً آخر: 1520.`,
      ] },
      { heading: 'حين يجب أن توقّع الشركة الأخرى أيضاً', body: [
        `لن يفتح المورّد حساباً، ويختار كلمة مرور، ويؤكد عنوانه، من أجل توقيع صفحة. إن طلبتم منه ذلك، فسيطبع ويوقّع بالقلم ويرسل صورة. توقيع مستند عبر الإنترنت يجب أن يكلّفه جهداً أقل من الورق.`,
      ], list: [
        `**رابط شخصي محدود المدة.** يفتح هذه الوثيقة ولا شيء غيرها. وبعد الأجل ينطفئ، ويُطلب غيره.`,
        `**رمز يُرسل من طريق آخر.** الرابط بالبريد الإلكتروني، والرمز على الهاتف. بابان مختلفان.`,
        `**لا حساب يُفتح.** قراءة، وطلب تصحيح، وتوقيع، وتنزيل النسخة الخاصة.`,
        `**وإذا أُعيد إرسال الرابط؟** ترسله المساعدة في الشركة الأخرى إلى إدارتها: هذا طبيعي، بل مفيد. لكن الرابط وحده لا يوقّع شيئاً. من دون الرمز المرسَل إلى الشخص المقصود، يُظهر الوثيقة في أحسن الأحوال، أو لا يُظهر شيئاً إن أردتم. وإذا كان على شخص آخر أن يوقّع، غيّرنا الاسم بطريقة نظيفة، وروى الكشف ما حدث.`,
        `**الاسم الصحيح، يُطلب مسبقاً.** من يوقّع عندكم، وبأي صفة؟ اطرحوا السؤال في البداية. فهو يجنّبكم توقيع بائع لطيف جداً لم يكن له هذا الحق.`,
      ], after: [
        `إذا كنتم تتبادلون الوثائق طوال السنة مع الزبائن أنفسهم، فإن رابطاً في كل مرة يصبح متعباً: فكّروا حينها في [فضاء للزبائن](${L.espace}).`,
      ] },
      { heading: 'الورق لا يختفي، بل يدخل إلى الملف', body: [
        `زبون في تيارت يريد الورق. وسائق ليس له هاتف ذكي. وإدارة تطلب أصلاً بالحبر. على برنامجكم أن يعيش معهم من دون أن يعاقبهم.`,
      ], preOrdered: [
        `**يطبع البرنامج النسخة المجمَّدة،** مع رقم وعلامة قصيرة على كل صفحة. فنعرف من أي ملف جاءت كل ورقة.`,
        `**يوقّع الشخص بيده.** ويوقّع شخص آخر أو أكثر على الشاشة، في الملف نفسه.`,
        `**شخص يمسح الورق ضوئياً، ولهذا الشخص اسم.** يتحقق من ثلاثة أشياء: كل الصفحات موجودة، ومرتبة، والرقم صحيح. ثم يؤكد ذلك بزر.`,
        `**الملف يقول الحقيقة.** «ثلاثة توقيعات على الشاشة، وواحد على الورق، والمسح راقبه فلان في يوم كذا». ويذكر في أي خزانة توجد الورقة.`,
      ], after: [
        `**صورة مائلة مرسَلة في تطبيق محادثة ليست مسحاً مراقَباً.** اقبلوها حلاً مؤقتاً إن شئتم، لكن أعطوها اسماً آخر. واحتفظوا بالورقة: هل يمكن رميها؟ سؤال قانوني.`,
      ] },
      { heading: 'التوقيع على الهاتف، من دون تسرّع', body: [
        `المديرة في سيارة أجرة، ويدها على المقبض. تفتح، وتمرّر الشاشة، وتوقّع. سهل. سهل أكثر من اللازم، إذا كان الزر تحت الإبهام والمبلغ في الصفحة الثانية عشرة.`,
      ], list: [
        `**القراءة أولاً.** تُفتح الوثيقة كاملة قبل أي زر. ويمكن تكبيرها. والصفحات التي لم تُعرض قط يُشار إليها، من دون مواعظ.`,
        `**الزر بعيد عن طريق الإبهام.** ليس حيث نمرّر الشاشة. ولا يكون أبداً ملتصقاً بزر «رفض».`,
        `**شاشة تأكيد تعيد الأهم:** اسم الطرف الآخر، والمبلغ أو الكمية، والنسخة. «أنتم توقّعون باسم الشركة: 1250 كرتوناً، النسخة 2.»`,
        `**رسم التوقيع بالإصبع حركة، لا إثبات.** إنه يطمئن، ويشبه الورق، ويُنسخ مثل صورة. المهم هو ما يسجّله البرنامج حوله. اعرضوه إن كان زبائنكم يحبونه، ولا تجعلوه أبداً الوسيلة الوحيدة: معيار [WCAG 2.2](${L.wcag}) يطلب طريقاً آخر حين لا تكون حركة السحب ضرورية، ومراجعة أو تأكيداً قبل الالتزام.`,
        `**قد تنقطع الشبكة.** يمكن أن نقرأ بلا شبكة، لكننا لا نوقّع «في الفراغ»: تقول الشاشة «أُرسل التوقيع، في انتظار الخادم»، ثم «سُجّل». والآلية مشروحة في [التطبيق بلا إنترنت](${L.horsligne}).`,
      ] },
      { heading: 'عقد بالعربية، وعقد بالفرنسية، وتصرّف واحد', body: [
        `العقد موجود باللغتين. صُححت النسخة الفرنسية مساء ثلاثاء. والعربية؟ غداً إن شاء الله. وبعد شهرين، تقول الأولى ثلاثين يوماً والثانية خمسة وأربعين.`,
      ], list: [
        `**ينطلق الملفان معاً، أو لا ينطلق أي منهما.** يحسب البرنامج بصمتين ويضعهما في التصرّف نفسه. فالتوقيع توقيع على الاثنين.`,
        `**تغيير لغة واحدة ينشئ نسخة جديدة من الاثنتين.** حتى لو لم تتحرك الأخرى، يجب أن يؤكد ذلك أحد.`,
        `**أيهما المعتمَد؟** هذا يكتبه محاميكم في العقد. ليس للبرنامج أن يقرره، ولا أن يوحي بذلك.`,
        `**قراءة جنباً إلى جنب.** الأرقام والتواريخ والأسماء في النسختين مصفوفة على الشاشة. فهناك تختبئ الفروق.`,
        `**شاشة عربية مكتوبة فعلاً من اليمين إلى اليسار.** القائمة والمراحل والأسهم. لكن البصمات والأرقام تُقرأ دائماً من اليسار إلى اليمين.`,
      ], after: [
        `وبالنسبة إلى مكتب يحرّر العقود طوال اليوم، فالموضوع أوسع: انظروا [برنامج المحامي](${L.avocat}).`,
      ] },
      { heading: 'مئتا وصل تسليم، وزر خطير', body: [
        `نهاية الشهر. مئتا وصل تسليم، وثمانون شهادة، وكشوف الأجور. لن يفتحها أحد كلها. وزر «توقيع الكل» يبدو فكرة جيدة. وليس كذلك.`,
      ], list: [
        `**القائمة أولاً.** سطر لكل وثيقة: الاسم والكمية والتاريخ. والمجموع في الأسفل. وتكفيها شاشة واحدة نمرّرها.`,
        `**الاستثناءات في الأعلى.** الوصل الأكبر من غيره بثلاث مرات، والزبون الجديد، والتاريخ الناقص. يُخرجها البرنامج من المجموعة، وتُوقَّع واحدة واحدة.`,
        `**والباقي معاً، مع كتابة العدد:** «توقيع 194 وثيقة». لا «الكل».`,
        `**بصمة وسطر إثبات لكل وثيقة.** نوقّع بحركة واحدة، لكن كل وصل يحتفظ بأثره الخاص. والاعتراض على واحد لا يمس الباقي.`,
        `**يمكن التوقف في المنتصف.** وُقّعت عشرون، ورنّ الهاتف. عند العودة نواصل من الحادية والعشرين.`,
      ] },
      { heading: 'كشف الإثبات: صفحة نقدّمها لمن يشك', body: [
        `الوثيقة الموقَّعة ترافقها صفحة ثانية يستطيع الجميع قراءتها. وهي تروي القصة. من أشّر، ومن وقّع، وبأي صفة، وبتفويض ممن، وفي أي ساعة، وبأي ترتيب، وعلى أي بصمة. والرفض والنسخ السابقة موجودة فيها أيضاً.`,
        `**الساعة ساعة الخادم، لا ساعة الهاتف أبداً.** الهاتف تُضبط ساعته باليد. واكتبوا المنطقة الزمنية أيضاً: زبون في مرسيليا ومصنع في سطيف ليست لهما دائماً الساعة نفسها.`,
        `ويبقى سؤال محرج. من يحتفظ بهذا السجل؟ أنتم. ومن يستطيع تغييره؟ من يدير الخادم. سجل الشركة يثبت الكثير لهذه الشركة، وأقل من ذلك بكثير لمن يقف أمامها.`,
      ], list: [
        `**أعطوا كل طرف نسخة، فوراً.** إذا كانت الشركة الأخرى تملك الملف الموقَّع وكشفه، فلن تستطيعوا تغييرهما في صمت.`,
        `**اربطوا أسطر السجل بعضها ببعض.** كل سطر يحمل بصمة السطر الذي قبله. فحذف سطر يكسر كل ما بعده، ويظهر ذلك.`,
        `**اجعلوا طرفاً ثالثاً يؤرّخ البصمة.** خدمة الختم الزمني تتلقى البصمة، لا الوثيقة، وتجيب بإثبات موقَّع. والبروتوكول عمومي، [RFC 3161](${L.rfc3161}): وهو يفيد في إثبات أن معطى ما كان موجوداً قبل لحظة معينة.`,
      ], after: [
        `بهذه الحركات الثلاث يستطيع شخص أن يتحقق من دون أن يتصل بكم. هذا هو السؤال الخامس الذي رأيناه قبل قليل، وهو أثمنها.`,
      ] },
      { heading: 'بعد عشر سنوات، هل سيبقى الإثبات مقروءاً؟', body: [
        `قد نحتاج إلى عقد لمدة طويلة. والإثبات الإلكتروني يشيخ، مثل حبر تحت الشمس. لا لأن الملف يتلف، بل لأن ما يحيط به تنتهي صلاحيته.`,
        `للشهادة تاريخ نهاية. وبعده يبقى الحساب ممكناً، لكن يظهر سؤال: هل تم هذا التوقيع قبل انتهاء الصلاحية أم بعده؟ إن لم يقل ذلك شيء، فلا جواب. والختم الزمني يجيب: «كان موجوداً في ذلك اليوم». وله هو أيضاً نهاية. فنجدّده قبل أن تنتهي صلاحيته، بتأريخ المجموع من جديد. والمبدأ موصوف في [RFC 4998](${L.rfc4998})، وهي تتناول إثباتات تُحفظ مدداً طويلة.`,
        `**حرّكوا السنوات إلى الأمام، وانظروا أي حبر من الثلاثة يبهت.** المدد مختارة للمثال. ومددكم تتوقف على مزوّديكم.`,
      ], visual: 'annees', after: [
        `التوقيع وحده يصمد 3 سنوات في هذا المثال. والموقَّع مع ختم زمني 10. والثالث، المجدَّد في السنة 9، يصل إلى 9 + 10 = 19. **الفرق بين الثاني والثالث ليس أداة أفضل. إنه شخص تذكّر أن يفعل ذلك في السنة 9.** أعطوا هذه المهمة للبرنامج، مع تنبيه يصل إلى شخص.`,
        `ماذا يجب أن يُحفظ داخل الملف منذ يوم التوقيع؟ شهادة الشخص وشهادات الجهات التي فوقها. وإثبات أن الشهادة لم تكن ملغاة في ذلك اليوم. والختم الزمني. هل اختفت الخدمة؟ الملف يكفي نفسه. ووثائق [خدمة التوقيع لدى المفوضية الأوروبية](${L.dss}) تفصّل هذه المستويات، من الأبسط إلى الذي يُؤرَّخ من جديد بانتظام. إنها مرجع تقني أوروبي، لا قاعدة تُطبَّق في الجزائر.`,
        `كم سنة نحتفظ بأي وثيقة؟ سؤال آخر لمستشاركم القانوني أو المحاسبي.`,
      ] },
      { heading: 'ما لا يجب أن يحتفظ به البرنامج', body: [
        `نطلب صورة بطاقة التعريف «احتياطاً». ثم صورة شخصية. ثم موقع الهاتف. وبعد ثلاث سنوات، يحمل خادمكم مئات وثائق الهوية، وأنتم وحدكم مسؤولون عنها.`,
      ], list: [
        `**لا صورة لوثيقة هوية بشكل تلقائي.** إن وُجدت حاجة حقيقية، فاكتبوا ما هي، ومن يطّلع عليها، ومتى تُمحى. وقد يكفي سطر يقول «راقب الوثيقة فلان في يوم كذا»: اسألوا مستشاركم.`,
        `**لا رموز.** بعد استعمال الرمز، لا مكان له في قاعدة البيانات.`,
        `**لا وثيقة مكشوفة في بريد إلكتروني.** أرسلوا الرابط، لا الوثيقة.`,
        `**لا مسودات أبدية.** تُحفظ النسخة المرفوضة ما دام الملف مفتوحاً. وبعد ذلك تكفي بصمتها والسبب.`,
      ], after: [
        `**البيانات التي ليست عندكم لا يمكن أن تتسرب.** أين نضع الباقي ولماذا؟ الشرح في [الجزائر أم أوروبا: أين نضع الخوادم](${L.heberger}).`,
      ] },
      { heading: 'المفاتيح: أين لا توضع أبداً', body: [
        `مفتاح التوقيع أكثر حساسية من كلمة المرور. من يملكه يوقّع مكانكم، وسيقول الحساب إن كل شيء سليم.`,
      ], list: [
        `**أبداً في شيفرة التطبيق.** ولا في مجلد مشترك، ولا في بريد إلكتروني، ولا على مفتاح USB في الدرج. OWASP مؤسسة تنشر أدلة في الأمن، وتطلب [حفظ المفاتيح في خزنة مخصصة](${L.keys})، وألا يكون لكل مفتاح إلا استعمال واحد.`,
        `**في جهاز صُنع لذلك.** بطاقة، أو مفتاح مادي، أو وحدة عند مزوّد. المفتاح لا يخرج منه: نرسل إليه البصمة، فيعيد التوقيع.`,
        `**لا تكتبوا تشفيركم بأنفسكم.** لا أحد يفعل ذلك، ونحن أيضاً لا نفعله. اشتروا خدمة معترفاً بها واستدعوها عبر واجهتها التقنية، أي API. برنامجكم يحتفظ بالمسار، والخدمة تُجري الحساب.`,
        `**توقّعوا الضياع.** مفتاح منسي في فندق: بمن نتصل، وكيف نلغي الشهادة، وماذا يحدث للملفات الجارية؟ نصف صفحة تُكتب مسبقاً.`,
      ], after: [
        `وبقية الحماية، من صلاحيات وتحديثات ونسخ احتياطية، هي حماية [أي تطبيق جدّي](${L.secu}).`,
      ] },
      { heading: 'متى لا نبني شيئاً', body: [
        `هذه حالات يكون فيها برنامج خاص بكم نفقة بلا فائدة.`,
      ], list: [
        `**بضع وثائق في الشهر.** أداة موجودة ومجرَّبة تقوم بالعمل. احتفظوا بأموالكم.`,
        `**توقيع تنظّمه قواعد.** إذا قال محاميكم إن وثيقة ما تتطلب نوعاً محدداً من التوقيع، فمرّوا عبر مزوّد معترف به لذلك. لا تعيدوا اختراعه.`,
        `**مسار لا يستطيع أحد وصفه.** برنامج فوق الفوضى يعطي فوضى أسرع. جرّبوا أولاً بورقة وقاعدة واضحة لبضعة أسابيع.`,
        `**مكتب واحد يعطّل كل شيء.** إذا كانت الملفات تنام دائماً في المكان نفسه، فابدؤوا بحديث. وقد يكفي تفويض مكتوب.`,
      ], after: [
        `**وفي المقابل، يصبح المشروع مبرَّراً حين تجتمع عدة علامات:** وثائق كثيرة من النوع نفسه، وثلاثة مكاتب أو أكثر، ومواقع في عدة مدن، وبيانات موجودة أصلاً في برنامجكم تُنقل باليد إلى كل عقد.`,
      ] },
      { heading: 'نبني، أو نشتري، أو نربط بين الاثنين', body: [
        `يُطرح السؤال كأنه اختيار. لكن هناك شيئين، ولا يتشابهان.`,
      ], list: [
        `**المسار لكم.** مكاتبكم، وآجالكم، وتفويضاتكم، وأنواع وثائقكم، وبرنامج التسيير عندكم. لا يعرفها أي مزوّد. هذا هو الجزء الذي يستحق أن يُبنى، أو أن يُضبط بدقة.`,
        `**التوقيع مهنة متخصصة.** شهادات، وخزائن للمفاتيح، وختم زمني، وصيغ، ومراقبة. هذا هو الجزء الذي يستحق أن يُشترى.`,
        `**والخياطة بين الاثنين** تحتاج إلى عناية. برنامجكم يحضّر الملف، ويجمّده، ويرسل بصمته إلى الخدمة، ويستقبل التوقيع، ويتحقق منه، ويرتّب الكل. وإذا غيّرتم الخدمة يوماً، لم يتحرك المسار.`,
      ], after: [
        `لربط دفتر التوقيعات هذا ببرنامج ERP أو المحاسبة الذي تستعملونه، انظروا [ربط برنامج موجود عبر API](${L.integrer}). **أجمل لحظة: تولد الطلبية في ERP، وتذهب إلى التوقيع، وتعود موقَّعة، وتتغير حالتها وحدها.** لا أحد ينزّل ملفاً أو يعيد تسميته.`,
      ] },
      { heading: 'أداة لشركتكم، أو منتج لمئة شركة', body: [
        `هل تريدون بيع منصة توقيع المستندات لشركات أخرى؟ الفكرة جيدة إذا اخترتم مهنة. لكنه مشروع آخر غير دفتر توقيعات شركتكم.`,
      ], list: [
        `**كل شركة معزولة.** عقد واحد يظهر عند الزبون الخطأ، وينتهي المنتج. انظروا [منصة SaaS يبقى فيها كل زبون منفصلاً](${L.multi}).`,
        `**المسار يصبح إعداداً.** زبائنكم يرسمونه بأنفسهم. وهذا يحتاج إلى شاشة بسيطة، وصفحة تجربة يُرى فيها الطريق قبل استعماله.`,
        `**تصبحون أنتم الطرف الثالث.** سيُسأل عمّا تستطيعون قراءته وتغييره. حضّروا جواباً قصيراً وصادقاً، يستطيع شخص آخر أن يتحقق منه.`,
        `**يجب أن يستطيع الزبون أن يرحل.** بكل ملفاته الموقَّعة وكشوفها، في صيغة تُفتح من دونكم. إثبات يموت مع الاشتراك ليس إثباتاً.`,
        `**مهنة أولى.** البناء ومحاضره، والنقل ووصولاته، والتكوين وشهاداته. مهنة محددة خير من «للجميع».`,
      ] },
      { heading: 'الذكاء الاصطناعي يراجع، ولا يوقّع', body: [
        `في هذا البرنامج ثلاث مهام مملّة يفيد فيها الذكاء الاصطناعي، وثلاث لا شأن له بها.`,
      ], list: [
        `**العثور على الوثيقة الناقصة.** يذكر العقد «الملحق 3»، وفي الملف اثنان فقط. فينبّه قبل الانطلاق. تذكّروا الأيام الستة.`,
        `**مقارنة نسختين.** قائمة الفروق، مع النصين. المقارنة العادية، بلا ذكاء اصطناعي، تجد الرموز التي تغيرت. ويضيف هو: «أجل الدفع انتقل من 30 إلى 60 يوماً».`,
        `**تلخيص ثلاثين صفحة،** مع رقم الصفحة بجانب كل جملة، حتى يمكن التحقق.`,
      ], after: [
        `**لا يوقّع. ولا يوافق. ولا يقول إن كان بند ما بلا خطر.** هذه الأخيرة هي الأكثر إغراء، وسيكون الجواب سلساً وواثقاً، وربما خاطئاً. هذا عمل محامٍ أو محامية. وعقودكم سرية: يمكن أن يعمل الذكاء الاصطناعي على خوادمكم أنتم. انظروا [إدخال الذكاء الاصطناعي في تطبيق](${L.iaapp}) و[عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'خمسة أرقام لنعرف هل ينجح الأمر', body: [
        `سجّلوها مرة قبل البداية، وأنتم على الورق. من دون نقطة الانطلاق هذه، لن تعرفوا أبداً ما الذي غيّره البرنامج.`,
      ], preOrdered: [
        `**أيام الانتظار في كل مكتب.** في كل مكتب، لا في المتوسط. في مثالنا، 4 أيام من 12 عند الإدارة.`,
        `**الملفات المعادة إلى البداية،** وسببها. إذا تكرر «ملحق ناقص»، فقائمة الانطلاق غير كاملة.`,
        `**النسخ الملغاة بعد توقيع.** تقول إن الوثائق تنطلق قبل أوانها.`,
        `**الملفات الموقَّعة بالتفويض.** صفر: لا أحد يجرؤ على استعماله. وكثيرة جداً: الحد في غير مكانه.`,
        `**الوثائق الموقَّعة خارج البرنامج.** الرقم المنسي. إذا ارتفع، فالأداة تزعج أحداً. اذهبوا واسألوه لماذا.`,
      ] },
      { heading: 'التقدم من إثبات إلى إثبات', body: [
        `لا تبدؤوا بكل وثائقكم. اختاروا نوعاً واحداً، ذلك الذي يجعلكم تركضون أكثر. وفي كل خطوة، انظروا إلى إثبات، لا إلى عرض.`,
      ], preOrdered: [
        `**نوع واحد من الوثائق، ومسار واحد، والورق والشاشة جنباً إلى جنب.** الإثبات: تمر الملفات الحقيقية من الطريقين، حتى يعطي الاثنان النتيجة نفسها.`,
        `**الانطلاق المراقَب.** الإثبات: نرسل عمداً ملفاً بلا ملحق، فلا ينطلق.`,
        `**الملف المجمَّد.** الإثبات: يضيف أحدهم مسافة في نسخة، فيقول البرنامج إنه ليس الملف نفسه.`,
        `**الحادث.** الإثبات: بعد توقيعين، نغيّر رقماً. يُنبَّه الشخصان وعليهما التوقيع من جديد.`,
        `**الغياب.** الإثبات: تغيب الإدارة أسبوعاً، فلا يتوقف شيء ولا يُختلق شيء.`,
        `**الشخص من الخارج.** الإثبات: يوقّع مورّد حقيقي بلا مساعدة وبلا حساب. ونعيد إرسال رابطه، فلا يُوقَّع شيء.`,
        `**المراقبة من دونكم.** الإثبات: تعطون الملف الموقَّع وكشفه لشخص من شركة أخرى، فيتحقق منهما بأداة أخرى.`,
        `**وبعد ذلك فقط، النوع الثاني من الوثائق.**`,
      ], after: [
        `إذا بيّنت الخطوة 1 أن المسار الحقيقي ليس المسار الذي كنا نظنه، فهذا جيد. لقد عرفتم ذلك بنوع واحد من الوثائق.`,
      ] },
      { heading: 'ما يوجد في الداخل، بلا مصطلحات معقدة', body: [
        `هذه هي القطع التي ينبغي أن تجدوها في أي عرض.`,
      ], list: [
        `**فضاء للتحضير:** النموذج، والوثائق، وقائمة المراقبة، والمسار المقترح.`,
        `**سلة لكل شخص:** ما عليّ قراءته، ومنذ متى، وقبل متى. هذه هي الشاشة التي ستقرر هل يحب الناس أداتكم.`,
        `**صفحة ويب للأشخاص من الخارج،** تُفتح من رابط.`,
        `**تطبيق للهاتف،** إذا كان مسؤولوكم على الطريق. انظروا [عملنا في تطبيقات الهاتف](${L.mobile}).`,
        `**خزنة للملفات،** نضيف إليها ولا نكتب فوق شيء أبداً.`,
        `**سجل** نضيف إليه ولا نمحو منه أبداً.`,
        `**ربط بخدمة توقيع وختم زمني،** يمكن استبدالها.`,
        `**ربط ببرامجكم:** ERP، والموارد البشرية، والأرشيف.`,
      ] },
      { heading: 'لمن سيبني البرنامج: اثنتا عشرة نقطة لا تفاوض عليها', body: [
        `تُنسخ في الطلب، ويؤشَّر عليها أثناء التجارب.`,
      ], list: [
        `**تُحسب البصمة على البايتات المحفوظة.** لا على ملف PDF يُولَّد من جديد لاحقاً: الصفحة نفسها، إذا أُنتجت مرة ثانية، ليست لها بالضرورة البايتات نفسها.`,
        `**تخزين لا يكتب فوق شيء.** نسخة واحدة، وكائن واحد، ومعرّف واحد. والحذف عملية نادرة ومسجَّلة ولها أجل.`,
        `**سجل بالإضافة فقط،** مترابط بالبصمات، تُودَع آخر قيمة منه بانتظام في مكان آخر.`,
        `**آلة حالات واحدة لكل وثيقة.** مسودة، في المسار، مرفوضة، موقَّعة، ملغاة. والانتقالات المسموحة مكتوبة في مكان واحد، على الخادم.`,
        `**عملية توقيع يمكن تكرارها.** مفتاح فريد لكل إرسال: الضغط مرتين يوقّع مرة، ويعيد الجواب نفسه.`,
        `**التوقيع وتغيير الحالة في المعاملة نفسها.** وتجربة بشخصين يتحركان في الثانية نفسها.`,
        `**احذروا ملفات PDF الموقَّعة.** يمكن أن يتلقى ملف PDF إضافات بعد التوقيع: الصيغة تسمح بذلك. وقد بيّن باحثون كيف [يتغير ما يعرضه ملف PDF موقَّع](${L.pdfinsec}) من دون أن تنبّه إلى ذلك بعض القارئات. فراقبوا الإضافات، وأظهروا ما كان يغطيه كل توقيع.`,
        `**صيغة معروفة.** بالنسبة إلى PDF، انظروا إلى PAdES، واختاروا المستوى بحسب مدة الحفظ. لا تخترعوا صيغتكم الخاصة.`,
        `**ختم زمني من طرف ثالث،** وفق RFC 3161، يُطلب لحظة التوقيع لا في الليلة التالية.`,
        `**تحقق على الخادم.** لا «صحيح» يقرره الهاتف. وشاشة تفرّق بين «صحيح» و«غير صحيح» و«تعذّر التحقق».`,
        `**تجارب قاسية:** شهادة منتهية، وشهادة ملغاة، وملف مقطوع، وصفحة مضافة، وخدمة ختم زمني لا تجيب، وساعة خاطئة.`,
        `**تصدير كامل،** تراقبه أداة غير أداتكم، مع كل نسخة جديدة من البرنامج.`,
      ] },
      { heading: 'صفحة للملء، هي نفسها لكل شركة', body: [
        `انسخوا، واملؤوا، وأرسلوا. فتصبح الأجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**أول نوع من الوثائق،** وكم في الشهر.`,
        `**المكاتب التي يمر بها،** وأيام الانتظار في كل منها، مقيسة على عشرة ملفات.`,
        `**الوثائق الإلزامية** عند الانطلاق.`,
        `**من يؤشّر، ومن يعطي رأياً، ومن يوقّع.** بهذه الكلمات.`,
        `**من ينوب عمّن،** ولأي وثائق، وبأي حد.`,
        `**الأشخاص من الخارج:** كم عددهم، وفي أي بلدان، وبأي هواتف.`,
        `**الجواب المكتوب من محاميكم** عن نوع التوقيع، وجواب الجهات المستلِمة.`,
        `**اللغات،** والنسخة المعتمَدة.`,
        `**كم سنة** يجب أن يبقى التحقق ممكناً.`,
        `**البرامج التي نربطها.**`,
        `**ما نرفض الاحتفاظ به.**`,
        `**أول إثبات مطلوب:** نوع واحد من الوثائق، والورق والشاشة جنباً إلى جنب، حتى النتيجة نفسها.`,
      ], after: [
        `ولقراءة الأجوبة بعد ذلك، انظروا [دفتر الشروط ومقارنة ثلاثة عروض](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء برنامج توقيع إلكتروني في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها بوضوح: **لم نتحقق أي هذه الشركات سبق لها أن بنت أداة توقيع أو دفتر توقيعات.** هذه قوائم بمصادرها، لتعرفوا بمن تتصلون بحسب حاجتكم.`,
      ], list: [
        `**تبحثون أولاً عن ترتيب للوثائق، وفي داخله مسار:** [برامج إدارة الوثائق والأرشفة](${L.ged}).`,
        `**مساركم خاص ويجب أن يرتبط بأدواتكم:** [تطوير البرامج حسب الطلب](${L.surMesure}).`,
        `**تريدون بيع المنتج:** [تطوير منصات SaaS](${L.saasList}).`,
        `**تريدون مراقبة مستقلة:** [شركات الأمن السيبراني](${L.cyber}). خذوا شركة غير التي تبني.`,
        `**تحتاجون إلى إرسال رموز:** [خدمات SMS](${L.sms}).`,
      ], after: [
        `ثم اطرحوا هذه الأسئلة السبعة على كل واحدة، وعلينا أيضاً.`,
      ], ordered: [
        `**«هذان ملفا PDF. واحد فقط وُقّع. أيهما؟»** غيّروا مسافة، وانظروا.`,
        `**«وقّع شخصان، ثم أغيّر رقماً. ماذا يحدث لتوقيعيهما؟»**`,
        `**«بكل الصلاحيات على خادمكم، هل تستطيعون تغيير ساعة توقيع؟ وكيف أرى ذلك؟»**`,
        `**«أين يعيش المفتاح، ومن يستطيع استعماله؟»**`,
        `**«أعيد إرسال رابطي إلى زميل. ماذا يرى؟»**`,
        `**«إذا أُغلقت شركتكم، كيف نتحقق من عقودنا؟»**`,
        `**«أي جزء تبنونه، وأي جزء تشترونه من خدمة معترف بها؟»** والجواب الذي يبدأ بـ «كتبنا تشفيرنا الخاص» يستحق لحظة صمت، ثم شركة أخرى.`,
      ] },
      { heading: 'Symloop: ابدؤوا بأن تُرونا ملفاً طال انتظاره', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. وهي تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، ومنصات SaaS، وأنظمة ذكاء اصطناعي.`,
        `هكذا نعمل.`,
      ], list: [
        `**نطاق مكتوب قبل البداية:** نوع الوثيقة، والمكاتب، والكلمات على الأزرار، وقاعدة النسخ.`,
        `**عرض عملي كل أسبوعين.** أحضروا ملفاً بلا ملحق، ورقماً نغيّره.`,
        `**الشيفرة والحسابات باسمكم.** ولأي قاعدة أخرى، عن البيانات أو عن تدقيق مثلاً، اطلبوا كتابتها في النطاق.`,
        `**ذكاء اصطناعي خاص إذا احتاجت إليه عقودكم،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** اقرؤوه بأنفسكم.`,
      ], after: [
        `انظروا [تطوير البرمجيات عندنا](${L.soft})، ثم [اكتبوا إلينا](${L.contact}) بثلاثة أشياء: نوع وثيقة، وقائمة المكاتب التي تمر بها، والأيام التي قضتها في كل منها آخر مرة. وإذا كانت أداة موجودة تفي بالغرض، فابدؤوا بها.`,
      ] },
      { heading: 'أسئلة تُطرح علينا عن التوقيع ودفتر التوقيعات', faq: [
        { q: 'هل يوجد برنامج مجاني لتوقيع ملف PDF؟', a: `نعم. لوضع توقيع على ملف PDF واحد لا تترتب عليه نتائج، يكفي قارئ PDF. أما برنامج الشركات فله غرض آخر: تحريك الملفات بين عدة مكاتب، وتجميد النسخة الموقَّعة، وتدبير الغياب، والاحتفاظ بإثبات يستطيع الآخرون مراقبته.` },
        { q: 'هل التوقيع الإلكتروني مقبول في الجزائر؟', a: `هذا سؤال قانوني، وهذه الصفحة لا تجيب عنه. اطلبوا من محامٍ أو محامية جواباً مكتوباً عن نوع التوقيع المقبول لكل وثيقة من وثائقكم. واسألوا أيضاً الجهة المستلِمة عمّا تقبله. افعلوا ذلك قبل اختيار الأداة، لا بعده.` },
        { q: 'هل التوقيع الممسوح ضوئياً والملصق على وثيقة توقيع إلكتروني؟', a: `يسمّى كذلك أحياناً. وهو تقنياً صورة. لا تقول من وضعها، ولا متى، ولا على أي ملف، وتُنسخ بلا جهد. في أسئلتنا الخمسة للتحقق، تحصل على خمس «لا». أما قيمتها القانونية فاسألوا عنها مستشاركم.` },
        { q: 'ما الفرق بين دفتر التوقيعات الإلكتروني والتوقيع الإلكتروني؟', a: `دفتر التوقيعات هو الطريق: من يقرأ، وبأي ترتيب، وفي أي أجل، ومن ينوب عمّن. والتوقيع هو الحركة الأخيرة على ملف محدد. قد ينتهي المسار بموافقة بسيطة. وقد يوجد توقيع بلا مسار. والشركات التي تنتظر عندها قبل كل شيء مشكلة طريق.` },
        { q: 'ماذا يحدث إذا كانت الإدارة غائبة؟', a: `شخص معيَّن مسبقاً يوقّع مكانها، لبعض الوثائق، بين تاريخين. والكشف يكتب ذلك: «بتفويض». في مثالنا، ينزل الانتظار عند الإدارة من 4 أيام إلى 1. وما يجب تجنبه بأي ثمن هو كلمة المرور المُعارة.` },
        { q: 'هل يمكن تعديل وثيقة بعد توقيعها؟', a: `يمكن إنشاء نسخة جديدة. والتوقيعات على القديمة لا تنتقل إلى الجديدة: يُنبَّه كل شخص، ويرى ما تغيّر، ويوقّع من جديد. وإذا عُدّل الملف خارج البرنامج، لم تعد بصمته مطابقة، ويظهر ذلك.` },
        { q: 'هل يستطيع زبون أجنبي أو مورّد أن يوقّع بلا حساب؟', a: `نعم، برابط شخصي تنتهي صلاحيته، ورمز يُرسل من طريق آخر. وإذا أُعيد إرسال الرابط، فهو لا يكفي للتوقيع. ومع شريك أجنبي، اسألوا أولاً أي نوع من التوقيع تقبله شركته وبنكه: فالجواب قد يغيّر اختيار الخدمة.` },
        { q: 'هل يمكن التوقيع على الهاتف؟', a: `نعم، إذا كانت الشاشة تُلزم برؤية الوثيقة قبل الزر، وتعيد اسم الطرف الآخر والمبلغ والنسخة قبل التأكيد. الرسم بالإصبع ليس إثباتاً في حد ذاته. المهم هو تحديد الهوية، وبصمة الملف، وساعة الخادم.` },
        { q: 'كم من الوقت يمكن التحقق من توقيع إلكتروني؟', a: `يتوقف ذلك على ما احتفظنا به. في مثالنا، مع شهادة مدتها 3 سنوات وختم زمني مدته 10 سنوات، يصمد التوقيع وحده 3 سنوات، ومع الختم الزمني 10، والذي نؤرّخه من جديد في السنة 9 يصل إلى 19. اسألوا مزوّدكم عن مدده الحقيقية، وعمّن يتولى التجديد.` },
        { q: 'هل يستطيع البرنامج التعامل مع العربية والفرنسية؟', a: `نعم. الشاشة العربية تنعكس بالكامل، وتنطلق نسختا العقد معاً، ببصمتيهما في التصرّف نفسه. والنسخة المعتمَدة يكتبها محاميكم في العقد، ولا يقررها البرنامج.` },
        { q: 'هل يمكن ربط التوقيع ببرنامج ERP أو بنظام إدارة الوثائق عندنا؟', a: `نعم، إذا كانت لهذه الأدوات واجهة API أو تصدير على الأقل. تولد الوثيقة في ERP، وتدخل المسار، وتعود موقَّعة، وتتغير حالتها، وتُرتَّب مع كشفها. اطلبوا رؤية هذه الدورة كاملة منذ أول عرض، بوثيقة حقيقية.` },
        { q: 'ماذا نحضّر قبل الاتصال بشركة؟', a: `عشرة ملفات حديثة من النوع نفسه، مع تواريخ مرورها في كل مكتب. وقائمة الوثائق الإلزامية. وأسماء من يوقّعون ومن ينوبون عنهم. والجواب المكتوب من مستشاركم عن نوع التوقيع. وقصة آخر وثيقة اعتُرض عليها.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'لا أحد يعترض على التوقيع. الاعتراض على الملف.' },
      { after: 10, text: 'النسخة الجديدة تلغي التوقيعات المعطاة. ولا شيء غيرها يلغيها.' },
      { after: 17, text: 'الإثبات الإلكتروني يشيخ، مثل حبر تحت الشمس.' },
    ],
    cta: { eyebrow: 'وثائقكم، ومكاتبكم، وعقدكم القادم', title: 'أين نام عقدكم الأخير أطول مدة؟', body: 'خذوا عقداً واحداً، واكتبوا الأيام التي قضاها في كل مكتب، وأرسلوا إلينا هذه القائمة الصغيرة. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البداية، وعرض عملي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.contrats, kind: 'العقود', name: 'بعد التوقيع: الآجال والإشعار والملاحق' },
      { href: L.archiver, kind: 'الأرشيف', name: 'ترتيب الوثائق والعثور عليها، ورقية ورقمية' },
      { href: L.achats, kind: 'المشتريات', name: 'طلب الشراء والميزانية الملتزَم بها' },
      { href: L.roles, kind: 'الصلاحيات', name: 'من يرى ماذا ومن يغيّر ماذا: الأدوار والسجل' },
      { href: L.espace, kind: 'الزبائن', name: 'فضاء لا يرى فيه كل زبون إلا ما يخصه' },
      { href: L.integrer, kind: 'الربط', name: 'ربط برنامج موجود عبر API' },
    ] },
  },
};

const KEYWORDS = "logiciel de signature électronique, logiciel signature électronique, application signature électronique, plateforme de signature électronique, signature électronique algérie, signature électronique en algérie, parapheur électronique, logiciel parapheur électronique, circuit de validation des documents, workflow de validation, signer un document en ligne, signer un PDF, créer un logiciel de signature électronique, SaaS signature électronique, horodatage, empreinte SHA-256, PAdES, délégation de signature, validation de documents entreprise, electronic signature software, e-signature app development, document approval software, sign documents online, approval workflow software algeria, برنامج التوقيع الإلكتروني, التوقيع الإلكتروني في الجزائر, منصة توقيع المستندات, توقيع مستند عبر الإنترنت, مسار المصادقة على الوثائق, دفتر التوقيعات الإلكتروني";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
