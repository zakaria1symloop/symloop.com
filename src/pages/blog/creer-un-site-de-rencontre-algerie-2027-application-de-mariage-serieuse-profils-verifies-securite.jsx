import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-site-de-rencontre-algerie-2027-application-de-mariage-serieuse-profils-verifies-securite.mjs';

const SLUG = 'creer-un-site-de-rencontre-algerie-2027-application-de-mariage-serieuse-profils-verifies-securite';
const FIGURES = ['plateau', 'broche', 'coupelles', 'maillons', 'sautoir'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  saas: '/developpement-saas-algerie/',
  web: '/top-agences-creation-site-web-algerie/',
  cyber: '/entreprises-cybersecurite-algerie/',
  free: '/freelance-algerie/',
  social: '/blog/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  mariage: '/blog/creer-equivalent-mariages-net-algerie-2027-salle-des-fetes-reservation-depuis-la-france-acompte-dates/',
  annonces: '/blog/comment-creer-un-site-d-annonces-en-algerie-2027-depot-d-annonce-moderation-fausses-annonces-recherche-mise-en-avant-comptes-pro/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  saasblog: '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  ftc: 'https://consumer.ftc.gov/articles/what-know-about-romance-scams',
  apple12: 'https://developer.apple.com/app-store/review/guidelines/#1.2',
  apple43: 'https://developer.apple.com/app-store/review/guidelines/#4.3',
  appledel: 'https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion',
  gugc: 'https://support.google.com/googleplay/android-developer/answer/9876937',
  gchild: 'https://support.google.com/googleplay/android-developer/answer/14747720',
  gminor: 'https://support.google.com/googleplay/android-developer/answer/16838200',
  gdel: 'https://support.google.com/googleplay/android-developer/answer/13327111',
  owasp: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
};

const CONTENT = {
  fr: {
    kind: 'Mariage, rencontre sérieuse · Fondateurs, associations · Algérie · 2027',
    title: 'Créer un site de rencontre en Algérie (2027) : application de mariage sérieuse, profils vérifiés, sécurité',
    dek: 'Un fermoir a deux moitiés, et aucune ne se ferme seule. Voici comment construire une plateforme de mariage ou de rencontre sérieuse, pour adultes, où les gens se trouvent vraiment, et où la sécurité passe avant l’algorithme.',
    publishedAt: 'Décembre 2026', readTime: '31 min de lecture', author: 'Symloop', about: ['Créer un site de rencontre', 'Créer une application de rencontre', 'Créer un site de mariage', 'Application de mariage', 'Application de mariage musulman', 'Site de mariage Algérie', 'Site de rencontre sérieux', 'Développer une application de rencontre', 'Vérification de profil', 'Modération'],
    intro: [
      `**Créer un site de rencontre, c’est fabriquer un fermoir de collier : deux moitiés, chacune solide, et rien qui se ferme sans que les deux avancent.** Avec, à côté, une petite chaîne de sûreté.`,
      `Vous voulez créer une application de rencontre sérieuse, ou une application de mariage, en Algérie ou depuis la diaspora. Ou votre association présente déjà des gens à la main, dans un cahier ou par messages. Ou votre site existe, rempli de profils vides et de photos volées. Ou l’on vous demande de juger un tel projet. Ou votre idée met aussi deux côtés face à face : partenaires de sport, colocation, mentors. Cette page est pour vous.`,
      `**Tout ce qui suit concerne des adultes, 18 ans et plus.**`,
      `**Une précision, une seule fois.** Les données personnelles, les pièces d’identité, le mariage et les contenus ont leurs règles, et chaque famille a ses convictions. Demandez à l’autorité compétente, à une personne du métier, ou à quelqu’un en qui vous avez confiance : cette page n’en résume aucune. Le site, les membres, les zones, les demandes, les tentatives et les heures qui suivent sont des exemples construits. Les pages officielles citées ont été lues le 28 décembre 2026.`,
    ],
    sections: [
      { heading: 'Un dimanche à Tiaret, deux profils', body: [
        `La scène est inventée. Un site ouvre avec 1 200 membres, dans 48 wilayas. La page d’accueil est fière du nombre.`,
        `Dimanche, à Tiaret, une personne s’inscrit. Elle donne son âge, sa ville, ce qu’elle cherche. Elle voit deux profils. L’un n’a pas été ouvert depuis le printemps. La même semaine, un autre membre reçoit 63 messages en deux jours. Il en lit quatre, puis ferme son compte. Alors on commande un meilleur algorithme.`,
      ], after: [
        `Regardez plutôt l’établi d’un orfèvre. Un fermoir a deux moitiés. Chacune doit être saine. Il se ferme seulement si les deux s’avancent. Et une chaîne fine le retient, au cas où il s’ouvrirait.`,
        `D’où quatre idées. Ce qui compte, ce sont les membres qui peuvent vraiment se rencontrer, pas le total : on ouvre étroit. Rien ne s’ouvre sans un oui des deux côtés. La sécurité se dessine avant les affinités. **Et réussir, c’est voir partir deux membres : prévoyez-le, et soyez-en fier.**`,
      ] },
      { heading: 'Pour qui est cette page, et pour qui elle n’est pas', body: [
        `Elle s’adresse à ceux qui construisent. Selon votre place, commencez ici.`,
      ], list: [
        `**Vous partez d’une idée :** lisez d’abord « Ouvrir étroit », puis « Avant la première ligne de code ».`,
        `**Vous présentez déjà des gens à la main :** votre cahier vaut plus que vous ne le croyez. Allez à « La fiche ».`,
        `**Votre site se remplit de profils volés :** allez aux cinq verrous, puis au signalement qui attend.`,
        `**Vous jugez un projet :** prenez les huit nombres à mesurer et les sept questions de la fin.`,
        `**Vous avez une autre idée à deux côtés :** remplacez « rencontre » par « match de tennis » ou « chambre à partager ». La mécanique reste la même.`,
      ], after: [
        `**Vous cherchez une personne avec qui faire votre vie ?** Nous vous le souhaitons sincèrement, mais nous ne présentons personne et nous ne publions aucun numéro. Une seule ligne, pour vous, où que vous cherchiez : jamais d’argent à quelqu’un que vous n’avez pas rencontré, c’est aussi [le conseil d’un organisme public américain](${L.ftc}) ; jamais un code reçu par SMS ; premier rendez-vous dans un lieu public ; et un proche prévenu.`,
        `**Vous vous mariez et vous voulez une page pour la fête ?** C’est un autre projet, plus simple : une page avec la date, le lieu et les réponses des invités. Toutes nos félicitations.`,
        `D’autres pages traitent les voisins de ce sujet : [un réseau social avec un fil](${L.social}), [un site d’annonces](${L.annonces}), [la réservation d’une salle des fêtes](${L.mariage}).`,
      ] },
      { heading: '« Rencontre », pour vos membres, veut dire quoi ?', body: [
        `Le même mot cache des attentes très différentes. Deux personnes honnêtes peuvent se décevoir, simplement parce que le site n’a rien dit. Choisissez une promesse.`,
      ], list: [
        `**Le mariage.** Créer un site de mariage, c’est réunir des gens qui le disent dès la première ligne.`,
        `**Une relation sérieuse,** qui prendra le temps qu’il faudra.`,
        `**Une seconde union,** après un divorce ou un deuil. Les questions ne sont pas les mêmes, et les enfants comptent.`,
        `**Les gens d’un même métier,** aux horaires que les autres comprennent mal.`,
        `**Des personnes en situation de handicap,** qui veulent parler d’elles avant de parler de soins. Construisez avec elles, pas pour elles.`,
        `**La diaspora et le pays.** Deux fuseaux, deux calendriers, et une question à poser tôt : où vivrait-on ?`,
        `**Une conviction partagée.** Une application de mariage musulman, par exemple, parle à des membres qui veulent le dire d’emblée. Ce sont eux qui l’écrivent. Le site ne devine rien et ne juge personne.`,
      ], after: [
        `Écrivez la promesse en une phrase, et montrez-la avant l’inscription. « Ici, on cherche à se marier, et on le dit. » **Une personne qui s’en va à cette phrase vous rend service : elle ne fera perdre de temps à personne.**`,
      ] },
      { heading: 'Six projets, et pas deux fois le même fermoir', body: [
        `« Un site de rencontre sérieux. » Pour qui, et pour quel geste ? Trouvez votre ligne : le geste qui compte, ce que l’on craint, ce qui tue le projet.`,
      ], preOrdered: [
        `**Le site de mariage national.** Le geste : voir assez de monde près de chez soi. La crainte : être reconnu par un collègue. Ce qui tue le projet : ouvrir partout le premier jour.`,
        `**L’association, la personne qui présente les gens.** Le geste : proposer une personne à une autre, avec deux phrases. La crainte : perdre la confiance gagnée en vingt ans. Ce qui tue le projet : remplacer cette personne au lieu de l’aider.`,
        `**La diaspora et l’Algérie.** Le geste : parler, puis se voir pendant un séjour. La crainte : l’argent demandé, la promesse vague. Ce qui tue le projet : ignorer les dates des vacances.`,
        `**Une ville, ou un métier.** Le geste : se retrouver un samedi. La crainte : que tout le monde se connaisse. Ce qui tue le projet : montrer les visages trop tôt.`,
        `**Les plus de 50 ans.** Le geste : écrire tranquillement, avec de grandes lettres. La crainte : passer pour ridicule. Ce qui tue le projet : une interface pensée pour quelqu’un d’autre.`,
        `**Une autre idée à deux côtés.** Le geste : dire « je suis libre mardi ». La crainte : attendre une réponse qui ne vient pas. Ce qui tue le projet : un seul côté rempli. Pour des artisans et des clients, voyez [la plateforme de mise en relation](${L.relation}).`,
      ], after: [
        `**Vous hésitez entre deux lignes ? Prenez celle dont vous connaissez déjà vingt personnes par leur prénom.**`,
      ] },
      { heading: 'Ouvrir étroit : 1 200 membres, une seule question', body: [
        `Prenons nos 1 200 membres d’exemple, et partageons-les entre les zones ouvertes. Une règle simple : avec 8 zones, la plus grande reçoit 8 parts, la suivante 7, et la dernière une seule.`,
        `Pour une personne donnée, nous supposons que 30 % des membres ont l’âge qui convient, que 50 % cherchent la même chose, et que 40 % ont ouvert le site ce mois-ci. Il en reste 6 %. **Ouvrez des zones une à une, et regardez les cases, pas le total.**`,
      ], visual: 'plateau', after: [
        `Avec 1 zone, chacun trouve 72 personnes. Avec 8 zones, le membre du milieu, celui qui a autant de membres mieux servis que moins bien servis, en trouve 12, et deux zones en ont moins de 5. Avec 24 zones, il en trouve 4, 18 zones passent sous 5, et la plus petite compte 4 membres et personne à proposer.`,
        `Le total n’a pas bougé. Le choix a fondu. C’est un calcul simple : il ignore ceux qui acceptent de voyager, et suppose le même mélange partout. Mais il suffit pour décider.`,
      ], ordered: [
        `**Ouvrez une ou deux zones,** celles où vous avez déjà des gens.`,
        `**Écrivez un seuil avant de commencer.** Par exemple : on ouvre la suivante quand le membre du milieu trouve au moins 10 personnes actives.`,
        `**Ailleurs, une liste d’attente franche.** « Nous n’ouvrons pas encore ici. Il y a 31 inscrits. Voulez-vous être prévenu ? »`,
        `**Comptez les actifs, pas les inscrits.** Un profil endormi depuis trois mois se retire de la vitrine, et la personne en est prévenue.`,
      ] },
      { heading: 'Avant la première ligne de code', body: [
        `Rien de tout cela ne demande une application. Un carnet, un téléphone, et de la délicatesse.`,
      ], preOrdered: [
        `**Dix entretiens.** Cinq personnes qui cherchent, trois qui ont trouvé, deux qui ont renoncé. Une seule question ouverte : « Racontez-moi la dernière fois. » Puis on écoute.`,
        `**Vingt fiches écrites à la main,** avec l’accord de chacun. Vous verrez vite quelles questions aident, et lesquelles gênent.`,
        `**Une semaine de présentations faites par une personne.** Elle lit les vingt fiches, propose cinq rapprochements, et explique chacun en une phrase.`,
        `**Un appel, huit jours après.** « Est-ce que cela a été utile ? Qu’est-ce qui vous a mis mal à l’aise ? »`,
      ], after: [
        `Les phrases de cette personne, « je vous propose Samir parce que vous voulez tous les deux rester à Oran », sont le vrai cahier des charges. **Si une personne attentive n’arrive pas à proposer avec vingt fiches, un programme n’y arrivera pas avec deux mille.**`,
      ] },
      { heading: 'La fiche : peu de questions, chacune sert à décider', body: [
        `Imaginez quarante questions, un soir, après le travail. À la douzième, on pose le téléphone. Pour chaque question, demandez-vous : qui prendra une décision avec la réponse ?`,
      ], list: [
        `**Le premier jour :** prénom, date de naissance, wilaya, ce que l’on cherche, prêt à déménager ou non. Et trois lignes libres. La fiche montre l’âge, pas la date.`,
        `**Plus tard, quand la personne a compris à quoi cela sert :** enfants, métier, langues parlées, convictions, habitudes. Toujours avec « je préfère en parler de vive voix ».`,
        `**Jamais dans le formulaire :** adresse exacte, salaire, maladie, nom de l’employeur, état des papiers. Et jamais un mot de passe d’un autre service.`,
        `**Le texte libre fait peur.** Aidez avec un début de phrase : « Un vendredi réussi, pour moi, c’est… » « Ce que mes proches disent de moi… »`,
        `**Deux ou trois choses non négociables,** pas dix. Une liste de dix exigences vide la case avant même de l’ouvrir.`,
        `**Tout peut changer.** Une réponse donnée en mars n’est pas une promesse.`,
      ], after: [
        `**Une bonne fiche se remplit pendant un café, et donne envie de poser une question.** C’est tout ce qu’on lui demande.`,
      ] },
      { heading: 'Les photos, et ceux qui préfèrent ne pas en montrer', body: [
        `Certains membres veulent être vus. D’autres vivent dans une petite ville, enseignent dans un lycée, ou ne le souhaitent pas, simplement. Un site sérieux accueille les deux.`,
      ], list: [
        `**Trois réglages, choisis par le membre :** photo claire pour les membres, photo floue jusqu’aux deux oui, ou aucune photo.`,
        `**Pas de photo, pas de punition.** La fiche apparaît quand même, avec une ligne : « Préfère la montrer après un accord. »`,
        `**Une vraie photo suffit.** Récente, une seule personne, visage visible. Pas de groupe, pas d’enfant, pas de voiture d’un ami.`,
        `**Le flou se fait sur le serveur.** Si la photo claire arrive dans le téléphone et que l’écran la brouille, une personne curieuse la retrouvera.`,
        `**Soyez francs sur la capture d’écran.** Aucun site ne peut empêcher un second téléphone de photographier le premier. Dites-le à l’endroit où l’on choisit son réglage.`,
        `**Retirer une photo, c’est la retirer,** des copies aussi.`,
      ], after: [
        `**Le membre décide, change d’avis, et voit tout de suite ce que les autres voient.** Un bouton « voir ma fiche comme un inconnu » vaut dix pages d’explications.`,
      ] },
      { heading: 'Qui voit quoi : douze champs, cinq regards', body: [
        `Une fiche d’exemple porte 12 informations. Cinq personnes différentes peuvent la regarder : un visiteur sans compte, un membre connecté, un membre après les deux oui, un proche choisi, l’équipe de modération. **Changez de regard.**`,
      ], visual: 'broche', after: [
        `Le visiteur voit 0 information : la page d’accueil explique le site, elle n’expose personne. Le membre connecté en voit 6, avec la photo floue. Après les deux oui, il en voit 7 : la photo claire remplace la floue, et leurs messages s’ouvrent.`,
        `Le proche choisi en voit 5, sans photo ni message. La modération en voit 8. Elle compare les photos et lit les signalements, avec le passage signalé. Le reste des conversations lui est fermé.`,
        `Le nom de famille, l’adresse exacte et le numéro ne s’ouvrent pour aucun des cinq. Le site connaît le numéro, puisqu’il l’a confirmé, mais ne le montre pas. **Les deux personnes se donnent leurs coordonnées si elles le veulent, quand elles le veulent.** Pour les droits de l’équipe et leur journal, voyez [qui voit quoi dans une application](${L.roles}).`,
      ] },
      { heading: 'Un proche, si le membre le veut', body: [
        `Certaines familles aiment être présentes dès le début. D’autres l’apprennent plus tard. Ce n’est pas au site d’en décider, ni à nous de donner un avis. C’est un choix, sur la fiche de chacun.`,
      ], list: [
        `**Seul.** Le réglage de départ, le plus simple.`,
        `**Un proche informé.** Il reçoit un message quand un oui est donné des deux côtés, et voit les cinq informations de base. Il ne lit rien.`,
        `**Un proche qui lit.** Il voit la conversation, et l’autre membre le sait avant d’écrire le premier mot.`,
        `**Le proche est invité par le membre,** jamais l’inverse. Lui aussi est adulte, et son numéro est confirmé.`,
        `**Le membre change d’avis en un geste,** et le proche n’a rien à valider.`,
        `**Une question discrète, de temps en temps :** « Ce réglage est-il toujours le vôtre ? » Avec un bouton pour parler à l’équipe, sans que le proche soit averti.`,
      ], after: [
        `**Une règle ne bouge jamais : personne ne parle à la place d’un membre sans que l’autre côté le sache.**`,
      ] },
      { heading: 'Le oui des deux côtés', body: [
        `Voici le cœur de la mécanique. Il tient en cinq temps.`,
      ], preOrdered: [
        `**Une demande, avec une phrase.** « Vous dites aimer la montagne. Laquelle, pour commencer ? » Pas un cœur, pas un clin d’œil. Une phrase à soi.`,
        `**L’autre côté a trois réponses.** Oui. Non merci. Pas maintenant. Chacune en un geste, sans se justifier.`,
        `**Un oui n’ouvre rien tout seul.** Il en faut deux. Alors seulement, la conversation commence.`,
        `**Un non reste discret.** La personne n’est plus proposée. L’autre lit : « Cette demande est close. » Ni qui, ni pourquoi, ni quand.`,
        `**Une demande sans réponse s’éteint,** après quelques jours, avec une phrase aimable. Elle rend sa place dans la semaine.`,
      ], after: [
        `Et chacun peut retirer son oui, à toute heure. La conversation se ferme, la photo redevient floue. **Une porte que l’on peut refermer s’ouvre plus facilement.**`,
      ] },
      { heading: 'Rapprocher sans magie', body: [
        `« Il nous faut un algorithme. » Au début, il vous faut surtout un ordre. Développer une application de rencontre commence par quatre étapes simples.`,
      ], preOrdered: [
        `**Les critères fermes.** Âge, intention, ville ou accord pour déménager. Si l’un des deux ne convient pas, on ne propose pas. Et cela se vérifie dans les deux sens.`,
        `**La distance et l’activité.** Quelqu’un qui a ouvert le site cette semaine passe avant quelqu’un qui dort depuis avril.`,
        `**La place qui reste.** Une personne qui a déjà dix demandes à lire est proposée moins, pour quelques jours. Une personne qui n’en a reçu aucune est proposée plus.`,
        `**Les mots, en dernier.** Deux textes qui parlent de la même chose. C’est un petit plus, pas une preuve.`,
      ], after: [
        `Dites toujours pourquoi. « Proposé parce que vous cherchez tous les deux un mariage, à moins de 40 km, et que vous parlez tous deux de lecture. » Une raison fausse se corrige. Une raison cachée inquiète.`,
        `**Et aucune note secrète sur les gens.** Pas de « membre 7 sur 10 ». Si votre équipe a honte de montrer une donnée à la personne concernée, elle ne doit pas exister.`,
      ] },
      { heading: 'L’IA : une bonne assistante, une mauvaise marieuse', body: [
        `Elle rend de vrais services, à condition de rester à sa place.`,
      ], list: [
        `**Elle peut aider à écrire.** Trois débuts de phrase, à partir des mots du membre. C’est lui qui choisit et qui signe.`,
        `**Elle peut repérer un texte recopié** dans quarante messages, ou une photo déjà vue sur un autre compte. Une personne regarde ensuite.`,
        `**Elle peut trier les signalements,** pour que le plus grave passe devant.`,
        `**Elle peut traduire** entre l’arabe, le français et l’anglais, avec le texte d’origine toujours visible. Sa qualité en darija se mesure avec vos propres phrases.`,
        `**Elle ne juge pas une personne.** Ni sa beauté, ni son sérieux, ni ses chances.`,
        `**Elle ne devine ni la religion, ni l’origine, ni la santé, ni les revenus.** Ce que le membre n’a pas dit n’existe pas.`,
        `**Elle n’écrit pas à la place de quelqu’un sans le dire.** L’autre côté croit parler à une personne.`,
        `**Elle n’invente aucun profil.** Voyez juste après.`,
      ], after: [
        `Ces textes sont intimes. Un modèle privé, sur vos serveurs ou en Europe, évite de les envoyer ailleurs : c’est une des façons de [construire avec l’IA](${L.ai}). **Bloquer un compte reste la décision d’une personne, qui a un nom et qui peut l’expliquer.**`,
      ] },
      { heading: 'Un site vide dit qu’il est neuf', body: [
        `Les premières semaines font peur. La tentation arrive : ajouter quelques profils « pour lancer ». Ne le faites pas. Celui qui écrit à un profil inventé attend une réponse, regarde son téléphone le soir, et se croit refusé.`,
      ], list: [
        `**Dites la vérité.** « Nous avons ouvert à Constantine il y a trois semaines. Vous êtes 84. »`,
        `**Montrez ce qui vient.** « Prochaine ouverture : quand nous serons 200. »`,
        `**Invitez à la main.** L’association, le cercle professionnel, les vingt personnes de vos fiches.`,
        `**Donnez-leur quelque chose à faire :** finir leur texte, choisir leurs réglages, répondre à une question de la semaine.`,
        `**Pas de messages automatiques qui jouent une personne.** Ni pour accueillir, ni pour faire revenir.`,
      ], after: [
        `**Un seul profil inventé, découvert un jour, et tous les vrais deviennent suspects.**`,
      ] },
      { heading: 'Douze personnes, et ce qu’elles lisent en une semaine', body: [
        `Revenons au membre qui a reçu 63 messages. Prenons 12 personnes d’exemple. Chacune peut envoyer un certain nombre de demandes par semaine. L’attention ne se partage pas également : la première en reçoit 28 parts sur 100, la deuxième 18, et les deux dernières rien du tout. Chacune en lit vraiment 10 par semaine, pas plus. **Augmentez la limite.**`,
      ], visual: 'coupelles', after: [
        `Avec 3 demandes permises, 36 partent et les 36 sont lues. Avec 10, il en part 120, et 44 ne sont jamais lues. Avec 20, il en part 240 : 120 de plus, pour 16 lectures de plus. Et les deux personnes que tout le monde oublie ne reçoivent toujours rien.`,
        `Soyons précis. Un nombre plus grand donne un peu plus de lectures au total. Mais chaque demande a de moins en moins de chances d’être lue. Ce calcul ne dit rien des réponses, ni de l’effet d’une phrase bien écrite : cela, vous le mesurerez chez vous.`,
      ], ordered: [
        `**Commencez bas,** trois à cinq demandes par semaine, et montrez le compteur.`,
        `**Demandez une phrase,** au moins une, écrite pour cette personne.`,
        `**Annoncez une file pleine.** « Cette personne a déjà beaucoup de demandes à lire. Revenez la semaine prochaine. »`,
        `**Occupez-vous des coupelles vides.** Un coup de main sur le texte, une place en tête des propositions, un mot de l’équipe. Personne ne doit attendre un mois en silence.`,
      ] },
      { heading: 'Les messages, et le droit de s’arrêter', body: [
        `Les deux oui sont là. Et maintenant, que dit-on ?`,
      ], list: [
        `**Trois questions prêtes, jamais obligatoires.** « Qu’avez-vous appris cette année ? » vaut mieux que « bonjour, ça va ? ».`,
        `**Une voix sans numéro.** Un appel dans l’application, proposé par l’un, accepté par l’autre. Personne n’a donné son téléphone.`,
        `**Du texte d’abord.** Les images attendent que les deux les autorisent, et tout le monde peut les refuser pour toujours.`,
        `**Un accusé de lecture au choix.** Voir « lu, 23 h 12 » sans réponse fait de mauvaises nuits.`,
        `**Trois gestes toujours visibles :** arrêter, bloquer, signaler. Sans chercher dans un menu.`,
        `**Une sortie polie.** « Je vous souhaite une belle suite. » Un bouton l’écrit pour ceux qui ne savent pas comment finir.`,
      ], after: [
        `Livraison des messages, réseau coupé, appels, chiffrement : c’est un métier à part, raconté dans [créer une application de chat](${L.chat}). Et pour savoir quelle alerte part par quel chemin, voyez [les notifications](${L.notif}). Une seule règle ici : **l’écran verrouillé affiche « Vous avez un message », jamais le nom du site ni celui de la personne.**`,
      ] },
      { heading: 'Arabe, français, darija, et un prénom à deux orthographes', body: [
        `Une même personne remplit sa fiche en français, écrit ses messages en darija, et lit en arabe. Le site doit suivre sans la corriger.`,
      ], list: [
        `**Les questions existent en deux langues,** avec le même sens. « En instance de divorce » ne se traduit pas à la hâte.`,
        `**Le prénom s’écrit de deux façons.** Mohamed, Mohammed, محمد. Gardez celle du membre, et cherchez dans toutes.`,
        `**Les mots qui blessent varient.** Une insulte s’écrit en lettres arabes, en lettres latines, avec des chiffres. La liste se construit avec les vrais signalements.`,
        `**Des formes neutres.** « Une personne vous a écrit » convient à tout le monde, et passe mieux dans les deux langues.`,
        `**Le ton.** Une phrase polie en français devient froide si on la traduit mot à mot. Faites relire par deux personnes d’âges différents.`,
      ], after: [
        `La lecture de droite à gauche et les dates ont leur page : [une application en arabe et en français](${L.bilingue}). La recherche avec des fautes et deux alphabets aussi : [chercher dans une application](${L.recherche}).`,
      ] },
      { heading: 'Cinq verrous, et une tentative qu’aucun n’arrête', body: [
        `Voici huit histoires d’exemple. Sept sont des tentatives. La huitième est celle d’un membre honnête, signalé à tort.`,
        `Nos règles. **Un numéro confirmé, un compte :** la personne bloquée revient avec le même numéro, et s’arrête là ; avec un nouveau numéro, elle passerait. **Une courte vidéo comparée aux photos :** les photos prises à quelqu’un d’autre ne correspondent pas ; et, dans notre exemple, la personne de moins de 18 ans fait naître un doute, son compte attend. **Les photos floues :** la capture faite avant les deux oui ne montre rien. **Les messages qui parlent d’argent, d’un code ou d’un lien sont retenus,** avec une explication : cela arrête aussi la publicité, qui contient un lien. **Un signalement lu par une personne :** il rattrape l’argent et la publicité, mais met le membre honnête en pause pendant la lecture. **Cochez, décochez.**`,
      ], visual: 'maillons', after: [
        `Sans verrou, les 7 tentatives passent. Avec le numéro et les messages retenus, il en passe 4. Avec les cinq, il en passe 1, et le membre honnête est mis en pause.`,
        `Celle qui passe toujours, c’est la personne mariée qui le cache. **Aucun verrou de cette liste ne voit un mensonge sur sa situation.** Une vidéo ne prouve pas non plus un âge : elle fait naître un doute, rien de plus. Et une fois la photo claire ouverte, une capture reste possible. Ne promettez donc pas ce que vous ne pouvez pas voir. « Photo comparée » est vrai. « Profil 100 % sûr » ne l’est pas.`,
      ], ordered: [
        `**Le badge dit ce qui a été contrôlé, et quand.** « Vidéo comparée aux photos en décembre 2026. » Pas « membre vérifié ».`,
        `**La vidéo ne se garde pas.** On note « comparée, oui, telle date, par telle personne », puis on l’efface. Une pièce d’identité pose la même question, en plus grave : demandez d’abord à l’autorité compétente si vous pouvez la réclamer.`,
        `**Un message retenu explique.** « Ce message parle d’un code. Ne le donnez à personne, même à nous. »`,
        `**Un membre mis en pause reçoit un mot le jour même,** et un moyen de répondre.`,
      ] },
      { heading: 'Un signalement qui attend jusqu’à lundi', body: [
        `Une personne signale un compte à l’heure 0. Deux autres le signalent, à la 10e et à la 19e heure. Pendant ce temps, dans notre exemple, le compte écrit à 24 autres personnes en 72 h. Chaque perle est l’une d’elles. **Déplacez l’heure de lecture.**`,
      ], visual: 'sautoir', after: [
        `Lu après 6 h, le signalement arrive après 3 personnes de plus. Après 24 h, il y en a 9. Après 72 h, il y en a 24. Avec une pause automatique au troisième signalement, on s’arrête à 6.`,
        `Cette pause a un coût. Dans notre exemple, 6 comptes honnêtes ont aussi été signalés, et 1 l’a été trois fois, à tort, la troisième à la 12e heure. Il reste en pause jusqu’à ce que quelqu’un lise : 12 h si l’on lit après 24 h, 60 h si l’on lit après 72 h. **La machine freine, mais seule une personne répare.**`,
      ], ordered: [
        `**Écrivez vos heures.** Qui lit le vendredi soir ? Si personne, dites-le sur la page, et réglez la pause plus tôt.`,
        `**Trois signalements de trois personnes différentes,** pas trois fois la même.`,
        `**Une menace, un mineur, une image intime : tout de suite,** sans attendre le troisième. Votre procédure se prépare avec l’autorité compétente avant l’ouverture.`,
        `**Répondez à celui qui a signalé.** « Nous avons lu. Ce compte ne peut plus vous écrire. »`,
      ] },
      { heading: 'Le premier rendez-vous', body: [
        `C’est le but. C’est aussi le moment où le site ne voit plus rien. Il peut préparer le terrain, avec tact.`,
      ], list: [
        `**Une fiche courte, avant la rencontre.** Un lieu public, en journée, chacun par ses propres moyens. À lire en une minute.`,
        `**Un bouton « partager le plan ».** Le lieu, l’heure, le prénom, envoyés à un proche choisi par le membre. Le site ne garde pas la conversation avec ce proche.`,
        `**Une heure de retour, si l’on veut.** « Tout s’est bien passé ? » À la personne, et à elle seule.`,
        `**Pour la diaspora :** un premier appel en vidéo avant d’acheter un billet, et une date de retour qui ne dépend pas de l’autre.`,
        `**Le lendemain, une question.** « Souhaitez-vous continuer ? » Oui, non, je ne sais pas encore. Et une ligne pour raconter un problème.`,
        `**L’équipe n’est pas un service d’urgence.** Dites-le clairement, et rappelez d’appeler les secours en cas de danger.`,
      ], after: [
        `**Ces conseils valent pour chacun, de la même façon.** N’écrivez pas une version pour les uns et une version pour les autres.`,
      ] },
      { heading: 'Partir : la pause, la suppression, et « j’ai rencontré quelqu’un »', body: [
        `Sur un site de rencontre, le départ est la réussite. Il mérite un bel écran.`,
      ], list: [
        `**La pause.** La fiche disparaît tout de suite, rien n’est perdu. On revient quand on veut.`,
        `**« J’ai rencontré quelqu’un ».** Une phrase de félicitations, et une question : pause ou suppression ? Rien d’autre à remplir.`,
        `**La suppression, la vraie.** Depuis l’application, sans appeler personne. Apple demande [une suppression du compte lancée dans l’application, et précise qu’une simple désactivation ne suffit pas](${L.appledel}). Google Play demande [un chemin dans l’application, et une adresse web pour le demander aussi](${L.gdel}).`,
        `**Ce qui part :** la fiche, les photos, les préférences, le proche invité, les messages du membre.`,
        `**Ce qui peut rester :** le minimum pour qu’une personne bloquée ne revienne pas, et ce que l’on vous impose de garder. Écrivez-le avant l’inscription, avec la durée.`,
        `**Ce que voit l’autre :** « Ce compte n’existe plus. » Pas un message sans auteur.`,
      ], after: [
        `Et si le couple veut raconter son histoire ? Avec l’accord écrit des deux, et le droit de la retirer. **Un membre qui part heureux peut en parler à ses proches. Cette publicité-là ne s’achète pas.**`,
      ] },
      { heading: 'Site, application, ou les deux : ce que demandent les stores', body: [
        `Un site s’ouvre depuis n’importe quel lien, sans rien installer. Une application prévient mieux et garde la main sur l’appareil photo. Vous pouvez commencer par [une application web installable](${L.pwa}). Si vous voulez créer une application de rencontre pour les stores, lisez d’abord ceci.`,
      ], list: [
        `**Contenus écrits par les membres, chez Apple.** Il faut [filtrer, permettre de signaler et y répondre à temps, bloquer, et publier un contact](${L.apple12}).`,
        `**Une catégorie déjà pleine.** Apple cite la rencontre parmi les catégories bien établies, et [n’accepte de nouvelles applications que si elles apportent une expérience nettement différente ou améliorée](${L.apple43}). Votre promesse en une phrase sert aussi à cela.`,
        `**Modération, chez Google Play.** La règle demande [des conditions acceptées avant de publier, un signalement dans l’application, et le blocage entre membres qui s’écrivent](${L.gugc}).`,
        `**Adultes seulement.** Google Play demande aux applications de rencontre et de mise en couple [d’utiliser le réglage qui restreint l’accès des mineurs](${L.gminor}) dans sa console.`,
        `**Protection des enfants, même sur un site pour adultes.** Les catégories sociales et rencontre doivent [publier des règles contre l’exploitation des enfants, offrir dans l’application un moyen de signaler une inquiétude, et nommer un contact](${L.gchild}).`,
      ], after: [
        `Ces pages ont été lues le 28 décembre 2026. Elles changent : à relire avant de publier. **Et personne ne peut vous promettre l’accord d’un store.** Le chemin complet est dans [publier une application](${L.publier}), et ce que nous construisons sur téléphone est sur [cette page](${L.mobile}).`,
      ] },
      { heading: 'Les données les plus fragiles que vous garderez jamais', body: [
        `Une commande volée ennuie. Une liste de gens qui cherchent à se marier, avec leurs photos et leurs messages, peut abîmer des vies. Construisez en pensant au jour où elle fuit.`,
      ], list: [
        `**Ce qui est le plus sensible :** les messages, les photos claires, les convictions, la situation familiale. Et le simple fait d’être inscrit.`,
        `**Moins, c’est mieux.** Ce que vous n’avez pas demandé ne peut pas fuir.`,
        `**Chiffré en chemin et au repos,** avec des clés rangées ailleurs que dans la base.`,
        `**Des photos derrière des liens signés,** qui expirent vite. Une adresse compliquée ne suffit pas : l’OWASP conseille de [vérifier la permission à chaque demande](${L.owasp}).`,
        `**Chaque accès de l’équipe est écrit.** Qui a ouvert quelle fiche, quand, pour quel signalement. Le journal est relu par quelqu’un d’autre.`,
        `**La connexion ne trahit personne.** « Ce numéro a déjà un compte » apprend un secret à la personne qui l’essaie. Écrivez plutôt : « Si ce numéro est connu, un code vient de partir. » Voyez [la connexion par code](${L.otp}).`,
        `**Les copies suivent la même règle.** Chiffrées, essayées, et effacées quand un membre s’en va, après une durée annoncée.`,
      ], after: [
        `Et le jour d’une fuite ? Une page écrite d’avance : qui coupe, qui prévient les membres, avec quels mots, et qui appelle l’autorité compétente. Où ranger tout cela : [héberger en Algérie ou en Europe](${L.heberger}). **Faites attaquer votre site par une équipe extérieure avant l’ouverture, et pas après.**`,
      ] },
      { heading: 'De quoi vit le site, et ce qui ne se vend pas', body: [
        `Nous ne donnons ici aucun prix. Mais il y a trois façons de vivre, et une ligne à ne pas franchir.`,
      ], list: [
        `**L’abonnement.** Il paie plus de confort : des filtres plus fins, une relecture de la fiche par une personne. Pour les échéances et les relances, voyez [lancer un SaaS](${L.saasblog}).`,
        `**Le service payé une fois.** Une présentation faite par une personne, une soirée organisée.`,
        `**Le budget d’une association,** annuel, avec un site gratuit pour ses membres.`,
        `**Toujours gratuit :** répondre, dire non, bloquer, signaler, partir. Si l’un des deux côtés doit payer pour répondre, le fermoir ne se ferme plus.`,
        `**Jamais à vendre :** savoir qui vous a refusé. Passer avant les autres sans que cela se voie. Un « quelqu’un s’intéresse à vous » qui n’est pas vrai.`,
        `**Pas de piège à la sortie.** Partir arrête l’abonnement, ou le dit clairement si c’est le store qui l’encaisse.`,
      ], after: [
        `Pour payer avec une carte locale, avec une confirmation et un remboursement propres, voyez [intégrer le paiement en ligne](${L.paiement}). Et pensez au relevé bancaire : le libellé ne doit pas raconter la vie du membre. **Une plateforme qui gagne de l’argent quand on ne trouve personne finira par le vouloir.** Choisissez un modèle qui survit aux départs heureux.`,
      ] },
      { heading: 'Derrière l’écran, des personnes', body: [
        `Le jour de l’ouverture, le site a surtout besoin de deux ou trois adultes calmes.`,
      ], list: [
        `**Des heures écrites.** Le soir et le vendredi, puisque c’est là que l’on écrit. Et une page qui dit quand personne ne lit.`,
        `**Des réponses prêtes, puis adaptées.** Pour une photo refusée, un compte en pause, une personne qui a peur, une personne en colère.`,
        `**Une grille simple.** Vert, on laisse. Orange, on demande. Rouge, on ferme. Et un second avis pour chaque rouge.`,
        `**Du repos pour ceux qui lisent des choses dures.** Des tours courts, les images floues par défaut dans l’outil, quelqu’un à qui parler.`,
        `**Aucun membre de l’équipe ne cherche sur le site avec ses accès.** Un compte séparé, ou pas de compte.`,
        `**Une liste d’adresses à donner.** Une association, un service d’aide, une urgence. L’équipe n’est ni juge, ni médecin, ni police.`,
      ], after: [
        `**Prévoyez ces personnes avant de prévoir l’application Android.** Un site sans elles reste joli jusqu’au premier signalement.`,
      ] },
      { heading: 'Huit nombres, et pas celui des inscrits', body: [
        `Le nombre d’inscrits est le plus facile à montrer et le moins utile. Regardez plutôt ceux-ci, chaque lundi.`,
      ], list: [
        `**Conversations où les deux ont répondu** au moins trois fois.`,
        `**Premières rencontres déclarées.** Déclarées par les membres, donc incomplètes. Suivez la tendance.`,
        `**Membres actifs par zone,** et ce que trouve le membre du milieu.`,
        `**Demandes jamais lues.** Si elles montent, baissez la limite.`,
        `**Personnes qui ne reçoivent rien** depuis deux semaines. Avec un nom à côté : qui s’en occupe ?`,
        `**Signalements, et heures avant lecture.** La plus longue attente, pas seulement la moyenne.`,
        `**Pauses à tort.** Un verrou qui gêne trop de gens honnêtes se règle.`,
        `**Comptes fermés avec « j’ai rencontré quelqu’un ».** Le seul nombre à mettre sur le mur.`,
      ], after: [
        `**Si vous affichez un nombre au public, affichez-le vrai, avec sa date et sa zone.** « 84 membres actifs à Constantine ce mois-ci » inspire plus de confiance qu’un gros chiffre sans explication.`,
      ] },
      { heading: 'L’essai : vingt personnes et un vendredi soir', body: [
        `Vingt volontaires adultes, prévenus qu’il s’agit d’un essai. Dix de chaque côté de votre idée. Et une équipe qui triche exprès.`,
      ], preOrdered: [
        `**Remplir sa fiche avec un réseau lent,** dans un bus. Où s’arrête-t-on ?`,
        `**Une photo volée, posée par l’équipe.** Une image dont vous avez les droits, sur un compte d’essai. En combien d’heures tombe-t-elle ?`,
        `**Une demande, un non.** Que voit l’autre côté ? Rien de blessant, rien qui trahisse.`,
        `**Un message avec le mot « code ».** Est-il retenu, et l’explication est-elle claire ?`,
        `**Un signalement un vendredi à 22 h.** Qui le lit ? À quelle heure ?`,
        `**Retirer son oui.** Combien de temps la photo claire reste-t-elle ouverte ?`,
        `**Changer d’avis sur le proche.** Voit-il encore quelque chose une minute après ?`,
        `**Supprimer un compte, puis le chercher partout.** Dans la recherche, chez l’autre membre, dans les copies, avec l’ancien lien d’une photo.`,
      ], after: [
        `**Demandez à chacun, à la fin : « L’auriez-vous conseillé à votre sœur ou à votre frère ? »** Le silence avant la réponse vous dira presque tout.`,
      ] },
      { heading: 'Quand il ne faut pas le construire', body: [
        `Mieux vaut le lire ici que l’apprendre dans un an.`,
      ], list: [
        `**Personne ne lira les signalements.** Alors non. Ni maintenant, ni en petit.`,
        `**Vous comptez sur des profils inventés pour démarrer.** L’idée est déjà fausse.`,
        `**Vous n’avez pas de premier cercle.** Sans vingt personnes, un site reste une salle vide.`,
        `**Votre association présente trente personnes par an.** Un bon tableur, bien protégé, et un téléphone suffisent.`,
        `**L’idée est « comme les grands, mais ici ».** Sans une promesse plus précise, un membre n’a pas de raison de venir.`,
        `**Vous cherchez un succès rapide, puis autre chose.** Un tel site porte des secrets pendant des années. Qui s’en occupera dans trois ans ?`,
      ], after: [
        `**Une soirée bien organisée, dans une salle, avec trente personnes et une hôtesse ou un hôte attentif, est un vrai projet.** Commencez par là. Vous saurez ensuite ce que l’écran doit faire.`,
      ] },
      { heading: 'Les mots du devis, en clair', body: [
        `Pour la personne qui s’occupe de l’informatique, et pour vous, le jour de la réunion. Le développement d’une application de rencontre tient en treize entrées.`,
      ], list: [
        `**Onboarding.** Les premiers écrans, de l’inscription à la fiche. Conseil : comptez les abandons, écran par écran.`,
        `**Double opt-in.** Le oui des deux côtés. Conseil : demandez ce qui se passe quand l’un des deux se retire.`,
        `**Matching.** Le rapprochement. Conseil : demandez la règle en français, sur une feuille.`,
        `**Recommender.** Le programme qui classe les propositions. Conseil : il doit donner sa raison.`,
        `**Rate limit.** Le nombre d’actions permis dans un temps donné. Conseil : réglable sans refaire l’application.`,
        `**Liveness check.** Le contrôle qu’une vraie personne est devant la caméra. Conseil : que garde-t-on, et combien de temps ?`,
        `**Perceptual hash.** Une empreinte d’image, qui reconnaît une photo même recadrée un peu. Conseil : elle aide, elle ne décide pas.`,
        `**Signed URL.** Un lien de photo qui expire. Conseil : essayez-le le lendemain, il doit être mort.`,
        `**Moderation queue.** La file des signalements. Conseil : l’heure d’arrivée y est écrite en grand.`,
        `**Shadow ban.** Rendre quelqu’un invisible sans le lui dire. Conseil : évitez. Une personne honnête attendrait des mois pour rien.`,
        `**Trust and safety.** L’équipe et les règles qui protègent les membres. Conseil : un nom, pas un service.`,
        `**Cold start.** Le début, quand il n’y a presque personne. Conseil : une zone, pas un robot.`,
        `**Audit log.** Le journal des accès de l’équipe. Conseil : personne ne peut l’effacer, même vous.`,
      ] },
      { heading: 'Huit étapes, une preuve à chaque pas', body: [
        `Aucune date ici. À chaque étape, quelque chose que vous voyez de vos yeux.`,
      ], preOrdered: [
        `**La promesse et les vingt fiches,** sur papier. Preuve : cinq présentations faites par une personne, et trois jugées utiles.`,
        `**La fiche et ses réglages.** Preuve : quelqu’un choisit « photo floue », et vous la voyez floue depuis un autre téléphone.`,
        `**Le oui des deux côtés.** Preuve : un seul oui, et rien ne s’ouvre.`,
        `**Les cinq verrous, et l’écran de l’équipe.** Preuve : la photo volée de l’essai est arrêtée, et l’on sait par qui.`,
        `**Les messages.** Preuve : bloquer coupe la conversation à l’instant, des deux côtés.`,
        `**Le départ.** Preuve : un compte supprimé, introuvable, y compris par l’ancien lien.`,
        `**L’attaque par une équipe extérieure.** Preuve : son rapport, et les corrections revues.`,
        `**L’ouverture d’une zone.** Preuve : le membre du milieu trouve autant de monde que votre seuil l’exige.`,
      ], after: [
        `Remarquez la quatrième étape : elle vient avant les messages. **On pose la chaîne de sûreté avant de porter le collier.**`,
      ] },
      { heading: 'Une page à envoyer, la même à tout le monde', body: [
        `Créer un site de mariage en Algérie ou développer une application de rencontre : la feuille est la même. Les mêmes mots à chaque société, et les réponses se comparent.`,
      ], preOrdered: [
        `**La promesse,** en une phrase, et à qui elle s’adresse.`,
        `**La première zone,** et le nombre de gens que vous y connaissez déjà.`,
        `**Les questions de la fiche,** et la décision que chacune permet.`,
        `**Ce que voit chacun** des cinq regards.`,
        `**Le rôle d’un proche,** s’il existe.`,
        `**Le nombre de demandes par semaine,** et ce qui arrive aux personnes oubliées.`,
        `**Les verrous retenus,** et ce que le site avoue ne pas voir.`,
        `**Qui lit les signalements,** quels jours, à quelles heures.`,
        `**Les langues,** et qui relit les phrases.`,
        `**Site, application, ou les deux,** et dans quel ordre.`,
        `**Ce qui est gratuit pour toujours,** et de quoi vit le reste.`,
        `**Ce qui s’efface au départ,** et ce qui reste.`,
        `**À quel nom** sont le code, la base, le domaine et les comptes des stores.`,
      ], after: [
        `Pour aller plus loin : [écrire un cahier des charges](${L.cahier}). Et pour décider si un outil existant peut suffire : [logiciel existant ou sur mesure](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un site de rencontre en Algérie', body: [
        `Cette page ne classe personne. Disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une telle plateforme.** Demandez-le-leur. Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Une application sur les stores :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une plateforme avec abonnement :** le [développement SaaS](${L.saas}).`,
        `**Un site d’abord :** les [agences de création de site web](${L.web}).`,
        `**Un outil relié au travail d’une association :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une équipe pour attaquer le site avant l’ouverture :** les [entreprises de cybersécurité](${L.cyber}).`,
        `**Une maquette, une seule personne :** les [plateformes de freelance](${L.free}).`,
      ], after: [
        `Posez ensuite ces sept questions à toutes, la nôtre comprise. **Une réponse sérieuse se montre sur un écran.**`,
      ], ordered: [
        `**« Un seul côté dit oui. Montrez-nous ce que voit l’autre. »**`,
        `**« Voici une photo prise à quelqu’un d’autre. Qui l’arrête, et comment ? »**`,
        `**« Copiez le lien d’une photo et envoyez-le-nous. Que voit-on demain ? »**`,
        `**« Un signalement arrive vendredi à 22 h. Que se passe-t-il ? »**`,
        `**« Supprimez ce compte. Où le retrouve-t-on encore ? »**`,
        `**« Qui, dans l’équipe, peut lire un message privé, et où est-ce écrit ? »**`,
        `**« Qu’est-ce que votre site ne pourra jamais garantir ? »**`,
      ] },
      { heading: 'Symloop : ce que nous pouvons construire avec vous', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Les membres, eux, ne se programment pas : le premier cercle et les personnes qui lisent les signalements viennent de vous.**`,
        `Quatre repères, avant de lui écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la promesse, la première zone, les cinq regards, les verrous, le départ. Si un point vous tient à cœur, la durée des copies par exemple, faites-le écrire là.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui présente les gens aujourd’hui.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, demandez qu’elle soit écrite dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois choses : votre promesse en une phrase, votre première zone, et le nom de la personne qui lira les signalements. **N’envoyez aucune fiche réelle.**`,
      ] },
      { heading: 'Douze questions sur la création d’un site de rencontre', faq: [
        { q: 'Comment créer un site de rencontre ?', a: `Écrivez une promesse en une phrase, choisissez une seule zone, et faites vingt fiches à la main. Présentez quelques personnes vous-même. Puis construisez dans cet ordre : la fiche et ses réglages, le oui des deux côtés, les verrous et l’écran de l’équipe, les messages, le départ. L’algorithme vient en dernier.` },
        { q: 'Un site ou une application de rencontre ?', a: `Un site suffit pour commencer : un lien, aucune installation. Une application devient utile quand les membres reviennent chaque jour et veulent être prévenus. Les deux partagent la même base. Apple et Google Play ont des règles propres à ce type d’application, à relire avant de publier.` },
        { q: 'WordPress ou sur mesure ?', a: `Une extension peut suffire pour essayer avec cinquante personnes de confiance, si quelqu’un la tient à jour. Demandez-vous ce qu’elle sait faire : photo floutée sur le serveur, double oui, file de signalements, suppression complète, journal des accès. Quand deux ou trois de ces points manquent, le sur-mesure se discute.` },
        { q: 'Combien de membres faut-il pour ouvrir ?', a: `Assez dans une même zone, plutôt que beaucoup partout. Dans notre exemple, 1 200 membres sur 24 zones laissent 4 personnes au membre du milieu. Sur une seule zone, il en trouve 72. Fixez votre seuil, puis ouvrez la zone suivante quand il est atteint.` },
        { q: 'Comment éviter les profils volés ?', a: `Un numéro confirmé par compte, une courte vidéo comparée aux photos, une recherche des images déjà vues sur le site, et une personne qui tranche. Dans notre exemple, les cinq verrous arrêtent 6 tentatives sur 7, pas toutes. Un mensonge sur sa situation passe toujours. Dites aux membres ce que vous contrôlez, et ce que vous ne contrôlez pas.` },
        { q: 'Comment vérifier une personne sans garder ses papiers ?', a: `Comparez une courte vidéo aux photos, notez le résultat, la date et le nom de la personne qui a contrôlé, puis effacez la vidéo. Si vous pensez à une pièce d’identité, demandez d’abord à l’autorité compétente ce que vous pouvez réclamer. Le mieux reste de ne pas garder ce dont vous n’avez pas besoin.` },
        { q: 'Faut-il montrer les photos ?', a: `C’est au membre de choisir : claire, floue jusqu’aux deux oui, ou absente. Ne punissez pas ceux qui n’en montrent pas. Faites le flou sur le serveur. Et rappelez qu’une capture d’écran reste toujours possible une fois la photo ouverte.` },
        { q: 'La famille peut-elle participer ?', a: `Oui, si le membre le décide. Trois réglages : seul, un proche informé, un proche qui lit. L’autre côté doit le savoir avant d’écrire. Le membre change d’avis en un geste. Le site ne conseille aucun des trois : c’est une affaire de convictions et de confiance.` },
        { q: 'Que peut faire l’IA sur un site de mariage ?', a: `Aider à écrire, repérer un texte recopié ou une photo déjà vue, trier les signalements, traduire entre l’arabe, le français et l’anglais. Elle ne note pas les gens, ne devine ni religion ni revenus, n’écrit pas en cachette à la place d’un membre et n’invente aucun profil. Une personne garde la décision.` },
        { q: 'Les stores accepteront-ils mon application ?', a: `Personne ne peut le promettre. Apple cite la rencontre parmi les catégories déjà bien établies et attend une expérience nettement différente ou améliorée. Les deux stores demandent le signalement, le blocage et la suppression du compte. Google Play demande aussi de restreindre l’accès des mineurs. Relisez leurs pages juste avant l’envoi.` },
        { q: 'De quoi vit un site de rencontre sérieux ?', a: `D’un abonnement, d’un service payé une fois, ou du budget d’une association. Répondre, refuser, bloquer, signaler et partir restent gratuits. Le site ne vend ni le nom de ceux qui ont dit non, ni un espoir inventé. Et le modèle doit supporter que les membres heureux s’en aillent.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre de réglages, des langues, du site ou de l’application, des appels dans l’application, des verrous, de l’écran de l’équipe, du paiement et de l’essai de sécurité. Sans oublier les personnes qui lisent. Un nombre donné sans périmètre écrit ne veut rien dire : demandez ce périmètre d’abord.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Le total n’a pas bougé. Le choix a fondu.' },
      { after: 14, text: 'Cent vingt demandes de plus, seize lectures de plus.' },
      { after: 20, text: 'Un membre qui part heureux est la réussite du site, pas une perte.' },
    ],
    cta: { eyebrow: 'Une promesse, une zone, une personne qui lit', title: 'Quelle est votre phrase ?', body: 'Écrivez votre promesse en une ligne, nommez votre première zone, et dites-nous qui lira les signalements. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.social, kind: 'Communauté', name: 'Créer un réseau social' },
      { href: L.chat, kind: 'Messagerie', name: 'Créer une application de chat' },
      { href: L.relation, kind: 'Deux côtés', name: 'Créer une plateforme de mise en relation' },
      { href: L.otp, kind: 'Comptes', name: 'Connexion par code et numéro de téléphone' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application sur Google Play et l’App Store' },
      { href: L.roles, kind: 'Accès', name: 'Rôles, droits et journal d’audit' },
    ] },
  },
  en: {
    kind: 'Marriage, serious dating · Founders, associations · Algeria · 2027',
    title: 'Create a dating site in Algeria (2027): serious marriage app, checked profiles, safety',
    dek: 'A clasp has two halves, and neither closes alone. Here is how to build a platform for marriage or serious dating, for adults, where people really find each other, and where safety comes before the algorithm.',
    publishedAt: 'December 2026', readTime: '31 min read', author: 'Symloop', about: ['Create a dating site', 'Create a dating app', 'Dating app development', 'Matrimonial website', 'Matrimonial app development', 'Muslim marriage app', 'Marriage site Algeria', 'Serious dating site', 'Profile verification', 'Moderation'],
    intro: [
      `**To create a dating site is to make the clasp of a necklace: two halves, each one sound, and nothing that closes unless both come forward.** With a small safety chain beside it.`,
      `You want to create a dating app or a marriage app, in Algeria or from the diaspora. Or your association already introduces people by hand, in a notebook or in messages. Or your site exists, full of empty profiles and stolen photos. Or you are asked to judge such a project. Or your own idea also brings two sides face to face: sports partners, flat-sharing, mentors. This page is for you.`,
      `**Everything below concerns adults, 18 and over.**`,
      `**One clarification, once.** Personal data, identity papers, marriage and content have their rules, and every family has its convictions. Ask the competent authority, a professional, or somebody you trust: this page sums up none of them. The site, the members, the zones, the requests, the attempts and the hours below are constructed examples. The official pages quoted were read on 28 December 2026.`,
    ],
    sections: [
      { heading: 'A Sunday in Tiaret, two profiles', body: [
        `The scene is invented. A site opens with 1,200 members, in 48 wilayas. The home page is proud of the number.`,
        `On Sunday, in Tiaret, a person signs up. They give their age, their town, what they are looking for. They see two profiles. One has not been opened since the spring. In the same week, another member receives 63 messages in two days. They read four of them, then close the account. So a better algorithm is ordered.`,
      ], after: [
        `Look at a silversmith's bench instead. A clasp has two halves. Each must be sound. It closes only if both come forward. And a fine chain holds it, in case it opens.`,
        `Hence four ideas. What counts is the members who can really meet, not the total: open narrow. Nothing opens without a yes from both sides. Safety is designed before affinity. **And success means watching two members leave: plan for it, and be proud of it.**`,
      ] },
      { heading: 'Who this page is for, and who it is not for', body: [
        `It is written for people who build. Depending on where you stand, start here.`,
      ], list: [
        `**You start from an idea:** read "Open narrow" first, then "Before the first line of code".`,
        `**You already introduce people by hand:** your notebook is worth more than you think. Go to "The profile".`,
        `**Your site is filling up with stolen profiles:** go to the five locks, then to the report that waits.`,
        `**You are judging a project:** take the eight numbers to measure and the seven questions at the end.`,
        `**You have another two-sided idea:** replace "dating" with "a tennis match" or "a room to share". The mechanics stay the same.`,
      ], after: [
        `**Are you looking for somebody to share your life with?** We sincerely wish you well, but we introduce nobody and publish no phone number. One line for you, wherever you look: never send money to somebody you have not met, which is also [the advice of a public body in the United States](${L.ftc}); never give a code received by SMS; hold the first meeting in a public place; and tell a relative.`,
        `**Are you getting married, and looking for a page for the party?** That is a different and simpler project: one page with the date, the place and the guests' replies. Congratulations to you both.`,
        `Other pages deal with the neighbours of this subject: [a social network with a feed](${L.social}), [a classified-ads site](${L.annonces}), [booking a wedding hall](${L.mariage}).`,
      ] },
      { heading: 'What does "dating" mean for your members?', body: [
        `The same word hides very different expectations. Two honest people can disappoint each other simply because the site said nothing. Choose one promise.`,
      ], list: [
        `**Marriage.** A matrimonial website brings together people who say so from the first line.`,
        `**A serious relationship,** which will take the time it needs.`,
        `**A second marriage,** after a divorce or a bereavement. The questions are not the same, and children count.`,
        `**People of one profession,** with hours that others find hard to understand.`,
        `**People with a disability,** who want to talk about themselves before talking about care. Build with them, not for them.`,
        `**The diaspora and the country.** Two time zones, two calendars, and one question to ask early: where would we live?`,
        `**A shared conviction.** A Muslim marriage app, for example, speaks to members who want to say it from the start. They are the ones who write it. The site guesses nothing and judges nobody.`,
      ], after: [
        `Write the promise in one sentence, and show it before sign-up. "Here, people are looking to marry, and they say so." **A person who leaves on reading that sentence does you a favour: they will waste nobody's time.**`,
      ] },
      { heading: 'Six projects, and never the same clasp twice', body: [
        `"A serious dating site." For whom, and for what gesture? Find your line: the gesture that matters, what is feared, what kills the project.`,
      ], preOrdered: [
        `**The national marriage site.** The gesture: seeing enough people near home. The fear: being recognised by a colleague. What kills the project: opening everywhere on the first day.`,
        `**The association, the person who introduces people.** The gesture: suggesting one person to another, in two sentences. The fear: losing the trust earned over twenty years. What kills the project: replacing that person instead of helping them.`,
        `**The diaspora and Algeria.** The gesture: talking, then meeting during a stay. The fear: the request for money, the vague promise. What kills the project: ignoring the dates of the holidays.`,
        `**One city, or one profession.** The gesture: meeting on a Saturday. The fear: everybody knows everybody. What kills the project: showing faces too early.`,
        `**The over-50s.** The gesture: writing at leisure, in large letters. The fear: looking ridiculous. What kills the project: an interface designed for somebody else.`,
        `**Another two-sided idea.** The gesture: saying "I am free on Tuesday". The fear: waiting for an answer that never comes. What kills the project: only one side filled. For tradespeople and customers, see [the matching platform](${L.relation}).`,
      ], after: [
        `**Hesitating between two lines? Take the one where you already know twenty people by their first name.**`,
      ] },
      { heading: 'Open narrow: 1,200 members, one question', body: [
        `Take our 1,200 example members, and share them between the zones opened. A simple rule: with 8 zones, the biggest gets 8 parts, the next one 7, and the last one a single part.`,
        `For a given person, we assume that 30% of the members have a suitable age, that 50% are looking for the same thing, and that 40% opened the site this month. That leaves 6%. **Open the zones one by one, and look at the boxes, not at the total.**`,
      ], visual: 'plateau', after: [
        `With 1 zone, each person finds 72 people. With 8 zones, the member in the middle, the one with as many members better served as worse served, finds 12, and two zones have fewer than 5. With 24 zones, they find 4, 18 zones fall below 5, and the smallest has 4 members and nobody to suggest.`,
        `The total has not moved. The choice has melted. It is a simple calculation: it ignores people who agree to travel, and assumes the same mix everywhere. But it is enough to decide.`,
      ], ordered: [
        `**Open one or two zones,** the ones where you already have people.`,
        `**Write a threshold before you start.** For example: the next zone opens when the member in the middle finds at least 10 active people.`,
        `**Elsewhere, a frank waiting list.** "We are not open here yet. 31 people have signed up. Would you like to be told?"`,
        `**Count the active members, not the sign-ups.** A profile asleep for three months is taken out of the window, and the person is told.`,
      ] },
      { heading: 'Before the first line of code', body: [
        `None of this needs an application. A notebook, a telephone, and tact.`,
      ], preOrdered: [
        `**Ten interviews.** Five people who are looking, three who have found, two who gave up. One single open question: "Tell me about the last time." Then listen.`,
        `**Twenty profiles written by hand,** with each person's agreement. You will soon see which questions help, and which ones embarrass.`,
        `**One week of introductions made by a person.** They read the twenty profiles, suggest five introductions, and explain each one in a sentence.`,
        `**A call, eight days later.** "Was it useful? What made you uncomfortable?"`,
      ], after: [
        `That person's sentences, "I suggest Samir because you both want to stay in Oran", are the real specification. **If an attentive person cannot make a suggestion from twenty profiles, a program will not manage it with two thousand.**`,
      ] },
      { heading: 'The profile: few questions, each one serves a decision', body: [
        `Imagine forty questions, one evening, after work. At the twelfth, the phone is put down. For each question, ask yourself: who will make a decision with the answer?`,
      ], list: [
        `**On the first day:** first name, date of birth, wilaya, what the person is looking for, ready to move or not. And three free lines. The profile shows the age, not the date.`,
        `**Later, when the person has understood what it is for:** children, occupation, languages spoken, convictions, habits. Always with "I would rather talk about it in person".`,
        `**Never in the form:** exact address, salary, illness, employer's name, status of papers. And never a password for another service.`,
        `**Free text is frightening.** Help with the beginning of a sentence: "A good Friday, for me, is…" "What the people close to me say about me…"`,
        `**Two or three things that are not negotiable,** not ten. A list of ten demands empties the box before it is even opened.`,
        `**Everything can change.** An answer given in March is not a promise.`,
      ], after: [
        `**A good profile is filled in over a coffee, and makes others want to ask a question.** That is all it has to do.`,
      ] },
      { heading: 'Photos, and those who prefer not to show one', body: [
        `Some members want to be seen. Others live in a small town, teach in a secondary school, or simply do not wish it. A serious site welcomes both.`,
      ], list: [
        `**Three settings, chosen by the member:** clear photo for members, blurred photo until both say yes, or no photo.`,
        `**No photo, no punishment.** The profile still appears, with one line: "Prefers to show it after an agreement."`,
        `**One real photo is enough.** Recent, one person, face visible. No group, no child, no friend's car.`,
        `**The blur is made on the server.** If the clear photo reaches the phone and the screen scrambles it, a curious person will find it.`,
        `**Be frank about screenshots.** No site can stop a second phone from photographing the first. Say so at the place where the setting is chosen.`,
        `**Removing a photo means removing it,** from the copies too.`,
      ], after: [
        `**The member decides, changes their mind, and sees at once what others see.** A button "see my profile as a stranger" is worth ten pages of explanations.`,
      ] },
      { heading: 'Who sees what: twelve fields, five viewers', body: [
        `An example profile holds 12 items. Five different people may look at it: a visitor without an account, a signed-in member, a member after both have said yes, a chosen relative, the moderation team. **Change the viewer.**`,
      ], visual: 'broche', after: [
        `The visitor sees 0 items: the home page explains the site, it exposes nobody. The signed-in member sees 6, with the blurred photo. After both have said yes, they see 7: the clear photo replaces the blurred one, and their messages open.`,
        `The chosen relative sees 5, without photos or messages. Moderation sees 8. It compares the photos and reads the reports, with the passage reported. The rest of the conversations is closed to it.`,
        `The family name, the exact address and the phone number open for none of the five. The site knows the number, since it confirmed it, but does not show it. **The two people give each other their details if they wish, when they wish.** For the team's rights and their log, see [who sees what in an application](${L.roles}).`,
      ] },
      { heading: 'A relative, if the member wants it', body: [
        `Some families like to be present from the start. Others hear about it later. It is not for the site to decide, nor for us to give an opinion. It is a choice, on each person's profile.`,
      ], list: [
        `**Alone.** The starting setting, the simplest one.`,
        `**A relative who is informed.** They receive a message when both sides have said yes, and see the five basic items. They read nothing.`,
        `**A relative who reads.** They see the conversation, and the other member knows it before writing the first word.`,
        `**The relative is invited by the member,** never the other way round. They too are an adult, with a confirmed number.`,
        `**The member changes their mind in one gesture,** and the relative has nothing to approve.`,
        `**A discreet question, from time to time:** "Is this setting still yours?" With a button to talk to the team, without the relative being told.`,
      ], after: [
        `**One rule never moves: nobody speaks in a member's place without the other side knowing it.**`,
      ] },
      { heading: 'The yes from both sides', body: [
        `This is the heart of the mechanics. It has five beats.`,
      ], preOrdered: [
        `**A request, with a sentence.** "You say you like the mountains. Which one would you start with?" Not a heart, not a wink. A sentence of one's own.`,
        `**The other side has three answers.** Yes. No, thank you. Not now. Each in one gesture, without giving reasons.`,
        `**One yes opens nothing by itself.** It takes two. Only then does the conversation begin.`,
        `**A no stays discreet.** The person is no longer suggested. The other one reads: "This request is closed." Not who, not why, not when.`,
        `**A request without an answer fades,** after a few days, with a kind sentence. It gives back its place in the week.`,
      ], after: [
        `And each person can withdraw their yes, at any time. The conversation closes, the photo becomes blurred again. **A door that can be closed again is easier to open.**`,
      ] },
      { heading: 'Matching without magic', body: [
        `"We need an algorithm." At the start, what you need above all is an order. Dating app development begins with four simple steps.`,
      ], preOrdered: [
        `**The hard criteria.** Age, intention, town or readiness to move. If one of them does not fit, nothing is suggested. And this is checked in both directions.`,
        `**Distance and activity.** Somebody who opened the site this week comes before somebody asleep since April.`,
        `**The room that is left.** A person who already has ten requests to read is suggested less, for a few days. A person who has received none is suggested more.`,
        `**Words, last.** Two texts that talk about the same thing. It is a small extra, not a proof.`,
      ], after: [
        `Always say why. "Suggested because you are both looking for marriage, less than 40 km apart, and you both mention reading." A wrong reason can be corrected. A hidden reason worries people.`,
        `**And no secret score of people.** No "member 7 out of 10". If your team would be ashamed to show a piece of data to the person concerned, it must not exist.`,
      ] },
      { heading: 'AI: a good assistant, a poor matchmaker', body: [
        `It renders real services, provided it stays in its place.`,
      ], list: [
        `**It can help to write.** Three beginnings of a sentence, from the member's own words. The member chooses and signs.`,
        `**It can spot a text copied** into forty messages, or a photo already seen on another account. A person then looks.`,
        `**It can sort the reports,** so that the most serious one goes first.`,
        `**It can translate** between Arabic, French and English, with the original text always visible. Its quality in darija is measured with your own sentences.`,
        `**It does not judge a person.** Not their beauty, not their seriousness, not their chances.`,
        `**It guesses neither religion, nor origin, nor health, nor income.** What the member has not said does not exist.`,
        `**It does not write in somebody's place without saying so.** The other side believes they are talking to a person.`,
        `**It invents no profile.** See just below.`,
      ], after: [
        `These texts are intimate. A private model, on your servers or in Europe, avoids sending them elsewhere: that is one of the ways of [building with AI](${L.ai}). **Blocking an account remains the decision of a person, who has a name and can explain it.**`,
      ] },
      { heading: 'An empty site says it is new', body: [
        `The first weeks are frightening. Temptation comes: adding a few profiles "to get it going". Do not do it. The person who writes to an invented profile waits for an answer, looks at their phone in the evening, and believes they have been refused.`,
      ], list: [
        `**Tell the truth.** "We opened in Constantine three weeks ago. There are 84 of you."`,
        `**Show what is coming.** "Next opening: when there are 200 of us."`,
        `**Invite by hand.** The association, the professional circle, the twenty people of your profiles.`,
        `**Give them something to do:** finish their text, choose their settings, answer a question of the week.`,
        `**No automatic messages that play a person.** Not to welcome, not to bring people back.`,
      ], after: [
        `**One single invented profile, discovered one day, and all the real ones become suspect.**`,
      ] },
      { heading: 'Twelve people, and what they read in a week', body: [
        `Back to the member who received 63 messages. Take 12 example people. Each may send a certain number of requests per week. Attention is not shared equally: the first one receives 28 parts out of 100, the second 18, and the last two nothing at all. Each one really reads 10 per week, no more. **Raise the limit.**`,
      ], visual: 'coupelles', after: [
        `With 3 requests allowed, 36 are sent and all 36 are read. With 10, 120 are sent, and 44 are never read. With 20, 240 are sent: 120 more, for 16 more readings. And the two people whom everybody forgets still receive nothing.`,
        `Let us be precise. A bigger number gives slightly more readings in total. But each request has less and less chance of being read. This calculation says nothing about answers, nor about the effect of a well-written sentence: that, you will measure on your own site.`,
      ], ordered: [
        `**Start low,** three to five requests a week, and show the counter.`,
        `**Ask for a sentence,** at least one, written for that person.`,
        `**Announce a full queue.** "This person already has many requests to read. Come back next week."`,
        `**Look after the empty dishes.** Some help with the text, a place at the top of the suggestions, a word from the team. Nobody should wait a month in silence.`,
      ] },
      { heading: 'Messages, and the right to stop', body: [
        `Both have said yes. And now, what do they say?`,
      ], list: [
        `**Three questions ready, never compulsory.** "What did you learn this year?" is better than "hi, how are you?".`,
        `**A voice without a number.** A call inside the app, offered by one, accepted by the other. Nobody has given out their phone number.`,
        `**Text first.** Pictures wait until both allow them, and everybody may refuse them for good.`,
        `**Read receipts by choice.** Seeing "read, 23:12" with no answer makes for bad nights.`,
        `**Three gestures always visible:** stop, block, report. Without searching in a menu.`,
        `**A polite way out.** "I wish you all the best." A button writes it for those who do not know how to end.`,
      ], after: [
        `Delivery of messages, lost network, calls, encryption: that is a craft of its own, told in [building a chat application](${L.chat}). And to know which alert goes by which path, see [notifications](${L.notif}). One rule here: **the locked screen says "You have a message", never the name of the site or of the person.**`,
      ] },
      { heading: 'Arabic, French, darija, and a first name spelt two ways', body: [
        `One and the same person fills in their profile in French, writes their messages in darija, and reads in Arabic. The site must follow without correcting them.`,
      ], list: [
        `**The questions exist in two languages,** with the same meaning. "Divorce in progress" is not translated in a hurry.`,
        `**The first name is written in two ways.** Mohamed, Mohammed, محمد. Keep the member's own, and search in all of them.`,
        `**Hurtful words vary.** An insult is written in Arabic letters, in Latin letters, with digits. The list is built from real reports.`,
        `**Neutral forms.** "A person has written to you" suits everybody, and works better in both languages.`,
        `**The tone.** A polite sentence in French turns cold when translated word for word. Have it read by two people of different ages.`,
      ], after: [
        `Right-to-left reading and dates have their page: [an application in Arabic and French](${L.bilingue}). So does searching with spelling mistakes and two alphabets: [search in an application](${L.recherche}).`,
      ] },
      { heading: 'Five locks, and one attempt that none of them stops', body: [
        `Here are eight example stories. Seven are attempts. The eighth is that of an honest member, wrongly reported.`,
        `Our rules. **One confirmed number, one account:** the blocked person comes back with the same number, and stops there; with a new number, they would get through. **A short video compared with the photos:** photos taken from somebody else do not match; and, in our example, the person under 18 raises a doubt, and their account waits. **Blurred photos:** the screenshot taken before both say yes shows nothing. **Messages that mention money, a code or a link are held,** with an explanation: this also stops the advert, which contains a link. **A report read by a person:** it catches the money and the advert, but pauses the honest member while it is being read. **Tick, untick.**`,
      ], visual: 'maillons', after: [
        `Without a lock, all 7 attempts get through. With the number and the held messages, 4 get through. With all five, 1 gets through, and the honest member is paused.`,
        `The one that always gets through is the married person who hides it. **No lock of this list sees a lie about one's own situation.** A video does not prove an age either: it raises a doubt, nothing more. And once the clear photo is open, a screenshot remains possible. So do not promise what you cannot see. "Photo compared" is true. "100% safe profile" is not.`,
      ], ordered: [
        `**The badge says what was checked, and when.** "Video compared with the photos in December 2026." Not "verified member".`,
        `**The video is not kept.** Write down "compared, yes, on this date, by this person", then erase it. An identity paper raises the same question, only more serious: first ask the competent authority whether you may request it.`,
        `**A held message explains itself.** "This message mentions a code. Give it to nobody, not even to us."`,
        `**A paused member receives a word the same day,** and a way to answer.`,
      ] },
      { heading: 'A report that waits until Monday', body: [
        `One person reports an account at hour 0. Two others report it, at the 10th and the 19th hour. Meanwhile, in our example, the account writes to 24 more people in 72 h. Each bead is one of them. **Move the hour of reading.**`,
      ], visual: 'sautoir', after: [
        `Read after 6 h, the report comes after 3 more people. After 24 h, there are 9. After 72 h, there are 24. With an automatic pause at the third report, it stops at 6.`,
        `That pause has a cost. In our example, 6 honest accounts were also reported, and 1 of them three times, wrongly, the third time at the 12th hour. It stays paused until somebody reads: 12 h if the reading comes after 24 h, 60 h if it comes after 72 h. **The machine brakes, but only a person repairs.**`,
      ], ordered: [
        `**Write your hours.** Who reads on Friday evening? If nobody does, say so on the page, and set the pause earlier.`,
        `**Three reports from three different people,** not three times the same one.`,
        `**A threat, a minor, an intimate picture: at once,** without waiting for the third. Your procedure is prepared with the competent authority before opening.`,
        `**Answer the person who reported.** "We have read it. This account can no longer write to you."`,
      ] },
      { heading: 'The first meeting', body: [
        `This is the goal. It is also the moment when the site no longer sees anything. It can prepare the ground, with tact.`,
      ], list: [
        `**A short sheet, before the meeting.** A public place, in the daytime, each with their own transport. One minute to read.`,
        `**A button "share the plan".** The place, the time, the first name, sent to a relative chosen by the member. The site does not keep the conversation with that relative.`,
        `**A return time, if wanted.** "Did everything go well?" To the person, and to them alone.`,
        `**For the diaspora:** a first video call before buying a ticket, and a return date that does not depend on the other person.`,
        `**The next day, one question.** "Would you like to continue?" Yes, no, I do not know yet. And a line to describe a problem.`,
        `**The team is not an emergency service.** Say it clearly, and remind people to call the emergency services in case of danger.`,
      ], after: [
        `**This advice applies to everyone, in the same way.** Do not write one version for some and another version for others.`,
      ] },
      { heading: 'Leaving: the pause, the deletion, and "I met someone"', body: [
        `On a dating site, departure is success. It deserves a beautiful screen.`,
      ], list: [
        `**The pause.** The profile disappears at once, nothing is lost. People come back when they like.`,
        `**"I met someone".** A sentence of congratulations, and one question: pause or deletion? Nothing else to fill in.`,
        `**Deletion, the real one.** From the app, without calling anybody. Apple asks for [an account deletion started inside the app, and states that merely deactivating is not enough](${L.appledel}). Google Play asks for [a path inside the app, and a web address where it can be requested too](${L.gdel}).`,
        `**What goes:** the profile, the photos, the preferences, the invited relative, the member's messages.`,
        `**What may stay:** the minimum so that a blocked person does not come back, and what you are required to keep. Write it before sign-up, with the duration.`,
        `**What the other person sees:** "This account no longer exists." Not a message without an author.`,
      ], after: [
        `And if the couple wants to tell their story? With the written agreement of both, and the right to withdraw it. **A member who leaves happy may tell the people around them. That kind of advertising cannot be bought.**`,
      ] },
      { heading: 'Site, app, or both: what the stores ask', body: [
        `A site opens from any link, with nothing to install. An app alerts people better and has a firmer hold on the camera. You can begin with [an installable web app](${L.pwa}). If you want to create a dating app for the stores, read this first.`,
      ], list: [
        `**Content written by members, at Apple.** You need to [filter, allow reports and answer them in time, block, and publish a contact](${L.apple12}).`,
        `**A category already full.** Apple names dating among the well-established categories, and [accepts new apps only if they offer a meaningfully different or improved experience](${L.apple43}). Your promise in one sentence is useful for that too.`,
        `**Moderation, at Google Play.** The rule asks for [terms accepted before publishing, reporting inside the app, and blocking between members who write to each other](${L.gugc}).`,
        `**Adults only.** Google Play asks dating and matchmaking apps [to use the setting that restricts minors' access](${L.gminor}) in its console.`,
        `**Child protection, even on a site for adults.** The social and dating categories must [publish standards against child exploitation, offer a way to raise a concern inside the app, and name a contact](${L.gchild}).`,
      ], after: [
        `These pages were read on 28 December 2026. They change: read them again before publishing. **And nobody can promise you a store's approval.** The whole path is in [publishing an application](${L.publier}), and what we build for phones is on [this page](${L.mobile}).`,
      ] },
      { heading: 'The most fragile data you will ever keep', body: [
        `A stolen order is a nuisance. A list of people looking to marry, with their photos and their messages, can damage lives. Build with the day it leaks in mind.`,
      ], list: [
        `**What is most sensitive:** messages, clear photos, convictions, family situation. And the simple fact of being signed up.`,
        `**Less is better.** What you have not asked for cannot leak.`,
        `**Encrypted on the way and at rest,** with keys stored somewhere other than the database.`,
        `**Photos behind signed links,** which expire quickly. A complicated address is not enough: OWASP advises [validating the permission on every request](${L.owasp}).`,
        `**Every access by the team is written down.** Who opened which profile, when, for which report. Somebody else reviews the log.`,
        `**Signing in betrays nobody.** "This number already has an account" tells a secret to the person who tries it. Write instead: "If this number is known, a code has just been sent." See [sign-in by code](${L.otp}).`,
        `**Backups follow the same rule.** Encrypted, tested, and erased when a member leaves, after an announced period.`,
      ], after: [
        `And on the day of a leak? A page written in advance: who cuts access, who tells the members, in which words, and who calls the competent authority. Where to store all this: [hosting in Algeria or in Europe](${L.heberger}). **Have your site attacked by an outside team before opening, not after.**`,
      ] },
      { heading: 'What the site lives on, and what is not for sale', body: [
        `We give no price here. But there are three ways to earn a living, and one line not to cross.`,
      ], list: [
        `**The subscription.** It pays for more comfort: finer filters, a person who reads over the profile. For renewals and reminders, see [launching a SaaS](${L.saasblog}).`,
        `**The service paid once.** An introduction made by a person, an organised evening.`,
        `**An association's budget,** yearly, with a free site for its members.`,
        `**Always free:** answering, saying no, blocking, reporting, leaving. If one of the two sides must pay to answer, the clasp no longer closes.`,
        `**Never for sale:** knowing who refused you. Going ahead of others without it being visible. A "somebody is interested in you" that is not true.`,
        `**No trap at the exit.** Leaving stops the subscription, or says so clearly if the store collects it.`,
      ], after: [
        `To pay with a local card, with clean confirmation and refunds, see [integrating online payment](${L.paiement}). And think of the bank statement: the wording must not tell the member's life. **A platform that earns money when nobody finds anybody will end up wanting it.** Choose a model that survives happy departures.`,
      ] },
      { heading: 'Behind the screen, people', body: [
        `On opening day, what the site needs above all is two or three calm adults.`,
      ], list: [
        `**Written hours.** Evenings and Fridays, since that is when people write. And a page that says when nobody is reading.`,
        `**Answers ready, then adapted.** For a refused photo, a paused account, a person who is afraid, a person who is angry.`,
        `**A simple grid.** Green, leave it. Orange, ask. Red, close. And a second opinion for every red.`,
        `**Rest for those who read hard things.** Short shifts, pictures blurred by default in the tool, somebody to talk to.`,
        `**No member of the team searches the site with their staff access.** A separate account, or no account.`,
        `**A list of addresses to give.** An association, a support service, an emergency line. The team is neither judge, nor doctor, nor police.`,
      ], after: [
        `**Plan for these people before you plan the Android app.** A site without them stays pretty until the first report.`,
      ] },
      { heading: 'Eight numbers, and not the sign-ups', body: [
        `The number of sign-ups is the easiest to show and the least useful. Look at these instead, every Monday.`,
      ], list: [
        `**Conversations in which both have answered** at least three times.`,
        `**First meetings declared.** Declared by the members, so incomplete. Follow the trend.`,
        `**Active members per zone,** and what the member in the middle finds.`,
        `**Requests never read.** If they rise, lower the limit.`,
        `**People who have received nothing** for two weeks. With a name beside them: who is looking after them?`,
        `**Reports, and hours before reading.** The longest wait, not only the average.`,
        `**Wrongful pauses.** A lock that disturbs too many honest people is adjusted.`,
        `**Accounts closed with "I met someone".** The only number to put on the wall.`,
      ], after: [
        `**If you show a number to the public, show a true one, with its date and its zone.** "84 active members in Constantine this month" inspires more trust than a large figure without explanation.`,
      ] },
      { heading: 'The test: twenty people and a Friday evening', body: [
        `Twenty adult volunteers, told that it is a test. Ten on each side of your idea. And a team that cheats on purpose.`,
      ], preOrdered: [
        `**Filling in the profile on a slow network,** in a bus. Where do people stop?`,
        `**A stolen photo, planted by the team.** A picture you have the rights to, on a test account. How many hours before it falls?`,
        `**A request, a no.** What does the other side see? Nothing hurtful, nothing that betrays.`,
        `**A message with the word "code".** Is it held, and is the explanation clear?`,
        `**A report on a Friday at 22:00.** Who reads it? At what time?`,
        `**Withdrawing a yes.** How long does the clear photo stay open?`,
        `**Changing one's mind about the relative.** Do they still see anything a minute later?`,
        `**Deleting an account, then looking for it everywhere.** In the search, on the other member's side, in the backups, with the old link of a photo.`,
      ], after: [
        `**At the end, ask each person: "Would you have recommended it to your sister or your brother?"** The silence before the answer will tell you almost everything.`,
      ] },
      { heading: 'When not to build it', body: [
        `Better to read it here than to learn it in a year.`,
      ], list: [
        `**Nobody will read the reports.** Then no. Not now, not even small.`,
        `**You are counting on invented profiles to get started.** The idea is already wrong.`,
        `**You have no first circle.** Without twenty people, a site remains an empty room.`,
        `**Your association introduces thirty people a year.** A good spreadsheet, well protected, and a telephone are enough.`,
        `**The idea is "like the big ones, but here".** Without a more precise promise, a member has no reason to come.`,
        `**You want a quick success, then something else.** Such a site carries secrets for years. Who will look after it in three years?`,
      ], after: [
        `**A well-organised evening, in a room, with thirty people and an attentive host, is a real project.** Start there. You will then know what the screen has to do.`,
      ] },
      { heading: 'The words of the quote, in plain language', body: [
        `For the person who looks after the computers, and for you, on the day of the meeting. Matrimonial app development fits in thirteen entries.`,
      ], list: [
        `**Onboarding.** The first screens, from sign-up to profile. Advice: count the people who give up, screen by screen.`,
        `**Double opt-in.** The yes from both sides. Advice: ask what happens when one of the two withdraws.`,
        `**Matching.** Bringing two profiles together. Advice: ask for the rule in plain English, on one sheet.`,
        `**Recommender.** The program that orders the suggestions. Advice: it must give its reason.`,
        `**Rate limit.** The number of actions allowed in a given time. Advice: adjustable without rebuilding the app.`,
        `**Liveness check.** Checking that a real person is in front of the camera. Advice: what is kept, and for how long?`,
        `**Perceptual hash.** A fingerprint of a picture, which recognises a photo even slightly cropped. Advice: it helps, it does not decide.`,
        `**Signed URL.** A photo link that expires. Advice: try it the next day, it must be dead.`,
        `**Moderation queue.** The line of reports. Advice: the arrival time is written there in large letters.`,
        `**Shadow ban.** Making somebody invisible without telling them. Advice: avoid it. An honest person would wait months for nothing.`,
        `**Trust and safety.** The team and the rules that protect members. Advice: a name, not a department.`,
        `**Cold start.** The beginning, when there is almost nobody. Advice: one zone, not a robot.`,
        `**Audit log.** The record of the team's accesses. Advice: nobody can erase it, not even you.`,
      ] },
      { heading: 'Eight steps, a proof at each one', body: [
        `No dates here. At each step, something you see with your own eyes.`,
      ], preOrdered: [
        `**The promise and the twenty profiles,** on paper. Proof: five introductions made by a person, and three judged useful.`,
        `**The profile and its settings.** Proof: somebody chooses "blurred photo", and you see it blurred from another phone.`,
        `**The yes from both sides.** Proof: a single yes, and nothing opens.`,
        `**The five locks, and the team's screen.** Proof: the stolen photo of the test is stopped, and it is known by whom.`,
        `**Messages.** Proof: blocking cuts the conversation instantly, on both sides.`,
        `**Leaving.** Proof: a deleted account, nowhere to be found, not even through the old link.`,
        `**The attack by an outside team.** Proof: their report, and the corrections checked again.`,
        `**The opening of one zone.** Proof: the member in the middle finds as many people as your threshold requires.`,
      ], after: [
        `Notice the fourth step: it comes before the messages. **The safety chain is fitted before the necklace is worn.**`,
      ] },
      { heading: 'One page to send, the same to everybody', body: [
        `A matrimonial website or a dating app: the sheet is the same. The same words to each company, and the answers can be compared.`,
      ], preOrdered: [
        `**The promise,** in one sentence, and whom it is for.`,
        `**The first zone,** and how many people you already know there.`,
        `**The questions of the profile,** and the decision each one allows.`,
        `**What each** of the five viewers sees.`,
        `**The role of a relative,** if there is one.`,
        `**The number of requests per week,** and what happens to forgotten people.`,
        `**The locks chosen,** and what the site admits it cannot see.`,
        `**Who reads the reports,** on which days, at which hours.`,
        `**The languages,** and who reads the sentences over.`,
        `**Site, app, or both,** and in which order.`,
        `**What is free for ever,** and what the rest lives on.`,
        `**What is erased on leaving,** and what stays.`,
        `**In whose name** the code, the database, the domain and the store accounts are.`,
      ], after: [
        `To go further: [writing a specification](${L.cahier}). And to decide whether an existing tool may be enough: [existing or custom software](${L.choisir}).`,
      ] },
      { heading: 'The best companies to create a dating site in Algeria', body: [
        `This page ranks nobody. Let us say it clearly: **we have not checked which of these companies have already built such a platform.** Ask them. If you are looking for a dating app development company, here are lists with their sources, depending on what you need.`,
      ], list: [
        `**An app on the stores:** the [application development companies](${L.apps}).`,
        `**A platform with a subscription:** [SaaS development](${L.saas}).`,
        `**A site first:** the [website agencies](${L.web}).`,
        `**A tool connected to an association's work:** [custom software development](${L.sm}).`,
        `**A team to attack the site before opening:** the [cybersecurity companies](${L.cyber}).`,
        `**A mock-up, one single person:** the [freelance platforms](${L.free}).`,
      ], after: [
        `Then put these seven questions to all of them, ours included. **A serious answer is shown on a screen.**`,
      ], ordered: [
        `**"Only one side says yes. Show us what the other one sees."**`,
        `**"Here is a photo taken from somebody else. Who stops it, and how?"**`,
        `**"Copy the link of a photo and send it to us. What will we see tomorrow?"**`,
        `**"A report arrives on Friday at 22:00. What happens?"**`,
        `**"Delete this account. Where can it still be found?"**`,
        `**"Who, in the team, can read a private message, and where is it written?"**`,
        `**"What will your site never be able to guarantee?"**`,
      ] },
      { heading: 'Symloop: what we can build with you', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client's servers or in Europe. **Members, however, cannot be programmed: the first circle and the people who read the reports come from you.**`,
        `Four points to know before you write.`,
      ], list: [
        `**A written scope before starting:** the promise, the first zone, the five viewers, the locks, the departure. If a point matters to you, how long backups are kept for example, have it written there.`,
        `**A demo every two weeks.** Come with the person who introduces people today.`,
        `**Code and accounts in the client's name.** For another rule, ask for it to be written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}), then [write to us](${L.contact}) with three things: your promise in one sentence, your first zone, and the name of the person who will read the reports. **Do not send any real profile.**`,
      ] },
      { heading: 'Twelve questions about creating a dating site', faq: [
        { q: 'How do you create a dating site?', a: `Write a promise in one sentence, choose a single zone, and make twenty profiles by hand. Introduce a few people yourself. Then build in this order: the profile and its settings, the yes from both sides, the locks and the team's screen, the messages, the departure. The algorithm comes last.` },
        { q: 'A dating site or a dating app?', a: `A site is enough to begin: one link, nothing to install. An app becomes useful when members come back every day and want to be alerted. Both share the same database. Apple and Google Play have rules of their own for this kind of app, to be read again before publishing.` },
        { q: 'WordPress or custom?', a: `An extension may be enough to try with fifty trusted people, if somebody keeps it up to date. Ask yourself what it can do: photo blurred on the server, double yes, queue of reports, complete deletion, access log. When two or three of these are missing, custom software is worth discussing.` },
        { q: 'How many members do you need to open?', a: `Enough in one zone, rather than many everywhere. In our example, 1,200 members over 24 zones leave 4 people to the member in the middle. In a single zone, they find 72. Set your threshold, then open the next zone when it is reached.` },
        { q: 'How do you avoid stolen profiles?', a: `One confirmed number per account, a short video compared with the photos, a search for pictures already seen on the site, and a person who decides. In our example, the five locks stop 6 attempts out of 7, not all of them. A lie about one's own situation still gets through. Tell members what you check, and what you do not.` },
        { q: 'How do you verify somebody without keeping their papers?', a: `Compare a short video with the photos, write down the result, the date and the name of the person who checked, then erase the video. If you are thinking of an identity paper, first ask the competent authority what you may request. The best is still not to keep what you do not need.` },
        { q: 'Should photos be shown?', a: `It is for the member to choose: clear, blurred until both say yes, or none. Do not punish those who show none. Make the blur on the server. And remind people that a screenshot is always possible once the photo is open.` },
        { q: 'Can the family take part?', a: `Yes, if the member decides so. Three settings: alone, a relative who is informed, a relative who reads. The other side must know it before writing. The member changes their mind in one gesture. The site recommends none of the three: it is a matter of convictions and trust.` },
        { q: 'What can AI do on a marriage site?', a: `Help to write, spot a copied text or a photo already seen, sort reports, translate between Arabic, French and English. It does not score people, guesses neither religion nor income, does not write secretly in a member's place and invents no profile. A person keeps the decision.` },
        { q: 'Will the stores accept my app?', a: `Nobody can promise it. Apple names dating among the already well-established categories and expects a meaningfully different or improved experience. Both stores ask for reporting, blocking and account deletion. Google Play also asks for minors' access to be restricted. Read their pages again just before submitting.` },
        { q: 'How does a serious dating site earn its living?', a: `From a subscription, a service paid once, or an association's budget. Answering, refusing, blocking, reporting and leaving stay free. The site sells neither the names of those who said no, nor an invented hope. And the model must bear the fact that happy members leave.` },
        { q: 'What does the budget depend on?', a: `On the number of settings, the languages, the site or the app, the calls inside the app, the locks, the team's screen, the payment and the security test. Not forgetting the people who read. A number given without a written scope means nothing: ask for that scope first.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'The total has not moved. The choice has melted.' },
      { after: 14, text: 'One hundred and twenty more requests, sixteen more readings.' },
      { after: 20, text: 'A member who leaves happy is the success of the site, not a loss.' },
    ],
    cta: { eyebrow: 'One promise, one zone, one person who reads', title: 'What is your sentence?', body: 'Write your promise in one line, name your first zone, and tell us who will read the reports. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.social, kind: 'Community', name: 'Creating a social network' },
      { href: L.chat, kind: 'Messaging', name: 'Building a chat application' },
      { href: L.relation, kind: 'Two sides', name: 'Creating a matching platform' },
      { href: L.otp, kind: 'Accounts', name: 'Sign-in by code and phone number' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store' },
      { href: L.roles, kind: 'Access', name: 'Roles, rights and audit log' },
    ] },
  },
  ar: {
    kind: 'زواج وتعارف جاد · مؤسسو المشاريع والجمعيات · الجزائر · 2027',
    title: 'إنشاء موقع زواج في الجزائر (2027): تطبيق زواج جاد وملفات متحقَّق منها وأمان',
    dek: 'للمشبك نصفان، ولا يُغلق أحدهما وحده. هذه صفحة عن بناء منصة للزواج أو التعارف الجاد، للبالغين، يجد فيها الناس بعضهم بعضاً حقاً، ويأتي فيها الأمان قبل الخوارزمية.',
    publishedAt: 'ديسمبر 2026', readTime: '31 دقيقة قراءة', author: 'Symloop', about: ['إنشاء موقع زواج', 'إنشاء تطبيق زواج', 'تصميم موقع زواج', 'تطبيق زواج جزائري', 'إنشاء تطبيق تعارف جاد', 'موقع زواج في الجزائر', 'تطبيق زواج إسلامي', 'التحقق من الملفات', 'الإشراف'],
    intro: [
      `**إنشاء موقع زواج يشبه صنع مشبك قلادة: نصفان، كلاهما متين، ولا شيء يُغلق ما لم يتقدم الاثنان.** وإلى جانبه سلسلة أمان صغيرة.`,
      `تريد إنشاء تطبيق زواج، من الجزائر أو من المهجر. أو أن جمعيتك تعرّف الناس بعضهم ببعض يدوياً، في دفتر أو عبر الرسائل. أو أن موقعك قائم، لكنه مليء ببطاقات فارغة وصور مسروقة. أو طُلب منك أن تحكم على مشروع كهذا. أو أن فكرتك أيضاً تجمع طرفين: شركاء رياضة، أو سكناً مشتركاً، أو مرشدين. هذه الصفحة لك.`,
      `**كل ما يلي يخص البالغين، من 18 سنة فما فوق.**`,
      `**توضيح واحد، مرة واحدة.** للمعطيات الشخصية ووثائق الهوية والزواج والمحتوى قواعدها، ولكل عائلة قناعاتها. اسأل الجهة المختصة، أو شخصاً من أهل المهنة، أو من تثق به: هذه الصفحة لا تلخّص شيئاً منها. والموقع والأعضاء والمناطق والطلبات والمحاولات والساعات الواردة أدناه أمثلة مركّبة. أما الصفحات الرسمية المذكورة فقُرئت يوم 28 ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'يوم أحد في تيارت، وبطاقتان', body: [
        `المشهد مخترع. يفتح موقع أبوابه وفيه 1200 عضو، في 48 ولاية. وصفحته الأولى فخورة بهذا العدد.`,
        `يوم الأحد، في تيارت، يسجّل شخص نفسه. يكتب عمره ومدينته وما يبحث عنه. فيرى بطاقتين، إحداهما لم تُفتح منذ الربيع. وفي الأسبوع نفسه تصل إلى عضو آخر 63 رسالة في يومين. يقرأ منها أربعاً، ثم يغلق حسابه. فيُطلب صنع خوارزمية أفضل.`,
      ], after: [
        `انظر بالأحرى إلى طاولة صائغ الفضة. للمشبك نصفان، ويجب أن يكون كل منهما سليماً. ولا يُغلق إلا إذا تقدم الاثنان. وتمسكه سلسلة رفيعة إن انفتح.`,
        `ومن هنا أربع أفكار. المهم هو الأعضاء الذين يمكنهم أن يلتقوا حقاً، لا المجموع: نفتح في نطاق ضيق. ولا شيء يُفتح من دون موافقة الطرفين. ونرسم الأمان قبل التوافق. **والنجاح أن ترى عضوين يغادران: استعدّ لذلك، وافتخر به.**`,
      ] },
      { heading: 'لمن هذه الصفحة، ولمن ليست', body: [
        `هي لمن يبني. وبحسب موقعك، ابدأ من هنا.`,
      ], list: [
        `**تنطلق من فكرة:** اقرأ أولاً «الفتح في نطاق ضيق»، ثم «قبل أول سطر من الشيفرة».`,
        `**تعرّف الناس بعضهم ببعض يدوياً:** دفترك أثمن مما تظن. اذهب إلى «البطاقة».`,
        `**موقعك يمتلئ ببطاقات مسروقة الصور:** اذهب إلى الأقفال الخمسة، ثم إلى البلاغ الذي ينتظر.`,
        `**تحكم على مشروع:** خذ الأرقام الثمانية التي تُقاس، والأسئلة السبعة في الختام.`,
        `**لديك فكرة أخرى بطرفين:** ضع مكان «التعارف» عبارة «مباراة تنس» أو «غرفة للمشاركة». الآلية هي نفسها.`,
      ], after: [
        `**تبحث عمّن تشاركه حياتك؟** نتمنى لك ذلك صادقين، لكننا لا نعرّف أحداً بأحد ولا ننشر أي رقم هاتف. سطر واحد لك، أينما بحثت: لا ترسل مالاً أبداً إلى شخص لم تلتقِ به، وهي أيضاً [نصيحة هيئة عمومية في الولايات المتحدة](${L.ftc})؛ ولا تعطِ أبداً رمزاً وصلك برسالة SMS؛ وليكن اللقاء الأول في مكان عام؛ وأخبر أحد أقاربك.`,
        `**ستتزوج وتريد صفحة للحفل؟** هذا مشروع آخر وأبسط: صفحة واحدة فيها التاريخ والمكان وردود المدعوين. تهانينا لكما.`,
        `وصفحات أخرى تعالج ما يجاور هذا الموضوع: [شبكة اجتماعية فيها منشورات](${L.social})، و[موقع إعلانات](${L.annonces})، و[حجز قاعة أفراح](${L.mariage}).`,
      ] },
      { heading: 'ماذا تعني كلمة «تعارف» عند أعضائك؟', body: [
        `كلمة واحدة تخفي انتظارات مختلفة جداً. وقد يخيّب شخصان صادقان ظن أحدهما بالآخر، لمجرد أن الموقع لم يقل شيئاً. اختر وعداً واحداً.`,
      ], list: [
        `**الزواج.** تصميم موقع زواج معناه أن تجمع أشخاصاً يقولون ذلك من السطر الأول.`,
        `**علاقة جادة،** تأخذ ما يلزمها من وقت.`,
        `**زواج ثانٍ،** بعد طلاق أو وفاة. الأسئلة ليست نفسها، وللأطفال مكانهم فيها.`,
        `**أهل مهنة واحدة،** أوقات عملهم يصعب على غيرهم فهمها.`,
        `**أشخاص في وضعية إعاقة،** يريدون الحديث عن أنفسهم قبل الحديث عن الرعاية. ابنِ معهم، لا من أجلهم.`,
        `**المهجر والبلد.** توقيتان وتقويمان، وسؤال يُطرح مبكراً: أين سنعيش؟`,
        `**قناعة مشتركة.** تطبيق زواج إسلامي مثلاً يخاطب أعضاء يريدون قول ذلك منذ البداية. هم من يكتبونه. والموقع لا يخمّن شيئاً ولا يحكم على أحد.`,
      ], after: [
        `اكتب الوعد في جملة واحدة، واعرضه قبل التسجيل. «هنا نبحث عن الزواج، ونقول ذلك.» **ومن يغادر عند هذه الجملة يسدي إليك خدمة: لن يضيّع وقت أحد.**`,
      ] },
      { heading: 'ستة مشاريع، ولا مشبك يشبه الآخر', body: [
        `«موقع تعارف جاد.» لمن، ولأي حركة؟ ابحث عن سطرك: الحركة المهمة، وما يُخشى، وما يقتل المشروع.`,
      ], preOrdered: [
        `**موقع الزواج الوطني.** الحركة: أن ترى عدداً كافياً من الناس قرب بيتك. ما يُخشى: أن يعرفك زميل في العمل. ما يقتل المشروع: الفتح في كل مكان من اليوم الأول.`,
        `**الجمعية، أو الشخص الذي يعرّف الناس.** الحركة: اقتراح شخص على آخر في جملتين. ما يُخشى: ضياع ثقة كُسبت في عشرين سنة. ما يقتل المشروع: الاستغناء عن هذا الشخص بدل مساعدته.`,
        `**المهجر والجزائر.** الحركة: الحديث، ثم اللقاء خلال إقامة. ما يُخشى: طلب المال والوعد الغامض. ما يقتل المشروع: تجاهل مواعيد العطل.`,
        `**مدينة واحدة، أو مهنة واحدة.** الحركة: لقاء يوم السبت. ما يُخشى: أن الجميع يعرف الجميع. ما يقتل المشروع: إظهار الوجوه مبكراً.`,
        `**من تجاوزوا 50 سنة.** الحركة: الكتابة على مهل وبحروف كبيرة. ما يُخشى: السخرية. ما يقتل المشروع: واجهة صُممت لغيرهم.`,
        `**فكرة أخرى بطرفين.** الحركة: أن تقول «أنا متاح يوم الثلاثاء». ما يُخشى: انتظار جواب لا يأتي. ما يقتل المشروع: امتلاء طرف واحد فقط. وللحرفيين والزبائن، انظر [منصة الوساطة](${L.relation}).`,
      ], after: [
        `**تتردد بين سطرين؟ خذ السطر الذي تعرف فيه عشرين شخصاً بأسمائهم الأولى.**`,
      ] },
      { heading: 'الفتح في نطاق ضيق: 1200 عضو وسؤال واحد', body: [
        `لنأخذ أعضاء المثال، وعددهم 1200، ونوزّعهم على المناطق المفتوحة. القاعدة بسيطة: مع 8 مناطق، تأخذ أكبرها 8 حصص، والتي تليها 7، والأخيرة حصة واحدة.`,
        `ولشخص بعينه، نفترض أن 30% من الأعضاء في عمر مناسب، وأن 50% يبحثون عن الشيء نفسه، وأن 40% فتحوا الموقع هذا الشهر. فيبقى 6%. **افتح المناطق واحدة بعد أخرى، وانظر إلى الخانات لا إلى المجموع.**`,
      ], visual: 'plateau', after: [
        `مع منطقة واحدة (1) يجد كل عضو 72 شخصاً. ومع 8 مناطق، يجد العضو الأوسط 12 شخصاً، وهو العضو الذي يتساوى عدد من هم أوفر منه حظاً وعدد من هم أقل، وفي منطقتين أقل من 5. ومع 24 منطقة يجد 4، وتنزل 18 منطقة تحت 5، وفي أصغرها 4 أعضاء ولا أحد يُقترح.`,
        `لم يتغير المجموع، لكن الاختيار ذاب. هذا حساب بسيط: لا يحسب من يقبلون السفر، ويفترض الخليط نفسه في كل مكان. لكنه يكفي لاتخاذ القرار.`,
      ], ordered: [
        `**افتح منطقة أو منطقتين،** حيث لديك أشخاص من الآن.`,
        `**اكتب عتبة قبل أن تبدأ.** مثلاً: نفتح المنطقة التالية حين يجد العضو الأوسط 10 أشخاص نشطين على الأقل.`,
        `**وفي غيرها، قائمة انتظار صريحة.** «لم نفتح هنا بعد. عدد المسجلين 31. هل تريد أن نخبرك؟»`,
        `**احسب النشطين لا المسجلين.** البطاقة النائمة منذ ثلاثة أشهر تُسحب من الواجهة، ويُخبَر صاحبها.`,
      ] },
      { heading: 'قبل أول سطر من الشيفرة', body: [
        `لا شيء من هذا يحتاج إلى تطبيق. دفتر وهاتف ولباقة.`,
      ], preOrdered: [
        `**عشر مقابلات.** خمسة أشخاص يبحثون، وثلاثة وجدوا، واثنان تخلّيا. سؤال مفتوح واحد: «احكِ لي عن آخر مرة.» ثم أنصت.`,
        `**عشرون بطاقة تُكتب باليد،** بموافقة كل شخص. سترى سريعاً أي الأسئلة تنفع، وأيها يحرج.`,
        `**أسبوع من التعريف يقوم به شخص.** يقرأ البطاقات العشرين، ويقترح خمسة لقاءات، ويشرح كلاً منها في جملة.`,
        `**مكالمة بعد ثمانية أيام.** «هل كان ذلك نافعاً؟ وما الذي أزعجك؟»`,
      ], after: [
        `جُمل هذا الشخص، مثل «أقترح عليك سمير لأنكما تريدان البقاء في وهران»، هي دفتر الشروط الحقيقي. **إذا لم يستطع شخص منتبه أن يقترح شيئاً من عشرين بطاقة، فلن يستطيع برنامج ذلك من ألفين.**`,
      ] },
      { heading: 'البطاقة: أسئلة قليلة، وكل منها يخدم قراراً', body: [
        `تخيّل أربعين سؤالاً، مساءً، بعد العمل. عند الثاني عشر يوضع الهاتف جانباً. أمام كل سؤال اسأل نفسك: من سيتخذ قراراً بهذا الجواب؟`,
      ], list: [
        `**في اليوم الأول:** الاسم الأول، وتاريخ الميلاد، والولاية، وما يُبحث عنه، والاستعداد للانتقال أو عدمه. وثلاثة أسطر حرة. تُظهر البطاقة العمر لا التاريخ.`,
        `**لاحقاً، حين يفهم الشخص فائدتها:** الأطفال، والمهنة، واللغات، والقناعات، والعادات. ومعها دائماً خيار «أفضّل الحديث عن ذلك مباشرة».`,
        `**ما لا تطلبه الاستمارة أبداً:** العنوان الدقيق، والراتب، والمرض، واسم جهة العمل، ووضعية الوثائق. ولا كلمة مرور لخدمة أخرى أبداً.`,
        `**النص الحر يخيف.** ساعد ببداية جملة: «الجمعة الجميلة عندي هي…» «يقول المقربون عني…»`,
        `**أمران أو ثلاثة لا تنازل عنها،** لا عشرة. قائمة من عشرة شروط تفرغ الخانة قبل فتحها.`,
        `**كل شيء قابل للتغيير.** جواب قيل في مارس ليس وعداً.`,
      ], after: [
        `**البطاقة الجيدة تُملأ أثناء فنجان قهوة، وتثير الرغبة في طرح سؤال.** هذا كل المطلوب منها.`,
      ] },
      { heading: 'الصور، ومن يفضّل ألا يُظهر صورته', body: [
        `بعض الأعضاء يريدون أن يُروا. وغيرهم يعيش في مدينة صغيرة، أو يدرّس في ثانوية، أو لا يرغب في ذلك ببساطة. والموقع الجاد يرحّب بالجميع.`,
      ], list: [
        `**ثلاثة إعدادات يختارها العضو:** صورة واضحة للأعضاء، أو صورة مموّهة حتى موافقة الطرفين، أو بلا صورة.`,
        `**لا صورة، ولا عقاب.** تظهر البطاقة رغم ذلك، وفيها سطر: «يفضّل إظهارها بعد الموافقة.»`,
        `**صورة حقيقية واحدة تكفي.** حديثة، لشخص واحد، والوجه ظاهر. لا مجموعة، ولا طفل، ولا سيارة صديق.`,
        `**التمويه يتم على الخادم.** إذا وصلت الصورة الواضحة إلى الهاتف ثم شوّشتها الشاشة، فسيجدها أي فضولي.`,
        `**كن صريحاً بشأن لقطة الشاشة.** لا يستطيع أي موقع أن يمنع هاتفاً ثانياً من تصوير الأول. قل ذلك في المكان الذي يُختار فيه الإعداد.`,
        `**سحب الصورة يعني سحبها،** من النسخ أيضاً.`,
      ], after: [
        `**العضو يقرر، ويغيّر رأيه، ويرى فوراً ما يراه الآخرون.** زر «انظر إلى بطاقتي كأنني غريب» يغني عن عشر صفحات من الشرح.`,
      ] },
      { heading: 'من يرى ماذا: اثنا عشر حقلاً وخمس نظرات', body: [
        `في بطاقة المثال 12 معلومة. وقد ينظر إليها خمسة: زائر بلا حساب، وعضو مسجَّل، وعضو بعد موافقة الطرفين، وقريب مختار، وفريق الإشراف. **غيّر الناظر.**`,
      ], visual: 'broche', after: [
        `يرى الزائر 0 معلومة: الصفحة الأولى تشرح الموقع ولا تعرض أحداً. ويرى العضو المسجَّل 6 معلومات، والصورة مموّهة. وبعد موافقة الطرفين يرى 7: تحل الصورة الواضحة محل المموّهة، وتُفتح رسائلهما.`,
        `ويرى القريب المختار 5، من دون صورة ولا رسائل. ويرى فريق الإشراف 8. فهو يقارن الصور ويقرأ البلاغات مع المقطع المبلَّغ عنه. أما بقية المحادثات فمغلقة أمامه.`,
        `ولا يُفتح اللقب العائلي ولا العنوان الدقيق ولا رقم الهاتف لأي من الخمسة. يعرف الموقع الرقم لأنه أكّده، لكنه لا يُظهره. **ويتبادل الشخصان معلومات الاتصال إن أرادا، ومتى أرادا.** ولصلاحيات الفريق وسجله، انظر [من يرى ماذا في تطبيق](${L.roles}).`,
      ] },
      { heading: 'قريب، إذا أراد العضو', body: [
        `بعض العائلات تحب أن تكون حاضرة منذ البداية. وغيرها يعلم لاحقاً. ليس للموقع أن يقرر ذلك، ولا لنا أن نبدي رأياً. إنه اختيار في بطاقة كل شخص.`,
      ], list: [
        `**وحده.** الإعداد الأول، والأبسط.`,
        `**قريب يُخبَر.** تصله رسالة حين يوافق الطرفان، ويرى المعلومات الأساسية الخمس. ولا يقرأ شيئاً.`,
        `**قريب يقرأ.** يرى المحادثة، ويعلم العضو الآخر بذلك قبل أن يكتب أول كلمة.`,
        `**العضو هو من يدعو القريب،** لا العكس أبداً. والقريب بالغ أيضاً، ورقمه مؤكَّد.`,
        `**يغيّر العضو رأيه بحركة واحدة،** وليس على القريب أن يوافق على شيء.`,
        `**سؤال هادئ من حين إلى آخر:** «هل ما زال هذا الإعداد اختيارك؟» ومعه زر للحديث إلى الفريق، من دون إخبار القريب.`,
      ], after: [
        `**قاعدة واحدة لا تتغير: لا يتكلم أحد مكان عضو من دون أن يعلم الطرف الآخر.**`,
      ] },
      { heading: 'موافقة الطرفين', body: [
        `هنا قلب الآلية. وهي في خمس خطوات.`,
      ], preOrdered: [
        `**طلب معه جملة.** «تقول إنك تحب الجبل. بأي جبل نبدأ؟» لا رمز جاهز ولا غمزة. جملة من عندك.`,
        `**للطرف الآخر ثلاثة أجوبة.** نعم. لا، شكراً. ليس الآن. وكل منها بحركة واحدة، من دون تبرير.`,
        `**موافقة واحدة لا تفتح شيئاً.** يلزم اثنتان. عندها فقط تبدأ المحادثة.`,
        `**الرفض يبقى في الكتمان.** لا يُقترح الشخص مرة أخرى. ويقرأ الآخر: «أُغلق هذا الطلب.» لا من، ولا لماذا، ولا متى.`,
        `**الطلب بلا جواب ينطفئ،** بعد بضعة أيام، مع جملة لطيفة. ويعيد مكانه في رصيد الأسبوع.`,
      ], after: [
        `ويستطيع كل طرف أن يسحب موافقته في أي ساعة. فتُغلق المحادثة وتعود الصورة مموّهة. **الباب الذي يمكن إغلاقه من جديد يُفتح بسهولة أكبر.**`,
      ] },
      { heading: 'التقريب بين الناس بلا سحر', body: [
        `«نحتاج إلى خوارزمية.» في البداية تحتاج خصوصاً إلى ترتيب. وإنشاء تطبيق تعارف جاد يبدأ بأربع خطوات بسيطة.`,
      ], preOrdered: [
        `**الشروط الثابتة.** العمر، والنية، والمدينة أو قبول الانتقال. إن لم يناسب أحدها، فلا اقتراح. ويُتحقق من ذلك في الاتجاهين.`,
        `**المسافة والنشاط.** من فتح الموقع هذا الأسبوع يسبق من هو نائم منذ أفريل.`,
        `**المكان المتبقي.** من لديه عشرة طلبات تنتظر القراءة يُقترح أقل، لبضعة أيام. ومن لم يصله شيء يُقترح أكثر.`,
        `**الكلمات في الأخير.** نصّان يتحدثان عن الشيء نفسه. إضافة صغيرة، لا دليل.`,
      ], after: [
        `قل دائماً لماذا. «اقترحناه لأنكما تبحثان عن الزواج، وبينكما أقل من 40 كم، وتذكران القراءة.» السبب الخاطئ يُصحَّح. أما السبب المخفي فيقلق.`,
        `**ولا علامة سرية تُعطى للناس.** لا «عضو 7 من 10». إذا كان فريقك يخجل من إظهار معلومة لصاحبها، فيجب ألا توجد.`,
      ] },
      { heading: 'الذكاء الاصطناعي: مساعد جيد ووسيط زواج سيئ', body: [
        `يقدّم خدمات حقيقية، بشرط أن يبقى في مكانه.`,
      ], list: [
        `**يستطيع أن يساعد على الكتابة.** ثلاث بدايات لجملة، من كلمات العضو نفسه. والعضو هو من يختار ويوقّع.`,
        `**يستطيع أن يكشف نصاً منسوخاً** في أربعين رسالة، أو صورة سبق أن ظهرت في حساب آخر. ثم ينظر شخص.`,
        `**يستطيع أن يرتّب البلاغات،** ليأتي الأخطر أولاً.`,
        `**يستطيع أن يترجم** بين العربية والفرنسية والإنجليزية، مع بقاء النص الأصلي ظاهراً. أما جودته في الدارجة فتُقاس بجملك أنت.`,
        `**لا يحكم على شخص.** لا على جماله ولا جديته ولا حظوظه.`,
        `**لا يخمّن الدين ولا الأصل ولا الصحة ولا الدخل.** ما لم يقله العضو غير موجود.`,
        `**لا يكتب مكان أحد من دون أن يقول ذلك.** فالطرف الآخر يظن أنه يكلم شخصاً.`,
        `**لا يخترع أي بطاقة.** انظر القسم التالي.`,
      ], after: [
        `هذه نصوص حميمة. والنموذج الخاص، على خوادمك أو في أوروبا، يجنّبك إرسالها إلى مكان آخر: وهو من طرق [البناء بالذكاء الاصطناعي](${L.ai}). **ويبقى حظر حساب قراراً لشخص له اسم ويستطيع أن يشرحه.**`,
      ] },
      { heading: 'الموقع الفارغ يقول إنه جديد', body: [
        `الأسابيع الأولى مخيفة. ثم يأتي الإغراء: إضافة بعض البطاقات «للانطلاق». لا تفعل. فمن يكتب إلى بطاقة مخترعة ينتظر جواباً، وينظر إلى هاتفه مساءً، ويظن أنه رُفض.`,
      ], list: [
        `**قل الحقيقة.** «فتحنا في قسنطينة قبل ثلاثة أسابيع. عددكم 84.»`,
        `**أظهر ما هو آتٍ.** «الفتح القادم حين يبلغ عددنا 200.»`,
        `**ادعُ الناس بنفسك.** الجمعية، والدائرة المهنية، وأصحاب بطاقاتك العشرين.`,
        `**أعطهم ما يفعلونه:** إكمال نصهم، واختيار إعداداتهم، والإجابة عن سؤال الأسبوع.`,
        `**لا رسائل آلية تمثّل دور شخص.** لا للترحيب، ولا لإعادة الناس.`,
      ], after: [
        `**بطاقة مخترعة واحدة تُكشف يوماً، فتصبح كل البطاقات الحقيقية موضع شك.**`,
      ] },
      { heading: 'اثنا عشر شخصاً، وما يقرؤونه في أسبوع', body: [
        `نعود إلى العضو الذي وصلته 63 رسالة. لنأخذ في المثال 12 شخصاً. لكل منهم أن يرسل عدداً من الطلبات في الأسبوع. ولا يتوزع الاهتمام بالتساوي: ينال الأول 28 حصة من 100، والثاني 18، ولا ينال الأخيران شيئاً. ولا يقرأ كل منهم حقاً إلا 10 طلبات في الأسبوع. **ارفع الحد.**`,
      ], visual: 'coupelles', after: [
        `مع 3 طلبات مسموح بها، يُرسل 36 طلباً وتُقرأ كلها، أي 36. ومع 10 يُرسل 120 طلباً، ولا يُقرأ منها 44 أبداً. ومع 20 يُرسل 240: أي 120 طلباً إضافياً مقابل 16 قراءة إضافية. والشخصان اللذان ينساهما الجميع يبقيان بلا أي طلب.`,
        `لنكن دقيقين. العدد الأكبر يعطي قراءات أكثر قليلاً في المجموع، لكن حظ كل طلب في أن يُقرأ يقلّ شيئاً فشيئاً. ولا يقول هذا الحساب شيئاً عن الأجوبة، ولا عن أثر جملة مكتوبة بعناية: هذا تقيسه عندك.`,
      ], ordered: [
        `**ابدأ بحد منخفض،** من ثلاثة إلى خمسة طلبات في الأسبوع، وأظهر العدّاد.`,
        `**اطلب جملة،** واحدة على الأقل، مكتوبة لهذا الشخص.`,
        `**أعلن أن الصف ممتلئ.** «لدى هذا الشخص طلبات كثيرة تنتظر القراءة. عد الأسبوع المقبل.»`,
        `**اعتنِ بالصحون الفارغة.** مساعدة في النص، ومكان في أعلى الاقتراحات، وكلمة من الفريق. لا ينبغي أن ينتظر أحد شهراً في صمت.`,
      ] },
      { heading: 'الرسائل، والحق في التوقف', body: [
        `وافق الطرفان. والآن، ماذا يقولان؟`,
      ], list: [
        `**ثلاثة أسئلة جاهزة، وليست إلزامية أبداً.** «ماذا تعلّمت هذه السنة؟» أفضل من «مرحباً، كيف الحال؟».`,
        `**صوت بلا رقم.** مكالمة داخل التطبيق، يقترحها طرف ويقبلها الآخر. ولم يعطِ أحد رقم هاتفه.`,
        `**النص أولاً.** تنتظر الصور حتى يسمح بها الطرفان، ولكل شخص أن يرفضها نهائياً.`,
        `**إشعار القراءة اختياري.** رؤية «قُرئت، 23:12» بلا جواب تفسد النوم.`,
        `**ثلاث حركات ظاهرة دائماً:** توقف، احظر، أبلغ. من دون بحث في قائمة.`,
        `**خروج مهذب.** «أتمنى لك كل التوفيق.» زر يكتبها لمن لا يعرف كيف يُنهي الحديث.`,
      ], after: [
        `إيصال الرسائل، وانقطاع الشبكة، والمكالمات، والتشفير: هذه حرفة قائمة بذاتها، نرويها في [إنشاء تطبيق محادثة](${L.chat}). ولمعرفة أي تنبيه يسلك أي طريق، انظر [الإشعارات](${L.notif}). وهنا قاعدة واحدة: **تعرض الشاشة المقفلة «لديك رسالة»، ولا تذكر أبداً اسم الموقع ولا اسم الشخص.**`,
      ] },
      { heading: 'العربية والفرنسية والدارجة، واسم يُكتب بطريقتين', body: [
        `الشخص نفسه يملأ بطاقته بالفرنسية، ويكتب رسائله بالدارجة، ويقرأ بالعربية. وعلى الموقع أن يتبعه من دون أن يصحّح له.`,
      ], list: [
        `**الأسئلة موجودة بلغتين،** وبالمعنى نفسه. عبارة «في طور الطلاق» لا تُترجم على عجل.`,
        `**الاسم يُكتب بأكثر من طريقة.** Mohamed وMohammed ومحمد. احتفظ بكتابة العضو، وابحث في الجميع.`,
        `**الكلمات الجارحة تتغير.** تُكتب الإهانة بحروف عربية، وبحروف لاتينية، وبالأرقام. وتُبنى القائمة من البلاغات الحقيقية.`,
        `**صيغ محايدة.** «كتب إليك شخص» تناسب الجميع، وتصلح أكثر في اللغتين.`,
        `**النبرة.** جملة مهذبة بالفرنسية تبرد إذا تُرجمت كلمة كلمة. اطلب من شخصين مختلفين في العمر أن يراجعاها.`,
      ], after: [
        `للقراءة من اليمين إلى اليسار وللتواريخ صفحتها: [تطبيق بالعربية والفرنسية](${L.bilingue}). وكذلك البحث مع الأخطاء وبأبجديتين: [البحث داخل تطبيق](${L.recherche}).`,
      ] },
      { heading: 'خمسة أقفال، ومحاولة لا يوقفها أي منها', body: [
        `هذه ثماني حكايات في المثال. سبع منها محاولات، والثامنة لعضو صادق أُبلغ عنه ظلماً.`,
        `قواعدنا. **رقم مؤكَّد واحد لحساب واحد:** يعود الشخص المحظور بالرقم نفسه فيتوقف هناك؛ ولو جاء برقم جديد لمرّ. **فيديو قصير يُقارن بالصور:** الصور المأخوذة من شخص آخر لا تتطابق؛ وفي مثالنا يثير من هو دون 18 سنة شكاً، فينتظر حسابه. **الصور المموّهة:** لقطة الشاشة قبل موافقة الطرفين لا تُظهر شيئاً. **الرسائل التي تذكر مالاً أو رمزاً أو رابطاً تُحجز،** مع شرح: وهذا يوقف الإعلان أيضاً، لأن فيه رابطاً. **بلاغ يقرؤه شخص:** يلتقط طلب المال والإعلان، لكنه يعلّق حساب العضو الصادق أثناء القراءة. **اختر قفلاً، ثم أزله.**`,
      ], visual: 'maillons', after: [
        `بلا أقفال تمر المحاولات السبع (7) كلها. ومع الرقم وحجز الرسائل تمر 4. ومع الأقفال الخمسة تمر محاولة واحدة فقط (1)، ويُعلّق حساب العضو الصادق.`,
        `والتي تمر دائماً هي حكاية الشخص المتزوج الذي يخفي ذلك. **لا قفل في هذه القائمة يرى كذباً في الحالة الشخصية.** والفيديو لا يثبت العمر أيضاً: يثير شكاً، لا أكثر. وبعد فتح الصورة الواضحة تبقى لقطة الشاشة ممكنة. فلا تعد بما لا تستطيع رؤيته. «صورة قورنت» عبارة صحيحة. أما «بطاقة آمنة 100%» فليست كذلك.`,
      ], ordered: [
        `**الشارة تقول ما الذي فُحص ومتى.** «قورن الفيديو بالصور في ديسمبر 2026.» وليس «عضو موثّق».`,
        `**الفيديو لا يُحفظ.** نكتب «قورن، نعم، بتاريخ كذا، وفحصه فلان»، ثم نمسحه. ووثيقة الهوية تطرح السؤال نفسه وبخطورة أكبر: اسأل الجهة المختصة أولاً هل يجوز لك طلبها.`,
        `**الرسالة المحجوزة تشرح السبب.** «هذه الرسالة تذكر رمزاً. لا تعطه لأحد، ولا حتى لنا.»`,
        `**العضو المعلّق حسابه تصله كلمة في اليوم نفسه،** ووسيلة للرد.`,
      ] },
      { heading: 'بلاغ ينتظر إلى يوم الاثنين', body: [
        `يبلّغ شخص عن حساب في الساعة 0. ويبلّغ عنه اثنان آخران، في الساعة 10 ثم في الساعة 19. وفي هذه الأثناء، في مثالنا، يكتب الحساب إلى 24 شخصاً آخر خلال 72 ساعة. كل خرزة واحد منهم. **حرّك ساعة القراءة.**`,
      ], visual: 'sautoir', after: [
        `إذا قُرئ البلاغ بعد 6 ساعات، تكون الرسائل قد وصلت إلى 3 أشخاص آخرين. وبعد 24 ساعة يصير العدد 9. وبعد 72 ساعة يصير 24. ومع تعليق آلي عند البلاغ الثالث، يتوقف العدد عند 6.`,
        `ولهذا التعليق ثمن. ففي مثالنا أُبلغ أيضاً عن 6 حسابات صادقة، وأُبلغ عن حساب واحد منها (1) ثلاث مرات ظلماً، والمرة الثالثة في الساعة 12. ويبقى معلّقاً حتى يقرأ أحد: 12 ساعة إذا جاءت القراءة بعد 24 ساعة، و60 ساعة إذا جاءت بعد 72 ساعة. **الآلة تكبح، لكن الإنسان وحده يصلح.**`,
      ], ordered: [
        `**اكتب ساعاتك.** من يقرأ مساء الجمعة؟ إن لم يكن هناك أحد، فقل ذلك في الصفحة، واجعل التعليق أبكر.`,
        `**ثلاثة بلاغات من ثلاثة أشخاص مختلفين،** لا ثلاث مرات من الشخص نفسه.`,
        `**تهديد، أو قاصر، أو صورة حميمة: فوراً،** من دون انتظار البلاغ الثالث. ويُحضَّر الإجراء مع الجهة المختصة قبل الافتتاح.`,
        `**أجب من أبلغ.** «قرأنا بلاغك. لم يعد هذا الحساب يستطيع الكتابة إليك.»`,
      ] },
      { heading: 'اللقاء الأول', body: [
        `هذا هو الهدف. وهو أيضاً اللحظة التي لا يعود الموقع يرى فيها شيئاً. يستطيع أن يمهّد لها بلباقة.`,
      ], list: [
        `**ورقة قصيرة قبل اللقاء.** مكان عام، في النهار، وكل واحد بوسيلة نقله. تُقرأ في دقيقة.`,
        `**زر «شارك الموعد».** المكان والساعة والاسم الأول، تُرسل إلى قريب يختاره العضو. ولا يحتفظ الموقع بالمحادثة مع هذا القريب.`,
        `**ساعة للعودة، لمن أراد.** «هل جرى كل شيء بخير؟» للشخص المعني وحده.`,
        `**للمقيمين في المهجر:** مكالمة فيديو أولى قبل شراء تذكرة، وتاريخ عودة لا يتوقف على الطرف الآخر.`,
        `**في اليوم التالي، سؤال واحد.** «هل ترغب في المواصلة؟» نعم، لا، لا أعرف بعد. وسطر لرواية مشكلة إن حدثت.`,
        `**الفريق ليس خدمة طوارئ.** قل ذلك بوضوح، وذكّر بالاتصال بالنجدة عند الخطر.`,
      ], after: [
        `**هذه النصائح تصلح للجميع وبالطريقة نفسها.** لا تكتب نسخة لفئة ونسخة أخرى لغيرها.`,
      ] },
      { heading: 'المغادرة: التوقف المؤقت، والحذف، و«التقيت بشخص»', body: [
        `في موقع للزواج، المغادرة هي النجاح. وتستحق شاشة جميلة.`,
      ], list: [
        `**التوقف المؤقت.** تختفي البطاقة فوراً، ولا يضيع شيء. ويعود الشخص متى شاء.`,
        `**«التقيت بشخص».** جملة تهنئة وسؤال واحد: توقف مؤقت أم حذف؟ ولا شيء آخر يُملأ.`,
        `**الحذف الحقيقي.** من التطبيق، من دون الاتصال بأحد. تطلب Apple [أن يبدأ حذف الحساب من داخل التطبيق، وتوضح أن مجرد التعطيل لا يكفي](${L.appledel}). ويطلب Google Play [مساراً داخل التطبيق، وعنوان ويب يُطلب منه الحذف أيضاً](${L.gdel}).`,
        `**ما يزول:** البطاقة، والصور، والتفضيلات، والقريب المدعو، ورسائل العضو.`,
        `**ما قد يبقى:** الحد الأدنى كي لا يعود شخص محظور، وما أنت ملزم بحفظه. اكتب ذلك قبل التسجيل، مع المدة.`,
        `**ما يراه الآخر:** «لم يعد هذا الحساب موجوداً.» لا رسالة بلا صاحب.`,
      ], after: [
        `وإذا أراد الزوجان رواية قصتهما؟ فبموافقة مكتوبة من الاثنين، ومع الحق في سحبها. **العضو الذي يغادر سعيداً قد يحدّث أقاربه عنك. وهذه دعاية لا تُشترى.**`,
      ] },
      { heading: 'موقع أم تطبيق أم الاثنان: ماذا تطلب المتاجر', body: [
        `يُفتح الموقع من أي رابط، ولا يحتاج إلى تثبيت. والتطبيق ينبّه بشكل أفضل ويتحكم أكثر في الكاميرا. تستطيع أن تبدأ [بتطبيق ويب قابل للتثبيت](${L.pwa}). وإن كنت تريد تطبيق زواج جزائري على المتاجر، فاقرأ هذا أولاً.`,
      ], list: [
        `**محتوى يكتبه الأعضاء، عند Apple.** يجب [الترشيح، وإتاحة الإبلاغ والرد عليه في وقته، والحظر، ونشر وسيلة اتصال](${L.apple12}).`,
        `**فئة ممتلئة من قبل.** تذكر Apple التعارف بين الفئات الراسخة، و[لا تقبل تطبيقات جديدة فيها إلا إذا قدّمت تجربة مختلفة أو محسّنة بشكل ملموس](${L.apple43}). ووعدك في جملة واحدة ينفع في هذا أيضاً.`,
        `**الإشراف، عند Google Play.** تطلب القاعدة [شروطاً تُقبل قبل النشر، وإبلاغاً من داخل التطبيق، وحظراً بين الأعضاء المتراسلين](${L.gugc}).`,
        `**للبالغين فقط.** يطلب Google Play من تطبيقات التعارف والتوفيق [استعمال الإعداد الذي يقيّد وصول القاصرين](${L.gminor}) في لوحته.`,
        `**حماية الأطفال، حتى في موقع للبالغين.** على فئتي التواصل الاجتماعي والتعارف [نشر معايير ضد استغلال الأطفال، وإتاحة وسيلة داخل التطبيق للإبلاغ عن أي قلق، وتسمية جهة اتصال](${L.gchild}).`,
      ], after: [
        `قُرئت هذه الصفحات يوم 28 ديسمبر 2026. وهي تتغير: أعد قراءتها قبل النشر. **ولا يستطيع أحد أن يعدك بموافقة متجر.** الطريق كاملاً في [نشر تطبيق](${L.publier})، وما نبنيه للهاتف في [هذه الصفحة](${L.mobile}).`,
      ] },
      { heading: 'أكثر المعطيات هشاشة مما ستحفظه يوماً', body: [
        `سرقة طلبية أمر مزعج. أما قائمة أشخاص يبحثون عن الزواج، مع صورهم ورسائلهم، فقد تؤذي حيوات. ابنِ وأنت تفكر في يوم تتسرب فيه.`,
      ], list: [
        `**الأكثر حساسية:** الرسائل، والصور الواضحة، والقناعات، والوضع العائلي. ومجرد كون الشخص مسجلاً.`,
        `**الأقل أفضل.** ما لم تطلبه لا يمكن أن يتسرب.`,
        `**مشفّرة في الطريق وفي التخزين،** والمفاتيح محفوظة خارج قاعدة البيانات.`,
        `**صور خلف روابط موقّعة،** تنتهي صلاحيتها سريعاً. العنوان المعقد لا يكفي: تنصح OWASP [بالتحقق من الصلاحية عند كل طلب](${L.owasp}).`,
        `**كل دخول للفريق مكتوب.** من فتح أي بطاقة، ومتى، ولأي بلاغ. ويراجع السجل شخص آخر.`,
        `**تسجيل الدخول لا يفضح أحداً.** عبارة «لهذا الرقم حساب من قبل» تكشف سراً لمن يجرّبه. اكتب بدلها: «إن كان هذا الرقم معروفاً، فقد أُرسل إليه رمز.» انظر [الدخول برمز](${L.otp}).`,
        `**النسخ الاحتياطية تتبع القاعدة نفسها.** مشفّرة، ومجرَّبة، وتُمسح حين يغادر العضو، بعد مدة معلنة.`,
      ], after: [
        `ويوم التسرب؟ صفحة مكتوبة مسبقاً: من يقطع، ومن يخبر الأعضاء، وبأي كلمات، ومن يتصل بالجهة المختصة. وأين تحفظ كل هذا: [الاستضافة في الجزائر أم في أوروبا](${L.heberger}). **اطلب من فريق خارجي أن يهاجم موقعك قبل الافتتاح، لا بعده.**`,
      ] },
      { heading: 'مم يعيش الموقع، وما الذي لا يُباع', body: [
        `لا نذكر هنا أي سعر. لكن هناك ثلاث طرق للعيش، وخطاً لا يُتجاوز.`,
      ], list: [
        `**الاشتراك.** يدفع ثمن راحة أكبر: مرشّحات أدق، وشخص يراجع البطاقة. وللمواعيد والتذكير، انظر [إطلاق برمجية SaaS](${L.saasblog}).`,
        `**خدمة تُدفع مرة واحدة.** تعريف يقوم به شخص، أو أمسية منظمة.`,
        `**ميزانية جمعية،** سنوية، والموقع مجاني لأعضائها.`,
        `**مجاني دائماً:** الجواب، والرفض، والحظر، والإبلاغ، والمغادرة. إذا كان على أحد الطرفين أن يدفع ليجيب، فلن يُغلق المشبك.`,
        `**لا يُباع أبداً:** معرفة من رفضك. والتقدم على الآخرين خفية. وعبارة «هناك من يهتم بك» حين لا تكون صحيحة.`,
        `**لا فخ عند الخروج.** المغادرة توقف الاشتراك، أو تقول ذلك بوضوح إن كان المتجر هو من يقبضه.`,
      ], after: [
        `للدفع ببطاقة محلية، مع تأكيد واسترجاع سليمين، انظر [دمج الدفع الإلكتروني](${L.paiement}). وفكّر في كشف الحساب البنكي: يجب ألا تروي التسمية حياة العضو. **المنصة التي تكسب المال حين لا يجد أحد أحداً ستنتهي إلى الرغبة في ذلك.** اختر نموذجاً يصمد أمام المغادرات السعيدة.`,
      ] },
      { heading: 'وراء الشاشة أشخاص', body: [
        `يوم الافتتاح يحتاج الموقع قبل كل شيء إلى شخصين أو ثلاثة بالغين هادئين.`,
      ], list: [
        `**ساعات مكتوبة.** المساء ويوم الجمعة، لأن الناس يكتبون حينها. وصفحة تقول متى لا يقرأ أحد.`,
        `**أجوبة جاهزة ثم تُكيَّف.** لصورة مرفوضة، ولحساب معلّق، ولشخص خائف، ولشخص غاضب.`,
        `**سلّم بسيط.** أخضر: نترك. برتقالي: نسأل. أحمر: نغلق. ورأي ثانٍ لكل أحمر.`,
        `**راحة لمن يقرؤون أشياء قاسية.** مناوبات قصيرة، وصور مموّهة تلقائياً في الأداة، وشخص يتحدثون إليه.`,
        `**لا أحد من الفريق يبحث في الموقع بصلاحيات عمله.** حساب منفصل، أو لا حساب.`,
        `**قائمة عناوين تُعطى.** جمعية، وخدمة مساعدة، ورقم طوارئ. فالفريق ليس قاضياً ولا طبيباً ولا شرطة.`,
      ], after: [
        `**خطّط لهؤلاء الأشخاص قبل أن تخطّط لتطبيق أندرويد.** فالموقع من دونهم يبقى جميلاً حتى أول بلاغ.`,
      ] },
      { heading: 'ثمانية أرقام، ليس بينها عدد المسجلين', body: [
        `عدد المسجلين أسهل رقم يُعرض وأقلها نفعاً. انظر بدلاً منه إلى هذه، كل يوم اثنين.`,
      ], list: [
        `**المحادثات التي أجاب فيها الطرفان** ثلاث مرات على الأقل.`,
        `**اللقاءات الأولى المصرَّح بها.** يصرّح بها الأعضاء، فهي ناقصة. راقب الاتجاه.`,
        `**الأعضاء النشطون في كل منطقة،** وما يجده العضو الأوسط.`,
        `**الطلبات التي لم تُقرأ.** إن ارتفعت، فاخفض الحد.`,
        `**من لم يصلهم شيء** منذ أسبوعين. وبجانبهم اسم: من يعتني بهم؟`,
        `**البلاغات والساعات قبل قراءتها.** أطول انتظار، لا المتوسط وحده.`,
        `**التعليق ظلماً.** القفل الذي يزعج عدداً كبيراً من الصادقين يُضبط.`,
        `**الحسابات المغلقة بعبارة «التقيت بشخص».** الرقم الوحيد الذي يُعلّق على الجدار.`,
      ], after: [
        `**إن عرضت رقماً على الجمهور، فاعرضه صحيحاً، مع تاريخه ومنطقته.** عبارة «84 عضواً نشطاً في قسنطينة هذا الشهر» تبعث على الثقة أكثر من رقم ضخم بلا شرح.`,
      ] },
      { heading: 'التجربة: عشرون شخصاً ومساء جمعة', body: [
        `عشرون متطوعاً بالغاً، يعلمون أنها تجربة. عشرة من كل طرف في فكرتك. وفريق يغش عمداً.`,
      ], preOrdered: [
        `**ملء البطاقة بشبكة بطيئة،** في حافلة. أين يتوقف الناس؟`,
        `**صورة مسروقة يضعها الفريق.** صورة تملك حقوقها، في حساب تجريبي. بعد كم ساعة تسقط؟`,
        `**طلب، ثم رفض.** ماذا يرى الطرف الآخر؟ لا شيء يجرح، ولا شيء يفضح.`,
        `**رسالة فيها كلمة «رمز».** هل حُجزت، وهل الشرح واضح؟`,
        `**بلاغ مساء الجمعة على الساعة 22.** من يقرؤه؟ وفي أي ساعة؟`,
        `**سحب الموافقة.** كم تبقى الصورة الواضحة مفتوحة؟`,
        `**تغيير الرأي بشأن القريب.** هل يرى شيئاً بعد دقيقة؟`,
        `**حذف حساب، ثم البحث عنه في كل مكان.** في البحث، وعند العضو الآخر، وفي النسخ الاحتياطية، وبالرابط القديم لصورة.`,
      ], after: [
        `**اسأل كل واحد في الختام: «هل كنت ستنصح به أختك أو أخاك؟»** والصمت الذي يسبق الجواب يخبرك بكل شيء تقريباً.`,
      ] },
      { heading: 'متى لا ينبغي أن تبنيه', body: [
        `أن تقرأ هذا هنا خير من أن تتعلمه بعد سنة.`,
      ], list: [
        `**لن يقرأ أحد البلاغات.** إذن لا. لا الآن، ولا بحجم صغير.`,
        `**تعتمد على بطاقات مخترعة للانطلاق.** الفكرة خاطئة من أساسها.`,
        `**ليست لديك دائرة أولى.** من دون عشرين شخصاً يبقى الموقع قاعة فارغة.`,
        `**جمعيتك تعرّف ثلاثين شخصاً في السنة.** يكفي جدول جيد محمي وهاتف.`,
        `**الفكرة هي «مثل الكبار، لكن هنا».** من دون وعد أدق، لا سبب يدفع العضو إلى المجيء.`,
        `**تبحث عن نجاح سريع ثم تنتقل إلى غيره.** موقع كهذا يحمل أسراراً لسنوات. من سيعتني به بعد ثلاث سنوات؟`,
      ], after: [
        `**أمسية منظمة جيداً، في قاعة، مع ثلاثين شخصاً ومضيف منتبه، مشروع حقيقي.** ابدأ بها. وستعرف بعدها ما على الشاشة أن تفعله.`,
      ] },
      { heading: 'كلمات عرض السعر بلغة بسيطة', body: [
        `لمن يهتم بالإعلام الآلي عندك، ولك أنت يوم الاجتماع. إنشاء تطبيق زواج في ثلاثة عشر مدخلاً.`,
      ], list: [
        `**Onboarding.** الشاشات الأولى، من التسجيل إلى البطاقة. نصيحة: احسب من يتوقفون، شاشة بعد شاشة.`,
        `**Double opt-in.** موافقة الطرفين. نصيحة: اسأل عما يحدث حين يتراجع أحدهما.`,
        `**Matching.** التقريب بين بطاقتين. نصيحة: اطلب القاعدة بلغة مفهومة، في ورقة واحدة.`,
        `**Recommender.** البرنامج الذي يرتّب الاقتراحات. نصيحة: عليه أن يذكر سببه.`,
        `**Rate limit.** عدد الأفعال المسموح بها في مدة معينة. نصيحة: يُضبط من دون إعادة بناء التطبيق.`,
        `**Liveness check.** التحقق من وجود شخص حقيقي أمام الكاميرا. نصيحة: ما الذي يُحفظ، وكم من الوقت؟`,
        `**Perceptual hash.** بصمة للصورة، تتعرف عليها حتى لو قُصّت قليلاً. نصيحة: تساعد ولا تقرر.`,
        `**Signed URL.** رابط صورة تنتهي صلاحيته. نصيحة: جرّبه في الغد، يجب أن يكون ميتاً.`,
        `**Moderation queue.** صف البلاغات. نصيحة: تُكتب فيه ساعة الوصول بخط كبير.`,
        `**Shadow ban.** جعل شخص غير مرئي من دون إخباره. نصيحة: تجنّبه. قد ينتظر شخص صادق شهوراً بلا فائدة.`,
        `**Trust and safety.** الفريق والقواعد التي تحمي الأعضاء. نصيحة: اسم شخص، لا اسم مصلحة.`,
        `**Cold start.** البداية، حين لا يكاد يوجد أحد. نصيحة: منطقة واحدة، لا روبوت.`,
        `**Audit log.** سجل دخول الفريق. نصيحة: لا يستطيع أحد مسحه، ولا حتى أنت.`,
      ] },
      { heading: 'ثماني خطوات، ودليل عند كل واحدة', body: [
        `لا تواريخ هنا. عند كل خطوة شيء تراه بعينيك.`,
      ], preOrdered: [
        `**الوعد والبطاقات العشرون،** على الورق. الدليل: خمسة تعارفات قام بها شخص، وثلاثة اعتُبرت نافعة.`,
        `**البطاقة وإعداداتها.** الدليل: يختار شخص «صورة مموّهة»، فتراها مموّهة من هاتف آخر.`,
        `**موافقة الطرفين.** الدليل: موافقة واحدة، ولا شيء يُفتح.`,
        `**الأقفال الخمسة وشاشة الفريق.** الدليل: أُوقفت الصورة المسروقة في التجربة، ونعرف من أوقفها.`,
        `**الرسائل.** الدليل: الحظر يقطع المحادثة في اللحظة نفسها، عند الطرفين.`,
        `**المغادرة.** الدليل: حساب محذوف لا يُعثر عليه، ولا حتى بالرابط القديم.`,
        `**هجوم فريق خارجي.** الدليل: تقريره، والتصحيحات بعد مراجعتها.`,
        `**فتح منطقة واحدة.** الدليل: يجد العضو الأوسط من الناس ما تشترطه عتبتك.`,
      ], after: [
        `لاحظ الخطوة الرابعة: تأتي قبل الرسائل. **نضع سلسلة الأمان قبل أن نلبس القلادة.**`,
      ] },
      { heading: 'صفحة واحدة ترسلها إلى الجميع', body: [
        `تصميم موقع زواج أو إنشاء تطبيق تعارف جاد: الورقة هي نفسها. الكلمات نفسها لكل شركة، فتستطيع مقارنة الأجوبة.`,
      ], preOrdered: [
        `**الوعد،** في جملة واحدة، ولمن هو.`,
        `**المنطقة الأولى،** وعدد من تعرفهم فيها من الآن.`,
        `**أسئلة البطاقة،** والقرار الذي يتيحه كل سؤال.`,
        `**ما يراه كل واحد** من الخمسة.`,
        `**دور القريب،** إن وُجد.`,
        `**عدد الطلبات في الأسبوع،** وما يحدث للأشخاص المنسيين.`,
        `**الأقفال المختارة،** وما يعترف الموقع بأنه لا يراه.`,
        `**من يقرأ البلاغات،** في أي أيام وأي ساعات.`,
        `**اللغات،** ومن يراجع الجمل.`,
        `**موقع أم تطبيق أم الاثنان،** وبأي ترتيب.`,
        `**ما هو مجاني إلى الأبد،** ومم يعيش الباقي.`,
        `**ما يُمسح عند المغادرة،** وما يبقى.`,
        `**باسم من** تكون الشيفرة وقاعدة البيانات والنطاق وحسابات المتاجر.`,
      ], after: [
        `للمزيد: [كتابة دفتر الشروط](${L.cahier}). ولتعرف هل تكفي أداة موجودة: [برنامج جاهز أم حسب الطلب](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء موقع زواج في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. لنقلها بوضوح: **لم نتحقّق أيّ هذه الشركات سبق أن بنت منصة كهذه.** اسألها. وهذه قوائم مع مصادرها، بحسب ما تبحث عنه.`,
      ], list: [
        `**تطبيق على المتاجر:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**منصة باشتراك:** [تطوير برمجيات SaaS](${L.saas}).`,
        `**موقع أولاً:** [وكالات إنشاء المواقع](${L.web}).`,
        `**أداة مرتبطة بعمل جمعية:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**فريق يهاجم الموقع قبل الافتتاح:** [شركات الأمن السيبراني](${L.cyber}).`,
        `**نموذج أولي وشخص واحد:** [منصات العمل الحر](${L.free}).`,
      ], after: [
        `ثم اطرح هذه الأسئلة السبعة على الجميع، ونحن منهم. **الجواب الجاد يُعرض على شاشة.**`,
      ], ordered: [
        `**«وافق طرف واحد. أرونا ماذا يرى الآخر.»**`,
        `**«هذه صورة مأخوذة من شخص آخر. من يوقفها، وكيف؟»**`,
        `**«انسخوا رابط صورة وأرسلوه إلينا. ماذا نرى غداً؟»**`,
        `**«يصل بلاغ يوم الجمعة على الساعة 22. ماذا يحدث؟»**`,
        `**«احذفوا هذا الحساب. أين يمكن العثور عليه بعد ذلك؟»**`,
        `**«من في الفريق يستطيع قراءة رسالة خاصة، وأين يُكتب ذلك؟»**`,
        `**«ما الذي لن يستطيع موقعكم ضمانه أبداً؟»**`,
      ] },
      { heading: 'Symloop: ما نستطيع أن نبنيه معك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي، منها نماذج خاصة على خوادم العميل أو في أوروبا. **أما الأعضاء فلا يُبرمجون: الدائرة الأولى ومن يقرؤون البلاغات يأتون منك.**`,
        `أربع نقاط قبل أن تراسلها.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** الوعد، والمنطقة الأولى، ومن يرى ماذا، والأقفال، والمغادرة. وإن كانت نقطة تهمّك، كمدة حفظ النسخ الاحتياطية مثلاً، فاطلب كتابتها هناك.`,
        `**عرض عملي كل أسبوعين.** احضر مع الشخص الذي يعرّف الناس اليوم.`,
        `**الشيفرة والحسابات باسم العميل.** وإن أردت قاعدة أخرى، فاطلب أن تُكتب في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft})، ثم [راسلنا](${L.contact}) بثلاثة أشياء: وعدك في جملة، ومنطقتك الأولى، واسم الشخص الذي سيقرأ البلاغات. **لا ترسل أي بطاقة حقيقية.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن إنشاء موقع زواج', faq: [
        { q: 'كيف أنشئ موقع زواج؟', a: `اكتب وعداً في جملة واحدة، واختر منطقة واحدة، وأنجز عشرين بطاقة باليد. عرّف بعض الأشخاص بنفسك. ثم ابنِ بهذا الترتيب: البطاقة وإعداداتها، وموافقة الطرفين، والأقفال وشاشة الفريق، والرسائل، والمغادرة. أما الخوارزمية فتأتي في الأخير.` },
        { q: 'موقع زواج أم تطبيق زواج؟', a: `يكفي الموقع للبداية: رابط ولا تثبيت. ويصبح التطبيق نافعاً حين يعود الأعضاء كل يوم ويريدون التنبيه. وللاثنين قاعدة بيانات واحدة. ولدى Apple وGoogle Play قواعد خاصة بهذا النوع من التطبيقات، فأعد قراءتها قبل النشر.` },
        { q: 'ووردبريس أم برنامج حسب الطلب؟', a: `قد تكفي إضافة جاهزة للتجربة مع خمسين شخصاً موثوقاً، إن كان هناك من يحدّثها. اسأل ماذا تستطيع: صورة تُموَّه على الخادم، وموافقة الطرفين، وصف للبلاغات، وحذف كامل، وسجل للدخول. وحين ينقص اثنان أو ثلاثة منها، يستحق البناء حسب الطلب النقاش.` },
        { q: 'كم عضواً يلزم للافتتاح؟', a: `عدد كافٍ في منطقة واحدة، لا عدد كبير في كل مكان. في مثالنا، 1200 عضو على 24 منطقة يتركون للعضو الأوسط 4 أشخاص. وفي منطقة واحدة يجد 72. حدّد عتبتك، ثم افتح المنطقة التالية حين تبلغها.` },
        { q: 'كيف نتجنب البطاقات ذات الصور المسروقة؟', a: `رقم مؤكَّد لكل حساب، وفيديو قصير يُقارن بالصور، وبحث عن الصور التي سبق ظهورها في الموقع، وشخص يحسم. في مثالنا توقف الأقفال الخمسة 6 محاولات من 7، لا كلها. والكذب في الحالة الشخصية يمر دائماً. قل للأعضاء ما تفحصه وما لا تفحصه.` },
        { q: 'كيف نتحقق من شخص من دون حفظ وثائقه؟', a: `قارن فيديو قصيراً بالصور، واكتب النتيجة والتاريخ واسم من فحص، ثم امسح الفيديو. وإن كنت تفكر في وثيقة هوية، فاسأل الجهة المختصة أولاً عما يجوز لك طلبه. والأفضل ألا تحفظ ما لا تحتاج إليه.` },
        { q: 'هل يجب إظهار الصور؟', a: `الاختيار للعضو: واضحة، أو مموّهة حتى موافقة الطرفين، أو بلا صورة. لا تعاقب من لا يُظهر صورته. واجعل التمويه على الخادم. وذكّر بأن لقطة الشاشة تبقى ممكنة دائماً بعد فتح الصورة.` },
        { q: 'هل تستطيع العائلة أن تشارك؟', a: `نعم، إذا قرر العضو ذلك. ثلاثة إعدادات: وحده، أو قريب يُخبَر، أو قريب يقرأ. ويجب أن يعلم الطرف الآخر قبل أن يكتب. ويغيّر العضو رأيه بحركة واحدة. والموقع لا ينصح بأي منها: إنها مسألة قناعات وثقة.` },
        { q: 'ماذا يستطيع الذكاء الاصطناعي في موقع زواج؟', a: `المساعدة على الكتابة، وكشف نص منسوخ أو صورة سبق ظهورها، وترتيب البلاغات، والترجمة بين العربية والفرنسية والإنجليزية. ولا يعطي الناس نقاطاً، ولا يخمّن ديناً ولا دخلاً، ولا يكتب خفية مكان عضو، ولا يخترع أي بطاقة. والقرار يبقى لشخص.` },
        { q: 'هل ستقبل المتاجر تطبيقي؟', a: `لا يستطيع أحد أن يعد بذلك. تذكر Apple التعارف بين الفئات الراسخة، وتنتظر تجربة مختلفة أو محسّنة بشكل ملموس. ويطلب المتجران الإبلاغ والحظر وحذف الحساب. ويطلب Google Play أيضاً تقييد وصول القاصرين. أعد قراءة صفحاتهما قبيل الإرسال.` },
        { q: 'مم يعيش موقع زواج جاد؟', a: `من اشتراك، أو من خدمة تُدفع مرة واحدة، أو من ميزانية جمعية. ويبقى الجواب والرفض والحظر والإبلاغ والمغادرة بالمجان. ولا يبيع الموقع أسماء من رفضوا، ولا أملاً مخترعاً. ويجب أن يحتمل النموذج مغادرة الأعضاء السعداء.` },
        { q: 'على ماذا تتوقف الميزانية؟', a: `على عدد الإعدادات، واللغات، والموقع أو التطبيق، والمكالمات داخل التطبيق، والأقفال، وشاشة الفريق، والدفع، واختبار الأمان. ولا تنسَ من يقرؤون. والرقم الذي يُعطى بلا نطاق مكتوب لا يعني شيئاً: اطلب هذا النطاق أولاً.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'لم يتغير المجموع، لكن الاختيار ذاب.' },
      { after: 14, text: 'مئة وعشرون طلباً إضافياً، وست عشرة قراءة إضافية.' },
      { after: 20, text: 'العضو الذي يغادر سعيداً نجاح للموقع، لا خسارة.' },
    ],
    cta: { eyebrow: 'وعد ومنطقة وشخص يقرأ', title: 'ما هي جملتك؟', body: 'اكتب وعدك في سطر، وسمِّ منطقتك الأولى، وقل لنا من سيقرأ البلاغات. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض عملي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.social, kind: 'مجتمع', name: 'إنشاء شبكة اجتماعية' },
      { href: L.chat, kind: 'مراسلة', name: 'إنشاء تطبيق محادثة' },
      { href: L.relation, kind: 'طرفان', name: 'إنشاء منصة وساطة' },
      { href: L.otp, kind: 'الحسابات', name: 'الدخول برمز ورقم هاتف' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق على Google Play وApp Store' },
      { href: L.roles, kind: 'الدخول', name: 'الأدوار والحقوق وسجل التدقيق' },
    ] },
  },
};

const KEYWORDS = "créer un site de rencontre, créer une application de rencontre, développer une application de rencontre, créer un site de mariage, application de mariage, application de mariage musulman, site de mariage Algérie, site de rencontre sérieux, create a dating site, create a dating app, dating app development, dating app development company, matrimonial app development, matrimonial website, إنشاء موقع زواج, إنشاء تطبيق زواج, تصميم موقع زواج, تطبيق زواج جزائري, إنشاء تطبيق تعارف جاد";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
