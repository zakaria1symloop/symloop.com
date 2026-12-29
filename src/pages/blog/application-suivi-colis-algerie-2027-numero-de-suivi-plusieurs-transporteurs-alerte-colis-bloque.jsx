import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-suivi-colis-algerie-2027-numero-de-suivi-plusieurs-transporteurs-alerte-colis-bloque.mjs';

const SLUG = 'application-suivi-colis-algerie-2027-numero-de-suivi-plusieurs-transporteurs-alerte-colis-bloque';
const FIGURES = ['page', 'silence', 'visites', 'numero', 'ordre'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  applis: '/applications-livraison-algerie/',
  api: '/api-livraison-paiement-algerie/',
  societes: '/societes-livraison-colis-algerie/',
  livreur: '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/',
  plateforme: '/blog/plateforme-livraison-transport-algerie-2027-livreurs-cod-retours/',
  tournees: '/blog/le-camion-repasse-deux-fois-dans-le-meme-quartier-tournees-de-livraison-application-algerie-2027-zones-charge-ordre-des-arrets-replanification/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  partenaires: '/blog/ouvrir-une-api-a-vos-partenaires-algerie-2027-cles-droits-quotas-webhooks-versions-documentation-sans-exposer-votre-systeme/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  boutique: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
  marchandises: '/blog/logiciel-transport-marchandises-algerie-2027-voyages-lettre-de-voiture-avances-chauffeur-retours-a-vide-marge/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  upu: 'https://www.upu.int/UPU/media/upu/files/postalSolutions/programmesAndServices/standards/S10-12.pdf',
  ems: 'https://www.ems.dz/',
  mlkit: 'https://developers.google.com/ml-kit/vision/barcode-scanning',
  live: 'https://developer.android.com/develop/ui/views/notifications/live-update',
  liveact: 'https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities',
  r429: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429',
  webhook: 'https://docs.stripe.com/webhooks',
  owasp: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
  schema: 'https://schema.org/ParcelDelivery',
};

const CONTENT = {
  fr: {
    kind: 'Boutiques en ligne, grossistes, sociétés de livraison, fondateurs · Algérie · 2027',
    title: 'Application suivi colis en Algérie (2027) : en cours de livraison depuis trois jours, et après ?',
    dek: 'Le mot affiché est vrai, et il ne dit rien. Voici comment construire un suivi de colis qui annonce la prochaine étape et sa date, réunit plusieurs transporteurs et trouve le colis bloqué avant l’appel de l’acheteur.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application de suivi de colis', 'Application suivi colis', 'Logiciel suivi de colis', 'Suivi colis Algérie', 'Numéro de suivi', 'Suivre un colis avec plusieurs transporteurs', 'Alerte colis bloqué', 'Page de suivi pour boutique en ligne'],
    intro: [
      `**Application de suivi de colis : elle est utile quand elle dit ce qui doit se passer ensuite, et avant quand, pas seulement le dernier mot du transporteur.** Il vaut la peine d’en construire une quand vous expédiez avec plusieurs sociétés, ou quand c’est vous qui transportez.`,
      `Cette page s’adresse à une boutique en ligne ou à un grossiste qui répond toute la journée à « où est mon colis ? », à une société de livraison qui veut offrir son propre suivi de colis en Algérie, et à qui veut créer une application qui réunit les colis de plusieurs transporteurs. Aucune connaissance en code n’est nécessaire.`,
      `**Vous attendez simplement un colis aujourd’hui ? Cette page ne le trouvera pas.** Tapez votre numéro sur le site de la société qui le transporte. Pour un envoi EMS, la case « Suivre votre colis » se trouve sur [ems.dz](${L.ems}). Si vous ne savez pas quel site ouvrir, notre [liste des sociétés de livraison](${L.societes}) donne leurs adresses, avec les sources.`,
      `**Les exemples sont construits :** la boutique, le manteau, les dix questions, les vingt colis, les 300 colis, les six colis en retard. Ils montrent un mécanisme et ne mesurent aucun transporteur. Seul le calcul du numéro postal est réel. Les pages officielles citées ont été lues le 29 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Mercredi, dix-sept heures : « il est en route »', body: [
        `La scène est construite pour l’exemple. Une boutique de Sétif vend un manteau à une personne de Tlemcen.`,
      ], preOrdered: [
        `**Jeudi.** La boutique remet le manteau au transporteur et envoie le numéro de suivi à l’acheteuse.`,
        `**Dimanche, 17 h.** Le colis est scanné au dépôt d’Oran, au départ vers Tlemcen. La page affiche « En cours de livraison ».`,
        `**Lundi, mardi, mercredi.** La page affiche toujours « En cours de livraison ». L’acheteuse reste chez elle lundi, pour rien.`,
        `**Mercredi, 17 h.** Elle appelle la boutique. La boutique ouvre les sites de ses trois transporteurs, retrouve le bon, puis téléphone. Réponse : « il est en route ».`,
      ], after: [
        `Personne n’a menti. Pour ce transporteur, « en cours de livraison » veut dire que le colis voyage. L’acheteuse a compris qu’on allait sonner à sa porte. Depuis dimanche 17 h, soit 72 heures, aucun appareil n’a lu l’étiquette.`,
        `**Le mot était vrai, et il ne disait rien.** Il manquait deux informations : le lieu et l’heure du dernier passage, et la date à laquelle le suivant était attendu. Avec elles, la boutique aurait su dès lundi 17 h qu’il fallait poser une question.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**La page montre la prochaine étape et sa date limite,** à côté du dernier passage.`,
        `**Le mot du transporteur est conservé,** et traduit vers l’un de huit états communs.`,
        `**Un mot inconnu va à une personne.** Il ne devient jamais « en route » par défaut.`,
        `**Le silence a une limite par étape et par trajet.** Une fois la limite dépassée, la boutique est prévenue.`,
        `**L’heure du passage et l’heure de sa réception sont deux dates.** On enregistre les deux.`,
        `**Un numéro mal tapé reçoit une question précise,** pas « colis introuvable ».`,
        `**Cinq messages au plus** dans la vie d’un colis, et aucun la nuit.`,
        `**La page publique ne montre ni nom, ni adresse, ni téléphone, ni contenu.**`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Ce que fait le livreur à la porte, la preuve et sa position : [l’application pour livreur](${L.livreur}). La société de livraison entière, avec l’argent encaissé et les retours : [la plateforme de livraison](${L.plateforme}). L’ordre des arrêts : [les tournées](${L.tournees}). L’adresse sans numéro de rue : [livrer sans adresse](${L.adresse}). Les camions complets et les lettres de voiture : [le transport de marchandises](${L.marchandises}).`,
      ] },
      { heading: 'Faut-il construire la vôtre ?', body: [
        `Trois cas, et un seul demande une application à vous.`,
      ], preOrdered: [
        `**Quelques colis par jour, un seul transporteur.** Sa page de suivi et son lien suffisent. Envoyez le lien à l’acheteur dès la remise du colis, avec une phrase claire sur la suite. Ne construisez rien.`,
        `**Plusieurs transporteurs, tous connus d’un service prêt à l’emploi.** Vérifiez-le avec dix numéros à vous, dont un colis livré, un en retard et un retourné. Regardez les états affichés, la date de lecture et la langue. Si les dix sont justes, prenez le service.`,
        `**Vos transporteurs ne sont pas dans la liste, vos règles comptent, ou c’est vous qui transportez.** Là, un logiciel de suivi de colis à vous a un sens : vos états, vos limites, votre page, votre liste du matin.`,
      ], after: [
        `Un essai avant de décider : pendant une semaine, comptez les appels « où est mon colis ? » et notez ce que la personne voulait savoir. Si la réponse se trouvait déjà sur la page du transporteur, commencez par mieux envoyer le lien.`,
      ] },
      { heading: 'Un suivi voit des passages, pas un camion', body: [
        `Une application de suivi ne voit pas le colis. Elle voit des **passages** : le moment où quelqu’un a scanné l’étiquette, à un endroit, avec un appareil. Entre deux passages, elle ne sait rien.`,
        `C’est comme suivre un renard dans la neige. Les empreintes disent où il était. Une étendue lisse ne dit pas qu’il a disparu ; elle dit que personne ne l’a vu.`,
      ], after: [
        `Une bonne page l’écrit : « Dernier passage : dimanche, 17 h, dépôt d’Oran. Pas d’information depuis. » C’est plus honnête qu’un petit camion qui avance sur une carte alors que personne ne connaît sa place.`,
        `Trois dates suivent donc chaque information : **l’heure du passage**, **l’heure à laquelle vous l’avez reçue**, et **l’heure de votre dernière lecture** chez le transporteur. Si votre lecture a échoué depuis le matin, la page ne doit pas laisser croire que le colis n’a pas bougé.`,
      ] },
      { heading: 'Le même colis, sur quatre pages', body: [
        `Reprenons le manteau, lundi à 9 h. Dans cet exemple construit, un acheteur se pose dix questions : est-il parti, que veut dire ce mot, où est-il, dois-je rester chez moi, est-il perdu, puis-je changer l’adresse ? Changez la page et regardez ce qu’il reste à demander par téléphone.`,
      ], visual: 'page', after: [
        `Avec le seul mot du transporteur, la page répond à une question sur dix, et 9 appels arrivent. Avec un mot commun : 3 réponses et 7 appels. Avec le lieu et l’heure du dernier passage : 6 et 4. Avec la prochaine étape et sa date : 9 et 1.`,
        `**La date de la prochaine étape répond à trois questions que le dernier passage laisse ouvertes :** quand arrive-t-il, dois-je rester chez moi, est-il perdu. Le changement d’adresse demande toujours une personne. La page doit donc dire laquelle, et comment la joindre.`,
        `Le vocabulaire public [ParcelDelivery de schema.org](${L.schema}) prévoit cette information sous deux champs : une date d’arrivée au plus tôt, et une au plus tard. C’est un intervalle, pas une promesse à la minute. Affichez-la de la même manière.`,
      ] },
      { heading: 'La page qui calme, remplie', body: [
        `Voici la page du manteau, lundi à 9 h, telle que l’acheteuse devrait la lire. L’exemple est construit.`,
      ], list: [
        `**État :** en route entre deux dépôts.`,
        `**Mot du transporteur :** « En cours de livraison ».`,
        `**Dernier passage :** dimanche, 17 h, dépôt d’Oran, départ vers Tlemcen.`,
        `**Prochaine étape :** arrivée au dépôt de Tlemcen, lundi avant 17 h.`,
        `**Livraison prévue :** mardi ou mercredi. Un message partira le matin même.`,
        `**Ce que vous pouvez faire maintenant :** rien. Il est inutile de rester chez vous aujourd’hui.`,
        `**Pour changer l’adresse ou le jour :** écrivez à la boutique, avec ce lien.`,
        `**Page mise à jour :** lundi, 9 h.`,
      ], after: [
        `Et si lundi 17 h passe sans nouveau passage, la ligne « Prochaine étape » change : « Le passage attendu n’est pas arrivé. La boutique interroge le transporteur. » Écrivez-la seulement si la boutique le fait vraiment.`,
      ] },
      { heading: 'La même page, vide, à copier', body: [
        `Huit lignes suffisent. Copiez-les dans votre message ou dans votre cahier des charges.`,
      ], list: [
        `**État :** [un des huit mots communs]`,
        `**Mot du transporteur :** [le texte d’origine, sans correction]`,
        `**Dernier passage :** [jour, heure, lieu]`,
        `**Prochaine étape :** [ce qui doit arriver, où, avant quand]`,
        `**Livraison prévue :** [entre quel jour et quel jour, ou « date inconnue »]`,
        `**Ce que vous pouvez faire maintenant :** [une action, ou « rien »]`,
        `**Une question, un changement :** [qui écrire, par quel moyen]`,
        `**Page mise à jour :** [jour, heure de la dernière lecture]`,
      ], after: [
        `« Date inconnue » est une réponse permise. Une date inventée produit deux appels : un pour la demander, un pour la reprocher.`,
      ] },
      { heading: 'Huit états, et qui doit agir', body: [
        `Chaque transporteur a ses mots, qu’on appelle états ou statuts. Vos acheteurs, eux, ont besoin de huit. Pour chacun, écrivez le sens, la suite, et la personne qui agit.`,
      ], list: [
        `**Préparé.** L’étiquette existe, le colis est encore chez la boutique. Suite : la remise. Agit : la boutique.`,
        `**Remis au transporteur.** Il a été scanné une première fois. Suite : l’arrivée dans un dépôt. Agit : le transporteur.`,
        `**Au dépôt.** Il attend un départ. Suite : la route, ou la tournée. Agit : le dépôt.`,
        `**En route entre deux dépôts.** Il voyage. Suite : l’arrivée au dépôt suivant. Agit : le transporteur.`,
        `**En livraison aujourd’hui.** Il est avec le livreur. Suite : la porte. Agit : le livreur, et l’acheteur garde son téléphone près de lui.`,
        `**Essai manqué.** Le livreur est passé, le colis repart avec lui. Suite : un nouvel essai, à une date choisie. Agit : l’acheteur.`,
        `**Livré.** Il a été remis. Suite : aucune. Agit : personne, sauf si l’acheteur dit ne rien avoir reçu.`,
        `**Retour.** Il revient vers la boutique. Suite : la remise à la boutique. Agit : la boutique, qui écrit à l’acheteur.`,
      ], after: [
        `Nous avons remplacé « en cours de livraison » par **« en livraison aujourd’hui »** : le premier peut désigner un camion entre deux villes, comme dans notre scène ; le second ne laisse pas ce doute.`,
        `Faut-il un neuvième état ? Seulement s’il change ce que quelqu’un doit faire. « Trié », « chargé », « contrôlé » décrivent le travail du dépôt : gardez-les dans l’historique, pas dans l’état.`,
      ] },
      { heading: 'Traduire les mots de chaque transporteur', body: [
        `Au milieu se trouve une table que la boutique peut modifier elle-même. Voici cinq lignes construites pour l’exemple.`,
      ], list: [
        `**Transporteur A, « En cours de livraison »** → en route entre deux dépôts. Validé par une personne de la boutique.`,
        `**Transporteur B, « En cours de livraison »** → en livraison aujourd’hui. Le même mot, un autre sens.`,
        `**Transporteur B, « Client injoignable »** → essai manqué.`,
        `**Transporteur C, « Sorti »** → à préciser : sorti du dépôt vers une autre ville, ou sorti avec le livreur ?`,
        `**Transporteur C, « Code 47 »** → inconnu. Une personne doit demander.`,
      ], after: [
        `**Trois règles.** Le mot d’origine est toujours conservé et visible. La traduction dépend du transporteur, jamais du mot seul. Un mot inconnu n’est pas deviné : l’acheteur lit « état à vérifier » avec le dernier passage connu, et la boutique voit une ligne de plus dans sa liste.`,
        `Quand une traduction est corrigée, les anciens colis doivent être relus avec la nouvelle règle. C’est la raison de garder le mot d’origine : avec le seul état traduit, l’erreur ne se répare plus.`,
      ] },
      { heading: 'À partir de combien d’heures le silence est-il anormal ?', body: [
        `Voici vingt colis construits pour l’exemple, avec le plus long silence de chacun. Six sont réellement bloqués ; leur piste finit devant la porte de l’acheteur, à l’heure où il appelle. Déplacez la limite.`,
      ], visual: 'silence', after: [
        `À 12 h, les six colis bloqués sont trouvés, mais 10 colis normaux sont signalés pour rien. À 24 h : six trouvés, 6 pour rien. À 48 h : 4 trouvés, 4 pour rien, et 44 heures perdues en moyenne avant que quelqu’un agisse. À 96 h, plus aucune alerte inutile, et plus aucun colis trouvé : les acheteurs ont tous appelé avant.`,
        `**Une limite unique échange toujours une erreur contre une autre.** Elle traite de la même façon un colis sorti ce matin avec le livreur et un colis parti pour une longue route.`,
      ] },
      { heading: 'Une limite par étape et par trajet', body: [
        `Sur les mêmes vingt colis, prenons quatre limites au lieu d’une.`,
      ], list: [
        `**En livraison aujourd’hui : 12 heures.** Le soir, il est livré, manqué ou revenu au dépôt.`,
        `**Route courte entre deux dépôts : 24 heures.** C’est le cas du manteau, d’Oran à Tlemcen.`,
        `**Au dépôt : 48 heures.** Il attend un départ.`,
        `**Longue route : 72 heures.**`,
      ], after: [
        `Résultat dans notre exemple : les six colis bloqués sont trouvés, un seul colis normal est signalé pour rien, et 32 heures sont perdues en moyenne. Le manteau aurait été signalé lundi à 17 h, deux jours avant l’appel.`,
        `**Soyons honnêtes sur cette comparaison.** Une limite unique de 24 h trouve aussi les six, et plus tôt : 24 heures perdues au lieu de 32. Elle coûte 6 alertes inutiles au lieu d’une. Et nous avons choisi les quatre limites en connaissant déjà les vingt colis. Les vôtres viendront de vos propres passages, trajet par trajet : commencez large, regardez les alertes inutiles, resserrez.`,
        `Les jours sans travail comptent aussi. Un colis scanné jeudi soir ne sera peut-être pas scanné vendredi. Demandez à chaque transporteur ses jours de passage par trajet, et comptez les heures sur ces jours.`,
      ] },
      { heading: 'La liste du matin', body: [
        `L’acheteur veut une réponse sur son colis. La boutique veut autre chose : **les colis qui ont besoin de quelqu’un aujourd’hui.** Voici une liste construite pour l’exemple, classée par personne qui peut agir.`,
      ], list: [
        `**La boutique peut agir : 2.** Une étiquette créée il y a deux jours, colis jamais remis. Une adresse à confirmer après un essai manqué.`,
        `**Le transporteur doit répondre : 3.** Trois passages attendus qui ne sont pas arrivés, avec le lieu du dernier.`,
        `**L’acheteur doit choisir : 1.** Un nouvel essai, quel jour ?`,
        `**Un mot à traduire : 1.** « Code 47 », vu ce matin pour la première fois.`,
      ], after: [
        `Sept lignes au lieu de trois sites à ouvrir. Chaque ligne porte un bouton : appeler, écrire, noter la réponse, reporter à demain. **Une ligne reportée garde son âge :** un colis reporté trois fois passe en haut de la liste.`,
        `Les colis qui avancent normalement n’y figurent pas. Un écran qui montre 300 colis verts et 7 problèmes cache les 7 problèmes.`,
      ] },
      { heading: 'À quelle fréquence demander des nouvelles ?', body: [
        `Prenons 300 colis en cours, construits pour l’exemple : 60 préparés, 90 au dépôt, 110 en route, 40 en livraison. Une visite de l’oiseau est une demande au transporteur pour chaque colis du poteau.`,
      ], visual: 'visites', after: [
        `Toutes les 15 minutes, cela fait 28800 demandes par jour, soit 20 par minute, jour et nuit. Toutes les heures : 7200. Toutes les 6 heures : 1200, mais un colis en livraison peut être annoncé avec 6 heures de retard.`,
        `**Demandez selon l’étape.** Toutes les 15 minutes pour les 40 colis en livraison, toutes les 6 heures pour les 260 autres : 3840 + 1040 = 4880 demandes. Le colis qui arrive aujourd’hui reste précis, et les autres ne coûtent presque rien.`,
        `**Le mieux est que le transporteur prévienne.** Il envoie un message à votre serveur à chaque passage : on appelle cela un webhook. Gardez tout de même un tour de contrôle deux fois par jour, soit 600 demandes. La [documentation publique de Stripe](${L.webhook}), une société de paiement que nous citons comme exemple de webhook bien décrit, dit que le même événement peut arriver plus d’une fois et que l’ordre n’est pas garanti. Et un message peut se perdre : dans ce cas, la nouvelle attend ici 12 heures au plus.`,
      ] },
      { heading: 'Ce que « temps réel » veut dire ici', body: [
        `Un suivi de colis n’est pas une caméra. « Temps réel » peut seulement vouloir dire : **la page montre le dernier passage peu après l’avoir reçu.** Si le dépôt envoie ses passages le soir, aucune application ne les connaît l’après-midi.`,
      ], list: [
        `**Écrivez l’âge de l’information :** « lu il y a 12 minutes », et non « en direct ».`,
        `**Acceptez la réponse « trop de demandes ».** Un serveur peut renvoyer le code 429, et [un en-tête peut indiquer combien de temps attendre](${L.r429}). L’application attend, puis reprend. Elle n’insiste pas.`,
        `**Ne transformez pas une panne en état.** Si le site du transporteur ne répond pas, gardez le dernier état connu, avec sa date, et dites que la lecture a échoué.`,
        `**Demandez les limites par écrit** au transporteur : combien de demandes par minute, par jour, et pour combien de colis à la fois.`,
      ], after: [
        `La position du livreur sur une carte, dans la dernière heure, est un autre sujet. Il est traité dans [l’application pour livreur](${L.livreur}).`,
      ] },
      { heading: 'Quand le transporteur n’a pas d’interface', body: [
        `Une interface, ou API, est une porte prévue pour les programmes. Notre page sur les [API de livraison et de paiement en Algérie](${L.api}) recense les documentations officielles que nous avons trouvées, avec leurs sources. Sans interface, trois voies restent.`,
      ], preOrdered: [
        `**Un fichier chaque soir.** Le transporteur envoie un tableau : numéro, état, date, lieu. Votre application le lit et signale les lignes qu’elle ne comprend pas. La page affiche « mis à jour chaque soir ».`,
        `**Une saisie à la main.** La boutique note l’état après son appel, avec son nom et l’heure. Un état saisi par une personne se présente comme tel.`,
        `**Une permission écrite.** N’utilisez jamais un robot qui lit les pages du site sans accord. Demandez une autorisation écrite, avec le rythme permis. Sans elle, renoncez.`,
      ], after: [
        `Quand rien n’est possible, dites-le : « Ce transporteur ne nous envoie pas d’information. Votre numéro est le suivant, et sa page est ici. » C’est une réponse utile. Pour relier un logiciel qui n’a pas d’interface, voyez [intégrer un logiciel existant](${L.integrer}).`,
      ] },
      { heading: 'Un numéro mal tapé, et ce que l’application répond', body: [
        `« Colis introuvable » ne dit pas si le colis n’existe pas ou si le doigt a glissé. Un numéro postal permet de faire mieux, car il contient de quoi se vérifier. La [norme S10 de l’Union postale universelle](${L.upu}) décrit un identifiant de 13 caractères : deux lettres, huit chiffres, un chiffre de contrôle, deux lettres.`,
        `Ici, rien n’est construit : c’est le calcul réel de la norme, sur les chiffres de son propre exemple et quelques variantes. Choisissez une saisie.`,
      ], visual: 'numero', after: [
        `Chaque chiffre est multiplié par son poids : 8, 6, 4, 2, 3, 5, 9, 7. Pour 47312482 : 32 + 42 + 12 + 2 + 6 + 20 + 72 + 14 = 200. On divise par 11 : le reste est 2. Et 11 moins 2 donne 9, le chiffre de contrôle. Deux cas particuliers : si le résultat est 10, on écrit 0 ; s’il est 11, on écrit 5.`,
        `**Deux chiffres inversés,** 74312482 : la somme passe à 206, le reste à 8, et le chiffre attendu serait 3. Un seul échange de voisins rend ce numéro cohérent ; l’application peut donc proposer 47312482 9 et demander « est-ce celui-là ? ».`,
        `**Un chiffre faux,** 47312432 : la somme est 155, le reste 1, le chiffre attendu 0. Plusieurs corrections sont possibles. L’application ne choisit pas ; elle demande de relire l’étiquette.`,
        `**La lettre O pour zéro :** avec un vrai zéro, la somme est 194 et le chiffre attendu 4, celui qui est tapé. **Un chiffre manquant :** aucun calcul, mais une phrase claire, « huit tapés, neuf attendus ».`,
      ] },
      { heading: 'L’erreur que ce chiffre ne voit pas', body: [
        `La règle donne 5 quand le reste est 0, et aussi quand il est 6. Certaines erreurs passent donc. Le numéro 47312488 a pour somme 242, reste 0, chiffre 5. Si le premier 7 devient un 8, la somme est 248, le reste 6, et le chiffre attendu est encore 5. Le numéro faux paraît juste.`,
        `Nous avons compté toutes les erreurs possibles sur un seul des huit chiffres, pour tous les numéros : 130 909 104 passent sur 7 200 000 000, soit environ 1,8 sur 100. **C’est notre calcul, pas un chiffre de la norme.**`,
      ], after: [
        `Conséquence : un chiffre de contrôle juste veut dire « ce numéro est possible », jamais « ce colis existe ». L’application le demande ensuite au transporteur. Et avant d’afficher un état, elle peut poser une seule question à qui a tapé le numéro : la ville d’arrivée. Une mauvaise réponse n’affiche rien d’autre que « vérifiez ce numéro ».`,
      ] },
      { heading: 'Ne refusez jamais une forme inconnue', body: [
        `Un numéro de suivi n’a pas une forme unique. Sur la seule page d’accueil d’[EMS Algérie](${L.ems}), on lit parmi les exemples EE001204742DZ et ED04030611116. Le premier a la forme postale : deux lettres, neuf chiffres, deux lettres. Nous avons refait le calcul : somme 119, reste 9, chiffre 2, et il se termine bien par 2 avant les deux lettres. Le second a deux lettres suivies de onze chiffres : une autre forme, sur la même page.`,
      ], list: [
        `**Forme connue, calcul juste :** interroger le transporteur.`,
        `**Forme connue, calcul faux :** « vérifiez ce chiffre », et montrer lequel si une seule correction convient.`,
        `**Forme inconnue :** ne rien refuser. Interroger les transporteurs choisis par la personne, et dire « nous ne connaissons pas cette forme ».`,
        `**Deux transporteurs répondent :** montrer les deux, avec la date de création, et laisser choisir.`,
      ], after: [
        `La norme demande aussi qu’un même identifiant ne soit pas réutilisé pendant 12 mois. Un numéro peut donc revenir plus tard sur un autre colis : gardez toujours la date avec le numéro, et ne montrez pas à l’acheteur l’histoire du colis précédent.`,
      ] },
      { heading: 'Scanner l’étiquette plutôt que la taper', body: [
        `Pour la boutique, qui a le colis en main, la caméra du téléphone évite la saisie. La bibliothèque [ML Kit de Google](${L.mlkit}) lit les codes-barres sur l’appareil, sans connexion au réseau, dont les formats Code 128, Data Matrix et QR.`,
      ], list: [
        `**Une étiquette, plusieurs codes.** Si le code lu ne ressemble pas à un numéro de suivi, l’application le dit et propose l’autre.`,
        `**Le numéro copié d’un message.** Acceptez la phrase entière, trouvez le numéro dedans, montrez-le avant de chercher.`,
        `**Les espaces et les tirets** sont retirés pour la recherche, et le numéro est affiché en groupes faciles à relire.`,
        `**La lettre O et le chiffre 0, la lettre I et le chiffre 1.** À une place où seul un chiffre est possible, l’application propose le chiffre et le signale.`,
        `**Sans réseau,** le numéro scanné attend dans le téléphone et part plus tard, une seule fois. Voyez [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Quand les passages arrivent en retard', body: [
        `Six colis construits pour l’exemple ont été scannés dans une zone sans réseau : leurs passages arrivent des heures plus tard. Le colis 5 a été marqué « livré » par erreur. Le colis 6 a été scanné par un appareil dont l’horloge avance de quatre heures. Choisissez une règle.`,
      ], visual: 'ordre', after: [
        `**Par ordre d’arrivée,** 5 colis sur 6 affichent un état faux, et 4 messages partent à tort. Le colis 1 est livré à 12 h ; à 18 h arrive le passage de 10 h, et l’acheteur, qui a déjà ouvert son colis, lit « en livraison aujourd’hui ».`,
        `**Par heure du passage,** il reste 1 état faux et 1 message à tort : l’horloge du colis 6. **Avec une règle de plus,** « un colis livré ne repart pas tout seul, une personne vérifie », il n’y a plus d’état faux ni de message à tort, et 2 colis sont présentés à quelqu’un.`,
        `**La limite de cette règle :** si le « livré » écrit par erreur était arrivé le premier, le message serait parti, et aucune règle ne l’aurait retenu. Prévoyez donc la phrase qui corrige : « Nous avions annoncé une livraison ; elle n’a pas eu lieu. »`,
        `Dans chaque passage, gardez l’heure de l’appareil, l’heure de réception et l’identité de l’appareil. Un appareil qui envoie des passages datés du futur doit se voir dans une liste.`,
      ] },
      { heading: 'Cinq messages dans la vie d’un colis', body: [
        `Un message à chaque passage apprend à l’acheteur à ne plus les lire. Cinq occasions méritent d’interrompre quelqu’un.`,
      ], preOrdered: [
        `**Remis au transporteur :** le lien de suivi, et la période prévue.`,
        `**Retard connu :** la date annoncée a changé, voici la nouvelle, ou « date inconnue, nous demandons ».`,
        `**En livraison aujourd’hui :** la plage horaire si elle existe, et ce qu’il faut préparer, dont le paiement à la livraison si c’est le cas.`,
        `**Essai manqué :** choisissez un autre jour, avec le lien pour le faire.`,
        `**Livré :** l’heure, et quoi faire si vous n’avez rien reçu.`,
      ], after: [
        `Pour un retour, le message « livré » est remplacé par « votre colis revient à la boutique ». Un colis sans incident n’en reçoit que trois : remis, en livraison, livré.`,
        `**Aucun message la nuit.** Un passage reçu à 2 h attend le matin, et on vérifie alors qu’il est encore vrai. **Chaque message dit quoi faire,** même si c’est « rien ». Le choix entre SMS, WhatsApp et notification est traité dans [notre page sur les notifications](${L.notif}).`,
      ] },
      { heading: 'Les dernières heures, sur l’écran verrouillé', body: [
        `Android et iPhone savent afficher une activité qui avance, sur l’écran verrouillé. Elle convient à la dernière partie du trajet, pas aux quatre jours.`,
      ], list: [
        `**Sur Android,** [les mises à jour en direct](${L.live}) sont destinées aux activités en cours, lancées par la personne, où le temps compte, avec un début et une fin distincts. La page cite le suivi actif d’une livraison de repas parmi les usages convenables.`,
        `**Sur iPhone,** [une activité en direct](${L.liveact}) peut rester active jusqu’à huit heures ; ensuite, le système y met fin.`,
      ], after: [
        `Notre lecture : démarrez-la quand le colis passe « en livraison aujourd’hui », si l’acheteur l’a demandée, et arrêtez-la à la livraison ou à l’essai manqué. Avant, une page à jour suffit.`,
      ] },
      { heading: 'Un colis, deux numéros ; une commande, trois cartons', body: [
        `Deux situations cassent un suivi construit sur l’idée « une commande, un numéro ».`,
      ], list: [
        `**Le colis change de transporteur.** Le premier le confie à un second, qui colle sa propre étiquette. L’application relie les deux numéros et montre une seule histoire. Sans ce lien, le premier numéro s’arrête à « remis », et l’acheteur croit son colis perdu.`,
        `**La commande part en trois cartons.** La page affiche « 2 colis sur 3 livrés », puis la date du troisième. Un seul « livré » sur la commande serait faux.`,
        `**Un carton contient deux commandes.** Chaque acheteur voit la sienne, jamais l’autre.`,
        `**L’étiquette est remplacée.** L’ancien numéro continue de répondre et renvoie vers le nouveau.`,
      ], after: [
        `Il faut donc quatre choses distinctes dans la base : la commande, le colis, le numéro, le passage. Décidez-le le premier jour ; le changer après demande de reprendre tout l’historique.`,
      ] },
      { heading: 'Ce qu’un inconnu peut voir', body: [
        `Un numéro de suivi n’est pas un secret. Il est imprimé sur le carton, photographié, envoyé par message. Et des numéros qui se suivent peuvent être essayés un par un.`,
      ], list: [
        `**Avec le numéro seul,** la page montre l’état, la ville, les dates. Ni nom, ni adresse, ni téléphone, ni contenu, ni montant.`,
        `**Pour l’acheteur, un lien long et tiré au hasard,** envoyé par message. Il ouvre un peu plus : changer de jour, écrire à la boutique.`,
        `**Le lien cesse de fonctionner** quelque temps après la livraison. Choisissez la durée et écrivez-la.`,
        `**Les actions demandent une preuve de plus,** par exemple un code envoyé au numéro donné avec la commande.`,
        `**Le numéro du livreur n’est pas publié.** L’appel passe par la boutique, ou par un numéro relais.`,
        `**Trop de numéros essayés depuis le même endroit :** l’application ralentit, puis demande d’attendre.`,
      ], after: [
        `Un identifiant tiré au hasard ne remplace pas la vérification des droits. [L’OWASP](${L.owasp}), qui publie des conseils de sécurité, explique que des identifiants complexes peuvent rendre la découverte presque impossible, et que le contrôle d’accès reste essentiel.`,
      ] },
      { heading: 'Arabe, français, un seul sens', body: [
        `L’acheteur lit l’arabe, la boutique le français, le transporteur mélange les deux. Un état n’est donc pas un texte : c’est un code, avec une phrase par langue.`,
      ], list: [
        `**La même phrase partout.** « خرج للتوصيل اليوم » sur la page, dans le SMS et dans l’application. Deux façons de l’écrire produisent la question « est-ce différent ? ».`,
        `**Le numéro reste de gauche à droite,** même au milieu d’une phrase arabe. Vérifiez-le sur un vrai téléphone.`,
        `**Les lieux ont un nom dans chaque langue :** Tlemcen et تلمسان, pas une traduction automatique.`,
        `**Les heures et les jours sont écrits en toutes lettres :** « lundi avant 17 h » plutôt qu’une date en chiffres, qui se lit de deux façons.`,
      ] },
      { heading: 'L’acheteur n’a pas votre application', body: [
        `Qui achète un manteau une fois n’installera rien. **La page web est le produit ; l’application est un plus pour qui reçoit beaucoup de colis.**`,
      ], list: [
        `**Le lien s’ouvre depuis un SMS,** sans compte et sans mot de passe.`,
        `**La réponse est du texte, en haut de l’écran :** l’état, la prochaine étape, la date. Le logo et les images viennent après.`,
        `**Pas de carte par défaut.** Elle est lourde, et entre deux passages elle n’a rien de vrai à montrer.`,
        `**Essayez-la sur le téléphone le plus ancien de l’équipe,** avec un réseau lent, au soleil.`,
        `**Rouverte sans réseau,** elle montre la dernière version lue et son heure.`,
      ], after: [
        `L’application mobile sert surtout à deux publics : la boutique, qui scanne et traite la liste du matin, et les personnes qui attendent plusieurs colis. Voyez [nos applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Si c’est vous qui transportez', body: [
        `Une société de livraison a l’avantage de créer les passages elle-même. Les mêmes données servent alors à trois publics.`,
      ], list: [
        `**Vos boutiques clientes** voient leurs colis, et seulement les leurs, avec les états et les dates limites. Donnez-leur une interface ou un webhook : voyez [ouvrir une API à vos partenaires](${L.partenaires}).`,
        `**Vos dépôts** voient les colis entrés et pas ressortis, triés par heures d’attente.`,
        `**Votre centre d’appels** voit exactement la page que lit l’acheteur, plus l’historique complet et les notes.`,
        `**Une seule source.** Si le dépôt a un tableau et le centre d’appels un autre, ils donneront deux réponses à la même personne.`,
      ], after: [
        `Publiez aussi le sens de vos états, en une page. Une boutique qui sait que votre « Sorti » veut dire « avec le livreur » ne vous appellera pas pour le demander.`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne décide pas', body: [
        `Elle aide sur le texte ; elle ne connaît pas la route.`,
      ], list: [
        `**Regrouper les mots inconnus** et proposer un état. Une personne valide avant que l’acheteur le lise.`,
        `**Répondre à « win rah le colis ? »** en darija, en arabe ou en français, à partir des passages enregistrés, avec leur date. Mesurez les réponses justes avec les phrases de vos propres acheteurs.`,
        `**Repérer un dépôt** où des colis s’arrêtent plus longtemps que d’habitude, et le montrer à une personne.`,
        `**Résumer dix échanges** avec un transporteur avant un appel.`,
      ], after: [
        `**Trois interdits.** Elle n’invente pas de date. Elle n’écrit jamais « livré » sans passage. Elle ne promet rien au nom du transporteur. Quand l’information manque, sa réponse est « je ne sais pas, voici le dernier passage ».`,
        `Les noms, les téléphones et les adresses n’ont pas besoin d’entrer dans la question posée au modèle. Pour les garder chez vous, une [IA privée](${L.ai}) peut fonctionner sur vos serveurs.`,
      ] },
      { heading: 'La première version : une boutique, deux transporteurs, huit états', body: [
        `Commencez avec ce qui répond aux appels.`,
      ], preOrdered: [
        `**Une boutique,** la vôtre, avec de vraies commandes.`,
        `**Deux transporteurs :** celui qui a une interface, et celui qui envoie un fichier. Les deux difficultés sont là dès le début.`,
        `**Huit états et la table de traduction,** modifiable sans développeur.`,
        `**La page de l’acheteur,** en arabe et en français, ouverte par un lien.`,
        `**Une limite de silence par étape.**`,
        `**La liste du matin.**`,
        `**Deux messages :** remis au transporteur, en livraison aujourd’hui.`,
      ], after: [
        `Attendent la suite : l’application mobile, le troisième transporteur, l’IA, l’écran verrouillé, les statistiques. Si vous n’avez pas encore de boutique en ligne, commencez par [créer le site](${L.boutique}).`,
      ] },
      { heading: 'Huit erreurs à repérer avant de signer', body: [
        `Demandez à voir chacun de ces cas sur un écran.`,
      ], list: [
        `**Une barre de progression qui avance toute seule** avec le temps, sans passage.`,
        `**Une carte avec un point inventé** entre deux villes.`,
        `**« Bientôt »,** « prochainement », « dans les meilleurs délais » à la place d’une date ou de « date inconnue ».`,
        `**Un mot inconnu affiché « en route ».**`,
        `**Une panne du transporteur affichée comme un colis introuvable.**`,
        `**Un historique trié par heure de réception.**`,
        `**Le nom et le téléphone visibles** pour qui tape le numéro.`,
        `**Une limite unique,** écrite dans le code, que seule l’équipe technique peut changer.`,
      ] },
      { heading: 'Le premier mois : quatre choses à compter', body: [
        `Comptez-les avant le lancement, puis chaque semaine. Nous n’annonçons aucun résultat : ils dépendent de vos transporteurs.`,
      ], list: [
        `**Les appels et messages « où est mon colis ? »,** rapportés au nombre de colis expédiés.`,
        `**La part des colis en cours qui ont une prochaine date.** C’est la mesure de la promesse de la page.`,
        `**Les colis bloqués trouvés avant l’acheteur,** et ceux trouvés grâce à son appel.`,
        `**Les mots inconnus** reçus dans la semaine, et le temps mis à les traduire.`,
      ], after: [
        `Ajoutez les alertes pour rien. Si l’équipe les ferme sans les lire, vos limites sont trop courtes.`,
      ] },
      { heading: 'Douze phrases à mettre dans votre cahier des charges', body: [
        `Chacune se vérifie devant un écran. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Chaque colis en cours affiche le dernier passage, avec le lieu, le jour et l’heure.`,
        `Chaque colis en cours affiche la prochaine étape et sa date limite, ou « date inconnue ».`,
        `Le mot d’origine du transporteur est enregistré sans modification et visible par la boutique.`,
        `Une personne de la boutique peut changer une traduction, et les anciens colis sont relus avec la nouvelle règle.`,
        `Un mot inconnu crée une ligne dans la liste du matin et n’affiche jamais « en route ».`,
        `La limite de silence se règle par étape et par trajet, sans développeur.`,
        `L’heure du passage, l’heure de réception et l’appareil sont enregistrés séparément.`,
        `Un colis livré ne change pas d’état sans qu’une personne le confirme.`,
        `Le même événement reçu deux fois ne crée ni deux passages, ni deux messages.`,
        `Avec le numéro seul, la page ne montre ni nom, ni adresse, ni téléphone, ni contenu.`,
        `Aucun message ne part entre 21 h et 8 h (heures à choisir) ; ceux de la nuit sont vérifiés avant l’envoi.`,
        `Quand la lecture chez le transporteur échoue, la page garde le dernier état et écrit l’heure de la dernière lecture réussie.`,
      ] },
      { heading: 'L’accepter avec vingt numéros à vous', body: [
        `N’acceptez pas l’application sur une démonstration. Préparez vingt vrais numéros, et écrivez à l’avance ce que la page doit dire.`,
      ], list: [
        `**Huit colis en cours,** à des étapes différentes, chez chacun de vos transporteurs.`,
        `**Quatre colis livrés,** dont un que l’acheteur dit ne pas avoir reçu.`,
        `**Deux essais manqués et deux retours.**`,
        `**Une commande en plusieurs colis.**`,
        `**Trois numéros faux :** deux chiffres inversés, un chiffre manquant, un numéro inventé.`,
      ], after: [
        `Ajoutez deux gestes : coupez la connexion avec un transporteur pendant une heure, et envoyez deux fois le même passage. Puis notez ce que lit l’acheteur. Pour la méthode, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations, et ce que lit l’acheteur', body: [
        `Pour chaque cas : ce que fait l’application, puis la phrase affichée.`,
      ], list: [
        `**Numéro inconnu chez le transporteur.** Elle vérifie la forme et réessaie plus tard. « Le transporteur ne connaît pas encore ce numéro. Nouvelle lecture à 14 h. »`,
        `**Étiquette créée, colis jamais remis.** Après la limite, une ligne pour la boutique. « Votre colis est préparé. Il n’est pas encore parti. »`,
        `**Aucun passage depuis deux jours.** Elle compare à la limite de l’étape et alerte la boutique. « Le passage attendu n’est pas arrivé. La boutique demande des nouvelles. »`,
        `**Mauvais dépôt.** Le lieu n’est pas sur le trajet prévu : une personne vérifie. « Votre colis a été scanné à Béchar. Nous vérifions son trajet. »`,
        `**Essai manqué.** Elle propose des jours. « Le livreur est passé à 11 h. Choisissez un autre jour. »`,
        `**Livré, mais pas reçu.** Elle ouvre un dossier avec l’heure et la preuve disponible. « Dites-le à la boutique ici. Elle dispose de l’heure de remise. »`,
        `**Adresse changée en route.** Elle transmet la demande et attend l’accord. « Demande envoyée. L’ancienne adresse reste valable jusqu’à la confirmation. »`,
        `**Commande en deux cartons.** Elle suit les deux. « 1 colis sur 2 livré. Le second est attendu jeudi. »`,
        `**Retour.** Elle arrête les messages de livraison et prévient la boutique. « Votre colis revient à la boutique. Elle vous écrira. »`,
        `**Deux transporteurs.** Elle relie les deux numéros. « Votre colis continue avec un second transporteur. Ce lien reste le bon. »`,
        `**Site du transporteur en panne.** Elle garde le dernier état et réessaie. « Dernière lecture réussie : 8 h 20. »`,
        `**Même numéro réutilisé.** Elle sépare les deux colis par leur date de création. « Ce numéro correspond à un envoi de décembre. »`,
      ], after: [
        `Pour une question de responsabilité, de dédommagement ou de colis venu de l’étranger, l’application ne répond pas elle-même : voyez cela avec la société qui transporte.`,
      ] },
      { heading: 'Dix mots pour parler avec l’équipe technique', body: [
        `Une phrase chacun.`,
      ], list: [
        `**Transporteur (carrier) :** la société qui a le colis en main à cette étape.`,
        `**Événement (event) :** un passage enregistré, avec son lieu, son heure et son mot d’origine.`,
        `**Table de correspondance (status mapping) :** la traduction des mots de chaque transporteur vers vos huit états.`,
        `**Webhook :** le transporteur envoie la nouvelle à votre serveur, sans que vous la demandiez.`,
        `**Interrogation régulière (polling) :** votre serveur demande des nouvelles à intervalles choisis.`,
        `**Idempotence :** recevoir deux fois le même événement donne le même résultat que le recevoir une fois.`,
        `**Requête conditionnelle :** « envoyez-moi la réponse seulement si elle a changé » ; le serveur peut répondre 304, « non modifié ».`,
        `**Limite de débit (rate limit) :** le nombre de demandes accepté dans un temps donné.`,
        `**Chiffre de contrôle (check digit) :** un chiffre calculé à partir des autres, pour repérer une erreur de saisie.`,
        `**Délai par étape (SLA) :** le temps permis entre deux passages, pour une étape et un trajet.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de suivi de colis en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez trois noms, et posez à chacun les mêmes questions.`,
      ], list: [
        `[Entreprises de développement d’applications en Algérie](${L.topapp})`,
        `[Entreprises de logiciel sur mesure en Algérie](${L.sm})`,
        `[Applications de livraison en Algérie](${L.applis})`,
        `[API de livraison et de paiement en Algérie](${L.api})`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises en suivi de colis. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran, pas une réponse.**`,
      ], ordered: [
        `**« Que montre la page quand aucun passage n’est arrivé depuis deux jours ? »**`,
        `**« Montrez-moi où je traduis un mot nouveau d’un transporteur. »**`,
        `**« Que se passe-t-il si un passage de 10 h arrive à 18 h ? »**`,
        `**« Que voit un inconnu qui tape mon numéro ? »**`,
        `**« Comment travaillez-vous avec un transporteur qui n’a pas d’interface ? »**`,
        `**« Envoyez deux fois le même événement. Combien de messages partent ? »**`,
      ] },
      { heading: 'Symloop, et vos trois sites ouverts', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez à y voir vos propres numéros.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec la liste de vos transporteurs, vingt numéros et dix questions reçues cette semaine. Voyez [le développement logiciel](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application de suivi de colis', faq: [
        { q: 'Comment une application sait-elle où est le colis ?', a: `Elle ne le sait qu’aux moments où l’étiquette est scannée. Elle affiche le lieu et l’heure du dernier passage. Entre deux passages, elle connaît la prochaine étape attendue, pas la position.` },
        { q: 'Peut-on suivre des colis de plusieurs transporteurs dans une seule application ?', a: `Oui, si chaque transporteur donne accès à ses informations, par une interface, un fichier ou une saisie. L’application garde le mot de chacun et le traduit vers des états communs.` },
        { q: 'Le suivi est-il en temps réel ?', a: `Au mieux, la page montre un passage peu après sa réception. Si le transporteur envoie ses passages le soir, l’information a l’âge de l’envoi. Demandez que l’heure de lecture soit toujours affichée.` },
        { q: 'De quoi est fait un numéro de suivi ?', a: `Cela dépend du transporteur. Le numéro postal de la norme S10 a 13 caractères : deux lettres, huit chiffres, un chiffre de contrôle, deux lettres. D’autres sociétés ont leur propre forme.` },
        { q: 'Pourquoi l’état ne change-t-il pas ?', a: `Parce qu’aucun nouveau passage n’a été reçu : le colis attend, il voyage, ou le passage n’est pas encore transmis. Comparez l’heure du dernier passage à la prochaine étape prévue, puis interrogez la société qui transporte.` },
        { q: 'L’acheteur doit-il installer une application ?', a: `Non. Une page web ouverte depuis un SMS suffit pour un colis. L’application sert à la boutique et aux personnes qui reçoivent beaucoup de colis.` },
        { q: 'Que faire si le transporteur n’a pas d’API ?', a: `Demandez un fichier quotidien, ou notez l’état à la main avec l’heure. Ne lisez pas son site avec un robot sans permission écrite. Et affichez le rythme réel de mise à jour.` },
        { q: 'Peut-elle suivre un colis venu de l’étranger ?', a: `Oui, si le transporteur ou la poste donne ses passages. Un colis peut changer de société et de numéro en route : l’application doit relier les deux. Pour les formalités, voyez cela avec la société qui transporte.` },
        { q: 'Un inconnu peut-il voir mon colis ?', a: `Il peut taper un numéro lu sur une étiquette. La page publique ne doit donc montrer que l’état, la ville et les dates. Le reste passe par un lien long, tiré au hasard, qui cesse de fonctionner après la livraison.` },
        { q: 'Peut-elle prévenir d’un retard ?', a: `Oui, si chaque étape a une limite. Quand la date passe sans nouveau passage, la boutique est alertée. Elle doit ensuite vérifier : l’application voit un silence, pas sa cause.` },
        { q: 'Peut-on la relier à notre boutique en ligne ?', a: `Oui, si la boutique permet d’échanger des données. La commande donne le contact et la ville ; le suivi renvoie l’état et le lien. Décidez à quel endroit l’état fait référence.` },
        { q: 'Par où commencer ?', a: `Notez pendant une semaine les questions « où est mon colis ? ». Listez les mots de vos transporteurs, traduisez-les vers huit états, puis écrivez une limite par étape. Un tableau partagé suffit pour essayer avant de construire.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Le mot était vrai, et il ne disait rien.' },
      { after: 9, text: 'Une limite unique échange toujours une erreur contre une autre.' },
      { after: 25, text: 'La page web est le produit ; l’application est un plus pour qui reçoit beaucoup de colis.' },
    ],
    cta: { eyebrow: 'Vos transporteurs, vos numéros', title: 'Quel colis a besoin de quelqu’un ce matin ?', body: 'Envoyez-nous la liste de vos transporteurs, vingt numéros et les questions que vos acheteurs posent. Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.livreur, kind: 'Livreur', name: 'Application pour livreur : la preuve de livraison' },
      { href: L.plateforme, kind: 'Société de livraison', name: 'La plateforme de livraison : livreurs, encaissements, retours' },
      { href: L.notif, kind: 'Messages', name: 'Notifications : quel canal pour quel message' },
      { href: L.integrer, kind: 'Connexion', name: 'Intégrer un logiciel existant, avec ou sans API' },
      { href: L.societes, kind: 'Liste sourcée', name: 'Sociétés de livraison de colis en Algérie' },
      { href: L.api, kind: 'Liste sourcée', name: 'API de livraison et de paiement en Algérie' },
    ] },
  },
  en: {
    kind: 'Online shops, wholesalers, delivery companies, founders · Algeria · 2027',
    title: 'Parcel tracking app in Algeria (2027): delivery in progress for three days, then what?',
    dek: 'The word on the page is true, and it says nothing. Here is how to build parcel tracking that shows the next step and its date, brings several carriers together, and finds the stuck parcel before the buyer calls.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Parcel tracking app', 'Package tracking software', 'Parcel tracking in Algeria', 'Tracking number', 'Tracking parcels from several carriers', 'Stuck parcel alert', 'Tracking page for an online shop', 'Delivery status'],
    intro: [
      `**Parcel tracking app: it is useful when it says what should happen next, and by when, not only the carrier’s last word.** It is worth building your own when you ship with several companies, or when you are the company that carries.`,
      `This page is for an online shop or a wholesaler that answers “where is my parcel?” all day, for a delivery company that wants to offer its own parcel tracking in Algeria, and for anyone who wants to create an app that gathers parcels from several carriers. You do not need to know how to code.`,
      `**Are you only waiting for a parcel today? This page will not find it.** Enter your number on the website of the company that carries it. For an EMS item, the “Suivre votre colis” box is on [ems.dz](${L.ems}). If you do not know which site to open, our [list of delivery companies](${L.societes}) gives their addresses, with sources.`,
      `**The examples are constructed:** the shop, the coat, the ten questions, the twenty parcels, the 300 parcels, the six late parcels. They show a mechanism and do not measure any carrier. Only the arithmetic of the postal number is real. The official pages cited were read on 29 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'Wednesday, five in the afternoon: “it is on its way”', body: [
        `The scene is constructed for the example. A shop in Sétif sells a coat to a person in Tlemcen.`,
      ], preOrdered: [
        `**Thursday.** The shop hands the coat to the carrier and sends the tracking number to the buyer.`,
        `**Sunday, 17:00.** The parcel is scanned at the Oran depot as it leaves for Tlemcen. The page shows “Delivery in progress”.`,
        `**Monday, Tuesday, Wednesday.** The page still shows “Delivery in progress”. The buyer stays at home on Monday, for nothing.`,
        `**Wednesday, 17:00.** The buyer calls the shop. The shop opens the websites of its three carriers, finds the right one, then phones. The answer: “it is on its way”.`,
      ], after: [
        `Nobody lied. For this carrier, “delivery in progress” means that the parcel is travelling. The buyer understood that someone was about to ring the bell. Since Sunday at 17:00, that is 72 hours, no device has read the label.`,
        `**The word was true, and it said nothing.** Two pieces of information were missing: the place and time of the last scan, and the date by which the next one was expected. With them, the shop would have known on Monday at 17:00 that a question had to be asked.`,
      ] },
      { heading: 'The short answer, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**The page shows the next step and its deadline,** beside the last scan.`,
        `**The carrier’s word is kept,** and translated into one of eight common statuses.`,
        `**An unknown word goes to a person.** It never becomes “in transit” by default.`,
        `**Silence has a limit for each step and each route.** Once it is passed, the shop is told.`,
        `**The time of the scan and the time it was received are two dates.** Both are stored.`,
        `**A mistyped number gets a precise question,** not “parcel not found”.`,
        `**Five messages at most** in the life of a parcel, and none at night.`,
        `**The public page shows no name, address, phone number or contents.**`,
      ], after: [
        `**What this page does not cover.** What the driver does at the door, proof of delivery and the driver’s location: [the driver app](${L.livreur}). The whole delivery company, with money collected and returns: [the delivery platform](${L.plateforme}). The order of the stops: [delivery rounds](${L.tournees}). An address with no street number: [delivering without an address](${L.adresse}). Full trucks and consignment notes: [goods haulage](${L.marchandises}).`,
      ] },
      { heading: 'Do you need to build your own?', body: [
        `Three cases, and only one calls for an app of your own.`,
      ], preOrdered: [
        `**A few parcels a day, one carrier.** Its tracking page and its link are enough. Send the link to the buyer as soon as the parcel is handed over, with one clear sentence about what comes next. Build nothing.`,
        `**Several carriers, all known to a ready-made service.** Check it with ten numbers of your own, including one delivered parcel, one late and one returned. Look at the statuses shown, the time of the last update and the language. If all ten are right, take the service.`,
        `**Your carriers are not on its list, your rules matter, or you are the carrier.** Here, package tracking software of your own makes sense: your statuses, your limits, your page, your morning list.`,
      ], after: [
        `One test before deciding: for a week, count the “where is my parcel?” calls and write down what each person wanted to know. If the answer was already on the carrier’s page, start by sending the link in a better way.`,
      ] },
      { heading: 'Tracking sees scans, not a truck', body: [
        `A tracking app does not see the parcel. It sees **scans**: the moment when someone read the label, in one place, with one device. Between two scans, it knows nothing.`,
        `It is like following a fox in the snow. The prints say where it was. A smooth stretch does not say that it has disappeared; it says that nobody has seen it.`,
      ], after: [
        `A good page writes it down: “Last scan: Sunday, 17:00, Oran depot. No information since.” That is more honest than a small truck moving across a map when nobody knows where it is.`,
        `So every piece of information carries three times: **the time of the scan**, **the time you received it**, and **the time you last checked** with the carrier. If your checks have been failing since the morning, the page must not suggest that the parcel has not moved.`,
      ] },
      { heading: 'The same parcel, on four pages', body: [
        `Back to the coat, on Monday at 9:00. In this constructed example, a buyer has ten questions: has it left, what does this word mean, where is it, must I stay at home, is it lost, can I change the address? Change the page and see what still has to be asked by phone.`,
      ], visual: 'page', after: [
        `With the carrier’s word alone, the page answers one question out of ten, and 9 calls arrive. With a common word: 3 answers and 7 calls. With the place and time of the last scan: 6 and 4. With the next step and its date: 9 and 1.`,
        `**The date of the next step answers three questions that the last scan leaves open:** when will it arrive, must I stay at home, is it lost. Changing the address always needs a person. The page should therefore say who, and how to reach them.`,
        `The public [ParcelDelivery vocabulary of schema.org](${L.schema}) has room for this information in two fields: an earliest and a latest arrival date. It is a range, not a promise to the minute. Show it the same way.`,
      ] },
      { heading: 'The page that calms, filled in', body: [
        `This is the page for the coat, on Monday at 9:00, as the buyer should read it. The example is constructed.`,
      ], list: [
        `**Status:** in transit between two depots.`,
        `**Carrier’s word:** “Delivery in progress”.`,
        `**Last scan:** Sunday, 17:00, Oran depot, leaving for Tlemcen.`,
        `**Next step:** arrival at the Tlemcen depot, Monday before 17:00.`,
        `**Planned delivery:** Tuesday or Wednesday. A message will be sent that morning.`,
        `**What you can do now:** nothing. There is no need to stay at home today.`,
        `**To change the address or the day:** write to the shop, using this link.`,
        `**Page updated:** Monday, 9:00.`,
      ], after: [
        `And if Monday 17:00 passes without a new scan, the “Next step” line changes: “The expected scan has not arrived. The shop is asking the carrier.” Write it only if the shop really does.`,
      ] },
      { heading: 'The same page, empty, ready to copy', body: [
        `Eight lines are enough. Copy them into your message or into your specification.`,
      ], list: [
        `**Status:** [one of the eight common words]`,
        `**Carrier’s word:** [the original text, uncorrected]`,
        `**Last scan:** [day, time, place]`,
        `**Next step:** [what should happen, where, by when]`,
        `**Planned delivery:** [between which day and which day, or “date unknown”]`,
        `**What you can do now:** [one action, or “nothing”]`,
        `**A question, a change:** [who to write to, and how]`,
        `**Page updated:** [day and time of the last check]`,
      ], after: [
        `“Date unknown” is an allowed answer. An invented date produces two calls: one to ask for it, one to complain about it.`,
      ] },
      { heading: 'Eight statuses, and who has to act', body: [
        `Each carrier has its own words. Your buyers need eight. For each one, write down the meaning, what comes next, and the person who acts.`,
      ], list: [
        `**Prepared.** The label exists, the parcel is still at the shop. Next: the handover. Who acts: the shop.`,
        `**Handed to the carrier.** It has been scanned for the first time. Next: arrival at a depot. Who acts: the carrier.`,
        `**At the depot.** It is waiting to leave. Next: the road, or the delivery round. Who acts: the depot.`,
        `**In transit between two depots.** It is travelling. Next: arrival at the following depot. Who acts: the carrier.`,
        `**Out for delivery today.** It is with the driver. Next: the door. Who acts: the driver, while the buyer keeps their phone within reach.`,
        `**Missed attempt.** The driver came, and the parcel left with them. Next: a new attempt, on a chosen date. Who acts: the buyer.`,
        `**Delivered.** It has been handed over. Next: nothing. Who acts: nobody, unless the buyer says nothing arrived.`,
        `**Return.** It is going back to the shop. Next: the handover to the shop. Who acts: the shop, which writes to the buyer.`,
      ], after: [
        `We replaced “delivery in progress” with **“out for delivery today”**: the first can describe a truck between two cities, as in our scene; the second leaves no such doubt.`,
        `Do you need a ninth status? Only if it changes what someone has to do. “Sorted”, “loaded” and “checked” describe the work of the depot: keep them in the history, not in the status.`,
      ] },
      { heading: 'Translating each carrier’s words', body: [
        `At the centre is a table that the shop can edit without help. Here are five rows constructed for the example.`,
      ], list: [
        `**Carrier A, “Delivery in progress”** → in transit between two depots. Approved by a person at the shop.`,
        `**Carrier B, “Delivery in progress”** → out for delivery today. The same word, another meaning.`,
        `**Carrier B, “Customer unreachable”** → missed attempt.`,
        `**Carrier C, “Out”** → to be clarified: out of the depot towards another city, or out with the driver?`,
        `**Carrier C, “Code 47”** → unknown. A person has to ask.`,
      ], after: [
        `**Three rules.** The original word is always kept and visible. The translation depends on the carrier, never on the word alone. An unknown word is not guessed: the buyer reads “status being checked” with the last known scan, and the shop sees one more line in its list.`,
        `When a translation is corrected, older parcels must be processed again with the new rule. That is why the original word is kept: with only the translated status, the mistake can no longer be undone.`,
      ] },
      { heading: 'After how many hours is silence abnormal?', body: [
        `Here are twenty parcels constructed for the example, with the longest silence of each. Six are really stuck; their track ends at the buyer’s door, at the hour when the buyer calls. Move the limit.`,
      ], visual: 'silence', after: [
        `At 12 h, all six stuck parcels are found, but 10 normal parcels are flagged for nothing. At 24 h: six found, 6 for nothing. At 48 h: 4 found, 4 for nothing, and 44 hours lost on average before someone acts. At 96 h, there are no needless alerts left, and no parcels found either: every buyer has called first.`,
        `**A single limit always trades one error for another.** It treats a parcel that left with the driver this morning in the same way as a parcel that has started a long road.`,
      ] },
      { heading: 'One limit per step and per route', body: [
        `On the same twenty parcels, let us use four limits instead of one.`,
      ], list: [
        `**Out for delivery today: 12 hours.** By the evening, it is delivered, missed or back at the depot.`,
        `**Short road between two depots: 24 hours.** This is the coat, from Oran to Tlemcen.`,
        `**At the depot: 48 hours.** It is waiting to leave.`,
        `**Long road: 72 hours.**`,
      ], after: [
        `Result in our example: all six stuck parcels are found, only one normal parcel is flagged for nothing, and 32 hours are lost on average. The coat would have been flagged on Monday at 17:00, two days before the call.`,
        `**Let us be honest about this comparison.** A single limit of 24 h also finds all six, and sooner: 24 hours lost instead of 32. It costs 6 needless alerts instead of one. And we chose the four limits already knowing the twenty parcels. Yours will come from your own scans, route by route: start wide, look at the needless alerts, tighten.`,
        `Days off count too. A parcel scanned on Thursday evening may not be scanned on Friday. Ask each carrier which days it runs each route, and count the hours on those days.`,
      ] },
      { heading: 'The morning list', body: [
        `The buyer wants an answer about one parcel. The shop wants something else: **the parcels that need someone today.** Here is a list constructed for the example, sorted by who can act.`,
      ], list: [
        `**The shop can act: 2.** A label created two days ago, for a parcel that was never handed over. An address to confirm after a missed attempt.`,
        `**The carrier has to answer: 3.** Three expected scans that have not arrived, with the place of the last one.`,
        `**The buyer has to choose: 1.** A new attempt, on which day?`,
        `**A word to translate: 1.** “Code 47”, seen this morning for the first time.`,
      ], after: [
        `Seven lines instead of three websites to open. Each line has its buttons: call, write, note the answer, postpone until tomorrow. **A postponed line keeps its age:** a parcel postponed three times moves to the top of the list.`,
        `Parcels that are moving normally are not on it. A screen with 300 green parcels and 7 problems hides the 7 problems.`,
      ] },
      { heading: 'How often should you ask for news?', body: [
        `Take 300 parcels in progress, constructed for the example: 60 prepared, 90 at the depot, 110 in transit, 40 out for delivery. One visit of the bird is one request to the carrier for every parcel at that post.`,
      ], visual: 'visites', after: [
        `Every 15 minutes, that makes 28800 requests a day, or 20 a minute, day and night. Every hour: 7200. Every 6 hours: 1200, but a parcel out for delivery may be reported 6 hours late.`,
        `**Ask according to the step.** Every 15 minutes for the 40 parcels out for delivery, every 6 hours for the other 260: 3840 + 1040 = 4880 requests. The parcel that arrives today stays precise, and the others add little.`,
        `**It is best when the carrier tells you.** It sends a message to your server at each scan: this is called a webhook. Keep a control round twice a day all the same, which makes 600 requests. The [public documentation of Stripe](${L.webhook}), a payment company that we cite as an example of a well-described webhook, says that the same event may arrive more than once and that the order is not guaranteed. A message can also be lost: in that case, the news waits 12 hours at most here.`,
      ] },
      { heading: 'What “real time” means here', body: [
        `Parcel tracking is not a camera. “Real time” can only mean this: **the page shows the last scan soon after receiving it.** If the depot sends its scans in the evening, no app knows them in the afternoon.`,
      ], list: [
        `**Write the age of the information:** “checked 12 minutes ago”, not “live”.`,
        `**Accept the answer “too many requests”.** A server can return code 429, and [a header may say how long to wait](${L.r429}). The app waits, then starts again. It does not retry at once.`,
        `**Do not turn an outage into a status.** If the carrier’s site does not respond, keep the last known status, with its date, and say that the check failed.`,
        `**Ask the carrier for its limits in writing:** how many requests a minute, a day, and for how many parcels at once.`,
      ], after: [
        `The driver’s location on a map, in the last hour, is another subject. It is covered in [the driver app](${L.livreur}).`,
      ] },
      { heading: 'When the carrier has no interface', body: [
        `An interface, or API, is a door made for programs. Our page on [delivery and payment APIs in Algeria](${L.api}) lists the official documentation we found, with sources. Without an interface, three ways remain.`,
      ], preOrdered: [
        `**A file every evening.** The carrier sends a table: number, status, date, place. Your app reads it and flags the rows it does not understand. The page says “updated every evening”.`,
        `**An entry by hand.** The shop records the status after its call, with the name of the person and the time. A status entered by a person is shown as such.`,
        `**Written permission.** Never use a robot that reads the pages of the site without consent. Ask for written permission, with the pace allowed. Without it, do not do it.`,
      ], after: [
        `When nothing is possible, say so: “This carrier does not send us any information. Here is your number, and here is its page.” That is a useful answer. To connect software that has no interface, see [connecting existing software](${L.integrer}).`,
      ] },
      { heading: 'A mistyped number, and what the app answers', body: [
        `“Parcel not found” does not say whether the parcel does not exist or whether a finger slipped. A postal number makes it possible to do better, because it carries what is needed to check it. The [S10 standard of the Universal Postal Union](${L.upu}) describes an identifier of 13 characters: two letters, eight digits, a check digit, two letters.`,
        `Nothing is constructed here: this is the real arithmetic of the standard, on the digits of its own example and a few variations of them. Choose an entry.`,
      ], visual: 'numero', after: [
        `Each digit is multiplied by its weight: 8, 6, 4, 2, 3, 5, 9, 7. For 47312482: 32 + 42 + 12 + 2 + 6 + 20 + 72 + 14 = 200. Divide by 11: the remainder is 2. And 11 minus 2 gives 9, the check digit. There are two special cases: if the result is 10, write 0; if it is 11, write 5.`,
        `**Two digits swapped,** 74312482: the sum becomes 206, the remainder 8, and the expected digit would be 3. Only one swap of neighbours makes this number add up; the app can therefore suggest 47312482 9 and ask “is it this one?”.`,
        `**One wrong digit,** 47312432: the sum is 155, the remainder 1, the expected digit 0. Several corrections are possible. The app does not choose; it asks the person to check the label.`,
        `**The letter O for zero:** with a real zero, the sum is 194 and the expected digit is 4, the one that was typed. **One digit missing:** nothing to calculate, but a clear sentence, “eight typed, nine expected”.`,
      ] },
      { heading: 'The error this digit does not see', body: [
        `The rule gives 5 when the remainder is 0, and also when it is 6. So some errors pass. The number 47312488 has a sum of 242, remainder 0, digit 5. If the first 7 becomes an 8, the sum is 248, the remainder 6, and the expected digit is still 5. The wrong number looks right.`,
        `We counted every possible error on a single one of the eight digits, for every number: 130,909,104 pass out of 7,200,000,000, or about 1.8 in 100. **This is our calculation, not a figure from the standard.**`,
      ], after: [
        `The consequence: a correct check digit means “this number is possible”, never “this parcel exists”. The app then asks the carrier. And before showing a status, it can put a single question to the person who typed the number: the destination city. A wrong answer shows nothing more than “check this number”.`,
      ] },
      { heading: 'Never refuse a format you do not know', body: [
        `There is no single format for a tracking number. On the home page of [EMS Algeria](${L.ems}) alone, the examples include EE001204742DZ and ED04030611116. The first has the postal format: two letters, nine digits, two letters. We did the arithmetic: sum 119, remainder 9, digit 2, and it does end with 2 before the two letters. The second has two letters followed by eleven digits: another format, on the same page.`,
      ], list: [
        `**Known format, correct arithmetic:** ask the carrier.`,
        `**Known format, wrong arithmetic:** “check this digit”, and show which one if only one correction fits.`,
        `**Unknown format:** refuse nothing. Ask the carriers chosen by the person, and say “we do not know this format”.`,
        `**Two carriers answer:** show both, with the date of creation, and let the person choose.`,
      ], after: [
        `The standard also asks that the same identifier not be reused for 12 months. A number may therefore come back later on another parcel: always keep the date with the number, and do not show the buyer the history of the previous parcel.`,
      ] },
      { heading: 'Scan the label rather than type it', body: [
        `For the shop, which has the parcel in hand, the phone’s camera avoids typing. [Google’s ML Kit](${L.mlkit}) library reads barcodes on the device, with no network connection, including the Code 128, Data Matrix and QR formats.`,
      ], list: [
        `**One label, several codes.** If the code read does not look like a tracking number, the app says so and suggests the other one.`,
        `**A number copied from a message.** Accept the whole sentence, find the number in it, show it before searching.`,
        `**Spaces and dashes** are removed for the search, and the number is displayed in groups that are easy to check.`,
        `**The letter O and the digit 0, the letter I and the digit 1.** Where only a digit is possible, the app suggests the digit and says so.`,
        `**Offline,** the scanned number waits in the phone and is sent later, only once. See [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'When scans arrive late', body: [
        `Six parcels constructed for the example were scanned in an area with no network: their scans arrive hours later. Parcel 5 was marked “delivered” by mistake. Parcel 6 was scanned by a device whose clock is four hours fast. Choose a rule.`,
      ], visual: 'ordre', after: [
        `**By order of arrival,** 5 parcels out of 6 show a wrong status, and 4 messages are sent wrongly. Parcel 1 is delivered at 12:00; at 18:00 the 10:00 scan arrives, and the buyer, who has already opened the parcel, reads “out for delivery today”.`,
        `**By time of the scan,** 1 wrong status and 1 wrong message remain: the clock of parcel 6. **With one more rule,** “a delivered parcel does not leave again by itself, a person checks”, there is no wrong status and no wrong message left, and 2 parcels are put before a person.`,
        `**The limit of this rule:** if the “delivered” recorded by mistake had arrived first, the message would have been sent, and no rule would have held it back. So prepare the sentence that corrects it: “We told you that your parcel had been delivered. That was a mistake.”`,
        `For each scan, keep the time on the device, the time of receipt and the identity of the device. A device that sends scans dated in the future should appear in a list.`,
      ] },
      { heading: 'Five messages in the life of a parcel', body: [
        `A message at every scan teaches the buyer to stop reading them. Five occasions deserve to interrupt someone.`,
      ], preOrdered: [
        `**Handed to the carrier:** the tracking link, and the planned period.`,
        `**Known delay:** the date given has changed, here is the new one, or “date unknown, we are asking”.`,
        `**Out for delivery today:** the time slot if there is one, and what to prepare, including payment on delivery if that applies.`,
        `**Missed attempt:** choose another day, with the link to do it.`,
        `**Delivered:** the time, and what to do if you received nothing.`,
      ], after: [
        `For a return, the “delivered” message is replaced by “your parcel is going back to the shop”. A parcel with no incident gets only three: handed over, out for delivery, delivered.`,
        `**No messages at night.** A scan received at 2:00 waits for the morning, and is then checked again to see that it is still true. **Each message says what to do,** even when that is “nothing”. The choice between SMS, WhatsApp and notification is covered in [our page on notifications](${L.notif}).`,
      ] },
      { heading: 'The last hours, on the lock screen', body: [
        `Android and iPhone can show an activity in progress on the lock screen. It suits the last part of the journey, not the four days.`,
      ], list: [
        `**On Android,** [live updates](${L.live}) are meant for activities that are ongoing, started by the user and time-sensitive, with a distinct start and end. The page names active food delivery tracking among the appropriate uses.`,
        `**On iPhone,** [a Live Activity](${L.liveact}) can stay active for up to eight hours; the system then ends it.`,
      ], after: [
        `Our reading: start it when the parcel becomes “out for delivery today”, if the buyer asked for it, and stop it at the delivery or the missed attempt. Before that, a page that is up to date is enough.`,
      ] },
      { heading: 'One parcel, two numbers; one order, three boxes', body: [
        `Some situations break tracking that was built on the idea “one order, one number”.`,
      ], list: [
        `**The parcel changes carrier.** The first hands it to a second, which adds its own label. The app links the two numbers and shows a single history. Without that link, the first number stops at “handed over”, and the buyer believes the parcel is lost.`,
        `**The order leaves in three boxes.** The page shows “2 parcels out of 3 delivered”, then the date of the third. A single “delivered” for the order would be wrong.`,
        `**One box contains two orders.** Each buyer sees their own, never the other.`,
        `**The label is replaced.** The old number keeps working and leads to the new one.`,
      ], after: [
        `The database therefore needs four separate things: the order, the parcel, the number, the scan. Decide this on the first day; changing it later means reworking the whole history.`,
      ] },
      { heading: 'What a stranger can see', body: [
        `A tracking number is not a secret. It is printed on the box, photographed, sent in messages. And numbers that follow one another can be tried one by one.`,
      ], list: [
        `**With the number alone,** the page shows the status, the city and the dates. No name, address, phone number, contents or amount.`,
        `**For the buyer, a long link drawn at random,** sent by message. It opens a little more: change the day, write to the shop.`,
        `**The link stops working** some time after delivery. Choose how long, and write it down.`,
        `**Actions ask for one more proof,** for example a code sent to the phone number given with the order.`,
        `**The driver’s number is not published.** The call goes through the shop, or through a relay number.`,
        `**Too many numbers tried from the same place:** the app slows down, then asks the visitor to wait.`,
      ], after: [
        `A random identifier does not replace checking permissions. [OWASP](${L.owasp}), which publishes security guidance, explains that complex identifiers can make guessing practically impossible, and that access checks remain essential.`,
      ] },
      { heading: 'Arabic, French, one meaning', body: [
        `The buyer reads Arabic, the shop French, and the carrier mixes the two. So a status is not a text: it is a code, with one sentence per language.`,
      ], list: [
        `**The same sentence everywhere.** “Out for delivery today” on the page, in the SMS and in the app. Two ways of writing it produce the question “is that something different?”.`,
        `**The number stays left to right,** even in the middle of an Arabic sentence. Check it on a real phone.`,
        `**Places have a name in each language:** Tlemcen and تلمسان, not an automatic translation.`,
        `**Days are written in words:** “Monday before 17:00” rather than a date in digits, which can be read in two ways.`,
      ] },
      { heading: 'The buyer does not have your app', body: [
        `Someone who buys a coat once will install nothing. **The web page is the product; the app is an extra for people who receive many parcels.**`,
      ], list: [
        `**The link opens from an SMS,** with no account and no password.`,
        `**The answer is text, at the top of the screen:** the status, the next step, the date. The logo and the pictures come after.`,
        `**No map by default.** It is heavy, and between two scans it has nothing true to show.`,
        `**Try it on the oldest phone in the team,** on a slow network, in sunlight.`,
        `**Reopened offline,** it shows the last version read and its time.`,
      ], after: [
        `The mobile app mainly serves two groups: the shop, which scans and works through the morning list, and people who are waiting for several parcels. See [our mobile apps](${L.mobile}).`,
      ] },
      { heading: 'If you are the carrier', body: [
        `A delivery company has the advantage of creating the scans itself. The same data then serves three groups.`,
      ], list: [
        `**The shops you work for** see their parcels, and only theirs, with statuses and deadlines. Give them an interface or a webhook: see [opening an API to your partners](${L.partenaires}).`,
        `**Your depots** see the parcels that came in and have not gone out, sorted by hours of waiting.`,
        `**Your call centre** sees exactly the page the buyer is reading, plus the full history and the notes.`,
        `**A single source.** If the depot has one table and the call centre another, they will give two answers to the same person.`,
      ], after: [
        `Publish the meaning of your statuses too, on one page. A shop that knows your “Out” means “with the driver” will not call to ask.`,
      ] },
      { heading: 'Where AI helps, and where it does not decide', body: [
        `It helps with text; it does not know the road.`,
      ], list: [
        `**Grouping unknown words** and suggesting a status. A person approves before the buyer reads it.`,
        `**Answering “where is my parcel?”** in Algerian Arabic, standard Arabic or French, from the recorded scans, with their dates. Measure the correct answers with the sentences of your own buyers.`,
        `**Spotting a depot** where parcels stop for longer than before, and showing it to a person.`,
        `**Summing up ten exchanges** with a carrier before a call.`,
      ], after: [
        `**Three things it must not do.** It does not invent a date. It never writes “delivered” without a scan. It promises nothing in the carrier’s name. When the information is missing, its answer is “I do not know, here is the last scan”.`,
        `Names, phone numbers and addresses do not need to be part of the question sent to the model. To keep them in-house, [private AI](${L.ai}) can run on your own servers.`,
      ] },
      { heading: 'The first version: one shop, two carriers, eight statuses', body: [
        `Start with what answers the calls.`,
      ], preOrdered: [
        `**One shop,** yours, with real orders.`,
        `**Two carriers:** the one that has an interface, and the one that sends a file. Both difficulties are there from the start.`,
        `**Eight statuses and the translation table,** editable without a developer.`,
        `**The buyer’s page,** in Arabic and French, opened by a link.`,
        `**One silence limit per step.**`,
        `**The morning list.**`,
        `**Two messages:** handed to the carrier, out for delivery today.`,
      ], after: [
        `Left for later: the mobile app, the third carrier, AI, the lock screen, statistics. If you do not have an online shop yet, start by [creating the site](${L.boutique}).`,
      ] },
      { heading: 'Eight mistakes to spot before you sign', body: [
        `Ask to see each of these cases on a screen.`,
      ], list: [
        `**A progress bar that moves by itself** as time passes, with no scan.`,
        `**A map with an invented point** between two cities.`,
        `**“Soon”,** “shortly”, “as quickly as possible” in place of a date or of “date unknown”.`,
        `**An unknown word shown as “in transit”.**`,
        `**A carrier outage shown as a parcel not found.**`,
        `**A history sorted by time of receipt.**`,
        `**The name and phone number visible** to whoever types the number.`,
        `**A single limit,** written in the code, that only the technical team can change.`,
      ] },
      { heading: 'The first month: four things to count', body: [
        `Count them before the launch, then every week. We give no figures in advance: they depend on your carriers.`,
      ], list: [
        `**“Where is my parcel?” calls and messages,** compared with the number of parcels shipped.`,
        `**The share of parcels in progress that have a next date.** It measures whether the page keeps its promise.`,
        `**Stuck parcels found before the buyer called,** and those found thanks to the call.`,
        `**Unknown words** received during the week, and the time taken to translate them.`,
      ], after: [
        `Add the alerts raised for nothing. If the team closes them unread, your limits are too short.`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `Each one can be checked in front of a screen. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `Every parcel in progress shows the last scan, with the place, the day and the time.`,
        `Every parcel in progress shows the next step and its deadline, or “date unknown”.`,
        `The carrier’s original word is stored unchanged and visible to the shop.`,
        `A person at the shop can change a translation, and older parcels are processed again with the new rule.`,
        `An unknown word creates a line in the morning list and never shows “in transit”.`,
        `The silence limit is set by step and by route, without a developer.`,
        `The time of the scan, the time of receipt and the device are stored separately.`,
        `A delivered parcel does not change status unless a person confirms it.`,
        `The same event received twice creates neither two scans nor two messages.`,
        `With the number alone, the page shows no name, address, phone number or contents.`,
        `No message is sent between 21:00 and 8:00 (choose your hours); those of the night are checked before sending.`,
        `When the check with the carrier fails, the page keeps the last status and gives the time of the last successful check.`,
      ] },
      { heading: 'Accept it with twenty numbers of your own', body: [
        `Do not accept the app on the strength of a demo. Prepare twenty real numbers, and write down in advance what the page should say.`,
      ], list: [
        `**Eight parcels in progress,** at different steps, with each of your carriers.`,
        `**Four delivered parcels,** including one that the buyer says they did not receive.`,
        `**Two missed attempts and two returns.**`,
        `**One order in several parcels.**`,
        `**Three wrong numbers:** two digits swapped, one digit missing, one made-up number.`,
      ], after: [
        `Add two checks: cut the connection with a carrier for an hour, and send the same scan twice. Then write down what the buyer reads. For the method, see [the acceptance test document](${L.recette}).`,
      ] },
      { heading: 'Twelve situations, and what the buyer reads', body: [
        `For each case: what the app does, then the sentence shown.`,
      ], list: [
        `**Number unknown to the carrier.** It checks the format and tries again later. “The carrier does not know this number yet. Next check at 14:00.”`,
        `**Label created, parcel never handed over.** After the limit, a line for the shop. “Your parcel is prepared. It has not left yet.”`,
        `**No scan for two days.** It compares with the limit of the step and alerts the shop. “The expected scan has not arrived. The shop is asking for news.”`,
        `**Wrong depot.** The place is not on the planned route: a person checks. “Your parcel was scanned in Béchar. We are checking its route.”`,
        `**Missed attempt.** It offers days. “The driver came at 11:00. Choose another day.”`,
        `**Delivered, but not received.** It opens a case with the time and the proof available. “Tell the shop here. It has the time of the handover.”`,
        `**Address changed on the way.** It passes on the request and waits for agreement. “Request sent. The old address stays valid until it is confirmed.”`,
        `**Order in two boxes.** It follows both. “1 parcel out of 2 delivered. The second is expected on Thursday.”`,
        `**Return.** It stops the delivery messages and tells the shop. “Your parcel is going back to the shop, which will write to you.”`,
        `**Two carriers.** It links the two numbers. “Your parcel continues with a second carrier. Keep using this link.”`,
        `**Carrier’s site down.** It keeps the last status and tries again. “Last successful check: 8:20.”`,
        `**Same number reused.** It separates the two parcels by their creation date. “This number matches an item sent in December.”`,
      ], after: [
        `For a question of liability, compensation or a parcel from abroad, the app does not answer by itself: ask the company that carries the parcel.`,
      ] },
      { heading: 'Ten words for talking with the technical team', body: [
        `One sentence each.`,
      ], list: [
        `**Carrier:** the company that has the parcel at this step.`,
        `**Event:** a recorded scan, with its place, its time and its original word.`,
        `**Status mapping:** the translation of each carrier’s words into your eight statuses.`,
        `**Webhook:** the carrier sends the news to your server without being asked.`,
        `**Polling:** your server asks for news at chosen intervals.`,
        `**Idempotence:** receiving the same event twice gives the same result as receiving it once.`,
        `**Conditional request:** “send me the answer only if it has changed”; the server can reply 304, “not modified”.`,
        `**Rate limit:** the number of requests accepted in a given time.`,
        `**Check digit:** a digit calculated from the others, to catch a typing error.`,
        `**Time limit per step (SLA):** the time allowed between two scans, for one step and one route.`,
      ] },
      { heading: 'The best companies to build a parcel tracking app in Algeria', body: [
        `This page ranks nobody. Start from lists that give their sources, keep three names, and ask each one the same questions.`,
      ], list: [
        `[App development companies in Algeria](${L.topapp})`,
        `[Custom software companies in Algeria](${L.sm})`,
        `[Delivery apps in Algeria](${L.applis})`,
        `[Delivery and payment APIs in Algeria](${L.api})`,
      ], after: [
        `These lists did not check these companies’ experience with parcel tracking. Here are six questions to ask all of them, ours included. **Ask for a screen, not an answer.**`,
      ], ordered: [
        `**“What does the page show when no scan has arrived for two days?”**`,
        `**“Show me where I translate a new word from a carrier.”**`,
        `**“What happens if a 10:00 scan arrives at 18:00?”**`,
        `**“What does a stranger see when they type my number?”**`,
        `**“How do you work with a carrier that has no interface?”**`,
        `**“Send the same event twice. How many messages go out?”**`,
      ] },
      { heading: 'Symloop, and your three open websites', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Ask to see your own numbers in it.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written into the scope.`,
        `**Rated 5.0 on Clutch,** where you can read it yourself.`,
      ], after: [
        `Come with the list of your carriers, twenty numbers and ten questions received this week. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about parcel tracking apps', faq: [
        { q: 'How does an app know where the parcel is?', a: `It knows only at the moments when the label is scanned. It shows the place and time of the last scan. Between two scans, it knows the next expected step, not the location.` },
        { q: 'Can one app track parcels from several carriers?', a: `Yes, if each carrier gives access to its information, through an interface, a file or a manual entry. The app keeps each carrier’s word and translates it into common statuses.` },
        { q: 'Is the tracking in real time?', a: `At best, the page shows a scan soon after receiving it. If the carrier sends its scans in the evening, the information is as old as the last batch sent. Ask for the time of the last check to be shown at all times.` },
        { q: 'What is a tracking number made of?', a: `It depends on the carrier. The postal number of the S10 standard has 13 characters: two letters, eight digits, a check digit, two letters. Other companies have their own format.` },
        { q: 'Why does the status not change?', a: `Because no new scan has been received: the parcel is waiting, it is travelling, or the scan has not been passed on yet. Compare the time of the last scan with the next planned step, then ask the company that carries the parcel.` },
        { q: 'Does the buyer have to install an app?', a: `No. A web page opened from an SMS is enough for one parcel. The app is for the shop and for people who receive many parcels.` },
        { q: 'What if the carrier has no API?', a: `Ask for a daily file, or record the status by hand with the time. Do not read its site with a robot without written permission. And show the real pace of the updates.` },
        { q: 'Can it track a parcel coming from abroad?', a: `Yes, if the carrier or the postal service shares its scans. A parcel can change company and number on the way: the app has to link the two. For the formalities, ask the company that carries it.` },
        { q: 'Can a stranger see my parcel?', a: `They can type a number read on a label. The public page should therefore show only the status, the city and the dates. The rest goes through a long random link that stops working after delivery.` },
        { q: 'Can it warn of a delay?', a: `Yes, if each step has a limit. When the date passes without a new scan, the shop is alerted. It then has to check: the app sees a silence, not its cause.` },
        { q: 'Can it be connected to our online shop?', a: `Yes, if the shop software allows data to be exchanged. The order gives the contact and the city; the tracking sends back the status and the link. Decide which of the two is the reference for the status.` },
        { q: 'Where should we begin?', a: `For a week, write down the “where is my parcel?” questions. List your carriers’ words, translate them into eight statuses, then write one limit per step. A shared spreadsheet is enough to try it before building.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The word was true, and it said nothing.' },
      { after: 9, text: 'A single limit always trades one error for another.' },
      { after: 25, text: 'The web page is the product; the app is an extra for people who receive many parcels.' },
    ],
    cta: { eyebrow: 'Your carriers, your numbers', title: 'Which parcel needs someone this morning?', body: 'Send us the list of your carriers, twenty numbers and the questions your buyers ask. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.livreur, kind: 'Drivers', name: 'Driver app: proof of delivery' },
      { href: L.plateforme, kind: 'Delivery company', name: 'The delivery platform: drivers, money collected, returns' },
      { href: L.notif, kind: 'Messages', name: 'Notifications: which channel for which message' },
      { href: L.integrer, kind: 'Connection', name: 'Connecting existing software, with or without an API' },
      { href: L.societes, kind: 'Sourced list', name: 'Parcel delivery companies in Algeria' },
      { href: L.api, kind: 'Sourced list', name: 'Delivery and payment APIs in Algeria' },
    ] },
  },
  ar: {
    kind: 'متاجر إلكترونية، تجار جملة، شركات توصيل، مؤسسون · الجزائر · 2027',
    title: 'تطبيق تتبع الشحنات في الجزائر (2027): قيد التوصيل منذ ثلاثة أيام، وماذا بعد؟',
    dek: 'الكلمة المعروضة صحيحة، ولا تقول شيئاً. إليك كيف تبني تتبعاً يعلن الخطوة التالية وموعدها، ويجمع عدة شركات توصيل، ويجد الطرد العالق قبل أن يتصل المشتري.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق تتبع الشحنات', 'تطبيق تتبع الطرود', 'برنامج تتبع الشحنات', 'تتبع الطرود في الجزائر', 'رقم التتبع', 'تتبع الطرود مع عدة شركات توصيل', 'تنبيه الطرد العالق', 'صفحة تتبع لمتجر إلكتروني'],
    intro: [
      `**تطبيق تتبع الشحنات مفيد حين يقول ما الذي يجب أن يحدث بعد ذلك، وقبل أي موعد، لا آخر كلمة من شركة التوصيل فحسب.** ويستحق أن تبني تطبيقاً لك حين ترسل طرودك مع عدة شركات، أو حين تكون أنت من يوصلها.`,
      `هذه الصفحة موجهة إلى متجر إلكتروني أو تاجر جملة يجيب طوال اليوم عن سؤال «أين طردي؟»، وإلى شركة توصيل تريد أن تقدّم تتبع الطرود الخاص بها في الجزائر، وإلى من يريد إنشاء تطبيق يجمع طرود عدة شركات. ولا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تنتظر طرداً اليوم فحسب؟ لن تجده هذه الصفحة.** اكتب رقم التتبع في موقع الشركة التي تحمله. ولإرسالية EMS، تجد خانة التتبع في [ems.dz](${L.ems}). وإذا كنت لا تعرف أي موقع تفتح، فإن [قائمة شركات التوصيل](${L.societes}) لدينا تعطي عناوينها مع المصادر.`,
      `**الأمثلة مركّبة:** المتجر، والمعطف، والأسئلة العشرة، والطرود العشرون، والطرود الـ300، والطرود الستة المتأخرة. إنها توضح آلية، ولا تقيس أي شركة توصيل. وحده حساب الرقم البريدي حقيقي. وقد قُرئت الصفحات الرسمية المذكورة في 29 ديسمبر 2026، وقد تتغير.`,
    ],
    sections: [
      { heading: 'الأربعاء، الخامسة مساءً: «إنه في الطريق»', body: [
        `المشهد مركّب من أجل المثال. يبيع متجر في سطيف معطفاً لمشترٍ في تلمسان.`,
      ], preOrdered: [
        `**الخميس.** يسلّم المتجر المعطف إلى شركة التوصيل، ويرسل رقم التتبع إلى المشتري.`,
        `**الأحد، الخامسة مساءً.** يُمسح الطرد في مستودع وهران عند خروجه نحو تلمسان. وتعرض الصفحة «قيد التوصيل».`,
        `**الاثنين والثلاثاء والأربعاء.** ما زالت الصفحة تعرض «قيد التوصيل». ويبقى المشتري في بيته يوم الاثنين بلا فائدة.`,
        `**الأربعاء، الخامسة مساءً.** يتصل بالمتجر. فيفتح المتجر مواقع شركات التوصيل الثلاث التي يعمل معها، ويجد الشركة المعنية، ثم يتصل بها. الجواب: «إنه في الطريق».`,
      ], after: [
        `لم يكذب أحد. عبارة «قيد التوصيل» عند هذه الشركة تعني أن الطرد يسافر. وفهم المشتري أن أحداً سيطرق بابه. ومنذ الخامسة من مساء الأحد، أي منذ 72 ساعة، لم يقرأ الملصق أي جهاز.`,
        `**كانت الكلمة صحيحة، ولم تقل شيئاً.** كانت تنقص معلومتان: مكان آخر مسح وساعته، والموعد المنتظر للمسح التالي. ولو كانتا موجودتين لعرف المتجر، منذ الخامسة من مساء الاثنين، أن عليه أن يسأل.`,
      ] },
      { heading: 'الجواب المختصر، في ثمانية قرارات', body: [
        `كل قرار مشروح في ما يلي من الصفحة.`,
      ], list: [
        `**تعرض الصفحة الخطوة التالية وآخر موعد لها،** بجانب آخر مسح.`,
        `**تُحفظ كلمة شركة التوصيل كما هي،** وتُترجم إلى واحدة من ثماني حالات مشتركة.`,
        `**الكلمة المجهولة تذهب إلى شخص،** ولا تصير «في الطريق» تلقائياً.`,
        `**للصمت حد لكل مرحلة ولكل مسار.** وإذا تجاوزه الطرد، نُبّه المتجر.`,
        `**ساعة المسح وساعة وصوله إلينا تاريخان مختلفان.** ويُسجَّل الاثنان.`,
        `**الرقم المكتوب خطأً يستحق سؤالاً دقيقاً،** لا عبارة «الطرد غير موجود».`,
        `**خمس رسائل على الأكثر** في حياة الطرد، ولا رسالة في الليل.`,
        `**الصفحة العامة لا تعرض اسماً ولا عنواناً ولا هاتفاً ولا محتوى.**`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** ما يفعله الموصّل عند الباب، وإثبات التسليم، وموقع الموصّل: [تطبيق الموصّل](${L.livreur}). وشركة التوصيل كلها، مع المبالغ المحصّلة والمرتجعات: [منصة التوصيل](${L.plateforme}). وترتيب التوقفات: [جولات التوصيل](${L.tournees}). والعنوان بلا رقم شارع: [التوصيل بلا عنوان](${L.adresse}). والشاحنات الكاملة ووثائق النقل: [نقل البضائع](${L.marchandises}).`,
      ] },
      { heading: 'هل تحتاج إلى بناء تطبيقك؟', body: [
        `ثلاث حالات، وواحدة منها فقط تحتاج إلى تطبيق لك.`,
      ], preOrdered: [
        `**بضعة طرود في اليوم، مع شركة توصيل واحدة.** صفحة التتبع لديها ورابطها يكفيان. أرسل الرابط إلى المشتري فور تسليم الطرد للشركة، مع جملة واضحة عمّا سيحدث بعد ذلك. ولا تبنِ شيئاً.`,
        `**عدة شركات توصيل، تعرفها كلها خدمة جاهزة.** اختبر الخدمة بعشرة أرقام من أرقامك، منها طرد سُلّم وآخر تأخر وثالث عاد. وانظر إلى الحالات المعروضة، وساعة آخر تحديث، واللغة. وإذا كانت العشرة صحيحة، فخذ الخدمة.`,
        `**شركاتك ليست في قائمتها، أو قواعدك مهمة، أو أنت من يوصل.** هنا يصبح لبرنامج تتبع الشحنات الخاص بك معنى: حالاتك، وحدودك، وصفحتك، وقائمة صباحك.`,
      ], after: [
        `تجربة قبل القرار: عُدّ خلال أسبوع مكالمات «أين طردي؟»، واكتب ما الذي أراد كل متصل معرفته. فإذا كان الجواب موجوداً في صفحة شركة التوصيل، فابدأ بإرسال الرابط بطريقة أفضل.`,
      ] },
      { heading: 'التتبع يرى عمليات مسح، لا شاحنة', body: [
        `تطبيق التتبع لا يرى الطرد. إنه يرى **عمليات المسح**: اللحظة التي قرأ فيها شخص الملصق، في مكان ما، بجهاز ما. وبين مسح وآخر لا يعرف شيئاً.`,
        `الأمر يشبه تتبع ثعلب في الثلج. الآثار تقول أين كان. والثلج الأملس لا يقول إنه اختفى، بل يقول إن أحداً لم يره.`,
      ], after: [
        `والصفحة الجيدة تكتب ذلك: «آخر مسح: الأحد، الخامسة مساءً، مستودع وهران. لا معلومة منذ ذلك الحين.» وهذا أصدق من شاحنة صغيرة تتقدم على خريطة ولا أحد يعرف مكانها.`,
        `لذلك ترافق كل معلومة ثلاثة أوقات: **ساعة المسح**، و**الساعة التي وصل فيها إليك**، و**ساعة آخر مرة سألت فيها** شركة التوصيل. وإذا فشلت أسئلتك منذ الصباح، فلا يجوز أن توحي الصفحة بأن الطرد لم يتحرك.`,
      ] },
      { heading: 'الطرد نفسه، في أربع صفحات', body: [
        `نعود إلى المعطف، يوم الاثنين في التاسعة صباحاً. في هذا المثال المركّب عشرة أسئلة لدى المشتري: هل غادر الطرد، وماذا تعني هذه الكلمة، وأين هو، وهل أبقى في البيت، وهل ضاع، وهل أستطيع تغيير العنوان؟ غيّر الصفحة، وانظر ما الذي يبقى للسؤال عنه بالهاتف.`,
      ], visual: 'page', after: [
        `مع كلمة شركة التوصيل وحدها تجيب الصفحة عن سؤال واحد من عشرة، وتصل تسع مكالمات. ومع كلمة مشتركة: ثلاثة أجوبة وسبع مكالمات. ومع مكان آخر مسح وساعته: ستة أجوبة وأربع مكالمات. ومع الخطوة التالية وموعدها: تسعة أجوبة ومكالمة واحدة.`,
        `**موعد الخطوة التالية يجيب عن ثلاثة أسئلة يتركها آخر مسح مفتوحة:** متى يصل، وهل أبقى في البيت، وهل ضاع. أما تغيير العنوان فيحتاج دائماً إلى شخص. فلتقل الصفحة من هو، وكيف نصل إليه.`,
        `وفي [مفردات ParcelDelivery المنشورة في schema.org](${L.schema}) مكان لهذه المعلومة في خانتين: أبكر موعد للوصول، وآخر موعد له. إنها مدة بين تاريخين، لا وعد بالدقيقة. فاعرضها بالطريقة نفسها.`,
      ] },
      { heading: 'الصفحة التي تطمئن، مملوءة', body: [
        `هذه صفحة المعطف، يوم الاثنين في التاسعة صباحاً، كما ينبغي أن يقرأها المشتري. المثال مركّب.`,
      ], list: [
        `**الحالة:** في الطريق بين مستودعين.`,
        `**كلمة شركة التوصيل:** «قيد التوصيل».`,
        `**آخر مسح:** الأحد، الخامسة مساءً، مستودع وهران، خرج نحو تلمسان.`,
        `**الخطوة التالية:** الوصول إلى مستودع تلمسان، الاثنين قبل الخامسة مساءً.`,
        `**التوصيل المتوقع:** الثلاثاء أو الأربعاء. وتصل رسالة في صباح ذلك اليوم.`,
        `**ما يمكنك فعله الآن:** لا شيء. ولا حاجة إلى البقاء في البيت اليوم.`,
        `**لتغيير العنوان أو اليوم:** اكتب إلى المتجر عبر هذا الرابط.`,
        `**آخر تحديث للصفحة:** الاثنين، التاسعة صباحاً.`,
      ], after: [
        `وإذا مرت الخامسة من مساء الاثنين بلا مسح جديد، تغيّر سطر «الخطوة التالية»: «لم يصل المسح المنتظر. المتجر يسأل شركة التوصيل.» ولا تكتب هذه الجملة إلا إذا كان المتجر يفعل ذلك حقاً.`,
      ] },
      { heading: 'الصفحة نفسها، فارغة، جاهزة للنسخ', body: [
        `ثمانية أسطر تكفي. انسخها إلى رسالتك أو إلى دفتر الشروط.`,
      ], list: [
        `**الحالة:** [واحدة من الكلمات المشتركة الثماني]`,
        `**كلمة شركة التوصيل:** [النص الأصلي بلا تصحيح]`,
        `**آخر مسح:** [اليوم، والساعة، والمكان]`,
        `**الخطوة التالية:** [ما الذي يجب أن يحدث، وأين، وقبل أي موعد]`,
        `**التوصيل المتوقع:** [بين أي يوم وأي يوم، أو «الموعد غير معروف»]`,
        `**ما يمكنك فعله الآن:** [فعل واحد، أو «لا شيء»]`,
        `**لسؤال أو تغيير:** [إلى من تكتب، وبأي وسيلة]`,
        `**آخر تحديث للصفحة:** [اليوم والساعة]`,
      ], after: [
        `«الموعد غير معروف» جواب مسموح. أما الموعد المخترع فينتج مكالمتين: واحدة للسؤال عنه، وأخرى للشكوى منه.`,
      ] },
      { heading: 'ثماني حالات، ومن عليه أن يتحرك', body: [
        `لكل شركة توصيل كلماتها. أما المشترون لديك فيحتاجون إلى ثماني كلمات. اكتب لكل منها المعنى، وما يأتي بعدها، ومن عليه أن يتحرك.`,
      ], list: [
        `**جاهز.** الملصق موجود، والطرد ما زال في المتجر. التالي: التسليم للشركة. يتحرك: المتجر.`,
        `**سُلّم إلى شركة التوصيل.** مُسح أول مرة. التالي: الوصول إلى مستودع. يتحرك: شركة التوصيل.`,
        `**في المستودع.** ينتظر الخروج. التالي: الطريق، أو جولة التوصيل. يتحرك: المستودع.`,
        `**في الطريق بين مستودعين.** إنه يسافر. التالي: الوصول إلى المستودع الموالي. يتحرك: شركة التوصيل.`,
        `**خرج للتوصيل اليوم.** إنه مع الموصّل. التالي: الباب. يتحرك: الموصّل، ويُبقي المشتري هاتفه قريباً منه.`,
        `**محاولة لم تنجح.** جاء الموصّل، وعاد الطرد معه. التالي: محاولة جديدة في يوم مختار. يتحرك: المشتري.`,
        `**سُلّم.** وصل إلى صاحبه. التالي: لا شيء. يتحرك: لا أحد، إلا إذا قال المشتري إنه لم يستلم شيئاً.`,
        `**عائد.** يرجع إلى المتجر. التالي: تسليمه للمتجر. يتحرك: المتجر، ويكتب إلى المشتري.`,
      ], after: [
        `وضعنا **«خرج للتوصيل اليوم»** مكان «قيد التوصيل»: فالعبارة الثانية قد تصف شاحنة بين مدينتين، كما في مشهدنا، أما الأولى فلا تترك هذا الشك.`,
        `هل تحتاج إلى حالة تاسعة؟ فقط إذا غيّرت ما يجب أن يفعله شخص ما. أما «فُرز» و«حُمّل» و«رُوجع» فتصف عمل المستودع: احفظها في السجل، لا في الحالة.`,
      ] },
      { heading: 'ترجمة كلمات كل شركة توصيل', body: [
        `في قلب التطبيق جدول يستطيع المتجر أن يعدّله بنفسه. وهذه خمسة أسطر مركّبة من أجل المثال.`,
      ], list: [
        `**الشركة الأولى، «قيد التوصيل».** المعنى: في الطريق بين مستودعين. اعتمده شخص من المتجر.`,
        `**الشركة الثانية، «قيد التوصيل».** المعنى: خرج للتوصيل اليوم. الكلمة نفسها، والمعنى مختلف.`,
        `**الشركة الثانية، «تعذّر الاتصال بالمستلم».** المعنى: محاولة لم تنجح.`,
        `**الشركة الثالثة، «خرج».** يحتاج إلى توضيح: خرج من المستودع نحو مدينة أخرى، أم خرج مع الموصّل؟`,
        `**الشركة الثالثة، «الرمز 47».** مجهول. على شخص أن يسأل.`,
      ], after: [
        `**ثلاث قواعد.** الكلمة الأصلية محفوظة وظاهرة دائماً. والترجمة تتوقف على الشركة، لا على الكلمة وحدها. والكلمة المجهولة لا تُخمَّن: يقرأ المشتري «الحالة قيد التحقق» مع آخر مسح معروف، ويرى المتجر سطراً إضافياً في قائمته.`,
        `وحين تُصحَّح ترجمة، يجب أن تُعالَج الطرود القديمة من جديد بالقاعدة الجديدة. ولهذا نحفظ الكلمة الأصلية: فلو حفظنا الحالة المترجمة وحدها، لما أمكن إصلاح الخطأ.`,
      ] },
      { heading: 'بعد كم ساعة يصبح الصمت غير عادي؟', body: [
        `هذه عشرون طرداً مركّبة من أجل المثال، مع أطول صمت لكل منها. ستة منها عالقة فعلاً، وينتهي أثرها أمام باب المشتري في الساعة التي يتصل فيها. حرّك الحد.`,
      ], visual: 'silence', after: [
        `عند 12 ساعة تُوجد الطرود العالقة الستة كلها، لكن يُنبَّه إلى عشرة طرود عادية بلا داعٍ. وعند 24 ساعة: ستة وُجدت، وستة بلا داعٍ. وعند 48 ساعة: أربعة وُجدت، وأربعة بلا داعٍ، و44 ساعة ضائعة في المتوسط قبل أن يتحرك أحد. وعند 96 ساعة لا يبقى تنبيه بلا داعٍ، ولا يوجد أي طرد عالق أيضاً: فقد اتصل كل المشترين قبل ذلك.`,
        `**الحد الواحد يستبدل دائماً خطأً بخطأ آخر.** فهو يعامل طرداً خرج هذا الصباح مع الموصّل كما يعامل طرداً بدأ طريقاً طويلاً.`,
      ] },
      { heading: 'حد لكل مرحلة ولكل مسار', body: [
        `لنأخذ الطرود العشرين نفسها، وأربعة حدود بدل حد واحد.`,
      ], list: [
        `**خرج للتوصيل اليوم: 12 ساعة.** في المساء يكون قد سُلّم، أو لم تنجح المحاولة، أو عاد إلى المستودع.`,
        `**طريق قصير بين مستودعين: 24 ساعة.** وهذه حالة المعطف، من وهران إلى تلمسان.`,
        `**في المستودع: 48 ساعة.** ينتظر الخروج.`,
        `**طريق طويل: 72 ساعة.**`,
      ], after: [
        `النتيجة في مثالنا: وُجدت الطرود العالقة الستة، ونُبّه إلى طرد عادي واحد بلا داعٍ، وضاعت 32 ساعة في المتوسط. وكان المتجر سيُنبَّه إلى المعطف في الخامسة من مساء الاثنين، قبل المكالمة بيومين.`,
        `**ولنكن صادقين في هذه المقارنة.** حد واحد من 24 ساعة يجد الستة أيضاً، وأبكر: 24 ساعة ضائعة بدل 32. لكنه يكلّف ستة تنبيهات بلا داعٍ بدل تنبيه واحد. وقد اخترنا الحدود الأربعة ونحن نعرف الطرود العشرين مسبقاً. أما حدودك فستأتي من عمليات المسح لديك، مساراً بعد مسار: ابدأ واسعاً، وانظر إلى التنبيهات التي لا داعي لها، ثم ضيّق.`,
        `ولأيام العطلة حساب أيضاً. فالطرد الذي مُسح مساء الخميس قد لا يُمسح يوم الجمعة. اسأل كل شركة توصيل عن أيام العمل في كل مسار، وعُدّ الساعات في هذه الأيام.`,
      ] },
      { heading: 'قائمة الصباح', body: [
        `يريد المشتري جواباً عن طرده. ويريد المتجر شيئاً آخر: **الطرود التي تحتاج إلى شخص اليوم.** وهذه قائمة مركّبة من أجل المثال، مرتبة حسب من يستطيع أن يتحرك.`,
      ], list: [
        `**المتجر يستطيع أن يتحرك: طردان.** ملصق أُنشئ قبل يومين ولم يُسلَّم الطرد قط. وعنوان يجب تأكيده بعد محاولة لم تنجح.`,
        `**على شركة التوصيل أن تجيب: ثلاثة طرود.** ثلاث عمليات مسح منتظرة لم تصل، مع مكان آخر مسح.`,
        `**على المشتري أن يختار: طرد واحد.** محاولة جديدة، في أي يوم؟`,
        `**كلمة تحتاج إلى ترجمة: واحدة.** «الرمز 47»، ظهر هذا الصباح أول مرة.`,
      ], after: [
        `سبعة أسطر بدل ثلاثة مواقع تفتحها. ولكل سطر أزراره: اتصال، وكتابة، وتسجيل الجواب، وتأجيل إلى الغد. **والسطر المؤجَّل يحتفظ بعمره:** فالطرد المؤجَّل ثلاث مرات يصعد إلى أعلى القائمة.`,
        `والطرود التي تسير سيراً عادياً لا تظهر فيها. فالشاشة التي تعرض 300 طرد أخضر وسبع مشكلات تُخفي المشكلات السبع.`,
      ] },
      { heading: 'كم مرة نسأل عن الأخبار؟', body: [
        `لنأخذ 300 طرد قيد المتابعة، مركّبة من أجل المثال: 60 جاهزة، و90 في المستودع، و110 في الطريق، و40 خرجت للتوصيل. وزيارة الطائر طلب واحد إلى شركة التوصيل عن كل طرد عند ذلك العمود.`,
      ], visual: 'visites', after: [
        `كل ربع ساعة، يعني ذلك 28800 طلب في اليوم، أي 20 طلباً في الدقيقة ليلاً ونهاراً. وكل ساعة: 7200 طلب. وكل ست ساعات: 1200 طلب، لكن خبر طرد خرج للتوصيل قد يتأخر ست ساعات.`,
        `**اسأل حسب المرحلة.** كل ربع ساعة عن الطرود الـ40 التي خرجت للتوصيل، وكل ست ساعات عن الطرود الـ260 الأخرى: 3840 مع 1040، أي 4880 طلباً. يبقى خبر الطرد الذي يصل اليوم دقيقاً، ولا تثقل الطرود الأخرى على أحد.`,
        `**والأفضل أن تخبرك شركة التوصيل بنفسها.** ترسل رسالة إلى خادمك عند كل مسح، ويسمى ذلك webhook. ومع ذلك أبقِ جولة مراقبة مرتين في اليوم، أي 600 طلب. تقول [وثائق Stripe المنشورة](${L.webhook})، وهي شركة دفع نذكرها مثالاً على وصف جيد لهذه الرسائل، إن الحدث نفسه قد يصل أكثر من مرة، وإن الترتيب غير مضمون. وقد تضيع رسالة أيضاً: عندها ينتظر الخبر هنا 12 ساعة على الأكثر.`,
      ] },
      { heading: 'ماذا تعني عبارة «في الوقت الحقيقي» هنا', body: [
        `تتبع الطرد ليس كاميرا. ولا يمكن أن تعني عبارة «في الوقت الحقيقي» إلا هذا: **تعرض الصفحة آخر مسح بُعيد وصوله إليها.** فإذا كان المستودع يرسل عمليات المسح في المساء، فلا تطبيق يعرفها بعد الظهر.`,
      ], list: [
        `**اكتب عمر المعلومة:** «آخر سؤال قبل 12 دقيقة»، لا «مباشر».`,
        `**اقبل جواب «طلبات كثيرة».** قد يردّ الخادم بالرمز 429، و[قد يذكر الرد مدة الانتظار](${L.r429}). ينتظر التطبيق ثم يستأنف، ولا يلحّ.`,
        `**لا تجعل العطل حالة للطرد.** إذا لم يردّ موقع شركة التوصيل، فأبقِ آخر حالة معروفة مع تاريخها، وقل إن السؤال لم ينجح.`,
        `**اطلب الحدود مكتوبة** من شركة التوصيل: كم طلباً في الدقيقة، وفي اليوم، ولكم طرد في المرة الواحدة.`,
      ], after: [
        `أما موقع الموصّل على الخريطة في الساعة الأخيرة فموضوع آخر، تجده في [تطبيق الموصّل](${L.livreur}).`,
      ] },
      { heading: 'حين لا تملك شركة التوصيل واجهة للربط', body: [
        `الواجهة، أو API، باب مخصص للبرامج. وصفحتنا عن [واجهات التوصيل والدفع في الجزائر](${L.api}) تجمع الوثائق الرسمية التي وجدناها، مع مصادرها. وبدون واجهة تبقى ثلاث طرق.`,
      ], preOrdered: [
        `**ملف كل مساء.** ترسل الشركة جدولاً: الرقم، والحالة، والتاريخ، والمكان. يقرؤه تطبيقك وينبّه إلى الأسطر التي لا يفهمها. وتكتب الصفحة «تُحدَّث كل مساء».`,
        `**تسجيل باليد.** يسجّل المتجر الحالة بعد مكالمته، مع اسم الشخص والساعة. والحالة التي سجّلها شخص تُعرض على أنها كذلك.`,
        `**إذن مكتوب.** لا تستعمل أبداً برنامجاً آلياً يقرأ صفحات الموقع بلا موافقة. اطلب إذناً مكتوباً يحدد الوتيرة المسموحة. وبدونه، تخلَّ عن الفكرة.`,
      ], after: [
        `وحين لا يكون أي حل ممكناً، فقل ذلك: «هذه الشركة لا ترسل إلينا معلومات. هذا رقمك، وهذه صفحتها.» وهذا جواب مفيد. ولربط برنامج بلا واجهة، انظر [ربط برنامج موجود](${L.integrer}).`,
      ] },
      { heading: 'رقم مكتوب خطأً، وبماذا يجيب التطبيق', body: [
        `عبارة «الطرد غير موجود» لا تقول هل الطرد غير موجود فعلاً أم أن الإصبع أخطأ. والرقم البريدي يتيح ما هو أفضل، لأن فيه ما يكفي للتحقق منه. تصف [قاعدة S10 للاتحاد البريدي العالمي](${L.upu}) معرّفاً من 13 خانة: حرفان، ثم ثمانية أرقام، ثم رقم تحقق، ثم حرفان.`,
        `لا شيء مركّب هنا: إنه حساب القاعدة الحقيقي، على أرقام مثالها نفسه وبعض التغييرات فيها. اختر ما كُتب.`,
      ], visual: 'numero', after: [
        `يُضرب كل رقم في وزنه. والأوزان بالترتيب، وفق ما يعرضه الشكل: ثمانية، ستة، أربعة، اثنان، ثلاثة، خمسة، تسعة، سبعة. ومجموع النواتج للرقم 47312482 هو 200. نقسم على 11 فيبقى اثنان. و11 ناقص اثنين يساوي تسعة، وهو رقم التحقق. وهناك حالتان خاصتان: إذا كانت النتيجة 10 كتبنا صفراً، وإذا كانت 11 كتبنا خمسة.`,
        `**رقمان متبادلان،** 74312482: يصير المجموع 206، والباقي ثمانية، والرقم المنتظر ثلاثة. وتبديل واحد فقط بين رقمين متجاورين يجعل الرقم يستقيم، فيستطيع التطبيق أن يقترحه ويسأل: «هل يبدأ الرقم بأربعة ثم سبعة؟».`,
        `**رقم خاطئ،** 47312432: المجموع 155، والباقي واحد، والرقم المنتظر صفر. وهناك عدة تصحيحات ممكنة، فلا يختار التطبيق، بل يطلب مراجعة الملصق.`,
        `**حرف O بدل الصفر:** مع صفر حقيقي يصير المجموع 194، والرقم المنتظر أربعة، وهو المكتوب. **ورقم ناقص:** لا حساب ممكن، بل جملة واضحة: «ثمانية مكتوبة، والمنتظر تسعة».`,
      ] },
      { heading: 'الخطأ الذي لا يراه رقم التحقق', body: [
        `تعطي القاعدة خمسة حين يكون الباقي صفراً، وحين يكون ستة أيضاً. فتمرّ بعض الأخطاء. للرقم 47312488 مجموع 242، والباقي صفر، ورقم التحقق خمسة. وإذا صارت السبعة الأولى ثمانية، صار المجموع 248، والباقي ستة، والرقم المنتظر خمسة أيضاً. فيبدو الرقم الخاطئ صحيحاً.`,
        `حسبنا كل الأخطاء الممكنة في رقم واحد من الأرقام الثمانية، لكل الأرقام: يمرّ منها 130 909 104 من أصل 7 200 000 000، أي نحو 1.8 من كل مئة. **هذا حسابنا نحن، وليس عدداً مذكوراً في القاعدة.**`,
      ], after: [
        `والنتيجة: رقم التحقق الصحيح يعني «هذا الرقم ممكن»، ولا يعني أبداً «هذا الطرد موجود». بعد ذلك يسأل التطبيق شركة التوصيل. وقبل عرض أي حالة، يستطيع أن يطرح سؤالاً واحداً على من كتب الرقم: ما مدينة الوصول؟ والجواب الخاطئ لا يعرض إلا «راجع هذا الرقم».`,
      ] },
      { heading: 'لا ترفض أبداً شكلاً لا تعرفه', body: [
        `ليس لرقم التتبع شكل واحد. ففي الصفحة الرئيسية وحدها لموقع [EMS الجزائر](${L.ems}) نقرأ من بين الأمثلة EE001204742DZ وED04030611116. للأول الشكل البريدي: حرفان، ثم تسعة أرقام، ثم حرفان. وقد أعدنا الحساب: المجموع 119، والباقي تسعة، ورقم التحقق اثنان، وهو فعلاً آخر رقم قبل الحرفين الأخيرين. أما الثاني فحرفان يليهما 11 رقماً: شكل آخر في الصفحة نفسها.`,
      ], list: [
        `**شكل معروف، وحساب صحيح:** نسأل شركة التوصيل.`,
        `**شكل معروف، وحساب خاطئ:** «راجع هذا الرقم»، مع إظهار الخانة إذا كان هناك تصحيح واحد مناسب.`,
        `**شكل غير معروف:** لا نرفض شيئاً. نسأل الشركات التي اختارها الشخص، ونقول: «لا نعرف هذا الشكل».`,
        `**شركتان تجيبان:** نعرض الطردين مع تاريخ الإنشاء، ونترك الاختيار للشخص.`,
      ], after: [
        `وتطلب القاعدة أيضاً ألا يُستعمل المعرّف نفسه من جديد طوال 12 شهراً. فقد يعود الرقم لاحقاً على طرد آخر: احفظ التاريخ دائماً مع الرقم، ولا تعرض على المشتري سجل الطرد السابق.`,
      ] },
      { heading: 'امسح الملصق بدل كتابة الرقم', body: [
        `المتجر يحمل الطرد في يده، وكاميرا الهاتف تغنيه عن الكتابة. تقرأ مكتبة [ML Kit من Google](${L.mlkit}) الرموز الشريطية على الجهاز نفسه، بلا اتصال بالشبكة، ومنها Code 128 وData Matrix وQR.`,
      ], list: [
        `**ملصق واحد، وعدة رموز.** إذا كان الرمز المقروء لا يشبه رقم تتبع، قال التطبيق ذلك واقترح الرمز الآخر.`,
        `**رقم منسوخ من رسالة.** اقبل الجملة كاملة، واستخرج الرقم منها، واعرضه قبل البحث.`,
        `**المسافات والشرطات** تُحذف عند البحث، ويُعرض الرقم في مجموعات تسهل مراجعتها.`,
        `**الحرف O والصفر، والحرف I والواحد.** في الخانة التي لا تقبل إلا رقماً، يقترح التطبيق الرقم وينبّه إلى ذلك.`,
        `**بلا شبكة،** ينتظر الرقم الممسوح في الهاتف ويُرسل فيما بعد، مرة واحدة فقط. انظر [التطبيق الذي يعمل بلا إنترنت](${L.horsligne}).`,
      ] },
      { heading: 'حين تصل عمليات المسح متأخرة', body: [
        `ستة طرود مركّبة من أجل المثال مُسحت في منطقة بلا شبكة، فتصل عمليات مسحها بعد ساعات. الطرد الخامس سُجّل «سُلّم» عن طريق الخطأ. والطرد السادس مُسح بجهاز تتقدم ساعته أربع ساعات. اختر قاعدة.`,
      ], visual: 'ordre', after: [
        `**بترتيب الوصول،** تعرض خمسة طرود من ستة حالة خاطئة، وتُرسل أربع رسائل خطأً. سُلّم الطرد الأول ظهراً، وفي السادسة مساءً يصل مسح العاشرة صباحاً، فيقرأ المشتري، وقد فتح طرده، «خرج للتوصيل اليوم».`,
        `**بترتيب ساعة المسح،** تبقى حالة خاطئة واحدة ورسالة خاطئة واحدة: ساعة الجهاز في الطرد السادس. **ومع قاعدة إضافية،** «الطرد الذي سُلّم لا يخرج من جديد وحده، بل يتحقق شخص»، لا تبقى حالة خاطئة ولا رسالة خاطئة، ويُعرض طردان على شخص.`,
        `**حدود هذه القاعدة:** لو وصلت كلمة «سُلّم» المسجلة خطأً قبل غيرها، لخرجت الرسالة، ولما منعتها أي قاعدة. فجهّز الجملة التي تصحح: «أعلنّا عن تسليم لم يحدث.»`,
        `احفظ مع كل مسح ساعة الجهاز، وساعة الوصول إليك، وهوية الجهاز. والجهاز الذي يرسل عمليات مسح بتاريخ لم يأتِ بعد يجب أن يظهر في قائمة.`,
      ] },
      { heading: 'خمس رسائل في حياة الطرد', body: [
        `رسالة عند كل مسح تعلّم المشتري ألا يقرأ الرسائل. وخمس مناسبات تستحق أن نقاطع من أجلها شخصاً.`,
      ], preOrdered: [
        `**سُلّم إلى شركة التوصيل:** رابط التتبع، والمدة المتوقعة.`,
        `**تأخر معروف:** تغيّر الموعد المعلن، وهذا هو الجديد، أو «الموعد غير معروف، ونحن نسأل».`,
        `**خرج للتوصيل اليوم:** الفترة الزمنية إن وُجدت، وما يجب تحضيره، ومنه الدفع عند الاستلام إذا كان مطلوباً.`,
        `**محاولة لم تنجح:** اختر يوماً آخر، مع الرابط لذلك.`,
        `**سُلّم:** الساعة، وماذا تفعل إذا لم تستلم شيئاً.`,
      ], after: [
        `وفي حالة العودة، تحلّ رسالة «طردك عائد إلى المتجر» محل رسالة «سُلّم». والطرد الذي يسير بلا مشكلة يستلزم ثلاث رسائل فقط: سُلّم إلى الشركة، وخرج للتوصيل، وسُلّم.`,
        `**لا رسالة في الليل.** المسح الذي يصل في الثانية ليلاً ينتظر الصباح، ثم نتأكد أنه ما زال صحيحاً. **وكل رسالة تقول ماذا تفعل،** ولو كان الجواب «لا شيء». أما الاختيار بين الرسائل القصيرة وWhatsApp والإشعارات فتجده في [صفحتنا عن الإشعارات](${L.notif}).`,
      ] },
      { heading: 'الساعات الأخيرة، على شاشة القفل', body: [
        `يستطيع Android وiPhone عرض نشاط يتقدم على شاشة القفل. وهذا يناسب الجزء الأخير من الرحلة، لا الأيام الأربعة.`,
      ], list: [
        `**على Android،** [التحديثات المباشرة](${L.live}) مخصصة لأنشطة جارية، بدأها المستخدم، وللوقت فيها أهمية، ولها بداية ونهاية واضحتان. وتذكر الصفحة تتبع توصيل الطعام الجاري من بين الاستعمالات المناسبة.`,
        `**على iPhone،** [يمكن أن يبقى النشاط المباشر](${L.liveact}) فعالاً حتى ثماني ساعات، ثم ينهيه النظام.`,
      ], after: [
        `قراءتنا نحن: ابدأه حين يصير الطرد «خرج للتوصيل اليوم»، إذا طلبه المشتري، وأوقفه عند التسليم أو عند محاولة لم تنجح. وقبل ذلك تكفي صفحة محدّثة.`,
      ] },
      { heading: 'طرد واحد برقمين، وطلبية في ثلاث علب', body: [
        `بعض الحالات تعطّل تتبعاً بُني على فكرة «طلبية واحدة، رقم واحد».`,
      ], list: [
        `**ينتقل الطرد إلى شركة أخرى.** تسلّمه الأولى إلى ثانية تلصق عليه ملصقها. يربط التطبيق الرقمين ويعرض سجلاً واحداً. وبدون هذا الربط يتوقف الرقم الأول عند «سُلّم إلى الشركة»، ويظن المشتري أن طرده ضاع.`,
        `**تخرج الطلبية في ثلاث علب.** تعرض الصفحة «سُلّم طردان من ثلاثة»، ثم موعد الثالث. وكلمة «سُلّم» واحدة للطلبية كلها تكون خاطئة.`,
        `**علبة واحدة فيها طلبيتان.** يرى كل مشترٍ طلبيته، ولا يرى الأخرى أبداً.`,
        `**يُستبدل الملصق.** يبقى الرقم القديم يعمل، ويقود إلى الجديد.`,
      ], after: [
        `لذلك تحتاج قاعدة البيانات إلى أربعة أشياء منفصلة: الطلبية، والطرد، والرقم، والمسح. قرّر ذلك من اليوم الأول، فتغييره لاحقاً يستدعي إعادة العمل على السجل كله.`,
      ] },
      { heading: 'ما الذي يراه شخص غريب', body: [
        `رقم التتبع ليس سراً. إنه مطبوع على العلبة، ومصوَّر، ومرسل في الرسائل. والأرقام المتتالية يمكن تجريبها رقماً بعد رقم.`,
      ], list: [
        `**بالرقم وحده،** تعرض الصفحة الحالة والمدينة والتواريخ. لا اسم ولا عنوان ولا هاتف ولا محتوى ولا مبلغ.`,
        `**للمشتري رابط طويل مختار عشوائياً،** يصله في رسالة. وهو يفتح أكثر قليلاً: تغيير اليوم، والكتابة إلى المتجر.`,
        `**يتوقف الرابط عن العمل** بعد مدة من التسليم. اختر المدة واكتبها.`,
        `**الأفعال تطلب إثباتاً إضافياً،** مثل رمز يُرسل إلى رقم الهاتف المسجَّل في الطلبية.`,
        `**رقم هاتف الموصّل لا يُنشر.** تمر المكالمة عبر المتجر، أو عبر رقم وسيط.`,
        `**أرقام كثيرة جُرّبت من المكان نفسه:** يبطئ التطبيق، ثم يطلب الانتظار.`,
      ], after: [
        `المعرّف العشوائي لا يغني عن التحقق من الصلاحيات. توضح [OWASP](${L.owasp})، وهي جهة تنشر إرشادات أمنية، أن المعرّفات المعقدة قد تجعل التخمين شبه مستحيل، وأن التحقق من حق الوصول يبقى أساسياً.`,
      ] },
      { heading: 'العربية والفرنسية، ومعنى واحد', body: [
        `المشتري يقرأ بالعربية، والمتجر بالفرنسية، وشركة التوصيل تخلط بينهما. فالحالة إذن ليست نصاً، بل رمز له جملة في كل لغة.`,
      ], list: [
        `**الجملة نفسها في كل مكان.** «خرج للتوصيل اليوم» في الصفحة، وفي الرسالة القصيرة، وفي التطبيق. فكتابتها بطريقتين تنتج سؤالاً: «هل هذا شيء آخر؟».`,
        `**يبقى الرقم من اليسار إلى اليمين،** حتى وسط جملة عربية. تحقق من ذلك على هاتف حقيقي.`,
        `**للأماكن اسم في كل لغة:** تلمسان وTlemcen، لا ترجمة آلية.`,
        `**تُكتب الأيام بالكلمات:** «الاثنين قبل الخامسة مساءً» بدل تاريخ بالأرقام يُقرأ بطريقتين.`,
      ] },
      { heading: 'المشتري لا يملك تطبيقك', body: [
        `من يشتري معطفاً مرة واحدة لن يثبّت شيئاً. **صفحة الويب هي المنتج، والتطبيق إضافة لمن يستلم طروداً كثيرة.**`,
      ], list: [
        `**يُفتح الرابط من رسالة قصيرة،** بلا حساب ولا كلمة سر.`,
        `**الجواب نص في أعلى الشاشة:** الحالة، والخطوة التالية، والموعد. ثم يأتي الشعار والصور.`,
        `**لا خريطة تلقائية.** إنها ثقيلة، وبين مسحين ليس لديها شيء صحيح تعرضه.`,
        `**جرّبها على أقدم هاتف في الفريق،** بشبكة بطيئة، تحت الشمس.`,
        `**إذا أُعيد فتحها بلا شبكة،** عرضت آخر نسخة قُرئت وساعتها.`,
      ], after: [
        `ويفيد تطبيق الهاتف خصوصاً فئتين: المتجر، الذي يمسح الملصقات ويعالج قائمة الصباح، والأشخاص الذين ينتظرون عدة طرود. انظر [تطبيقات الهاتف لدينا](${L.mobile}).`,
      ] },
      { heading: 'إذا كنت أنت شركة التوصيل', body: [
        `لشركة التوصيل ميزة: هي التي تنشئ عمليات المسح. والبيانات نفسها تخدم عندئذ ثلاث فئات.`,
      ], list: [
        `**المتاجر التي تتعامل معك** ترى طرودها، وطرودها فقط، مع الحالات وآخر المواعيد. أعطها واجهة أو webhook: انظر [فتح API لشركائك](${L.partenaires}).`,
        `**مستودعاتك** ترى الطرود التي دخلت ولم تخرج، مرتبة حسب ساعات الانتظار.`,
        `**مركز الاتصال لديك** يرى الصفحة نفسها التي يقرؤها المشتري، ومعها السجل الكامل والملاحظات.`,
        `**مصدر واحد.** إذا كان للمستودع جدول ولمركز الاتصال جدول آخر، أعطيا جوابين للشخص نفسه.`,
      ], after: [
        `وانشر أيضاً معنى حالاتك في صفحة واحدة. فالمتجر الذي يعرف أن كلمة «خرج» لديك تعني «مع الموصّل» لن يتصل بك ليسأل.`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يقرر', body: [
        `إنه يساعد في النصوص، ولا يعرف الطريق.`,
      ], list: [
        `**جمع الكلمات المجهولة** واقتراح حالة لها. ويعتمدها شخص قبل أن يقرأها المشتري.`,
        `**الإجابة عن «وين راه الكولي؟»** بالدارجة أو بالعربية أو بالفرنسية، انطلاقاً من عمليات المسح المسجلة وتواريخها. وقِس الأجوبة الصحيحة بجمل المشترين لديك أنت.`,
        `**ملاحظة مستودع** تتوقف فيه الطرود مدة أطول من ذي قبل، وعرضه على شخص.`,
        `**تلخيص عشر رسائل** متبادلة مع شركة توصيل قبل مكالمة.`,
      ], after: [
        `**ثلاثة أمور ممنوعة عليه.** لا يخترع موعداً. ولا يكتب «سُلّم» أبداً بلا مسح. ولا يعد بشيء باسم شركة التوصيل. وحين تنقص المعلومة يكون جوابه: «لا أعرف، وهذا آخر مسح».`,
        `ولا حاجة إلى إدخال الأسماء والهواتف والعناوين في السؤال المرسل إلى النموذج. ولإبقائها لديك، يمكن أن يعمل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك.`,
      ] },
      { heading: 'النسخة الأولى: متجر واحد، وشركتا توصيل، وثماني حالات', body: [
        `ابدأ بما يجيب عن المكالمات.`,
      ], preOrdered: [
        `**متجر واحد،** متجرك، بطلبيات حقيقية.`,
        `**شركتا توصيل:** واحدة لها واجهة، وأخرى ترسل ملفاً. فتواجه الصعوبتين من البداية.`,
        `**ثماني حالات وجدول الترجمة،** يمكن تعديله بلا مطوّر.`,
        `**صفحة المشتري،** بالعربية والفرنسية، تُفتح برابط.`,
        `**حد للصمت لكل مرحلة.**`,
        `**قائمة الصباح.**`,
        `**رسالتان:** سُلّم إلى شركة التوصيل، وخرج للتوصيل اليوم.`,
      ], after: [
        `ويُؤجَّل ما عدا ذلك: تطبيق الهاتف، والشركة الثالثة، والذكاء الاصطناعي، وشاشة القفل، والإحصاءات. وإذا لم يكن لديك متجر إلكتروني بعد، فابدأ [بإنشاء الموقع](${L.boutique}).`,
      ] },
      { heading: 'ثمانية أخطاء تكتشفها قبل التوقيع', body: [
        `اطلب أن ترى كل حالة من هذه الحالات على شاشة.`,
      ], list: [
        `**شريط تقدم يتحرك وحده** مع مرور الوقت، بلا أي مسح.`,
        `**خريطة عليها نقطة مخترعة** بين مدينتين.`,
        `**«قريباً»** أو «في أقرب وقت» مكان موعد، أو مكان «الموعد غير معروف».`,
        `**كلمة مجهولة تُعرض «في الطريق».**`,
        `**عطل لدى شركة التوصيل يُعرض كأن الطرد غير موجود.**`,
        `**سجل مرتب حسب ساعة الوصول إلى التطبيق.**`,
        `**الاسم والهاتف ظاهران** لكل من يكتب الرقم.`,
        `**حد واحد** مكتوب في الشيفرة، لا يستطيع تغييره إلا الفريق التقني.`,
      ] },
      { heading: 'الشهر الأول: أربعة أشياء تعدّها', body: [
        `عُدّها قبل الإطلاق، ثم كل أسبوع. ولا نعطي أعداداً مسبقاً: فهي تتوقف على شركات التوصيل التي تعمل معها.`,
      ], list: [
        `**مكالمات ورسائل «أين طردي؟»،** مقارنةً بعدد الطرود المرسلة.`,
        `**نسبة الطرود قيد المتابعة التي لها موعد تالٍ.** وهي تقيس هل تفي الصفحة بوعدها.`,
        `**الطرود العالقة التي وُجدت قبل اتصال المشتري،** وتلك التي وُجدت بفضل اتصاله.`,
        `**الكلمات المجهولة** التي وصلت خلال الأسبوع، والوقت اللازم لترجمتها.`,
      ], after: [
        `وأضف التنبيهات التي لا داعي لها. فإذا كان الفريق يغلقها دون قراءتها، فحدودك قصيرة أكثر من اللازم.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة يمكن التحقق منها أمام شاشة. وعن بنية الوثيقة، انظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `كل طرد قيد المتابعة يعرض آخر مسح، مع المكان واليوم والساعة.`,
        `كل طرد قيد المتابعة يعرض الخطوة التالية وآخر موعد لها، أو «الموعد غير معروف».`,
        `تُحفظ كلمة شركة التوصيل الأصلية دون تعديل، ويراها المتجر.`,
        `يستطيع شخص من المتجر تغيير ترجمة، وتُعالَج الطرود القديمة من جديد بالقاعدة الجديدة.`,
        `الكلمة المجهولة تنشئ سطراً في قائمة الصباح، ولا تعرض أبداً «في الطريق».`,
        `يُضبط حد الصمت لكل مرحلة ولكل مسار، بلا مطوّر.`,
        `تُحفظ ساعة المسح وساعة الوصول والجهاز كلٌّ على حدة.`,
        `لا تتغير حالة طرد سُلّم إلا إذا أكّد ذلك شخص.`,
        `الحدث نفسه إذا وصل مرتين لا ينشئ مسحين ولا رسالتين.`,
        `بالرقم وحده، لا تعرض الصفحة اسماً ولا عنواناً ولا هاتفاً ولا محتوى.`,
        `لا تخرج أي رسالة بين التاسعة ليلاً والثامنة صباحاً (اختر ساعاتك)، ويُتحقق من رسائل الليل قبل إرسالها.`,
        `إذا فشل السؤال لدى شركة التوصيل، أبقت الصفحة آخر حالة وكتبت ساعة آخر سؤال ناجح.`,
      ] },
      { heading: 'اقبله بعشرين رقماً من أرقامك', body: [
        `لا تقبل التطبيق بعد عرض تجريبي فقط. حضّر عشرين رقماً حقيقياً، واكتب مسبقاً ما الذي يجب أن تقوله الصفحة.`,
      ], list: [
        `**ثمانية طرود قيد المتابعة،** في مراحل مختلفة، لدى كل شركة تعمل معها.`,
        `**أربعة طرود سُلّمت،** منها طرد يقول المشتري إنه لم يستلمه.`,
        `**محاولتان لم تنجحا، وطردان عائدان.**`,
        `**طلبية واحدة في عدة طرود.**`,
        `**ثلاثة أرقام خاطئة:** رقمان متبادلان، ورقم ناقص، ورقم مخترع.`,
      ], after: [
        `وأضف اختبارين: اقطع الاتصال بشركة توصيل ساعة كاملة، وأرسل المسح نفسه مرتين. ثم اكتب ما يقرؤه المشتري. وعن الطريقة، انظر [دفتر الاختبار والقبول](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة، وماذا يقرأ المشتري', body: [
        `في كل حالة: ما يفعله التطبيق، ثم الجملة المعروضة.`,
      ], list: [
        `**رقم لا تعرفه شركة التوصيل.** يتحقق من الشكل ويعيد المحاولة لاحقاً. «شركة التوصيل لا تعرف هذا الرقم بعد. السؤال التالي في الثانية بعد الظهر.»`,
        `**ملصق أُنشئ، وطرد لم يُسلَّم للشركة.** بعد الحد، سطر للمتجر. «طردك جاهز، ولم ينطلق بعد.»`,
        `**لا مسح منذ يومين.** يقارن بحد المرحلة وينبّه المتجر. «لم يصل المسح المنتظر. المتجر يسأل عن الأخبار.»`,
        `**مستودع خاطئ.** المكان ليس على المسار المتوقع، فيتحقق شخص. «مُسح طردك في بشار. نتحقق من مساره.»`,
        `**محاولة لم تنجح.** يقترح أياماً. «جاء الموصّل في الحادية عشرة صباحاً. اختر يوماً آخر.»`,
        `**سُلّم، لكنه لم يصل إلى المشتري.** يفتح ملفاً فيه الساعة والإثبات المتوفر. «أخبر المتجر من هنا. لديه ساعة التسليم.»`,
        `**تغيّر العنوان في الطريق.** ينقل الطلب وينتظر الموافقة. «أُرسل طلبك. ويبقى العنوان القديم صالحاً حتى التأكيد.»`,
        `**طلبية في علبتين.** يتتبع الاثنتين. «سُلّم طرد من اثنين. والثاني منتظر يوم الخميس.»`,
        `**عودة.** يوقف رسائل التوصيل ويخبر المتجر. «طردك عائد إلى المتجر، وسيكتب إليك.»`,
        `**شركتا توصيل.** يربط الرقمين. «يواصل طردك مع شركة ثانية. ويبقى هذا الرابط صالحاً.»`,
        `**موقع شركة التوصيل معطّل.** يُبقي آخر حالة ويعيد المحاولة. «آخر سؤال ناجح: الثامنة وعشرون دقيقة صباحاً.»`,
        `**الرقم نفسه استُعمل من جديد.** يفصل بين الطردين بتاريخ الإنشاء. «هذا الرقم يطابق إرسالية من ديسمبر.»`,
      ], after: [
        `أما أسئلة المسؤولية أو التعويض أو الطرد القادم من الخارج، فلا يجيب عنها التطبيق بنفسه: راجع فيها الشركة التي تحمل الطرد.`,
      ] },
      { heading: 'عشر كلمات للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل كلمة.`,
      ], list: [
        `**شركة التوصيل (carrier):** الشركة التي تحمل الطرد في هذه المرحلة.`,
        `**الحدث (event):** مسح مسجَّل، مع مكانه وساعته وكلمته الأصلية.`,
        `**جدول المطابقة (status mapping):** ترجمة كلمات كل شركة إلى حالاتك الثماني.`,
        `**الإخبار التلقائي (webhook):** ترسل شركة التوصيل الخبر إلى خادمك دون أن تطلبه.`,
        `**السؤال المنتظم (polling):** يسأل خادمك عن الأخبار على فترات تختارها.`,
        `**ثبات النتيجة (idempotence):** وصول الحدث نفسه مرتين يعطي نتيجة وصوله مرة واحدة.`,
        `**الطلب المشروط (conditional request):** «أرسل إليّ الجواب إذا تغيّر فقط»، وقد يردّ الخادم بالرمز 304، أي «لم يتغير».`,
        `**حد الطلبات (rate limit):** عدد الطلبات المقبول في مدة محددة.`,
        `**رقم التحقق (check digit):** رقم يُحسب من الأرقام الأخرى لاكتشاف خطأ في الكتابة.`,
        `**المدة المسموحة لكل مرحلة (SLA):** الوقت المسموح بين مسحين، لمرحلة ومسار محددين.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق تتبع الشحنات في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم تذكر مصادرها، واحتفظ بثلاثة أسماء، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات البرمجيات حسب الطلب في الجزائر](${L.sm})`,
        `[تطبيقات التوصيل في الجزائر](${L.applis})`,
        `[واجهات التوصيل والدفع في الجزائر](${L.api})`,
      ], after: [
        `ولم تتحقق هذه القوائم من خبرة هذه الشركات في تتبع الطرود. إليك ستة أسئلة تطرحها على الجميع، ونحن منهم. **واطلب شاشة، لا جواباً.**`,
      ], ordered: [
        `**«ماذا تعرض الصفحة حين لا يصل أي مسح منذ يومين؟»**`,
        `**«أروني أين أترجم كلمة جديدة من شركة توصيل.»**`,
        `**«ماذا يحدث إذا وصل مسح العاشرة صباحاً في السادسة مساءً؟»**`,
        `**«ماذا يرى شخص غريب يكتب رقمي؟»**`,
        `**«كيف تعملون مع شركة توصيل ليست لها واجهة؟»**`,
        `**«أرسلوا الحدث نفسه مرتين. كم رسالة تخرج؟»**`,
      ] },
      { heading: 'Symloop ومواقعك الثلاثة المفتوحة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** ويمكن أن تدخله الجمل الاثنتا عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض للتقدم كل أسبوعين.** اطلب أن ترى فيه أرقامك أنت.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `تعالَ بقائمة شركات التوصيل التي تعمل معها، وعشرين رقماً، وعشرة أسئلة وصلتك هذا الأسبوع. انظر [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق تتبع الشحنات', faq: [
        { q: 'كيف يعرف التطبيق أين الطرد؟', a: `لا يعرف ذلك إلا في اللحظات التي يُمسح فيها الملصق. يعرض مكان آخر مسح وساعته. وبين مسحين يعرف الخطوة التالية المنتظرة، لا الموقع.` },
        { q: 'هل يمكن تتبع الطرود مع عدة شركات توصيل في تطبيق واحد؟', a: `نعم، إذا كانت كل شركة تتيح معلوماتها عبر واجهة أو ملف أو تسجيل باليد. يحفظ التطبيق كلمة كل شركة ويترجمها إلى حالات مشتركة.` },
        { q: 'هل التتبع في الوقت الحقيقي؟', a: `في أحسن الأحوال تعرض الصفحة المسح بُعيد وصوله. وإذا كانت شركة التوصيل ترسل عمليات المسح في المساء، فعمر المعلومة من عمر آخر إرسال. اطلب أن تظهر ساعة آخر تحديث دائماً.` },
        { q: 'مم يتكوّن رقم التتبع؟', a: `يتوقف ذلك على شركة التوصيل. الرقم البريدي وفق قاعدة S10 من 13 خانة: حرفان، وثمانية أرقام، ورقم تحقق، وحرفان. ولشركات أخرى شكلها الخاص.` },
        { q: 'لماذا لا تتغير الحالة؟', a: `لأن أي مسح جديد لم يصل: الطرد ينتظر، أو يسافر، أو لم يُرسَل المسح بعد. قارن ساعة آخر مسح بالخطوة التالية المتوقعة، ثم اسأل الشركة التي تحمله.` },
        { q: 'هل على المشتري أن يثبّت تطبيقاً؟', a: `لا. تكفي لطرد واحد صفحة ويب تُفتح من رسالة قصيرة. والتطبيق للمتجر ولمن يستلم طروداً كثيرة.` },
        { q: 'ماذا نفعل إذا لم تكن لشركة التوصيل واجهة API؟', a: `اطلب ملفاً يومياً، أو سجّل الحالة باليد مع الساعة. ولا تقرأ موقعها ببرنامج آلي دون إذن مكتوب. واعرض الوتيرة الحقيقية للتحديث.` },
        { q: 'هل يستطيع تتبع طرد قادم من الخارج؟', a: `نعم، إذا كانت شركة التوصيل أو البريد تتيح عمليات المسح. وقد يغيّر الطرد شركته ورقمه في الطريق، فعلى التطبيق أن يربط بينهما. أما الإجراءات، فراجع فيها الشركة التي تحمله.` },
        { q: 'هل يستطيع شخص غريب أن يرى طردي؟', a: `يستطيع أن يكتب رقماً قرأه على ملصق. لذلك يجب ألا تعرض الصفحة العامة إلا الحالة والمدينة والتواريخ. أما الباقي فيمر عبر رابط طويل عشوائي يتوقف عن العمل بعد التسليم.` },
        { q: 'هل يستطيع التنبيه إلى تأخر؟', a: `نعم، إذا كان لكل مرحلة حد. فحين يمر الموعد بلا مسح جديد يُنبَّه المتجر. وعليه بعد ذلك أن يتحقق: فالتطبيق يرى الصمت، ولا يرى سببه.` },
        { q: 'هل يمكن ربطه بمتجرنا الإلكتروني؟', a: `نعم، إذا كان برنامج المتجر يسمح بتبادل البيانات. تعطي الطلبية رقم الاتصال والمدينة، ويعيد التتبع الحالة والرابط. وقرّر أي المكانين هو المرجع في الحالة.` },
        { q: 'من أين نبدأ؟', a: `سجّل خلال أسبوع أسئلة «أين طردي؟». واجمع كلمات شركات التوصيل لديك، وترجمها إلى ثماني حالات، ثم اكتب حداً لكل مرحلة. ويكفي جدول مشترك للتجربة قبل البناء.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'كانت الكلمة صحيحة، ولم تقل شيئاً.' },
      { after: 9, text: 'الحد الواحد يستبدل دائماً خطأً بخطأ آخر.' },
      { after: 25, text: 'صفحة الويب هي المنتج، والتطبيق إضافة لمن يستلم طروداً كثيرة.' },
    ],
    cta: { eyebrow: 'شركات التوصيل لديك، وأرقامك', title: 'أي طرد يحتاج إلى شخص هذا الصباح؟', body: 'أرسل إلينا قائمة شركات التوصيل التي تعمل معها، وعشرين رقماً، والأسئلة التي يطرحها المشترون. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للتقدم كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.livreur, kind: 'الموصّل', name: 'تطبيق الموصّل: إثبات التسليم' },
      { href: L.plateforme, kind: 'شركة التوصيل', name: 'منصة التوصيل: الموصّلون والتحصيل والمرتجعات' },
      { href: L.notif, kind: 'الرسائل', name: 'الإشعارات: أي قناة لأي رسالة' },
      { href: L.integrer, kind: 'الربط', name: 'ربط برنامج موجود، مع API أو بدونه' },
      { href: L.societes, kind: 'قائمة موثقة', name: 'شركات توصيل الطرود في الجزائر' },
      { href: L.api, kind: 'قائمة موثقة', name: 'واجهات التوصيل والدفع في الجزائر' },
    ] },
  },
};

const KEYWORDS = "application suivi colis, application de suivi de colis, logiciel suivi de colis, logiciel de suivi de colis, suivi colis algérie, numéro de suivi, suivre un colis avec plusieurs transporteurs, alerte colis bloqué, parcel tracking app, package tracking software, parcel tracking Algeria, tracking number, تطبيق تتبع الشحنات, تطبيق تتبع الطرود, برنامج تتبع الشحنات, رقم التتبع";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
