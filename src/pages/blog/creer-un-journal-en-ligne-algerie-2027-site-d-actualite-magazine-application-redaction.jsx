import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction.mjs';

const SLUG = 'creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction';
const FIGURES = ['route', 'largeur', 'minute', 'erreur', 'quota'];
const DATE = '2026-12-26';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sites: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  saas: '/developpement-saas-algerie/',
  wp: '/blog/creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  reseau: '/blog/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  quiz: '/blog/creer-un-quiz-en-ligne-algerie-2027-application-quiz-entreprise-salle-en-direct-jeu-concours/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  biblio: '/blog/logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  maintenance: '/blog/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois/',
  pirate: '/blog/site-web-pirate-que-faire-entreprise-algerie-2027-premiere-heure-site-redirige-avertissement-google-nettoyer-ou-reconstruire-sauvegarde-saine/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  cahier: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  // public pages, read in December 2026
  ministere: 'https://mcomm.gov.dz/ar',
  alt: 'https://www.w3.org/WAI/tutorials/images/',
  uris: 'https://www.w3.org/Provider/Style/URI',
  article: 'https://developers.google.com/search/docs/appearance/structured-data/article',
  newsmap: 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap',
  pubcenter: 'https://support.google.com/news/publisher-center/answer/9607025',
  cls: 'https://web.dev/articles/optimize-cls',
  genai: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content',
};

const CONTENT = {
  fr: {
    kind: 'Sites d’actualité, magazines, journaux papier, institutions, applications · Algérie · 2027',
    title: 'Créer un journal en ligne en Algérie (2027) : site d’actualité, magazine en ligne, application et rédaction',
    dek: 'Publier est un bouton. Un journal, c’est ce qui se passe avant et ce qui se passe après : qui vérifie, qui corrige, et ce qui reste debout le jour où tout le monde arrive en même temps. Voici comment le construire, ou comment vous en passer.',
    publishedAt: 'Décembre 2026', readTime: '32 min de lecture', author: 'Symloop', about: ['Créer un journal en ligne', 'Créer un magazine en ligne', 'Créer un site d’actualité', 'Créer un site d’information', 'Application journal en ligne', 'Application presse', 'Site de presse', 'Journal électronique', 'Rédaction web', 'Presse en ligne en Algérie'],
    intro: [
      `**Créer un journal en ligne, ce n’est pas ouvrir un site où l’on publie des articles.** Ouvrir le site prend une soirée. Le journal commence le lendemain, quand un chiffre est faux, quand la traduction manque, et quand dix mille personnes veulent lire la même page dans la même minute.`,
      `Vous êtes journaliste, seul, seule ou en petite équipe, et vous voulez lancer un site d’actualité local ou spécialisé. Ou vous imprimez déjà un journal, une revue, et vous voulez une vraie vie en ligne. Ou vous dirigez une entreprise, une fédération, une université, et vous voulez un magazine que l’on lit, pas une page « Actualités » abandonnée. Ou votre site existe, et il tombe les grands jours. Ou vous rêvez d’une application presse, ou d’une lettre payante très spécialisée. Cette page est pour vous.`,
      `**Vous cherchiez un journal électronique ou un magazine à feuilleter, page après page ?** Un outil de mise en page qui exporte un PDF fait cela sans développeur. C’est le bon choix pour un numéro à regarder ou à imprimer. Sur un téléphone, en revanche, il faut pincer et agrandir pour lire. Et un article enfermé dans un PDF se partage, se corrige et se mesure moins bien qu’une page.`,
      `**Une précision, une seule fois.** La presse en ligne, les images, la publicité, les réponses des personnes citées et les données des lecteurs ont leurs règles. Demandez-les à l’autorité compétente ou à un avocat, à une avocate, avant d’ouvrir. Le [site du ministère de la Communication](${L.ministere}) est là. Cette page ne résume aucune règle. Le pont, la rédaction, les lecteurs, les largeurs de titre et tous les comptes qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: '18 h 42 : un pont rouvre vendredi', body: [
        `Une petite rédaction, un soir. La scène est inventée. À 18 h 42, une brève de deux lignes part : le pont du marché rouvre vendredi, après cinq mois de travaux. Cinq ? Non, trois. Quelqu’un appelle. À 18 h 47, l’article est corrigé. Tout le monde respire.`,
        `À 18 h 55, le « cinq » est encore sur la page d’accueil. Il est dans la version arabe. Il est sur neuf mille écrans verrouillés. Il est dans l’aperçu que les gens s’envoient. **L’article a été corrigé. Le journal, non.**`,
      ], after: [
        `Dans l’atelier d’un imprimeur, les mêmes lettres de plomb faisaient tout le chemin. On les composait, on tirait une épreuve, on corrigeait, on imprimait, puis on rangeait chaque lettre dans sa case. Un journal en ligne est la même chaîne : écrire, vérifier, publier, diffuser, corriger, garder. **Un site qui ne sait faire que « publier » est un blog avec plus de monde.**`,
        `Trois idées tiennent toute cette page. Un journal est une chaîne. Le jour qui compte est le pire jour, parce que la grande nouvelle amène beaucoup de gens qui ne vous connaissent pas encore. Et un article vit plus longtemps que le jour où il paraît : son adresse ne doit pas mourir.`,
      ] },
      { heading: 'Ce soir, sans développeur', body: [
        `Vous voulez écrire, seul ou seule, dès ce soir ? Ne payez personne. Trois outils font cela très bien, et chacun a son moment.`,
      ], list: [
        `**Un service de blog, ou un outil de site prêt à l’emploi.** Pour une voix, un sujet, un rythme libre. Vous écrivez, vous publiez, c’est lu. Prenez tout de suite un nom de domaine à vous.`,
        `**Un service de lettre d’information.** Pour un public précis qui veut vous lire à jour fixe. La lettre arrive chez les gens, ils n’ont pas à penser à revenir. C’est aussi la manière la plus simple d’essayer une idée de journal.`,
        `**Un PDF mis en page.** Pour un numéro spécial, un beau portfolio, un document à imprimer. Mettez aussi les articles importants en pages normales, sinon personne ne pourra en partager un seul.`,
        `**Un outil de publication connu, bien réglé.** Pour deux ou trois personnes et une langue, il peut suffire longtemps. Le choix entre les grands chemins est ici : [WordPress, Shopify ou sur mesure](${L.wp}).`,
      ], after: [
        `Dans tous les cas, vérifiez deux choses avant le premier article : le nom de domaine est à votre nom, et vous savez sortir tous vos textes de l’outil. Les pièges sont décrits dans [nom de domaine et hébergement](${L.domaine}).`,
        `La suite est pour les cas où cela craque : plusieurs personnes, deux langues, des jours de foule, des abonnements, une édition papier.`,
      ] },
      { heading: 'Cinq publications, cinq métiers', body: [
        `« Il nous faut un site d’information. » Lequel ? Cinq publications portent ce nom, et elles ne se construisent pas pareil. Pour chacune : qui lit, à quel rythme on la nourrit, et la panne qui la tue.`,
      ], preOrdered: [
        `**Le site d’actualité local ou spécialisé.** Lisent les gens d’une ville, ou d’un métier. On le nourrit chaque jour, parfois chaque heure. Ce qui le tue : il tombe le seul jour où tout le monde vient.`,
        `**Le magazine spécialisé.** Lisent des passionnés, des gens du métier. On le nourrit chaque semaine ou chaque mois, avec des textes longs. Ce qui le tue : les anciens textes, les meilleurs, sont introuvables.`,
        `**Le journal papier qui passe en ligne.** Lisent les fidèles du papier, et leurs enfants. On le nourrit deux fois : l’édition et le site. Ce qui le tue : tout est retapé à la main, et les deux versions finissent par se contredire.`,
        `**Le magazine d’une entreprise, d’une fédération, d’une université.** Lisent les membres, le personnel, les partenaires. On le nourrit quand quelqu’un en a la charge, écrite dans son emploi du temps. Ce qui le tue : personne ne l’avait vraiment.`,
        `**L’application d’information, ou la lettre payante.** Lisent des gens qui reviennent chaque jour, ou qui paient. On les nourrit sans jour manqué. Ce qui les tue : rien de plus que sur le site, donc aucune raison de les garder.`,
      ], after: [
        `Et ce qui n’est pas ici. Un lieu où ce sont les membres qui publient : [créer un réseau social](${L.reseau}). Un site déjà en place à refaire sans perdre ses visites : [la refonte de site](${L.refonte}). Un concours ou un quiz pour vos lecteurs : [créer un quiz en ligne](${L.quiz}).`,
        `**Choisissez une seule des cinq pour commencer.** Écrivez-la en haut d’une feuille. Beaucoup de décisions qui suivent en découlent.`,
      ] },
      { heading: 'D’abord la rédaction, ensuite le dessin', body: [
        `La première réunion parle de couleurs. C’est agréable, et c’est trop tôt. Le dessin d’un journal dépend de gens et d’un rythme. Posez d’abord ces questions, avec des noms en face.`,
      ], list: [
        `**Qui écrit ?** Des prénoms, pas « l’équipe ». Combien de textes par semaine, un mois ordinaire ?`,
        `**Qui relit ?** Une autre personne que celle qui a écrit. Toujours.`,
        `**Qui publie ?** Et qui, si cette personne dort ou se trouve dans un avion ?`,
        `**Que se passe-t-il en août ?** Et la semaine où quelqu’un est malade ? Un rythme que l’on tient avec une personne en moins est un vrai rythme.`,
        `**Qui répond ?** Aux lecteurs, aux personnes citées, à celle qui appelle pour dire : c’était trois mois, pas cinq.`,
      ], after: [
        `**Une page datée d’il y a trois mois dit : c’est fermé.** Pour une entreprise ou une université, mieux vaut quatre numéros par an, annoncés, qu’une rubrique « Actualités » qui s’éteint au printemps. Dessinez la page d’accueil pour le rythme que vous tiendrez, pas pour celui dont vous rêvez.`,
      ] },
      { heading: 'La même route pour tous les textes ?', body: [
        `Une brève de deux lignes et une enquête de six semaines ne courent pas les mêmes risques. Pourtant, dans un outil où « publier » est un droit donné à tout le monde, elles suivent la même route : un clic.`,
        `Voici un exemple construit, avec huit arrêts possibles. La brève en fait cinq, l’enquête les huit, le direct quatre, avec ses corrections visibles à l’intérieur, et la tribune six, avec le mot « opinion » affiché sur la page et dans la liste. **Choisissez un genre, et suivez le paquet.**`,
      ], visual: 'route', after: [
        `Ces routes sont les nôtres pour l’exemple. Réglez les vôtres. L’important est que l’outil les connaisse : un texte ne peut pas sauter un arrêt en silence, et l’on sait à tout moment qui l’a entre les mains.`,
        `**Et le bouton « publier » n’est pas le même pour tous.** Celui de la brève est à une autre personne que celle qui a écrit : son regard sert de relecture. Celui de l’enquête est à la personne qui dirige. La façon de décider qui peut faire quoi, et d’en garder la trace, est détaillée dans [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Deux personnes dans le même texte', body: [
        `Ouvrir le même article à deux, c’est le quotidien d’une rédaction. L’une ajoute une phrase, l’autre corrige un nom, et la dernière sauvegarde gagne. Voici ce que l’atelier doit savoir faire à la place.`,
      ], list: [
        `**Dire qui est dans le texte.** « Samia modifie ce paragraphe. » L’autre lit, commente, attend, ou demande la main. Personne n’efface le travail de personne.`,
        `**Des brouillons qui se sauvent seuls,** à chaque pause. Un ordinateur qui s’éteint coûte une phrase, pas une matinée.`,
        `**Des commentaires dans la marge,** adressés à quelqu’un, que l’on ferme quand c’est réglé. Et qui ne peuvent jamais sortir sur le site.`,
        `**Des versions.** Qui a changé quoi, à quelle heure. On compare deux versions, on revient à l’ancienne d’un geste.`,
        `**Une heure prévue.** Le texte est prêt à midi, il sort à 18 h. Affichez l’heure d’Alger en toutes lettres.`,
        `**Un embargo qui tient.** Un texte sous embargo n’apparaît nulle part avant l’heure : ni dans la recherche, ni dans le flux, ni dans l’aperçu d’un lien. Essayez-le avec un texte sans importance.`,
      ], after: [
        `Un détail qui sauve des soirées : avant de publier, l’outil montre une dernière page. Le titre, le titre court, l’image, la légende, la langue, la rubrique. **C’est l’épreuve de l’imprimeur. On la regarde avant, pas après.**`,
      ] },
      { heading: 'Écrire depuis le pont, debout, d’une main', body: [
        `La nouvelle n’arrive pas au bureau. Elle arrive sur un trottoir, sous la pluie, avec une barre de réseau. Si l’outil de la rédaction ne marche que sur un grand écran, la brève partira par message à quelqu’un qui la retapera. Et le trois deviendra cinq.`,
      ], list: [
        `**Un écran fait pour le pouce :** un titre, un texte, une photo, un bouton « envoyer à la relecture ». Le reste peut attendre le bureau.`,
        `**Tout est gardé dans le téléphone d’abord,** puis envoyé quand le réseau revient. L’écran le dit : « gardé ici », puis « reçu ». La méthode complète est dans [la synchronisation hors ligne](${L.horsligne}).`,
        `**La photo part en deux temps.** Une petite version tout de suite, pour publier. L’originale plus tard, en Wi-Fi.`,
        `**La dictée, puis une relecture.** Parler va plus vite que taper avec des gants. Pour les longs entretiens, voyez [la transcription audio en texte](${L.transcription}).`,
        `**La relecture sur téléphone aussi.** La personne qui valide n’est pas à son bureau non plus.`,
      ], after: [
        `Demandez à voir cela dehors, en données mobiles, pas dans une salle de réunion. C’est un essai de cinq minutes.`,
      ] },
      { heading: 'La une : qui décide, et jusqu’à quand', body: [
        `La page d’accueil est la seule page que tout le monde veut régler. Alors elle se dispute, ou bien elle rouille. Quelques règles simples la tiennent en vie.`,
      ], list: [
        `**Une seule personne décide du haut de page,** par tranche de la journée. Son nom est visible dans l’outil.`,
        `**Tout article épinglé a une heure de FIN.** Pas d’heure de fin, pas d’épingle. Sinon, le pont « rouvre vendredi » reste en tête jusqu’au mercredi suivant.`,
        `**Le reste se range seul,** du plus récent au plus ancien, avec un petit coup de pouce possible.`,
        `**Aucune rubrique vide.** Une rubrique sans texte depuis longtemps disparaît de la page, et la rédaction en est avertie. Mieux vaut quatre rubriques vivantes que douze titres sur du vide.`,
        `**L’heure de chaque texte est écrite,** et la mise à jour aussi, si le texte a vraiment changé.`,
        `**La une se prépare à l’avance,** se regarde sur un téléphone, puis se publie.`,
      ], after: [
        `Et la page d’accueil n’est pas la seule porte. Une personne qui arrive par un lien partagé entre par l’article. Chaque article doit donc dire où l’on est, qui parle, et quoi lire ensuite.`,
      ] },
      { heading: 'Le camion arrive quand même au pont', body: [
        `Voici un titre, exemple construit : « Le pont du marché rouvre vendredi après trois mois de travaux, mais pas encore aux camions. » Il est exact. Il fait 90 caractères. Et l’information qui fera faire demi-tour à quelqu’un est tout au bout.`,
        `Le même titre se lit à quatre endroits qui n’ont pas la même largeur. Nos largeurs sont des exemples : elles changent avec le téléphone, la police et le service. Essayez sur de vrais appareils. **Choisissez un endroit, et regardez ce qui reste sur la table.**`,
      ], visual: 'largeur', after: [
        `Sur l’écran verrouillé, avec 40 caractères, on lit : « Le pont du marché rouvre vendredi après… » Le conducteur du camion a tout ce qu’il lui faut pour se tromper. **Vendredi matin, il est au pont.** Réécrit en 38 caractères, le même titre dit : « Pont ouvert vendredi, sauf aux camions ».`,
        `Ce que l’outil doit offrir tient en trois lignes. Un champ « titre court », à part. La coupe montrée en direct, pendant que l’on écrit, pour chaque endroit. Et si le titre court est vide, le titre principal prend sa place, jamais un blanc. Le reste est du métier : mettez au début le mot sans lequel on se trompe.`,
      ] },
      { heading: 'La minute où tout le monde vient', body: [
        `Un jour ordinaire, votre site va bien. Puis arrive la grande nouvelle, celle que toute la ville cherche. En quelques minutes, vous pouvez recevoir plus de monde qu’en une semaine. **Et c’est ce jour-là que beaucoup vous lisent pour la première fois.** Un site qui tombe ce jour-là a raté sa rencontre.`,
        `Deux façons de servir la même page, exemple construit. Première façon : pour chaque personne, le site refait la page, et pose 60 questions à la base de données. Titre, texte, image, articles liés, commentaires. Seconde façon : la page est préparée une fois, donnée telle quelle à tout le monde, et refaite toutes les 10 secondes. **Déplacez le nombre de lecteurs, et regardez les deux piles.**`,
      ], visual: 'minute', after: [
        `Avec 10 000 personnes dans la minute, la première façon pose 60 × 10 000 = 600 000 questions. La seconde en pose 60 × 6 = 360. Avec 50 000 personnes, la première monte à 3 000 000. La seconde reste à 360. **Le second journal fournit le même travail pour 500 lecteurs et pour 50 000.**`,
        `Il y a un prix, et il faut le connaître. Une correction peut attendre jusqu’à 10 secondes avant d’être vue. Sauf si « publier une correction » refait la page aussitôt. Demandez-le, en toutes lettres : c’est une ligne dans un cahier des charges, et c’est toute la différence à 18 h 47.`,
      ] },
      { heading: 'Ce que l’on éteint en premier', body: [
        `Un bon journal a un plan pour le jour de foule, comme un bateau a un ordre pour jeter du lest. L’article reste. Le reste peut partir, dans un ordre décidé un jour calme.`,
      ], list: [
        `**Les commentaires d’abord.** Ils changent sans arrêt, et ils donnent beaucoup de travail au serveur. Un message simple : « Les commentaires rouvrent demain. »`,
        `**Puis les blocs calculés :** « à lire aussi », « les plus lus », les compteurs. Une liste choisie à la main les remplace.`,
        `**Puis les vidéos qui démarrent seules.** Elles n’auraient pas dû démarrer seules, de toute façon.`,
        `**Une version légère, prête.** Le titre, le texte, une image, rien d’autre. Elle s’ouvre aussi sur un vieux téléphone et une barre de réseau.`,
        `**Des images à la bonne taille.** Un téléphone n’a pas besoin de la photo en pleine définition. L’outil fabrique les petites versions seul, à l’arrivée.`,
        `**Un essai de charge.** Des lecteurs simulés, au nombre que vous craignez, puis le double. On regarde la page s’ouvrir pendant ce temps, et l’on publie une correction au milieu.`,
      ], after: [
        `Cet ordre s’écrit sur une page, et un seul geste l’applique. À 18 h 55, personne n’a envie de chercher un réglage. L’endroit où vivent les serveurs compte aussi, surtout si vos lecteurs sont en Algérie et en Europe : [où héberger une application](${L.heberger}).`,
      ] },
      { heading: 'Corrigé à 18 h 47, encore faux à 18 h 55', body: [
        `Revenons au pont. Trois mois, pas cinq. Où vit ce chiffre, au moment où vous le corrigez ? Dans notre exemple construit, à huit endroits : l’article, la page d’accueil, la page de la rubrique, la version dans l’autre langue, la copie gardée par l’application pour lire hors ligne, l’aperçu qui s’affiche quand on partage le lien, la notification déjà partie, la lettre déjà partie.`,
        `L’article, vous le corrigez à la main. Pour les sept autres, tout dépend de ce que l’outil sait faire seul. **Cochez les fonctions, et comptez les plombs faux.**`,
      ], visual: 'erreur', after: [
        `Sans aucune fonction, 1 endroit sur 8 est juste. Avec les listes tirées du même enregistrement que l’article, 3. Avec les cinq fonctions, les 8 sont corrigés ou suivis d’une correction. Deux limites, dites franchement. **Les partages déjà faits peuvent garder l’ancien aperçu.** L’image refaite, avec une adresse neuve, sert les partages suivants.`,
        `**Et rien ne rappelle un message parti.** On ne l’efface pas, on le suit : « Correction : le pont a été fermé trois mois, et non cinq. » Ce message va aux personnes qui ont reçu le premier, pas à tout le monde. Le choix des canaux est traité à part : [notifications, SMS, WhatsApp](${L.notif}).`,
      ] },
      { heading: 'Corriger à voix haute', body: [
        `Une rédaction qui corrige en silence se croit discrète. Le lecteur qui avait vu l’erreur, lui, se demande ce que l’on a changé d’autre. Une correction visible coûte une ligne.`,
      ], list: [
        `**Une ligne datée sur la page.** « Corrigé le 12 mars à 18 h 47 : la fermeture a duré trois mois, et non cinq. » On dit ce qui était faux, et ce qui est juste.`,
        `**Une faute d’orthographe se corrige sans bruit.** Un chiffre, un nom, une date, un sens : jamais.`,
        `**Une histoire des versions,** gardée au moins dans l’outil. Le jour où quelqu’un conteste, vous montrez.`,
        `**Une adresse n’est jamais supprimée.** Si un texte doit vraiment être retiré, la page reste et le dit : « Cet article a été retiré le… », avec la raison si vous pouvez la donner.`,
        `**Une page « Corrections »,** qui les rassemble. Elle fait un peu peur avant, et elle donne confiance après.`,
        `**Un bouton « Signaler une erreur »,** sous chaque texte. Il arrive dans la rédaction, avec l’article déjà attaché.`,
      ], after: [
        `Regardez aussi le chemin inverse. Une correction qui passe par trois validations n’arrive jamais à temps. **Une correction doit être plus rapide à publier qu’un article.** Une personne la fait, une autre la voit, et elle est en ligne.`,
      ] },
      { heading: 'Chaque image garde ses papiers', body: [
        `Une photo sans origine est une dette. Elle ne se voit pas, jusqu’au jour où quelqu’un appelle. L’outil doit donc refuser une image sans ses papiers, comme un vestiaire refuse un manteau sans ticket.`,
      ], list: [
        `**La source, l’auteur ou l’autrice, la permission,** et sa limite : une seule fois, un an, sans recadrage. Trois champs obligatoires.`,
        `**Une légende** qui dit ce que l’on voit, où, et quand la photo a été prise. Une photo d’archive porte le mot « archives ».`,
        `**Une description pour les personnes qui ne voient pas l’image.** Le W3C demande, pour une image qui informe, [au moins une courte description de l’essentiel](${L.alt}), et une description vide si l’image ne fait que décorer.`,
        `**Cinq ans plus tard, la note est encore là.** Quelqu’un retrouve la photo du pont pour un autre sujet. La permission s’affiche avant qu’elle ne soit reprise, pas après.`,
        `**Une vidéo a un texte.** Des sous-titres, et trois lignes de résumé. Dans un bus, on lit une vidéo sans le son.`,
        `**Une image produite par une IA n’est jamais montrée comme une photographie.** Si vous en utilisez une, la légende le dit.`,
      ], after: [
        `Une rédaction en ligne accumule vite des milliers d’images. Rangez-les une seule fois, avec une recherche par lieu, par personne et par date. Dans deux ans, ce sera votre trésor, ou votre grenier.`,
      ] },
      { heading: 'Deux langues : un journal, ou deux ?', body: [
        `En arabe, en français, en tamazight, en anglais. La question n’est pas « faut-il traduire ? », mais « qui écrit dans cette langue, et chaque jour ? ». Deux réponses tiennent debout.`,
      ], list: [
        `**Un article, deux versions liées.** L’outil sait que ces deux textes parlent du même pont. Quand l’un est corrigé, l’autre est signalé. C’est le bon choix quand la même équipe porte les deux langues.`,
        `**Deux rédactions, un seul toit.** Chacune choisit ses sujets, et quelques textes seulement passent de l’une à l’autre. C’est le bon choix quand les lecteurs ne veulent pas la même chose.`,
        `**Jamais une page à moitié traduite.** Un menu en français autour d’un texte arabe, une date dans la mauvaise langue : le lecteur sent qu’il n’est pas chez lui. Une version manquante se dit, simplement, avec un lien vers celle qui existe.`,
        `**Les noms et les nombres ont une règle écrite.** Comment écrit-on ce prénom en lettres latines ? Une liste partagée, et l’outil propose la bonne forme.`,
        `**Un titre se réécrit, il ne se traduit pas.** Le même titre fait 90 caractères en français, 88 en anglais et 84 en arabe dans notre exemple, et ne se coupe pas au même mot.`,
      ], after: [
        `Le sens de lecture, les chiffres, les polices et tout l’écran de droite à gauche ont leur page : [une application en arabe et en français](${L.bilingue}). Et si une langue n’a personne pour l’écrire cette année, attendez. Une seule langue vivante vaut mieux que deux dont une dort.`,
      ] },
      { heading: 'Une adresse qui ne meurt pas', body: [
        `Un article vit bien plus longtemps que son jour. Quelqu’un le cite dans un mémoire, l’enregistre, l’envoie à sa sœur trois ans plus tard. Si le lien ne marche plus, il n’a pas « vieilli ». Quelqu’un l’a cassé.`,
        `En 1998, Tim Berners-Lee l’écrivait déjà pour le W3C : [une bonne adresse est une adresse qui ne change pas, et ce sont les gens qui les changent](${L.uris}). Son conseil : après la date de création, laisser dans l’adresse le moins d’information possible.`,
      ], list: [
        `**L’adresse ne suit pas le titre.** On corrige « cinq » en « trois », et le lien partagé à 18 h 43 marche toujours. Un numéro et quelques mots suffisent.`,
        `**L’adresse ne dépend pas de la rubrique.** Une rubrique peut changer de nom. Les articles, eux, restent.`,
        `**Si une adresse doit bouger, l’ancienne conduit à la nouvelle,** pour toujours. La méthode est dans [la refonte de site](${L.refonte}).`,
        `**Un vieil article dit son âge.** « Publié il y a quatre ans. » En haut, en clair. Sinon, un pont fermé il y a des années refait peur à toute la ville.`,
      ], after: [
        `Décidez aussi du sort du journal lui-même. Si vous arrêtez un jour, que deviennent les textes ? Une copie simple, en pages fixes, se garde facilement. Prévoyez-la pendant que tout va bien.`,
      ] },
      { heading: 'À la cave, trente ans de papier', body: [
        `Vous imprimez depuis longtemps ? Vous avez à la cave ce que personne ne peut copier. La mémoire d’une ville, d’un sport, d’un métier. Mais la mise en ligne demande de la méthode, pas de l’enthousiasme.`,
      ], list: [
        `**Commencez par une année.** Une seule, du carton à la page. Vous saurez alors ce que coûtent vraiment les autres, en heures et en soin.`,
        `**Gardez l’image de la page,** en bonne qualité. C’est elle, la preuve.`,
        `**Ajoutez le texte lu par la machine,** pour la recherche. Cette lecture se trompe, surtout sur du vieux papier, des colonnes serrées et de l’arabe. Montrez-le : « Texte lu automatiquement, erreurs possibles », avec l’image à côté.`,
        `**Laissez les lecteurs signaler une erreur.** Certains adorent cela, et ils reconnaissent les visages.`,
        `**Rangez par date, par numéro, par page, par lieu.** Une petite équipe peut le faire peu à peu.`,
        `**Demandez pour les droits.** Les anciens textes et les anciennes photos ont des auteurs, des autrices. La question se pose avant la mise en ligne.`,
      ], after: [
        `Pour que l’on retrouve « le vieux pont » même écrit autrement, en français ou en arabe : [la recherche dans une application](${L.recherche}). Et si vos archives ressemblent davantage à un fonds avec des prêts et un inventaire, voyez [le logiciel de bibliothèque](${L.biblio}).`,
      ] },
      { heading: 'Être trouvé, sans rien promettre', body: [
        `Personne ne peut vous garantir une bonne place dans les résultats de Google. Voici seulement ce que sa documentation dit aujourd’hui, et ce que vous pouvez préparer.`,
      ], list: [
        `**Décrire l’article aux machines.** Titre, image, dates, auteur. Google explique que [ce balisage l’aide à mieux comprendre la page, et qu’il n’est pas exigé pour apparaître dans des espaces comme « À la une »](${L.article}).`,
        `**Un plan de site réservé à l’actualité.** Google demande de n’y mettre que [les articles créés au cours des deux derniers jours](${L.newsmap}), et de le mettre à jour à chaque parution. Votre outil doit le faire seul.`,
        `**Google Actualités.** Sa page d’aide dit que [Google peut trouver votre site par son exploration normale du web, et qu’un contenu éligible n’est pas assuré d’être bien classé](${L.pubcenter}). Méfiez-vous donc d’une promesse de présence.`,
        `**Une page pour chaque plume.** Un nom, ce que la personne connaît, ses textes, un moyen de lui écrire. C’est utile aux lecteurs d’abord.`,
        `**Un flux.** Un simple fichier, tenu à jour seul, que des lecteurs et d’autres outils savent suivre.`,
        `**L’image d’aperçu,** lisible en petit, dans chaque langue, avec le titre court.`,
      ], after: [
        `Et le plus simple : chaque article a un titre qui dit ce qu’il contient. « Pont du marché : ouvert vendredi, sauf pour les camions » se trouve. « Du nouveau sur les quais » ne se trouve pas.`,
      ] },
      { heading: 'Revenir, sans qu’un réseau décide', body: [
        `Un journal dont tous les lecteurs arrivent par un seul réseau social n’a pas de lecteurs. Il est locataire, et le propriétaire peut changer la serrure. Donnez aux gens d’autres chemins, à eux.`,
      ], list: [
        `**La lettre.** Un jour fixe, une longueur fixe, une voix. C’est le chemin le plus solide, et le premier à construire.`,
        `**Des notifications par sujet, choisies par la personne.** « Ma commune », « le sport », « seulement l’urgent ». Et une limite par jour, que vous tenez.`,
        `**L’article gardé pour plus tard,** retrouvé sur l’autre appareil.`,
        `**L’application,** quand il y a une raison. C’est la section suivante.`,
        `**Le flux,** pour les gens qui savent ce que c’est. Ils sont fidèles.`,
        `**Les réseaux sociaux aussi,** bien sûr. Comme une affiche dans la rue : elle indique la porte, elle n’est pas la maison.`,
      ], after: [
        `Une notification est une tape sur l’épaule. Une pour un pont fermé, oui. Une pour « nos cinq photos de la semaine », non. Chaque tape inutile apprend à la personne à ne plus se retourner.`,
      ] },
      { heading: 'Application presse, ou site sur le téléphone ?', body: [
        `Une application journal en ligne est un beau projet, et parfois une dépense pour rien. Un bon site s’ouvre sur le téléphone de tout le monde, sans rien installer. Commencez par lui. L’application se justifie si vous pouvez cocher au moins deux lignes.`,
      ], list: [
        `**On vous lit chaque jour.** Pas une fois, le jour du pont.`,
        `**On vous lit sans réseau.** Dans le train, en montagne, en mission. L’application garde l’édition du matin, et la remplace à l’ouverture si une version plus récente existe.`,
        `**Les notifications sont au cœur du service,** réglées par sujet.`,
        `**L’audio ou une édition complète** à écouter, à feuilleter, à garder.`,
        `**Des abonnements** déjà nombreux, dont la connexion doit rester ouverte.`,
      ], after: [
        `Si vous construisez les deux, une règle : le site et l’application lisent la même source. Deux outils à remplir, c’est le « cinq » corrigé d’un côté et oublié de l’autre. Ce que Symloop construit sur téléphone est ici : [applications iOS et Android](${L.mobile}).`,
      ] },
      { heading: 'De quoi vit un journal, sans un seul chiffre', body: [
        `Nous ne donnerons aucun montant ici. Mais chaque ressource demande quelque chose à l’outil, et il vaut mieux le savoir avant.`,
      ], list: [
        `**La publicité.** Sa place est réservée dans la page, pour que le texte ne saute pas sous le doigt. Le guide de Google sur web.dev le dit ainsi : [on évite ces décalages en réservant l’espace dès le départ](${L.cls}). Et une annonce lente ne doit jamais retarder l’article. À compter : ce qui a été vraiment vu, pas ce qui a été envoyé.`,
        `**Le contenu payé par un annonceur.** Le mot est écrit sur la page, dans la liste, et dans l’aperçu partagé. À compter : qui l’a payé, jusqu’à quand il reste.`,
        `**L’abonnement.** Des textes libres, d’autres réservés, une connexion qui ne se perd pas. À compter : qui reste après trois mois, pas seulement qui arrive.`,
        `**L’accès des membres.** Pour une fédération, une université, un ordre. À relier à la liste qui existe déjà, au lieu d’en créer une seconde.`,
        `**Le mécène ou le partenaire.** Un nom, une durée, une place claire. À compter : ce qui a été promis, et ce qui a été fait.`,
        `**Les services.** Une formation, un annuaire, un événement, des archives. Le journal les fait connaître, il ne se déguise pas pour les vendre.`,
      ], after: [
        `Pour chacune, posez la même question avant de signer : **comment est-ce compté, par qui, et puis-je le vérifier ?**`,
      ] },
      { heading: 'Combien d’articles avant de demander quelque chose ?', body: [
        `Demander à la personne de s’inscrire, ou de s’abonner. À partir de quel article ? Exemple construit : 10 000 personnes en un mois, rangées comme des lettres dans une casse d’imprimeur, selon le nombre d’articles lus. 7 000 en ont lu un seul. 1 200 en ont lu deux. 80 en ont lu quinze. **Faites glisser la règle de laiton.**`,
      ], visual: 'quota', after: [
        `Avec 1 article libre, 3 000 personnes rencontrent la limite, soit 30 %. Avec 3, elles sont 1 200. Avec 5, elles sont 550. Regardez l’autre côté : 7 000 personnes, sept sur dix, sont venues une seule fois. **Un mur dès le premier article parle à des gens qui ne vous connaissent pas.**`,
        `Le troisième nombre dit ce que le mur met en jeu. Avec 3 articles libres, 4 030 articles ont été lus au-delà de la limite. Certaines de ces lectures deviendront une inscription. D’autres disparaîtront. Personne ne peut vous dire combien à l’avance.`,
        `**Regardez vos propres comptes avant de choisir.** Et une condition technique : le compte de chaque personne doit survivre à un navigateur fermé. Celle qui efface tout repart de zéro. Acceptez-le. Courir après elle coûte plus que les trois articles qu’elle a lus.`,
      ] },
      { heading: 'Les commentaires, ou l’honnêteté de les fermer', body: [
        `Un espace de commentaires est un café. Il faut quelqu’un derrière le comptoir, le soir aussi. Alors, avant de l’ouvrir, répondez à une question : qui modère à minuit ?`,
      ], list: [
        `**Relire avant de publier,** ou retirer après. Choisissez, et dites-le sur la page.`,
        `**Un bouton « Signaler »,** et quelqu’un qui regarde vraiment ce qu’il apporte.`,
        `**Une fermeture automatique,** au bout de quelques jours, ou la nuit, ou dès que la file déborde.`,
        `**Pas de commentaires sur certains sujets :** un accident, un enfant, une personne nommée. On le règle article par article.`,
        `**Une adresse où écrire à la rédaction.** Les meilleurs messages passent par là, et un par semaine mérite d’être publié, avec l’accord de la personne.`,
      ], after: [
        `**Fermer les commentaires est un choix honnête.** Un café fermé vaut mieux qu’un café où personne ne surveille la porte. Si la conversation est au cœur de votre projet, ce n’est plus un journal que vous construisez : voyez [créer un réseau social](${L.reseau}).`,
      ] },
      { heading: 'Quelqu’un publie à votre place', body: [
        `Le mot de passe d’un compte de rédaction est volé. Il est 3 h du matin. Une fausse nouvelle paraît, avec votre nom, votre logo, votre adresse. Elle n’est pas « sur internet ». Elle est chez vous. Voilà le risque particulier d’un site de presse.`,
      ], list: [
        `**Un second verrou pour chaque personne qui peut publier.** Un code sur le téléphone, ou une clé. Sans exception, direction comprise.`,
        `**Un compte par personne.** Jamais « redaction », dont tout le monde connaît le mot de passe depuis des années.`,
        `**Le compte se ferme le jour du départ.** Le jour même, avec une ligne dans la liste des départs.`,
        `**Une alerte pour ce qui est étrange.** Une publication à 3 h, depuis un appareil jamais vu : quelqu’un est prévenu.`,
        `**Une copie ailleurs, déjà restaurée une fois.** Une copie que l’on n’a jamais essayé de remettre en route n’est qu’un espoir. La méthode est dans [sauvegardes et restauration testée](${L.sauvegarde}).`,
        `**Une page de secours.** Simple, hébergée à part, avec une seule phrase : « Notre site est en panne, voici où nous lire. »`,
      ], after: [
        `Les mises à jour comptent autant que les verrous : [la maintenance d’un site web](${L.maintenance}). Et le jour où cela arrive malgré tout : [site web piraté, que faire ?](${L.pirate})`,
      ] },
      { heading: 'Ce qui ne s’écrit jamais dans l’outil', body: [
        `Un paragraphe, à lire lentement. **Le nom d’une source confidentielle n’a pas sa place dans l’outil du site.** Ni dans un brouillon, ni dans un commentaire en marge, ni dans le nom d’un fichier, ni dans une photo qui garde le lieu et l’heure. L’outil d’un site est fait pour partager entre collègues : plusieurs personnes l’ouvrent, des copies en sont faites, une entreprise en assure l’entretien. Écrivez dans le texte « une personne présente sur place », et gardez le reste ailleurs, d’une façon décidée avec une personne dont c’est le métier. Nous construisons des logiciels. Nous ne vous dirons pas qu’un site d’actualité protège une source.`,
      ] },
      { heading: 'L’IA à l’atelier, une personne au bon à tirer', body: [
        `Dans un atelier, le « bon à tirer » est la signature qui lance la presse. L’IA peut préparer beaucoup de choses. Elle ne signe pas.`,
      ], list: [
        `**Elle transcrit un entretien.** La personne qui l’a mené réécoute chaque citation avant de la publier.`,
        `**Elle propose trois titres courts,** à la bonne largeur. Quelqu’un choisit, ou écrit le quatrième.`,
        `**Elle traduit un brouillon.** Une personne qui vit dans la langue le relit, titre compris.`,
        `**Elle retrouve un vieil article.** « Qu’avons-nous écrit sur ce pont ? » Elle répond avec les liens, pas avec un souvenir.`,
        `**Elle suggère la description d’une image,** à relire. Elle peut se tromper de lieu avec beaucoup d’aplomb.`,
        `**Elle n’écrit pas les faits, et elle ne publie pas seule.** Jamais.`,
      ], after: [
        `Google, de son côté, [recommande de vérifier à la main l’exactitude de ce que produit une IA avant de publier, et suggère de donner aux lecteurs du contexte sur la façon dont le contenu a été créé](${L.genai}). Dites-le donc sur la page : « Entretien transcrit avec une IA, relu par la rédaction. » Pour écrire les limites d’un tel assistant : [la fiche de poste d’un agent IA](${L.agent}). Ce que Symloop construit en IA est sur [la page IA](${L.ai}), et peut tourner sur vos propres serveurs.`,
      ] },
      { heading: 'Mesurer sans fabriquer du bruit', body: [
        `Un compteur de pages vues affiché au mur change une rédaction. Au bout d’un mois, les titres crient. Choisissez donc ce que vous affichez.`,
      ], list: [
        `**Les articles lus jusqu’au bout.** Un texte ouvert et refermé n’a pas été lu.`,
        `**Les personnes qui reviennent,** semaine après semaine. C’est le pouls d’un journal.`,
        `**Les corrections par mois,** et le temps entre l’erreur et la correction. Le but n’est pas zéro : zéro peut vouloir dire que personne ne regarde.`,
        `**Ce que les gens cherchent chez vous sans le trouver.** C’est une liste de sujets, offerte.`,
        `**Ce qui pousse au bruit :** le nombre de textes par jour, le clic seul, le classement des journalistes par audience. Gardez-les loin du mur.`,
      ], after: [
        `Une question par mois suffit : quel texte a été utile à quelqu’un, et comment le savons-nous ?`,
      ] },
      { heading: 'Les mots de la technique, et un conseil pour chacun', body: [
        `Pour la personne de l’informatique à qui l’on vient de dire « on lance un journal ».`,
      ], list: [
        `**Outil de contenu et affichage séparés.** La rédaction écrit d’un côté, le site et l’application lisent de l’autre. Conseil : utile dès qu’il y a deux sorties, ou deux langues. Pour un seul petit site, c’est un moteur de trop.`,
        `**Cache, et purge à la publication.** Le cache garde la page prête. La purge la jette dès qu’une correction paraît. Conseil : demandez la liste exacte des pages jetées quand on corrige un article. Accueil, rubrique, autre langue, flux.`,
        `**Pages fabriquées d’avance, puis rafraîchies.** Conseil : très bon pour les articles. Essayez avec cinquante mille articles anciens, pas avec dix.`,
        `**Service d’images.** Il fabrique la bonne taille pour chaque écran. Conseil : gardez les originales, à l’abri, avec leurs papiers.`,
        `**File d’envoi.** Neuf mille notifications partent par paquets, et une reprise n’envoie pas deux fois. Conseil : gardez la liste de qui a reçu quoi. C’est elle qui servira à la correction.`,
        `**Index de recherche.** Un second rangement, fait pour trouver. Conseil : un article retiré doit en sortir le jour même.`,
        `**Données structurées.** La fiche de l’article, pour les machines. Conseil : la date et l’auteur y sont les mêmes que sur la page.`,
        `**Adresse canonique et liens de langue.** L’adresse officielle, et « ce texte existe aussi en arabe ». Conseil : seulement si la version existe vraiment.`,
        `**Redirections permanentes.** L’ancienne adresse mène à la nouvelle. Conseil : une liste gardée avec le code, pas dans la tête de quelqu’un.`,
        `**Export complet, dans un format décrit.** Textes, images, auteurs, dates, adresses. Conseil : faites-le une fois, avant de signer la réception.`,
      ] },
      { heading: 'Prendre, relier ou bâtir', body: [
        `Soyons francs : **un outil de contenu existant, bien tenu, suffit à beaucoup de publications.** Regardez d’abord ce qu’il fait déjà : brouillons, rôles simples, images, flux. Ne construisez pas pour le plaisir de construire.`,
      ], list: [
        `**Prendre.** Une langue, une petite équipe, des articles, une lettre. À vérifier : l’arabe de droite à gauche, l’heure prévue, les versions, l’export, et ce qui se passe avec beaucoup de monde.`,
        `**Relier.** L’outil existant reste. On construit à côté ce qui manque : le circuit des corrections, la liste des abonnés que vous avez déjà, l’envoi par sujet, la version légère.`,
        `**Bâtir.** Quand la route de vos textes n’existe dans aucun outil. Quand deux langues doivent vraiment vivre ensemble. Quand l’abonnement dépend d’un système que vous avez déjà. Quand les archives sont immenses. Ou quand l’édition papier et le site doivent sortir de la même source : c’est alors [un logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Commencez par regarder le chemin du milieu : il garde ce qui marche. Pour l’écrire proprement : [le cahier des charges d’un site web](${L.cahier}).`,
      ] },
      { heading: 'Quand il ne faut pas construire', body: [
        `Cinq cas où un développement ne vous aidera pas.`,
      ], list: [
        `**Vous êtes une personne, avec une bonne idée.** Commencez par une lettre, ce soir. Trente lecteurs qui répondent valent mieux qu’un site vide.`,
        `**Personne n’a de temps pour écrire.** Aucun logiciel ne remplit une rubrique. Une page « Actualités » que l’on retire est une bonne décision.`,
        `**Vous n’avez pas encore dix textes.** Écrivez-les d’abord. Ils vous diront quel outil il faut.`,
        `**Vous voulez un beau numéro par an.** Un PDF bien mis en page, et quelques articles en pages normales.`,
        `**Vous espérez que l’outil amènera les lecteurs.** Il les garde, il ne les amène pas.`,
      ], after: [
        `Revenez quand l’outil vous freine chaque semaine, au même endroit. Vous saurez alors exactement quoi demander, et ce sera moins de travail.`,
      ] },
      { heading: 'Neuf étapes, chacune avec sa preuve', body: [
        `On passe à la suivante quand la preuve est là, sur un écran, devant vous.`,
      ], preOrdered: [
        `**Un vrai article fait toute la route, dans deux langues.** Preuve : il est écrit, vérifié, publié, puis corrigé, et l’on va regarder les huit endroits, un par un.`,
        `**Les rôles.** Preuve : une personne sans le droit de publier essaie, et n’y arrive pas. L’outil dit à qui demander.`,
        `**Le téléphone.** Preuve : une brève avec photo part de la rue, en données mobiles, coupure comprise.`,
        `**La une.** Preuve : un article épinglé se retire seul, à l’heure prévue.`,
        `**Les titres.** Preuve : le même titre, regardé sur trois vrais téléphones, dans chaque langue.`,
        `**Le jour de foule.** Preuve : lecteurs simulés au double du nombre craint, une correction publiée au milieu, et vue.`,
        `**Les verrous.** Preuve : un compte fermé ne se connecte plus, et une copie est restaurée sur une autre machine.`,
        `**Les anciens articles.** Preuve : cinquante vieilles adresses, tirées au hasard, s’ouvrent toutes.`,
        `**La sortie.** Preuve : l’export complet est ouvert et lu par quelqu’un d’autre que nous.`,
      ], after: [
        `Montrez le site à dix lecteurs après la première étape, pas après la neuvième.`,
      ] },
      { heading: 'Une page à envoyer, la même à toute société', body: [
        `Une feuille, une demi-heure. Remplissez-la avec la personne qui publiera, puis envoyez exactement la même à tout le monde.`,
      ], preOrdered: [
        `**Laquelle des cinq publications,** et une seule.`,
        `**Qui lit,** en une phrase.`,
        `**Le rythme,** un mois ordinaire, et au mois d’août.`,
        `**Les personnes :** qui écrit, qui relit, qui publie, qui remplace.`,
        `**Les genres de textes,** et la route de chacun.`,
        `**Les langues,** et qui écrit dans chacune.`,
        `**Les quatre endroits où vos titres se lisent,** avec trois vrais titres.`,
        `**Le pire jour :** combien de personnes, dans la même minute.`,
        `**Ce que devient une correction,** aux huit endroits.`,
        `**Les images :** combien par semaine, d’où viennent-elles.`,
        `**Les archives :** combien d’articles, combien d’années de papier.`,
        `**Ce qui paie le journal,** et ce qu’il faut relier.`,
        `**Commentaires :** ouverts, avec un nom en face, ou fermés.`,
        `**Ce qui existe déjà :** site, adresses, abonnés, nom de domaine.`,
        `**Ce que vous ne voulez pas.** Par exemple : « aucune vidéo qui démarre seule ».`,
      ], after: [
        `Joignez un vrai article, avec ses photos et ses deux langues. Il en dira plus que la feuille.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un site d’actualité en Algérie', body: [
        `Cette page ne classe personne. Et disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un site d’actualité.** Demandez-leur, et regardez. Voici des listes avec leurs sources.`,
      ], list: [
        `**Un site de presse ou un magazine en ligne :** les [agences de création de site web](${L.sites}), et la liste des [agences web en Algérie](${L.agences}).`,
        `**Une application d’information :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une rédaction avec sa propre route, reliée à l’existant :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Un outil que vous vendrez à d’autres publications :** le [développement SaaS](${L.saas}).`,
      ], after: [
        `Puis sept questions, les mêmes pour toutes, la nôtre comprise.`,
      ], ordered: [
        `**« Corrigez un chiffre dans cet article. Où est-il encore faux ? »** Regardez les huit endroits ensemble.`,
        `**« Dix mille personnes ouvrent la même page dans la minute. Que fait la base de données ? »** La réponse doit être un nombre.`,
        `**« Montrez-nous le titre sur un écran verrouillé, en arabe. »**`,
        `**« Qui peut publier, et comment l’empêchez-vous pour les autres ? »** Essayez avec un compte qui n’a pas le droit.`,
        `**« Nous changeons le titre et la rubrique. L’ancienne adresse marche-t-elle ? »**`,
        `**« Montrez-nous un site d’actualité que vous avez construit, et qui vit encore. »** Regardez la date du dernier article.`,
        `**« Nous partons. Que nous donnez-vous, et dans quel format ? »**`,
      ] },
      { heading: 'Symloop : apportez un vrai article', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Elle écrit le logiciel. Les sujets, les textes et les choix de la rédaction restent les vôtres.**`,
        `Sa façon de travailler tient en quatre points.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la publication choisie, la route de chaque genre, les langues, le pire jour, et ce que devient une correction.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui publie, pas seulement avec celle qui signe.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur les archives par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}). Trois choses suffisent : un vrai article, dans ses langues, le nombre de personnes qui publient, et votre pire jour. Et si un outil existant fait l’affaire, prenez-le.`,
      ] },
      { heading: 'Les questions que l’on pose avant le premier numéro', faq: [
        { q: 'Comment créer un journal en ligne gratuitement, dès ce soir ?', a: `Avec un service de blog, un outil de site prêt à l’emploi ou un service de lettre d’information. Choisissez un sujet précis, écrivez trois textes, envoyez-les à trente personnes et demandez-leur ce qui manque. Lisez les conditions de l’offre gratuite, prenez un nom de domaine à votre nom dès que possible, et vérifiez que vous pouvez sortir vos textes. Aucun développeur n’est nécessaire à ce stade.` },
        { q: 'Faut-il un PDF ou un site pour créer un magazine en ligne ?', a: `Un PDF mis en page convient à un numéro que l’on regarde comme un objet, ou que l’on imprime. Un site convient à des articles que l’on lit sur un téléphone, que l’on partage un par un, que l’on corrige et que l’on retrouve. Vous pouvez faire les deux : les articles en pages normales, et le numéro complet en PDF pour qui veut le garder.` },
        { q: 'Un outil existant suffit-il, ou faut-il du sur-mesure ?', a: `Un outil de contenu existant, bien réglé et bien entretenu, suffit à beaucoup de publications. Le sur-mesure se justifie quand la route de vos textes n’entre dans aucun outil, quand deux langues doivent vivre ensemble, quand les abonnements dépendent d’un système que vous avez déjà, ou quand le papier et le site partent de la même source. Entre les deux, on peut relier l’existant à ce qui manque.` },
        { q: 'Faut-il commencer par une application ou par un site ?', a: `Par le site. Il s’ouvre partout, sans installation, et un lien partagé y mène directement. Une application se justifie quand les mêmes personnes vous lisent chaque jour, quand elles lisent sans réseau, ou quand les notifications par sujet sont au cœur du service. Si vous faites les deux, qu’ils lisent la même source, pour ne jamais corriger deux fois.` },
        { q: 'Peut-on créer un site d’information en arabe et en français ?', a: `Oui, de deux façons. Soit un article avec deux versions liées : quand l’une est corrigée, l’autre est signalée. Soit deux rédactions sous un même toit, chacune avec ses sujets. Dans les deux cas, évitez la page à moitié traduite, réécrivez les titres au lieu de les traduire, et ne lancez une langue que si quelqu’un l’écrit chaque semaine.` },
        { q: 'Comment un site d’actualité tient-il un jour de grande affluence ?', a: `En préparant la page une fois au lieu de la refaire pour chaque personne. Dans notre exemple construit, 10 000 lecteurs dans la même minute donnent 600 000 questions à la base de données d’un côté, et 360 de l’autre. Ajoutez des images à la bonne taille, une version légère, un ordre écrit de ce que l’on éteint, et un essai avec des lecteurs simulés.` },
        { q: 'Comment corriger un article déjà publié ?', a: `Corrigez le texte, ajoutez une ligne datée qui dit ce qui était faux et ce qui est juste, puis suivez l’erreur partout où elle vit : page d’accueil, rubrique, autre langue, application, aperçu partagé, notification, lettre. Un message envoyé ne se rappelle pas, on le fait suivre d’une correction. Gardez l’histoire des versions, et ne supprimez pas l’adresse.` },
        { q: 'À partir de combien d’articles demander un abonnement ?', a: `Cela dépend de vos lecteurs, pas d’une règle. Dans notre exemple construit, sept personnes sur dix ne lisent qu’un article par mois : un mur dès le premier parle à des inconnus. Avec 3 articles libres, 1 200 personnes sur 10 000 rencontrent la limite. Comptez d’abord les articles lus par personne chez vous, puis choisissez, et changez si besoin.` },
        { q: 'Comment apparaître dans Google Actualités ?', a: `Personne ne peut le garantir. L’aide de Google dit que Google peut trouver un site par son exploration normale du web, et qu’un contenu éligible n’est pas assuré d’être bien classé. Ce que vous pouvez préparer : des dates et des auteurs clairs, un plan de site d’actualité avec les articles des deux derniers jours, la description de l’article pour les machines, et des textes utiles.` },
        { q: 'Peut-on publier des articles écrits par une IA ?', a: `Une IA peut transcrire, proposer un titre court, traduire un brouillon, retrouver un vieil article. Elle peut aussi inventer un fait avec beaucoup d’assurance. Une personne vérifie donc chaque fait et signe, et les lecteurs savent quelle aide a été utilisée. Google recommande aussi une vérification humaine avant de publier. Une IA qui publie seule, c’est une rédaction sans personne.` },
        { q: 'Que faut-il déclarer pour ouvrir un site d’actualité en Algérie ?', a: `Posez la question à l’autorité compétente, et à un avocat ou à une avocate, avant d’ouvrir. Les règles dépendent de ce que vous publiez et de qui vous êtes, et elles peuvent changer. Cette page n’en résume aucune, exprès. Le site du ministère de la Communication est cité plus haut. Une société de logiciel ne peut pas répondre à la place de ces personnes.` },
        { q: 'De quoi dépend le budget d’un journal en ligne ?', a: `Du nombre de genres de textes et de leur route, des langues, des archives à reprendre, du pire jour à tenir, d’une application ou non, des abonnements et de ce qu’il faut relier. Un outil existant bien réglé demande moins qu’une construction. Personne ne peut répondre sérieusement sans un périmètre écrit. Demandez-le, avec un vrai article comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Un site qui ne sait faire que « publier » est un blog avec plus de monde.' },
      { after: 12, text: 'Une correction doit être plus rapide à publier qu’un article.' },
      { after: 18, text: 'Une affiche dans la rue indique la porte. Elle n’est pas la maison.' },
    ],
    cta: { eyebrow: 'Votre rédaction, votre pire jour', title: 'Où votre dernière erreur est-elle encore écrite ?', body: 'Prenez un article corrigé le mois dernier, et cherchez l’ancien chiffre aux huit endroits. Envoyez-nous ce que vous trouvez, avec les langues et le nombre de personnes qui publient. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille/', kind: 'Radio', name: 'Application radio : direct, réécoute, podcast' },
      { href: '/journaux-algeriens-en-ligne/', kind: 'Liste vérifiée', name: 'Journaux algériens en ligne : sites, langues et PDF' },
      { href: L.wp, kind: 'Choisir', name: 'WordPress, Shopify ou sur mesure' },
      { href: L.refonte, kind: 'Refonte', name: 'Refaire son site sans perdre Google' },
      { href: L.notif, kind: 'Notifications', name: 'Quel canal pour quel message' },
      { href: L.bilingue, kind: 'Langues', name: 'Une application en arabe et en français' },
      { href: L.recherche, kind: 'Recherche', name: 'Retrouver un texte malgré les fautes' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Ce qui se fait chaque mois' },
    ] },
  },
  en: {
    kind: 'News sites, magazines, printed papers, institutions, apps · Algeria · 2027',
    title: 'Create an online newspaper in Algeria (2027): news website, online magazine, news app and newsroom',
    dek: 'Publishing is one button. A newspaper is what happens before it and what happens after it: who checks, who corrects, and what is still standing on the day everybody arrives at the same time. Here is how to build one, or how to do without building.',
    publishedAt: 'December 2026', readTime: '32 min read', author: 'Symloop', about: ['Create an online newspaper', 'Create an online magazine', 'Create a news website', 'News website', 'Online magazine', 'News app', 'Digital newspaper', 'Newsroom software', 'Paid newsletter', 'Online press in Algeria'],
    intro: [
      `**Create an online newspaper, and you do more than open a site where articles are published.** Opening the site takes an evening. The newspaper begins the next day, when a figure is wrong, when the translation is missing, and when ten thousand people want to read the same page in the same minute.`,
      `You are a journalist, alone or in a small team, and you want to launch a local or specialised news website. Or you already print a paper or a review, and you want it to have a real life online. Or you run a company, a federation, a university, and you want a magazine that people read, not an abandoned “News” page. Or your site exists, and it falls over on big days. Or you dream of a news app, or of a very specialised paid letter. This page is for you.`,
      `**Were you looking for a digital newspaper or magazine to flip through, page after page?** A layout tool that exports a PDF does that without a developer. It is the right choice for one issue to look at or to print. On a phone, though, people have to pinch and zoom to read. And an article locked inside a PDF is harder to share, to correct and to measure than a page.`,
      `**One clarification, once only.** The online press, pictures, advertising, replies from people who are quoted and readers’ data all have their rules. Ask the competent authority or a lawyer about them, before you open. The [website of the Ministry of Communication](${L.ministere}) is there. This page summarises no rule. The bridge, the newsroom, the readers, the headline widths and all the counts that follow are constructed examples. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: '18:42, a bridge reopens on Friday', body: [
        `A small newsroom, one evening. The scene is invented. At 18:42, a two-line item goes out: the market bridge reopens on Friday, after five months of repairs. Five? No, three. Somebody calls. At 18:47, the article is corrected. Everybody breathes again.`,
        `At 18:55, the “five” is still on the home page. It is in the Arabic version. It is on nine thousand lock screens. It is in the preview people send to one another. **The article was corrected. The newspaper was not.**`,
      ], after: [
        `In a printer’s workshop, the same lead letters made the whole journey. They were set, a proof was pulled, they were corrected, they were printed, and then each letter went back to its own compartment. An online newspaper is the same chain: write, check, publish, spread, correct, keep. **A site that only knows how to “publish” is a blog with more people.**`,
        `Three ideas hold this whole page together. A newspaper is a chain. The day that counts is the worst day, because the big news brings many people who do not know you yet. And an article lives longer than the day it comes out: its address must not die.`,
      ] },
      { heading: 'Tonight, without a developer', body: [
        `You want to write, on your own, starting tonight? Pay nobody. Three tools do that very well, and each one has its moment.`,
      ], list: [
        `**A blog service, or a ready-made site tool.** For one voice, one subject, a free rhythm. You write, you publish, it is read. Take a domain name of your own straight away.`,
        `**A newsletter service.** For a precise public that wants to read you on a fixed day. The letter comes to people, they do not have to remember to come back. It is also the simplest way to try out an idea for a newspaper.`,
        `**A PDF with a layout.** For a special issue, a beautiful portfolio, a document to print. Put the important articles on normal pages too, otherwise nobody will be able to share just one of them.`,
        `**A well-known publishing tool, well set up.** For two or three people and one language, it can be enough for a long time. The choice between the main roads is here: [WordPress, Shopify or custom](${L.wp}).`,
      ], after: [
        `In every case, check two things before the first article: the domain name is in your name, and you know how to get all your texts out of the tool. The traps are described in [domain name and hosting](${L.domaine}).`,
        `The rest is for the cases where this begins to crack: several people, two languages, days with crowds, subscriptions, a printed edition.`,
      ] },
      { heading: 'Five publications, five trades', body: [
        `“We need a news website.” Which one? Five publications go by that name, and they are not built the same way. For each one: who reads, at what rhythm it is fed, and the failure that kills it.`,
      ], preOrdered: [
        `**The local or specialised news site.** Its readers are the people of a town, or of a trade. It is fed every day, sometimes every hour. What kills it: it falls over on the one day everybody comes.`,
        `**The specialised magazine.** Its readers are enthusiasts and people of the trade. It is fed every week or every month, with long texts. What kills it: the old texts, the best ones, cannot be found.`,
        `**The printed paper that goes online.** Its readers are those loyal to paper, and their children. It is fed twice: the edition and the site. What kills it: everything is typed again by hand, and the two versions end up contradicting each other.`,
        `**The magazine of a company, a federation, a university.** Its readers are the members, the staff, the partners. It is fed when somebody is in charge of it, with time written into their week. What kills it: nobody really was.`,
        `**The news app, or the paid letter.** Its readers come back every day, or pay. They are fed without a missed day. What kills it: nothing more than on the site, so no reason to keep it.`,
      ], after: [
        `And what is not here. A place where the members are the ones who publish: [creating a social network](${L.reseau}). A site already in place, to be redone without losing its visits: [the website redesign](${L.refonte}). A contest or a quiz for your readers: [creating an online quiz](${L.quiz}).`,
        `**Choose one of the five to begin with.** Write it at the top of a sheet. Many of the decisions that follow come from it.`,
      ] },
      { heading: 'The newsroom first, the design second', body: [
        `The first meeting talks about colours. It is pleasant, and it is too early. The design of a newspaper depends on people and on a rhythm. Ask these questions first, with names next to them.`,
      ], list: [
        `**Who writes?** First names, not “the team”. How many texts a week, in an ordinary month?`,
        `**Who rereads?** Somebody other than the person who wrote. Always.`,
        `**Who publishes?** And who does it if that person is asleep, or on a plane?`,
        `**What happens in August?** And in the week when one person is ill? A rhythm you can hold with one person missing is a real rhythm.`,
        `**Who answers?** The readers, the people quoted, the caller who says: it was three months, not five.`,
      ], after: [
        `**A page dated three months ago says: closed.** For a company or a university, four issues a year, announced, are better than a “News” section that goes out in spring. Design the home page for the rhythm you will keep, not for the one you dream of.`,
      ] },
      { heading: 'The same route for every text?', body: [
        `A two-line item and a six-week investigation do not run the same risks. Yet, in a tool where “publish” is a right given to everybody, they follow the same route: one click.`,
        `Here is a constructed example, with eight possible stops. The short item makes five of them, the investigation all eight, the live thread four, with its corrections visible inside, and the guest column six, with the word “opinion” shown on the page and in the list. **Choose a kind, and follow the parcel.**`,
      ], visual: 'route', after: [
        `These routes are ours, for the example. Set your own. What matters is that the tool knows them: a text cannot skip a stop in silence, and at any moment you know whose hands it is in.`,
        `**And the “publish” button is not the same for everybody.** The one for the short item belongs to somebody other than the author: their look is the rereading. The one for the investigation belongs to the person who runs the newsroom. How to decide who can do what, and keep a trace of it, is explained in [roles, rights and the audit log](${L.roles}).`,
      ] },
      { heading: 'Two people in the same text', body: [
        `Two people opening the same article is daily life in a newsroom. One adds a sentence, the other corrects a name, and the last save wins. Here is what the workshop must know how to do instead.`,
      ], list: [
        `**Say who is in the text.** “Samia is changing this paragraph.” The other person reads, comments, waits, or asks for their turn. Nobody erases anybody’s work.`,
        `**Drafts that save themselves,** at every pause. A computer that goes off costs one sentence, not one morning.`,
        `**Comments in the margin,** addressed to somebody, closed once the matter is settled. And that can never come out on the site.`,
        `**Versions.** Who changed what, and at what time. You compare two versions, you go back to the old one in one move.`,
        `**A planned time.** The text is ready at noon, it comes out at 18:00. Show “Algiers time” in full.`,
        `**An embargo that holds.** A text under embargo appears nowhere before its time: not in the search, not in the feed, not in the preview of a link. Try it with a text of no importance.`,
      ], after: [
        `One detail that saves evenings: before publishing, the tool shows one last page. The headline, the short title, the picture, the caption, the language, the section. **It is the printer’s proof. You look at it before, not after.**`,
      ] },
      { heading: 'Writing from the bridge, standing, with one hand', body: [
        `News does not arrive at the office. It arrives on a pavement, in the rain, with one bar of network. If the newsroom’s tool only works on a big screen, the item will leave as a message to somebody who types it again. And the three will become a five.`,
      ], list: [
        `**A screen made for the thumb:** a headline, a text, a photo, a “send for rereading” button. The rest can wait for the office.`,
        `**Everything is kept in the phone first,** then sent when the network comes back. The screen says so: “kept here”, then “received”. The full method is in [offline synchronisation](${L.horsligne}).`,
        `**The photo leaves in two steps.** A small version at once, to publish. The original later, over Wi-Fi.`,
        `**Dictation, then a rereading.** Speaking is faster than typing with gloves on. For long interviews, see [audio transcription into text](${L.transcription}).`,
        `**Rereading on a phone too.** The person who approves is not at their desk either.`,
      ], after: [
        `Ask to see this outdoors, on mobile data, not in a meeting room. It is a five-minute test.`,
      ] },
      { heading: 'The home page: who decides, and until when', body: [
        `The home page is the one page everybody wants to set. So people argue over it, or it rusts. A few simple rules keep it alive.`,
      ], list: [
        `**One single person decides the top of the page,** for each part of the day. Their name is visible in the tool.`,
        `**Every pinned article has an END time.** No end time, no pin. Otherwise the bridge that “reopens on Friday” stays on top until the following Wednesday.`,
        `**The rest sorts itself,** from newest to oldest, with a small push possible.`,
        `**No empty section.** A section with no text for a long time leaves the page, and the newsroom is told. Four living sections are better than twelve titles above nothing.`,
        `**The time of each text is written,** and so is the update, if the text has really changed.`,
        `**The home page is prepared in advance,** looked at on a phone, then published.`,
      ], after: [
        `And the home page is not the only door. A person who comes through a shared link enters by the article. So every article must say where the reader is, who is speaking, and what to read next.`,
      ] },
      { heading: 'The truck still turns up at the bridge', body: [
        `Here is a headline, a constructed example: “The market bridge reopens on Friday after three months of repairs, but not yet to trucks.” It is exact. It has 88 characters. And the information that will make somebody turn back is at the very end.`,
        `The same headline is read in four places that do not have the same width. Our widths are examples: they change with the phone, the font and the service. Test on real devices. **Choose a place, and look at what is left on the table.**`,
      ], visual: 'largeur', after: [
        `On the lock screen, with 40 characters, people read: “The market bridge reopens on Friday…” The truck driver has everything they need to get it wrong. **On Friday morning, they are at the bridge.** Rewritten in 37 characters, the same headline says: “Bridge open Friday, but not to trucks”.`,
        `What the tool must offer fits in three lines. A separate “short title” field. The cut shown live, while you write, for each place. And if the short title is empty, the main headline takes its place, never a blank. The rest is craft: put first the word without which people go wrong.`,
      ] },
      { heading: 'The minute when everybody comes', body: [
        `On an ordinary day, your site is fine. Then comes the big news, the one the whole town is looking for. In a few minutes, you may receive more people than in a week. **And that is the day when many read you for the first time.** A site that falls over that day has missed its first meeting.`,
        `Two ways to serve the same page, a constructed example. First way: for each person, the site rebuilds the page, and puts 60 questions to the database. Headline, text, picture, related articles, comments. Second way: the page is prepared once, given as it is to everybody, and remade every 10 seconds. **Move the number of readers, and look at the two piles.**`,
      ], visual: 'minute', after: [
        `With 10,000 people in the minute, the first way asks 60 × 10,000 = 600,000 questions. The second asks 60 × 6 = 360. With 50,000 people, the first climbs to 3,000,000. The second stays at 360. **The second newspaper does the same work for 500 readers and for 50,000.**`,
        `There is a price, and you should know it. A correction may wait up to 10 seconds before it is seen. Unless “publish a correction” remakes the page at once. Ask for it, in plain words: it is one line in a specification, and it is all the difference at 18:47.`,
      ] },
      { heading: 'What is switched off first', body: [
        `A good newspaper has a plan for the day of the crowd, as a ship has an order for throwing ballast. The article stays. The rest may go, in an order decided on a calm day.`,
      ], list: [
        `**The comments first.** They never stop changing, and they give the server a lot of work. One simple message: “Comments reopen tomorrow.”`,
        `**Then the computed blocks:** “read also”, “most read”, the counters. A list chosen by hand replaces them.`,
        `**Then the videos that start on their own.** They should not have started on their own anyway.`,
        `**A light version, ready.** The headline, the text, one picture, nothing else. It also opens on an old phone with one bar of network.`,
        `**Pictures at the right size.** A phone does not need the photo at full resolution. The tool makes the small versions by itself, on arrival.`,
        `**A load test.** Simulated readers, in the number you fear, then double. You watch the page open meanwhile, and you publish a correction in the middle.`,
      ], after: [
        `This order is written on one page, and one single move applies it. At 18:55, nobody wants to look for a setting. Where the servers live matters too, above all if your readers are in Algeria and in Europe: [where to host an application](${L.heberger}).`,
      ] },
      { heading: 'Corrected at 18:47, still wrong at 18:55', body: [
        `Back to the bridge. Three months, not five. Where does that figure live, at the moment you correct it? In our constructed example, in eight places: the article, the home page, the section page, the version in the other language, the copy the app keeps for reading offline, the preview shown when the link is shared, the notification already sent, the newsletter already sent.`,
        `The article, you correct by hand. For the other seven, everything depends on what the tool can do by itself. **Tick the functions, and count the wrong sorts.**`,
      ], visual: 'erreur', after: [
        `Without any function, 1 place out of 8 is right. With the lists drawn from the same record as the article, 3. With all five functions, the 8 are put right or followed by a correction. Two limits, said frankly. **Shares already made may keep the old preview.** The rebuilt image, with a new address, serves the next shares.`,
        `**And nothing calls back a sent message.** It is not erased, it is followed: “Correction: the bridge was closed for three months, not five.” That message goes to the people who received the first one, not to everybody. The choice of channels is treated separately: [notifications, SMS, WhatsApp](${L.notif}).`,
      ] },
      { heading: 'Correcting out loud', body: [
        `A newsroom that corrects in silence believes it is being discreet. The reader who had seen the mistake wonders what else was changed. A visible correction costs one line.`,
      ], list: [
        `**A dated line on the page.** “Corrected on 12 March at 18:47: the closure lasted three months, not five.” You say what was wrong, and what is right.`,
        `**A spelling mistake is corrected without noise.** A figure, a name, a date, a meaning: never.`,
        `**A history of versions,** kept at least inside the tool. The day somebody disputes, you can show it.`,
        `**An address is never deleted.** If a text really must be withdrawn, the page stays and says so: “This article was withdrawn on…”, with the reason if you can give it.`,
        `**A “Corrections” page** that gathers them. It is a little frightening beforehand, and it gives confidence afterwards.`,
        `**A “Report a mistake” button** under every text. It arrives in the newsroom with the article already attached.`,
      ], after: [
        `Look at the opposite road too. A correction that goes through three approvals never arrives in time. **A correction must be faster to publish than an article.** One person makes it, another sees it, and it is online.`,
      ] },
      { heading: 'Every picture keeps its papers', body: [
        `A photo without an origin is a debt. You do not see it, until the day somebody calls. So the tool must refuse a picture without its papers, as a cloakroom refuses a coat without a ticket.`,
      ], list: [
        `**The source, the author, the permission,** and its limit: once only, one year, no cropping. Three mandatory fields.`,
        `**A caption** that says what is seen, where, and when the photo was taken. An archive photo carries the word “archive”.`,
        `**A description for people who do not see the picture.** For a picture that informs, the W3C asks for [at least a short description of the essential](${L.alt}), and an empty one if the picture is only decoration.`,
        `**Five years later, the note is still there.** Somebody finds the photo of the bridge for another subject. The permission shows before it is used again, not after.`,
        `**A video has a text.** Subtitles, and a three-line summary. On a bus, people read a video without the sound.`,
        `**A picture produced by an AI is never presented as a photograph.** If you use one, the caption says so.`,
      ], after: [
        `An online newsroom quickly gathers thousands of pictures. File them once, with a search by place, by person and by date. In two years, it will be your treasure, or your attic.`,
      ] },
      { heading: 'Two languages: one newspaper, or two?', body: [
        `In Arabic, French, Tamazight, English. The question is not “should we translate?”, but “who writes in this language, and every day?”. Two answers stand up.`,
      ], list: [
        `**One article, two linked versions.** The tool knows that these two texts speak of the same bridge. When one is corrected, the other is flagged. It is the right choice when the same team carries both languages.`,
        `**Two newsrooms, one roof.** Each chooses its subjects, and only a few texts go from one to the other. It is the right choice when the readers do not want the same thing.`,
        `**Never a half-translated page.** A French menu around an Arabic text, a date in the wrong language: readers feel they are not at home. A missing version is said, simply, with a link to the one that exists.`,
        `**Names and numbers have a written rule.** How is this first name written in Latin letters? One shared list, and the tool suggests the right form.`,
        `**A headline is rewritten, not translated.** In our example, the same headline has 90 characters in French, 88 in English and 84 in Arabic, and it is not cut at the same word.`,
      ], after: [
        `The reading direction, digits, fonts and the whole right-to-left screen have their own page: [an application in Arabic and French](${L.bilingue}). And if a language has nobody to write it this year, wait. One living language is better than two with one asleep.`,
      ] },
      { heading: 'An address that does not die', body: [
        `An article lives much longer than its day. Somebody quotes it in a dissertation, saves it, sends it to their sister three years later. If the link no longer works, it has not “aged”. Somebody broke it.`,
        `In 1998, Tim Berners-Lee already wrote it for the W3C: [a good address is one that does not change, and it is people who change them](${L.uris}). The advice given there: after the creation date, leave as little information as possible in the address.`,
      ], list: [
        `**The address does not follow the headline.** You correct “five” into “three”, and the link shared at 18:43 still works. A number and a few words are enough.`,
        `**The address does not depend on the section.** A section may change its name. The articles stay.`,
        `**If an address must move, the old one leads to the new one,** for ever. The method is in [the website redesign](${L.refonte}).`,
        `**An old article says its age.** “Published four years ago.” At the top, in plain words. Otherwise, a bridge closed long ago frightens the whole town again.`,
      ], after: [
        `Decide also what becomes of the newspaper itself. If you stop one day, where do the texts go? A simple copy, in fixed pages, is easy to keep. Plan it while all is well.`,
      ] },
      { heading: 'Thirty years of paper in the cellar', body: [
        `You have been printing for a long time? In the cellar, you have what nobody can copy. The memory of a town, of a sport, of a trade. But putting it online takes method, not enthusiasm.`,
      ], list: [
        `**Begin with one year.** Just one, from the box to the page. You will then know what the others really take, in hours and in care.`,
        `**Keep the image of the page,** in good quality. That is the evidence.`,
        `**Add the text read by the machine,** for the search. That reading makes mistakes, above all on old paper, tight columns and Arabic. Show it: “Text read automatically, mistakes possible”, with the image beside it.`,
        `**Let readers report a mistake.** Some love doing it, and they recognise the faces.`,
        `**File by date, by issue, by page, by place.** A small team can do it little by little.`,
        `**Ask about rights.** Old texts and old photos have authors. The question comes before going online.`,
      ], after: [
        `So that people find “the old bridge” even when it is written another way, in French or in Arabic: [search in an application](${L.recherche}). And if your archives look more like a collection with loans and an inventory, see [library software](${L.biblio}).`,
      ] },
      { heading: 'Being found, without promising anything', body: [
        `Nobody can guarantee you a good place in Google’s results. Here is only what its documentation says today, and what you can prepare.`,
      ], list: [
        `**Describe the article to machines.** Headline, picture, dates, author. Google explains that [this markup helps it understand the page better, and that it is not required to be eligible for features such as Top stories](${L.article}).`,
        `**A sitemap kept for news.** Google asks you to put in it only [the articles created in the last two days](${L.newsmap}), and to update it each time one comes out. Your tool must do it by itself.`,
        `**Google News.** Its help page says that [Google may find your site through its normal crawl of the web, and that eligible content is not a guarantee of ranking well](${L.pubcenter}). So be careful with anybody who promises you a presence there.`,
        `**A page for each author.** A name, what the person knows, their texts, a way to write to them. It serves the readers first.`,
        `**A feed.** One simple file, kept up to date by itself, that readers and other tools know how to follow.`,
        `**The preview image,** readable when small, in each language, with the short title.`,
      ], after: [
        `And the simplest of all: each article has a headline that says what it contains. “Market bridge reopens Friday, trucks still have to wait” can be found. “Something new on the quays” cannot.`,
      ] },
      { heading: 'Coming back, without one network deciding', body: [
        `A newspaper whose readers all arrive through one social network has no readers. It has a lease, and the owner can change the lock. Give people other roads, roads of their own.`,
      ], list: [
        `**The letter.** A fixed day, a fixed length, a voice. It is the most solid road, and the first one to build.`,
        `**Notifications by subject, chosen by the person.** “My town”, “sport”, “only what is urgent”. And a limit per day, which you keep.`,
        `**The article kept for later,** found again on the other device.`,
        `**The app,** when there is a reason. That is the next section.`,
        `**The feed,** for people who know what it is. They are loyal.`,
        `**Social networks too,** of course. Like a poster in the street: it shows the door, it is not the house.`,
      ], after: [
        `A notification is a tap on the shoulder. One for a closed bridge, yes. One for “our five photos of the week”, no. Each useless tap teaches the person not to turn round any more.`,
      ] },
      { heading: 'A news app, or the site on a phone?', body: [
        `A news app is a fine project, and sometimes an expense for nothing. A good site opens on everybody’s phone, with nothing to install. Begin with it. The app is justified if you can tick at least two lines.`,
      ], list: [
        `**People read you every day.** Not once, on the day of the bridge.`,
        `**People read you without a network.** On the train, in the mountains, on assignment. The app keeps the morning edition, and replaces it on opening if a newer version exists.`,
        `**Notifications are at the heart of the service,** set by subject.`,
        `**Audio, or a complete edition** to listen to, to leaf through, to keep.`,
        `**Subscriptions** already numerous, whose sign-in must stay open.`,
      ], after: [
        `If you build both, one rule: the site and the app read the same source. Two tools to fill in means the “five” corrected on one side and forgotten on the other. What Symloop builds for phones is here: [iOS and Android apps](${L.mobile}).`,
      ] },
      { heading: 'What a newspaper lives on, without a single figure', body: [
        `We give no amount here. But each source of income asks something of the tool, and it is better to know that beforehand.`,
      ], list: [
        `**Advertising.** Its place is reserved in the page, so that the text does not jump under the finger. Google’s guide on web.dev puts it this way: [these shifts are avoided by reserving the space from the start](${L.cls}). And a slow ad must never delay the article. To count: what was really seen, not what was sent.`,
        `**Content paid for by an advertiser.** The word is written on the page, in the list, and in the shared preview. To count: who paid for it, and until when it stays.`,
        `**Subscription.** Some free texts, others reserved, a sign-in that does not get lost. To count: who is still there after three months, not only who arrives.`,
        `**Access for members.** For a federation, a university, a professional body. To be linked to the list that already exists, instead of creating a second one.`,
        `**The patron or the partner.** A name, a duration, a clear place. To count: what was promised, and what was done.`,
        `**Services.** A course, a directory, an event, archives. The newspaper makes them known, it does not disguise itself to sell them.`,
      ], after: [
        `For each one, ask the same question before signing: **how is it counted, by whom, and can I check it?**`,
      ] },
      { heading: 'How many articles before you ask for something?', body: [
        `Asking the person to register, or to subscribe. From which article on? A constructed example: 10,000 people in a month, sorted like letters in a printer’s case, by the number of articles read. 7,000 read only one. 1,200 read two. 80 read fifteen. **Slide the brass rule.**`,
      ], visual: 'quota', after: [
        `With 1 free article, 3,000 people meet the limit, so 30%. With 3, there are 1,200. With 5, there are 550. Look at the other side: 7,000 people, seven out of ten, came once. **A wall at the very first article speaks to people who do not know you.**`,
        `The third number says what the wall puts at stake. With 3 free articles, 4,030 articles were read beyond the limit. Some of those readings will become a registration. Others will disappear. Nobody can tell you how many in advance.`,
        `**Look at your own counts before choosing.** And one technical condition: each person’s count must survive a closed browser. Whoever clears everything starts again from zero. Accept it. Running after them costs more than the three articles they read.`,
      ] },
      { heading: 'Comments, or the honesty of closing them', body: [
        `A comments area is a café. It needs somebody behind the counter, in the evening too. So, before opening it, answer one question: who moderates at midnight?`,
      ], list: [
        `**Reread before publishing,** or remove afterwards. Choose, and say so on the page.`,
        `**A “Report” button,** and somebody who really looks at what it brings.`,
        `**Automatic closing,** after a few days, or at night, or as soon as the queue overflows.`,
        `**No comments on certain subjects:** an accident, a child, a named person. It is set article by article.`,
        `**An address for writing to the newsroom.** The best messages come that way, and one a week deserves to be published, with the person’s consent.`,
      ], after: [
        `**Closing the comments is an honest choice.** A closed café is better than a café where nobody watches the door. If the conversation is the heart of your project, it is no longer a newspaper you are building: see [creating a social network](${L.reseau}).`,
      ] },
      { heading: 'Somebody publishes in your place', body: [
        `The password of a newsroom account is stolen. It is 3 in the morning. An invented story comes out, with your name, your logo, your address. It is not “on the internet”. It is in your house. That is the particular risk of a news website.`,
      ], list: [
        `**A second lock for every person who can publish.** A code on the phone, or a key. No exception, management included.`,
        `**One account per person.** Never “newsroom”, whose password everybody has known for years.`,
        `**The account is closed on the day a person leaves.** That very day, with a line in the leaving checklist.`,
        `**An alert for what is strange.** A publication at 3 in the morning, from a device never seen before: somebody is told.`,
        `**A copy elsewhere, already restored once.** A copy nobody has ever tried to start again is only a hope. The method is in [backups and tested restoration](${L.sauvegarde}).`,
        `**An emergency page.** Simple, hosted separately, with one single sentence: “Our site is down, here is where to read us.”`,
      ], after: [
        `Updates matter as much as locks: [website maintenance](${L.maintenance}). And for the day it happens all the same: [a hacked website, what to do?](${L.pirate})`,
      ] },
      { heading: 'What is never typed in the tool', body: [
        `One paragraph, to be read slowly. **The name of a confidential source has no place in the site’s tool.** Not in a draft, not in a margin comment, not in the name of a file, not in a photo that keeps the place and the time. A site’s tool is made for sharing between colleagues: several people open it, copies of it are made, a company maintains it. Write “a person who was there” in the text, and keep the rest elsewhere, in a way decided with somebody whose trade it is. We build software. We will not claim that a news website protects a source.`,
      ] },
      { heading: 'AI in the workshop, a person at the final proof', body: [
        `In a workshop, the signature on the final proof is what starts the press. AI can prepare many things. It does not sign.`,
      ], list: [
        `**It transcribes an interview.** The person who led it listens to each quotation again before publishing it.`,
        `**It suggests three short titles,** at the right width. Somebody chooses, or writes the fourth.`,
        `**It translates a draft.** A person who lives in the language rereads it, headline included.`,
        `**It finds an old article.** “What have we written about this bridge?” It answers with the links, not with a memory.`,
        `**It suggests the description of a picture,** to be reread. It can get the place wrong with great assurance.`,
        `**It does not write the facts, and it does not publish alone.** Ever.`,
      ], after: [
        `Google, for its part, [recommends checking by hand the accuracy of what an AI produces before publishing, and suggests giving readers some context on how the content was created](${L.genai}). So say it on the page: “Interview transcribed with an AI, reread by the newsroom.” To write the limits of such an assistant: [the job description of an AI agent](${L.agent}). What Symloop builds in AI is on [the AI page](${L.ai}), and can run on your own servers.`,
      ] },
      { heading: 'Measuring without making noise', body: [
        `A counter of page views on the wall changes a newsroom. After a month, the headlines are shouting. So choose what you put up.`,
      ], list: [
        `**Articles read to the end.** A text opened and closed again was not read.`,
        `**People who come back,** week after week. That is the pulse of a newspaper.`,
        `**Corrections per month,** and the time between the mistake and the correction. The aim is not zero: zero may mean that nobody is looking.`,
        `**What people look for on your site without finding it.** It is a list of subjects, given to you.`,
        `**What pushes to noise:** the number of texts a day, the click alone, the ranking of journalists by audience. Keep them far from the wall.`,
      ], after: [
        `One question a month is enough: which text was useful to somebody, and how do we know?`,
      ] },
      { heading: 'The technical words, and one piece of advice for each', body: [
        `For the IT person who has just been told “we are launching a newspaper”.`,
      ], list: [
        `**Content tool and display kept separate.** The newsroom writes on one side, the site and the app read on the other. Advice: useful as soon as there are two outlets, or two languages. For one small site, it is one engine too many.`,
        `**Cache, and purge on publication.** The cache keeps the page ready. The purge throws it away as soon as a correction comes out. Advice: ask for the exact list of pages thrown away when an article is corrected. Home, section, other language, feed.`,
        `**Pages made in advance, then refreshed.** Advice: very good for articles. Test with fifty thousand old articles, not with ten.`,
        `**Image service.** It makes the right size for each screen. Advice: keep the originals, in a safe place, with their papers.`,
        `**Sending queue.** Nine thousand notifications leave in batches, and a restart does not send twice. Advice: keep the list of who received what. It is the one the correction will need.`,
        `**Search index.** A second way of filing, made for finding. Advice: a withdrawn article must leave it the same day.`,
        `**Structured data.** The article’s record card, for machines. Advice: the date and the author on it are the same as on the page.`,
        `**Canonical address and language links.** The official address, and “this text also exists in Arabic”. Advice: only if the version really exists.`,
        `**Permanent redirects.** The old address leads to the new one. Advice: a list kept with the code, not in somebody’s head.`,
        `**Complete export, in a documented format.** Texts, pictures, authors, dates, addresses. Advice: do it once, before signing the acceptance.`,
      ] },
      { heading: 'Use, connect or build', body: [
        `Let us be frank: **an existing content tool, well kept, is enough for many publications.** Look first at what it already does: drafts, simple roles, pictures, feeds. Do not build for the pleasure of building.`,
      ], list: [
        `**Use.** One language, a small team, articles, a letter. To check: Arabic from right to left, the planned time, versions, the export, and what happens with a lot of people.`,
        `**Connect.** The existing tool stays. You build beside it what is missing: the circuit of corrections, the list of subscribers you already have, sending by subject, the light version.`,
        `**Build.** When the route of your texts exists in no tool. When two languages must really live together. When the subscription depends on a system you already have. When the archives are immense. Or when the printed edition and the site must come from the same source: then it is [custom software](${L.sm}).`,
      ], after: [
        `Begin by looking at the middle road: it keeps what works. To write it down properly: [the specification of a website](${L.cahier}).`,
      ] },
      { heading: 'When not to build', body: [
        `Five cases where development will not help you.`,
      ], list: [
        `**You are one person, with a good idea.** Begin with a letter, tonight. Thirty readers who answer are worth more than an empty site.`,
        `**Nobody has time to write.** No software fills a section. A “News” page taken down is a good decision.`,
        `**You do not have ten texts yet.** Write them first. They will tell you which tool is needed.`,
        `**You want one beautiful issue a year.** A PDF with a good layout, and a few articles on normal pages.`,
        `**You hope the tool will bring the readers.** It keeps them, it does not bring them.`,
      ], after: [
        `Come back when the tool slows you down every week, in the same place. You will then know exactly what to ask for, and it will be less work.`,
      ] },
      { heading: 'Nine steps, each with its proof', body: [
        `You go on to the next one when the proof is there, on a screen, in front of you.`,
      ], preOrdered: [
        `**One real article travels the whole route, in two languages.** Proof: it is written, checked, published, then corrected, and the eight places are looked at, one by one.`,
        `**The roles.** Proof: a person without the right to publish tries, and cannot. The tool says whom to ask.`,
        `**The phone.** Proof: an item with a photo leaves from the street, on mobile data, dropped connection included.`,
        `**The home page.** Proof: a pinned article steps down by itself, at the planned time.`,
        `**The headlines.** Proof: the same headline, looked at on three real phones, in each language.`,
        `**The day of the crowd.** Proof: simulated readers at double the number feared, a correction published in the middle, and seen.`,
        `**The locks.** Proof: a closed account no longer signs in, and a copy is restored on another machine.`,
        `**The old articles.** Proof: fifty old addresses, drawn at random, all open.`,
        `**The way out.** Proof: the complete export is opened and read by somebody other than us.`,
      ], after: [
        `Show the site to ten readers after the first step, not after the ninth.`,
      ] },
      { heading: 'One page to send, the same to every company', body: [
        `One sheet, half an hour. Fill it in with the person who will publish, then send exactly the same one to everybody.`,
      ], preOrdered: [
        `**Which of the five publications,** and only one.`,
        `**Who reads,** in one sentence.`,
        `**The rhythm,** in an ordinary month, and in August.`,
        `**The people:** who writes, who rereads, who publishes, who replaces them.`,
        `**The kinds of text,** and the route of each.`,
        `**The languages,** and who writes in each.`,
        `**The four places where your headlines are read,** with three real headlines.`,
        `**The worst day:** how many people, in the same minute.`,
        `**What becomes of a correction,** in the eight places.`,
        `**Pictures:** how many a week, and where they come from.`,
        `**The archives:** how many articles, how many years of paper.`,
        `**What pays for the newspaper,** and what has to be connected.`,
        `**Comments:** open, with a name next to them, or closed.`,
        `**What already exists:** site, addresses, subscribers, domain name.`,
        `**What you do not want.** For example: “no video that starts on its own”.`,
      ], after: [
        `Add one real article, with its photos and its two languages. It will say more than the sheet.`,
      ] },
      { heading: 'The best companies to create a news website in Algeria', body: [
        `This page ranks nobody. And let us say it clearly: **we have not checked which of these companies have already built a news website.** Ask them, and look. Here are lists with their sources.`,
      ], list: [
        `**A news website or an online magazine:** the [website creation agencies](${L.sites}), and the list of [web agencies in Algeria](${L.agences}).`,
        `**A news app:** the [app development companies](${L.apps}).`,
        `**A newsroom with its own route, connected to what exists:** [custom software development](${L.sm}).`,
        `**A tool you will sell to other publications:** [SaaS development](${L.saas}).`,
      ], after: [
        `Then seven questions, the same for all of them, ours included.`,
      ], ordered: [
        `**“Correct a figure in this article. Where is it still wrong?”** Look at the eight places together.`,
        `**“Ten thousand people open the same page in the minute. What does the database do?”** The answer must be a number.`,
        `**“Show us the headline on a lock screen, in Arabic.”**`,
        `**“Who can publish, and how do you stop the others?”** Try with an account that does not have the right.`,
        `**“We change the headline and the section. Does the old address work?”**`,
        `**“Show us a news website you built, and that is still alive.”** Look at the date of the last article.`,
        `**“We are leaving. What do you give us, and in what format?”**`,
      ] },
      { heading: 'Symloop: bring one real article', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe. **It writes the software. The subjects, the texts and the choices of the newsroom remain yours.**`,
        `Its way of working fits in four points.`,
      ], list: [
        `**A written scope before starting:** the publication chosen, the route of each kind of text, the languages, the worst day, and what becomes of a correction.`,
        `**A demo every two weeks.** Come with the person who publishes, not only with the one who signs.`,
        `**The code and the accounts in the client’s name.** For another rule, on the archives for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}), then [write to us](${L.contact}). Three things are enough: one real article, in its languages, the number of people who publish, and your worst day. And if an existing tool does the job, take it.`,
      ] },
      { heading: 'The questions people ask before the first issue', faq: [
        { q: 'How do I create an online newspaper for free, tonight?', a: `With a blog service, a ready-made site tool or a newsletter service. Choose a precise subject, write three texts, send them to thirty people and ask them what is missing. Read the conditions of the free offer, take a domain name in your own name as soon as possible, and check that you can get your texts out. No developer is needed at this stage.` },
        { q: 'A PDF or a website for an online magazine?', a: `A PDF with a layout suits an issue that people look at as an object, or print. A website suits articles that are read on a phone, shared one by one, corrected and found again. You can do both: the articles on normal pages, and the complete issue as a PDF for whoever wants to keep it.` },
        { q: 'Is an existing tool enough, or do I need custom development?', a: `An existing content tool, well set up and well maintained, is enough for many publications. Custom work is justified when the route of your texts fits in no tool, when two languages must live together, when subscriptions depend on a system you already have, or when paper and site start from the same source. Between the two, you can connect what exists to what is missing.` },
        { q: 'Should I begin with an app or with a website?', a: `With the website. It opens everywhere, with nothing to install, and a shared link leads straight to it. An app is justified when the same people read you every day, when they read without a network, or when notifications by subject are at the heart of the service. If you do both, let them read the same source, so that you never correct twice.` },
        { q: 'Can a news website be in Arabic and in French?', a: `Yes, in two ways. Either one article with two linked versions: when one is corrected, the other is flagged. Or two newsrooms under one roof, each with its own subjects. In both cases, avoid the half-translated page, rewrite headlines instead of translating them, and only launch a language if somebody writes in it every week.` },
        { q: 'How does a news website hold on a day of heavy traffic?', a: `By preparing the page once instead of rebuilding it for each person. In our constructed example, 10,000 readers in the same minute give 600,000 questions to the database on one side, and 360 on the other. Add pictures at the right size, a light version, a written order of what is switched off, and a test with simulated readers.` },
        { q: 'How do I correct an article that is already published?', a: `Correct the text, add a dated line that says what was wrong and what is right, then follow the mistake everywhere it lives: home page, section, other language, app, shared preview, notification, newsletter. A sent message cannot be called back, it is followed by a correction. Keep the history of versions, and do not delete the address.` },
        { q: 'After how many articles should I ask for a subscription?', a: `It depends on your readers, not on a rule. In our constructed example, seven people out of ten read only one article a month: a wall at the first one speaks to strangers. With 3 free articles, 1,200 people out of 10,000 meet the limit. First count the articles read per person on your own site, then choose, and change if needed.` },
        { q: 'How do I appear in Google News?', a: `Nobody can guarantee it. Google’s help says that Google may find a site through its normal crawl of the web, and that eligible content is not assured of ranking well. What you can prepare: clear dates and authors, a news sitemap with the articles of the last two days, the description of the article for machines, and useful texts.` },
        { q: 'Can I publish articles written by an AI?', a: `An AI can transcribe, suggest a short title, translate a draft, find an old article. It can also invent a fact with great assurance. So a person checks each fact and signs, and readers know which help was used. Google also recommends a human check before publishing. An AI that publishes alone is a newsroom with nobody in it.` },
        { q: 'What must be declared to open a news website in Algeria?', a: `Put the question to the competent authority, and to a lawyer, before you open. The rules depend on what you publish and on who you are, and they can change. This page summarises none of them, on purpose. The website of the Ministry of Communication is given above. A software company cannot answer in the place of those people.` },
        { q: 'What drives the budget of an online newspaper?', a: `The number of kinds of text and their route, the languages, the archives to bring over, the worst day to withstand, an app or not, subscriptions and what has to be connected. An existing tool well set up asks for less than a construction. Nobody can answer seriously without a written scope. Ask for it, with one real article as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'A site that only knows how to “publish” is a blog with more people.' },
      { after: 12, text: 'A correction must be faster to publish than an article.' },
      { after: 18, text: 'A poster in the street shows the door. It is not the house.' },
    ],
    cta: { eyebrow: 'Your newsroom, your worst day', title: 'Where is your last mistake still written?', body: 'Take an article corrected last month, and look for the old figure in the eight places. Send us what you find, with the languages and the number of people who publish. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille/', kind: 'Radio', name: 'Radio app: live, catch-up, podcast' },
      { href: '/journaux-algeriens-en-ligne/', kind: 'Verified list', name: 'Algerian newspapers online: websites, languages and PDF' },
      { href: L.wp, kind: 'Choosing', name: 'WordPress, Shopify or custom' },
      { href: L.refonte, kind: 'Redesign', name: 'Redo your site without losing Google' },
      { href: L.notif, kind: 'Notifications', name: 'Which channel for which message' },
      { href: L.bilingue, kind: 'Languages', name: 'An application in Arabic and French' },
      { href: L.recherche, kind: 'Search', name: 'Finding a text in spite of typos' },
      { href: L.maintenance, kind: 'Maintenance', name: 'What is done every month' },
    ] },
  },
  ar: {
    kind: 'مواقع إخبارية، مجلات، جرائد ورقية، مؤسسات، تطبيقات · الجزائر · 2027',
    title: 'إنشاء جريدة إلكترونية في الجزائر (2027): موقع إخباري، ومجلة إلكترونية، وتطبيق أخبار، وهيئة تحرير',
    dek: 'النشر زرّ واحد. أما الجريدة فهي ما يحدث قبله وما يحدث بعده: من يتحقق، ومن يصحّح، وما الذي يبقى واقفاً يوم يصل الجميع في اللحظة نفسها. إليك كيف تبنيها، أو كيف تستغني عن البناء.',
    publishedAt: 'ديسمبر 2026', readTime: '32 دقيقة قراءة', author: 'Symloop', about: ['إنشاء جريدة إلكترونية', 'إنشاء مجلة إلكترونية', 'إنشاء موقع إخباري', 'تصميم موقع إخباري', 'تطبيق أخبار', 'موقع إخباري', 'مجلة إلكترونية', 'هيئة تحرير رقمية', 'نشرة بريدية مدفوعة', 'الصحافة الإلكترونية في الجزائر'],
    intro: [
      `**إنشاء جريدة إلكترونية ليس فتح موقع تُنشر فيه مقالات.** فتح الموقع يأخذ مساءً واحداً. أما الجريدة فتبدأ في اليوم التالي، حين يكون رقم خاطئاً، وحين تنقص الترجمة، وحين يريد عشرة آلاف شخص قراءة الصفحة نفسها في الدقيقة نفسها.`,
      `قد تكون صحفياً تعمل وحدك أو مع فريق صغير، وتريد إنشاء موقع إخباري محلي أو متخصص. أو تطبع جريدة أو مجلة منذ زمن، وتريد لها حياة حقيقية على الإنترنت. أو تدير شركة أو اتحادية أو جامعة، وتريد مجلة يقرؤها الناس، لا صفحة «أخبار» مهجورة. أو موقعك موجود، ويسقط في الأيام الكبيرة. أو تحلم بتطبيق أخبار، أو بنشرة متخصصة مدفوعة. هذه الصفحة لك.`,
      `**هل كنت تبحث عن مجلة إلكترونية تُقلَّب صفحاتها واحدة بعد أخرى؟** أداة إخراج تصدّر ملف PDF تفعل ذلك من غير مطوّر. وهي الاختيار الصحيح لعدد واحد نتأمله أو نطبعه. لكن القارئ على الهاتف يضطر إلى التكبير بإصبعيه ليقرأ. والمقال المحبوس داخل ملف PDF أصعب في المشاركة والتصحيح والقياس من صفحة عادية.`,
      `**توضيح واحد، مرة واحدة.** للصحافة الإلكترونية والصور والإشهار وردود الأشخاص المذكورين وبيانات القرّاء قواعدها. اسأل عنها الجهة المختصة أو محامياً قبل أن تفتح. وهذا [موقع وزارة الاتصال](${L.ministere}). هذه الصفحة لا تلخّص أي قاعدة. أما الجسر وهيئة التحرير والقرّاء ومقاسات العناوين وكل الأعداد فيما يلي فأمثلة مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الساعة 18:42، جسر يُفتح يوم الجمعة', body: [
        `هيئة تحرير صغيرة، ذات مساء. المشهد متخيَّل. في الساعة 18:42 يخرج خبر من سطرين: يعود جسر السوق إلى الخدمة يوم الجمعة، بعد خمسة أشهر من الأشغال. خمسة؟ لا، ثلاثة. يتصل أحدهم. في الساعة 18:47 يُصحَّح المقال. ويتنفس الجميع.`,
        `في الساعة 18:55 ما زالت كلمة «خمسة» في الصفحة الرئيسية. وفي النسخة الفرنسية. وعلى تسعة آلاف شاشة قفل. وفي المعاينة التي يتبادلها الناس. **صُحّح المقال. أما الجريدة فلا.**`,
      ], after: [
        `في ورشة الطبّاع كانت حروف الرصاص نفسها تقطع الطريق كله. تُصفّ، ثم تُسحب تجربة، ثم تُصحَّح، ثم تُطبع، ثم يعود كل حرف إلى خانته. والجريدة الإلكترونية هي السلسلة نفسها: نكتب، ونتحقق، وننشر، ونوزّع، ونصحّح، ونحفظ. **والموقع الذي لا يعرف إلا «النشر» مدوّنة فيها ناس أكثر.**`,
        `ثلاث أفكار تحمل هذه الصفحة كلها. الجريدة سلسلة. واليوم الذي يُحسب هو أسوأ يوم، لأن الخبر الكبير يأتي بكثير من الناس الذين لا يعرفونك بعد. والمقال يعيش أطول من اليوم الذي يصدر فيه: فلا يجوز أن يموت عنوانه.`,
      ] },
      { heading: 'هذا المساء، ومن غير مطوّر', body: [
        `تريد أن تكتب وحدك، ابتداءً من هذا المساء؟ لا تدفع لأحد. ثلاث أدوات تفعل ذلك جيداً جداً، ولكل واحدة وقتها.`,
      ], list: [
        `**خدمة مدوّنات، أو أداة مواقع جاهزة.** لصوت واحد وموضوع واحد وإيقاع حر. تكتب، وتنشر، ويُقرأ ما كتبت. وخذ فوراً اسم نطاق ملكاً لك.`,
        `**خدمة نشرة بريدية.** لجمهور محدد يريد أن يقرأك في يوم ثابت. النشرة تصل إلى الناس، فلا يحتاجون إلى تذكّر العودة. وهي أيضاً أبسط طريقة لتجربة فكرة جريدة.`,
        `**ملف PDF مُخرَج بعناية.** لعدد خاص، أو لمجموعة صور جميلة، أو لوثيقة تُطبع. وضع المقالات المهمة في صفحات عادية أيضاً، وإلا فلن يستطيع أحد أن يشارك مقالاً واحداً منها.`,
        `**أداة نشر معروفة، مضبوطة جيداً.** لشخصين أو ثلاثة ولغة واحدة، قد تكفي مدة طويلة. والاختيار بين الطرق الكبرى هنا: [WordPress أو Shopify أو برنامج على المقاس](${L.wp}).`,
      ], after: [
        `وفي كل الحالات تحقق من أمرين قبل أول مقال: اسم النطاق مسجّل باسمك، وتعرف كيف تُخرج كل نصوصك من الأداة. والمطبّات موصوفة في [اسم النطاق والاستضافة](${L.domaine}).`,
        `أما البقية فللحالات التي يبدأ فيها ذلك بالتصدّع: عدة أشخاص، ولغتان، وأيام ازدحام، واشتراكات، وطبعة ورقية.`,
      ] },
      { heading: 'خمسة منشورات، وخمس مهن', body: [
        `«نحتاج إلى موقع إخباري». أيّ موقع؟ خمسة منشورات تحمل هذا الاسم، ولا تُبنى بالطريقة نفسها. ولكل واحد: من يقرأ، وبأي إيقاع نغذّيه، والعطل الذي يقتله.`,
      ], preOrdered: [
        `**الموقع الإخباري المحلي أو المتخصص.** يقرؤه أهل مدينة أو أهل مهنة. ونغذّيه كل يوم، وأحياناً كل ساعة. وما يقتله: يسقط في اليوم الوحيد الذي يأتي فيه الجميع.`,
        `**المجلة المتخصصة.** يقرؤها هواة وأهل مهنة. ونغذّيها كل أسبوع أو كل شهر، بنصوص طويلة. وما يقتلها: النصوص القديمة، وهي أجملها، لا يجدها أحد.`,
        `**الجريدة الورقية التي تنتقل إلى الإنترنت.** يقرؤها أوفياء الورق، وأبناؤهم. ونغذّيها مرتين: الطبعة والموقع. وما يقتلها: كل شيء يُكتب من جديد باليد، فتتناقض النسختان في النهاية.`,
        `**مجلة شركة أو اتحادية أو جامعة.** يقرؤها الأعضاء والموظفون والشركاء. ونغذّيها حين يكون أحدهم مكلفاً بها، ولها وقت مكتوب في أسبوعه. وما يقتلها: لم يكن أحد مكلفاً بها حقاً.`,
        `**تطبيق الأخبار، أو النشرة المدفوعة.** يقرؤهما من يعود كل يوم، أو من يدفع. ونغذّيهما من غير يوم ناقص. وما يقتلهما: لا شيء فيهما أكثر مما في الموقع، فلا سبب للاحتفاظ بهما.`,
      ], after: [
        `وهذا ما لن تجده هنا. مكان ينشر فيه الأعضاء أنفسهم: [إنشاء شبكة اجتماعية](${L.reseau}). موقع موجود يُعاد بناؤه من غير خسارة زياراته: [إعادة تصميم الموقع](${L.refonte}). مسابقة أو كويز لقرّائك: [إنشاء كويز إلكتروني](${L.quiz}).`,
        `**اختر واحداً من الخمسة للبداية.** واكتبه في أعلى ورقة. فكثير من القرارات التالية ينبع منه.`,
      ] },
      { heading: 'هيئة التحرير أولاً، والتصميم بعدها', body: [
        `أول اجتماع يتحدث عن الألوان. هذا ممتع، وهو سابق لأوانه. فتصميم موقع إخباري يتوقف على أشخاص وعلى إيقاع. اطرح هذه الأسئلة أولاً، وأمام كل سؤال اسم.`,
      ], list: [
        `**من يكتب؟** أسماء، لا «الفريق». وكم نصاً في الأسبوع، في شهر عادي؟`,
        `**من يراجع؟** شخص آخر غير الذي كتب. دائماً.`,
        `**من ينشر؟** ومن ينشر إن كان هذا الشخص نائماً أو في طائرة؟`,
        `**ماذا يحدث في أوت؟** وفي الأسبوع الذي يمرض فيه أحدهم؟ الإيقاع الذي تحافظ عليه وينقصك شخص هو الإيقاع الحقيقي.`,
        `**من يجيب؟** القرّاء، والأشخاص المذكورين، ومن يتصل ليقول: كانت ثلاثة أشهر، لا خمسة.`,
      ], after: [
        `**صفحة تاريخها قبل ثلاثة أشهر تقول: المحل مغلق.** بالنسبة إلى شركة أو جامعة، أربعة أعداد في السنة، معلنة مسبقاً، خير من ركن «أخبار» ينطفئ في الربيع. صمّم الصفحة الرئيسية للإيقاع الذي ستحافظ عليه، لا للإيقاع الذي تحلم به.`,
      ] },
      { heading: 'أيسلك كل نص الطريق نفسه؟', body: [
        `خبر من سطرين وتحقيق من ستة أسابيع لا يتعرضان للمخاطر نفسها. ومع ذلك، في أداة يكون فيها «النشر» حقاً ممنوحاً للجميع، يسلكان الطريق نفسه: نقرة واحدة.`,
        `إليك مثالاً مركّباً، فيه ثماني محطات ممكنة. الخبر القصير يمرّ بخمس منها، والتحقيق بالثماني كلها، والتغطية المباشرة بأربع، وتصحيحاتها ظاهرة في داخلها، ومقال الرأي بست، وعليه كلمة «رأي» في الصفحة وفي القائمة. **اختر نوعاً، وتابع الرزمة.**`,
      ], visual: 'route', after: [
        `هذه المسارات من وضعنا للمثال. اضبط مساراتك أنت. والمهم أن تعرفها الأداة: لا يقفز نص فوق محطة في صمت، ونعرف في كل لحظة بين يدي من هو.`,
        `**وزرّ «نشر» ليس واحداً للجميع.** زرّ الخبر القصير عند شخص آخر غير الكاتب: نظرته هي المراجعة. وزرّ التحقيق عند من يدير هيئة التحرير. أما كيف نقرر من يستطيع فعل ماذا، ونحفظ أثر ذلك، فمشروح في [الأدوار والصلاحيات وسجل التدقيق](${L.roles}).`,
      ] },
      { heading: 'شخصان في النص نفسه', body: [
        `أن يفتح شخصان المقال نفسه أمر يومي في هيئة التحرير. الأول يضيف جملة، والثاني يصحّح اسماً، ويفوز آخر حفظ. وهذا ما يجب أن تعرفه الورشة بدلاً من ذلك.`,
      ], list: [
        `**أن تقول من يوجد داخل النص.** «سامية تعدّل هذه الفقرة». والآخر يقرأ أو يعلّق أو ينتظر أو يطلب الدور. فلا يمحو أحد عمل أحد.`,
        `**مسودات تُحفظ وحدها،** عند كل توقف. فالحاسوب الذي ينطفئ يكلّف جملة، لا صباحاً كاملاً.`,
        `**تعليقات في الهامش،** موجهة إلى شخص، تُغلق حين يُحسم الأمر. ولا يمكن أن تخرج إلى الموقع أبداً.`,
        `**نسخ متتابعة.** من غيّر ماذا، وفي أي ساعة. نقارن نسختين، ونعود إلى القديمة بحركة واحدة.`,
        `**ساعة محددة للنشر.** النص جاهز ظهراً، ويخرج في الساعة 18:00. واكتب «بتوقيت الجزائر» كاملة.`,
        `**حظر نشر يصمد.** النص الممنوع نشره قبل ساعته لا يظهر في أي مكان قبلها: لا في البحث، ولا في موجز الأخبار، ولا في معاينة رابط. جرّب ذلك بنص لا أهمية له.`,
      ], after: [
        `تفصيل ينقذ أمسيات كاملة: قبل النشر تعرض الأداة صفحة أخيرة. العنوان، والعنوان القصير، والصورة، وتعليقها، واللغة، والقسم. **إنها تجربة الطبع عند الطبّاع. ننظر إليها قبل النشر، لا بعده.**`,
      ] },
      { heading: 'الكتابة من فوق الجسر، وقوفاً وبيد واحدة', body: [
        `الخبر لا يصل إلى المكتب. يصل على رصيف، تحت المطر، والشبكة ضعيفة. وإذا كانت أداة التحرير لا تعمل إلا على شاشة كبيرة، فسيُرسَل الخبر رسالةً إلى شخص يكتبه من جديد. وتصبح الثلاثة خمسة.`,
      ], list: [
        `**شاشة صُنعت للإبهام:** عنوان، ونص، وصورة، وزرّ «أرسل للمراجعة». والبقية تنتظر المكتب.`,
        `**كل شيء يُحفظ في الهاتف أولاً،** ثم يُرسل حين تعود الشبكة. والشاشة تقول ذلك: «محفوظ هنا»، ثم «وصل». والطريقة كاملة في [العمل من غير اتصال والمزامنة](${L.horsligne}).`,
        `**الصورة تسافر على مرحلتين.** نسخة صغيرة فوراً، للنشر. والأصلية لاحقاً، عبر Wi-Fi.`,
        `**الإملاء بالصوت، ثم المراجعة.** الكلام أسرع من الكتابة بقفازين. وللمقابلات الطويلة انظر [تحويل الصوت إلى نص](${L.transcription}).`,
        `**والمراجعة على الهاتف أيضاً.** فمن يوافق على النص ليس في مكتبه هو الآخر.`,
      ], after: [
        `اطلب أن ترى ذلك في الخارج، ببيانات الهاتف، لا في قاعة اجتماعات. إنها تجربة من خمس دقائق.`,
      ] },
      { heading: 'الصفحة الرئيسية: من يقرر، وإلى متى', body: [
        `الصفحة الرئيسية هي الصفحة الوحيدة التي يريد الجميع ضبطها. فإما أن يتنازعوا عليها، وإما أن تصدأ. وبعض القواعد البسيطة تبقيها حية.`,
      ], list: [
        `**شخص واحد يقرر أعلى الصفحة،** في كل فترة من اليوم. واسمه ظاهر في الأداة.`,
        `**لكل مقال مثبَّت ساعة نهاية.** لا ساعة نهاية، إذن لا تثبيت. وإلا بقي الجسر الذي «يُفتح يوم الجمعة» في الأعلى حتى الأربعاء التالي.`,
        `**والبقية تترتب وحدها،** من الأحدث إلى الأقدم، مع إمكان دفعة خفيفة.`,
        `**لا قسم فارغاً.** القسم الذي لم يصله نص منذ مدة طويلة يغادر الصفحة، وتُنبَّه هيئة التحرير. وأربعة أقسام حية خير من اثني عشر عنواناً فوق فراغ.`,
        `**ساعة كل نص مكتوبة،** وساعة التحديث أيضاً، إن تغيّر النص حقاً.`,
        `**الصفحة الرئيسية تُحضَّر مسبقاً،** ويُنظر إليها على هاتف، ثم تُنشر.`,
      ], after: [
        `وليست الصفحة الرئيسية الباب الوحيد. فمن يأتي عبر رابط مشارَك يدخل من المقال. لذلك يجب أن يقول كل مقال أين نحن، ومن يتكلم، وماذا نقرأ بعده.`,
      ] },
      { heading: 'ومع ذلك تصل الشاحنة إلى الجسر', body: [
        `هذا عنوان، وهو مثال مركّب: «يعود جسر السوق إلى الخدمة يوم الجمعة بعد ثلاثة أشهر من الأشغال، لكن ليس للشاحنات بعد». إنه دقيق. وفيه 84 حرفاً. والمعلومة التي ستجعل أحدهم يعود أدراجه في آخره تماماً.`,
        `والعنوان نفسه يُقرأ في أربعة أماكن لا عرض واحداً لها. ومقاساتنا للمثال: تتغيّر بحسب الهاتف والخط والخدمة. فجرّب على أجهزة حقيقية. **اختر مكاناً، وانظر إلى ما بقي على الطاولة.**`,
      ], visual: 'largeur', after: [
        `على شاشة القفل، وفيها 40 حرفاً، يقرأ الناس: «يعود جسر السوق إلى الخدمة يوم الجمعة…» ولدى سائق الشاحنة كل ما يلزم ليخطئ. **صباح الجمعة، هو عند الجسر.** وحين نكتب العنوان من جديد في 36 حرفاً يقول: «الجسر مفتوح يوم الجمعة، إلا للشاحنات».`,
        `وما يجب أن توفره الأداة ثلاثة أسطر. خانة مستقلة لـ«العنوان القصير». وعرض القطع مباشرة أثناء الكتابة، لكل مكان. وإذا بقي العنوان القصير فارغاً أخذ العنوان الرئيسي مكانه، لا فراغ أبداً. والباقي صنعة: ضع في البداية الكلمة التي يخطئ الناس من دونها.`,
      ] },
      { heading: 'الدقيقة التي يأتي فيها الجميع', body: [
        `في يوم عادي موقعك بخير. ثم يأتي الخبر الكبير، الذي تبحث عنه المدينة كلها. وقد يصلك في بضع دقائق أناس أكثر مما يصلك في أسبوع. **وفي ذلك اليوم يقرؤك كثيرون لأول مرة.** والموقع الذي يسقط يومها فاته اللقاء الأول.`,
        `طريقتان لتقديم الصفحة نفسها، في مثال مركّب. الأولى: يعيد الموقع بناء الصفحة لكل شخص، ويطرح 60 سؤالاً على قاعدة البيانات. العنوان والنص والصورة والمقالات المرتبطة والتعليقات. والثانية: تُحضَّر الصفحة مرة واحدة، وتُعطى كما هي للجميع، وتُعاد كل 10 ثوانٍ. **غيّر عدد القرّاء، وانظر إلى الرزمتين.**`,
      ], visual: 'minute', after: [
        `مع 10,000 شخص في الدقيقة، تطرح الطريقة الأولى 60 × 10,000 = 600,000 سؤال. وتطرح الثانية 60 × 6 = 360 سؤالاً. ومع 50,000 شخص تصعد الأولى إلى 3,000,000. وتبقى الثانية عند 360. **فالجريدة الثانية تبذل الجهد نفسه لـ500 قارئ ولـ50,000 قارئ.**`,
        `ولذلك ثمن، ويجب أن تعرفه. قد ينتظر التصحيح حتى 10 ثوانٍ قبل أن يراه الناس. إلا إذا كان «نشر تصحيح» يعيد إعداد الصفحة فوراً. اطلب ذلك بكلمات صريحة: إنه سطر واحد في دفتر الشروط، وهو الفرق كله في الساعة 18:47.`,
      ] },
      { heading: 'ما الذي نطفئه أولاً', body: [
        `للجريدة الجيدة خطة ليوم الازدحام، كما للسفينة ترتيب تُلقي به أثقالها. المقال يبقى. والبقية قد تذهب، بترتيب تقرَّر في يوم هادئ.`,
      ], list: [
        `**التعليقات أولاً.** تتغيّر بلا توقف، وتُتعب الخادم. ورسالة بسيطة تكفي: «تُفتح التعليقات من جديد غداً».`,
        `**ثم الأجزاء المحسوبة:** «اقرأ أيضاً» و«الأكثر قراءة» والعدّادات. وتحل محلها قائمة مختارة باليد.`,
        `**ثم الفيديوهات التي تشتغل وحدها.** وما كان ينبغي لها أن تشتغل وحدها أصلاً.`,
        `**نسخة خفيفة جاهزة.** العنوان والنص وصورة واحدة، ولا شيء آخر. وتُفتح حتى على هاتف قديم وشبكة ضعيفة.`,
        `**صور بالحجم المناسب.** لا يحتاج الهاتف إلى الصورة بدقتها الكاملة. والأداة تصنع النسخ الصغيرة وحدها، عند وصول الصورة.`,
        `**اختبار تحمّل.** قرّاء محاكاة، بالعدد الذي تخشاه، ثم بضعفه. ونراقب الصفحة وهي تُفتح في تلك الأثناء، وننشر تصحيحاً في الوسط.`,
      ], after: [
        `يُكتب هذا الترتيب في صفحة واحدة، وتطبّقه حركة واحدة. ففي الساعة 18:55 لا أحد يريد أن يبحث عن إعداد. ومكان الخوادم مهم أيضاً، خصوصاً إن كان قرّاؤك في الجزائر وفي أوروبا: [أين تستضيف تطبيقك](${L.heberger}).`,
      ] },
      { heading: 'صُحّح في 18:47، وما زال خاطئاً في 18:55', body: [
        `نعود إلى الجسر. ثلاثة أشهر، لا خمسة. أين يعيش هذا الرقم لحظة تصحيحه؟ في مثالنا المركّب، في ثمانية أماكن: المقال، والصفحة الرئيسية، وصفحة القسم، والنسخة باللغة الأخرى، والنسخة التي يحفظها التطبيق للقراءة من غير اتصال، والمعاينة التي تظهر عند مشاركة الرابط، والإشعار الذي أُرسل، والنشرة التي أُرسلت.`,
        `المقال تصحّحه بيدك. أما السبعة الأخرى فكل شيء فيها يتوقف على ما تعرف الأداة أن تفعله وحدها. **فعّل الوظائف، وعُدّ حروف الرصاص الخاطئة.**`,
      ], visual: 'erreur', after: [
        `من غير أي وظيفة، مكان 1 من 8 صحيح. ومع القوائم المأخوذة من السجل نفسه الذي أُخذ منه المقال، 3. ومع الوظائف الخمس كلها، الأماكن الـ8 صُحّحت أو تبعها تصحيح. وهناك حدّان نقولهما بصراحة. **المشاركات السابقة قد تحتفظ بالمعاينة القديمة.** فالصورة الجديدة، بعنوان جديد، تخدم المشاركات القادمة.`,
        `**ولا شيء يستعيد رسالة أُرسلت.** لا نمحوها، بل نُتبعها: «تصحيح: أُغلق الجسر ثلاثة أشهر، لا خمسة». وتذهب هذه الرسالة إلى من وصلتهم الأولى، لا إلى الجميع. أما اختيار القنوات فله صفحته: [الإشعارات والرسائل القصيرة وWhatsApp](${L.notif}).`,
      ] },
      { heading: 'نصحّح بصوت مسموع', body: [
        `هيئة التحرير التي تصحّح في صمت تظن أنها متحفظة. أما القارئ الذي رأى الخطأ فيتساءل ماذا غيّروا أيضاً. والتصحيح الظاهر لا يكلّف إلا سطراً.`,
      ], list: [
        `**سطر مؤرخ في الصفحة.** «صُحّح في 12 مارس، الساعة 18:47: دام الإغلاق ثلاثة أشهر، لا خمسة». نقول ما كان خاطئاً، وما هو الصحيح.`,
        `**الخطأ الإملائي يُصحَّح بلا ضجيج.** أما الرقم والاسم والتاريخ والمعنى فلا، أبداً.`,
        `**تاريخ للنسخ،** محفوظ داخل الأداة على الأقل. ويوم يعترض أحدهم، تُظهره.`,
        `**العنوان الإلكتروني لا يُحذف أبداً.** وإذا وجب سحب نص حقاً، بقيت الصفحة وقالت ذلك: «سُحب هذا المقال في…»، مع السبب إن أمكن ذكره.`,
        `**صفحة «تصحيحات»** تجمعها كلها. تخيف قليلاً قبل فتحها، وتمنح الثقة بعده.`,
        `**زرّ «أبلغ عن خطأ»** تحت كل نص. يصل البلاغ إلى هيئة التحرير ومعه المقال.`,
      ], after: [
        `وانظر إلى الطريق المعاكس أيضاً. التصحيح الذي يمرّ بثلاث موافقات لا يصل في وقته أبداً. **يجب أن يكون نشر التصحيح أسرع من نشر المقال.** شخص يكتبه، وآخر يراه، ثم يصير على الموقع.`,
      ] },
      { heading: 'كل صورة تحمل أوراقها', body: [
        `الصورة التي لا أصل لها دَين. لا تراه، إلى أن يتصل أحدهم. لذلك يجب أن ترفض الأداة صورة بلا أوراق، كما ترفض غرفة المعاطف معطفاً بلا تذكرة.`,
      ], list: [
        `**المصدر، وصاحب الصورة، والإذن،** وحدود هذا الإذن: مرة واحدة، أو سنة، أو من غير قصّ. ثلاث خانات إجبارية.`,
        `**تعليق** يقول ما الذي نراه، وأين، ومتى التُقطت الصورة. وصورة الأرشيف تحمل كلمة «أرشيف».`,
        `**وصف لمن لا يرى الصورة.** يطلب W3C للصورة التي تحمل معلومة [وصفاً قصيراً على الأقل ينقل الأساسي منها](${L.alt})، ووصفاً فارغاً إن كانت الصورة للزينة فقط.`,
        `**بعد خمس سنوات تبقى الملاحظة في مكانها.** يعثر أحدهم على صورة الجسر لموضوع آخر. فيظهر الإذن قبل إعادة استعمالها، لا بعده.`,
        `**للفيديو نص.** ترجمة مكتوبة، وملخص من ثلاثة أسطر. ففي الحافلة نقرأ الفيديو من غير صوت.`,
        `**الصورة التي أنتجها الذكاء الاصطناعي لا تُقدَّم أبداً على أنها صورة فوتوغرافية.** وإن استعملت واحدة، فليقل التعليق ذلك.`,
      ], after: [
        `تجمع هيئة التحرير الإلكترونية آلاف الصور بسرعة. رتّبها مرة واحدة، مع بحث بالمكان وبالشخص وبالتاريخ. وبعد سنتين ستكون كنزك، أو مخزن أشيائك القديمة.`,
      ] },
      { heading: 'لغتان: جريدة واحدة أم جريدتان؟', body: [
        `بالعربية والفرنسية والأمازيغية والإنجليزية. ليس السؤال «هل نترجم؟»، بل «من يكتب بهذه اللغة، وكل يوم؟». وهناك جوابان يصمدان.`,
      ], list: [
        `**مقال واحد ونسختان مرتبطتان.** تعرف الأداة أن هذين النصين يتحدثان عن الجسر نفسه. فحين تُصحَّح إحداهما، يصل تنبيه عن الأخرى. وهو الاختيار الصحيح حين يحمل الفريق نفسه اللغتين.`,
        `**هيئتا تحرير تحت سقف واحد.** كل واحدة تختار مواضيعها، ولا يعبر من إحداهما إلى الأخرى إلا بعض النصوص. وهو الاختيار الصحيح حين لا يريد القرّاء الشيء نفسه.`,
        `**لا صفحة نصفها مترجم أبداً.** قائمة بالفرنسية حول نص عربي، أو تاريخ بلغة أخرى: يشعر القارئ أنه ليس في بيته. والنسخة الناقصة نعلن نقصها ببساطة، مع رابط إلى النسخة الموجودة.`,
        `**للأسماء والأرقام قاعدة مكتوبة.** كيف يُكتب هذا الاسم بالحروف اللاتينية؟ قائمة مشتركة، والأداة تقترح الصيغة الصحيحة.`,
        `**العنوان يُكتب من جديد، ولا يُترجم.** في مثالنا، العنوان نفسه 90 حرفاً بالفرنسية، و88 بالإنجليزية، و84 بالعربية، ولا يُقطع عند الكلمة نفسها.`,
      ], after: [
        `اتجاه القراءة والأرقام والخطوط والشاشة كلها من اليمين إلى اليسار لها صفحتها: [تطبيق بالعربية والفرنسية](${L.bilingue}). وإذا لم يكن للغةٍ من يكتبها هذه السنة، فانتظر. لغة واحدة حية خير من اثنتين إحداهما نائمة.`,
      ] },
      { heading: 'عنوان إلكتروني لا يموت', body: [
        `يعيش المقال أطول من يومه بكثير. يستشهد به أحدهم في مذكرة، أو يحفظه، أو يرسله إلى أخته بعد ثلاث سنوات. وإذا لم يعد الرابط يعمل، فهو لم «يشِخ». لقد كسره أحدهم.`,
        `كتب Tim Berners-Lee ذلك عام 1998 لـW3C: [العنوان الجيد هو الذي لا يتغيّر، والناس هم من يغيّرون العناوين](${L.uris}). ونصيحته: بعد تاريخ الإنشاء، اترك في العنوان أقل ما يمكن من المعلومات.`,
      ], list: [
        `**العنوان الإلكتروني لا يتبع عنوان المقال.** تصحّح «خمسة» إلى «ثلاثة»، ويبقى الرابط الذي شورك في الساعة 18:43 يعمل. يكفي رقم وبضع كلمات.`,
        `**ولا يتوقف على القسم.** قد يتغيّر اسم القسم. أما المقالات فتبقى.`,
        `**وإذا وجب أن يتغيّر، قاد القديم إلى الجديد،** إلى الأبد. والطريقة في [إعادة تصميم الموقع](${L.refonte}).`,
        `**المقال القديم يقول عمره.** «نُشر قبل أربع سنوات». في الأعلى، وبوضوح. وإلا فإن جسراً أُغلق قبل سنوات يخيف المدينة كلها من جديد.`,
      ], after: [
        `وقرّر أيضاً مصير الجريدة نفسها. إن توقفت يوماً، فأين تذهب النصوص؟ نسخة بسيطة، في صفحات ثابتة، يسهل حفظها. خطّط لها والأمور بخير.`,
      ] },
      { heading: 'في القبو، ثلاثون سنة من الورق', body: [
        `تطبع منذ زمن طويل؟ في قبوك إذن ما لا يستطيع أحد نسخه. ذاكرة مدينة، أو رياضة، أو مهنة. لكن وضعها على الإنترنت يحتاج إلى منهج، لا إلى حماسة.`,
      ], list: [
        `**ابدأ بسنة واحدة.** واحدة فقط، من العلبة إلى الصفحة. وعندها تعرف ما تتطلبه البقية حقاً من ساعات وعناية.`,
        `**احتفظ بصورة الصفحة،** بجودة عالية. فهي الدليل.`,
        `**أضف النص الذي قرأته الآلة،** من أجل البحث. هذه القراءة تخطئ، خصوصاً في الورق القديم والأعمدة الضيقة والعربية. فأظهر ذلك: «نص قُرئ آلياً، والأخطاء ممكنة»، والصورة بجانبه.`,
        `**دع القرّاء يبلّغون عن خطأ.** بعضهم يحب ذلك، ويتعرف على الوجوه.`,
        `**رتّب بالتاريخ وبالعدد وبالصفحة وبالمكان.** ويستطيع فريق صغير أن يفعل ذلك شيئاً فشيئاً.`,
        `**اسأل عن الحقوق.** للنصوص القديمة والصور القديمة أصحابها. ويُطرح السؤال قبل النشر على الإنترنت.`,
      ], after: [
        `ولكي يجد الناس «الجسر القديم» ولو كُتب بطريقة أخرى، بالفرنسية أو بالعربية: [البحث داخل تطبيق](${L.recherche}). وإذا كان أرشيفك أقرب إلى مجموعة فيها إعارة وجرد، فانظر [برنامج تسيير المكتبات](${L.biblio}).`,
      ] },
      { heading: 'أن يجدك الناس، من غير أي وعد', body: [
        `لا أحد يستطيع أن يضمن لك مكاناً جيداً في نتائج Google. وهذا فقط ما تقوله وثائقه اليوم، وما تستطيع تحضيره.`,
      ], list: [
        `**وصف المقال للآلات.** العنوان والصورة والتواريخ والكاتب. تشرح Google أن [هذا الوصف يساعدها على فهم الصفحة فهماً أفضل، وأنه ليس شرطاً للظهور في مساحات مثل «أهم الأخبار»](${L.article}).`,
        `**خريطة موقع خاصة بالأخبار.** تطلب Google ألا نضع فيها إلا [المقالات التي أُنشئت في اليومين الأخيرين](${L.newsmap})، وأن نحدّثها مع كل مقال جديد. ويجب أن تفعل أداتك ذلك وحدها.`,
        `**أخبار Google.** تقول صفحة المساعدة إن [Google قد تعثر على موقعك أثناء تصفحها العادي للويب، وإن المحتوى المؤهل ليس ضماناً لترتيب جيد](${L.pubcenter}). فاحذر إذن ممن يعدك بالظهور هناك.`,
        `**صفحة لكل كاتب.** اسمه، وما يعرفه، ونصوصه، وطريقة للكتابة إليه. وهي تخدم القرّاء أولاً.`,
        `**موجز أخبار.** ملف بسيط يتحدّث وحده، يعرف القرّاء وأدوات أخرى كيف يتابعونه.`,
        `**صورة المعاينة،** مقروءة وهي صغيرة، بكل لغة، ومعها العنوان القصير.`,
      ], after: [
        `وأبسط من ذلك كله: لكل مقال عنوان يقول ما فيه. «جسر السوق يفتح يوم الجمعة، والشاحنات تنتظر» يجده الناس. أما «جديد على ضفة الوادي» فلا.`,
      ] },
      { heading: 'أن يعود الناس، من غير أن تقرر شبكة واحدة', body: [
        `الجريدة التي يصل كل قرّائها عبر شبكة اجتماعية واحدة ليس لها قرّاء. لها عقد كراء، ويستطيع المالك أن يغيّر القفل. أعط الناس طرقاً أخرى، تكون لهم.`,
      ], list: [
        `**النشرة البريدية.** يوم ثابت، وطول ثابت، وصوت. إنها أمتن الطرق، وأول ما يُبنى منها.`,
        `**إشعارات بحسب الموضوع، يختارها القارئ.** «بلديتي»، «الرياضة»، «المستعجل فقط». مع حد يومي تلتزم به.`,
        `**المقال المحفوظ لوقت لاحق،** يجده القارئ على جهازه الآخر.`,
        `**التطبيق،** حين يكون له سبب. وهذا موضوع القسم التالي.`,
        `**موجز الأخبار،** لمن يعرفه. وهؤلاء أوفياء.`,
        `**والشبكات الاجتماعية أيضاً،** طبعاً. كملصق في الشارع: يدلّ على الباب، وليس هو البيت.`,
      ], after: [
        `الإشعار ربتة على الكتف. واحدة من أجل جسر مغلق، نعم. وواحدة من أجل «أجمل خمس صور هذا الأسبوع»، لا. وكل ربتة بلا فائدة تعلّم القارئ ألا يلتفت بعدها.`,
      ] },
      { heading: 'تطبيق أخبار، أم الموقع على الهاتف؟', body: [
        `تطبيق أخبار مشروع جميل، وهو أحياناً إنفاق بلا فائدة. فالموقع الجيد يُفتح على هاتف الجميع، من غير تثبيت شيء. ابدأ به. ويصبح التطبيق مبرراً إذا استطعت أن تضع علامة أمام سطرين على الأقل.`,
      ], list: [
        `**يقرؤك الناس كل يوم.** لا مرة واحدة، يوم الجسر.`,
        `**يقرؤك الناس من غير شبكة.** في القطار، أو في الجبل، أو في مهمة. يحفظ التطبيق طبعة الصباح، ويستبدلها عند الفتح إذا وُجدت نسخة أحدث.`,
        `**الإشعارات في قلب الخدمة،** مضبوطة بحسب الموضوع.`,
        `**الصوت، أو طبعة كاملة** تُسمع، أو تُتصفح، أو تُحفظ.`,
        `**اشتراكات** كثيرة من الآن، يجب أن يبقى دخول أصحابها مفتوحاً.`,
      ], after: [
        `وإن بنيت الاثنين، فقاعدة واحدة: الموقع والتطبيق يقرآن المصدر نفسه. فأداتان تُملآن باليد تعنيان «خمسة» صُحّحت في جهة ونُسيت في الأخرى. وما تبنيه Symloop للهاتف هنا: [تطبيقات iOS وAndroid](${L.mobile}).`,
      ] },
      { heading: 'ممَّ تعيش الجريدة، من غير أي مبلغ', body: [
        `لن نذكر هنا أي مبلغ. لكن كل مورد يطلب من الأداة شيئاً، والأفضل أن تعرفه مسبقاً.`,
      ], list: [
        `**الإشهار.** مكانه محجوز في الصفحة، حتى لا يقفز النص تحت الإصبع. ويقولها دليل Google على web.dev هكذا: [نتجنب هذه القفزات بحجز المساحة من البداية](${L.cls}). ولا يجوز لإعلان بطيء أن يؤخر المقال. وما نعدّه: ما شوهد حقاً، لا ما أُرسل.`,
        `**المحتوى الذي يدفع ثمنه معلن.** تُكتب الكلمة في الصفحة وفي القائمة وفي المعاينة المشارَكة. وما نعدّه: من دفع، وإلى متى يبقى.`,
        `**الاشتراك.** نصوص مجانية وأخرى محجوزة، ودخول لا يضيع. وما نعدّه: من بقي بعد ثلاثة أشهر، لا من وصل فقط.`,
        `**دخول الأعضاء.** لاتحادية أو جامعة أو هيئة مهنية. ويُربط بالقائمة الموجودة، بدلاً من إنشاء قائمة ثانية.`,
        `**الراعي أو الشريك.** اسم، ومدة، ومكان واضح. وما نعدّه: ما وُعد به، وما أُنجز.`,
        `**الخدمات.** تكوين، أو دليل، أو فعالية، أو أرشيف. تعرّف الجريدة بها، ولا تتنكر لتبيعها.`,
      ], after: [
        `ولكل واحد منها اطرح السؤال نفسه قبل التوقيع: **كيف يُحسب ذلك، ومن يحسبه، وهل أستطيع التحقق منه؟**`,
      ] },
      { heading: 'كم مقالاً قبل أن تطلب شيئاً؟', body: [
        `أن تطلب من القارئ التسجيل أو الاشتراك. ابتداءً من أي مقال؟ مثال مركّب: 10,000 قارئ في شهر، مرتّبون كحروف في صندوق طبّاع، بحسب عدد المقالات التي قرؤوها. قرأ 7,000 منهم مقالاً واحداً. وقرأ 1,200 مقالين. وقرأ 80 خمسة عشر مقالاً. **حرّك مسطرة النحاس.**`,
      ], visual: 'quota', after: [
        `مع مقال مجاني واحد، يصل إلى الحد 3,000 قارئ، أي 30%. ومع 3 مقالات يصل 1,200. ومع 5 مقالات يصل 550. وانظر إلى الجهة الأخرى: 7,000 قارئ، سبعة من كل عشرة، جاؤوا مرة واحدة. **الجدار عند أول مقال يخاطب أناساً لا يعرفونك.**`,
        `والرقم الثالث يقول ما يضعه الجدار على المحك. مع 3 مقالات مجانية، قُرئ 4,030 مقالاً بعد الحد. بعض هذه القراءات سيصير تسجيلاً. وبعضها سيختفي. ولا أحد يستطيع أن يقول لك كم، مسبقاً.`,
        `**انظر إلى أعدادك أنت قبل أن تختار.** وشرط تقني واحد: يجب أن يبقى عدّاد كل قارئ بعد إغلاق المتصفح. ومن يمحو كل شيء يبدأ من الصفر. تقبّل ذلك. فملاحقته تكلّف أكثر من المقالات الثلاثة التي قرأها.`,
      ] },
      { heading: 'التعليقات، أو الصدق في إغلاقها', body: [
        `فضاء التعليقات مقهى. ويحتاج إلى من يقف خلف المنضدة، في المساء أيضاً. فقبل أن تفتحه أجب عن سؤال واحد: من يراقب في منتصف الليل؟`,
      ], list: [
        `**المراجعة قبل النشر،** أو الحذف بعده. اختر، واكتب ذلك في الصفحة.`,
        `**زرّ «أبلغ»،** وشخص ينظر حقاً في ما يأتي به.`,
        `**إغلاق تلقائي،** بعد بضعة أيام، أو ليلاً، أو حين تطول قائمة الانتظار.`,
        `**لا تعليقات على بعض المواضيع:** حادث، أو طفل، أو شخص مذكور باسمه. ويُضبط ذلك لكل مقال.`,
        `**عنوان للكتابة إلى هيئة التحرير.** أجمل الرسائل تمرّ من هناك، وتستحق واحدة كل أسبوع أن تُنشر، بموافقة صاحبها.`,
      ], after: [
        `**إغلاق التعليقات اختيار صادق.** مقهى مغلق خير من مقهى لا يراقب أحد بابه. وإذا كان النقاش هو قلب مشروعك، فلست تبني جريدة بعد الآن: انظر [إنشاء شبكة اجتماعية](${L.reseau}).`,
      ] },
      { heading: 'أحدهم ينشر باسمك', body: [
        `سُرقت كلمة سر حساب من حسابات التحرير. الساعة الثالثة ليلاً. ويصدر خبر مختلَق، باسمك وشعارك وعنوانك. إنه ليس «على الإنترنت». إنه في بيتك. وهذا هو الخطر الخاص بموقع إخباري.`,
      ], list: [
        `**قفل ثانٍ لكل من يستطيع النشر.** رمز على الهاتف، أو مفتاح. بلا استثناء، والإدارة معهم.`,
        `**حساب لكل شخص.** لا حساب باسم «التحرير» يعرف الجميع كلمة سره منذ سنوات.`,
        `**يُغلق الحساب يوم المغادرة.** في اليوم نفسه، وله سطر في قائمة إجراءات المغادرة.`,
        `**تنبيه لكل ما هو غريب.** نشر في الثالثة ليلاً من جهاز لم يُرَ من قبل: يصل خبره إلى أحدهم.`,
        `**نسخة في مكان آخر، سبق استرجاعها مرة.** النسخة التي لم يجرّب أحد تشغيلها أمل لا أكثر. والطريقة في [النسخ الاحتياطي والاسترجاع المجرَّب](${L.sauvegarde}).`,
        `**صفحة طوارئ.** بسيطة، مستضافة في مكان مستقل، فيها جملة واحدة: «موقعنا متعطل، وهنا يمكنكم قراءتنا».`,
      ], after: [
        `والتحديثات مهمة كالأقفال: [صيانة الموقع](${L.maintenance}). وإذا وقع ذلك رغم كل شيء: [موقع مخترق، ماذا نفعل؟](${L.pirate})`,
      ] },
      { heading: 'ما لا يُكتب في الأداة أبداً', body: [
        `فقرة واحدة، تُقرأ ببطء. **اسم المصدر السرّي لا مكان له في أداة الموقع.** لا في مسودة، ولا في تعليق على الهامش، ولا في اسم ملف، ولا في صورة تحتفظ بالمكان والساعة. فأداة الموقع صُنعت للتقاسم بين الزملاء: يفتحها عدة أشخاص، وتُنسخ منها نسخ، وتتولى شركة صيانتها. اكتب في النص «شخص كان في المكان»، واحفظ البقية في موضع آخر، بطريقة تقررها مع من هذه مهنته. نحن نبني البرامج. ولن ندّعي أن موقعاً إخبارياً يحمي مصدراً.`,
      ] },
      { heading: 'الذكاء الاصطناعي في الورشة، والتوقيع لإنسان', body: [
        `في ورشة الطباعة، التوقيع على آخر تجربة هو ما يشغّل الآلة. والذكاء الاصطناعي يستطيع أن يحضّر أشياء كثيرة. لكنه لا يوقّع.`,
      ], list: [
        `**يحوّل مقابلة إلى نص.** ومن أجرى المقابلة يعيد الاستماع إلى كل اقتباس قبل نشره.`,
        `**يقترح ثلاثة عناوين قصيرة** بالعرض المناسب. ويختار إنسان واحداً، أو يكتب الرابع.`,
        `**يترجم مسودة.** ويراجعها من يعيش في تلك اللغة، والعنوان معها.`,
        `**يعثر على مقال قديم.** «ماذا كتبنا عن هذا الجسر؟» ويجيب بالروابط، لا من الذاكرة.`,
        `**يقترح وصفاً لصورة،** ونراجعه. فقد يخطئ في المكان بثقة كبيرة.`,
        `**لا يكتب الوقائع، ولا ينشر وحده.** أبداً.`,
      ], after: [
        `ومن جهتها [توصي Google بالتحقق يدوياً من دقة ما ينتجه الذكاء الاصطناعي قبل نشره، وتقترح إعطاء القرّاء سياقاً عن طريقة إنشاء المحتوى](${L.genai}). فقل ذلك في الصفحة: «حُوّلت المقابلة إلى نص بالذكاء الاصطناعي، وراجعتها هيئة التحرير». ولكتابة حدود مساعد كهذا: [بطاقة عمل وكيل الذكاء الاصطناعي](${L.agent}). وما تبنيه Symloop في هذا المجال في [صفحة الذكاء الاصطناعي](${L.ai})، ويمكن أن يعمل على خوادمك أنت.`,
      ] },
      { heading: 'نقيس من غير أن نصنع ضجيجاً', body: [
        `عدّاد زيارات معلّق على الحائط يغيّر هيئة التحرير. وبعد شهر تصير العناوين صراخاً. فاختر ما الذي تعلّقه.`,
      ], list: [
        `**المقالات التي قُرئت إلى آخرها.** النص الذي فُتح ثم أُغلق لم يُقرأ.`,
        `**من يعودون،** أسبوعاً بعد أسبوع. هذا نبض الجريدة.`,
        `**عدد التصحيحات في الشهر،** والوقت بين الخطأ وتصحيحه. وليس الهدف صفراً: فقد يعني الصفر أن لا أحد ينظر.`,
        `**ما يبحث عنه الناس عندك ولا يجدونه.** إنها قائمة مواضيع، هدية.`,
        `**ما يدفع إلى الضجيج:** عدد النصوص في اليوم، والنقرة وحدها، وترتيب الصحفيين بحسب الجمهور. أبعدها عن الحائط.`,
      ], after: [
        `سؤال واحد كل شهر يكفي: أي نص أفاد أحداً، وكيف عرفنا ذلك؟`,
      ] },
      { heading: 'كلمات التقنية، ومع كل واحدة نصيحة', body: [
        `لمسؤول المعلوماتية الذي قيل له للتوّ: «سنطلق جريدة».`,
      ], list: [
        `**أداة المحتوى مفصولة عن العرض.** تكتب هيئة التحرير في جهة، ويقرأ الموقع والتطبيق من جهة أخرى. النصيحة: مفيد ابتداءً من منفذين أو لغتين. أما لموقع صغير واحد فهو محرّك زائد.`,
        `**الذاكرة المؤقتة، وتفريغها عند النشر.** الذاكرة المؤقتة تبقي الصفحة جاهزة. والتفريغ يرميها حالما يصدر تصحيح. النصيحة: اطلب القائمة الدقيقة للصفحات التي تُرمى عند تصحيح مقال. الرئيسية، والقسم، واللغة الأخرى، والموجز.`,
        `**صفحات تُصنع مسبقاً ثم تُجدَّد.** النصيحة: ممتاز للمقالات. جرّب بخمسين ألف مقال قديم، لا بعشرة.`,
        `**خدمة الصور.** تصنع الحجم المناسب لكل شاشة. النصيحة: احفظ الأصول في مكان آمن، ومعها أوراقها.`,
        `**طابور الإرسال.** تسعة آلاف إشعار تخرج على دفعات، وإعادة التشغيل لا ترسل مرتين. النصيحة: احفظ قائمة من وصله ماذا. فهي التي سيحتاج إليها التصحيح.`,
        `**فهرس البحث.** ترتيب ثانٍ صُنع للعثور على الأشياء. النصيحة: المقال المسحوب يخرج منه في اليوم نفسه.`,
        `**البيانات المنظَّمة.** بطاقة المقال، للآلات. النصيحة: التاريخ والكاتب فيها هما نفسهما في الصفحة.`,
        `**العنوان المعتمد وروابط اللغات.** العنوان الرسمي، و«هذا النص موجود بالعربية أيضاً». النصيحة: فقط إذا كانت النسخة موجودة حقاً.`,
        `**التحويلات الدائمة.** العنوان القديم يقود إلى الجديد. النصيحة: قائمة محفوظة مع الكود، لا في رأس أحدهم.`,
        `**تصدير كامل، بصيغة موثّقة.** النصوص والصور والكتّاب والتواريخ والعناوين. النصيحة: نفّذه مرة قبل توقيع الاستلام.`,
      ] },
      { heading: 'تأخذ أو تربط أو تبني', body: [
        `لنكن صرحاء: **أداة محتوى موجودة، معتنى بها، تكفي كثيراً من المنشورات.** فانظر أولاً إلى ما تفعله من الآن: المسودات، والأدوار البسيطة، والصور، والموجز. ولا تبنِ لمتعة البناء.`,
      ], list: [
        `**تأخذ.** لغة واحدة، وفريق صغير، ومقالات، ونشرة. وما تتحقق منه: العربية من اليمين إلى اليسار، والنشر في ساعة محددة، والنسخ، والتصدير، وما يحدث حين يكثر الناس.`,
        `**تربط.** تبقى الأداة الموجودة. ونبني بجانبها ما ينقص: مسار التصحيحات، وقائمة المشتركين التي لديك من قبل، والإرسال بحسب الموضوع، والنسخة الخفيفة.`,
        `**تبني.** حين لا يوجد مسار نصوصك في أي أداة. وحين يجب أن تعيش لغتان معاً حقاً. وحين يرتبط الاشتراك بنظام لديك من قبل. وحين يكون الأرشيف ضخماً. أو حين يجب أن تخرج الطبعة الورقية والموقع من المصدر نفسه: وعندها يكون [برنامجاً على المقاس](${L.sm}).`,
      ], after: [
        `ابدأ بالنظر إلى الطريق الأوسط: إنه يبقي ما يعمل. ولكتابته كما يجب: [دفتر شروط موقع ويب](${L.cahier}).`,
      ] },
      { heading: 'متى لا ينبغي البناء', body: [
        `خمس حالات لن يساعدك فيها التطوير.`,
      ], list: [
        `**أنت شخص واحد لديه فكرة جيدة.** ابدأ بنشرة، هذا المساء. ثلاثون قارئاً يجيبون خير من موقع فارغ.`,
        `**لا أحد لديه وقت للكتابة.** لا برنامج يملأ قسماً. وإزالة صفحة «أخبار» قرار جيد.`,
        `**ليس لديك عشرة نصوص بعد.** اكتبها أولاً. فهي ستقول لك أي أداة تلزمك.`,
        `**تريد عدداً جميلاً واحداً كل سنة.** ملف PDF مُخرَج بعناية، وبعض المقالات في صفحات عادية.`,
        `**تأمل أن تأتي الأداة بالقرّاء.** إنها تحفظهم، ولا تأتي بهم.`,
      ], after: [
        `عد حين تعطّلك الأداة كل أسبوع، في المكان نفسه. عندها ستعرف بالضبط ماذا تطلب، وسيكون العمل أقل.`,
      ] },
      { heading: 'تسع خطوات، ولكل خطوة دليلها', body: [
        `ننتقل إلى التالية حين يكون الدليل هنا، على شاشة، أمامك.`,
      ], preOrdered: [
        `**مقال حقيقي يقطع الطريق كله، بلغتين.** الدليل: يُكتب، ويُدقَّق، ويُنشر، ثم يُصحَّح، ونذهب لننظر إلى الأماكن الثمانية واحداً واحداً.`,
        `**الأدوار.** الدليل: شخص بلا حق النشر يحاول، ولا يستطيع. وتقول له الأداة ممن يطلب.`,
        `**الهاتف.** الدليل: خبر مع صورة يخرج من الشارع، ببيانات الهاتف، رغم انقطاع في الطريق.`,
        `**الصفحة الرئيسية.** الدليل: مقال مثبَّت ينزل وحده، في الساعة المحددة.`,
        `**العناوين.** الدليل: العنوان نفسه، على ثلاثة هواتف حقيقية، بكل لغة.`,
        `**يوم الازدحام.** الدليل: قرّاء محاكاة بضعف العدد المخيف، وتصحيح يُنشر في الوسط، ويراه الناس.`,
        `**الأقفال.** الدليل: حساب مغلق لا يدخل بعدها، ونسخة تُسترجع على جهاز آخر.`,
        `**المقالات القديمة.** الدليل: خمسون عنواناً قديماً، تُختار عشوائياً، تُفتح كلها.`,
        `**باب الخروج.** الدليل: التصدير الكامل يفتحه ويقرؤه شخص غيرنا.`,
      ], after: [
        `اعرض الموقع على عشرة قرّاء بعد الخطوة الأولى، لا بعد التاسعة.`,
      ] },
      { heading: 'صفحة واحدة ترسلها، هي نفسها لكل شركة', body: [
        `ورقة ونصف ساعة. املأها مع من سينشر، ثم أرسل الورقة نفسها بالضبط إلى الجميع.`,
      ], preOrdered: [
        `**أيّ المنشورات الخمسة،** وواحد فقط.`,
        `**من يقرأ،** في جملة واحدة.`,
        `**الإيقاع،** في شهر عادي، وفي شهر أوت.`,
        `**الأشخاص:** من يكتب، ومن يراجع، ومن ينشر، ومن يعوّضهم.`,
        `**أنواع النصوص،** ومسار كل نوع.`,
        `**اللغات،** ومن يكتب بكل لغة.`,
        `**الأماكن الأربعة التي تُقرأ فيها عناوينك،** مع ثلاثة عناوين حقيقية.`,
        `**أسوأ يوم:** كم شخصاً في الدقيقة نفسها.`,
        `**مصير التصحيح** في الأماكن الثمانية.`,
        `**الصور:** كم في الأسبوع، ومن أين تأتي.`,
        `**الأرشيف:** كم مقالاً، وكم سنة من الورق.`,
        `**ما الذي يموّل الجريدة،** وما يجب ربطه.`,
        `**التعليقات:** مفتوحة وأمامها اسم، أو مغلقة.`,
        `**ما هو موجود من قبل:** الموقع، والعناوين، والمشتركون، واسم النطاق.`,
        `**ما لا تريده.** مثلاً: «لا فيديو يشتغل وحده».`,
      ], after: [
        `وأرفق مقالاً حقيقياً، بصوره ولغتيه. فسيقول أكثر مما تقوله الورقة.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء موقع إخباري في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها بوضوح: **لم نتحقق أيُّ هذه الشركات سبق لها أن بنت موقعاً إخبارياً.** اسألها، وانظر. وهذه قوائم مع مصادرها.`,
      ], list: [
        `**تصميم موقع إخباري أو مجلة إلكترونية:** [وكالات إنشاء المواقع](${L.sites})، وقائمة [وكالات الويب في الجزائر](${L.agences}).`,
        `**تطبيق أخبار:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**هيئة تحرير لها مسارها الخاص، مربوطة بما هو موجود:** [تطوير البرامج على المقاس](${L.sm}).`,
        `**أداة ستبيعها لمنشورات أخرى:** [تطوير SaaS](${L.saas}).`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها للجميع، ونحن منهم.`,
      ], ordered: [
        `**«صحّحوا رقماً في هذا المقال. أين ما زال خاطئاً؟»** وانظروا معاً إلى الأماكن الثمانية.`,
        `**«عشرة آلاف شخص يفتحون الصفحة نفسها في الدقيقة. ماذا تفعل قاعدة البيانات؟»** يجب أن يكون الجواب رقماً.`,
        `**«أرونا العنوان على شاشة قفل، بالعربية».**`,
        `**«من يستطيع النشر، وكيف تمنعون الآخرين؟»** جرّب بحساب ليس له هذا الحق.`,
        `**«نغيّر العنوان والقسم. هل يعمل الرابط القديم؟»**`,
        `**«أرونا موقعاً إخبارياً بنيتموه وما زال حياً».** وانظر إلى تاريخ آخر مقال.`,
        `**«سنغادر. ماذا تعطوننا، وبأي صيغة؟»**`,
      ] },
      { heading: 'Symloop: أحضر مقالاً حقيقياً', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني البرامج على المقاس، وتطبيقات iOS وAndroid، ومنصات الويب، وأنظمة SaaS، وأنظمة الذكاء الاصطناعي، ومنها الذكاء الاصطناعي الخاص على خوادم العميل أو في أوروبا. **هي تكتب البرنامج. أما المواضيع والنصوص واختيارات التحرير فتبقى لكم.**`,
        `وطريقة عملها أربع نقاط.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** المنشور المختار، ومسار كل نوع، واللغات، وأسوأ يوم، ومصير التصحيح.`,
        `**عرض كل أسبوعين.** تعال مع من ينشر، لا مع من يوقّع فقط.`,
        `**الكود والحسابات باسم العميل.** وإن أردت قاعدة أخرى، عن الأرشيف مثلاً، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يمكنك قراءته في مصدره.`,
      ], after: [
        `انظر إلى [تطوير البرامج](${L.soft})، ثم [راسلنا](${L.contact}). تكفي ثلاثة أشياء: مقال حقيقي بلغاته، وعدد من ينشرون، وأسوأ يوم عندك. وإن كانت أداة موجودة تفي بالغرض، فخذها.`,
      ] },
      { heading: 'أسئلة تُطرح قبل العدد الأول', faq: [
        { q: 'كيف أنشئ جريدة إلكترونية مجاناً، هذا المساء؟', a: `بخدمة مدوّنات، أو أداة مواقع جاهزة، أو خدمة نشرة بريدية. اختر موضوعاً محدداً، واكتب ثلاثة نصوص، وأرسلها إلى ثلاثين شخصاً، واسألهم عمّا ينقص. اقرأ شروط العرض المجاني، وخذ اسم نطاق مسجلاً باسمك في أقرب وقت، وتأكد من أنك تستطيع إخراج نصوصك. ولا حاجة إلى أي مطوّر في هذه المرحلة.` },
        { q: 'ملف PDF أم موقع لإنشاء مجلة إلكترونية؟', a: `ملف PDF المُخرَج بعناية يناسب عدداً نتأمله كتحفة، أو نطبعه. والموقع يناسب مقالات تُقرأ على الهاتف، وتُشارَك واحداً واحداً، وتُصحَّح، ويُعثر عليها لاحقاً. ويمكنك أن تفعل الاثنين: المقالات في صفحات عادية، والعدد الكامل ملف PDF لمن يريد الاحتفاظ به.` },
        { q: 'هل تكفي أداة موجودة، أم يلزم برنامج على المقاس؟', a: `أداة محتوى موجودة، مضبوطة جيداً ومعتنى بها، تكفي كثيراً من المنشورات. ويبرر البرنامج على المقاس مسارُ نصوص لا يدخل في أي أداة، أو لغتان يجب أن تعيشا معاً، أو اشتراكات مرتبطة بنظام لديك من قبل، أو ورق وموقع يخرجان من المصدر نفسه. وبين الاثنين يمكن ربط الموجود بما ينقص.` },
        { q: 'هل نبدأ بتطبيق أم بموقع؟', a: `بالموقع. يُفتح في كل مكان من غير تثبيت، والرابط المشارَك يقود إليه مباشرة. ويصبح التطبيق مبرراً حين يقرؤك الأشخاص أنفسهم كل يوم، أو يقرؤون من غير شبكة، أو تكون الإشعارات بحسب الموضوع في قلب الخدمة. وإن بنيت الاثنين، فليقرآ المصدر نفسه، حتى لا تصحّح مرتين أبداً.` },
        { q: 'هل يمكن أن يكون الموقع الإخباري بالعربية والفرنسية؟', a: `نعم، بطريقتين. إما مقال واحد له نسختان مرتبطتان: حين تُصحَّح إحداهما يصل تنبيه عن الأخرى. وإما هيئتا تحرير تحت سقف واحد، لكل منهما مواضيعها. وفي الحالتين تجنّب الصفحة التي نصفها مترجم، واكتب العناوين من جديد بدل ترجمتها، ولا تطلق لغة إلا إذا كان أحدهم يكتب بها كل أسبوع.` },
        { q: 'كيف يصمد موقع إخباري في يوم ازدحام كبير؟', a: `بتحضير الصفحة مرة واحدة بدلاً من إعادة بنائها لكل شخص. في مثالنا المركّب، يعطي 10,000 قارئ في الدقيقة نفسها 600,000 سؤال لقاعدة البيانات من جهة، و360 سؤالاً من الجهة الأخرى. وأضف صوراً بالحجم المناسب، ونسخة خفيفة، وترتيباً مكتوباً لما نطفئه، واختباراً بقرّاء محاكاة.` },
        { q: 'كيف نصحّح مقالاً سبق نشره؟', a: `صحّح النص، وأضف سطراً مؤرخاً يقول ما كان خاطئاً وما هو الصحيح، ثم تتبّع الخطأ أينما عاش: الصفحة الرئيسية، والقسم، واللغة الأخرى، والتطبيق، والمعاينة المشارَكة، والإشعار، والنشرة. الرسالة المرسلة لا تُستعاد، بل نُتبعها بتصحيح. واحتفظ بتاريخ النسخ، ولا تحذف العنوان الإلكتروني.` },
        { q: 'بعد كم مقال نطلب الاشتراك؟', a: `يتوقف ذلك على قرّائك، لا على قاعدة. في مثالنا المركّب، سبعة من كل عشرة لا يقرؤون إلا مقالاً واحداً في الشهر: والجدار عند أول مقال يخاطب غرباء. ومع 3 مقالات مجانية، يصل إلى الحد 1,200 قارئ من 10,000. فعُدّ أولاً المقالات التي يقرؤها كل شخص عندك، ثم اختر، وغيّر إن لزم.` },
        { q: 'كيف أظهر في أخبار Google؟', a: `لا أحد يستطيع ضمان ذلك. تقول صفحة المساعدة إن Google قد تعثر على موقع أثناء تصفحها العادي للويب، وإن المحتوى المؤهل ليس مضموناً له ترتيب جيد. وما تستطيع تحضيره: تواريخ واضحة وكتّاب معروفون، وخريطة موقع إخبارية فيها مقالات اليومين الأخيرين، ووصف المقال للآلات، ونصوص مفيدة.` },
        { q: 'هل يمكن نشر مقالات كتبها الذكاء الاصطناعي؟', a: `يستطيع الذكاء الاصطناعي أن يحوّل الصوت إلى نص، ويقترح عنواناً قصيراً، ويترجم مسودة، ويعثر على مقال قديم. ويستطيع أيضاً أن يختلق معلومة بثقة كبيرة. لذلك يتحقق إنسان من كل معلومة ويوقّع، ويعرف القرّاء أي مساعدة استُعملت. وتوصي Google أيضاً بتحقق بشري قبل النشر. فالذكاء الاصطناعي الذي ينشر وحده هيئة تحرير ليس فيها أحد.` },
        { q: 'ما الذي يجب التصريح به لفتح موقع إخباري في الجزائر؟', a: `اطرح السؤال على الجهة المختصة وعلى محامٍ، قبل أن تفتح. فالقواعد تتوقف على ما تنشره وعلى من تكون، وقد تتغيّر. وهذه الصفحة لا تلخّص أياً منها، عن قصد. وموقع وزارة الاتصال مذكور أعلاه. ولا تستطيع شركة برمجيات أن تجيب مكان هؤلاء.` },
        { q: 'علامَ تتوقف ميزانية جريدة إلكترونية؟', a: `على عدد أنواع النصوص ومساراتها، واللغات، والأرشيف الذي يجب نقله، وأسوأ يوم يجب الصمود فيه، ووجود تطبيق أو عدمه، والاشتراكات وما يجب ربطه. وأداة موجودة مضبوطة جيداً تطلب أقل من بناء جديد. ولا يستطيع أحد أن يجيب بجدّ من غير نطاق مكتوب. اطلبه، على أن تكون الخطوة الأولى مقالاً حقيقياً.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'الموقع الذي لا يعرف إلا «النشر» مدوّنة فيها ناس أكثر.' },
      { after: 12, text: 'يجب أن يكون نشر التصحيح أسرع من نشر المقال.' },
      { after: 18, text: 'الملصق في الشارع يدلّ على الباب. وليس هو البيت.' },
    ],
    cta: { eyebrow: 'هيئة تحريرك وأسوأ أيامك', title: 'أين ما زال آخر خطأ لك مكتوباً؟', body: 'خذ مقالاً صُحّح الشهر الماضي، وابحث عن الرقم القديم في الأماكن الثمانية. أرسل إلينا ما وجدته، مع اللغات وعدد من ينشرون. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/creer-une-application-radio-algerie-2027-web-radio-podcast-direct-reecoute-grille/', kind: 'راديو', name: 'تطبيق راديو: بث مباشر وإعادة استماع وبودكاست' },
      { href: '/journaux-algeriens-en-ligne/', kind: 'قائمة موثقة', name: 'الجرائد الجزائرية على الإنترنت: المواقع واللغات و PDF' },
      { href: L.wp, kind: 'اختيار', name: 'WordPress أو Shopify أو على المقاس' },
      { href: L.refonte, kind: 'إعادة تصميم', name: 'تجديد الموقع من غير خسارة Google' },
      { href: L.notif, kind: 'إشعارات', name: 'أي قناة لأي رسالة' },
      { href: L.bilingue, kind: 'لغات', name: 'تطبيق بالعربية والفرنسية' },
      { href: L.recherche, kind: 'بحث', name: 'العثور على نص رغم الأخطاء' },
      { href: L.maintenance, kind: 'صيانة', name: 'ما يُفعل كل شهر' },
    ] },
  },
};

const KEYWORDS = "créer un journal en ligne, créer un magazine en ligne, créer un site d'actualité, créer un site d'information, application journal en ligne, application presse, site de presse, journal électronique, presse en ligne Algérie, create an online newspaper, create an online magazine, news website, online magazine, news app, news website Algeria, إنشاء جريدة إلكترونية, إنشاء مجلة إلكترونية, إنشاء موقع إخباري, تصميم موقع إخباري, تطبيق أخبار, جريدة إلكترونية في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
