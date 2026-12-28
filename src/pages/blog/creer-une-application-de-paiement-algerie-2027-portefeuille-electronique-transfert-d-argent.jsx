import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-de-paiement-algerie-2027-portefeuille-electronique-transfert-d-argent.mjs';

const SLUG = 'creer-une-application-de-paiement-algerie-2027-portefeuille-electronique-transfert-d-argent';
const FIGURES = ['protections', 'etats', 'seuil', 'portes', 'ecarts'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  fintech: '/fintech-algerie/',
  banques: '/applications-bancaires-algerie/',
  solutions: '/solutions-paiement-en-ligne-algerie/',
  cyber: '/entreprises-cybersecurite-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  cib: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  caisse: '/blog/caisse-commerce-algerie-2027-paiement-qr-code-carte-tpe-rapprochement/',
  france: '/blog/client-en-france-paie-en-euros-service-en-algerie-application-2027-deux-encaissements-deux-devises-taux-fige-rapprochement-remboursement/',
  marketplace: '/blog/creer-une-marketplace-en-algerie-2027-commission-tva-paiement-modele/',
  fidelite: '/blog/programme-de-fidelite-algerie-2027-cafe-fast-food-chaine-application-points-caisse-relance/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  piratage: '/blog/piratage-entreprise-algerie-2027-boite-mail-piratee-faux-rib-fournisseur-que-faire-premiere-heure-double-verification-regles-de-transfert/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  creeria: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  securiser: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  panne: '/blog/savoir-que-votre-application-est-en-panne-avant-vos-clients-algerie-2027-surveillance-alertes-astreinte-rapport-du-lundi/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  livrer: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
  ba: 'https://www.bank-of-algeria.dz/',
  ietf: 'https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/',
  pg: 'https://www.postgresql.org/docs/current/tutorial-transactions.html',
  pci: 'https://www.pcisecuritystandards.org/standards/pci-dss/',
  masvs: 'https://mas.owasp.org/MASVS/controls/MASVS-AUTH-3/',
  nist: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
  google: 'https://support.google.com/googleplay/android-developer/answer/9876821',
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
};

const CONTENT = {
  fr: {
    kind: 'Fondateurs, banques, institutions, réseaux de magasins · Solde, registre, réponse vraie · Algérie · 2027',
    title: 'Créer une application de paiement en Algérie (2027) : portefeuille électronique, transfert d’argent et registre',
    dek: 'Un cercle tourne, le réseau tombe, la personne appuie encore. Trois écrans racontent trois histoires. Voici comment une application garde un solde sans perdre, doubler ni inventer un montant, et comment elle dit la vérité à la personne qui attend.',
    publishedAt: 'Décembre 2026', readTime: '39 min de lecture', author: 'Symloop', about: ['Créer une application de paiement', 'Application de paiement mobile', 'Portefeuille électronique', 'Porte-monnaie électronique', 'Application de transfert d’argent', 'Développement d’application fintech', 'Registre en partie double', 'Rapprochement'],
    intro: [
      `**Créer une application de paiement, c’est tenir un registre juste, et dire la vérité à une personne qui attend.** Les écrans viennent après. Cette page parle d’un seul sujet : comment une application déplace et garde un solde, sans perdre, doubler ni inventer un montant.`,
      `**Avant tout le reste : garder ou déplacer l’argent d’autres personnes est une activité réglementée.** Avant d’écrire une ligne de code, demandez **par écrit** à la [Banque d’Algérie](${L.ba}), et à votre conseil juridique, ce que votre modèle exact demande. Cette page ne donne aucun conseil juridique, ne résume aucune règle, et ne dit pas qui peut ou ne peut pas exercer cette activité.`,
      `Elle est écrite pour une personne qui veut lancer un portefeuille électronique, pour une banque, une institution autorisée ou un grand réseau qui veut sa propre application, pour une entreprise qui veut un solde interne, et pour la personne technique qui devra répondre de l’argent. **Vous cherchez seulement un portefeuille à utiliser ?** Voyez la [liste des portefeuilles et applications de transfert](${L.fintech}) et celle des [applications bancaires](${L.banques}).`,
      `**Une précision, une seule fois.** La pharmacie, les quarante paiements, les personnes, les montants en dinars, les heures et tous les comptes sont des exemples construits, pas des mesures. Aucun montant n’est un tarif ni une commission. Les pages officielles citées ont été lues le 28 décembre 2026. Les cryptomonnaies ne sont pas traitées sur cette page.`,
    ],
    sections: [
      { heading: 'Dix-neuf heures, à la pharmacie', body: [
        `La scène est construite pour l’exemple. À 19 heures, une personne paie 1 800 DA avec son téléphone. Le cercle tourne. Le réseau tombe. Rien ne s’affiche. La pharmacie ne voit rien non plus. La personne appuie une seconde fois.`,
        `Dix minutes plus tard, le téléphone affiche « échec ». L’écran de la pharmacie montre deux lignes. Celui du bureau, au siège, en montre une. Trois écrans, trois histoires, et une personne qui se demande où est son argent.`,
      ], after: [
        `**Aucun écran n’a menti. Chacun a dit ce qu’il savait.** Il manquait un seul endroit qui décide. Et il manquait une phrase : « on ne sait pas encore ».`,
        `Pensez à une écluse sur un canal. Un bateau est dans le bassin du haut, dans la chambre, ou dans le bassin du bas. Il n’est jamais dans deux bassins, et il ne disparaît jamais. Les deux portes ne sont jamais ouvertes en même temps. **Le bateau, c’est le paiement. La chambre, c’est l’attente. Le livre de la maison de l’éclusier, c’est le registre.**`,
        `Six idées tiennent toute la page. Un solde est une somme de mouvements que l’on n’efface jamais. Chaque mouvement a deux côtés, écrits ensemble. Une intention de payer reçoit un numéro avant le premier appui. « On ne sait pas encore » est un état vrai, à montrer. Une erreur se corrige par un nouveau mouvement. Et de l’argent qui entre sans pouvoir sortir n’est pas un portefeuille.`,
      ] },
      { heading: 'Avant la première ligne de code, une lettre', body: [
        `La question qui commande tout le projet n’est pas technique : **qui garde l’argent des autres, et avec quel accord ?** Seule l’autorité peut y répondre pour votre cas. Écrivez à la Banque d’Algérie, décrivez votre modèle avec précision, et attendez une réponse écrite.`,
        `Trois positions sont possibles. Nous les décrivons sans dire ce que chacune demande.`,
      ], preOrdered: [
        `**L’application d’une institution déjà autorisée.** L’institution garde l’argent, et l’application est son guichet. L’institution connaît ses obligations et son interlocuteur. Demandez tout de même ce que ce nouveau service change.`,
        `**Une application qui vend quelque chose, et qui laisse un service de paiement existant déplacer l’argent.** Dans ce cas, vous n’avez probablement pas besoin d’un portefeuille. Lisez plutôt [comment intégrer CIB et Edahabia dans une application](${L.cib}).`,
        `**Un solde fermé, utilisable seulement chez vous :** une cantine, un campus, un club. Demandez aussi. Ne supposez pas que « c’est petit » ou « c’est interne » suffit comme réponse.`,
      ], after: [
        `**Le travail décrit ici ne sert qu’une fois la réponse écrite.** N’écrivez pas de code « pour aller plus vite que la réponse » : elle peut changer qui garde l’argent, donc le registre, donc tout le reste.`,
      ] },
      { heading: 'Ce que votre lettre doit décrire', body: [
        `Une question vague reçoit une réponse vague. Décrivez votre modèle comme à une personne qui ne l’a jamais vu, sans vocabulaire de vente.`,
      ], preOrdered: [
        `**Qui garde l’argent,** à chaque instant, avec le nom de l’organisme.`,
        `**Où il dort la nuit :** sur quel compte, au nom de qui.`,
        `**Qui peut en mettre,** et par quel moyen : boutique, compte bancaire, salaire.`,
        `**Qui peut en sortir,** et par quel moyen.`,
        `**À quoi il sert :** payer chez vous, payer ailleurs, envoyer à une autre personne.`,
        `**Dans quels pays** se trouvent les personnes, l’argent et les serveurs.`,
        `**Les limites que vous prévoyez,** par paiement, par jour et par personne.`,
        `**Comment vous savez qui est la personne,** et ce que vous gardez d’elle.`,
        `**Qui répond à une réclamation,** et comment on le joint.`,
        `**Ce qui arrive à l’argent si votre société s’arrête.**`,
      ], after: [
        `Joignez un dessin : des boîtes, des flèches, et le nom de la personne ou de l’organisme responsable dans chaque boîte. **Si vous ne savez pas remplir une boîte, vous venez de trouver la prochaine question à poser.** Si votre public est en France et paie en euros, voyez aussi [le cas des deux devises](${L.france}).`,
      ] },
      { heading: 'Application de paiement, portefeuille électronique, transfert d’argent', body: [
        `Ces trois mots se mélangent dans les conversations. Pour concevoir, il faut les séparer.`,
      ], list: [
        `**Une application de paiement** transmet un ordre : « payez cette boutique ». L’argent peut rester sur un compte bancaire ou une carte, et l’application ne garde rien.`,
        `**Un portefeuille électronique, ou porte-monnaie électronique,** affiche un solde que la personne a rempli d’avance. Quelqu’un garde cet argent pour elle, et doit pouvoir dire à tout moment combien.`,
        `**Une application de transfert d’argent** fait passer un montant d’une personne à une autre. Elle doit montrer qui va recevoir, avant l’envoi, et ce que devient l’argent si cette personne ne le prend pas.`,
      ], after: [
        `Une application de paiement mobile peut faire les trois. **Mais dès qu’elle affiche un solde, elle a besoin d’un registre.** C’est la partie difficile, et le cœur de cette page.`,
        `Deux sujets proches ont leur propre page : les [points de fidélité](${L.fidelite}), qui ne sont pas de l’argent à rendre, et la [commission d’une place de marché](${L.marketplace}).`,
      ] },
      { heading: 'En avez-vous vraiment besoin ? Trois cas honnêtes', body: [
        `Créer un portefeuille électronique n’est pas la réponse naturelle à « mes clients veulent payer avec leur téléphone ».`,
      ], preOrdered: [
        `**Un lien ou une page de paiement suffit.** Vous vendez, le client paie, c’est terminé. Personne n’a besoin d’un solde chez vous. Regardez les [solutions de paiement en ligne](${L.solutions}).`,
        `**L’application d’une institution autorisée.** Un solde existe déjà, avec un organisme qui en répond. Le projet consiste à le montrer, à le déplacer et à l’expliquer, sur un petit écran et un mauvais réseau.`,
        `**Un solde fermé.** Des personnes paient plusieurs fois par semaine, au même endroit, de petits montants. Le solde évite de payer à chaque passage. La réponse écrite de l’autorité vient avant, même ici.`,
      ], after: [
        `**Une question pour choisir : « Si demain nous n’avions pas de solde, que perdrait la personne ? »** Si la réponse est « rien », gardez le lien de paiement.`,
      ] },
      { heading: 'Un solde n’est pas un nombre que l’on change', body: [
        `Le premier réflexe d’un débutant est une case « solde », que l’on diminue de 1 800. Le jour où elle est fausse, personne ne sait depuis quand, ni pourquoi.`,
        `**Un solde est la somme de tous les mouvements depuis le début.** On n’écrit jamais « il reste 8 200 ». On écrit « 1 800 sont partis d’ici et arrivés là », et le solde se calcule. Voici le paiement 417 de l’exemple, puis son retour.`,
      ], preOrdered: [
        `19 h 02 · paiement 417 · solde du client : **− 1 800**`,
        `19 h 02 · paiement 417 · solde de la pharmacie : **+ 1 800**`,
        `19 h 40 · retour du paiement 417 · solde de la pharmacie : **− 1 800**`,
        `19 h 40 · retour du paiement 417 · solde du client : **+ 1 800**`,
      ], after: [
        `**Chaque mouvement a deux côtés, écrits ensemble.** Il part de quelque part et il arrive quelque part, ou il n’a pas eu lieu. Additionnez les quatre lignes : le résultat est zéro. Si le total de tout le registre n’est pas zéro, un montant a été perdu ou inventé.`,
        `**L’erreur ne s’efface pas.** Les lignes de 19 h 02 restent. Celles de 19 h 40 les corrigent, et la personne lit les deux. Une gomme cacherait l’erreur, et avec elle l’explication.`,
        `Les bases de données savent écrire deux lignes ensemble. La [documentation de PostgreSQL](${L.pg}) prend justement l’exemple d’un paiement d’un compte à un autre : soit toutes les écritures ont lieu, soit aucune. Une panne au milieu ne doit pas créditer l’un sans débiter l’autre.`,
      ] },
      { heading: 'Un numéro donné avant le premier appui', body: [
        `Au vestiaire d’un théâtre, on vous remet un ticket avec un numéro. Vous pouvez le présenter trois fois : il n’y a qu’un seul manteau. Le numéro désigne le manteau, pas le nombre de fois où vous le demandez.`,
        `**Une intention de payer reçoit son numéro de la même façon, quand l’écran s’ouvre, avant le premier appui.** « Payer 1 800 DA à cette pharmacie » devient le paiement 417. Cent appuis avec le numéro 417 restent un seul paiement. Une nouvelle intention, un autre achat, reçoit un autre numéro.`,
      ], list: [
        `**Le téléphone garde le numéro** avant d’envoyer quoi que ce soit. S’il s’éteint, il le retrouve.`,
        `**Le registre n’accepte chaque numéro qu’une fois.** Le deuxième envoi reçoit la réponse du premier.`,
        `**Le même numéro avec un autre montant est refusé.** C’est une erreur, et elle doit se voir.`,
        `**Le client, la boutique et l’assistance voient le même numéro,** court, lisible à voix haute.`,
      ], after: [
        `Dans les échanges entre programmes, ce numéro s’appelle une clé d’idempotence. Un groupe de travail de l’IETF lui consacre un texte, [The Idempotency-Key HTTP Header Field](${L.ietf}). Lu le 28 décembre 2026, c’est encore un brouillon de travail, version 09, et non une norme. Il décrit exactement la pharmacie : une demande part, le délai expire, et l’appelant ne sait pas si elle a été exécutée ni s’il peut la renvoyer sans risque.`,
      ] },
      { heading: 'Une soirée de mauvais réseau, six protections', body: [
        `Prenons quarante paiements d’une même soirée d’exemple. La liste est fixe, et choisie difficile : doubles appuis, réponses perdues, téléphones éteints, deux achats au même instant sur un solde qui n’en couvre qu’un, arrêt entre les deux côtés d’un mouvement. Elle ne dit rien de la fréquence de ces incidents dans la vraie vie.`,
        `**Six protections, six parties de l’écluse. Mettez-les et enlevez-les.** Regardez quatre comptes : justes, doublés, incomplets, et sans réponse pour le client. « Juste » veut dire : le bon montant, une seule fois, ou un refus clair.`,
      ], visual: 'protections', after: [
        `Sans aucune protection, 12 paiements sont justes, 19 sont doublés, 7 incomplets, et 2 clients restent sans réponse. Avec le numéro et les deux côtés écrits ensemble, 20 sont justes, et il reste 31 350 DA à rechercher à la main.`,
        `**Une protection seule aide peu.** « La réponse déjà donnée est redonnée », mise toute seule, ne change aucun des quatre comptes : sans numéro, le système ne sait pas quelle réponse redonner. Le numéro seul fait passer de 19 à 7 les paiements doublés, mais 10 clients attendent encore une réponse.`,
        `Mettez les six : 40 justes. Enlevez le numéro : 18. Enlevez une autre, n’importe laquelle : entre 35 et 37. **C’est leur combinaison qui amène à zéro, sur cette liste.**`,
        `Et zéro sur quarante exemples n’est pas une preuve. C’est la réponse à quarante questions que nous avons choisies. Le vrai essai est décrit dans la partie suivante.`,
      ] },
      { heading: 'Casser exprès, avant les clients', body: [
        `Un registre ne se vérifie pas en regardant un paiement réussir. Il se vérifie en l’interrompant partout, puis en comptant.`,
      ], preOrdered: [
        `**Couper après chaque étape.** On arrête le programme après la première écriture, avant la réponse, pendant la réponse. À chaque fois : le total du registre est-il encore zéro ?`,
        `**Envoyer deux fois, dix fois, en même temps.** Le même numéro doit donner un paiement, et dix fois la même réponse.`,
        `**Lancer deux achats au même instant** sur un solde qui ne couvre que l’un. Un seul passe. L’autre reçoit un refus clair.`,
        `**Tirer les incidents au hasard,** sur un très grand nombre de paiements d’essai, et garder chaque tirage qui a trouvé une erreur.`,
        `**Rejouer toute la liste à chaque changement du code,** sans exception.`,
        `**Faire chercher une personne extérieure** qui n’a pas écrit le programme, puis demander un [audit de sécurité](${L.cyber}).`,
      ], after: [
        `**Demandez à voir ces essais échouer.** Enlevez une protection devant vous : si tout reste vert, l’essai ne regardait rien. Pour organiser ces vérifications avant chaque nouvelle version, voyez [livrer sans casser](${L.livrer}).`,
      ] },
      { heading: '« Où est mon argent ? » : six états, six réponses', body: [
        `Un paiement n’est pas seulement réussi ou raté. Dans notre exemple, il traverse jusqu’à six états. Le solde de départ est de 10 000 DA, et le paiement de 1 800 DA.`,
        `**Choisissez un état.** Vous verrez où se trouve le bateau, ce que lit chaque côté, si l’article peut être remis, ce que montrent le solde et le montant disponible, et qui agit ensuite.`,
      ], visual: 'etats', after: [
        `**Un seul état permet de remettre l’article : « confirmé ».** Les cinq autres disent « pas encore ».`,
        `Regardez le solde et le montant disponible pendant l’attente : 10 000 et 8 200. Le montant est réservé. Il n’est pas parti, mais il ne peut pas servir à un second achat. Une réservation a donc besoin d’une fin : une heure à laquelle quelqu’un, programme puis personne, regarde pourquoi elle dure.`,
        `**« On ne sait pas encore » est une réponse honnête, à condition de dire la suite.** Le numéro, ce qui va se passer, quand on demandera de nouveau, et ce qu’il ne faut pas faire : payer une seconde fois. Écrire « échec » quand on ne sait pas pousse la personne à recommencer. Écrire « réussi » met la boutique en difficulté.`,
        `Le système, lui, **demande** ce qu’est devenu le paiement 417. Il ne l’envoie jamais une seconde fois pour voir.`,
      ] },
      { heading: 'Ce que la boutique voit et entend', body: [
        `À la caisse, il y a du bruit et une file. La personne qui vend a deux secondes pour savoir si elle peut remettre l’article.`,
      ], list: [
        `**Un son,** différent pour « reçu » et pour « refusé », et jamais le même que celui du téléphone du client.`,
        `**Un montant, en grand,** avec l’heure.`,
        `**Un prénom ou une initiale,** assez pour reconnaître le client, pas assez pour le suivre.`,
        `**Le numéro du paiement,** à lire à voix haute en cas de doute.`,
        `**Les dix derniers paiements,** sans quitter l’écran.`,
      ], after: [
        `**Une image de l’écran du client n’est pas une preuve.** La preuve est dans l’application de la boutique, qui demande au registre. Écrivez-le sur l’écran du client lui-même : « Le commerçant reçoit sa propre confirmation. »`,
        `Le code à scanner, le terminal de carte et le lien avec les ventes sont traités dans [la page sur la caisse](${L.caisse}).`,
      ] },
      { heading: 'Le second code : une décision signée, pas un réglage caché', body: [
        `Payer un café en un geste est agréable. Payer un réfrigérateur en un geste l’est moins, surtout si le téléphone est dans une autre main. À partir de quel montant faut-il redemander le code ?`,
        `**Faites monter l’eau.** Soixante paiements d’un mois d’exemple. Sous l’eau, un geste de 3 secondes. Au-dessus, un code, 12 secondes. Dans cet exemple, cinq paiements sans code sont permis par jour, pas plus. Le dernier compte est donc le plus grand total qu’une autre personne, avec le téléphone déverrouillé, pourrait dépenser en un jour.`,
      ], visual: 'seuil', after: [
        `À 3 000 DA, 33 paiements passent en un geste, 27 demandent le code, et la personne y passe 423 secondes dans le mois. En un jour, 15 000 DA seraient exposés. À 500 DA, 50 codes, 630 secondes, et 2 500 DA exposés. À 10 000 DA, 5 codes, 225 secondes, et 50 000 DA exposés.`,
        `**Descendre de 3 000 à 1 000 coûte 144 secondes de plus dans le mois, et enlève 10 000 DA du risque d’un jour.** La figure ne dit pas quoi choisir. Elle montre ce que l’on échange.`,
      ], ordered: [
        `**L’institution décide,** avec la personne qui répond du risque. Elle signe et date.`,
        `**L’utilisateur voit la limite,** dans des mots simples.`,
        `**Il peut la baisser pour lui-même,** tout de suite. La remonter demande le code, et un délai si l’institution le prévoit.`,
        `**Certains gestes demandent toujours le code :** un nouveau bénéficiaire, un retrait, un changement de téléphone.`,
      ] },
      { heading: 'Le téléphone perdu, changé, prêté', body: [
        `Un téléphone se perd, se casse, se prête à un enfant. Dans l’application, il ressemble à une clé. Il faut donc prévoir le jour où il n’est plus dans la bonne main.`,
      ], preOrdered: [
        `**Ouvrir l’application.** Un code propre à l’application, ou l’empreinte. L’empreinte débloque quelque chose sur ce téléphone ; elle ne remplace pas tout.`,
        `**Payer.** Une seconde vérification pour ce qui compte. Le standard de sécurité mobile de l’OWASP en fait une exigence : [les opérations sensibles sont protégées par une authentification supplémentaire](${L.masvs}).`,
        `**Signaler la perte.** Depuis un autre téléphone, une boutique ou un appel. Un seul geste arrête les paiements. Le solde reste dans le registre, pas dans l’appareil.`,
        `**Récupérer l’accès.** C’est un parcours sérieux, plus lent que la connexion, et c’est normal.`,
        `**Reprendre doucement.** Sur un nouveau téléphone, des limites plus basses pendant quelque temps, par exemple. C’est encore l’institution qui décide, et l’écran l’explique.`,
      ], after: [
        `Le NIST, aux États-Unis, publie des [lignes directrices sur l’authentification](${L.nist}). On y lit que la récupération d’un compte est en général moins commode que la connexion, qu’elle peut demander un long délai, et qu’elle provoque toujours une notification. Et qu’un moyen de connexion perdu doit, en règle générale, être considéré comme compromis. **C’est un bon point de départ pour écrire votre propre parcours.**`,
        `Pour le code envoyé par message, ses limites et ses alternatives, voyez [la connexion par code](${L.otp}). Pour le reste de la protection, voyez [sécuriser une application](${L.securiser}).`,
      ] },
      { heading: 'Avant d’envoyer, montrer qui reçoit', body: [
        `Un transfert est rapide, et difficile à reprendre. Tout se joue sur l’écran qui précède. Une personne pressée, inquiète, au téléphone avec quelqu’un d’insistant, doit pouvoir s’y arrêter.`,
      ], list: [
        `**Le nom de la personne qui reçoit,** renvoyé par le registre, et non recopié de ce que l’on a tapé.`,
        `**« C’est votre premier transfert vers cette personne. »** En toutes lettres, avec un temps pour relire.`,
        `**Le montant en chiffres et en mots,** surtout quand il est grand.`,
        `**« Personne chez nous ne demande votre code. »** Affiché là où l’on tape le code, pas dans une page d’aide.`,
        `**Un paiement et une demande d’argent ne se ressemblent pas.** Pour recevoir un remboursement, on ne tape jamais son code. L’écran le dit.`,
        `**Un bouton « Je ne suis pas sûr »,** qui met en pause sans rien perdre.`,
      ], after: [
        `**Une personne trompée n’a pas été négligente.** Elle a eu face à elle quelqu’un dont c’est l’activité. L’accueil doit être simple : un numéro, une personne, ce que l’on peut encore faire, ce que l’on ne peut pas promettre. Demandez à votre conseil et à l’autorité ce que vous devez faire dans ce cas.`,
        `Pour les faux changements de coordonnées bancaires entre entreprises, voyez [la double vérification](${L.piratage}).`,
      ] },
      { heading: 'Entrer, servir, ressortir', body: [
        `On imagine d’abord la recharge et le paiement. Trente personnes de l’exemple ont besoin de plus : une façon de mettre de l’argent, au moins un usage, et une façon de le ressortir. Elles n’ont pas toutes la même.`,
        `**Huit portes. Ouvrez, fermez, et cherchez qui fait le tour complet.** Au départ, six portes sont ouvertes : toutes les entrées et tous les usages.`,
      ], visual: 'portes', after: [
        `Six portes ouvertes, et personne ne fait le tour. L’argent des 30 personnes entre, et ne peut pas sortir. Le lancement aurait pourtant l’air complet.`,
        `Fermez tout, puis ouvrez trois portes : recharger en boutique, payer en boutique, retirer en boutique. 8 personnes font le tour complet, 3 sont bloquées, 3 entrent sans usage, et 16 restent dehors. **Trois portes bien choisies valent mieux que six portes sans sortie, pour ces 8 personnes.**`,
        `Restent les 3 personnes bloquées. Le bon écran leur parle avant la recharge : « Votre argent pourra être retiré en boutique, pas encore vers un compte bancaire. » **De l’argent qui entre sans pouvoir sortir n’est pas un portefeuille. C’est un piège, même sans mauvaise intention.**`,
        `Ouvrez donc un circuit complet pour quelques personnes, avant d’ouvrir une moitié large pour tout le monde.`,
      ] },
      { heading: 'Le point de recharge a lui aussi un solde', body: [
        `Une boutique qui recharge des clients reçoit des billets et cède du solde. Une boutique qui fait des retraits cède des billets et reçoit du solde. **Dans les deux cas, elle peut manquer de l’un ou de l’autre.**`,
      ], preOrdered: [
        `**Le point voit deux nombres :** ce qui lui reste à céder, et ce qu’il a déclaré en caisse.`,
        `**Une alerte avant la fin,** à un niveau qu’il choisit, pas quand un client attend.`,
        `**Une façon connue de se réapprovisionner,** avec un interlocuteur nommé.`,
        `**Sur la carte, un point sans solde est marqué « pas de recharge maintenant ».** Personne ne se déplace pour rien.`,
        `**Une opération interrompue au comptoir suit la même règle que les autres :** un numéro, deux côtés, et un état affiché chez les deux personnes.`,
      ], after: [
        `Avant d’ouvrir vingt points, passez une journée entière dans un seul. Combien de billets restent à midi ? Que répond la personne au comptoir quand le réseau manque ? Pour la caisse de la boutique elle-même, voyez [la page sur la caisse](${L.caisse}).`,
      ] },
      { heading: 'Des écrans que l’on peut lire, entendre et comprendre', body: [
        `Une application d’argent sert aussi à une personne âgée, à quelqu’un qui lit peu, à quelqu’un qui voit mal. Ces personnes n’ont pas besoin d’une version simplifiée à part. Elles ont besoin que la version de tout le monde soit claire.`,
      ], list: [
        `**L’arabe et le français, à égalité.** La langue se choisit sur le premier écran, et se change sans se déconnecter.`,
        `**De grands nombres, avec leurs espaces :** 12 500 et non 12500.`,
        `**Le montant lu à voix haute,** si la personne le demande, avec un avertissement si d’autres peuvent entendre.`,
        `**Jamais la couleur seule.** « Refusé » a un mot, une forme et un son, pas seulement du rouge.`,
        `**Un lecteur d’écran qui lit dans le bon ordre :** qui reçoit, combien, puis le bouton.`,
        `**Une seule question par écran,** et un retour en arrière qui n’envoie rien.`,
        `**Des mots connus :** « l’argent est arrivé », pas « transaction finalisée ».`,
      ], after: [
        `**Dites clairement dinars.** Dans la conversation, un même montant peut être dit en centimes. L’écran de confirmation écrit le nombre, l’unité, puis les mots en entier, et la personne compare.`,
        `Faites l’essai avec cinq personnes qui n’ont pas participé au projet, dont une qui n’aime pas les téléphones. Demandez-leur d’envoyer 1 800 DA, puis taisez-vous et regardez.`,
      ] },
      { heading: 'Sans réseau : montrer, sans promettre', body: [
        `Le téléphone sans réseau ne sait pas ce qui s’est passé ailleurs. Il ne connaît que la dernière chose apprise. **Il peut donc montrer, et doit dater.**`,
      ], list: [
        `**À montrer :** le dernier solde connu avec son heure, « 8 200 DA, connu à 19 h 02 », les derniers mouvements, le numéro d’un paiement en cours.`,
        `**À préparer :** un paiement écrit d’avance, clairement marqué « pas encore envoyé ».`,
        `**À ne pas promettre :** « paiement accepté ». Sans le registre, personne ne sait si le solde existe encore.`,
      ], after: [
        `Accepter un paiement hors ligne est possible seulement si quelqu’un accepte le risque. **C’est l’institution qui le décide, avec une limite écrite :** quel montant, combien de fois, pendant combien de temps, et qui supporte la différence. Ce n’est jamais un choix discret de développeur. Pour la technique de la file d’attente et de la reprise, voyez [le travail hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Le compte du soir', body: [
        `Chaque soir, on pose deux listes côte à côte : votre registre, et le relevé du partenaire, banque ou service de paiement. Elles devraient dire la même chose. Dans notre exemple, il y a dix-huit écarts.`,
        `Quatorze d’entre eux ne sont que du retard : la ligne arrive, et l’écart disparaît. Quatre ne disparaîtront jamais. Le soir même, rien ne les distingue. **Combien d’heures attendre avant de confier ceux qui restent à une personne ?** Elle les prend un par un, dans l’ordre de la liste, une demi-heure chacun.`,
      ], visual: 'ecarts', after: [
        `Après 1 heure, 17 dossiers partent chez elle, dont 13 pour rien. Le client qui a un vrai écart et qui passe en dernier attend 9 h 30, derrière des dossiers qui se seraient réglés seuls. Après 3 heures, 6 dossiers pour rien, et il attend 8 heures. Après 8 heures, 2 pour rien, mais il attend 11 heures. Après 24 heures, plus aucun pour rien, et il attend 26 heures.`,
        `**Trop tôt, on cherche ce qui était seulement en retard. Trop tard, quelqu’un attend son argent.** Et les quatre vrais écarts sont toujours là : attendre n’en a réparé aucun.`,
        `Dans une vraie équipe, on peut faire mieux qu’une heure unique : regarder d’abord les écarts où un client attend, les plus gros montants, et ceux qui ne ressemblent à aucun retard connu. Et si le total du registre n’est pas zéro, on n’attend pas du tout.`,
      ] },
      { heading: 'Une réclamation : un numéro, un état, un nom', body: [
        `« Mon argent a disparu. » La personne qui écrit cela n’a pas besoin d’un formulaire de vingt cases. L’application sait déjà de quel paiement il s’agit.`,
      ], preOrdered: [
        `**Elle touche le paiement, puis « il y a un problème ».** Le numéro, l’heure et l’état partent avec la demande.`,
        `**Elle reçoit un numéro de réclamation,** et le prénom ou le service qui l’a en charge.`,
        `**Elle voit l’état :** reçue, en cours de vérification, réponse donnée. Et la date de la prochaine nouvelle, même s’il n’y a rien de neuf.`,
        `**La personne qui traite le dossier voit** les deux côtés du mouvement, les questions posées au partenaire et ses réponses, sans le code ni le numéro complet.`,
        `**La correction se fait à deux :** une personne propose le mouvement inverse, une autre l’approuve. Les deux noms restent.`,
        `**La raison est écrite en une phrase,** que le client peut lire.`,
      ], after: [
        `**Personne ne « remet » un solde à la main.** Il n’existe pas d’écran pour cela, même pour la direction. Il existe un écran pour ajouter un mouvement, avec une raison et deux signatures.`,
      ] },
      { heading: 'Qui, dans votre équipe, peut voir quoi', body: [
        `Un solde raconte une vie : un salaire, une pharmacie, une dette. La curiosité d’un collègue est un problème, même quand il ne prend rien.`,
      ], list: [
        `**L’assistance** cherche par numéro de paiement, et voit un numéro de téléphone masqué.`,
        `**La comptabilité** voit les totaux et les écarts, pas les habitudes d’une personne.`,
        `**L’équipe technique** travaille sur des données inventées. L’accès au système réel est rare, demandé, limité dans le temps.`,
        `**La direction** voit les tendances, et ouvre un dossier comme tout le monde, avec une raison.`,
        `**Chaque consultation laisse une trace,** y compris celles de l’administrateur.`,
      ], after: [
        `**Demandez une démonstration avec trois comptes différents,** ouverts côte à côte. Les principes généraux sont dans [les droits et le journal des actions](${L.roles}).`,
      ] },
      { heading: 'Les clés, les secrets, et deux mondes séparés', body: [
        `Le programme parle à une banque, à un service de messages, à un partenaire. À chaque fois, il présente une clé. Celui qui a la clé peut parler en votre nom.`,
      ], preOrdered: [
        `**Aucune clé dans le code,** ni dans un message, ni dans une capture d’écran. Un coffre prévu pour cela, avec la liste de ceux qui l’ouvrent.`,
        `**Une clé se change sans arrêter le service,** et on l’a déjà fait une fois, pour essayer.`,
        `**Deux mondes séparés :** l’essai et le réel. Autres clés, autre base, autre couleur d’écran, et aucun passage entre les deux.`,
        `**Aucune vraie carte, aucun vrai client dans les essais.** Des personnes inventées, des cartes d’essai fournies par le partenaire.`,
        `**Le numéro de carte ne passe pas chez vous si vous pouvez l’éviter.** Le partenaire vous remet un jeton à la place.`,
      ], after: [
        `Si des cartes sont concernées, le mot à connaître est PCI DSS. Le PCI Security Standards Council le présente comme [une base d’exigences techniques et opérationnelles conçues pour protéger les données des comptes de paiement](${L.pci}). Demandez à votre partenaire ce qui vous concerne. Pour choisir l’endroit où tournent les serveurs, voyez [où héberger son application](${L.heberger}), et pour les copies, [la restauration essayée](${L.sauvegarde}).`,
      ] },
      { heading: 'Le jour des salaires : une file, pas un écran figé', body: [
        `Un matin, tout le monde ouvre l’application en même temps. Un système peut ralentir. Il ne doit ni se tromper ni se taire.`,
      ], list: [
        `**Consulter et payer sont deux chemins.** Mille personnes qui regardent leur solde ne bloquent pas celle qui paie à la caisse.`,
        `**Les paiements attendent dans une file,** chacun avec son numéro. On ne perd pas sa place, et l’on ne passe pas deux fois.`,
        `**L’écran le dit :** « Beaucoup de demandes en ce moment. Votre paiement 417 est dans la file. Ne recommencez pas. »`,
        `**Ce qui peut attendre attend :** le relevé, la carte des boutiques, les images.`,
      ], after: [
        `**Essayez ce matin-là avant qu’il arrive,** dans le monde d’essai, avec beaucoup plus de paiements que prévu. Notez à partir de combien l’attente devient visible, et ce que lit alors la personne.`,
      ] },
      { heading: 'Le jour de la panne', body: [
        `Il y en aura une. La question est de savoir si l’on s’arrête proprement.`,
      ], preOrdered: [
        `**Fermer l’entrée.** On n’accepte plus de nouveau paiement. L’écran le dit avant que la personne tape un montant.`,
        `**Finir ce qui est en cours.** Chaque paiement déjà entré atteint un état clair, ou reste marqué « on ne sait pas encore », avec son numéro.`,
        `**Laisser voir le dernier solde connu,** avec son heure.`,
        `**Prévenir,** aux boutiques d’abord : elles ont quelqu’un devant elles.`,
        `**Compter avant de rouvrir.** Le total du registre est zéro, les paiements en attente sont listés, et une personne nommée autorise la reprise.`,
        `**Écrire ce qui s’est passé,** en mots simples, pour les clients concernés.`,
      ], after: [
        `**Faites l’exercice un matin calme.** Qui a le droit d’appuyer sur « arrêter les nouveaux paiements » ? Si la réponse met plus d’une minute à venir, c’est la première chose à écrire. Pour être averti avant vos clients, voyez [la surveillance d’une application](${L.panne}).`,
      ] },
      { heading: 'Notifications et relevé', body: [
        `Un écran verrouillé, posé sur une table, est lu par tous ceux qui passent.`,
      ], list: [
        `**Sur l’écran verrouillé :** « Un paiement a été confirmé. » Pas de solde, pas de nom de boutique, sauf si la personne le choisit.`,
        `**Dans l’application :** tout le détail, avec le numéro.`,
        `**Jamais de lien pour se connecter** dans un message, et jamais de demande de code.`,
        `**Toujours une notification** pour un nouveau téléphone, un nouveau bénéficiaire, une limite changée.`,
        `**Une notification n’est pas une preuve.** Elle peut ne pas arriver. C’est l’état affiché dans l’application qui compte.`,
      ], after: [
        `**Le relevé se télécharge,** dans un format que l’on ouvre sans vous : une ligne par mouvement, date, numéro, autre côté, montant, solde après. La personne peut le garder, le montrer, le vérifier. Pour le choix des canaux, voyez [les notifications](${L.notif}).`,
      ] },
      { heading: 'Fermer son compte, et récupérer son argent', body: [
        `Partir doit être aussi clair qu’arriver. On le construit avant l’ouverture, pas après la première demande.`,
      ], preOrdered: [
        `**L’écran montre ce qui reste :** le solde, les paiements en attente, les réclamations ouvertes.`,
        `**La personne choisit où va l’argent,** parmi les sorties ouvertes. Si aucune ne lui convient, un interlocuteur humain prend le relais.`,
        `**Elle reçoit son relevé complet,** puis la confirmation de la fermeture.`,
        `**On lui dit ce qui est effacé, ce qui est gardé, et pourquoi.** La réponse vient de votre conseil et de l’autorité, pas du développeur.`,
      ], after: [
        `Prévoyez aussi le cas d’une personne décédée et d’une famille qui écrit. Demandez à votre conseil la marche à suivre, puis préparez un accueil humain : aucun écran automatique ne convient ici.`,
      ] },
      { heading: 'Les magasins d’applications ont leurs propres règles', body: [
        `Une application d’argent est regardée de plus près. Lisez les règles le jour où vous publiez, car elles changent.`,
      ], list: [
        `**Google Play.** Sa page sur les services financiers indique que toute application qui contient des fonctions financières doit remplir [la déclaration des fonctions financières](${L.google}) dans la Play Console.`,
        `**App Store.** Les [règles d’Apple](${L.apple}) indiquent, au point 5.1.1 (ix), que les applications offrant des services dans des domaines très réglementés, dont la banque et les services financiers, devraient être soumises par l’entité légale qui fournit ces services, et non par un développeur individuel.`,
      ], after: [
        `**Le compte de publication est donc au nom de l’institution,** dès le premier jour. Aucune société de développement ne peut promettre l’acceptation. Pour la préparation, voyez [publier une application](${L.publier}).`,
      ] },
      { heading: 'L’IA : regrouper, signaler, préparer', body: [
        `Une IA lit vite et ne se lasse pas. C’est utile autour du registre. **Dans le registre, elle n’écrit rien.**`,
      ], preOrdered: [
        `**Regrouper les réclamations** qui parlent du même incident, pour qu’une personne en voie dix d’un coup.`,
        `**Chercher les écarts étranges** du soir, et les proposer en premier.`,
        `**Préparer une réponse** à un client, avec le numéro et l’état du paiement. Une personne la relit et l’envoie.`,
        `**Signaler un paiement inhabituel** à une personne, avec la raison en une phrase.`,
      ], after: [
        `Mesurez-la avec vos propres messages, en arabe, en français, en darija écrite. Gardez cent réclamations déjà triées par une personne, et comparez. Pour des données aussi personnelles, un modèle privé, sur vos serveurs ou en Europe, se discute : voyez [nos systèmes d’IA](${L.ai}), [comment choisir un modèle privé](${L.llm}) et [comment donner des limites à un agent](${L.agent}).`,
        `Et quatre interdictions, à écrire dès le départ :`,
      ], ordered: [
        `**Elle ne bloque pas seule l’argent d’une personne.** Quelqu’un décide, avec un nom.`,
        `**Elle ne décide pas sans raison lisible.** « Paiement inhabituel » ne suffit pas : inhabituel en quoi ?`,
        `**Elle ne ferme pas la porte du recours.** La personne concernée peut parler à quelqu’un.`,
        `**Elle n’écrit jamais dans le registre,** même pour corriger.`,
      ] },
      { heading: 'Faire écrire l’application par un assistant de code', body: [
        `Un assistant de code peut produire en peu de temps un écran de paiement convaincant, avec un cercle qui tourne et un solde qui baisse. C’est justement le danger : tout a l’air terminé.`,
      ], list: [
        `**Ce qu’il écrit bien avec une demande précise :** les écrans, les traductions, les exports, les outils internes, une première version des essais.`,
        `**Ce que vous devez lui donner :** la règle des deux côtés, le numéro d’intention, la liste des six états, et vos quarante incidents.`,
        `**Ce qu’il ne peut pas savoir :** la réponse de l’autorité, le comportement réel de votre partenaire quand il ne répond pas, et qui porte la perte.`,
        `**Ce qu’une personne expérimentée relit ligne par ligne :** le registre. C’est une petite partie du code, et chaque erreur y devient de l’argent.`,
      ], after: [
        `**Demandez-lui aussi d’attaquer son propre travail :** « trouve un ordre d’événements qui double un paiement ». Puis faites chercher un humain. Le chemin complet entre un prototype et une application en service est décrit [ici](${L.creeria}).`,
      ] },
      { heading: 'Plateforme prête, partenaire, ou registre à vous', body: [
        `Trois façons de construire. Le bon choix dépend de la réponse écrite de l’autorité, puis de ce que vous voulez maîtriser.`,
      ], preOrdered: [
        `**Une plateforme prête** convient si vos circuits sont ordinaires et si l’éditeur accepte de vous montrer ses essais, son export complet et sa procédure de panne. Vérifiez l’arabe, la reprise après coupure et le mot « on ne sait pas encore ».`,
        `**L’interface d’un partenaire** convient si une institution garde l’argent et tient le registre principal. Votre application montre, demande et explique. Il vous faut quand même votre propre journal, pour savoir quoi lui demander.`,
        `**Un registre à vous** se discute si l’institution, c’est vous, et si vos règles sont particulières. C’est aussi le choix qui demande le plus d’essais et une équipe qui reste.`,
      ], after: [
        `**Dans les trois cas, le client voit les mêmes six états.** Il n’a pas à savoir qui tient le livre. Vous, si.`,
      ] },
      { heading: 'Le code, les comptes, les données, et la sortie', body: [
        `Changer de prestataire avec de l’argent dans le système est délicat. On prépare la sortie avant d’entrer.`,
      ], preOrdered: [
        `**Le code,** dans un dépôt à votre nom, avec la façon de le construire.`,
        `**Le registre complet,** exportable, avec un total vérifiable par quelqu’un d’autre.`,
        `**Les comptes :** serveurs, nom de domaine, magasins d’applications, service de messages.`,
        `**Les clés,** changées le jour du départ.`,
        `**Les contrats avec les partenaires,** signés par vous, pas par votre prestataire.`,
        `**Les essais et la liste des incidents,** car ils sont la mémoire du projet.`,
        `**Une répétition de la sortie :** une autre équipe installe le système d’essai avec ce qui est écrit, et rien d’autre.`,
      ], after: [
        `**Faites écrire ces points avant de commencer, et demandez à un professionnel de relire le contrat.** Le reste du document se prépare avec [le guide du cahier des charges](${L.cahier}).`,
      ] },
      { heading: 'Dix-huit mots pour la personne technique', body: [
        `Pour préparer la réunion, une phrase par mot.`,
      ], list: [
        `**Double-entry ledger.** Le registre en partie double : chaque mouvement a deux côtés dont la somme est zéro.`,
        `**Append-only.** On ajoute des lignes, on n’en modifie aucune.`,
        `**Idempotency key.** Le numéro de l’intention, qui fait de dix envois un seul paiement.`,
        `**Atomic transaction.** Toutes les écritures ont lieu, ou aucune.`,
        `**Isolation level.** Ce qu’un paiement peut voir des autres paiements en cours.`,
        `**Row lock.** Un solde réservé à une opération pendant qu’elle le lit et l’utilise.`,
        `**Saga.** Une suite d’étapes entre plusieurs systèmes, chacune avec son étape inverse.`,
        `**Outbox.** Le message à envoyer est écrit avec le mouvement, puis envoyé, donc jamais oublié.`,
        `**Reconciliation.** La comparaison du registre et du relevé du partenaire.`,
        `**Settlement.** Le moment où l’argent passe réellement entre les institutions.`,
        `**Hold, capture.** Réserver un montant, puis le prendre.`,
        `**KYC.** Vérifier qui est la personne ; l’autorité dit ce qui est attendu.`,
        `**Tokenisation.** Remplacer un numéro sensible par un autre, inutile ailleurs.`,
        `**HSM.** Un appareil qui garde les clés et s’en sert sans les laisser sortir.`,
        `**Step-up authentication.** Une vérification de plus, pour une opération plus importante.`,
        `**Device binding.** Le lien entre un compte et un téléphone précis.`,
        `**Float, agent.** Le solde disponible d’un point de recharge, et la personne ou la boutique qui le tient.`,
        `**Chargeback.** Un paiement par carte contesté auprès de la banque, puis repris.`,
      ] },
      { heading: 'Construire par étapes, une preuve à chacune', body: [
        `Aucune durée ici. À chaque étape, une chose que vous pouvez vérifier vous-même, et une raison de vous arrêter si elle manque.`,
      ], preOrdered: [
        `**La réponse de l’autorité.** Preuve : un document écrit, qui parle de votre modèle et non d’un modèle voisin.`,
        `**Le registre seul, sans écran.** Preuve : on coupe, on double, on lance ensemble, et le total reste zéro.`,
        `**Les six états.** Preuve : la même question posée des deux côtés donne la même réponse.`,
        `**Un circuit complet dans une salle.** Preuve : recharger, payer, retirer, avec de l’argent d’essai, et le réseau coupé au milieu.`,
        `**Le compte du soir.** Preuve : un écart placé exprès est trouvé, et porte un nom.`,
        `**La perte d’un téléphone.** Preuve : le compte est arrêté depuis une boutique, puis récupéré.`,
        `**Quelques personnes, de petits montants réels,** une fois l’accord écrit obtenu et dans ses limites. Preuve : chaque réclamation a reçu une réponse.`,
        `**Une porte à la fois.** Preuve : le nombre de personnes bloquées n’augmente pas.`,
        `**Une panne jouée.** Preuve : l’arrêt, le comptage, la reprise, et le message envoyé.`,
      ], after: [
        `**L’ordre compte plus que la vitesse.** Les écrans arrivent à la troisième étape. Avant, il y a une réponse et un livre qui tombe juste. Voyez aussi [nos applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'La feuille d’une page à préparer', body: [
        `La même feuille pour l’autorité, pour votre conseil et pour toutes les entreprises que vous interrogerez.`,
      ], preOrdered: [
        `**En une phrase,** ce que la personne pourra faire, et qu’elle ne peut pas faire aujourd’hui.`,
        `**Qui garde l’argent,** et ce que l’autorité vous a répondu, avec la date.`,
        `**Le premier circuit complet :** une entrée, un usage, une sortie.`,
        `**Les cent premières personnes :** où elles sont, quel téléphone, quel réseau.`,
        `**Les limites prévues,** par paiement et par jour, et qui les a décidées.`,
        `**Le partenaire,** ce qu’il répond, et ce qu’il fait quand il ne répond pas.`,
        `**Qui regarde les écarts le soir,** et qui le remplace.`,
        `**Qui répond à une réclamation,** à quelles heures.`,
        `**Qui peut arrêter les nouveaux paiements.**`,
        `**Ce que devient l’argent si le projet s’arrête.**`,
        `**Au nom de qui** seront le code, les comptes et les données.`,
      ], after: [
        `**Une case vide n’est pas une honte.** Elle dit seulement quoi demander, et à qui.`,
      ] },
      { heading: 'Quand il vaut mieux ne pas construire', body: [
        `Dans ces cas, nous conseillons de s’arrêter, d’attendre, ou de faire plus simple.`,
      ], list: [
        `**Vous n’avez pas la réponse écrite.** Tout le reste attend.`,
        `**Un lien de paiement règle le problème.** Un solde ajouterait une responsabilité sans rien apporter.`,
        `**Personne n’est chargé des écarts du soir.** Un registre sans lecteur finit par surprendre.`,
        `**Vous n’avez pas de sortie à proposer.** Ne laissez pas entrer d’argent.`,
        `**L’idée est « comme les autres, mais avec notre logo ».** Cherchez d’abord ce qui manque aux personnes de votre quartier ou de votre réseau.`,
        `**L’équipe qui construit s’en va le jour de l’ouverture.** Un système d’argent vit tous les soirs.`,
      ], after: [
        `**Une chose à faire dès demain, sans aucun logiciel :** prenez un cahier. Notez dix paiements, chacun sur deux lignes, d’où il part et où il arrive. Faites le total. Puis demandez à quelqu’un d’en ajouter un onzième avec une erreur, et corrigez-la sans rien effacer. Vous aurez compris le registre mieux qu’avec une présentation.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de paiement en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise ou institution publie sur ses propres pages, avec la date de lecture. **Nous n’avons pas essayé leurs services, pas examiné leur sécurité, et pas vérifié lesquelles savent tenir un registre, ni quelles autorisations elles ont.** Voici où regarder.`,
      ], list: [
        `**Des portefeuilles, des transferts et des plateformes de paiement qui existent déjà :** la [fintech en Algérie](${L.fintech}).`,
        `**Encaisser en ligne sans tenir de solde :** les [solutions de paiement en ligne](${L.solutions}).`,
        `**Les applications des banques et de la poste :** les [applications bancaires](${L.banques}).`,
        `**Construire une application :** les [entreprises de développement d’application](${L.apps}).`,
        `**Construire un registre et ses outils internes :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Faire examiner le travail par d’autres yeux :** les [entreprises de cybersécurité](${L.cyber}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Le développement d’application fintech se juge sur ce qui arrive quand cela se passe mal.**`,
      ], ordered: [
        `**« Coupez le réseau au milieu d’un paiement, devant nous. Que lit chaque personne ? »**`,
        `**« Montrez les deux lignes d’un mouvement, puis sa correction. »**`,
        `**« Appuyez dix fois. Combien de paiements ? »**`,
        `**« Enlevez une protection, et montrez l’essai qui échoue. »**`,
        `**« Qui, chez nous, lira les écarts du soir, et sur quel écran ? »**`,
        `**« Que faites-vous si nous n’avons pas encore la réponse de l’autorité ? »** La bonne réponse commence par « on attend ».`,
        `**« Nous partons dans un an. Remettez-nous le registre complet, et prouvez que son total est zéro. »**`,
      ] },
      { heading: 'Symloop, et votre paiement numéro 1', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Symloop n’est ni une banque ni un service de paiement : nous écrivons le logiciel, et l’institution garde l’argent.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Le premier circuit, les six états, les essais de coupure et la réponse de l’autorité y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui répondra du risque, et demandez que l’on coupe le réseau.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec votre feuille d’une page. **Si la réponse de l’autorité n’est pas encore arrivée, dites-le dès la première ligne.** On peut préparer les questions, pas le code.`,
      ] },
      { heading: 'Douze questions sur l’application de paiement', faq: [
        { q: 'Comment créer une application de paiement ?', a: `Décrivez votre modèle par écrit à la Banque d’Algérie et attendez sa réponse. Construisez ensuite le registre seul, avec ses essais de coupure, puis un circuit complet, une entrée, un usage, une sortie, pour quelques personnes. Les autres portes s’ouvrent une par une. Les écrans viennent après le registre.` },
        { q: 'Faut-il une autorisation pour créer un portefeuille électronique en Algérie ?', a: `C’est la première question, et cette page n’y répond pas à votre place. Garder ou déplacer l’argent d’autres personnes est une activité réglementée. Demandez à la Banque d’Algérie, par écrit, ce que votre modèle exact demande, et faites relire votre lettre par votre conseil juridique.` },
        { q: 'Quelle différence entre application de paiement, portefeuille électronique et application de transfert ?', a: `Une application de paiement transmet un ordre et peut ne rien garder. Un portefeuille, ou porte-monnaie électronique, affiche un solde rempli d’avance. Une application de transfert d’argent fait passer un montant d’une personne à une autre. Une même application peut faire les trois.` },
        { q: 'Peut-elle fonctionner avec CIB et Edahabia ?', a: `Pour encaisser une vente par carte, il s’agit d’une intégration, avec sa page de paiement et ses confirmations : elle est décrite dans notre page sur [CIB et Edahabia](${L.cib}). Utiliser une carte pour recharger un solde ajoute la question de celui qui garde l’argent. Posez-la à l’autorité et au partenaire.` },
        { q: 'Que se passe-t-il si le réseau tombe pendant un paiement ?', a: `Le paiement a déjà un numéro. L’application affiche « on ne sait pas encore », le montant reste réservé, et le système demande ce qu’il est devenu, sans l’envoyer de nouveau. Dans notre exemple de quarante paiements difficiles, six protections réunies les amènent tous à une réponse juste.` },
        { q: 'Peut-on payer deux fois par erreur ?', a: `Oui, si le second appui crée une nouvelle demande. Un numéro donné avant le premier appui l’évite : dix envois du même numéro restent un seul paiement. Si un doublon passe malgré tout, il se corrige par un mouvement inverse, visible par le client, approuvé par deux personnes.` },
        { q: 'Que se passe-t-il si le téléphone est perdu ?', a: `Le solde est dans le registre, pas dans l’appareil. La personne signale la perte depuis un autre téléphone, une boutique ou un appel, et les paiements s’arrêtent. La récupération est un parcours sérieux, plus lent que la connexion. Sur le nouveau téléphone, l’institution peut prévoir des limites plus basses au début.` },
        { q: 'Une application de paiement marche-t-elle sans connexion ?', a: `Elle peut montrer le dernier solde connu avec son heure, et préparer un paiement marqué « pas encore envoyé ». Elle ne doit pas annoncer qu’un paiement est accepté. Accepter hors ligne suppose une limite écrite, décidée par l’institution qui supporte la différence.` },
        { q: 'Qui garde l’argent des utilisateurs ?', a: `C’est la question centrale de votre lettre. Écrivez le nom de l’organisme, le compte, et ce qui arrive si votre société s’arrête. Le logiciel tient le registre de ce qui appartient à chacun. Il ne remplace pas l’institution qui garde l’argent et en répond.` },
        { q: 'Une IA peut-elle créer une application de paiement ?', a: `Un assistant de code peut écrire des écrans, des exports et une partie des essais. Le registre doit être relu ligne par ligne par une personne expérimentée. Une fois l’application ouverte, une IA peut regrouper des réclamations ou signaler un paiement inhabituel. Elle ne bloque pas seule et n’écrit pas dans le registre.` },
        { q: 'Comment la tester sans argent réel ?', a: `Avec un environnement d’essai séparé, des personnes inventées et les cartes d’essai du partenaire. Coupez le réseau à chaque étape, envoyez deux fois, lancez deux achats ensemble, et vérifiez que le total du registre reste zéro. Les petits montants réels viennent après l’accord écrit.` },
        { q: 'Qui crée des applications de paiement en Algérie ?', a: `Des institutions, des sociétés de paiement et des sociétés de logiciel. Cette page renvoie vers des listes avec leurs sources, sans classer personne. Symloop, à Alger et à Sétif, construit des applications et des logiciels sur mesure. Posez les sept questions à chacune, réseau coupé.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Chaque mouvement part de quelque part et arrive quelque part, ou il n’a pas eu lieu.' },
      { after: 9, text: '« On ne sait pas encore » est une réponse honnête, à condition de dire la suite.' },
      { after: 18, text: 'Trop tôt, on cherche ce qui était seulement en retard. Trop tard, quelqu’un attend son argent.' },
    ],
    cta: { eyebrow: 'Votre premier circuit', title: 'Une entrée, un usage, une sortie : lesquels ?', body: 'Écrivez-les en trois lignes, avec la réponse de l’autorité si vous l’avez. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.cib, kind: 'Paiement', name: 'Intégrer CIB et Edahabia dans une application' },
      { href: L.caisse, kind: 'Caisse', name: 'QR code, carte et terminal : la caisse du commerce' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Travailler sans réseau, puis synchroniser' },
      { href: L.roles, kind: 'Droits', name: 'Rôles, droits et journal des actions' },
      { href: L.securiser, kind: 'Sécurité', name: 'Sécuriser une application mobile ou web' },
      { href: L.cahier, kind: 'Préparer', name: 'Le cahier des charges d’une application' },
    ] },
  },
  en: {
    kind: 'Founders, banks, institutions, shop networks · Balance, ledger, a true answer · Algeria · 2027',
    title: 'E-wallet app development in Algeria (2027): digital wallet, money transfer and the ledger behind them',
    dek: 'A circle turns, the network drops, the person presses again. Three screens tell three stories. Here is how an app keeps a balance without losing, doubling or inventing an amount, and how it tells the truth to the person who is waiting.',
    publishedAt: 'December 2026', readTime: '39 min read', author: 'Symloop', about: ['E-wallet app development', 'Digital wallet app development', 'Payment app development', 'Money transfer app', 'Mobile payment app', 'Fintech app development Algeria', 'Double-entry ledger', 'Reconciliation'],
    intro: [
      `**E-wallet app development means keeping an exact ledger, and telling the truth to a person who is waiting.** The screens come afterwards. This page has one subject: how an app moves and keeps a balance, without losing, doubling or inventing an amount.`,
      `**Before anything else: holding or moving other people’s money is a regulated activity.** Before writing a line of code, ask the [Bank of Algeria](${L.ba}), and your own legal adviser, **in writing**, what your exact model needs. This page gives no legal advice, sums up no rule, and does not say who may or may not carry out this activity.`,
      `It is written for a person who wants to launch an e-wallet, for a bank, an authorised institution or a large network that wants its own app, for a company that wants an internal balance, and for the technical lead who will have to answer for the money. **Are you only looking for a wallet to use?** See the [list of wallets and transfer apps](${L.fintech}) and the list of [banking apps](${L.banques}).`,
      `**One clarification, once only.** The pharmacy, the forty payments, the people, the amounts in dinars, the hours and all the counts are constructed examples, not measurements. No amount is a price or a commission. The official pages cited were read on 28 December 2026. Cryptocurrencies are not covered on this page.`,
    ],
    sections: [
      { heading: 'Seven in the evening, at the pharmacy', body: [
        `The scene is constructed for the example. At 7 p.m., a person pays 1,800 DA with their phone. The circle turns. The network drops. Nothing is displayed. The pharmacy sees nothing either. The person presses a second time.`,
        `Ten minutes later, the phone says “failed”. The pharmacy’s screen shows two lines. The one at head office shows one. Three screens, three stories, and a person wondering where their money is.`,
      ], after: [
        `**No screen lied. Each one said what it knew.** What was missing was one single place that decides. And one sentence was missing: “we do not know yet”.`,
        `Think of a lock on a canal. A boat is in the upper basin, in the chamber, or in the lower basin. It is never in two basins, and it never disappears. The two gates are never open at the same time. **The boat is the payment. The chamber is the wait. The book in the lock-keeper’s house is the ledger.**`,
        `Six ideas hold the whole page together. A balance is a sum of movements that are never erased. Every movement has two sides, written together. An intention to pay receives a number before the first press. “We do not know yet” is a true state, and it should be shown. A mistake is corrected by a new movement. And money that can come in but not go out is not a wallet.`,
      ] },
      { heading: 'Before the first line of code, a letter', body: [
        `The question that governs the whole project is not technical: **who holds other people’s money, and with what approval?** Only the authority can answer that for your case. Write to the Bank of Algeria, describe your model precisely, and wait for a written answer.`,
        `Three positions are possible. We describe them without saying what each one requires.`,
      ], preOrdered: [
        `**The app of an institution that is already authorised.** The institution holds the money, and the app is its counter. The institution knows its obligations and whom to talk to. Ask all the same what this new service changes.`,
        `**An app that sells something, and lets an existing payment service move the money.** In that case, you probably do not need a wallet. Read [how to connect CIB and Edahabia to an app](${L.cib}) instead.`,
        `**A closed balance, usable only in your own places:** a canteen, a campus, a club. Ask too. Do not suppose that “it is small” or “it is internal” is an answer.`,
      ], after: [
        `**The work described here is only useful once the answer is written.** Do not write code “to go faster than the answer”: the answer may change who holds the money, and so the ledger, and so everything else.`,
      ] },
      { heading: 'What your letter should describe', body: [
        `A vague question gets a vague answer. Describe your model as you would to a person who has never seen it, without sales vocabulary.`,
      ], preOrdered: [
        `**Who holds the money,** at each moment, with the name of the organisation.`,
        `**Where it sleeps at night:** in which account, in whose name.`,
        `**Who can put money in,** and by what means: shop, bank account, salary.`,
        `**Who can take money out,** and by what means.`,
        `**What it is used for:** paying in your places, paying elsewhere, sending to another person.`,
        `**In which countries** the people, the money and the servers are.`,
        `**The limits you plan,** per payment, per day and per person.`,
        `**How you know who the person is,** and what you keep about them.`,
        `**Who answers a complaint,** and how to reach them.`,
        `**What happens to the money if your company stops.**`,
      ], after: [
        `Add a drawing: boxes, arrows, and in each box the name of the person or organisation responsible. **If you cannot fill in a box, you have just found the next question to ask.** If your customers are in France and pay in euros, see also [the case of two currencies](${L.france}).`,
      ] },
      { heading: 'Payment app, digital wallet, money transfer app', body: [
        `These three terms get mixed up in conversation. To design one, you have to separate them.`,
      ], list: [
        `**A payment app** passes on an order: “pay this shop”. The money can stay in a bank account or on a card, and the app holds nothing.`,
        `**An e-wallet, or digital wallet,** shows a balance that the person has filled in advance. Somebody holds that money for them, and must be able to say at any time how much there is.`,
        `**A money transfer app** passes an amount from one person to another. It must show who will receive it, before it is sent, and what becomes of the money if that person does not collect it.`,
      ], after: [
        `One mobile payment app can do all three. **But as soon as it shows a balance, it needs a ledger.** That is the hard part of digital wallet app development, and the heart of this page.`,
        `Two neighbouring subjects have their own pages: [loyalty points](${L.fidelite}), which are not money to be given back, and [marketplace commission](${L.marketplace}).`,
      ] },
      { heading: 'Do you really need one? Three honest cases', body: [
        `Creating an e-wallet is not the natural answer to “my customers want to pay with their phone”.`,
      ], preOrdered: [
        `**A payment link or a payment page is enough.** You sell, the customer pays, and that is all. Nobody needs a balance with you. Look at the [online payment solutions](${L.solutions}).`,
        `**The app of an authorised institution.** A balance already exists, with an organisation that answers for it. The project is to show it, move it and explain it, on a small screen and a bad network.`,
        `**A closed balance.** People pay several times a week, in the same place, small amounts. The balance avoids paying at each visit. The authority’s written answer comes first, even here.`,
      ], after: [
        `**One question to help you choose: “If we had no balance tomorrow, what would the person lose?”** If the answer is “nothing”, keep the payment link.`,
      ] },
      { heading: 'A balance is not a number that you change', body: [
        `A beginner’s first instinct is a “balance” field, reduced by 1,800. The day it is wrong, nobody knows since when, or why.`,
        `**A balance is the sum of all movements since the beginning.** You never write “8,200 left”. You write “1,800 left here and arrived there”, and the balance is worked out. Here is payment 417 of the example, then its return.`,
      ], preOrdered: [
        `7:02 p.m. · payment 417 · customer’s balance: **− 1,800**`,
        `7:02 p.m. · payment 417 · pharmacy’s balance: **+ 1,800**`,
        `7:40 p.m. · return of payment 417 · pharmacy’s balance: **− 1,800**`,
        `7:40 p.m. · return of payment 417 · customer’s balance: **+ 1,800**`,
      ], after: [
        `**Every movement has two sides, written together.** It leaves somewhere and it arrives somewhere, or it did not happen. Add up the four lines: the result is zero. If the total of the whole ledger is not zero, an amount has been lost or invented.`,
        `**A mistake is not erased.** The 7:02 lines stay. The 7:40 lines correct them, and the person can read both. An eraser would hide the mistake, and the explanation with it.`,
        `Databases know how to write two lines together. The [PostgreSQL documentation](${L.pg}) uses this very example, a payment from one account to another: either all the updates happen, or none of them do. A failure in the middle must not credit one side without debiting the other.`,
      ] },
      { heading: 'A number given before the first press', body: [
        `In a theatre cloakroom, you are given a ticket with a number. You can show it three times: there is only one coat. The number stands for the coat, not for how many times you ask for it.`,
        `**An intention to pay gets its number in the same way, when the screen opens, before the first press.** “Pay 1,800 DA to this pharmacy” becomes payment 417. A hundred presses with number 417 remain a single payment. A new intention, another purchase, gets another number.`,
      ], list: [
        `**The phone keeps the number** before it sends anything. If it switches off, it finds the number again.`,
        `**The ledger accepts each number only once.** The second sending gets the answer of the first.`,
        `**The same number with a different amount is refused.** It is an error, and it must be visible.`,
        `**The customer, the shop and support see the same number,** short, and easy to read aloud.`,
      ], after: [
        `In exchanges between programs, this number is called an idempotency key. An IETF working group is writing a text about it, [The Idempotency-Key HTTP Header Field](${L.ietf}). Read on 28 December 2026, it is still a working draft, version 09, and not a standard. It describes the pharmacy exactly: a request goes out, time runs out, and the caller does not know whether it was carried out or whether it can safely be sent again.`,
      ] },
      { heading: 'An evening of bad network, six protections', body: [
        `Take forty payments from one example evening. The list is fixed, and chosen to be difficult: double presses, lost answers, phones switched off, two purchases at the same moment on a balance that covers only one, a stop between the two sides of a movement. It says nothing about how frequent these incidents are in real life.`,
        `**Six protections, six parts of the lock. Add them and remove them.** Watch four counts: right, doubled, incomplete, and unanswered for the customer. “Right” means: the correct amount, once only, or a clear refusal.`,
      ], visual: 'protections', after: [
        `With no protection at all, 12 payments are right, 19 are doubled, 7 are incomplete, and 2 customers are left without an answer. With the number and both sides written together, 20 are right, and 31,350 DA still have to be looked for by hand.`,
        `**One protection alone helps little.** “The answer already given is given again”, on its own, changes none of the four counts: without a number, the system does not know which answer to give again. The number alone takes doubled payments from 19 to 7, but 10 customers are still waiting for an answer.`,
        `Add all six: 40 right. Remove the number: 18. Remove any other one: between 35 and 37. **It is their combination that brings the errors to zero, on this list.**`,
        `And zero on forty examples is not a proof. It is the answer to forty questions that we chose ourselves. The real test is described in the next part.`,
      ] },
      { heading: 'Break it on purpose, before the customers do', body: [
        `You do not check a ledger by watching a payment succeed. You check it by interrupting it everywhere, then counting.`,
      ], preOrdered: [
        `**Cut after each step.** Stop the program after the first line is written, before the answer, during the answer. Each time: is the total of the ledger still zero?`,
        `**Send twice, ten times, at the same moment.** The same number must give one payment, and ten times the same answer.`,
        `**Start two purchases at the same moment** on a balance that covers only one. Only one goes through. The other gets a clear refusal.`,
        `**Draw incidents at random,** over a very large number of test payments, and keep every draw that found an error.`,
        `**Run the whole list again at each change of the code,** without exception.`,
        `**Have an outsider look,** somebody who did not write the program, then ask for a [security audit](${L.cyber}).`,
      ], after: [
        `**Ask to see these tests fail.** Have one protection removed in front of you: if everything stays green, the test was looking at nothing. To organise these checks before each new version, see [releasing without breaking](${L.livrer}).`,
      ] },
      { heading: '“Where is my money?”: six states, six answers', body: [
        `A payment does not only succeed or fail. In our example, it can be in one of six states. The starting balance is 10,000 DA, and the payment is 1,800 DA.`,
        `**Choose a state.** You will see where the boat is, what each side reads, whether the goods may be handed over, what the balance and the available amount show, and who acts next.`,
      ], visual: 'etats', after: [
        `**Only one state allows the goods to be handed over: “confirmed”.** The other five say “not yet”.`,
        `Look at the balance and the available amount during the wait: 10,000 and 8,200. The amount is reserved. It has not left, but it cannot be used for a second purchase. So a reservation needs an end: a time at which somebody, first a program and then a person, looks at why it is lasting.`,
        `**“We do not know yet” is an honest answer, provided it says what comes next.** The number, what will happen, when the question will be asked again, and what not to do: pay a second time. Writing “failed” when you do not know pushes the person to start again. Writing “successful” puts the shop in difficulty.`,
        `The system, for its part, **asks** what has become of payment 417. It never sends it a second time to find out.`,
      ] },
      { heading: 'What the shop sees and hears', body: [
        `At the till, there is noise and a queue. The person selling has two seconds to know whether they can hand over the goods.`,
      ], list: [
        `**A sound,** different for “received” and for “refused”, and never the same as the one on the customer’s phone.`,
        `**An amount, in large figures,** with the time.`,
        `**A first name or an initial,** enough to recognise the customer, not enough to follow them.`,
        `**The payment number,** to read aloud if there is any doubt.`,
        `**The last ten payments,** without leaving the screen.`,
      ], after: [
        `**A picture of the customer’s screen is not proof.** The proof is in the shop’s own app, which asks the ledger. Write it on the customer’s screen itself: “The shop receives its own confirmation.”`,
        `The code to scan, the card terminal and the link with sales are covered in [the page on the shop till](${L.caisse}).`,
      ] },
      { heading: 'The second code: a signed decision, not a hidden setting', body: [
        `Paying for a coffee with one gesture is pleasant. Paying for a refrigerator with one gesture is less so, above all if the phone is in somebody else’s hand. From what amount should the code be asked for again?`,
        `**Raise the water.** Sixty payments from one example month. Below the water, one gesture of 3 seconds. Above it, a code, 12 seconds. In this example, five payments without a code are allowed per day, no more. So the last count is the largest total that another person, holding the unlocked phone, could spend in one day.`,
      ], visual: 'seuil', after: [
        `At 3,000 DA, 33 payments go through with one gesture, 27 ask for the code, and the person spends 423 seconds on it in the month. In one day, 15,000 DA would be exposed. At 500 DA: 50 codes, 630 seconds, and 2,500 DA exposed. At 10,000 DA: 5 codes, 225 seconds, and 50,000 DA exposed.`,
        `**Going down from 3,000 to 1,000 costs 144 more seconds in the month, and takes 10,000 DA off the risk of one day.** The figure does not say what to choose. It shows what is being exchanged.`,
      ], ordered: [
        `**The institution decides,** with the person who answers for risk. They sign and date it.`,
        `**The user sees the limit,** in plain words.`,
        `**They can lower it for themselves,** at once. Raising it again asks for the code, and a delay if the institution provides for one.`,
        `**Some actions always ask for the code:** a new recipient, a withdrawal, a change of phone.`,
      ] },
      { heading: 'The phone that is lost, changed or lent', body: [
        `A phone gets lost, breaks, is lent to a child. In the app, it works like a key. So plan for the day when it is no longer in the right hand.`,
      ], preOrdered: [
        `**Opening the app.** A code that belongs to the app, or a fingerprint. The fingerprint unlocks something on this phone; it does not replace everything.`,
        `**Paying.** A second check for what matters. The OWASP mobile security standard makes it a requirement: [the app secures sensitive operations with additional authentication](${L.masvs}).`,
        `**Reporting the loss.** From another phone, a shop or a call. One single action stops the payments. The balance stays in the ledger, not in the device.`,
        `**Getting access back.** It is a serious process, slower than signing in, and that is normal.`,
        `**Starting again gently.** On a new phone, lower limits for a while, for example. Here too the institution decides, and the screen explains it.`,
      ], after: [
        `In the United States, NIST publishes [guidelines on authentication](${L.nist}). They say that recovering an account is in general less convenient than signing in, that it may involve a long wait, and that it always causes a notification. And that a lost means of signing in should, as a general rule, be treated as compromised. **It is a good starting point for writing your own process.**`,
        `For the code sent by message, its limits and its alternatives, see [signing in with a code](${L.otp}). For the rest of the protection, see [securing an app](${L.securiser}).`,
      ] },
      { heading: 'Before sending, show who receives', body: [
        `A transfer is quick, and hard to take back. Everything is decided on the screen just before it. A person who is in a hurry, worried, on the phone with somebody insistent, must be able to stop there.`,
      ], list: [
        `**The name of the person who receives,** sent back by the ledger, and not copied from what was typed.`,
        `**“This is your first transfer to this person.”** In full words, with time to read it again.`,
        `**The amount in figures and in words,** above all when it is large.`,
        `**“Nobody from our team will ask for your code.”** Shown where the code is typed, not in a help page.`,
        `**A payment and a request for money do not look alike.** To receive a refund, you never type your code. The screen says so.`,
        `**An “I am not sure” button,** which pauses without losing anything.`,
      ], after: [
        `**A person who was deceived was not careless.** They were facing somebody who does this as an occupation. The help they get must be simple: a number, a person, what can still be done, what cannot be promised. Ask your adviser and the authority what you must do in that case.`,
        `For false changes of bank details between companies, see [checking through a second channel](${L.piratage}).`,
      ] },
      { heading: 'In, use, out', body: [
        `Topping up and paying come to mind first. The thirty people in the example need more: a way to put money in, at least one use, and a way to take it out. They do not all have the same one.`,
        `**Eight doors. Open, close, and look for who can go all the way round.** At the start, six doors are open: all the ways in and all the uses.`,
      ], visual: 'portes', after: [
        `Six doors open, and nobody goes all the way round. The money of all 30 people comes in, and cannot go out. Yet the launch would look complete.`,
        `Close everything, then open three doors: top up at a shop, pay in shops, withdraw at a shop. 8 people go all the way round, 3 are stuck, 3 come in with no use, and 16 stay outside. **For those 8 people, three well-chosen doors are better than six doors with no way out.**`,
        `That leaves the 3 people who are stuck. The right screen speaks to them before they top up: “Your money can be withdrawn at a shop, not yet to a bank account.” **Money that can come in but not go out is not a wallet. It is a trap, even with no bad intention.**`,
        `So open one complete circuit for a few people, before opening a wide half for everybody.`,
      ] },
      { heading: 'The top-up point has a balance too', body: [
        `A shop that tops up customers takes in banknotes and gives up balance. A shop that handles withdrawals gives out banknotes and takes in balance. **In both cases, it can run out of one or the other.**`,
      ], preOrdered: [
        `**The point sees two numbers:** what it still has to give, and what it has declared in the till.`,
        `**A warning before the end,** at a level it chooses, not while a customer is waiting.`,
        `**A known way to refill,** with a named contact.`,
        `**On the map, a point with no balance is marked “no top-up right now”.** Nobody travels for nothing.`,
        `**An operation interrupted at the counter follows the same rule as the others:** one number, two sides, and a state shown to both people.`,
      ], after: [
        `Before opening twenty points, spend a whole day in a single one. How many banknotes are left at noon? What does the person at the counter say when the network is down? For the shop’s own till, see [the page on the shop till](${L.caisse}).`,
      ] },
      { heading: 'Screens you can read, hear and understand', body: [
        `A money app is also used by an elderly person, by somebody who reads little, by somebody with poor eyesight. These people do not need a separate, simplified version. They need everybody’s version to be clear.`,
      ], list: [
        `**Arabic and French, on an equal footing.** The language is chosen on the first screen, and changed without signing out.`,
        `**Large numbers, with their separators:** 12,500 and not 12500.`,
        `**The amount read aloud,** if the person asks, with a warning if others may hear.`,
        `**Never the colour alone.** “Refused” has a word, a shape and a sound, not just red.`,
        `**A screen reader that reads in the right order:** who receives, how much, then the button.`,
        `**One question per screen,** and a way back that sends nothing.`,
        `**Familiar words:** “the money has arrived”, not “transaction finalised”.`,
      ], after: [
        `**Say dinars clearly.** In conversation, the same amount may be spoken in centimes. The confirmation screen writes the number, the unit, then the words in full, and the person compares.`,
        `Try it with five people who had no part in the project, including one who does not like phones. Ask them to send 1,800 DA, then say nothing and watch.`,
      ] },
      { heading: 'Without a network: show, do not promise', body: [
        `A phone without a network does not know what happened elsewhere. It only knows the last thing it learned. **So it may show it, and must date it.**`,
      ], list: [
        `**To show:** the last known balance with its time, “8,200 DA, known at 7:02 p.m.”, the latest movements, the number of a payment in progress.`,
        `**To prepare:** a payment written in advance, clearly marked “not sent yet”.`,
        `**Not to promise:** “payment accepted”. Without the ledger, nobody knows whether the balance is still there.`,
      ], after: [
        `Accepting a payment offline is only possible if somebody accepts the risk. **It is for the institution to decide, with a written limit:** what amount, how many times, for how long, and who bears the difference. It is never a developer’s quiet choice. For the technique of queueing and resuming, see [working offline](${L.horsligne}).`,
      ] },
      { heading: 'The evening count', body: [
        `Every evening, two lists are placed side by side: your ledger, and the statement of the partner, a bank or a payment service. They should say the same thing. In our example, there are eighteen differences.`,
        `Fourteen of them are only late: the line arrives, and the difference disappears. Four will never disappear. On the evening itself, nothing tells them apart. **How many hours should you wait before giving the remaining ones to a person?** They take them one by one, in the order of the list, half an hour each.`,
      ], visual: 'ecarts', after: [
        `After 1 hour, 17 cases go to that person, 13 of them for nothing. The customer who has a true gap and comes last waits 9.5 hours, behind cases that would have settled by themselves. After 3 hours, 6 cases for nothing, and they wait 8 hours. After 8 hours, 2 for nothing, but they wait 11 hours. After 24 hours, none for nothing, and they wait 26 hours.`,
        `**Too early, people look for what was only late. Too late, somebody is waiting for their money.** And the four true gaps are still there: waiting repaired none of them.`,
        `In a real team, you can do better than one single hour: look first at the differences where a customer is waiting, at the largest amounts, and at those that resemble no known delay. And if the total of the ledger is not zero, you do not wait at all.`,
      ] },
      { heading: 'A complaint: a number, a state, a name', body: [
        `“My money has disappeared.” The person who writes this does not need a form with twenty boxes. The app already knows which payment it is.`,
      ], preOrdered: [
        `**They touch the payment, then “there is a problem”.** The number, the time and the state go with the request.`,
        `**They get a complaint number,** and the first name or the team in charge of it.`,
        `**They see its state:** received, being checked, answered. And the date of the next update, even if there is nothing new.`,
        `**The person handling the case sees** both sides of the movement, the questions put to the partner and the partner’s answers, without the code or the full number.`,
        `**A correction takes two people:** one proposes the opposite movement, another approves it. Both names stay.`,
        `**The reason is written in one sentence,** which the customer can read.`,
      ], after: [
        `**Nobody “puts a balance right” by hand.** There is no screen for that, not even for the management. There is a screen for adding a movement, with a reason and two signatures.`,
      ] },
      { heading: 'Who in your team can see what', body: [
        `A balance tells the story of a life: a salary, a pharmacy, a debt. A colleague’s curiosity is a problem, even when they take nothing.`,
      ], list: [
        `**Support** searches by payment number, and sees a masked phone number.`,
        `**Accounting** sees totals and differences, not a person’s habits.`,
        `**The technical team** works on invented data. Access to the real system is rare, requested, and limited in time.`,
        `**The management** sees trends, and opens a case like everybody else, with a reason.`,
        `**Every viewing leaves a trace,** including the administrator’s.`,
      ], after: [
        `**Ask for a demo with three different accounts,** open side by side. The general principles are in [access rights and the action log](${L.roles}).`,
      ] },
      { heading: 'Keys, secrets, and two separate worlds', body: [
        `The program talks to a bank, to a message service, to a partner. Each time, it presents a key. Whoever has the key can speak in your name.`,
      ], preOrdered: [
        `**No key in the code,** in a message or in a screenshot. A vault made for this, with the list of those who can open it.`,
        `**A key can be changed without stopping the service,** and it has already been done once, to try.`,
        `**Two separate worlds:** test and real. Different keys, a different database, a different screen colour, and no passage between them.`,
        `**No real card and no real customer in tests.** Invented people, and test cards supplied by the partner.`,
        `**The card number does not pass through you if you can avoid it.** The partner gives you a token instead.`,
      ], after: [
        `If cards are involved, the name to know is PCI DSS. The PCI Security Standards Council presents it as [a baseline of technical and operational requirements designed to protect payment account data](${L.pci}). Ask your partner which part concerns you. To choose where the servers run, see [where to host your app](${L.heberger}), and for backups, [a restore that has been tried](${L.sauvegarde}).`,
      ] },
      { heading: 'Payday: a queue, not a frozen screen', body: [
        `One morning, everybody opens the app at the same time. A system may slow down. It must neither make mistakes nor go silent.`,
      ], list: [
        `**Looking and paying are two separate paths.** A thousand people checking their balance do not block the one who is paying at the till.`,
        `**Payments wait in a queue,** each with its number. Nobody loses their place, and nobody goes through twice.`,
        `**The screen says so:** “Many requests right now. Your payment 417 is in the queue. Do not start again.”`,
        `**What can wait, waits:** the statement, the map of shops, the images.`,
      ], after: [
        `**Rehearse that morning before it comes,** in the test world, with far more payments than planned. Note from what number the wait becomes visible, and what the person reads at that point.`,
      ] },
      { heading: 'The day of a breakdown', body: [
        `There will be one. The question is whether you stop cleanly.`,
      ], preOrdered: [
        `**Close the entrance.** No new payment is accepted. The screen says so before the person types an amount.`,
        `**Finish what is in progress.** Every payment that has already entered reaches a clear state, or stays marked “we do not know yet”, with its number.`,
        `**Leave the last known balance visible,** with its time.`,
        `**Tell people,** the shops first: they have somebody in front of them.`,
        `**Count before reopening.** The total of the ledger is zero, waiting payments are listed, and a named person authorises the restart.`,
        `**Write what happened,** in plain words, for the customers concerned.`,
      ], after: [
        `**Practise it on a quiet morning.** Who has the right to press “stop new payments”? If the answer takes more than a minute, it is the first thing to write down. To be warned before your customers are, see [monitoring an app](${L.panne}).`,
      ] },
      { heading: 'Notifications and statement', body: [
        `A locked screen lying on a table is read by everybody who walks past.`,
      ], list: [
        `**On the locked screen:** “A payment has been confirmed.” No balance, no shop name, unless the person chooses it.`,
        `**In the app:** all the details, with the number.`,
        `**Never a sign-in link** in a message, and never a request for the code.`,
        `**Always a notification** for a new phone, a new recipient, a changed limit.`,
        `**A notification is not proof.** It may never arrive. The state in the app is what counts.`,
      ], after: [
        `**The statement can be downloaded,** in a format that opens without you: one line per movement, date, number, other side, amount, balance afterwards. The person can keep it, show it, check it. To choose the channels, see [notifications](${L.notif}).`,
      ] },
      { heading: 'Closing an account, and getting your money back', body: [
        `Leaving should be as clear as arriving. Build it before the opening, not after the first request.`,
      ], preOrdered: [
        `**The screen shows what is left:** the balance, the waiting payments, the open complaints.`,
        `**The person chooses where the money goes,** among the open ways out. If none suits them, a human being takes over.`,
        `**They get their full statement,** then the confirmation that the account is closed.`,
        `**They are told what is deleted, what is kept, and why.** The answer comes from your adviser and the authority, not from the developer.`,
      ], after: [
        `Plan as well for a person who has died and a family that writes to you. Ask your adviser what procedure to follow, then have a person ready to answer: no automatic screen is right here.`,
      ] },
      { heading: 'The app stores have their own rules', body: [
        `A money app is looked at more closely. Read the rules on the day you publish, because they change.`,
      ], list: [
        `**Google Play.** Its page on financial services says that any app containing financial features must complete [the financial features declaration](${L.google}) in Play Console.`,
        `**App Store.** [Apple’s guidelines](${L.apple}) say, in point 5.1.1 (ix), that apps providing services in highly regulated fields, including banking and financial services, should be submitted by the legal entity that provides the services, and not by an individual developer.`,
      ], after: [
        `**So the publishing account is in the institution’s name,** from the first day. No software company can promise acceptance. To prepare, see [publishing an app](${L.publier}).`,
      ] },
      { heading: 'AI: group, flag, prepare', body: [
        `An AI reads fast and does not tire. That is useful around the ledger. **In the ledger, it writes nothing.**`,
      ], preOrdered: [
        `**Group the complaints** that are about the same incident, so that a person sees ten of them at once.`,
        `**Look for odd differences** in the evening count, and put them forward first.`,
        `**Prepare an answer** to a customer, with the payment’s number and state. A person reads it over and sends it.`,
        `**Flag an unusual payment** to a person, with the reason in one sentence.`,
      ], after: [
        `Measure it with your own messages, in Arabic, in French, in written Darja. Keep a hundred complaints already sorted by a person, and compare. For data this personal, a private model, on your servers or in Europe, is worth discussing: see [our AI systems](${L.ai}), [how to choose a private model](${L.llm}) and [how to set limits for an agent](${L.agent}).`,
        `And four prohibitions, to write down from the start:`,
      ], ordered: [
        `**It does not block a person’s money on its own.** Somebody decides, with a name.`,
        `**It does not decide without a readable reason.** “Unusual payment” is not enough: unusual in what way?`,
        `**It does not close the door to an appeal.** The person concerned can talk to somebody.`,
        `**It never writes in the ledger,** not even to correct it.`,
      ] },
      { heading: 'Having the app written by a coding assistant', body: [
        `A coding assistant can quickly produce a convincing payment screen, with a circle that turns and a balance that goes down. That is exactly the danger: everything looks finished.`,
      ], list: [
        `**What it writes well from a precise request:** screens, translations, exports, internal tools, a first version of the tests.`,
        `**What you must give it:** the rule of the two sides, the intention number, the list of six states, and your forty incidents.`,
        `**What it cannot know:** the authority’s answer, how your partner really behaves when it does not reply, and who bears the loss.`,
        `**What an experienced person reads line by line:** the ledger. It is a small part of the code, and every error in it becomes money.`,
      ], after: [
        `**Ask it to attack its own work too:** “find an order of events that doubles a payment”. Then have a human search. The full path between a prototype and an app in service is described [here](${L.creeria}).`,
      ] },
      { heading: 'Ready-made platform, partner, or your own ledger', body: [
        `Three ways to build. The right choice depends on the authority’s written answer, then on what you want to control.`,
      ], preOrdered: [
        `**A ready-made platform** suits you if your circuits are ordinary and if the vendor agrees to show you its tests, its full export and its breakdown procedure. Check the Arabic, how it resumes after a cut, and the words “we do not know yet”.`,
        `**A partner’s API** suits you if an institution holds the money and keeps the main ledger. Your app shows, asks and explains. You still need your own log, so that you know what to ask the partner.`,
        `**Your own ledger** is worth discussing if you are the institution, and if your rules are particular. It is also the choice that demands the most testing and a team that stays.`,
      ], after: [
        `**In all three cases, the customer sees the same six states.** They do not need to know who keeps the book. You do.`,
      ] },
      { heading: 'The code, the accounts, the data, and the way out', body: [
        `Changing supplier with money in the system is delicate. Prepare the way out before going in.`,
      ], preOrdered: [
        `**The code,** in a repository in your name, with instructions for building it.`,
        `**The complete ledger,** exportable, with a total that somebody else can check.`,
        `**The accounts:** servers, domain name, app stores, message service.`,
        `**The keys,** changed on the day of departure.`,
        `**The contracts with partners,** signed by you, not by your supplier.`,
        `**The tests and the list of incidents,** because they are the memory of the project.`,
        `**A rehearsal of the exit:** another team installs the test system with what is written down, and nothing else.`,
      ], after: [
        `**Have these points written down before you start, and ask a professional to read the contract.** The rest of the document can be prepared with [the guide to the specification](${L.cahier}).`,
      ] },
      { heading: 'Eighteen terms for the technical reader', body: [
        `To prepare for the meeting, one sentence per term.`,
      ], list: [
        `**Double-entry ledger.** Every movement has two sides that add up to zero.`,
        `**Append-only.** Lines are added, and none is ever changed.`,
        `**Idempotency key.** The number of the intention, which turns ten sendings into one payment.`,
        `**Atomic transaction.** All the lines are written, or none.`,
        `**Isolation level.** What one payment can see of the other payments in progress.`,
        `**Row lock.** A balance kept for one operation while that operation reads and uses it.`,
        `**Saga.** A series of steps across several systems, each with its opposite step.`,
        `**Outbox.** The message to send is written with the movement, then sent, so it is never forgotten.`,
        `**Reconciliation.** Comparing the ledger with the partner’s statement.`,
        `**Settlement.** The moment when money really passes between institutions.`,
        `**Hold, capture.** Reserving an amount, then taking it.`,
        `**KYC.** Checking who the person is; the authority says what is expected.`,
        `**Tokenisation.** Replacing a sensitive number with another, useless elsewhere.`,
        `**HSM.** A device that keeps keys and uses them without letting them out.`,
        `**Step-up authentication.** One more check, for a more important operation.`,
        `**Device binding.** The link between an account and one particular phone.`,
        `**Float, agent.** The balance a top-up point has available, and the person or shop that runs it.`,
        `**Chargeback.** A card payment disputed with the bank, then taken back.`,
      ] },
      { heading: 'Building in steps, with a proof at each one', body: [
        `No durations here. At each step, one thing that you can check yourself, and a reason to stop if it is missing.`,
      ], preOrdered: [
        `**The authority’s answer.** Proof: a written document, about your model and not a similar one.`,
        `**The ledger alone, with no screen.** Proof: you cut, you double, you start several at once, and the total stays zero.`,
        `**The six states.** Proof: the same question asked on both sides gets the same answer.`,
        `**One complete circuit in a room.** Proof: top up, pay, withdraw, with test money, and the network cut in the middle.`,
        `**The evening count.** Proof: a difference planted on purpose is found, and has a name against it.`,
        `**The loss of a phone.** Proof: the account is stopped from a shop, then recovered.`,
        `**A few people, with small real amounts,** once the written approval has been obtained, and within its limits. Proof: every complaint got an answer.`,
        `**One door at a time.** Proof: the number of people who are stuck does not rise.`,
        `**A rehearsed breakdown.** Proof: the stop, the count, the restart, and the message sent.`,
      ], after: [
        `**The order matters more than the speed.** Screens arrive at the third step. Before that, there is an answer and a book that balances. See also [our mobile apps](${L.mobile}).`,
      ] },
      { heading: 'The one-page sheet to prepare', body: [
        `The same sheet for the authority, for your adviser and for every company you question.`,
      ], preOrdered: [
        `**In one sentence,** what the person will be able to do, and cannot do today.`,
        `**Who holds the money,** and what the authority answered, with the date.`,
        `**The first complete circuit:** one way in, one use, one way out.`,
        `**The first hundred people:** where they are, which phone, which network.`,
        `**The planned limits,** per payment and per day, and who decided them.`,
        `**The partner,** what it answers, and what it does when it does not answer.`,
        `**Who looks at the differences in the evening,** and who stands in for them.`,
        `**Who answers a complaint,** and at what hours.`,
        `**Who can stop new payments.**`,
        `**What becomes of the money if the project stops.**`,
        `**In whose name** the code, the accounts and the data will be.`,
      ], after: [
        `**An empty box is nothing to be ashamed of.** It only says what to ask, and whom.`,
      ] },
      { heading: 'When it is better not to build', body: [
        `In these cases, our advice is to stop, to wait, or to do something simpler.`,
      ], list: [
        `**You do not have the written answer.** Everything else waits.`,
        `**A payment link solves the problem.** A balance would add a responsibility and bring nothing.`,
        `**Nobody is in charge of the evening differences.** A ledger with no reader ends in a surprise.`,
        `**You have no way out to offer.** Do not let money in.`,
        `**The idea is “like the others, but with our logo”.** First look for what is missing for the people of your neighbourhood or your network.`,
        `**The team that builds leaves on opening day.** A money system has work to do every evening.`,
      ], after: [
        `**One thing to do tomorrow, without any software:** take a notebook. Write down ten payments, each on two lines, where it leaves from and where it arrives. Add up the total. Then ask somebody to add an eleventh with a mistake in it, and correct it without erasing anything. You will have understood the ledger better than from any presentation.`,
      ] },
      { heading: 'The best companies for e-wallet app development in Algeria', body: [
        `This page ranks nobody. Our lists report what each company or institution publishes on its own pages, with the date we read it. **We have not tried their services, not examined their security, and not checked which ones know how to keep a ledger, or what authorisations they hold.** Here is where to look.`,
      ], list: [
        `**Wallets, transfers and payment platforms that already exist:** [fintech in Algeria](${L.fintech}).`,
        `**Taking payments online without keeping a balance:** the [online payment solutions](${L.solutions}).`,
        `**The apps of the banks and the post office:** the [banking apps](${L.banques}).`,
        `**Building an app:** the [app development companies](${L.apps}).`,
        `**Building a ledger and its internal tools:** [custom software development](${L.sm}).`,
        `**Having the work examined by other eyes:** the [cybersecurity companies](${L.cyber}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **Payment app development is judged by what happens when things go wrong.**`,
      ], ordered: [
        `**“Cut the network in the middle of a payment, in front of us. What does each person read?”**`,
        `**“Show us the two lines of a movement, then its correction.”**`,
        `**“Press ten times. How many payments?”**`,
        `**“Remove a protection, and show us the test that fails.”**`,
        `**“Who, on our side, will read the evening differences, and on which screen?”**`,
        `**“What do you do if we do not have the authority’s answer yet?”** The right answer starts with “we wait”.`,
        `**“We are leaving in a year. Hand us the complete ledger, and prove that its total is zero.”**`,
      ] },
      { heading: 'Symloop, and your first payment', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **Symloop is neither a bank nor a payment service: we write the software, and the institution holds the money.**`,
        `Four points to know before writing to us.`,
      ], list: [
        `**A written scope before starting.** The first circuit, the six states, the tests with the network cut and the authority’s answer have their place in it. If a point matters to you, ask for it to be included.`,
        `**A demo every two weeks.** Come with the person who will answer for risk, and ask for the network to be cut.`,
        `**The code and the accounts in the client’s name.** For any other rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with your one-page sheet. **If the authority’s answer has not arrived yet, say so in the first line.** The questions can be prepared, not the code.`,
      ] },
      { heading: 'Twelve questions about payment apps', faq: [
        { q: 'How do you create a payment app?', a: `Describe your model in writing to the Bank of Algeria and wait for its answer. Then build the ledger alone, with its interruption tests, then one complete circuit, one way in, one use, one way out, for a few people. The other doors open one by one. The screens come after the ledger.` },
        { q: 'Is an authorisation needed to create an e-wallet in Algeria?', a: `It is the first question, and this page does not answer it for you. Holding or moving other people’s money is a regulated activity. Ask the Bank of Algeria, in writing, what your exact model needs, and have your legal adviser read your letter.` },
        { q: 'What is the difference between a payment app, an e-wallet and a money transfer app?', a: `A payment app passes on an order and may hold nothing. An e-wallet, or digital wallet, shows a balance filled in advance. A money transfer app passes an amount from one person to another. A single app can do all three.` },
        { q: 'Can it work with CIB and Edahabia?', a: `To take payment for a sale by card, it is an integration, with its payment page and its confirmations: it is described in our page on [CIB and Edahabia](${L.cib}). Using a card to top up a balance adds the question of who holds the money. Put it to the authority and to the partner.` },
        { q: 'What happens if the network drops during a payment?', a: `The payment already has a number. The app shows “we do not know yet”, the amount stays reserved, and the system asks what has become of it, without sending it again. In our example of forty difficult payments, six protections together bring all of them to a right answer.` },
        { q: 'Can you pay twice by mistake?', a: `Yes, if the second press creates a new request. A number given before the first press avoids it: ten sendings of the same number remain one payment. If a duplicate gets through all the same, it is corrected by an opposite movement, visible to the customer, approved by two people.` },
        { q: 'What happens if the phone is lost?', a: `The balance is in the ledger, not in the device. The person reports the loss from another phone, a shop or a call, and payments stop. Recovery is a serious process, slower than signing in. On the new phone, the institution may set lower limits at first.` },
        { q: 'Does a payment app work without a connection?', a: `It can show the last known balance with its time, and prepare a payment marked “not sent yet”. It must not announce that a payment is accepted. Accepting offline requires a written limit, decided by the institution that bears the difference.` },
        { q: 'Who holds the users’ money?', a: `It is the central question of your letter. Write the name of the organisation, the account, and what happens if your company stops. The software keeps the ledger of what belongs to each person. It does not replace the institution that holds the money and answers for it.` },
        { q: 'Can AI create a payment app?', a: `A coding assistant can write screens, exports and part of the tests. The ledger must be read line by line by an experienced person. Once the app is open, an AI can group complaints or flag an unusual payment. It does not block anything alone, and does not write in the ledger.` },
        { q: 'How do you test it without real money?', a: `With a separate test environment, invented people and the partner’s test cards. Cut the network at each step, send twice, start two purchases together, and check that the total of the ledger stays zero. Small real amounts come after the written approval.` },
        { q: 'Who builds payment apps in Algeria?', a: `Institutions, payment companies and software companies. This page points to lists with their sources, and ranks nobody. Symloop, in Algiers and Sétif, builds apps and custom software. Put the seven questions to each one, with the network cut.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Every movement leaves somewhere and arrives somewhere, or it did not happen.' },
      { after: 9, text: '“We do not know yet” is an honest answer, provided it says what comes next.' },
      { after: 18, text: 'Too early, people look for what was only late. Too late, somebody is waiting for their money.' },
    ],
    cta: { eyebrow: 'Your first circuit', title: 'One way in, one use, one way out: which ones?', body: 'Write them in three lines, with the authority’s answer if you have it. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.cib, kind: 'Payment', name: 'Connecting CIB and Edahabia to an app' },
      { href: L.caisse, kind: 'Till', name: 'QR code, card and terminal: the shop till' },
      { href: L.horsligne, kind: 'Offline', name: 'Working without a network, then syncing' },
      { href: L.roles, kind: 'Rights', name: 'Roles, access rights and the action log' },
      { href: L.securiser, kind: 'Security', name: 'Securing a mobile or web app' },
      { href: L.cahier, kind: 'Prepare', name: 'The specification for an app' },
    ] },
  },
  ar: {
    kind: 'مؤسسو مشاريع وبنوك ومؤسسات وشبكات متاجر · الرصيد والسجل والجواب الصادق · الجزائر · 2027',
    title: 'إنشاء تطبيق دفع إلكتروني في الجزائر (2027): محفظة إلكترونية وتحويل الأموال والسجل الذي يحفظ الرصيد',
    dek: 'تدور الدائرة، وتنقطع الشبكة، فيضغط الشخص مرة أخرى. ثلاث شاشات تروي ثلاث قصص. إليك كيف يحفظ التطبيق رصيداً دون أن يضيّع مبلغاً أو يكرّره أو يختلقه، وكيف يقول الحقيقة لمن ينتظر.',
    publishedAt: 'ديسمبر 2026', readTime: '39 دقيقة قراءة', author: 'Symloop', about: ['إنشاء تطبيق دفع إلكتروني', 'محفظة إلكترونية', 'تطبيق تحويل الأموال', 'تطبيق دفع عبر الهاتف', 'تطوير تطبيقات التكنولوجيا المالية', 'السجل ذو القيد المزدوج', 'المطابقة', 'تطبيقات الدفع في الجزائر'],
    intro: [
      `**إنشاء تطبيق دفع إلكتروني يعني مسك سجل صحيح، وقول الحقيقة لشخص ينتظر.** أما الشاشات فتأتي بعد ذلك. لهذه الصفحة موضوع واحد: كيف ينقل التطبيق رصيداً ويحفظه، دون أن يضيّع مبلغاً أو يكرّره أو يختلقه.`,
      `**قبل كل شيء: حفظ أموال الآخرين أو نقلها نشاط منظَّم.** قبل كتابة أي سطر من البرنامج، اسأل [بنك الجزائر](${L.ba}) ومستشارك القانوني **كتابياً** عمّا يحتاج إليه نموذجك بالضبط. لا تقدّم هذه الصفحة أي استشارة قانونية، ولا تلخّص أي قاعدة، ولا تقول من يستطيع أن يمارس هذا النشاط ومن لا يستطيع.`,
      `كُتبت لمن يريد إطلاق محفظة إلكترونية، ولبنك أو مؤسسة معتمدة أو شبكة كبيرة تريد تطبيقها الخاص، ولشركة تريد رصيداً داخلياً، وللمسؤول التقني الذي سيُسأل عن المال. **هل تبحث فقط عن محفظة تستعملها؟** اطّلع على [قائمة المحافظ وتطبيقات التحويل](${L.fintech}) وعلى قائمة [التطبيقات البنكية](${L.banques}).`,
      `**توضيح واحد، مرة واحدة.** الصيدلية والدفعات الأربعون والأشخاص والمبالغ بالدينار والساعات وكل الأعداد أمثلة مركّبة، وليست قياسات. ولا يمثّل أي مبلغ سعراً ولا عمولة. قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026. ولا تتناول هذه الصفحة العملات المشفّرة.`,
    ],
    sections: [
      { heading: 'السابعة مساءً، في الصيدلية', body: [
        `المشهد مركّب من أجل المثال. على الساعة السابعة مساءً، يدفع شخص 1 800 دينار بهاتفه. تدور الدائرة. تنقطع الشبكة. لا يظهر شيء. ولا ترى الصيدلية شيئاً أيضاً. فيضغط الشخص مرة ثانية.`,
        `بعد عشر دقائق، يعرض الهاتف كلمة «فشل». وتعرض شاشة الصيدلية سطرين. وتعرض شاشة المقر سطراً واحداً. ثلاث شاشات، وثلاث قصص، وشخص يتساءل أين ماله.`,
      ], after: [
        `**لم تكذب أي شاشة. قالت كل واحدة ما تعرفه.** كان ينقص مكان واحد يقرّر. وكانت تنقص جملة: «لا نعرف بعد».`,
        `تخيّل هويساً على قناة مائية. القارب في الحوض الأعلى، أو في الحجرة، أو في الحوض الأسفل. لا يكون أبداً في حوضين، ولا يختفي أبداً. ولا تُفتح البوابتان في الوقت نفسه. **القارب هو الدفعة. والحجرة هي الانتظار. والدفتر في بيت حارس الهويس هو السجل.**`,
        `ست أفكار تحمل الصفحة كلها. الرصيد مجموع حركات لا تُمحى أبداً. لكل حركة جانبان يُكتبان معاً. نية الدفع تأخذ رقماً قبل الضغطة الأولى. «لا نعرف بعد» حالة صادقة، ويجب أن تظهر. الخطأ يُصحَّح بحركة جديدة. والمال الذي يدخل ولا يستطيع أن يخرج ليس محفظة.`,
      ] },
      { heading: 'قبل أول سطر من البرنامج، رسالة', body: [
        `السؤال الذي يحكم المشروع كله ليس تقنياً: **من يحفظ أموال الآخرين، وبأي موافقة؟** السلطة وحدها تستطيع أن تجيب عنه في حالتك. اكتب إلى بنك الجزائر، وصف نموذجك بدقة، وانتظر جواباً مكتوباً.`,
        `هناك ثلاث وضعيات ممكنة. نصفها دون أن نقول ما تتطلبه كل واحدة.`,
      ], preOrdered: [
        `**تطبيق مؤسسة معتمدة من قبل.** المؤسسة تحفظ المال، والتطبيق شبّاكها. وهي تعرف التزاماتها ومن تخاطب. ومع ذلك، اسأل عمّا تغيّره هذه الخدمة الجديدة.`,
        `**تطبيق يبيع شيئاً، ويترك خدمة دفع قائمة تنقل المال.** في هذه الحالة، أغلب الظن أنك لا تحتاج إلى محفظة. اقرأ بدلاً من ذلك [كيف تربط CIB والذهبية بتطبيق](${L.cib}).`,
        `**رصيد مغلق، لا يُستعمل إلا عندك:** مطعم مؤسسة، أو حرم جامعي، أو نادٍ. اسأل أيضاً. ولا تفترض أن عبارة «المشروع صغير» أو «الأمر داخلي» جواب كافٍ.`,
      ], after: [
        `**لا يفيد العمل الموصوف هنا إلا بعد وصول الجواب المكتوب.** لا تكتب البرنامج «لتسبق الجواب»: فقد يغيّر الجواب من يحفظ المال، فيغيّر السجل، ثم يغيّر كل ما عداه.`,
      ] },
      { heading: 'ما يجب أن تصفه رسالتك', body: [
        `السؤال الغامض يلقى جواباً غامضاً. صف نموذجك كما تصفه لشخص لم يره قط، دون كلمات البيع.`,
      ], preOrdered: [
        `**من يحفظ المال** في كل لحظة، مع اسم الهيئة.`,
        `**أين يبيت المال ليلاً:** في أي حساب، وباسم من.`,
        `**من يستطيع أن يضع مالاً،** وبأي وسيلة: متجر، أو حساب بنكي، أو راتب.`,
        `**من يستطيع أن يسحب مالاً،** وبأي وسيلة.`,
        `**فيمَ يُستعمل:** الدفع عندك، أو الدفع في مكان آخر، أو الإرسال إلى شخص آخر.`,
        `**في أي بلدان** يوجد الأشخاص والمال والخوادم.`,
        `**الحدود التي تنويها،** لكل دفعة، ولكل يوم، ولكل شخص.`,
        `**كيف تعرف من هو الشخص،** وماذا تحتفظ به عنه.`,
        `**من يجيب عن الشكوى،** وكيف يُتصل به.`,
        `**ماذا يحدث للمال إذا توقفت شركتك.**`,
      ], after: [
        `أرفق رسماً: مربعات وأسهماً، وفي كل مربع اسم الشخص أو الهيئة المسؤولة. **إذا لم تعرف كيف تملأ مربعاً، فقد وجدت السؤال التالي الذي عليك طرحه.** وإذا كان جمهورك في فرنسا ويدفع باليورو، فاطّلع أيضاً على [حالة العملتين](${L.france}).`,
      ] },
      { heading: 'تطبيق دفع، ومحفظة إلكترونية، وتطبيق تحويل الأموال', body: [
        `تختلط هذه الكلمات الثلاث في الحديث. وعند التصميم، يجب الفصل بينها.`,
      ], list: [
        `**تطبيق الدفع** ينقل أمراً: «ادفع لهذا المتجر». يمكن أن يبقى المال في حساب بنكي أو على بطاقة، ولا يحفظ التطبيق شيئاً.`,
        `**المحفظة الإلكترونية** تعرض رصيداً ملأه الشخص مسبقاً. هناك من يحفظ له هذا المال، وعليه أن يستطيع في أي وقت أن يقول كم هو.`,
        `**تطبيق تحويل الأموال** ينقل مبلغاً من شخص إلى آخر. وعليه أن يُظهر من سيستلم، قبل الإرسال، وما مصير المال إذا لم يستلمه ذلك الشخص.`,
      ], after: [
        `يستطيع تطبيق دفع واحد على الهاتف أن يقوم بالثلاثة. **لكن ما إن يعرض رصيداً حتى يحتاج إلى سجل.** هذا هو الجزء الصعب، وهو قلب هذه الصفحة.`,
        `ولموضوعين قريبين صفحتان خاصتان: [نقاط الوفاء](${L.fidelite})، وهي ليست مالاً يُعاد، و[عمولة منصة البيع متعددة البائعين](${L.marketplace}).`,
      ] },
      { heading: 'هل تحتاج إليه حقاً؟ ثلاث حالات بصدق', body: [
        `إنشاء محفظة إلكترونية ليس الجواب الطبيعي عن عبارة «زبائني يريدون الدفع بهواتفهم».`,
      ], preOrdered: [
        `**يكفي رابط دفع أو صفحة دفع.** أنت تبيع، والزبون يدفع، وينتهي الأمر. لا يحتاج أحد إلى رصيد عندك. اطّلع على [حلول الدفع عبر الإنترنت](${L.solutions}).`,
        `**تطبيق مؤسسة معتمدة.** الرصيد موجود من قبل، وتُسأل عنه هيئة معروفة. ويتمثل المشروع في إظهاره ونقله وشرحه، على شاشة صغيرة وشبكة ضعيفة.`,
        `**رصيد مغلق.** أشخاص يدفعون عدة مرات في الأسبوع، في المكان نفسه، مبالغ صغيرة. والرصيد يغنيهم عن الدفع عند كل زيارة. ويأتي جواب السلطة المكتوب أولاً، حتى هنا.`,
      ], after: [
        `**سؤال واحد يساعدك على الاختيار: «لو لم يكن لدينا رصيد غداً، فماذا يخسر الشخص؟»** إذا كان الجواب «لا شيء»، فاكتفِ برابط الدفع.`,
      ] },
      { heading: 'الرصيد ليس رقماً نغيّره', body: [
        `أول ما يخطر ببال المبتدئ خانة اسمها «الرصيد»، ينقص منها 1 800. ويوم تصبح خاطئة، لا يعرف أحد منذ متى ولا لماذا.`,
        `**الرصيد هو مجموع كل الحركات منذ البداية.** لا نكتب أبداً «بقي 8 200». بل نكتب «خرج 1 800 من هنا ووصل إلى هناك»، ثم يُحسب الرصيد. هذه هي الدفعة 417 من المثال، ثم إعادتها.`,
      ], preOrdered: [
        `19:02 · الدفعة 417 · رصيد الزبون: **ناقص 1 800**`,
        `19:02 · الدفعة 417 · رصيد الصيدلية: **زائد 1 800**`,
        `19:40 · إعادة الدفعة 417 · رصيد الصيدلية: **ناقص 1 800**`,
        `19:40 · إعادة الدفعة 417 · رصيد الزبون: **زائد 1 800**`,
      ], after: [
        `**لكل حركة جانبان يُكتبان معاً.** تخرج من مكان وتصل إلى مكان، وإلا فهي لم تحدث. اجمع الأسطر الأربعة: النتيجة صفر. وإذا لم يكن مجموع السجل كله صفراً، فقد ضاع مبلغ أو اختُلق.`,
        `**الخطأ لا يُمحى.** تبقى أسطر الساعة 19:02. وتصحّحها أسطر الساعة 19:40، ويقرأ الشخص الاثنين. فالممحاة تخفي الخطأ، وتخفي معه تفسيره.`,
        `تعرف قواعد البيانات كيف تكتب سطرين معاً. وتأخذ [وثائق PostgreSQL](${L.pg}) هذا المثال نفسه، أي دفع مبلغ من حساب إلى آخر: إما أن تتم كل الكتابات، وإما ألا يتم أي منها. ولا يجوز لعطل في الوسط أن يزيد في جانب دون أن ينقص من الآخر.`,
      ] },
      { heading: 'رقم يُعطى قبل الضغطة الأولى', body: [
        `في حجرة إيداع المعاطف بالمسرح، تأخذ تذكرة عليها رقم. يمكنك أن تُظهرها ثلاث مرات: ليس هناك إلا معطف واحد. فالرقم يدل على المعطف، لا على عدد المرات التي تطلبه فيها.`,
        `**تأخذ نية الدفع رقمها بالطريقة نفسها، حين تُفتح الشاشة، قبل الضغطة الأولى.** تصبح عبارة «دفع 1 800 دينار لهذه الصيدلية» الدفعة 417. ومئة ضغطة بالرقم 417 تبقى دفعة واحدة. أما النية الجديدة، أي شراء آخر، فتأخذ رقماً آخر.`,
      ], list: [
        `**الهاتف يحفظ الرقم** قبل أن يرسل أي شيء. وإذا انطفأ، وجده من جديد.`,
        `**السجل لا يقبل كل رقم إلا مرة واحدة.** والإرسال الثاني يأخذ جواب الأول.`,
        `**الرقم نفسه بمبلغ مختلف يُرفض.** هذا خطأ، ويجب أن يظهر.`,
        `**الزبون والمتجر وفريق المساعدة يرون الرقم نفسه،** قصيراً، وسهل القراءة بصوت عالٍ.`,
      ], after: [
        `في التبادل بين البرامج، يُسمّى هذا الرقم مفتاح عدم التكرار (idempotency key). ويخصص له فريق عمل في IETF نصاً عنوانه [The Idempotency-Key HTTP Header Field](${L.ietf}). وعند قراءته يوم 28 ديسمبر 2026، كان لا يزال مسودة عمل، النسخة 09، وليس معياراً. وهو يصف حالة الصيدلية تماماً: يخرج طلب، وتنتهي المهلة، ولا يعرف المرسل هل نُفّذ الطلب، ولا هل يمكنه أن يعيد إرساله بأمان.`,
      ] },
      { heading: 'أمسية شبكتها ضعيفة، وست حمايات', body: [
        `لنأخذ أربعين دفعة من أمسية واحدة في المثال. القائمة ثابتة، واختيرت صعبة: ضغطات مكرّرة، وأجوبة ضائعة، وهواتف انطفأت، وعمليتا شراء في اللحظة نفسها على رصيد لا يكفي إلا لواحدة، وتوقف بين جانبي الحركة. ولا تقول القائمة شيئاً عن تكرار هذه الحوادث في الواقع.`,
        `**ست حمايات، وستة أجزاء من الهويس. أضفها وأزلها.** وانظر إلى أربعة أعداد: الصحيحة، والمكرّرة، والناقصة، والتي بقيت بلا جواب للزبون. ومعنى «الصحيحة»: المبلغ المطلوب، مرة واحدة فقط، أو رفض واضح.`,
      ], visual: 'protections', after: [
        `دون أي حماية، 12 دفعة صحيحة، و19 مكرّرة، وسبع ناقصة، ويبقى زبونان بلا جواب. ومع الرقم والجانبين المكتوبين معاً، تصبح 20 دفعة صحيحة، ويبقى 31 350 ديناراً يجب البحث عنها يدوياً.`,
        `**الحماية الواحدة وحدها تساعد قليلاً.** فحماية «الجواب السابق يُعاد كما هو»، وحدها، لا تغيّر أياً من الأعداد الأربعة: دون رقم، لا يعرف النظام أي جواب يعيده. والرقم وحده يُنزل الدفعات المكرّرة من 19 إلى سبع، لكن عشرة زبائن يبقون في انتظار الجواب.`,
        `ضع الحمايات الست: 40 دفعة صحيحة. أزل الرقم: 18. أزل أي حماية أخرى: بين 35 و37. **اجتماعها هو الذي يُنزل الأخطاء إلى الصفر، في هذه القائمة.**`,
        `والصفر على أربعين مثالاً ليس برهاناً. إنه جواب عن أربعين سؤالاً اخترناها نحن. أما الاختبار الحقيقي فهو موصوف في الجزء التالي.`,
      ] },
      { heading: 'اكسره عمداً، قبل أن يصل الزبائن', body: [
        `لا يُفحص السجل بمشاهدة دفعة ناجحة. بل يُفحص بقطع العمل في كل موضع، ثم بالعدّ.`,
      ], preOrdered: [
        `**اقطع بعد كل خطوة.** أوقف البرنامج بعد أول كتابة، وقبل الجواب، وأثناء الجواب. وفي كل مرة: هل بقي مجموع السجل صفراً؟`,
        `**أرسل مرتين، ثم عشر مرات، في اللحظة نفسها.** الرقم نفسه يجب أن يعطي دفعة واحدة، والجواب نفسه عشر مرات.`,
        `**أطلق عمليتي شراء في اللحظة نفسها** على رصيد لا يكفي إلا لواحدة. تمرّ واحدة فقط. وتلقى الأخرى رفضاً واضحاً.`,
        `**اختر الحوادث عشوائياً،** على عدد كبير جداً من دفعات الاختبار، واحتفظ بكل سحب كشف خطأ.`,
        `**أعد القائمة كلها عند كل تغيير في البرنامج،** دون استثناء.`,
        `**كلّف شخصاً من الخارج بالبحث،** لم يكتب البرنامج، ثم اطلب [تدقيقاً أمنياً](${L.cyber}).`,
      ], after: [
        `**اطلب أن ترى هذه الاختبارات تفشل.** اطلب إزالة حماية أمامك: إذا بقي كل شيء أخضر، فالاختبار لم يكن ينظر إلى شيء. ولتنظيم هذا الفحص قبل كل نسخة جديدة، اطّلع على [إصدار نسخة دون إفساد التطبيق](${L.livrer}).`,
      ] },
      { heading: '«أين مالي؟»: ست حالات، وستة أجوبة', body: [
        `الدفعة ليست ناجحة أو فاشلة فقط. ففي مثالنا، يمكن أن تكون في إحدى ست حالات. رصيد البداية 10 000 دينار، ومبلغ الدفعة 1 800 دينار.`,
        `**اختر حالة.** سترى أين القارب، وماذا يقرأ كل طرف، وهل يمكن تسليم السلعة، وماذا يُظهر الرصيد والمبلغ المتاح، ومن يتصرف بعد ذلك.`,
      ], visual: 'etats', after: [
        `**حالة واحدة تسمح بتسليم السلعة: «مؤكد».** أما الحالات الخمس الأخرى فتقول «ليس بعد».`,
        `انظر إلى الرصيد والمبلغ المتاح أثناء الانتظار: 10 000 و8 200. المبلغ محجوز. لم يخرج، لكن لا يمكن استعماله في شراء ثانٍ. ولذلك يحتاج الحجز إلى نهاية: ساعة ينظر فيها برنامج، ثم شخص، في سبب طوله.`,
        `**«لا نعرف بعد» جواب صادق، بشرط أن يذكر ما يأتي بعده.** الرقم، وما سيحدث، ومتى سنسأل من جديد، وما يجب ألا يفعله الشخص: أن يدفع مرة ثانية. فكتابة «فشل» دون علم تدفع الشخص إلى الإعادة. وكتابة «نجح» تضع المتجر في موقف صعب.`,
        `أما النظام، فهو **يسأل** عن مصير الدفعة 417. ولا يرسلها أبداً مرة ثانية ليعرف.`,
      ] },
      { heading: 'ما يراه المتجر وما يسمعه', body: [
        `عند صندوق الدفع ضجيج وطابور. وللبائع ثانيتان ليعرف هل يستطيع تسليم السلعة.`,
      ], list: [
        `**صوت** يختلف بين «وصل» و«مرفوض»، ولا يشبه أبداً صوت هاتف الزبون.`,
        `**مبلغ بأرقام كبيرة،** مع الساعة.`,
        `**اسم أول أو حرف أول،** يكفي للتعرف على الزبون، ولا يكفي لتتبّعه.`,
        `**رقم الدفعة،** ليُقرأ بصوت عالٍ عند الشك.`,
        `**آخر عشر دفعات،** دون مغادرة الشاشة.`,
      ], after: [
        `**صورة شاشة الزبون ليست دليلاً.** الدليل في تطبيق المتجر، وهو يسأل السجل. اكتب ذلك على شاشة الزبون نفسها: «يصل إلى المتجر تأكيده الخاص.»`,
        `أما الرمز الذي يُمسح، وجهاز البطاقة، والربط بالمبيعات، فهي في [صفحة صندوق المتجر](${L.caisse}).`,
      ] },
      { heading: 'طلب الرمز من جديد: قرار موقَّع، لا إعداد مخفي', body: [
        `دفع ثمن قهوة بلمسة واحدة أمر مريح. ودفع ثمن ثلاجة بلمسة واحدة أقل راحة، خصوصاً إذا كان الهاتف في يد أخرى. ابتداءً من أي مبلغ يجب طلب الرمز من جديد؟`,
        `**ارفع الماء.** ستون دفعة من شهر واحد في المثال. تحت الماء، لمسة واحدة من ثلاث ثوانٍ. وفوقه، رمز يستغرق 12 ثانية. وفي هذا المثال، يُسمح بخمس دفعات دون رمز في اليوم، لا أكثر. فالعدد الأخير إذن هو أكبر مجموع يستطيع شخص آخر، يمسك الهاتف مفتوحاً، أن ينفقه في يوم واحد.`,
      ], visual: 'seuil', after: [
        `عند 3 000 دينار، تمرّ 33 دفعة بلمسة واحدة، وتطلب 27 دفعة الرمز، ويقضي الشخص في ذلك 423 ثانية في الشهر. وفي يوم واحد، يكون 15 000 دينار معرَّضاً. وعند 500 دينار: 50 رمزاً، و630 ثانية، و2 500 دينار معرَّضة. وعند 10 000 دينار: خمسة رموز، و225 ثانية، و50 000 دينار معرَّضة.`,
        `**النزول من 3 000 إلى 1 000 يكلّف 144 ثانية إضافية في الشهر، ويزيل 10 000 دينار من خطر يوم واحد.** لا يقول الشكل ماذا تختار. بل يُظهر ما تبادله.`,
      ], ordered: [
        `**المؤسسة تقرّر،** مع الشخص المسؤول عن المخاطر. وهو يوقّع ويؤرّخ.`,
        `**المستعمل يرى الحد،** بكلمات بسيطة.`,
        `**يستطيع أن يخفضه لنفسه** فوراً. أما رفعه من جديد فيتطلب الرمز، ومهلة إذا قررت المؤسسة ذلك.`,
        `**بعض العمليات تتطلب الرمز دائماً:** مستفيد جديد، أو سحب، أو تغيير الهاتف.`,
      ] },
      { heading: 'الهاتف الضائع أو الجديد أو المُعار', body: [
        `الهاتف يضيع، وينكسر، ويُعار لطفل. وهو في التطبيق يشبه المفتاح. فيجب التفكير في اليوم الذي لا يكون فيه في اليد الصحيحة.`,
      ], preOrdered: [
        `**فتح التطبيق.** رمز خاص بالتطبيق، أو بصمة. والبصمة تفتح شيئاً على هذا الهاتف؛ ولا تعوّض كل شيء.`,
        `**الدفع.** تحقق ثانٍ لما هو مهم. ويجعل معيار OWASP لأمن تطبيقات الهاتف من ذلك مطلباً: [يحمي التطبيق العمليات الحساسة بمصادقة إضافية](${L.masvs}).`,
        `**التبليغ عن الضياع.** من هاتف آخر، أو من متجر، أو بمكالمة. خطوة واحدة توقف الدفع. ويبقى الرصيد في السجل، لا في الجهاز.`,
        `**استرجاع الدخول.** هذا مسار جدّي، أبطأ من الدخول العادي، وهذا طبيعي.`,
        `**الاستئناف بهدوء.** على هاتف جديد، حدود أدنى لبعض الوقت، على سبيل المثال. والمؤسسة هي التي تقرّر هنا أيضاً، والشاشة تشرح ذلك.`,
      ], after: [
        `ينشر NIST في الولايات المتحدة [إرشادات حول المصادقة](${L.nist}). ونقرأ فيها أن استرجاع الحساب أقل سهولة عموماً من الدخول العادي، وأنه قد يتطلب انتظاراً طويلاً، وأنه يرافقه إشعار في كل مرة. وأن وسيلة الدخول الضائعة يجب، كقاعدة عامة، أن تُعامل على أنها لم تعد آمنة. **هذه نقطة انطلاق جيدة لكتابة مسارك الخاص.**`,
        `وحول الرمز المرسل في رسالة، وحدوده وبدائله، اطّلع على [الدخول برمز](${L.otp}). وحول بقية الحماية، اطّلع على [تأمين تطبيق](${L.securiser}).`,
      ] },
      { heading: 'قبل الإرسال، أظهر من سيستلم', body: [
        `التحويل سريع، ويصعب استرجاعه. وكل شيء يُحسم في الشاشة التي تسبقه. فمن كان مستعجلاً أو قلقاً أو على الهاتف مع شخص يلحّ عليه، يجب أن يستطيع التوقف عندها.`,
      ], list: [
        `**اسم الشخص الذي سيستلم،** كما يعيده السجل، لا كما كُتب على الشاشة.`,
        `**«هذا أول تحويل منك إلى هذا الشخص.»** بعبارة كاملة، مع وقت لإعادة القراءة.`,
        `**المبلغ بالأرقام وبالحروف،** خصوصاً إذا كان كبيراً.`,
        `**«لا أحد عندنا يطلب رمزك.»** تظهر حيث يُكتب الرمز، لا في صفحة مساعدة.`,
        `**الدفع وطلب المال لا يتشابهان.** لاستلام مبلغ مُعاد، لا يُكتب الرمز أبداً. والشاشة تقول ذلك.`,
        `**زر «لست متأكداً»،** يوقف العملية مؤقتاً دون فقدان أي شيء.`,
      ], after: [
        `**الشخص الذي خُدع لم يكن مهملاً.** كان أمامه من يجعل من ذلك عمله. فيجب أن يكون الاستقبال بسيطاً: رقم، وشخص، وما يمكن فعله بعد، وما لا يمكن الوعد به. اسأل مستشارك والسلطة عمّا يجب عليك فعله في هذه الحالة.`,
        `وحول التغيير الكاذب للبيانات البنكية بين الشركات، اطّلع على [التحقق من طريق ثانٍ](${L.piratage}).`,
      ] },
      { heading: 'دخول، واستعمال، وخروج', body: [
        `أول ما نفكر فيه هو التعبئة والدفع. لكن الأشخاص الثلاثين في المثال يحتاجون إلى أكثر من ذلك: طريقة لوضع المال، واستعمال واحد على الأقل، وطريقة لإخراجه. وليست الطريقة واحدة عند الجميع.`,
        `**ثمانية أبواب. افتح وأغلق، وابحث عمّن يُكمل الدورة.** في البداية، ستة أبواب مفتوحة: كل المداخل وكل الاستعمالات.`,
      ], visual: 'portes', after: [
        `ستة أبواب مفتوحة، ولا أحد يُكمل الدورة. يدخل مال الأشخاص الثلاثين، ولا يستطيع أن يخرج. ومع ذلك يبدو الإطلاق كاملاً.`,
        `أغلق كل شيء، ثم افتح ثلاثة أبواب: التعبئة في متجر، والدفع في المتاجر، والسحب في متجر. يُكمل ثمانية أشخاص الدورة، ويعلق ثلاثة، ويدخل ثلاثة دون استعمال، ويبقى 16 شخصاً في الخارج. **بالنسبة إلى هؤلاء الثمانية، ثلاثة أبواب مختارة جيداً خير من ستة أبواب دون مخرج.**`,
        `يبقى الأشخاص الثلاثة العالقون. الشاشة الجيدة تخاطبهم قبل التعبئة: «يمكن سحب مالك في متجر، ولا يمكن بعد إرساله إلى حساب بنكي.» **المال الذي يدخل ولا يستطيع أن يخرج ليس محفظة. إنه مأزق، حتى دون نية سيئة.**`,
        `افتح إذن دورة كاملة لعدد قليل من الأشخاص، قبل أن تفتح نصفاً واسعاً للجميع.`,
      ] },
      { heading: 'لنقطة التعبئة رصيد أيضاً', body: [
        `المتجر الذي يعبّئ للزبائن يأخذ أوراقاً نقدية ويعطي رصيداً. والمتجر الذي يقوم بالسحب يعطي أوراقاً نقدية ويأخذ رصيداً. **وفي الحالتين، قد ينفد منه هذا أو ذاك.**`,
      ], preOrdered: [
        `**ترى النقطة عددين:** ما بقي لها لتعطيه، وما صرّحت به في الصندوق.`,
        `**تنبيه قبل النفاد،** عند مستوى تختاره هي، لا حين يكون زبون في الانتظار.`,
        `**طريقة معروفة للتزوّد من جديد،** مع شخص معروف الاسم تتصل به.`,
        `**على الخريطة، تظهر النقطة التي نفد رصيدها بعبارة «لا تعبئة الآن».** فلا يتنقل أحد بلا فائدة.`,
        `**العملية التي تنقطع عند المتجر تتبع القاعدة نفسها:** رقم، وجانبان، وحالة تظهر للشخصين.`,
      ], after: [
        `قبل أن تفتح عشرين نقطة، اقضِ يوماً كاملاً في نقطة واحدة. كم ورقة نقدية تبقى عند الظهر؟ وبماذا يجيب من يقف خلف الصندوق حين تغيب الشبكة؟ وحول صندوق المتجر نفسه، اطّلع على [صفحة صندوق المتجر](${L.caisse}).`,
      ] },
      { heading: 'شاشات يمكن قراءتها وسماعها وفهمها', body: [
        `تطبيق المال يستعمله أيضاً شخص مسنّ، ومن يقرأ قليلاً، ومن يرى بصعوبة. ولا يحتاج هؤلاء إلى نسخة مبسّطة على حدة. بل يحتاجون إلى أن تكون نسخة الجميع واضحة.`,
      ], list: [
        `**العربية والفرنسية على قدم المساواة.** تُختار اللغة في الشاشة الأولى، وتتغيّر دون الخروج من الحساب.`,
        `**أعداد كبيرة مع الفواصل بين الآلاف:** 12 500 وليس 12500.`,
        `**المبلغ مقروء بصوت عالٍ،** إذا طلب الشخص ذلك، مع تنبيه إذا كان غيره يستطيع أن يسمع.`,
        `**لا يكفي اللون وحده أبداً.** لكلمة «مرفوض» لفظ وشكل وصوت، لا لون أحمر فقط.`,
        `**قارئ شاشة يقرأ بالترتيب الصحيح:** من سيستلم، ثم كم، ثم الزر.`,
        `**سؤال واحد في كل شاشة،** ورجوع إلى الخلف لا يرسل شيئاً.`,
        `**كلمات مألوفة:** «وصل المال»، لا «اكتملت المعاملة».`,
      ], after: [
        `**اذكر الدينار بوضوح.** في الحديث، قد يُقال المبلغ نفسه بالسنتيم. لذلك تكتب شاشة التأكيد العدد، ثم الوحدة، ثم المبلغ كاملاً بالحروف، ويقارن الشخص.`,
        `جرّب مع خمسة أشخاص لم يشاركوا في المشروع، منهم من لا يحب الهواتف. اطلب منهم إرسال 1 800 دينار، ثم اصمت وانظر.`,
      ] },
      { heading: 'دون شبكة: أظهر، ولا تَعِد', body: [
        `الهاتف الذي لا شبكة له لا يعرف ما حدث في مكان آخر. إنه لا يعرف إلا آخر ما وصله. **فيمكنه أن يعرضه، وعليه أن يؤرّخه.**`,
      ], list: [
        `**ما يُعرض:** آخر رصيد معروف مع ساعته، «8 200 دينار، معروف على الساعة 19:02»، وآخر الحركات، ورقم دفعة جارية.`,
        `**ما يُحضَّر:** دفعة مكتوبة مسبقاً، عليها بوضوح عبارة «لم تُرسل بعد».`,
        `**ما لا يُوعد به:** «قُبلت الدفعة». فدون السجل، لا يعرف أحد هل ما زال الرصيد موجوداً.`,
      ], after: [
        `لا يمكن قبول دفعة دون اتصال إلا إذا قبِل أحد الخطر. **والمؤسسة هي التي تقرّر ذلك، بحد مكتوب:** أي مبلغ، وكم مرة، وإلى متى، ومن يتحمل الفرق. وليس ذلك أبداً اختياراً صامتاً من مطوّر. وحول تقنية طابور الإرسال والاستئناف، اطّلع على [العمل دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'حساب المساء', body: [
        `كل مساء، نضع قائمتين جنباً إلى جنب: سجلك، وكشف الشريك، وهو بنك أو خدمة دفع. والمفروض أن تقولا الشيء نفسه. وفي مثالنا، هناك 18 فرقاً.`,
        `أربعة عشر منها مجرد تأخر: يصل السطر، فيختفي الفرق. وأربعة لن تختفي أبداً. وفي المساء نفسه، لا شيء يميّز بينها. **كم ساعة ننتظر قبل أن نسلّم ما بقي إلى شخص؟** وهو يأخذها واحداً بعد الآخر، بترتيب القائمة، نصف ساعة لكل ملف.`,
      ], visual: 'ecarts', after: [
        `بعد ساعة واحدة، يصل إليه 17 ملفاً، منها 13 بلا فائدة. وآخر زبون لديه فرق حقيقي ينتظر تسع ساعات ونصفاً، خلف ملفات كانت ستُحل وحدها. وبعد ثلاث ساعات، ستة ملفات بلا فائدة، وينتظر ثماني ساعات. وبعد ثماني ساعات، ملفان بلا فائدة، لكنه ينتظر 11 ساعة. وبعد 24 ساعة، لا ملف بلا فائدة، وينتظر 26 ساعة.`,
        `**إذا بكّرنا، بحثنا عمّا كان متأخراً فقط. وإذا تأخرنا، بقي شخص ينتظر ماله.** والفروق الحقيقية الأربعة ما زالت موجودة: لم يُصلح الانتظار أياً منها.`,
        `وفي فريق حقيقي، يمكن أن نفعل أفضل من ساعة واحدة للجميع: أن ننظر أولاً إلى الفروق التي ينتظر فيها زبون، وإلى أكبر المبالغ، وإلى ما لا يشبه أي تأخر معروف. وإذا لم يكن مجموع السجل صفراً، فلا ننتظر أبداً.`,
      ] },
      { heading: 'الشكوى: رقم، وحالة، واسم', body: [
        `«اختفى مالي.» من يكتب هذا لا يحتاج إلى استمارة من عشرين خانة. فالتطبيق يعرف من قبل أي دفعة يقصد.`,
      ], preOrdered: [
        `**يلمس الدفعة، ثم «هناك مشكلة».** فيُرسل الرقم والساعة والحالة مع الطلب.`,
        `**يصله رقم الشكوى،** واسم الشخص أو الفريق الذي يتكفل بها.`,
        `**يرى حالتها:** وصلت، قيد التحقق، أُجيب عنها. ويرى تاريخ الخبر القادم، حتى إذا لم يكن هناك جديد.`,
        `**من يعالج الملف يرى** جانبي الحركة، والأسئلة الموجهة إلى الشريك وأجوبته، دون الرمز ودون الرقم الكامل.`,
        `**التصحيح يحتاج إلى شخصين:** واحد يقترح الحركة المعاكسة، وآخر يوافق عليها. ويبقى الاسمان.`,
        `**السبب مكتوب في جملة واحدة،** يستطيع الزبون أن يقرأها.`,
      ], after: [
        `**لا أحد «يضبط» رصيداً يدوياً.** لا توجد شاشة لذلك، ولا حتى للإدارة. توجد شاشة لإضافة حركة، مع سبب وتوقيعين.`,
      ] },
      { heading: 'من يرى ماذا في فريقك', body: [
        `الرصيد يروي حياة: راتباً، وصيدلية، وديناً. وفضول زميل مشكلة، حتى إذا لم يأخذ شيئاً.`,
      ], list: [
        `**فريق المساعدة** يبحث برقم الدفعة، ويرى رقم هاتف مخفياً جزئياً.`,
        `**المحاسبة** ترى المجاميع والفروق، لا عادات شخص.`,
        `**الفريق التقني** يعمل على بيانات مختلقة. والدخول إلى النظام الحقيقي نادر، وبطلب، ولوقت محدود.`,
        `**الإدارة** ترى الاتجاهات، وتفتح الملف كغيرها، مع ذكر السبب.`,
        `**كل اطلاع يترك أثراً،** بما في ذلك اطلاع مدير النظام.`,
      ], after: [
        `**اطلب عرضاً بثلاثة حسابات مختلفة،** مفتوحة جنباً إلى جنب. والمبادئ العامة في صفحة [الصلاحيات وسجل العمليات](${L.roles}).`,
      ] },
      { heading: 'المفاتيح والأسرار، وعالمان منفصلان', body: [
        `يخاطب البرنامج بنكاً، وخدمة رسائل، وشريكاً. وفي كل مرة، يقدّم مفتاحاً. ومن يملك المفتاح يستطيع أن يتكلم باسمك.`,
      ], preOrdered: [
        `**لا مفتاح داخل البرنامج،** ولا في رسالة، ولا في صورة شاشة. بل خزنة مخصصة لذلك، مع قائمة من يستطيعون فتحها.`,
        `**المفتاح يتغيّر دون إيقاف الخدمة،** وقد جرّبنا ذلك مرة من قبل.`,
        `**عالمان منفصلان:** الاختبار والحقيقي. مفاتيح أخرى، وقاعدة أخرى، ولون شاشة آخر، ولا ممر بينهما.`,
        `**لا بطاقة حقيقية ولا زبون حقيقي في الاختبارات.** أشخاص مختلقون، وبطاقات اختبار يوفرها الشريك.`,
        `**لا يمرّ رقم البطاقة عندك إذا استطعت تجنّب ذلك.** ويعطيك الشريك رمزاً بديلاً عنه.`,
      ], after: [
        `إذا كانت هناك بطاقات، فالاسم الذي يجب معرفته هو PCI DSS. ويقدّمه مجلس PCI Security Standards Council على أنه [أساس من المتطلبات التقنية والتشغيلية المصممة لحماية بيانات حسابات الدفع](${L.pci}). اسأل شريكك عمّا يعنيك منه. ولاختيار مكان الخوادم، اطّلع على [أين تستضيف تطبيقك](${L.heberger})، وحول النسخ الاحتياطية، على [الاسترجاع المجرَّب](${L.sauvegarde}).`,
      ] },
      { heading: 'يوم الرواتب: طابور، لا شاشة متجمدة', body: [
        `ذات صباح، يفتح الجميع التطبيق في الوقت نفسه. يمكن للنظام أن يبطئ. لكن لا يجوز أن يخطئ ولا أن يصمت.`,
      ], list: [
        `**الاطلاع والدفع طريقان مختلفان.** ألف شخص ينظرون إلى أرصدتهم لا يعطّلون من يدفع عند الصندوق.`,
        `**الدفعات تنتظر في طابور،** لكل واحدة رقمها. لا يفقد أحد مكانه، ولا يمرّ مرتين.`,
        `**الشاشة تقول ذلك:** «الطلبات كثيرة الآن. دفعتك 417 في الطابور. لا تُعد المحاولة.»`,
        `**ما يمكن تأجيله ينتظر:** كشف الحركات، وخريطة المتاجر، والصور.`,
      ], after: [
        `**جرّب ذلك الصباح قبل أن يأتي،** في عالم الاختبار، بعدد من الدفعات أكبر بكثير مما تتوقع. وسجّل عند أي عدد يصبح الانتظار ظاهراً، وماذا يقرأ الشخص حينها.`,
      ] },
      { heading: 'يوم العطل', body: [
        `سيأتي هذا اليوم. والسؤال هو: هل نتوقف بطريقة نظيفة؟`,
      ], preOrdered: [
        `**أغلق المدخل.** لا تُقبل أي دفعة جديدة. وتقول الشاشة ذلك قبل أن يكتب الشخص مبلغاً.`,
        `**أكمل ما هو جارٍ.** كل دفعة دخلت تصل إلى حالة واضحة، أو تبقى عليها عبارة «لا نعرف بعد»، مع رقمها.`,
        `**اترك آخر رصيد معروف ظاهراً،** مع ساعته.`,
        `**أخبر الناس،** والمتاجر أولاً: فأمامها زبون ينتظر.`,
        `**عُدّ قبل أن تفتح من جديد.** مجموع السجل صفر، والدفعات المنتظرة مدوّنة، وشخص معروف الاسم يأذن بالاستئناف.`,
        `**اكتب ما حدث،** بكلمات بسيطة، للزبائن المعنيين.`,
      ], after: [
        `**تدرّب على ذلك في صباح هادئ.** من له الحق في الضغط على «إيقاف الدفعات الجديدة»؟ إذا احتاج الجواب إلى أكثر من دقيقة، فهو أول ما يجب كتابته. ولكي يصلك التنبيه قبل زبائنك، اطّلع على [مراقبة تطبيق](${L.panne}).`,
      ] },
      { heading: 'الإشعارات وكشف الحركات', body: [
        `الشاشة المقفلة الموضوعة على طاولة يقرؤها كل من يمرّ.`,
      ], list: [
        `**على الشاشة المقفلة:** «تأكدت دفعة.» لا رصيد، ولا اسم متجر، إلا إذا اختار الشخص ذلك.`,
        `**داخل التطبيق:** كل التفاصيل، مع الرقم.`,
        `**لا رابط للدخول أبداً** في رسالة، ولا طلب للرمز أبداً.`,
        `**إشعار دائماً** عند هاتف جديد، أو مستفيد جديد، أو حد تغيّر.`,
        `**الإشعار ليس دليلاً.** فقد لا يصل. والعبرة بالحالة الظاهرة في التطبيق.`,
      ], after: [
        `**كشف الحركات يمكن تنزيله،** في صيغة تُفتح دون الحاجة إليك: سطر لكل حركة، وفيه التاريخ والرقم والجانب الآخر والمبلغ والرصيد بعدها. ويستطيع الشخص أن يحفظه ويُظهره ويتحقق منه. ولاختيار القنوات، اطّلع على [الإشعارات](${L.notif}).`,
      ] },
      { heading: 'إغلاق الحساب، واسترجاع المال', body: [
        `يجب أن تكون المغادرة واضحة مثل الوصول. ونبنيها قبل الافتتاح، لا بعد أول طلب.`,
      ], preOrdered: [
        `**الشاشة تُظهر ما بقي:** الرصيد، والدفعات المنتظرة، والشكاوى المفتوحة.`,
        `**الشخص يختار إلى أين يذهب المال،** من بين المخارج المفتوحة. وإذا لم يناسبه أي منها، تكفّل به إنسان.`,
        `**يصله كشف حركاته كاملاً،** ثم تأكيد الإغلاق.`,
        `**يُقال له ما يُمحى، وما يُحفظ، ولماذا.** ويأتي الجواب من مستشارك ومن السلطة، لا من المطوّر.`,
      ], after: [
        `فكّر أيضاً في حالة شخص توفي وعائلة تكتب إليك. اسأل مستشارك عن الخطوات، ثم حضّر استقبالاً إنسانياً: لا تصلح هنا أي شاشة آلية.`,
      ] },
      { heading: 'لمتاجر التطبيقات قواعدها الخاصة', body: [
        `تطبيق المال يُنظر إليه عن قرب أكثر. اقرأ القواعد يوم النشر، فهي تتغيّر.`,
      ], list: [
        `**Google Play.** تذكر صفحته حول الخدمات المالية أن كل تطبيق يحتوي على وظائف مالية يجب أن يملأ [تصريح الوظائف المالية](${L.google}) في Play Console.`,
        `**App Store.** تذكر [قواعد Apple](${L.apple})، في النقطة 5.1.1 (ix)، أن التطبيقات التي تقدّم خدمات في مجالات شديدة التنظيم، ومنها البنوك والخدمات المالية، ينبغي أن تقدّمها الهيئة القانونية التي توفّر هذه الخدمات، لا مطوّر فرد.`,
      ], after: [
        `**حساب النشر إذن باسم المؤسسة،** منذ اليوم الأول. ولا تستطيع أي شركة برمجيات أن تَعِد بالقبول. وللتحضير، اطّلع على [نشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'الذكاء الاصطناعي: يجمع وينبّه ويحضّر', body: [
        `الذكاء الاصطناعي يقرأ بسرعة ولا يملّ. وهذا مفيد حول السجل. **أما داخل السجل، فلا يكتب شيئاً.**`,
      ], preOrdered: [
        `**يجمع الشكاوى** التي تتحدث عن الحادث نفسه، ليرى شخص عشراً منها دفعة واحدة.`,
        `**يبحث عن الفروق الغريبة** في حساب المساء، ويقترحها أولاً.`,
        `**يحضّر جواباً** لزبون، مع رقم الدفعة وحالتها. ويراجعه شخص ثم يرسله.`,
        `**ينبّه شخصاً إلى دفعة غير معتادة،** مع السبب في جملة واحدة.`,
      ], after: [
        `قِسه برسائلك أنت، بالعربية وبالفرنسية وبالدارجة المكتوبة. احتفظ بمئة شكوى صنّفها شخص من قبل، ثم قارن. ولبيانات شخصية إلى هذا الحد، يستحق نموذج خاص، على خوادمك أو في أوروبا، أن يُناقش: اطّلع على [أنظمة الذكاء الاصطناعي لدينا](${L.ai})، و[كيف تختار نموذجاً خاصاً](${L.llm})، و[كيف تضع حدوداً لوكيل](${L.agent}).`,
        `وأربعة ممنوعات، تُكتب منذ البداية:`,
      ], ordered: [
        `**لا يجمّد وحده مال شخص.** بل يقرّر إنسان، باسمه.`,
        `**لا يقرّر دون سبب مقروء.** عبارة «دفعة غير معتادة» لا تكفي: غير معتادة في ماذا؟`,
        `**لا يغلق باب الاعتراض.** يستطيع الشخص المعني أن يكلّم إنساناً.`,
        `**لا يكتب أبداً في السجل،** ولا حتى للتصحيح.`,
      ] },
      { heading: 'أن يكتب التطبيقَ مساعدُ برمجة', body: [
        `يستطيع مساعد البرمجة أن ينتج بسرعة شاشة دفع مقنعة، بدائرة تدور ورصيد ينقص. وهذا هو الخطر بالضبط: كل شيء يبدو منتهياً.`,
      ], list: [
        `**ما يكتبه جيداً إذا كان الطلب دقيقاً:** الشاشات، والترجمات، وملفات التصدير، والأدوات الداخلية، ونسخة أولى من الاختبارات.`,
        `**ما يجب أن تعطيه إياه:** قاعدة الجانبين، ورقم النية، وقائمة الحالات الست، وحوادثك الأربعين.`,
        `**ما لا يستطيع أن يعرفه:** جواب السلطة، والتصرف الحقيقي لشريكك حين لا يجيب، ومن يتحمل الخسارة.`,
        `**ما يراجعه شخص متمرّس سطراً سطراً:** السجل. إنه جزء صغير من البرنامج، وكل خطأ فيه يصبح مالاً.`,
      ], after: [
        `**اطلب منه أيضاً أن يهاجم عمله:** «جد ترتيب أحداث يكرّر دفعة». ثم كلّف إنساناً بالبحث. والطريق الكامل بين النموذج الأولي والتطبيق المستعمل موصوف [هنا](${L.creeria}).`,
      ] },
      { heading: 'منصة جاهزة، أو شريك، أو سجل خاص بك', body: [
        `ثلاث طرق للبناء. ويتوقف الاختيار الصحيح على جواب السلطة المكتوب، ثم على ما تريد التحكم فيه.`,
      ], preOrdered: [
        `**المنصة الجاهزة** تناسبك إذا كانت دوراتك عادية، وإذا قبِل صاحبها أن يُريك اختباراته وتصديره الكامل وإجراءه عند العطل. تحقق من العربية، ومن الاستئناف بعد الانقطاع، ومن عبارة «لا نعرف بعد».`,
        `**واجهة الشريك البرمجية** تناسبك إذا كانت مؤسسة تحفظ المال وتمسك السجل الرئيسي. وتطبيقك يُظهر ويطلب ويشرح. وتحتاج مع ذلك إلى سجل عمليات خاص بك، لتعرف ماذا تسأل الشريك.`,
        `**السجل الخاص بك** يستحق النقاش إذا كنت أنت المؤسسة، وكانت قواعدك خاصة. وهو أيضاً الاختيار الذي يتطلب أكبر عدد من الاختبارات وفريقاً يبقى.`,
      ], after: [
        `**في الحالات الثلاث، يرى الزبون الحالات الست نفسها.** ليس عليه أن يعرف من يمسك الدفتر. أما أنت، فعليك ذلك.`,
      ] },
      { heading: 'البرنامج والحسابات والبيانات، وطريق الخروج', body: [
        `تغيير المورّد والمال داخل النظام أمر دقيق. نحضّر الخروج قبل الدخول.`,
      ], preOrdered: [
        `**شيفرة البرنامج،** في مستودع باسمك، مع طريقة بنائها.`,
        `**السجل كاملاً،** قابلاً للتصدير، بمجموع يستطيع غيرك أن يتحقق منه.`,
        `**الحسابات:** الخوادم، واسم النطاق، ومتاجر التطبيقات، وخدمة الرسائل.`,
        `**المفاتيح،** وتُغيَّر يوم المغادرة.`,
        `**العقود مع الشركاء،** موقّعة منك أنت، لا من مورّدك.`,
        `**الاختبارات وقائمة الحوادث،** فهي ذاكرة المشروع.`,
        `**تجربة للخروج:** فريق آخر يركّب نظام الاختبار بما هو مكتوب، ولا شيء غيره.`,
      ], after: [
        `**اطلب كتابة هذه النقاط قبل البدء، واسأل مختصاً أن يراجع العقد.** وتُحضَّر بقية الوثيقة بمساعدة [دليل دفتر الشروط](${L.cahier}).`,
      ] },
      { heading: 'ثمانية عشر مصطلحاً للمسؤول التقني', body: [
        `للتحضير للاجتماع، جملة واحدة لكل مصطلح.`,
      ], list: [
        `**السجل ذو القيد المزدوج (double-entry ledger).** لكل حركة جانبان مجموعهما صفر.`,
        `**الإضافة فقط (append-only).** نضيف أسطراً، ولا نغيّر أي سطر.`,
        `**مفتاح عدم التكرار (idempotency key).** رقم النية، الذي يجعل من عشر عمليات إرسال دفعة واحدة.`,
        `**المعاملة الذرّية (atomic transaction).** تتم كل الكتابات، أو لا يتم أي منها.`,
        `**مستوى العزل (isolation level).** ما تستطيع دفعة أن تراه من الدفعات الجارية الأخرى.`,
        `**حجز السطر (row lock).** رصيد محجوز لعملية واحدة بينما تقرؤه وتستعمله.`,
        `**سلسلة الخطوات (saga).** خطوات متتابعة بين عدة أنظمة، لكل واحدة خطوة معاكسة.`,
        `**صندوق الصادر (outbox).** تُكتب الرسالة مع الحركة، ثم تُرسل، فلا تُنسى.`,
        `**المطابقة (reconciliation).** مقارنة السجل بكشف الشريك.`,
        `**التسوية (settlement).** اللحظة التي ينتقل فيها المال فعلاً بين المؤسسات.`,
        `**الحجز ثم الاقتطاع (hold, capture).** حجز مبلغ، ثم أخذه.`,
        `**اعرف زبونك (KYC).** التحقق من هوية الشخص؛ والسلطة تقول ما هو مطلوب.`,
        `**الترميز البديل (tokenisation).** استبدال رقم حساس برقم آخر لا يفيد في مكان آخر.`,
        `**وحدة حفظ المفاتيح (HSM).** جهاز يحفظ المفاتيح ويستعملها دون أن تخرج منه.`,
        `**المصادقة الإضافية (step-up authentication).** تحقق آخر، لعملية أكثر أهمية.`,
        `**ربط الجهاز (device binding).** الصلة بين حساب وهاتف محدد.`,
        `**رصيد النقطة ووكيلها (float, agent).** الرصيد المتاح لنقطة تعبئة، والشخص أو المتجر الذي يديرها.`,
        `**الاعتراض على دفعة بالبطاقة (chargeback).** دفعة يعترض عليها حاملها لدى البنك، ثم تُسترجع.`,
      ] },
      { heading: 'البناء خطوة خطوة، ومع كل خطوة دليل', body: [
        `لا توجد أي مدة هنا. في كل خطوة، شيء تستطيع أن تتحقق منه بنفسك، وسبب للتوقف إذا غاب.`,
      ], preOrdered: [
        `**جواب السلطة.** الدليل: وثيقة مكتوبة، تتحدث عن نموذجك لا عن نموذج يشبهه.`,
        `**السجل وحده، دون شاشة.** الدليل: نقطع، ونكرّر، ونطلق عمليات معاً، ويبقى المجموع صفراً.`,
        `**الحالات الست.** الدليل: السؤال نفسه من الجانبين يعطي الجواب نفسه.`,
        `**دورة كاملة داخل قاعة.** الدليل: تعبئة ودفع وسحب، بمال الاختبار، والشبكة مقطوعة في الوسط.`,
        `**حساب المساء.** الدليل: فرق وُضع عمداً يُكتشف، ويحمل اسم من يعالجه.`,
        `**ضياع هاتف.** الدليل: يُوقف الحساب من متجر، ثم يُسترجع.`,
        `**بعض الأشخاص، بمبالغ حقيقية صغيرة،** بعد الحصول على الموافقة المكتوبة وضمن حدودها. الدليل: كل شكوى لقيت جواباً.`,
        `**باب واحد في كل مرة.** الدليل: لا يزيد عدد الأشخاص العالقين.`,
        `**تجربة عطل.** الدليل: التوقف، والعدّ، والاستئناف، والرسالة المرسلة.`,
      ], after: [
        `**الترتيب أهم من السرعة.** تصل الشاشات في الخطوة الثالثة. وقبلها، هناك جواب ودفتر مجموعه صحيح. اطّلع أيضاً على [تطبيقاتنا للهاتف](${L.mobile}).`,
      ] },
      { heading: 'الورقة الواحدة التي تحضّرها', body: [
        `الورقة نفسها للسلطة، ولمستشارك، ولكل الشركات التي ستسألها.`,
      ], preOrdered: [
        `**في جملة واحدة،** ما سيستطيع الشخص أن يفعله، ولا يستطيعه اليوم.`,
        `**من يحفظ المال،** وبماذا أجابتك السلطة، مع التاريخ.`,
        `**أول دورة كاملة:** مدخل، واستعمال، ومخرج.`,
        `**أول مئة شخص:** أين هم، وأي هاتف، وأي شبكة.`,
        `**الحدود المزمع وضعها،** لكل دفعة ولكل يوم، ومن قرّرها.`,
        `**الشريك،** وبماذا يجيب، وماذا يفعل حين لا يجيب.`,
        `**من ينظر إلى الفروق في المساء،** ومن ينوب عنه.`,
        `**من يجيب عن الشكوى،** وفي أي ساعات.`,
        `**من يستطيع أن يوقف الدفعات الجديدة.**`,
        `**ما مصير المال إذا توقف المشروع.**`,
        `**باسم من** ستكون شيفرة البرنامج والحسابات والبيانات.`,
      ], after: [
        `**الخانة الفارغة ليست عيباً.** إنها تقول فقط ماذا تسأل، ومن تسأل.`,
      ] },
      { heading: 'متى يكون عدم البناء أفضل', body: [
        `في هذه الحالات، ننصح بالتوقف، أو بالانتظار، أو بحل أبسط.`,
      ], list: [
        `**ليس عندك الجواب المكتوب.** وكل ما عداه ينتظر.`,
        `**رابط الدفع يحل المشكلة.** والرصيد يضيف مسؤولية دون أي فائدة.`,
        `**لا أحد مكلّف بفروق المساء.** والسجل الذي لا يقرؤه أحد ينتهي بمفاجأة.`,
        `**ليس عندك مخرج تقترحه.** فلا تترك المال يدخل.`,
        `**الفكرة هي «مثل الآخرين، لكن بشعارنا».** ابحث أولاً عمّا ينقص الناس في حيّك أو في شبكتك.`,
        `**الفريق الذي يبني يغادر يوم الافتتاح.** ونظام المال يعمل كل مساء.`,
      ], after: [
        `**شيء تفعله غداً، دون أي برنامج:** خذ دفتراً. اكتب عشر دفعات، كل واحدة في سطرين: من أين تخرج وإلى أين تصل. احسب المجموع. ثم اطلب من شخص أن يضيف الدفعة الحادية عشرة وفيها خطأ، وصحّحها دون أن تمحو شيئاً. ستفهم السجل أفضل مما تفهمه من أي عرض.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق دفع إلكتروني في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. تنقل قوائمنا ما تنشره كل شركة أو مؤسسة على صفحاتها، مع تاريخ القراءة. **لم نجرّب خدماتها، ولم نفحص أمنها، ولم نتحقق من أي هذه الشركات تعرف كيف تمسك سجلاً، ولا من الموافقات التي تملكها.** هذه هي الأماكن التي تنظر فيها.`,
      ], list: [
        `**محافظ وتحويلات ومنصات دفع موجودة من قبل:** [التكنولوجيا المالية في الجزائر](${L.fintech}).`,
        `**التحصيل عبر الإنترنت دون مسك رصيد:** [حلول الدفع عبر الإنترنت](${L.solutions}).`,
        `**تطبيقات البنوك والبريد:** [التطبيقات البنكية](${L.banques}).`,
        `**بناء تطبيق:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**بناء سجل وأدواته الداخلية:** [تطوير البرامج على المقاس](${L.sm}).`,
        `**فحص العمل بعيون أخرى:** [شركات الأمن السيبراني](${L.cyber}).`,
      ], after: [
        `ثم سبعة أسئلة، للجميع، ومنهم نحن. **يُحكم على تطوير تطبيق دفع بما يحدث حين تسوء الأمور.**`,
      ], ordered: [
        `**«اقطعوا الشبكة وسط دفعة، أمامنا. ماذا يقرأ كل شخص؟»**`,
        `**«أظهروا سطري حركة، ثم تصحيحها.»**`,
        `**«اضغطوا عشر مرات. كم دفعة؟»**`,
        `**«أزيلوا حماية، وأظهروا الاختبار الذي يفشل.»**`,
        `**«من عندنا سيقرأ فروق المساء، وعلى أي شاشة؟»**`,
        `**«ماذا تفعلون إذا لم يصلنا جواب السلطة بعد؟»** الجواب الصحيح يبدأ بكلمة «ننتظر».`,
        `**«سنغادر بعد سنة. سلّمونا السجل كاملاً، وأثبتوا أن مجموعه صفر.»**`,
      ] },
      { heading: 'Symloop، ودفعتك الأولى', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، أنجزت أكثر من 100 مشروع. تبني برامج على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون أو في أوروبا. **Symloop ليست بنكاً ولا خدمة دفع: نحن نكتب البرنامج، والمؤسسة تحفظ المال.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** فيه مكان للدورة الأولى، وللحالات الست، ولاختبارات الانقطاع، ولجواب السلطة. وإذا كانت نقطة تهمك، فاطلب أن تُكتب فيه.`,
        `**عرض كل أسبوعين.** احضر مع الشخص المسؤول عن المخاطر، واطلب قطع الشبكة.`,
        `**شيفرة البرنامج والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) مع ورقتك الواحدة. **وإذا لم يصل جواب السلطة بعد، فاذكر ذلك في السطر الأول.** يمكن تحضير الأسئلة، لا البرنامج.`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الدفع', faq: [
        { q: 'كيف يتم إنشاء تطبيق دفع إلكتروني؟', a: `صف نموذجك كتابياً لبنك الجزائر وانتظر جوابه. ثم ابنِ السجل وحده مع اختبارات الانقطاع، ثم دورة كاملة، أي مدخلاً واستعمالاً ومخرجاً، لعدد قليل من الأشخاص. وتُفتح الأبواب الأخرى واحداً بعد الآخر. وتأتي الشاشات بعد السجل.` },
        { q: 'هل يحتاج إنشاء محفظة إلكترونية في الجزائر إلى موافقة؟', a: `هذا هو السؤال الأول، ولا تجيب عنه هذه الصفحة بدلاً منك. حفظ أموال الآخرين أو نقلها نشاط منظَّم. اسأل بنك الجزائر كتابياً عمّا يحتاج إليه نموذجك بالضبط، واطلب من مستشارك القانوني أن يراجع رسالتك.` },
        { q: 'ما الفرق بين تطبيق الدفع والمحفظة الإلكترونية وتطبيق تحويل الأموال؟', a: `تطبيق الدفع ينقل أمراً، وقد لا يحفظ شيئاً. والمحفظة الإلكترونية تعرض رصيداً مُلئ مسبقاً. وتطبيق تحويل الأموال ينقل مبلغاً من شخص إلى آخر. ويستطيع تطبيق واحد أن يقوم بالثلاثة.` },
        { q: 'هل يمكن أن يعمل مع CIB والذهبية؟', a: `لتحصيل ثمن بيع بالبطاقة، يتعلق الأمر بربط، له صفحة دفع وتأكيدات: وهو موصوف في صفحتنا حول [CIB والذهبية](${L.cib}). أما استعمال بطاقة لتعبئة رصيد فيضيف سؤالاً: من يحفظ المال؟ اطرحه على السلطة وعلى الشريك.` },
        { q: 'ماذا يحدث إذا انقطعت الشبكة أثناء الدفع؟', a: `للدفعة رقم من قبل. فيعرض التطبيق «لا نعرف بعد»، ويبقى المبلغ محجوزاً، ويسأل النظام عن مصيرها دون أن يرسلها من جديد. وفي مثالنا عن أربعين دفعة صعبة، توصلها ست حمايات مجتمعة كلها إلى جواب صحيح.` },
        { q: 'هل يمكن أن ندفع مرتين بالخطأ؟', a: `نعم، إذا كانت الضغطة الثانية تنشئ طلباً جديداً. ورقم يُعطى قبل الضغطة الأولى يمنع ذلك: عشر عمليات إرسال بالرقم نفسه تبقى دفعة واحدة. وإذا مرّت دفعة مكرّرة رغم ذلك، فتُصحَّح بحركة معاكسة، يراها الزبون، ويوافق عليها شخصان.` },
        { q: 'ماذا يحدث إذا ضاع الهاتف؟', a: `الرصيد في السجل، لا في الجهاز. يبلّغ الشخص عن الضياع من هاتف آخر أو من متجر أو بمكالمة، فتتوقف الدفعات. والاسترجاع مسار جدّي، أبطأ من الدخول العادي. وعلى الهاتف الجديد، يمكن للمؤسسة أن تضع حدوداً أدنى في البداية.` },
        { q: 'هل يعمل تطبيق الدفع دون اتصال؟', a: `يستطيع أن يعرض آخر رصيد معروف مع ساعته، وأن يحضّر دفعة عليها عبارة «لم تُرسل بعد». ولا يجوز أن يعلن قبول دفعة. فالقبول دون اتصال يفترض حداً مكتوباً تقرّره المؤسسة التي تتحمل الفرق.` },
        { q: 'من يحفظ أموال المستعملين؟', a: `هذا هو السؤال المركزي في رسالتك. اكتب اسم الهيئة، والحساب، وما يحدث إذا توقفت شركتك. البرنامج يمسك سجل ما يعود لكل شخص. ولا يعوّض المؤسسة التي تحفظ المال وتُسأل عنه.` },
        { q: 'هل يستطيع الذكاء الاصطناعي إنشاء تطبيق دفع؟', a: `يستطيع مساعد البرمجة أن يكتب شاشات وملفات تصدير وجزءاً من الاختبارات. ويجب أن يراجع شخص متمرّس السجل سطراً سطراً. وبعد فتح التطبيق، يستطيع الذكاء الاصطناعي أن يجمع الشكاوى أو ينبّه إلى دفعة غير معتادة. ولا يجمّد شيئاً وحده، ولا يكتب في السجل.` },
        { q: 'كيف نختبره دون مال حقيقي؟', a: `ببيئة اختبار منفصلة، وأشخاص مختلقين، وبطاقات الاختبار التي يوفرها الشريك. اقطع الشبكة عند كل خطوة، وأرسل مرتين، وأطلق عمليتي شراء معاً، وتحقق من أن مجموع السجل يبقى صفراً. وتأتي المبالغ الحقيقية الصغيرة بعد الموافقة المكتوبة.` },
        { q: 'من ينشئ تطبيقات الدفع في الجزائر؟', a: `مؤسسات، وشركات دفع، وشركات برمجيات. تحيل هذه الصفحة إلى قوائم مع مصادرها، دون ترتيب أحد. وتبني Symloop، في الجزائر العاصمة وسطيف، تطبيقات وبرامج على المقاس. اطرح الأسئلة السبعة على كل واحدة، والشبكة مقطوعة.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'كل حركة تخرج من مكان وتصل إلى مكان، وإلا فهي لم تحدث.' },
      { after: 9, text: '«لا نعرف بعد» جواب صادق، بشرط أن يذكر ما يأتي بعده.' },
      { after: 18, text: 'إذا بكّرنا، بحثنا عمّا كان متأخراً فقط. وإذا تأخرنا، بقي شخص ينتظر ماله.' },
    ],
    cta: { eyebrow: 'دورتك الأولى', title: 'مدخل، واستعمال، ومخرج: أيها تختار؟', body: 'اكتبها في ثلاثة أسطر، مع جواب السلطة إذا كان عندك. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، أنجزت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، وشيفرة البرنامج والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.cib, kind: 'الدفع', name: 'ربط CIB والذهبية بتطبيق' },
      { href: L.caisse, kind: 'الصندوق', name: 'رمز QR والبطاقة والجهاز: صندوق المتجر' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'العمل دون شبكة، ثم المزامنة' },
      { href: L.roles, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجل العمليات' },
      { href: L.securiser, kind: 'الأمن', name: 'تأمين تطبيق هاتف أو ويب' },
      { href: L.cahier, kind: 'التحضير', name: 'دفتر شروط تطبيق' },
    ] },
  },
};

const KEYWORDS = "créer une application de paiement, application de paiement mobile, créer un portefeuille électronique, application portefeuille électronique, porte-monnaie électronique, application de transfert d'argent, développement application fintech, créer application paiement Algérie, e-wallet app development, digital wallet app development, payment app development, money transfer app, fintech app development Algeria, إنشاء تطبيق دفع إلكتروني, محفظة إلكترونية, تطبيق تحويل الأموال, تطبيق دفع في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
