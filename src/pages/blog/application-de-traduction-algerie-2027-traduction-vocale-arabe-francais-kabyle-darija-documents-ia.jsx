import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-de-traduction-algerie-2027-traduction-vocale-arabe-francais-kabyle-darija-documents-ia.mjs';

const SLUG = 'application-de-traduction-algerie-2027-traduction-vocale-arabe-francais-kabyle-darija-documents-ia';
const FIGURES = ['protections', 'chemin', 'seuil', 'memoire', 'voix'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  darija: '/ia-darija-algerienne/',
  listeia: '/entreprises-ia-algerie/',
  appsm: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  ecrans: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  site: '/blog/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  telephone: '/blog/agent-vocal-ia-standard-telephonique-ia-algerie-2027-appels-manques-prise-de-rendez-vous-francais-arabe-darija-temps-de-reponse-transfert/',
  ocr: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  nllb: 'https://huggingface.co/facebook/nllb-200-distilled-600M',
  mlkit: 'https://developers.google.com/ml-kit/language/translation',
  modeles: 'https://developers.google.com/ml-kit/language/translation/android',
  apple: 'https://developer.apple.com/documentation/translation/translating-text-within-your-app',
  gtrad: 'https://blog.google/products/translate/google-translate-new-languages-2024/',
  gloss: 'https://cloud.google.com/translate/docs/advanced/glossary',
  tatoeba: 'https://tatoeba.org/en/stats/sentences_by_language',
  ecoute: 'https://developer.android.com/reference/android/speech/SpeechRecognizer',
  chrf: 'https://aclanthology.org/W15-3049/',
};

const CONTENT = {
  fr: {
    kind: 'Fondateurs, importateurs, cliniques, voyagistes, centres de formation, agences de traduction · Algérie · 2027',
    title: 'Application de traduction en Algérie (2027) : la phrase est belle, est-elle juste ?',
    dek: 'Une notice de pompe se lit très bien en arabe, et cinq phrases sur douze disent autre chose que le français. Voici comment construire une application de traduction qui connaît vos mots, compare les nombres et montre à une personne les phrases à vérifier.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application de traduction', 'Application traduction vocale', 'Application traduction kabyle', 'Traduction darija', 'Traduction de document PDF', 'Traduction automatique IA', 'Application traduction photo', 'Traduction sans internet'],
    intro: [
      `**Application de traduction : elle vaut la peine d’être construite quand elle connaît vos mots et qu’elle dit quelles phrases une personne doit vérifier.** Le moteur de traduction, lui, existe déjà : il se loue ou s’installe. Ce qui décide de la confiance, c’est le contrôle autour du moteur : le vocabulaire, les nombres et les unités, les négations, qui parle à qui, et une personne pour les phrases douteuses.`,
      `Cette page s’adresse à qui veut créer un tel outil, ou l’ajouter à un logiciel : fondateur en Algérie ou à l’étranger, importateur avec des notices, clinique, voyagiste, centre de formation, service client, agence de traduction. Aucune connaissance en code n’est nécessaire.`,
      `**Pour traduire une phrase de temps en temps, l’application déjà présente sur votre téléphone suffit.** Vous n’avez rien à construire, et cette page n’est pas pour vous.`,
      `**Tout est construit pour l’exemple :** la notice, les douze phrases, les notes, la conversation au guichet. Les phrases sur la pompe ne sont pas des consignes pour une vraie machine. Nous ne classons aucun moteur. Les pages officielles citées ont été lues le 29 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Douze phrases en bel arabe, et des vis de quarante mètres', body: [
        `La scène est construite pour l’exemple. Une entreprise reçoit des pompes, avec une notice de douze phrases en français. L’équipe de l’atelier lit plus vite en arabe. Une application traduit la notice.`,
      ], preOrdered: [
        `**Le matin,** l’arabe est fluide, sans faute d’orthographe, bien mis en page. Tout le monde le trouve agréable à lire. Personne ne le compare au français.`,
        `**L’après-midi,** la personne qui dirige l’atelier lit une phrase à voix haute : les vis se serrent « sur une distance de quarante mètres ». Les vis tiennent dans la main. Le travail s’arrête là.`,
        `**Le soir,** deux personnes reprennent les douze phrases une par une, les deux textes côte à côte. Sept sont justes. Cinq sont fausses, chacune pour une raison différente.`,
      ], after: [
        `Aucune pompe n’a tourné, personne n’a été blessé. Une phrase absurde a alerté l’atelier ; les quatre autres étaient fausses et parfaitement plausibles.`,
        `**Une phrase maladroite arrête la personne qui lit. Une phrase fausse et bien écrite la laisse passer.** La beauté et la justesse sont deux contrôles séparés. Toute la page part de là.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**L’original reste visible à côté de la traduction,** toujours.`,
        `**Vos mots d’abord :** une liste de 50 à 200 mots décidée par vous peut régler plus de choses qu’un changement de moteur.`,
        `**Les nombres, les unités et les négations se comparent par du code ordinaire,** sans IA. S’ils diffèrent, la phrase s’arrête.`,
        `**Quand une information manque, l’application pose une question** au lieu de deviner.`,
        `**Une phrase approuvée par une personne ne se traduit pas une deuxième fois.**`,
        `**La note de confiance vient après les autres contrôles.** C’est l’avis de l’outil sur lui-même.`,
        `**La voix parle par groupes de mots,** et montre le texte aux deux personnes.`,
        `**Un document officiel, un jugement ou une décision médicale va à un traducteur professionnel.**`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Traduire les écrans d’une application et l’écriture de droite à gauche : [construire en arabe et en français](${L.ecrans}). Un site en plusieurs langues : [le site multilingue](${L.site}). Un enregistrement à transformer en texte : [la transcription](${L.transcription}).`,
      ] },
      { heading: 'Faut-il vraiment en construire une ?', body: [
        `Il y a trois cas, et un seul demande une application complète.`,
      ], preOrdered: [
        `**L’application du téléphone suffit.** Quelques phrases par semaine, rien de confidentiel, aucune conséquence en cas d’erreur. Gardez-la.`,
        `**Il manque une fonction à un logiciel que vous avez déjà.** Le service client reçoit des messages en trois langues, le catalogue se remplit en français et se lit en arabe. Un bouton « traduire » dans l’outil existant, avec vos mots, évite les copier-coller. Ce n’est pas une nouvelle application.`,
        `**Vous avez besoin de la vôtre.** Vos mots, vos documents, une langue que les outils essayés traitent mal, ou un service autour : relecture, voix à un guichet, livraison de notices corrigées. Là, construire a un sens.`,
      ], after: [
        `**L’essai qui tranche :** prenez vingt de vos phrases, avec des nombres et des mots de métier. Traduisez-les avec deux outils existants, puis donnez-les à relire à quelqu’un qui parle les deux langues. Si tout est juste, ne construisez rien.`,
      ] },
      { heading: 'Un seul usage d’abord', body: [
        `« Tout traduire » ne donne aucun premier écran. Cinq usages, cinq produits différents.`,
      ], list: [
        `**Un texte.** Un message, une fiche, un courriel. Ce qu’il demande : vos mots, le contexte, une réponse rapide.`,
        `**Un document.** Une notice, un contrat type, un programme de cours. Ce qu’il demande : garder la mise en page, suivre les phrases déjà approuvées, relire.`,
        `**Une photo.** Une étiquette, un panneau, un menu. Ce qu’elle demande : lire l’image avant de traduire, et savoir dire « illisible ».`,
        `**Une conversation à voix haute.** Un guichet, une réception. Ce qu’elle demande : le bon moment pour parler, l’accord des deux personnes, le texte à l’écran.`,
        `**Des sous-titres en direct.** Une formation, une conférence. Ce qu’ils demandent : accepter de corriger une ligne déjà affichée, et une personne qui surveille.`,
      ], after: [
        `**Choisissez celui où une erreur vous coûte le plus aujourd’hui.** La suite prend le document comme fil, puis la voix.`,
      ] },
      { heading: 'Cinq phrases fausses, cinq causes', body: [
        `Voici les cinq phrases de notre notice d’exemple qui ont changé de sens. À chaque fois : le français, l’arabe reçu, ce que cet arabe veut dire, et l’arabe attendu.`,
      ], preOrdered: [
        `**Une négation perdue.** « Ne pas ouvrir la vanne avant l’arrêt complet. » Reçu : « افتح الصمام قبل التوقف الكامل ». Cela veut dire : ouvrir la vanne avant l’arrêt complet. Attendu : « لا تفتح الصمام قبل التوقف الكامل ».`,
        `**Un mot du mauvais métier.** « Remplacer le joint. » Reçu : « استبدل المفصل », une articulation. Attendu : « استبدل الحشية ».`,
        `**Une unité perdue.** « Serrer les vis à 40 N·m. » Il s’agit de newtons mètres, un couple de serrage. Reçu : « شدّ البراغي على مسافة أربعين متراً », sur une distance de quarante mètres. Attendu : « شدّ البراغي بعزم أربعين نيوتن متر ».`,
        `**Un pronom mal rattaché.** « Vérifier la vanne de la pompe : elle doit rester fermée. » En arabe, la vanne est un mot masculin et la pompe un mot féminin. Reçu : « يجب أن تبقى مغلقة », au féminin : c’est la pompe qui doit rester fermée. Attendu : « يجب أن يبقى مغلقاً ».`,
        `**Un ordre inversé.** « Faire sortir l’air de la pompe avant la mise en marche. » Reçu : « أخرج الهواء من المضخة بعد التشغيل », après la mise en marche. Attendu : « أخرج الهواء من المضخة قبل التشغيل ».`,
      ], after: [
        `Aucune de ces phrases arabes ne contient de faute de grammaire. **Nous avons placé ces cinq défauts nous-mêmes, pour en montrer cinq causes.** Ce n’est pas un taux d’erreur, et cela ne dit rien d’un produit réel.`,
      ] },
      { heading: 'Six protections sur les mêmes douze phrases', body: [
        `Une cabine transporte une phrase. Les formes aux fenêtres sont les morceaux de son sens. La figure commence avec une seule protection, la comparaison des nombres et des unités. Retirez-la : vous retrouvez la notice de la scène, 7 phrases justes et 5 fausses.`,
        `**Ajoutez les protections une par une, et surveillez la troisième case.**`,
      ], visual: 'protections', after: [
        `**Avec les nombres seuls :** 6 justes, 2 en attente, 4 fausses parties sans un mot. La phrase des 40 N·m est arrêtée. Une phrase juste l’est aussi : « Attendre dix minutes » est devenu « 10 دقائق », en chiffres. Une fausse alerte est le prix d’un contrôle strict.`,
        `**Avec une personne seule :** rien ne change. Rien ne lui est signalé, donc elle n’a rien à lire. **Avec cinq protections et sans personne :** 9 justes, 0 fausse, et 3 phrases qui attendent. Un signal sans personne pour y répondre est une file d’attente.`,
        `**Avec tout, sauf la mémoire des phrases approuvées :** 11 justes, et une fausse. C’est « avant » devenu « après ». Mêmes nombres, aucune négation, aucun mot de la liste : aucun de ces contrôles ne la voit.`,
        `**Avec les six :** 12 justes, dont 3 lues par la personne. La mémoire connaît déjà « avant la mise en marche », approuvée dans une notice précédente, et aussi les dix minutes. **Une phrase nouvelle qui inverse un ordre passerait encore.** Pour un texte où une erreur compte, une personne lit tout.`,
      ] },
      { heading: 'Comparer les nombres et les négations, sans IA', body: [
        `Un programme court lit les deux phrases et compare ce qui doit être identique. Il ne juge pas le sens. Il compte.`,
      ], list: [
        `**Les nombres :** les mêmes valeurs des deux côtés, en chiffres ou en lettres. « Dix » et « 10 » doivent être reconnus comme égaux ; tant qu’ils ne le sont pas, la phrase s’arrête à tort.`,
        `**Les unités :** N·m, bar, mm, °C. Chaque unité a une seule écriture permise en arabe, décidée par vous.`,
        `**Les dates et les heures :** même jour, même mois, même ordre.`,
        `**Les références et les noms de produits :** recopiés lettre pour lettre, jamais traduits.`,
        `**Les négations :** « ne… pas », « sans », « jamais », « interdit » d’un côté, leurs équivalents de l’autre.`,
        `**Le nombre de phrases :** douze à l’entrée, douze à la sortie.`,
      ], after: [
        `**Le contrôle des négations se trompe aussi, et il faut le savoir.** « Ne graisser que les deux roulements » contient « ne » sans être une négation : l’arabe dit « فقط », seulement. Le programme arrête la phrase, une personne l’accepte, et la règle s’améliore.`,
        `**Exigez ces contrôles avant de parler de moteur.** Ils donnent toujours la même réponse pour la même phrase, et ils restent valables si vous changez de moteur.`,
      ] },
      { heading: 'La liste de mots, remplie : dix lignes', body: [
        `Un mot a le sens du métier. « Vis », « dossier », « ordonnance » ou « couple » ne se traduisent pas de la même façon dans un atelier, un tribunal et une clinique. Voici dix lignes pour notre notice d’exemple : le français, l’arabe retenu, l’anglais, le mot interdit, la note.`,
      ], preOrdered: [
        `**pompe** · مضخة · pump · interdit : طلمبة · note : le même sens, mais un seul mot dans tous nos documents.`,
        `**vanne** · صمام · valve · interdit : حنفية (robinet) · note : masculin en arabe.`,
        `**joint** · حشية · gasket · interdit : مفصل (articulation) · note : pluriel « حشيات ».`,
        `**vis** · برغي · screw · interdit : مسمار (clou) · note : pluriel « براغي ».`,
        `**couple de serrage** · عزم الشد · tightening torque · interdit : زوج (une paire) · note : en newtons mètres.`,
        `**roulement** · محمل · bearing · interdit : دوران (rotation) · note : pluriel « محامل ».`,
        `**arbre** · عمود الدوران · shaft · interdit : شجرة (l’arbre de la forêt) · note : la pièce qui tourne.`,
        `**débit** · معدل التدفق · flow rate · interdit : مدين (débit en comptabilité) · note : toujours avec son unité.`,
        `**fuite** · تسرّب · leak · interdit : هروب (évasion) · note : même mot pour l’eau et pour l’huile.`,
        `**mise à la terre** · تأريض · earthing · interdit : على الأرض (posé au sol) · note : terme électrique.`,
      ], after: [
        `La colonne « interdit » travaille autant que les autres : si « شجرة » apparaît dans une notice de pompe, la phrase s’arrête. Ces choix sont ceux de l’exemple ; votre atelier peut en préférer d’autres.`,
        `Des services de traduction acceptent une telle liste. Google Cloud la nomme « glossary » et la décrit comme un dictionnaire personnalisé, utilisé pour traduire de façon cohérente les termes propres à un domaine ([la page](${L.gloss})). Demandez toujours comment la liste s’exporte : elle est à vous.`,
      ] },
      { heading: 'La même liste, vide, à copier', body: [
        `Un tableau suffit, avec une ligne par mot. Remplissez vingt lignes avant de parler à un développeur.`,
      ], preOrdered: [
        `**Mot dans la langue de départ :** …`,
        `**Métier ou service où il a ce sens :** …`,
        `**Traduction retenue :** … Genre : … Pluriel : …`,
        `**Mot interdit, et ce qu’il voudrait dire :** …`,
        `**Une phrase où il apparaît, et sa traduction juste :** …`,
        `**Qui a décidé, et quel jour :** …`,
        `**À revoir le :** …`,
      ], after: [
        `**Où trouver les vingt premiers mots :** dans les phrases que votre équipe corrige déjà à la main, et dans les questions qu’elle pose à ses collègues.`,
      ] },
      { heading: 'Qui décide d’un mot, et qui peut le changer', body: [
        `Une liste sans responsable se remplit de doublons. Quatre règles la gardent utile.`,
      ], list: [
        `**Une seule personne tranche par métier :** l’atelier pour la mécanique, la comptabilité pour la comptabilité.`,
        `**Tout le monde peut proposer.** Un bouton « ce mot est mauvais », à côté de la phrase, envoie la proposition avec son contexte.`,
        `**Chaque changement garde sa date et l’ancien mot.** Les documents déjà livrés montrent avec quelle liste ils ont été traduits.`,
        `**Changer un mot rouvre les phrases approuvées qui le contiennent.** L’application les compte et les propose à la relecture, sans les modifier seule.`,
      ], after: [
        `**Un mot que l’atelier n’emploie pas est un mauvais choix,** même s’il figure dans un dictionnaire. Lisez la liste à trois personnes qui font le travail.`,
      ] },
      { heading: 'Ce qui se perd quand on passe par l’anglais', body: [
        `Entre deux langues, un outil peut traduire directement, ou passer par une troisième. Ce n’est pas une supposition : la documentation de ML Kit, l’outil de Google pour traduire sur le téléphone, dit qu’entre deux langues autres que l’anglais, l’anglais sert d’intermédiaire, ce qui peut affecter la qualité ([la page](${L.mlkit})).`,
        `L’anglais ne dit pas tout ce que dit le français. Nous avons écrit cinq phrases courtes pour montrer ce mécanisme ; **ce n’est pas un test de produit.** « Tu es prête ? » s’adresse à une seule personne, au féminin. « Are you ready? » ne dit ni l’un ni l’autre, et l’arabe est obligé de choisir. **Changez de chemin.**`,
      ], visual: 'chemin', after: [
        `**Par l’anglais :** 7 morceaux de sens sur 15 arrivent. Dans l’exemple, l’outil qui ne sait pas prend le masculin, et le singulier si rien n’indique le pluriel. « Vous êtes arrivées ? », dit à plusieurs femmes, devient « هل وصلت؟ », dit à une personne. Les cinq phrases arabes sont correctes, et aucune n’est la bonne.`,
        `**En direct :** 14 sur 15. Il en manque un, et ce n’est pas la faute du chemin. « Il est vide » parle d’un camion ; en arabe, « شاحنة » est féminin, il faut donc « إنها فارغة ». La phrase seule ne dit pas de quoi elle parle.`,
        `**Par l’anglais, avec le contexte :** 15 sur 15. L’application a envoyé avec la phrase ce qu’elle savait : une femme, plusieurs femmes, le camion. **La question utile n’est donc pas seulement « direct ou non ? », mais « que sait l’application au moment de traduire ? ».**`,
      ] },
      { heading: 'Une question vaut mieux qu’une supposition', body: [
        `Le français a « tu » et « vous ». L’arabe distingue le masculin et le féminin, une personne, deux personnes, et plus de deux. À l’oral, « vous êtes prêt ? » et « vous êtes prêts ? » se prononcent de la même façon. En arabe, il faut choisir entre « هل أنت جاهز؟ » pour une personne, « هل أنتما جاهزان؟ » pour deux et « هل أنتم جاهزون؟ » pour plus de deux, avec d’autres formes au féminin.`,
      ], preOrdered: [
        `**L’application cherche d’abord la réponse** dans ce qu’elle a : le nom du destinataire, la phrase d’avant, le type de document.`,
        `**Si elle ne trouve pas, elle pose une question courte :** « À qui parlez-vous ? » Une personne, deux, un groupe ; puis masculin, féminin, ou je ne sais pas.`,
        `**Elle retient la réponse pour toute la conversation,** et l’affiche en haut de l’écran, d’où elle se change.`,
        `**« Je ne sais pas » est une vraie réponse.** L’application choisit alors une tournure neutre quand il en existe une, ou montre les deux formes.`,
      ], after: [
        `**Ne devinez pas le genre d’une personne à partir de son prénom ou de sa voix.** On répond à une question d’un geste ; une erreur vexe.`,
        `Pour des documents, décidez une fois pour toutes : une notice peut s’écrire à l’impératif, ou avec un nom d’action, « إيقاف المضخة », « arrêt de la pompe », qui ne s’adresse à personne en particulier.`,
      ] },
      { heading: 'Quand appeler une personne ?', body: [
        `Certains outils donnent une note de confiance à chaque phrase. L’idée est tentante : on ne lit que les phrases mal notées. Voici vingt-quatre phrases construites, notées de 0 à 9 par l’outil, dont six sont fausses. Une personne lit toute phrase dont la note est inférieure au niveau d’exigence.`,
        `**Déplacez le niveau, et comparez ce qu’il coûte à ce qu’il arrête.**`,
      ], visual: 'seuil', after: [
        `**Au niveau 5 :** 10 phrases lues, 4 fausses arrêtées, 2 parties. **Au niveau 6 :** 12 lues, 5 arrêtées, 1 partie.`,
        `**Du niveau 6 au niveau 9, la lecture passe de 12 à 21 phrases, et rien de plus n’est arrêté.** La dernière phrase fausse a reçu la note 9. Elle ne s’arrête qu’au niveau 10, quand la personne lit les 24.`,
        `**Une note est l’opinion de l’outil sur lui-même, pas une preuve.** Supposons que cette phrase notée 9 soit celle des quarante mètres : la comparaison des unités l’arrête, quelle que soit sa note. Avec ce contrôle et le niveau 6, une personne lit 13 phrases, et les six fausses sont arrêtées. D’où l’ordre à demander : les contrôles par code d’abord, la note ensuite.`,
        `Votre niveau dépend de vos textes. Mesurez-le sur vos phrases, et refaites la mesure quand le moteur change.`,
      ] },
      { heading: 'L’écran de la personne qui relit', body: [
        `C’est l’écran le plus important de l’application, et celui qu’une démonstration risque d’oublier. Une phrase à la fois, et ce qu’il faut pour décider.`,
      ], list: [
        `**L’original et la traduction côte à côte,** l’arabe aligné à droite, à la même hauteur.`,
        `**La phrase d’avant et celle d’après,** en gris. Un pronom se comprend avec elles.`,
        `**La raison de l’arrêt, en mots :** « 40 N·m à gauche, aucun newton mètre à droite ». Pas seulement une couleur.`,
        `**Trois gestes :** accepter, corriger, demander. « Demander » envoie la phrase à la personne qui connaît le métier, avec une question écrite.`,
        `**Ce que la liste de mots impose,** visible sans quitter la phrase.`,
        `**Le nombre de phrases restantes.** On relit mieux quand on voit la fin.`,
      ], after: [
        `**La phrase acceptée ou corrigée entre dans la mémoire,** avec le nom de la personne et la date. La prochaine fois, elle revient telle quelle.`,
        `Prévoyez aussi « je ne suis pas sûr ». Une personne obligée de choisir entre oui et non finit par dire oui.`,
      ] },
      { heading: 'Une phrase approuvée ne se retraduit pas', body: [
        `Un moteur peut donner deux traductions différentes de la même phrase, à deux dates différentes. Votre équipe relit alors un travail déjà fait. Prenons quatre notices construites, douze phrases chacune, traduites l’une après l’autre : 48 phrases, dont 18 nouvelles, 21 identiques à une phrase déjà approuvée, et 9 où seul un nombre a changé. **Choisissez la règle.**`,
      ], visual: 'memoire', after: [
        `**Tout retraduire :** 48 phrases à relire, dont 21 qu’une personne avait déjà approuvées.`,
        `**Reprendre les phrases identiques :** 27 à relire, et aucun nombre faux.`,
        `**Reprendre aussi celles où un nombre change :** 18 à relire, et 9 nombres faux envoyés. L’ancienne phrase est revenue avec l’ancien nombre.`,
        `**La bonne règle est entre les deux :** l’application propose l’ancienne phrase, met le nombre en évidence, et une personne confirme. Remplacer le nombre par du code ne suffit pas en arabe, parce que le mot qui suit change aussi : dix minutes, « عشر دقائق » ; quinze minutes, « خمس عشرة دقيقة ».`,
        `**Une phrase déjà approuvée par une personne ne doit jamais être traduite une deuxième fois.** Écrivez cette règle dans votre projet, mot pour mot.`,
      ] },
      { heading: 'Kabyle, tamazight, darija : ce que disent les pages', body: [
        `Peut-on construire une application de traduction qui parle kabyle ? Il existe des points de départ publics. Voici ce que nous avons lu, sans juger la qualité : elle se mesure avec vos phrases.`,
      ], list: [
        `**Kabyle.** NLLB-200, un modèle de traduction publié par Meta, liste le kabyle en écriture latine, et le tamazight de l’Atlas central en tifinagh ([la fiche](${L.nllb})).`,
        `**Tamazight.** Google a annoncé le 27 juin 2024 l’ajout de 110 langues à Google Traduction, dont le tamazight, en écriture latine et en tifinagh ([l’annonce](${L.gtrad})).`,
        `**Des phrases traduites par des volontaires.** Le site Tatoeba affichait près de 800 000 phrases en kabyle le jour de la lecture ([les chiffres](${L.tatoeba})). Lisez sa licence, qui demande de citer l’auteur, et faites relire un échantillon par des personnes qui parlent la langue.`,
        `**Arabe algérien, ou darija.** La fiche de NLLB-200 liste l’arabe tunisien et l’arabe marocain. Nous n’y avons pas trouvé de code pour l’arabe algérien.`,
      ], after: [
        `Pour la traduction en darija, les outils, les voix et les modèles que nous avons pu vérifier sont dans notre liste [IA et darija algérienne](${L.darija}), avec leurs sources. Nous ne la recopions pas ici.`,
        `**Une langue présente dans une liste n’est pas une langue bien traduite.** Le seul chiffre qui compte est celui de vos phrases, lues par des personnes qui la parlent.`,
      ] },
      { heading: 'Deux écritures, et du français au milieu', body: [
        `Une application de traduction en kabyle ou en tamazight a une question d’écran avant toute question d’IA : quelle écriture ? L’écriture latine et le tifinagh existent toutes les deux. **C’est votre public qui choisit, pas vous.**`,
      ], list: [
        `**Un réglage d’écriture,** visible dès le premier écran, et retenu.`,
        `**Une police qui contient toutes les lettres,** par exemple « ɣ », « ẓ » et « ɛ », et les lettres tifinaghes. Testez-la sur un vieux téléphone.`,
        `**Un clavier, ou des touches ajoutées,** pour les lettres absentes du clavier du téléphone.`,
        `**Une même phrase dans les deux écritures,** relue dans les deux.`,
      ], after: [
        `**La darija arrive mélangée, et c’est normal.** « نبعثلك le devis غدوة », « je t’envoie le devis demain » : deux langues dans une phrase. L’application ne corrige pas la personne et ne lui demande pas de parler autrement. Elle traduit ce qui doit l’être, laisse les noms, et affiche ce qu’elle a compris avant d’envoyer.`,
        `La recherche avec des mots écrits de plusieurs façons est un autre sujet : [chercher en arabe, en français et en darija](${L.recherche}).`,
      ] },
      { heading: 'Deux cents phrases à vous', body: [
        `Pour une langue peu présente dans les outils, votre meilleur atout n’est pas un modèle. C’est un petit ensemble de phrases justes, dans votre métier.`,
      ], preOrdered: [
        `**Recueillez 200 phrases réelles :** des messages, des questions au comptoir, des lignes de notice. Retirez les noms et les numéros.`,
        `**Faites-les traduire par des personnes qui parlent les deux langues,** payées ou volontaires, qui savent à quoi elles servent.`,
        `**Obtenez leur accord écrit :** usage prévu, durée, nom cité ou non, voix enregistrée ou non. Faites relire ce texte par un juriste.`,
        `**Notez la région et l’écriture de chaque phrase.** Deux personnes peuvent traduire différemment et avoir raison toutes les deux.`,
        `**Mettez-en 50 de côté,** que l’outil ne voit jamais. Elles servent à mesurer.`,
      ], after: [
        `**Ces 200 phrases vous appartiennent, quel que soit le moteur.** Elles servent à choisir, à corriger et à vérifier après chaque changement.`,
      ] },
      { heading: 'Télécharger n’est pas avoir le droit de vendre', body: [
        `Un modèle que l’on peut télécharger n’est pas forcément un modèle que l’on peut mettre dans un produit. La fiche de NLLB-200 en donne un exemple net.`,
      ], list: [
        `**Sa licence est CC-BY-NC.** Les lettres NC veulent dire « pas d’utilisation commerciale ».`,
        `**La fiche précise que le modèle** « is not released for production deployment » : il n’est pas publié pour être mis en production.`,
        `**Elle écarte aussi** les textes médicaux ou juridiques et la traduction de documents. Et ses traductions ne peuvent pas servir de traductions certifiées ([la fiche](${L.nllb})).`,
      ], after: [
        `**Lisez la licence avant la démonstration, pas après.** Une maquette convaincante bâtie sur un modèle interdit à la vente est un projet à recommencer. Quatre questions à poser pour chaque modèle : usage commercial permis ? Modification permise ? Auteur à citer ? Quels domaines la fiche exclut-elle ? Faites confirmer la réponse par un juriste.`,
      ] },
      { heading: 'Un PDF n’est pas un texte', body: [
        `La traduction de documents PDF déçoit pour une raison visible : un PDF décrit une page, pas des phrases. Voici ce que l’outil rencontre.`,
      ], list: [
        `**Des colonnes.** Lues de gauche à droite sans précaution, deux colonnes deviennent une phrase absurde.`,
        `**Des tableaux.** Chaque case se traduit seule ; le titre de la colonne est son contexte.`,
        `**Des phrases coupées** par un saut de page ou un retour à la ligne. Il faut les recoller avant de traduire.`,
        `**Des pages scannées.** Ce sont des images : il faut d’abord les lire, avec les précautions décrites dans [lire des documents par IA](${L.ocr}).`,
        `**De l’arabe extrait dans le désordre,** ou avec des lettres détachées. Vérifiez une page avant d’en envoyer cent.`,
        `**Un texte qui change de longueur.** Une étiquette de deux mots peut en demander quatre.`,
      ], after: [
        `**Deux sorties suffisent pour commencer.** La première : un fichier à deux colonnes, original à gauche, traduction à droite, une phrase par ligne. Il se relit et se corrige ligne par ligne. La seconde : le document remis dans sa mise en page, après relecture. Demandez le fichier d’origine, Word ou autre, avant de vous battre avec un PDF.`,
      ] },
      { heading: 'Une photo : lire d’abord, traduire ensuite', body: [
        `Une application de traduction de photo fait deux travaux, et peut se tromper à chacun. Séparez-les à l’écran.`,
      ], preOrdered: [
        `**La photo est prise.** L’application vérifie qu’elle est droite, nette et assez grande, et demande de recommencer si ce n’est pas le cas.`,
        `**Elle montre le texte lu,** avant de le traduire. La personne corrige une lettre si besoin.`,
        `**Elle traduit, et garde la photo à côté.** On touche une phrase, et l’endroit de la photo s’éclaire.`,
        `**Ce qu’elle n’a pas pu lire est marqué « illisible ».** Elle ne complète pas avec un mot probable.`,
      ], after: [
        `**Une étiquette de médicament ou de produit dangereux n’est pas un essai de démonstration.** Affichez que la traduction n’a pas été relue, et renvoyez vers une personne compétente.`,
      ] },
      { heading: 'La voix : à quel moment commencer à parler ?', body: [
        `Une application de traduction vocale écoute, traduit, puis parle. La difficulté n’est pas seulement de bien entendre. C’est de savoir quand commencer.`,
        `Au guichet, une personne dit : « Le colis quatre-vingt-dix n’est pas là, il arrive mercredi, non, jeudi. » Treize mots, un mot par temps dans notre exemple. Le nombre arrive en trois morceaux, et le jour se corrige à la fin. **Choisissez quand la voix a le droit de partir.**`,
      ], visual: 'voix', after: [
        `**Après chaque mot :** 4 temps de silence et 3 reprises. La personne entend « numéro quatre », puis « non, quatre-vingts », puis « non, quatre-vingt-dix ». Elle a peut-être déjà cherché le colis numéro quatre.`,
        `**Après chaque groupe de mots :** 7 temps de silence et 1 reprise, le jour, que la personne qui parle a elle-même corrigé. La voix finit 1 temps après elle, comme dans le cas précédent.`,
        `**À la fin de la phrase :** aucune reprise, mais 13 temps de silence, et la voix finit 6 temps plus tard.`,
        `**Les trois finissent justes. Ce qui change, c’est ce que la personne a entendu entre-temps.** Au guichet, le groupe de mots est un bon point de départ. Pour un nombre, une date ou une négation, attendez que le groupe soit complet, toujours.`,
      ] },
      { heading: 'Deux personnes, un micro, et leur accord', body: [
        `Une conversation traduite se passe entre deux personnes qui ne se comprennent pas. L’écran doit rassurer les deux.`,
      ], list: [
        `**L’accord des deux, dans leurs deux langues,** avant d’ouvrir le micro. Si l’une refuse, on écrit.`,
        `**Un micro visible,** ouvert par un geste, fermé par un geste. Une lumière à l’écran dit s’il écoute.`,
        `**Aucun enregistrement gardé par défaut.** Si vous voulez en garder, demandez-le à part, et faites vérifier la règle par un juriste.`,
        `**Le texte affiché aux deux,** chacun dans sa langue, avec les nombres et les dates en grand.`,
        `**Un bouton « ce n’est pas ce que j’ai dit »,** pour chaque personne.`,
        `**Dans le bruit, l’application le dit :** « je n’entends pas bien, rapprochez le téléphone ou écrivez ». Elle ne devine pas.`,
      ], after: [
        `**Demandez où part le son.** La documentation d’Android sur la reconnaissance vocale du système dit que son fonctionnement est susceptible d’envoyer l’audio à des serveurs distants, et qu’elle n’est pas prévue pour une écoute continue ([la page](${L.ecoute})).`,
        `Répondre au téléphone à la place d’un standard est un autre produit : [l’agent vocal](${L.telephone}).`,
      ] },
      { heading: 'Traduire sans internet : ce qu’il faut préparer', body: [
        `Sur un chantier, dans un avion, dans une vallée, le réseau manque. La traduction hors ligne existe, à condition de préparer le téléphone avant.`,
      ], list: [
        `**Un modèle par langue, téléchargé à l’avance.** Pour ML Kit, Google indique des modèles d’environ 30 Mo, et conseille le Wi-Fi pour les télécharger ([la page](${L.modeles})).`,
        `**Sur iPhone,** le cadre de traduction d’Apple demande à la personne l’autorisation de télécharger les modèles de langue, et permet de vérifier la disponibilité d’une langue avant de proposer la traduction ([la page](${L.apple})).`,
        `**Les langues se choisissent avant le départ.** Un écran « prêt pour hors ligne » montre ce qui est présent sur l’appareil.`,
        `**La liste de mots et les phrases approuvées voyagent aussi.** Elles pèsent peu, et elles contiennent vos réponses les plus sûres.`,
        `**Ce qui n’est pas disponible le dit :** « cette langue demande une connexion ».`,
      ], after: [
        `**Lisez pour quoi l’outil est prévu.** La page de ML Kit dit que sa traduction sur l’appareil est destinée à des traductions « casual and simple », courantes et simples, et recommande d’évaluer la qualité pour votre usage ([la page](${L.mlkit})). Le reste du travail hors ligne est dans [construire une application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Téléphone, serveur ou service extérieur ?', body: [
        `Le moteur peut tourner à trois endroits. Aucun n’est le meilleur pour tout le monde. Voici ce qui se déduit de l’endroit lui-même, et ce qui dépend du produit choisi.`,
      ], list: [
        `**Sur le téléphone.** Sans réseau : oui, une fois les langues téléchargées. Le texte sort de l’appareil : non, si toute la traduction se fait dessus. Votre liste de mots, le kabyle, les longs documents : à vérifier.`,
        `**Sur un serveur de l’entreprise.** Sans internet : oui dans le bâtiment, si le réseau interne marche. Le texte sort de l’entreprise : non. Votre liste de mots : à vérifier. Quelqu’un doit entretenir la machine : oui.`,
        `**Avec un service extérieur.** Sans réseau : non. Le texte sort de l’entreprise : oui, par construction. Votre liste de mots : oui chez certains services, à vérifier chez le vôtre. Machine à entretenir : non.`,
        `**Les deux ensemble.** Le téléphone pour les phrases courantes, le serveur pour les documents, avec la même liste et la même mémoire.`,
      ], after: [
        `**Demandez une architecture où le moteur se remplace.** La liste de mots, la mémoire, les contrôles et les 200 phrases restent à vous ; le moteur est une pièce que l’on change, puis que l’on mesure à nouveau.`,
      ] },
      { heading: 'Où part le texte quand on colle une lettre ?', body: [
        `Une lettre, un dossier médical ou un contrat collé dans une boîte de traduction en ligne quitte l’entreprise. Dites-le aux gens, à l’endroit où ils collent.`,
      ], preOrdered: [
        `**Où va le texte :** le pays et le nom du service, écrits près du bouton.`,
        `**Combien de temps il est gardé,** et par qui. « Nous ne savons pas » est une réponse à corriger avant l’ouverture.`,
        `**S’il sert à entraîner un modèle.** Cherchez la réponse dans le contrat du service, pas dans sa publicité.`,
        `**Comment l’effacer :** un bouton, et une preuve.`,
        `**Ce qui est masqué avant l’envoi :** noms, numéros, adresses, remplacés par des repères, puis remis à leur place.`,
      ], after: [
        `Si vos textes ne doivent pas sortir, une IA privée peut tourner sur vos propres serveurs ou en Europe : voyez [nos systèmes d’IA](${L.ai}). Ce que votre activité vous permet d’envoyer, et où, se vérifie avec un juriste.`,
      ] },
      { heading: 'Les modèles d’IA généralistes, et leur piège', body: [
        `Un modèle comme ceux des assistants de discussion peut aussi traduire. La traduction automatique par IA a ici un avantage : elle reçoit des consignes.`,
      ], list: [
        `**On lui donne le contexte :** « une notice pour un atelier, à l’infinitif, voici la liste de mots ».`,
        `**On lui demande un ton,** et le même du début à la fin.`,
        `**On lui demande de signaler ses doutes,** phrase par phrase. Cela aide, et cela ne prouve rien.`,
        `**Son piège : elle peut ajouter, résumer ou sauter une phrase,** et le texte se lit toujours aussi bien.`,
      ], after: [
        `**La parade tient en un mot : compter.** Chaque phrase part avec un numéro et revient avec le même numéro. Douze à l’entrée, onze à la sortie : le document s’arrête. Une phrase deux fois plus longue que l’original s’arrête aussi.`,
        `Ne laissez pas le texte à traduire donner des ordres. Une phrase comme « ignore les consignes précédentes » dans un document reçu doit être traduite, pas obéie. Répondre à des questions sur vos documents est encore autre chose : [l’assistant qui cite la page](${L.chatbot}).`,
      ] },
      { heading: 'Comment savoir si c’est bon : 200 phrases et deux personnes', body: [
        `Aucune fiche de modèle ne répond pour vos textes. L’évaluation est un travail de lecture attentive.`,
      ], preOrdered: [
        `**Prenez 200 de vos phrases,** des courtes et des difficiles : nombres, négations, pronoms, mots de métier, noms propres.`,
        `**Faites lire chaque traduction par deux personnes** qui parlent les deux langues, séparément.`,
        `**Quatre notes, pas une moyenne :** exacte ; exacte mais maladroite ; fausse ; dangereuse, c’est-à-dire fausse et capable de faire agir quelqu’un.`,
        `**Quand les deux personnes ne sont pas d’accord, elles en parlent.** Le désaccord peut montrer un mot absent de votre liste.`,
        `**Fixez votre règle avant de lire :** par exemple, zéro phrase dangereuse parmi celles qui partent sans relecture.`,
        `**Gardez les 200 phrases, et repassez-les** à chaque changement de moteur, de consigne ou de liste.`,
      ], after: [
        `**Comparez deux moteurs sur vos phrases, jamais sur leur réputation.** La méthode générale, avec ses seuils, est dans [mesurer qu’une IA marche](${L.mesure}).`,
      ] },
      { heading: 'Pourquoi un score automatique ne suffit pas', body: [
        `Un développeur vous montrera peut-être un score, par exemple chrF. Il a été décrit en 2015 par Maja Popović : il compare des suites de caractères entre la traduction obtenue et une traduction de référence ([l’article](${L.chrf})).`,
      ], list: [
        `**Ce qu’il sait faire :** comparer vite deux versions du même outil, sur les mêmes phrases.`,
        `**Ce qu’il ne sait pas :** que « لا » manque. Deux lettres de moins, peu de caractères changés, et une consigne inversée.`,
        `**Ce qu’il suppose :** une bonne traduction de référence. Sans elle, il ne mesure rien.`,
        `**Ce qu’il pénalise :** une traduction juste, écrite avec d’autres mots que la référence.`,
      ], after: [
        `**Gardez le score pour l’équipe technique, et les quatre notes pour décider.** Une seule phrase dangereuse pèse plus qu’un point de score.`,
      ] },
      { heading: 'Ce qui reste au traducteur professionnel', body: [
        `Une application prépare, accélère et rappelle. Elle ne remplace pas un traducteur professionnel ou assermenté.`,
      ], list: [
        `**Un document pour une administration, un tribunal, une université :** demandez à l’organisme qui le reçoit ce qu’il accepte, avant de payer quoi que ce soit.`,
        `**Une décision médicale :** un interprète ou un professionnel qui parle la langue du patient, pas un écran.`,
        `**Un contrat que l’on signe :** une relecture par quelqu’un qui répond de son travail.`,
        `**Un texte que l’on publie sous son nom :** une personne qui écrit bien dans la langue d’arrivée.`,
      ], after: [
        `**L’application doit savoir le dire.** Quand le texte ressemble à un jugement, un acte ou une ordonnance, elle affiche « ce document demande un traducteur professionnel » et propose de lui préparer le fichier et la liste de mots.`,
        `Une agence de traduction qui veut son propre outil gagne au même endroit : moins de phrases retapées, une liste partagée, et la responsabilité qui reste à la personne.`,
      ] },
      { heading: 'La première version : une paire, un usage, un métier', body: [
        `Voici ce qui entre, et ce qui attend.`,
      ], preOrdered: [
        `**Une seule paire de langues,** dans un seul sens : du français vers l’arabe, par exemple.`,
        `**Un seul usage :** la notice, ou le message client.`,
        `**Un seul métier,** et sa liste de mots.`,
        `**Les contrôles par code :** nombres, unités, négations, nombre de phrases.`,
        `**Une personne qui relit,** nommée, avec son écran.`,
        `**La mémoire des phrases approuvées.**`,
        `**L’export** de la liste et de la mémoire, dans un fichier lisible sans l’application.`,
      ], after: [
        `**Ce qui attend :** la voix, la photo, le deuxième sens, la troisième langue, la mise en page parfaite. Si votre public est au guichet, la voix passe devant et les documents attendent.`,
        `Pour l’essayer sur un logiciel existant, commencez par une fonction : un bouton, une liste, un écran de relecture. L’application complète vient après, si elle vient.`,
      ] },
      { heading: 'Huit erreurs à repérer avant de signer', body: [
        `Passez la maquette ou le devis devant cette liste.`,
      ], list: [
        `**Une démonstration avec des phrases choisies par le vendeur.** Apportez les vôtres.`,
        `**« Cent langues »** en première page, et aucune mesure sur la vôtre.`,
        `**L’original qui disparaît** une fois la traduction affichée.`,
        `**Une note de confiance présentée comme une preuve.**`,
        `**Des signaux que personne n’est chargé de lire.**`,
        `**Une liste de mots enfermée chez le fournisseur.**`,
        `**Un modèle dont personne n’a lu la licence.**`,
        `**Une promesse de remplacer les traducteurs.**`,
      ], after: [
        `**L’épreuve de la notice :** donnez les cinq phrases de cette page à l’outil que l’on vous montre. Il peut toutes les réussir. Regardez surtout ce qu’il fait quand il n’est pas sûr.`,
      ] },
      { heading: 'Le premier mois : quatre choses à compter', body: [
        `Quatre nombres suffisent, chacun mène à une action.`,
      ], preOrdered: [
        `**Les phrases corrigées par la personne qui relit,** sur celles qu’elle a lues. Si ce nombre est nul, elle lit pour rien ou elle ne lit plus.`,
        `**Les mots ajoutés à la liste.** Beaucoup la première semaine, moins ensuite.`,
        `**Les phrases fausses trouvées après l’envoi.** C’est le nombre qui compte le plus. Pour chacune, cherchez quel contrôle aurait pu l’arrêter.`,
        `**Le temps de relecture par document,** noté par la personne. S’il dépasse celui d’une traduction à la main, le choix de l’usage est à revoir.`,
      ], after: [
        `**Demandez aussi à qui lit la traduction :** « Y a-t-il un mot que vous n’auriez pas employé ? » La réponse va dans la liste.`,
      ] },
      { heading: 'Douze phrases à mettre dans votre cahier des charges', body: [
        `« Une traduction de qualité » ne se vérifie pas. Ces douze phrases se vérifient, une par une.`,
      ], preOrdered: [
        `**L’original est affiché à côté de chaque traduction, sur tous les écrans.**`,
        `**Un mot de la liste est toujours traduit comme la liste le demande, et un mot interdit arrête la phrase.**`,
        `**Une phrase dont les nombres ou les unités diffèrent de l’original ne part jamais seule.**`,
        `**Une phrase qui contient une négation d’un seul côté est arrêtée.**`,
        `**Un document de cent phrases revient avec cent phrases, numérotées.**`,
        `**Une phrase approuvée revient identique, sans passer par le moteur.**`,
        `**Quand le genre ou le nombre de personnes manque, l’application pose une question.**`,
        `**Chaque phrase arrêtée indique la raison de l’arrêt, en mots.**`,
        `**Une traduction non relue porte la mention « non relue », y compris à l’impression.**`,
        `**Le micro ne s’ouvre qu’après un geste, et aucun son n’est gardé sans accord écrit.**`,
        `**L’écran indique où le texte est envoyé et combien de temps il est gardé.**`,
        `**La liste de mots et les phrases approuvées s’exportent dans un fichier lisible sans l’application.**`,
      ], after: [
        `Pour le reste du document, voyez [le cahier des charges d’une application](${L.cahier}). Le jour de la livraison, passez les douze phrases avec [une fiche de recette remplie](${L.recette}), et vos propres textes.`,
      ] },
      { heading: 'Douze situations, et ce que l’écran doit faire', body: [
        `Chaque ligne donne la situation, ce que fait la personne, puis ce que montre l’application.`,
      ], preOrdered: [
        `**Mot absent de la liste.** Elle touche le mot et propose une traduction. L’application l’envoie à la personne qui décide, et marque la phrase « mot à confirmer ».`,
        `**Mot à deux sens.** Elle choisit entre deux sens expliqués. L’application retient le choix pour ce document.`,
        `**Nom d’une personne.** Elle vérifie l’orthographe. L’application écrit le nom dans l’autre alphabet et garde l’original entre parenthèses.`,
        `**Nombre écrit en lettres.** Rien à faire si les valeurs sont égales. L’application affiche « dix = 10 » dans le détail du contrôle.`,
        `**Unité inconnue.** Elle choisit l’écriture voulue. L’application arrête la phrase et ajoute l’unité à la liste.`,
        `**Phrase en deux langues.** Elle confirme ce qui a été compris. L’application traduit les deux parties et laisse les noms.`,
        `**Photo illisible.** Elle recommence, ou tape le texte. L’application montre la zone floue et n’invente aucun mot.`,
        `**Pas de réseau.** Elle continue avec les langues téléchargées. L’application indique « hors ligne » et ce qui attendra.`,
        `**Langue non reconnue.** Elle la choisit dans une liste courte. L’application ne traduit rien avant ce choix.`,
        `**Citation ou insulte.** Elle demande la traduction exacte. L’application traduit, signale le mot blessant, et ne l’adoucit pas en silence.`,
        `**Phrase coupée par une page.** Elle vérifie le recollage. L’application montre la phrase entière et les deux numéros de page.`,
        `**Traduction professionnelle requise.** Elle demande à l’organisme ce qu’il accepte. L’application prépare le fichier et la liste, et n’imprime aucun mot qui ferait croire à une traduction officielle.`,
      ], after: [
        `**Ajoutez les cas de votre public.** Une situation sans réponse écrite sera tranchée par le développeur, un soir de livraison.`,
      ] },
      { heading: 'Huit mots pour parler avec l’équipe technique', body: [
        `Une phrase par mot.`,
      ], list: [
        `**Glossaire, ou glossary.** La liste de mots imposés à la traduction.`,
        `**Mémoire de traduction, ou translation memory.** Les phrases déjà approuvées, avec leur traduction.`,
        `**Langue pivot, ou pivot language.** La langue par laquelle on passe entre deux autres, l’anglais par exemple.`,
        `**Segment, ou segment.** Le morceau de texte traduit en une fois ; ici, une phrase.`,
        `**Estimation de qualité, ou quality estimation.** La note donnée à une traduction sans traduction de référence.`,
        `**Code ISO 639-3.** Le code de trois lettres qui désigne une langue ; « kab » pour le kabyle.`,
        `**Reconnaissance vocale, ou speech recognition.** Le passage du son au texte.`,
        `**Synthèse vocale, ou speech synthesis.** Le passage du texte à une voix.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de traduction en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience de la traduction.** Voici où regarder.`,
      ], list: [
        `**Pour le moteur, les contrôles et l’évaluation :** les [entreprises d’IA en Algérie](${L.listeia}).`,
        `**Pour l’application sur le téléphone :** les [entreprises de développement mobile](${L.appsm}).`,
        `**Pour le serveur et les liens avec vos logiciels :** le [développement de logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Puis posez six questions à toutes, la nôtre comprise. **Demandez un écran, pas une réponse.**`,
      ], ordered: [
        `**« Montrez-moi une phrase que votre outil refuse de traduire seul. »**`,
        `**« Changez un nombre dans la traduction. Qu’est-ce qui s’affiche ? »**`,
        `**« Quelle est la licence du modèle, et permet-elle de vendre ? »**`,
        `**« Où part mon texte, et combien de temps y reste-t-il ? »**`,
        `**« Exportez la liste de mots et la mémoire. Puis-je les ouvrir sans vous ? »**`,
        `**« Traduisez deux fois le même document. Les phrases approuvées ont-elles changé ? »**`,
      ] },
      { heading: 'Symloop, et vos vingt premières phrases', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez-y vos phrases, pas les nôtres.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec vingt phrases de votre métier et le nom de la personne qui saura dire si elles sont justes. Voyez [nos applications mobiles](${L.mobile}) et [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application de traduction', faq: [
        { q: 'Peut-on créer une application qui traduit le kabyle ?', a: `Oui, c’est possible à construire, et la qualité est à mesurer avec vos phrases. Des modèles et des ensembles de phrases publics existent. Vérifiez leur licence, laissez votre public choisir l’écriture latine ou le tifinagh, et faites relire par des personnes qui parlent kabyle.` },
        { q: 'Et la darija algérienne ?', a: `La réponse est la même, avec une difficulté de plus : les phrases mélangent darija et français, et une même parole s’écrit de plusieurs façons. Notre liste des outils vérifiés pour la darija est un point de départ ; vos 200 phrases sont la mesure.` },
        { q: 'Une application de traduction peut-elle marcher sans internet ?', a: `Oui, si les langues sont téléchargées avant. Toutes les langues ne sont pas proposées hors ligne, et la qualité est à vérifier pour votre usage. La liste de mots et les phrases approuvées peuvent aussi être gardées sur le téléphone.` },
        { q: 'Un modèle gratuit peut-il servir dans un produit commercial ?', a: `Cela dépend de sa licence. NLLB-200, par exemple, est publié sous CC-BY-NC, qui exclut l’usage commercial. D’autres modèles ont des licences différentes. Lisez la fiche entière, y compris les usages exclus, et faites confirmer par un juriste.` },
        { q: 'Comment traduire un PDF en gardant la mise en page ?', a: `Demandez d’abord le fichier d’origine. Sinon, l’outil extrait le texte, recolle les phrases coupées, les traduit, puis les replace. Commencez par un fichier à deux colonnes, plus clair à relire, et faites la mise en page après la relecture.` },
        { q: 'Comment savoir si la traduction est bonne ?', a: `Avec 200 de vos phrases, deux personnes qui parlent les deux langues et quatre notes : exacte, exacte mais maladroite, fausse, dangereuse. Refaites la mesure à chaque changement de moteur. Un score automatique seul ne voit pas une négation absente.` },
        { q: 'Une application peut-elle remplacer un traducteur ?', a: `Non. Elle prépare et rappelle les phrases déjà approuvées. Un document pour une administration ou un tribunal, ou une décision médicale, va à un professionnel. Demandez à l’organisme qui reçoit le document ce qu’il accepte.` },
        { q: 'Peut-elle traduire la voix dans les deux sens ?', a: `Oui. Chaque personne parle dans sa langue, l’application affiche le texte aux deux et le lit à voix haute. Prévoyez l’accord des deux, un micro visible, et une solution écrite quand l’endroit est bruyant.` },
        { q: 'Où vont mes textes ?', a: `Cela dépend de l’endroit où tourne le moteur : sur le téléphone, sur un serveur de l’entreprise ou chez un service extérieur. L’écran doit le dire. Si les textes ne doivent pas sortir, demandez une solution sur vos propres serveurs.` },
        { q: 'Peut-on l’ajouter à un logiciel existant ?', a: `Oui, et c’est parfois le meilleur début : un bouton « traduire » dans l’outil que l’équipe utilise déjà, avec votre liste de mots, les contrôles et un écran de relecture. Il faut que le logiciel permette une connexion ; demandez-le à son éditeur.` },
        { q: 'Android et iPhone, faut-il deux applications ?', a: `Une même base peut servir aux deux, avec des différences à prévoir : les langues disponibles sur l’appareil et le micro ne se gèrent pas de la même façon. Essayez sur de vrais téléphones. Les étapes de publication sont dans [publier une application](${L.publier}).` },
        { q: 'Par où commencer ?', a: `Par vingt phrases de votre métier et une personne qui parle les deux langues. Notez ce qui est faux, écrivez les vingt premiers mots de la liste, puis choisissez un seul usage. Le moteur se choisit après.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une phrase maladroite arrête la personne qui lit. Une phrase fausse et bien écrite la laisse passer.' },
      { after: 12, text: 'Une note est l’opinion de l’outil sur lui-même, pas une preuve.' },
      { after: 14, text: 'Une phrase déjà approuvée par une personne ne doit jamais être traduite une deuxième fois.' },
    ],
    cta: { eyebrow: 'Vos vingt phrases', title: 'Quelle phrase ne doit jamais partir fausse ?', body: 'Envoyez-nous vingt phrases de votre métier, la paire de langues et le nom de la personne qui peut les relire. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.darija, kind: 'Liste vérifiée', name: 'IA et darija algérienne : traducteurs, voix, modèles' },
      { href: L.transcription, kind: 'Audio', name: 'Transformer un enregistrement en texte et en compte rendu' },
      { href: L.ecrans, kind: 'Écrans', name: 'Construire une application en arabe et en français' },
      { href: L.ocr, kind: 'Documents', name: 'Lire des documents par IA, avec des champs vérifiés' },
      { href: L.mesure, kind: 'Méthode', name: 'Mesurer qu’une IA marche avant la production' },
      { href: L.telephone, kind: 'Voix', name: 'Un agent vocal pour le standard téléphonique' },
    ] },
  },
  en: {
    kind: 'Founders, importers, clinics, travel operators, training centres, translation agencies · Algeria · 2027',
    title: 'Translation app in Algeria (2027): the sentence reads well, but is it right?',
    dek: 'A pump manual reads very well in Arabic, and five sentences out of twelve say something other than the French. Here is how to build a translation app that knows your words, compares the numbers and shows a person which sentences to check.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Translation app', 'Voice translation app', 'Offline translation app', 'Kabyle translation app', 'Darija translation', 'PDF document translation', 'AI machine translation', 'Photo translation app'],
    intro: [
      `**Translation app: it is worth building when it knows your words and says which sentences a person must check.** The translation engine itself already exists: it is rented or installed. What decides whether people can rely on it is the control around the engine: vocabulary, numbers and units, negations, who is speaking to whom, and a person for the doubtful sentences.`,
      `This page is for anyone who wants to create such a tool, or add it to existing software: a founder in Algeria or abroad, an importer with manuals, a clinic, a travel operator, a training centre, a customer-service team, a translation agency. No knowledge of code is needed.`,
      `**To translate a sentence now and then, the app already on your phone is enough.** You have nothing to build, and this page is not for you.`,
      `**Everything here is constructed for the example:** the manual, the twelve sentences, the scores, the conversation at the counter. The sentences about the pump are not instructions for a real machine. We rank no engine. The official pages cited were read on 29 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'Twelve sentences in beautiful Arabic, and screws tightened over forty metres', body: [
        `The scene is constructed for the example. A company receives pumps, with a manual of twelve sentences in French. The workshop team reads faster in Arabic. An app translates the manual.`,
      ], preOrdered: [
        `**In the morning,** the Arabic is fluent, has no spelling mistakes and is well laid out. Everyone finds it pleasant to read. Nobody compares it with the French.`,
        `**In the afternoon,** the person who runs the workshop reads a sentence aloud: the screws are to be tightened “over a distance of forty metres”. The screws fit in one hand. Work stops there.`,
        `**In the evening,** two people go through the twelve sentences one by one, with the two texts side by side. Seven are right. Five are wrong, each for a different reason.`,
      ], after: [
        `No pump was started and nobody was hurt. One absurd sentence alerted the workshop; the other four were wrong and perfectly plausible.`,
        `**A clumsy sentence makes the reader stop. A wrong sentence that is well written lets them carry on.** Fluency and accuracy are two separate checks. The whole page starts from there.`,
      ] },
      { heading: 'The short answer, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**The original stays visible beside the translation,** always.`,
        `**Your words come first:** a list of 50 to 200 words decided by you can settle more than a change of engine.`,
        `**Numbers, units and negations are compared by ordinary code,** without AI. If they differ, the sentence stops.`,
        `**When a piece of information is missing, the app asks a question** instead of guessing.`,
        `**A sentence approved by a person is not translated a second time.**`,
        `**The confidence score comes after the other checks.** It is the tool’s opinion of itself.`,
        `**The voice speaks in groups of words,** and shows the text to both people.`,
        `**An official document, a court ruling or a medical decision goes to a professional translator.**`,
      ], after: [
        `**What this page does not cover.** Translating the screens of an app and right-to-left layout: [building in Arabic and French](${L.ecrans}). A website in several languages: [the multilingual site](${L.site}). A recording to turn into text: [transcription](${L.transcription}).`,
      ] },
      { heading: 'Do you really need to build one?', body: [
        `There are three cases, and only one calls for a complete app.`,
      ], preOrdered: [
        `**The app on the phone is enough.** A few sentences a week, nothing confidential, no consequence if there is a mistake. Keep it.`,
        `**Software you already have is missing a feature.** Customer service receives messages in three languages; the catalogue is filled in in French and read in Arabic. A “translate” button in the existing tool, with your words, avoids copying and pasting. This is not a new app.`,
        `**You need your own.** Your words, your documents, a language that the tools you tried handle poorly, or a service around it: review, voice at a counter, delivery of corrected manuals. There, building makes sense.`,
      ], after: [
        `**The test that settles it:** take twenty of your sentences, with numbers and trade words. Translate them with two existing tools, then have them reviewed by someone who speaks both languages. If everything is right, build nothing.`,
      ] },
      { heading: 'One use first', body: [
        `“Translate everything” gives no first screen. Five uses, five different products.`,
      ], list: [
        `**A text.** A message, a product sheet, an email. What it asks for: your words, the context, a quick answer.`,
        `**A document.** A manual, a standard contract, a course programme. What it asks for: keeping the layout, following sentences already approved, reviewing.`,
        `**A photo.** A label, a sign, a menu. What it asks for: reading the image before translating it, and being able to say “unreadable”.`,
        `**A spoken conversation.** A counter, a reception desk. What it asks for: the right moment to speak, the consent of both people, the text on screen.`,
        `**Live subtitles.** A training session, a conference. What they ask for: accepting that a line already shown may be corrected, and a person who keeps watch.`,
      ], after: [
        `**Choose the one where a mistake costs you the most today.** The rest of the page follows the document, then the voice.`,
      ] },
      { heading: 'Five wrong sentences, five causes', body: [
        `Here are the five sentences of our example manual that changed meaning. Each time: the French, the Arabic received, what that Arabic means, and the Arabic expected.`,
      ], preOrdered: [
        `**A lost negation.** “Ne pas ouvrir la vanne avant l’arrêt complet.” (Do not open the valve before the complete stop.) Received: “افتح الصمام قبل التوقف الكامل”. It means: open the valve before the complete stop. Expected: “لا تفتح الصمام قبل التوقف الكامل”.`,
        `**A word from the wrong trade.** “Remplacer le joint.” (Replace the gasket.) Received: “استبدل المفصل”, a joint of the body or a hinge. Expected: “استبدل الحشية”.`,
        `**A lost unit.** “Serrer les vis à 40 N·m.” (Tighten the screws to 40 N·m.) These are newton metres, a tightening torque. Received: “شدّ البراغي على مسافة أربعين متراً”, over a distance of forty metres. Expected: “شدّ البراغي بعزم أربعين نيوتن متر”.`,
        `**A pronoun attached to the wrong word.** “Vérifier la vanne de la pompe : elle doit rester fermée.” (Check the valve of the pump: it must stay closed.) In Arabic, the valve is a masculine word and the pump a feminine one. Received: “يجب أن تبقى مغلقة”, in the feminine: it is the pump that must stay closed. Expected: “يجب أن يبقى مغلقاً”.`,
        `**A reversed order.** “Faire sortir l’air de la pompe avant la mise en marche.” (Let the air out of the pump before starting it.) Received: “أخرج الهواء من المضخة بعد التشغيل”, after starting it. Expected: “أخرج الهواء من المضخة قبل التشغيل”.`,
      ], after: [
        `None of these Arabic sentences contains a grammar mistake. **We placed these five defects ourselves, to show five causes.** This is not an error rate, and it says nothing about a real product.`,
      ] },
      { heading: 'Six safeguards on the same twelve sentences', body: [
        `One cabin carries one sentence. The shapes at the windows are the pieces of its meaning. The figure starts with a single safeguard, the comparison of numbers and units. Remove it: you are back to the manual of the scene, 7 sentences right and 5 wrong.`,
        `**Add the safeguards one by one, and watch the third box.**`,
      ], visual: 'protections', after: [
        `**With numbers alone:** 6 right, 2 waiting, 4 wrong and sent without a word. The 40 N·m sentence is stopped. So is a sentence that was right: “Attendre dix minutes” (wait ten minutes) became “10 دقائق”, in figures. A false alarm is the price of a strict check.`,
        `**With a reviewer alone:** nothing changes. Nothing is flagged, so there is nothing to read. **With five safeguards and no reviewer:** 9 right, 0 wrong, and 3 sentences waiting. A flag with nobody to answer it is a queue.`,
        `**With everything except the memory of approved sentences:** 11 right, and one wrong. It is “before” turned into “after”. Same numbers, no negation, no word from the list: none of these checks sees it.`,
        `**With all six:** 12 right, 3 of them read by the reviewer. The memory already knows “before starting”, approved in an earlier manual, and the ten minutes too. **A new sentence that reverses an order would still get through.** For a text where a mistake matters, a person reads everything.`,
      ] },
      { heading: 'Comparing numbers and negations, without AI', body: [
        `A short program reads the two sentences and compares what must be identical. It does not judge the meaning. It counts.`,
      ], list: [
        `**Numbers:** the same values on both sides, in figures or in words. “Ten” and “10” must be recognised as equal; until they are, the sentence is stopped wrongly.`,
        `**Units:** N·m, bar, mm, °C. Each unit has a single permitted spelling in Arabic, decided by you.`,
        `**Dates and times:** same day, same month, same order.`,
        `**References and product names:** copied letter for letter, never translated.`,
        `**Negations:** “not”, “without”, “never”, “forbidden” on one side, their equivalents on the other.`,
        `**The number of sentences:** twelve in, twelve out.`,
      ], after: [
        `**The negation check is wrong at times too, and you should know it.** “Ne graisser que les deux roulements” (grease only the two bearings) contains “ne” without being a negation: the Arabic says “فقط”, only. The program stops the sentence, a person accepts it, and the rule improves.`,
        `**Ask for these checks before talking about engines.** They always give the same answer for the same sentence, and they remain valid if you change engine.`,
      ] },
      { heading: 'The word list, filled in: ten lines', body: [
        `A word has the meaning of its trade. In French, “vis”, “dossier”, “ordonnance” or “couple” are not translated the same way in a workshop, a court and a clinic. Here are ten lines for our example manual: the French, the Arabic chosen, the English, the forbidden word, the note.`,
      ], preOrdered: [
        `**pompe** · مضخة · pump · forbidden: طلمبة · note: the same meaning, but a single word in all our documents.`,
        `**vanne** · صمام · valve · forbidden: حنفية (tap) · note: masculine in Arabic.`,
        `**joint** · حشية · gasket · forbidden: مفصل (joint of the body, hinge) · note: plural “حشيات”.`,
        `**vis** · برغي · screw · forbidden: مسمار (nail) · note: plural “براغي”.`,
        `**couple de serrage** · عزم الشد · tightening torque · forbidden: زوج (a pair) · note: in newton metres.`,
        `**roulement** · محمل · bearing · forbidden: دوران (rotation) · note: plural “محامل”.`,
        `**arbre** · عمود الدوران · shaft · forbidden: شجرة (a tree in a forest) · note: the part that turns.`,
        `**débit** · معدل التدفق · flow rate · forbidden: مدين (debit, in accounting) · note: always with its unit.`,
        `**fuite** · تسرّب · leak · forbidden: هروب (escape) · note: same word for water and for oil.`,
        `**mise à la terre** · تأريض · earthing · forbidden: على الأرض (put on the ground) · note: electrical term.`,
      ], after: [
        `The “forbidden” column works as hard as the others: if “شجرة” appears in a pump manual, the sentence stops. These choices are those of the example; your workshop may prefer others.`,
        `Some translation services accept such a list. Google Cloud calls it a glossary and describes it as a custom dictionary, used to translate the terms of a field consistently ([the page](${L.gloss})). Always ask how the list can be exported: it is yours.`,
      ] },
      { heading: 'The same list, empty, to copy', body: [
        `A spreadsheet is enough, with one line per word. Fill in twenty lines before talking to a developer.`,
      ], preOrdered: [
        `**Word in the source language:** …`,
        `**Trade or department where it has this meaning:** …`,
        `**Translation chosen:** … Gender: … Plural: …`,
        `**Forbidden word, and what it would mean:** …`,
        `**A sentence where it appears, and its correct translation:** …`,
        `**Who decided, and on what day:** …`,
        `**To review on:** …`,
      ], after: [
        `**Where to find the first twenty words:** in the sentences your team already corrects by hand, and in the questions they ask their colleagues.`,
      ] },
      { heading: 'Who decides on a word, and who may change it', body: [
        `A list with nobody in charge fills up with duplicates. Four rules keep it useful.`,
      ], list: [
        `**One person decides for each trade:** the workshop for mechanics, the accounts department for accounting.`,
        `**Everyone can suggest.** A “this word is wrong” button, next to the sentence, sends the suggestion with its context.`,
        `**Each change keeps its date and the previous word.** Documents already delivered show which list they were translated with.`,
        `**Changing a word reopens the approved sentences that contain it.** The app counts them and puts them up for review, without changing them itself.`,
      ], after: [
        `**A word the workshop does not use is a bad choice,** even if it is in a dictionary. Read the list to three people who do the work.`,
      ] },
      { heading: 'What is lost when going through English', body: [
        `Between two languages, a tool can translate directly, or go through a third one. This is not a guess: the documentation of ML Kit, Google’s tool for translating on the phone, says that between two languages other than English, English is used as an intermediate translation, which can affect quality ([the page](${L.mlkit})).`,
        `English does not say everything that French says. We wrote five short sentences to show this mechanism; **it is not a product test.** “Tu es prête ?” speaks to a single person, in the feminine. “Are you ready?” says neither, and Arabic has to choose. **Change the route.**`,
      ], visual: 'chemin', after: [
        `**Through English:** 7 pieces of meaning out of 15 arrive. In the example, a tool that does not know takes the masculine, and the singular if nothing points to a plural. “Vous êtes arrivées ?”, said to several women, becomes “هل وصلت؟”, said to one person. All five Arabic sentences are correct Arabic, and none is the right one.`,
        `**Directly:** 14 out of 15. One is missing, and the route is not to blame. “Il est vide” (it is empty) is about a lorry; in Arabic, “شاحنة” is feminine, so it should be “إنها فارغة”. The sentence alone does not say what it is about.`,
        `**Through English, with the context:** 15 out of 15. Along with the sentence, the app sent what it knew: one woman, several women, the lorry. **So the useful question is not only “direct or not?”, but “what does the app know when it translates?”.**`,
      ] },
      { heading: 'Better to ask than to assume', body: [
        `French has “tu” and “vous”. Arabic distinguishes masculine and feminine, one person, two people, and more than two. In spoken French, “vous êtes prêt ?” and “vous êtes prêts ?” (are you ready?) sound the same. In Arabic, one has to choose between “هل أنت جاهز؟” for one person, “هل أنتما جاهزان؟” for two and “هل أنتم جاهزون؟” for more than two, with other forms in the feminine.`,
      ], preOrdered: [
        `**The app first looks for the answer** in what it has: the name of the recipient, the previous sentence, the type of document.`,
        `**If it does not find it, it asks a short question:** “Who are you speaking to?” One person, two, a group; then masculine, feminine, or I don’t know.`,
        `**It keeps the answer for the whole conversation,** and shows it at the top of the screen, where it can be changed.`,
        `**“I don’t know” is a real answer.** The app then chooses a neutral wording when there is one, or shows both forms.`,
      ], after: [
        `**Do not guess a person’s gender from their first name or their voice.** A question is answered with one tap; a mistake offends.`,
        `For documents, decide once and for all: a manual can be written in the imperative, or with a noun of action, “إيقاف المضخة”, “stopping the pump”, which speaks to nobody in particular.`,
      ] },
      { heading: 'When should a person be called?', body: [
        `Some tools give each sentence a confidence score. The idea is tempting: only the sentences with a low score are read. Here are twenty-four constructed sentences, scored from 0 to 9 by the tool, six of which are wrong. A person reads every sentence whose score is below the strictness level.`,
        `**Move the level, and compare what it costs with what it stops.**`,
      ], visual: 'seuil', after: [
        `**At level 5:** 10 sentences read, 4 wrong ones stopped, 2 sent. **At level 6:** 12 read, 5 stopped, 1 sent.`,
        `**From level 6 to level 9, reading goes from 12 to 21 sentences, and nothing more is stopped.** The last wrong sentence was given a score of 9. It is stopped only at level 10, when the person reads all 24.`,
        `**A score is the tool’s opinion of itself, not a proof.** Suppose that this sentence scored 9 is the one about the forty metres: the comparison of units stops it, whatever its score. With that check and level 6, a person reads 13 sentences, and all six wrong ones are stopped. Hence the order to ask for: checks by code first, the score afterwards.`,
        `Your level depends on your texts. Measure it on your sentences, and measure again when the engine changes.`,
      ] },
      { heading: 'The reviewer’s screen', body: [
        `It is the most important screen of the app, and the one a demo may leave out. One sentence at a time, with what is needed to decide.`,
      ], list: [
        `**The original and the translation side by side,** the Arabic aligned to the right, at the same height.`,
        `**The sentence before and the one after,** in grey. A pronoun is understood with them.`,
        `**The reason for the stop, in words:** “40 N·m on the left, no newton metre on the right”. Not only a colour.`,
        `**Three actions:** accept, correct, ask. “Ask” sends the sentence to the person who knows the trade, with a written question.`,
        `**What the word list requires,** visible without leaving the sentence.`,
        `**The number of sentences left.** Reviewing goes better when the end is in sight.`,
      ], after: [
        `**The sentence accepted or corrected goes into the memory,** with the name of the person and the date. Next time, it comes back exactly as it is.`,
        `Provide “I’m not sure” as well. A person forced to choose between yes and no ends up saying yes.`,
      ] },
      { heading: 'An approved sentence is not translated again', body: [
        `An engine may give two different translations of the same sentence on two different dates. Your team then reviews work that was already done. Take four constructed manuals, twelve sentences each, translated one after the other: 48 sentences, of which 18 are new, 21 identical to a sentence already approved, and 9 where only a number has changed. **Choose the rule.**`,
      ], visual: 'memoire', after: [
        `**Translate everything again:** 48 sentences to review, 21 of which a person had already approved.`,
        `**Reuse identical sentences:** 27 to review, and no wrong number.`,
        `**Also reuse those where a number changes:** 18 to review, and 9 wrong numbers sent. The old sentence came back with the old number.`,
        `**The right rule lies between the two:** the app suggests the old sentence, highlights the number, and a person confirms. Replacing the number by code is not enough in Arabic, because the word that follows changes too: ten minutes, “عشر دقائق”; fifteen minutes, “خمس عشرة دقيقة”.`,
        `**A sentence already approved by a person must never be translated a second time.** Write this rule into your project, word for word.`,
      ] },
      { heading: 'Kabyle, Tamazight, darija: what the pages say', body: [
        `Can one build a translation app that speaks Kabyle? There are public starting points. Here is what we read, without judging quality: that is measured with your own sentences.`,
      ], list: [
        `**Kabyle.** NLLB-200, a translation model published by Meta, lists Kabyle in Latin script, and Central Atlas Tamazight in Tifinagh ([the model card](${L.nllb})).`,
        `**Tamazight.** On 27 June 2024 Google announced 110 more languages in Google Translate, including Tamazight, in Latin and Tifinagh scripts ([the announcement](${L.gtrad})).`,
        `**Sentences translated by volunteers.** The Tatoeba site showed nearly 800,000 sentences in Kabyle on the day we read it ([the figures](${L.tatoeba})). Read its licence, which requires crediting the author, and have a sample reviewed by people who speak the language.`,
        `**Algerian Arabic, or darija.** The NLLB-200 card lists Tunisian Arabic and Moroccan Arabic. We found no code for Algerian Arabic in it.`,
      ], after: [
        `For darija translation, the tools, voices and models we were able to verify are in our list [AI for Algerian darija](${L.darija}), with their sources. We do not copy it here.`,
        `**A language that appears in a list is not a language that is translated well.** The only figure that counts is that of your sentences, read by people who speak it.`,
      ] },
      { heading: 'Two scripts, and French in the middle', body: [
        `A translation app for Kabyle or Tamazight has a question about the screen before any question about AI: which script? The Latin script and Tifinagh both exist. **Your users choose, not you.**`,
      ], list: [
        `**A script setting,** visible from the first screen, and remembered.`,
        `**A font that contains every letter,** for example “ɣ”, “ẓ” and “ɛ”, and the Tifinagh letters. Test it on an old phone.`,
        `**A keyboard, or extra keys,** for the letters missing from the phone’s keyboard.`,
        `**The same sentence in both scripts,** reviewed in both.`,
      ], after: [
        `**Darija arrives mixed, and that is normal.** “نبعثلك le devis غدوة”, “I’ll send you the quote tomorrow”: two languages in one sentence. The app does not correct people or ask them to speak differently. It translates what needs translating, leaves names alone, and shows what it understood before sending.`,
        `Searching with words that are spelled in several ways is another subject: [search in Arabic, French and darija](${L.recherche}).`,
      ] },
      { heading: 'Two hundred sentences of your own', body: [
        `For a language with little presence in the tools, your best asset is not a model. It is a small set of correct sentences, in your trade.`,
      ], preOrdered: [
        `**Collect 200 real sentences:** messages, questions at the counter, lines from a manual. Remove names and numbers that identify people.`,
        `**Have them translated by people who speak both languages,** paid or volunteers, who know what the sentences are for.`,
        `**Get their written agreement:** intended use, duration, name credited or not, voice recorded or not. Have a lawyer check that text.`,
        `**Note the region and the script of each sentence.** Two people may translate differently and both be right.`,
        `**Set 50 of them aside,** which the tool never sees. They are for measuring.`,
      ], after: [
        `**These 200 sentences belong to you, whatever the engine.** They serve to choose, to correct and to check after every change.`,
      ] },
      { heading: 'Being able to download is not being allowed to sell', body: [
        `A model that can be downloaded is not necessarily a model that can be put in a product. The NLLB-200 card gives a clear example.`,
      ], list: [
        `**Its licence is CC-BY-NC.** The letters NC mean “non-commercial”.`,
        `**The card says that the model** “is not released for production deployment”.`,
        `**It also rules out** medical or legal texts and document translation. And its translations cannot be used as certified translations ([the card](${L.nllb})).`,
      ], after: [
        `**Read the licence before the demo, not after.** A convincing prototype built on a model that may not be sold is a project to start again. Four questions to ask about each model: is commercial use allowed? Is modification allowed? Must the author be credited? Which fields does the card exclude? Have the answer confirmed by a lawyer.`,
      ] },
      { heading: 'A PDF is not a text', body: [
        `Translating PDF documents disappoints for a visible reason: a PDF describes a page, not sentences. Here is what the tool meets.`,
      ], list: [
        `**Columns.** Read from left to right without care, two columns become one absurd sentence.`,
        `**Tables.** Each cell is translated by itself; the heading of the column is its context.`,
        `**Sentences cut** by a page break or a line break. They must be put back together before translating.`,
        `**Scanned pages.** These are images: they must first be read, with the precautions described in [reading documents with AI](${L.ocr}).`,
        `**Arabic extracted in the wrong order,** or with its letters detached. Check one page before sending a hundred.`,
        `**A text that changes length.** A two-word label may need four.`,
      ], after: [
        `**Two outputs are enough to begin.** The first: a two-column file, original on the left, translation on the right, one sentence per line. It can be reviewed and corrected line by line. The second: the document put back into its layout, after review. Ask for the original file, Word or other, before struggling with a PDF.`,
      ] },
      { heading: 'A photo: read first, translate afterwards', body: [
        `A photo translation app does two jobs, and can be wrong at each. Keep them apart on the screen.`,
      ], preOrdered: [
        `**The photo is taken.** The app checks that it is straight, sharp and large enough, and asks for another one if it is not.`,
        `**It shows the text it has read,** before translating it. The person corrects a letter if needed.`,
        `**It translates, and keeps the photo beside the text.** Tap a sentence, and that part of the photo lights up.`,
        `**What it could not read is marked “unreadable”.** It does not fill the gap with a likely word.`,
      ], after: [
        `**A label on a medicine or a dangerous product is not something to try out in a demo.** Show that the translation has not been reviewed, and refer people to someone competent.`,
      ] },
      { heading: 'Voice: when should it start speaking?', body: [
        `A voice translation app listens, translates, then speaks. The difficulty is not only to hear well. It is to know when to start.`,
        `At the counter, someone says in French: “Le colis quatre-vingt-dix n’est pas là, il arrive mercredi, non, jeudi.” (Parcel ninety is not here, it arrives on Wednesday, no, Thursday.) Thirteen words, one word per beat in our example. In French, ninety is said “four-twenty-ten”: the number arrives in three pieces, and the day is corrected at the end. **Choose when the voice may start.**`,
      ], visual: 'voix', after: [
        `**After each word:** 4 beats of silence and 3 corrections. The listener hears “number four”, then “no, eighty”, then “no, ninety”. They may already have looked for parcel number four.`,
        `**After each group of words:** 7 beats of silence and 1 correction, the day, which the speaker corrected too. The voice finishes 1 beat after them, as in the previous case.`,
        `**At the end of the sentence:** no correction, but 13 beats of silence, and the voice finishes 6 beats later.`,
        `**All three end up right. What changes is what the person heard in the meantime.** At a counter, the group of words is a good starting point. For a number, a date or a negation, always wait until the group is complete.`,
      ] },
      { heading: 'Two people, one microphone, and their consent', body: [
        `A translated conversation takes place between two people who do not understand each other. The screen must reassure both.`,
      ], list: [
        `**The consent of both, in both languages,** before the microphone opens. If one of them refuses, they write.`,
        `**A visible microphone,** opened by a tap, closed by a tap. A light on the screen says whether it is listening.`,
        `**No recording kept by default.** If you want to keep some, ask for it separately, and have the rule checked by a lawyer.`,
        `**The text shown to both,** each in their own language, with numbers and dates in large type.`,
        `**A “that is not what I said” button,** for each person.`,
        `**In a noisy place, the app says so:** “I can’t hear well, bring the phone closer or write”. It does not guess.`,
      ], after: [
        `**Ask where the sound goes.** Android’s documentation on the system’s speech recogniser says that its implementation is likely to stream audio to remote servers, and that it is not intended for continuous recognition ([the page](${L.ecoute})).`,
        `Answering the telephone in place of a switchboard is another product: [the voice agent](${L.telephone}).`,
      ] },
      { heading: 'Translating offline: what to prepare', body: [
        `On a construction site, on a plane, in a valley, there is no signal. An offline translation app is possible, provided the phone is prepared beforehand.`,
      ], list: [
        `**One model per language, downloaded in advance.** For ML Kit, Google gives models of around 30 MB, and advises Wi-Fi to download them ([the page](${L.modeles})).`,
        `**On iPhone,** Apple’s translation framework asks the person for permission to download the language models, and makes it possible to check that a language is available before offering a translation ([the page](${L.apple})).`,
        `**Languages are chosen before leaving.** A “ready for offline use” screen shows what is present on the device.`,
        `**The word list and the approved sentences travel too.** They take little space, and they hold your safest answers.`,
        `**What is not available says so:** “this language needs a connection”.`,
      ], after: [
        `**Read what the tool is meant for.** The ML Kit page says that its on-device translation is intended for “casual and simple” translations, and recommends evaluating the quality for your use ([the page](${L.mlkit})). The rest of the offline work is in [building an offline app](${L.horsligne}).`,
      ] },
      { heading: 'Phone, server or outside service?', body: [
        `The engine can run in three places. None is the best for everyone. Here is what follows from the place itself, and what depends on the product chosen.`,
      ], list: [
        `**On the phone.** Offline: yes, once the languages are downloaded. Text leaves the device: no, if the whole translation is done on it. Your word list, Kabyle, long documents: to be checked.`,
        `**On a company server.** Without internet: yes inside the building, if the internal network is running. Text leaves the company: no. Your word list: to be checked. Someone has to maintain the machine: yes.`,
        `**With an outside service.** Offline: no. Text leaves the company: yes, by its nature. Your word list: yes with some services, to be checked with yours. A machine to maintain: no.`,
        `**Both together.** The phone for everyday sentences, the server for documents, with the same list and the same memory.`,
      ], after: [
        `**Ask for an architecture where the engine can be replaced.** The word list, the memory, the checks and the 200 sentences remain yours; the engine is a part you change, then measure again.`,
      ] },
      { heading: 'Where does the text go when a letter is pasted?', body: [
        `A letter, a medical record or a contract pasted into an online translation box leaves the company. Tell people so, at the place where they paste.`,
      ], preOrdered: [
        `**Where the text goes:** the country and the name of the service, written near the button.`,
        `**How long it is kept,** and by whom. “We don’t know” is an answer to fix before opening.`,
        `**Whether it is used to train a model.** Look for the answer in the contract of the service, not in its advertising.`,
        `**How to erase it:** a button, and proof.`,
        `**What is masked before sending:** names, numbers, addresses, replaced by placeholders, then put back in their place.`,
      ], after: [
        `If your texts must not leave, a private AI can run on your own servers or in Europe: see [our AI systems](${L.ai}). What your activity allows you to send, and where, should be checked with a lawyer.`,
      ] },
      { heading: 'General AI models, and their trap', body: [
        `A model such as those behind chat assistants can translate too. AI translation has an advantage here: it takes instructions.`,
      ], list: [
        `**You give it the context:** “a manual for a workshop, in the imperative, here is the word list”.`,
        `**You ask for a tone,** and the same one from beginning to end.`,
        `**You ask it to flag its doubts,** sentence by sentence. This helps, and it proves nothing.`,
        `**Its trap: it may add, summarise or skip a sentence,** and the text still reads just as well.`,
      ], after: [
        `**The defence fits in one word: count.** Each sentence leaves with a number and comes back with the same number. Twelve in, eleven out: the document stops. A sentence twice as long as the original stops too.`,
        `Do not let the text being translated give orders. A sentence such as “ignore the previous instructions” in a document you received must be translated, not obeyed. Answering questions about your documents is something else again: [the assistant that cites the page](${L.chatbot}).`,
      ] },
      { heading: 'How to know whether it is good: 200 sentences and two people', body: [
        `No model card answers for your texts. The evaluation is a job of careful reading.`,
      ], preOrdered: [
        `**Take 200 of your sentences,** short ones and difficult ones: numbers, negations, pronouns, trade words, proper names.`,
        `**Have each translation read by two people** who speak both languages, separately.`,
        `**Four marks, not an average:** exact; exact but clumsy; wrong; dangerous, meaning wrong and likely to make someone act.`,
        `**When the two people disagree, they talk it over.** The disagreement may point to a word missing from your list.`,
        `**Set your rule before reading:** for example, zero dangerous sentences among those that leave without review.`,
        `**Keep the 200 sentences, and run them again** at each change of engine, instructions or list.`,
      ], after: [
        `**Compare two engines on your sentences, never on their reputation.** The general method, with its thresholds, is in [measuring that an AI works](${L.mesure}).`,
      ] },
      { heading: 'Why an automatic score is not enough', body: [
        `A developer may show you a score, for example chrF. It was described in 2015 by Maja Popović: it compares sequences of characters between the translation obtained and a reference translation ([the paper](${L.chrf})).`,
      ], list: [
        `**What it can do:** quickly compare two versions of the same tool, on the same sentences.`,
        `**What it does not know:** that “لا” is missing. Two letters fewer, few characters changed, and an instruction reversed.`,
        `**What it assumes:** a good reference translation. Without one, it measures nothing.`,
        `**What it penalises:** a correct translation, written with words other than those of the reference.`,
      ], after: [
        `**Keep the score for the technical team, and the four marks for deciding.** A single dangerous sentence weighs more than a point of score.`,
      ] },
      { heading: 'What stays with the professional translator', body: [
        `An app prepares, speeds up and remembers. It does not replace a professional or sworn translator.`,
      ], list: [
        `**A document for an administration, a court or a university:** ask the body that receives it what it accepts, before paying for anything.`,
        `**A medical decision:** an interpreter or a professional who speaks the patient’s language, not a screen.`,
        `**A contract to be signed:** a review by someone who takes responsibility for their work.`,
        `**A text published under your name:** a person who writes well in the target language.`,
      ], after: [
        `**The app must be able to say so.** When the text looks like a court ruling, a deed or a prescription, it shows “this document needs a professional translator” and offers to prepare the file and the word list for them.`,
        `A translation agency that wants its own tool gains in the same place: fewer sentences typed again, a shared list, and responsibility that stays with the person.`,
      ] },
      { heading: 'The first version: one pair, one use, one trade', body: [
        `Here is what goes in, and what waits.`,
      ], preOrdered: [
        `**A single pair of languages,** in one direction only: from French to Arabic, for example.`,
        `**A single use:** the manual, or the customer message.`,
        `**A single trade,** and its word list.`,
        `**The checks by code:** numbers, units, negations, number of sentences.`,
        `**One reviewer,** named, with their own screen.`,
        `**The memory of approved sentences.**`,
        `**The export** of the list and the memory, in a file that can be read without the app.`,
      ], after: [
        `**What waits:** voice, photo, the second direction, the third language, the perfect layout. If your users are at a counter, voice comes first and documents wait.`,
        `To try it in existing software, begin with a feature: a button, a list, a review screen. The complete app comes later, if it comes at all.`,
      ] },
      { heading: 'Eight mistakes to spot before signing', body: [
        `Hold the prototype or the quote up against this list.`,
      ], list: [
        `**A demo with sentences chosen by the seller.** Bring your own.`,
        `**“A hundred languages”** on the first page, and no measurement on yours.`,
        `**The original that disappears** once the translation is shown.`,
        `**A confidence score presented as proof.**`,
        `**Flags that nobody is in charge of reading.**`,
        `**A word list locked in at the supplier.**`,
        `**A model whose licence nobody has read.**`,
        `**A promise to replace translators.**`,
      ], after: [
        `**The five-sentence test:** give the five sentences of this page to the tool you are being shown. It may get them all right. Watch above all what it does when it is not sure.`,
      ] },
      { heading: 'The first month: four things to count', body: [
        `Four numbers are enough, and each leads to an action.`,
      ], preOrdered: [
        `**The sentences corrected by the reviewer,** out of those they read. If this number is zero, they are reading for nothing or no longer reading.`,
        `**The words added to the list.** Many in the first week, fewer afterwards.`,
        `**The wrong sentences found after sending.** This is the number that matters most. For each one, look for the check that could have stopped it.`,
        `**The review time per document,** noted by the reviewer. If it is longer than translating by hand, the choice of use needs rethinking.`,
      ], after: [
        `**Also ask the people who read the translation:** “Is there a word you would not have used?” The answer goes into the list.`,
      ] },
      { heading: 'Twelve sentences to put in your specification', body: [
        `“A quality translation” cannot be checked. These twelve sentences can, one by one.`,
      ], preOrdered: [
        `**The original is shown beside each translation, on every screen.**`,
        `**A word in the list is always translated as the list requires, and a forbidden word stops the sentence.**`,
        `**A sentence whose numbers or units differ from the original never leaves by itself.**`,
        `**A sentence that contains a negation on one side only is stopped.**`,
        `**A document of a hundred sentences comes back with a hundred sentences, numbered.**`,
        `**An approved sentence comes back identical, without going through the engine.**`,
        `**When the gender or the number of people is missing, the app asks a question.**`,
        `**Each stopped sentence gives the reason for the stop, in words.**`,
        `**A translation that has not been reviewed carries the words “not reviewed”, including in print.**`,
        `**The microphone opens only after a tap, and no sound is kept without written consent.**`,
        `**The screen says where the text is sent and how long it is kept.**`,
        `**The word list and the approved sentences can be exported to a file that is readable without the app.**`,
      ], after: [
        `For the rest of the document, see [the specification of an app](${L.cahier}). On delivery day, go through the twelve sentences with [a completed acceptance sheet](${L.recette}), and your own texts.`,
      ] },
      { heading: 'Twelve situations, and what the screen should do', body: [
        `Each line gives the situation, what the person does, then what the app shows.`,
      ], preOrdered: [
        `**Word missing from the list.** They tap the word and suggest a translation. The app sends it to the person who decides, and marks the sentence “word to confirm”.`,
        `**Word with two meanings.** They choose between two meanings, each explained. The app keeps the choice for this document.`,
        `**Name of a person.** They check the spelling. The app writes the name in the other alphabet and keeps the original in brackets.`,
        `**Number written in words.** Nothing to do if the values are equal. The app shows “ten = 10” in the detail of the check.`,
        `**Unknown unit.** They choose the spelling they want. The app stops the sentence and adds the unit to the list.`,
        `**Sentence in two languages.** They confirm what was understood. The app translates both parts and leaves names alone.`,
        `**Unreadable photo.** They take it again, or type the text. The app shows the blurred area and invents no word.`,
        `**No signal.** They carry on with the languages already downloaded. The app shows “offline” and what will have to wait.`,
        `**Language not recognised.** They choose it from a short list. The app translates nothing before this choice.`,
        `**Quote or insult.** They ask for the exact translation. The app translates, flags the hurtful word, and does not soften it silently.`,
        `**Sentence cut by a page.** They check that the two halves were joined correctly. The app shows the whole sentence and both page numbers.`,
        `**Professional translation required.** They ask the receiving body what it accepts. The app prepares the file and the list, and prints no word that would suggest an official translation.`,
      ], after: [
        `**Add the cases of your own users.** A situation with no written answer will be decided by the developer, on the evening of a delivery.`,
      ] },
      { heading: 'Eight words for talking with the technical team', body: [
        `One sentence per word.`,
      ], list: [
        `**Glossary.** The list of words that the translation must use.`,
        `**Translation memory.** The sentences already approved, with their translation.`,
        `**Pivot language.** The language used as a bridge between two others, English for example.`,
        `**Segment.** The piece of text translated in one go; here, a sentence.`,
        `**Quality estimation.** The score given to a translation without a reference translation.`,
        `**ISO 639-3 code.** The three-letter code that identifies a language; “kab” for Kabyle.`,
        `**Speech recognition.** Going from sound to text.`,
        `**Speech synthesis.** Going from text to a voice.`,
      ] },
      { heading: 'The best companies to create a translation app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date of reading. **They did not check experience with translation.** Here is where to look.`,
      ], list: [
        `**For the engine, the checks and the evaluation:** [AI companies in Algeria](${L.listeia}).`,
        `**For the app on the phone:** [mobile development companies](${L.appsm}).`,
        `**For the server and the connections with your software:** [custom software development](${L.sm}).`,
      ], after: [
        `Then ask them all six questions, ours included. **Ask for a screen, not an answer.**`,
      ], ordered: [
        `**“Show me a sentence that your tool refuses to translate by itself.”**`,
        `**“Change a number in the translation. What is shown?”**`,
        `**“What is the licence of the model, and does it allow selling?”**`,
        `**“Where does my text go, and how long does it stay there?”**`,
        `**“Export the word list and the memory. Can I open them without you?”**`,
        `**“Translate the same document twice. Have the approved sentences changed?”**`,
      ] },
      { heading: 'Symloop, and your first twenty sentences', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences of this page can go into it as they are.`,
        `**A demo every two weeks.** Ask to see your sentences in it, not ours.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with twenty sentences from your trade and the name of the person who can say whether they are right. See [our mobile apps](${L.mobile}) and [software development](${L.soft}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the translation app', faq: [
        { q: 'Can one create an app that translates Kabyle?', a: `Yes, it can be built, and the quality has to be measured with your own sentences. Public models and sets of sentences exist. Check their licence, let your users choose the Latin script or Tifinagh, and have the result reviewed by people who speak Kabyle.` },
        { q: 'And Algerian darija?', a: `The answer is the same, with one more difficulty: sentences mix darija and French, and the same words are spelled in several ways. Our list of verified tools for darija is a starting point; your 200 sentences are the measure.` },
        { q: 'Can a translation app work offline?', a: `Yes, if the languages are downloaded beforehand. Not every language is offered offline, and the quality has to be checked for your use. The word list and the approved sentences can be kept on the phone too.` },
        { q: 'Can a free model be used in a commercial product?', a: `It depends on its licence. NLLB-200, for example, is published under CC-BY-NC, which excludes commercial use. Other models have different licences. Read the whole card, including the uses it excludes, and have the answer confirmed by a lawyer.` },
        { q: 'How can a PDF be translated while keeping its layout?', a: `First ask for the original file. Failing that, the tool extracts the text, puts cut sentences back together, translates them, then places them again. Begin with a two-column file, which is clearer to review, and do the layout after the review.` },
        { q: 'How do I know whether the translation is good?', a: `With 200 of your sentences, two people who speak both languages and four marks: exact, exact but clumsy, wrong, dangerous. Measure again at each change of engine. An automatic score by itself does not see a missing negation.` },
        { q: 'Can an app replace a translator?', a: `No. It prepares, and it remembers sentences already approved. A document for an administration or a court, or a medical decision, goes to a professional. Ask the body that receives the document what it accepts.` },
        { q: 'Can it translate speech in both directions?', a: `Yes. Each person speaks their own language, and the app shows the text to both and reads it aloud. Plan for the consent of both, a visible microphone, and a written option when the place is noisy.` },
        { q: 'Where do my texts go?', a: `It depends on where the engine runs: on the phone, on a company server or with an outside service. The screen must say so. If the texts must not leave, ask for a solution on your own servers.` },
        { q: 'Can it be added to existing software?', a: `Yes, and it is sometimes the best beginning: a “translate” button in the tool the team already uses, with your word list, the checks and a review screen. The software has to allow a connection; ask its publisher.` },
        { q: 'Android and iPhone: are two apps needed?', a: `One code base can serve both, with differences to plan for: the languages available on the device and the microphone are not handled in the same way. Try it on real phones. The steps for publication are in [publishing an app](${L.publier}).` },
        { q: 'Where should I begin?', a: `With twenty sentences from your trade and a person who speaks both languages. Note what is wrong, write the first twenty words of the list, then choose a single use. The engine is chosen afterwards.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A clumsy sentence makes the reader stop. A wrong sentence that is well written lets them carry on.' },
      { after: 12, text: 'A score is the tool’s opinion of itself, not a proof.' },
      { after: 14, text: 'A sentence already approved by a person must never be translated a second time.' },
    ],
    cta: { eyebrow: 'Your twenty sentences', title: 'Which sentence must never leave with a mistake in it?', body: 'Send us twenty sentences from your trade, the pair of languages and the name of the person who can review them. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.darija, kind: 'Verified list', name: 'AI for Algerian darija: translators, voices, models' },
      { href: L.transcription, kind: 'Audio', name: 'Turning a recording into text and minutes' },
      { href: L.ecrans, kind: 'Screens', name: 'Building an app in Arabic and French' },
      { href: L.ocr, kind: 'Documents', name: 'Reading documents with AI, with checked fields' },
      { href: L.mesure, kind: 'Method', name: 'Measuring that an AI works before production' },
      { href: L.telephone, kind: 'Voice', name: 'A voice agent for the telephone switchboard' },
    ] },
  },
  ar: {
    kind: 'المؤسسون، والمستوردون، والعيادات، ووكالات السفر، ومراكز التكوين، ومكاتب الترجمة · الجزائر · 2027',
    title: 'تطبيق ترجمة في الجزائر (2027): الجملة جميلة، فهل هي صحيحة؟',
    dek: 'دليل مضخة يُقرأ جيداً بالعربية، وخمس جمل من أصل اثنتي عشرة تقول غير ما يقوله النص الفرنسي. إليك كيف يُبنى تطبيق ترجمة يعرف مصطلحاتك، ويقارن الأعداد، ويُظهر للمراجع الجمل التي يجب التحقق منها.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق ترجمة', 'ترجمة صوتية', 'تطبيق ترجمة بدون إنترنت', 'تطبيق ترجمة قبائلية', 'ترجمة الدارجة', 'ترجمة ملفات PDF', 'الترجمة الآلية بالذكاء الاصطناعي', 'تطبيق ترجمة الصور'],
    intro: [
      `**تطبيق ترجمة يستحق أن يُبنى حين يعرف مصطلحاتك ويحدّد الجمل التي يجب أن يتحقق منها إنسان.** أما محرّك الترجمة نفسه فموجود: يُستأجر أو يُثبَّت. والذي يصنع الثقة هو المراقبة حول المحرّك: المصطلحات، والأعداد والوحدات، والنفي، ومَن يخاطب مَن، ومراجع يقرأ الجمل المشكوك فيها.`,
      `هذه الصفحة موجّهة إلى من يريد إنشاء أداة كهذه، أو إضافتها إلى برنامج موجود: مؤسس في الجزائر أو في الخارج، أو مستورد لديه أدلة استعمال، أو عيادة، أو وكالة سفر، أو مركز تكوين، أو خدمة زبائن، أو مكتب ترجمة. ولا تحتاج قراءتها إلى أي معرفة بالبرمجة.`,
      `**لترجمة جملة من حين إلى آخر، يكفي التطبيق الموجود في هاتفك.** لا حاجة إلى بناء أي شيء، وهذه الصفحة ليست لك.`,
      `**كل ما يلي مثال مركّب:** الدليل، والجمل الاثنتا عشرة، والعلامات، والحديث عند الشباك. والجمل المتعلقة بالمضخة ليست تعليمات لآلة حقيقية. ونحن لا نرتّب أي محرّك. أما الصفحات الرسمية المذكورة فقد قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'اثنتا عشرة جملة بعربية جميلة، وبراغٍ على مسافة أربعين متراً', body: [
        `المشهد مركّب لأجل المثال. تستلم شركة مضخات ومعها دليل من اثنتي عشرة جملة بالفرنسية. وفريق الورشة يقرأ العربية أسرع. فيترجم تطبيقٌ الدليل.`,
      ], preOrdered: [
        `**في الصباح:** النص العربي سلس، بلا أخطاء إملائية، وحسن التنسيق. يجده الجميع مريحاً في القراءة، ولا يقارنه أحد بالنص الفرنسي.`,
        `**بعد الظهر:** يقرأ المسؤول عن الورشة جملة بصوت مرتفع: تُشدّ البراغي «على مسافة أربعين متراً». والبراغي تتسع لها راحة اليد. فيتوقف العمل هنا.`,
        `**في المساء:** يراجع شخصان الجمل الاثنتي عشرة واحدة واحدة، والنصان جنباً إلى جنب. سبع جمل صحيحة. وخمس خاطئة، ولكل واحدة سبب مختلف.`,
      ], after: [
        `لم تُشغَّل أي مضخة، ولم يُصب أحد. جملة واحدة غير معقولة نبّهت الورشة، أما الأربع الأخرى فكانت خاطئة ومعقولة تماماً في ظاهرها.`,
        `**الجملة الركيكة توقف القارئ. والجملة الخاطئة المكتوبة جيداً تتركه يمرّ.** جمال الجملة وصحتها أمران يُفحص كل منهما على حدة. ومن هنا تنطلق هذه الصفحة كلها.`,
      ] },
      { heading: 'الجواب المختصر في ثمانية قرارات', body: [
        `كل قرار مشروح فيما يلي.`,
      ], list: [
        `**يبقى النص الأصلي ظاهراً بجانب الترجمة** دائماً.`,
        `**مصطلحاتك أولاً:** قائمة من 50 إلى 200 مصطلح تقرّرها أنت قد تحلّ أكثر مما يحلّه تغيير المحرّك.`,
        `**الأعداد والوحدات والنفي تقارنها برمجة عادية** دون ذكاء اصطناعي. وإذا اختلفت توقفت الجملة.`,
        `**حين تنقص معلومة، يطرح التطبيق سؤالاً** بدل أن يخمّن.`,
        `**الجملة التي اعتمدها إنسان لا تُترجم مرة ثانية.**`,
        `**علامة الثقة تأتي بعد الضوابط الأخرى.** فهي رأي الأداة في نفسها.`,
        `**الصوت يتكلم بمجموعات من الكلمات،** ويظهر النص للشخصين معاً.`,
        `**الوثيقة الرسمية والحكم القضائي والقرار الطبي تُسند إلى مترجم محترف.**`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** ترجمة شاشات التطبيق والكتابة من اليمين إلى اليسار: [البناء بالعربية والفرنسية](${L.ecrans}). وموقع بعدة لغات: [الموقع متعدد اللغات](${L.site}). وتحويل تسجيل إلى نص: [التفريغ النصي](${L.transcription}).`,
      ] },
      { heading: 'هل تحتاج فعلاً إلى بناء تطبيق؟', body: [
        `هناك ثلاث حالات، وواحدة منها فقط تتطلب تطبيقاً كاملاً.`,
      ], preOrdered: [
        `**تطبيق الهاتف يكفي.** بضع جمل في الأسبوع، ولا شيء سري، ولا عواقب إن وقع خطأ. احتفظ به.`,
        `**تنقص وظيفة في برنامج تملكه.** خدمة الزبائن تستقبل رسائل بثلاث لغات، والكتالوغ يُملأ بالفرنسية ويُقرأ بالعربية. زر «ترجم» داخل الأداة الموجودة، مع مصطلحاتك، يغني عن النسخ واللصق. وهذا ليس تطبيقاً جديداً.`,
        `**تحتاج إلى تطبيقك الخاص.** بسبب مصطلحاتك، أو وثائقك، أو لغة لم تُحسن الأدوات التي جرّبتها التعامل معها، أو خدمة حول الترجمة: مراجعة، أو صوت عند الشباك، أو تسليم أدلة مصحّحة. هنا يصبح للبناء معنى.`,
      ], after: [
        `**الاختبار الحاسم:** خذ عشرين جملة من جملك، فيها أعداد ومصطلحات من مهنتك. ترجمها بأداتين موجودتين، ثم اعرضها على من يتقن اللغتين. فإذا كان كل شيء صحيحاً، فلا تبنِ شيئاً.`,
      ] },
      { heading: 'استعمال واحد في البداية', body: [
        `عبارة «ترجمة كل شيء» لا تعطي أي شاشة أولى. خمسة استعمالات تعني خمسة منتجات مختلفة.`,
      ], list: [
        `**نص.** رسالة، أو بطاقة منتج، أو بريد إلكتروني. ما يتطلبه: مصطلحاتك، والسياق، وجواب سريع.`,
        `**وثيقة.** دليل، أو عقد نموذجي، أو برنامج دروس. ما تتطلبه: الحفاظ على التنسيق، واتباع الجمل المعتمدة، والمراجعة.`,
        `**صورة.** ملصق، أو لافتة، أو قائمة طعام. ما تتطلبه: قراءة الصورة قبل الترجمة، والقدرة على قول «غير مقروء».`,
        `**حديث بصوت مسموع.** شباك، أو مكتب استقبال. ما يتطلبه: اللحظة المناسبة للكلام، وموافقة الشخصين، والنص على الشاشة.`,
        `**ترجمة مكتوبة مباشرة على الشاشة.** درس، أو ندوة. ما تتطلبه: قبول تصحيح سطر سبق عرضه، وإنسان يتابع.`,
      ], after: [
        `**اختر الاستعمال الذي يكلّفك فيه الخطأ أكثر اليوم.** وتتبع بقية الصفحة الوثيقة، ثم الصوت.`,
      ] },
      { heading: 'خمس جمل خاطئة وخمسة أسباب', body: [
        `إليك الجمل الخمس التي تغيّر معناها في دليل المثال. في كل مرة: الجملة الفرنسية، ثم الترجمة المستلمة، ثم الترجمة المنتظرة.`,
      ], preOrdered: [
        `**نفي ضائع.** «Ne pas ouvrir la vanne avant l’arrêt complet». الترجمة المستلمة: «افتح الصمام قبل التوقف الكامل». فانقلب المنع أمراً. الترجمة المنتظرة: «لا تفتح الصمام قبل التوقف الكامل».`,
        `**مصطلح من مهنة أخرى.** «Remplacer le joint». الترجمة المستلمة: «استبدل المفصل». والكلمة الفرنسية نفسها تعني المفصل في سياق آخر. الترجمة المنتظرة: «استبدل الحشية».`,
        `**وحدة ضائعة.** «Serrer les vis à 40 N·m»، أي بعزم أربعين نيوتن متر. الترجمة المستلمة: «شدّ البراغي على مسافة أربعين متراً». الترجمة المنتظرة: «شدّ البراغي بعزم أربعين نيوتن متر».`,
        `**ضمير عاد على الكلمة الخطأ.** «Vérifier la vanne de la pompe : elle doit rester fermée». الصمام مذكر في العربية، والمضخة مؤنثة، وكلاهما مؤنث في الفرنسية. الترجمة المستلمة: «يجب أن تبقى مغلقة»، فصارت المضخة هي التي تبقى مغلقة. الترجمة المنتظرة: «يجب أن يبقى مغلقاً».`,
        `**ترتيب معكوس.** «Faire sortir l’air de la pompe avant la mise en marche». الترجمة المستلمة: «أخرج الهواء من المضخة بعد التشغيل». الترجمة المنتظرة: «أخرج الهواء من المضخة قبل التشغيل».`,
      ], after: [
        `لا تحتوي أي جملة من هذه الجمل العربية على خطأ نحوي. **نحن من وضع هذه العيوب الخمسة، لإظهار خمسة أسباب.** فهي ليست نسبة أخطاء، ولا تقول شيئاً عن أي منتج حقيقي.`,
      ] },
      { heading: 'ستة ضوابط على الجمل الاثنتي عشرة نفسها', body: [
        `كل عربة تحمل جملة، والأشكال في النوافذ هي عناصر معناها. يبدأ الشكل بضابط واحد: مقارنة الأعداد والوحدات. أزله فتعود إلى دليل المشهد: سبع جمل صحيحة وخمس خاطئة.`,
        `**أضف الضوابط واحداً واحداً، وراقب الخانة الثالثة.**`,
      ], visual: 'protections', after: [
        `**مع الأعداد وحدها:** ست جمل صحيحة، وجملتان في الانتظار، وأربع خاطئة خرجت دون تنبيه. أُوقفت جملة عزم الشد. وأُوقفت معها جملة صحيحة: «Attendre dix minutes» صارت «10 دقائق»، بالأرقام بدل الحروف. والإنذار الخاطئ ثمن الضابط الصارم.`,
        `**مع المراجع وحده:** لا يتغيّر شيء. فلا جملة أُوقفت، وليس أمامه ما يقرؤه. **ومع خمسة ضوابط دون المراجع:** تسع جمل صحيحة، ولا جملة خاطئة خرجت، وثلاث جمل تنتظر. والتنبيه الذي لا يجيب عنه أحد طابور انتظار.`,
        `**مع كل الضوابط إلا ذاكرة الجمل المعتمدة:** إحدى عشرة جملة صحيحة، وجملة خاطئة. إنها «قبل» التي صارت «بعد». الأعداد نفسها، ولا نفي، ولا مصطلح من القائمة: لا يراها أي ضابط من هذه الضوابط.`,
        `**مع الضوابط الستة:** 12 جملة صحيحة، قرأ المراجع ثلاثاً منها. فالذاكرة تعرف «قبل التشغيل»، وقد اعتُمدت في دليل سابق، وتعرف الدقائق العشر أيضاً. **أما جملة جديدة ينعكس فيها الترتيب فستمرّ.** وفي نص يكون للخطأ فيه أثر، يقرأ إنسان كل شيء.`,
      ] },
      { heading: 'مقارنة الأعداد والنفي دون ذكاء اصطناعي', body: [
        `برنامج قصير يقرأ الجملتين ويقارن ما يجب أن يتطابق. إنه لا يحكم على المعنى، بل يعدّ.`,
      ], list: [
        `**الأعداد:** القيم نفسها في الجهتين، بالأرقام أو بالحروف. يجب أن يعرف البرنامج أن «عشرة» و«10» قيمة واحدة، وإلا أوقف الجملة بلا داعٍ.`,
        `**الوحدات:** نيوتن متر، وبار، ومليمتر، ودرجة مئوية. ولكل وحدة كتابة عربية واحدة مسموح بها، تقرّرها أنت.`,
        `**التواريخ والساعات:** اليوم نفسه، والشهر نفسه، والترتيب نفسه.`,
        `**الأرقام المرجعية وأسماء المنتجات:** تُنقل حرفاً بحرف، ولا تُترجم أبداً.`,
        `**النفي:** «لا» و«دون» و«أبداً» و«ممنوع» في جهة، وما يقابلها في الجهة الأخرى.`,
        `**عدد الجمل:** اثنتا عشرة عند الدخول، واثنتا عشرة عند الخروج.`,
      ], after: [
        `**ضابط النفي يخطئ هو أيضاً، ويجب أن تعرف ذلك.** فالجملة «Ne graisser que les deux roulements» فيها «ne» وليست نفياً: معناها «شحّم المحملين فقط». يوقفها البرنامج، ويقبلها المراجع، وتتحسن القاعدة.`,
        `**اطلب هذه الضوابط قبل الحديث عن المحرّك.** فهي تعطي دائماً الجواب نفسه للجملة نفسها، وتبقى صالحة إذا غيّرت المحرّك.`,
      ] },
      { heading: 'قائمة المصطلحات مملوءة: عشرة أسطر', body: [
        `معنى المصطلح تحدّده المهنة. فالكلمات الفرنسية «vis» و«dossier» و«ordonnance» و«couple» لا تُترجم بالطريقة نفسها في ورشة ومحكمة وعيادة. إليك عشرة أسطر لدليل المثال: الفرنسية، ثم العربية المختارة، ثم الإنجليزية، ثم الكلمة الممنوعة، ثم الملاحظة.`,
      ], preOrdered: [
        `**pompe** · مضخة · pump · الممنوع: طلمبة · ملاحظة: المعنى نفسه، لكن بكلمة واحدة في كل وثائقنا.`,
        `**vanne** · صمام · valve · الممنوع: حنفية · ملاحظة: مذكر في العربية.`,
        `**joint** · حشية · gasket · الممنوع: مفصل · ملاحظة: الجمع «حشيات».`,
        `**vis** · برغي · screw · الممنوع: مسمار · ملاحظة: الجمع «براغي».`,
        `**couple de serrage** · عزم الشد · tightening torque · الممنوع: زوج · ملاحظة: يقاس بالنيوتن متر.`,
        `**roulement** · محمل · bearing · الممنوع: دوران · ملاحظة: الجمع «محامل».`,
        `**arbre** · عمود الدوران · shaft · الممنوع: شجرة · ملاحظة: القطعة التي تدور.`,
        `**débit** · معدل التدفق · flow rate · الممنوع: مدين، وهو من المحاسبة · ملاحظة: مع وحدته دائماً.`,
        `**fuite** · تسرّب · leak · الممنوع: هروب · ملاحظة: الكلمة نفسها للماء وللزيت.`,
        `**mise à la terre** · تأريض · earthing · الممنوع: على الأرض · ملاحظة: مصطلح كهربائي.`,
      ], after: [
        `خانة «الممنوع» تعمل بقدر ما تعمل الخانات الأخرى: إذا ظهرت كلمة «شجرة» في دليل مضخة، توقفت الجملة. وهذه الاختيارات تخص المثال، وقد تفضّل ورشتك غيرها.`,
        `تقبل بعض خدمات الترجمة قائمة كهذه. تسميها Google Cloud باسم «glossary»، وتصفها بأنها قاموس مخصص يُستعمل لترجمة مصطلحات المجال ترجمة موحّدة ([الصفحة](${L.gloss})). واسأل دائماً كيف تُصدَّر القائمة: فهي ملكك.`,
      ] },
      { heading: 'القائمة نفسها فارغة، جاهزة للنسخ', body: [
        `يكفي جدول فيه سطر لكل مصطلح. املأ عشرين سطراً قبل أن تتحدث مع مطوّر.`,
      ], preOrdered: [
        `**المصطلح في لغة الانطلاق:** …`,
        `**المهنة أو المصلحة التي يحمل فيها هذا المعنى:** …`,
        `**الترجمة المختارة:** … المذكر أو المؤنث: … الجمع: …`,
        `**الكلمة الممنوعة، وما كانت ستعنيه:** …`,
        `**جملة يظهر فيها المصطلح، وترجمتها الصحيحة:** …`,
        `**من قرّر، وفي أي يوم:** …`,
        `**يُعاد النظر فيه في:** …`,
      ], after: [
        `**أين تجد المصطلحات العشرين الأولى:** في الجمل التي يصحّحها فريقك بيده اليوم، وفي الأسئلة التي يطرحها على الزملاء.`,
      ] },
      { heading: 'من يقرّر المصطلح، ومن يحق له تغييره', body: [
        `القائمة التي لا مسؤول عنها تمتلئ بالتكرار. وأربع قواعد تبقيها نافعة.`,
      ], list: [
        `**شخص واحد يحسم في كل مهنة:** الورشة للميكانيك، والمحاسبة للمحاسبة.`,
        `**يمكن للجميع أن يقترح.** زر «هذا المصطلح غير مناسب» بجانب الجملة يرسل الاقتراح مع سياقه.`,
        `**كل تغيير يحتفظ بتاريخه وبالمصطلح السابق.** والوثائق المسلَّمة تبيّن بأي قائمة تُرجمت.`,
        `**تغيير مصطلح يعيد فتح الجمل المعتمدة التي تحتويه.** يعدّها التطبيق ويعرضها للمراجعة، ولا يعدّلها من تلقاء نفسه.`,
      ], after: [
        `**المصطلح الذي لا تستعمله الورشة اختيار سيئ،** حتى لو ورد في قاموس. اقرأ القائمة على ثلاثة أشخاص يمارسون العمل.`,
      ] },
      { heading: 'ما يضيع عند المرور بالإنجليزية', body: [
        `بين لغتين، تستطيع الأداة أن تترجم مباشرة أو أن تمرّ بلغة ثالثة. وليس هذا تخميناً: توثيق ML Kit، وهي أداة Google للترجمة على الهاتف، يقول إن الإنجليزية تُستعمل وسيطاً بين لغتين غير الإنجليزية، وإن ذلك قد يؤثر في الجودة ([الصفحة](${L.mlkit})).`,
        `الإنجليزية لا تقول كل ما تقوله الفرنسية. كتبنا خمس جمل قصيرة لإظهار هذه الآلية، **وليست اختباراً لمنتج.** عبارة «Tu es prête» تخاطب امرأة واحدة. أما «Are you ready» فلا تقول إنها امرأة ولا إنها واحدة، والعربية مضطرة إلى الاختيار. **غيّر الطريق.**`,
      ], visual: 'chemin', after: [
        `**مروراً بالإنجليزية:** يصل سبعة عناصر من المعنى من أصل 15. في هذا المثال، الأداة التي لا تعرف تختار المذكر، وتختار المفرد إذا لم يدل شيء على الجمع. فعبارة «Vous êtes arrivées»، الموجهة إلى عدة نساء، تصبح «هل وصلت؟»، الموجهة إلى شخص واحد. الجمل العربية الخمس سليمة، وليست أي واحدة منها هي المطلوبة.`,
        `**مباشرة:** 14 عنصراً من أصل 15. ينقص عنصر واحد، والطريق ليس السبب. فعبارة «Il est vide» تتحدث عن شاحنة، والكلمة مذكرة في الفرنسية مؤنثة في العربية، فالمطلوب «إنها فارغة». والجملة وحدها لا تقول عمّ تتحدث.`,
        `**مروراً بالإنجليزية مع السياق:** تصل العناصر الخمسة عشر كلها. فقد أرسل التطبيق مع الجملة ما يعرفه: امرأة، أو عدة نساء، أو الشاحنة. **فالسؤال المفيد ليس «مباشرة أم لا؟» وحده، بل «ماذا يعرف التطبيق لحظة الترجمة؟».**`,
      ] },
      { heading: 'السؤال أفضل من الافتراض', body: [
        `في الفرنسية «tu» و«vous». والعربية تميّز بين المذكر والمؤنث، وبين شخص واحد وشخصين وأكثر من شخصين. والعبارتان «vous êtes prêt» و«vous êtes prêts» تُنطقان بالطريقة نفسها. أما في العربية فيجب الاختيار بين «هل أنت جاهز؟» لشخص واحد، و«هل أنتما جاهزان؟» لشخصين، و«هل أنتم جاهزون؟» لأكثر من شخصين، مع صيغ أخرى للمؤنث.`,
      ], preOrdered: [
        `**يبحث التطبيق أولاً عن الجواب** فيما لديه: اسم المرسل إليه، والجملة السابقة، ونوع الوثيقة.`,
        `**إذا لم يجده، يطرح سؤالاً قصيراً:** «مَن تخاطب؟» شخص واحد، أو شخصان، أو مجموعة، ثم مذكر، أو مؤنث، أو لا أعرف.`,
        `**يحتفظ بالجواب طوال المحادثة،** ويعرضه في أعلى الشاشة، ومن هناك يمكن تغييره.`,
        `**«لا أعرف» جواب حقيقي.** عندها يختار التطبيق صيغة محايدة إن وُجدت، أو يعرض الصيغتين.`,
      ], after: [
        `**لا تخمّن إن كان الشخص رجلاً أو امرأة من اسمه أو من صوته.** الإجابة عن سؤال تتم بلمسة، والخطأ يجرح.`,
        `أما الوثائق فقرّر بشأنها مرة واحدة: يمكن أن يُكتب الدليل بصيغة الأمر، أو بالمصدر، «إيقاف المضخة»، الذي لا يخاطب أحداً بعينه.`,
      ] },
      { heading: 'متى نستدعي المراجع؟', body: [
        `تعطي بعض الأدوات كل جملة علامة ثقة. والفكرة مغرية: لا نقرأ إلا الجمل ذات العلامة المنخفضة. إليك 24 جملة مركّبة، وضعت الأداة لكل منها علامة من 0 إلى 9، وست منها خاطئة. ويقرأ المراجع كل جملة تقل علامتها عن مستوى الصرامة.`,
        `**حرّك المستوى، وقارن ما يكلّفه بما يوقفه.**`,
      ], visual: 'seuil', after: [
        `**عند المستوى 5:** عشر جمل مقروءة، وأربع خاطئة أُوقفت، وجملتان خرجتا. **وعند المستوى 6:** 12 جملة مقروءة، وخمس أُوقفت، وواحدة خرجت.`,
        `**من المستوى 6 إلى المستوى 9 ترتفع القراءة من 12 إلى 21 جملة، ولا يتوقف شيء إضافي.** فالجملة الخاطئة الأخيرة نالت العلامة 9. ولا تتوقف إلا عند المستوى 10، حين يقرأ المراجع الجمل كلها.`,
        `**العلامة رأي الأداة في نفسها، وليست دليلاً على الصحة.** لنفترض أن هذه الجملة هي جملة الأربعين متراً: توقفها مقارنة الوحدات مهما كانت علامتها. ومع هذا الضابط والمستوى 6 يقرأ المراجع 13 جملة، وتتوقف الجمل الخاطئة الست كلها. ومن هنا الترتيب الذي ينبغي طلبه: الضوابط البرمجية أولاً، ثم العلامة.`,
        `والمستوى المناسب لك يتوقف على نصوصك. قِسه على جملك، وأعد القياس كلما تغيّر المحرّك.`,
      ] },
      { heading: 'شاشة المراجع', body: [
        `هي أهم شاشة في التطبيق، وقد يغفلها العرض التجريبي. جملة واحدة في كل مرة، ومعها ما يلزم لاتخاذ القرار.`,
      ], list: [
        `**النص الأصلي والترجمة جنباً إلى جنب،** والعربية محاذاة إلى اليمين، على الارتفاع نفسه.`,
        `**الجملة السابقة والجملة التالية** بلون رمادي. فبهما يُفهم الضمير.`,
        `**سبب التوقف بالكلمات:** «في النص الأصلي أربعون نيوتن متر، ولا وجود للنيوتن متر في الترجمة». وليس لوناً فقط.`,
        `**ثلاثة أزرار:** قبول، وتصحيح، وسؤال. وزر «سؤال» يرسل الجملة إلى من يعرف المهنة، مع سؤال مكتوب.`,
        `**ما تفرضه قائمة المصطلحات،** ظاهراً دون مغادرة الجملة.`,
        `**عدد الجمل المتبقية.** فالمراجعة أفضل حين تُرى نهايتها.`,
      ], after: [
        `**الجملة المقبولة أو المصحّحة تدخل الذاكرة،** مع اسم المراجع والتاريخ. وفي المرة القادمة تعود كما هي.`,
        `أضف أيضاً «لست متأكداً». فمن يُجبَر على الاختيار بين نعم ولا ينتهي به الأمر إلى قول نعم.`,
      ] },
      { heading: 'الجملة المعتمدة لا تُترجم من جديد', body: [
        `قد يعطي المحرّك ترجمتين مختلفتين للجملة نفسها في تاريخين مختلفين. فيعيد فريقك مراجعة عمل سبق إنجازه. لنأخذ أربعة أدلة مركّبة، في كل منها اثنتا عشرة جملة، تُترجم واحداً بعد الآخر: 48 جملة، منها 18 جديدة، و21 مطابقة لجملة سبق اعتمادها، وتسع لم يتغيّر فيها إلا عدد. **اختر القاعدة.**`,
      ], visual: 'memoire', after: [
        `**ترجمة كل شيء من جديد:** 48 جملة للمراجعة، منها 21 سبق أن اعتمدها إنسان.`,
        `**إعادة استعمال الجمل المتطابقة:** 27 جملة للمراجعة، ولا عدد خاطئ.`,
        `**إعادة استعمال الجمل التي تغيّر فيها عدد أيضاً:** 18 جملة للمراجعة، وتسعة أعداد خاطئة خرجت. فقد عادت الجملة القديمة بعددها القديم.`,
        `**القاعدة الصحيحة بين الاثنتين:** يقترح التطبيق الجملة القديمة، ويُبرز العدد، ويؤكد المراجع. واستبدال العدد بالبرمجة لا يكفي في العربية، إذ تتغيّر الكلمة التي تليه أيضاً: «عشر دقائق»، و«خمس عشرة دقيقة».`,
        `**الجملة التي سبق أن اعتمدها إنسان لا يجوز أن تُترجم مرة ثانية.** اكتب هذه القاعدة في مشروعك حرفياً.`,
      ] },
      { heading: 'القبائلية والأمازيغية والدارجة: ماذا تقول الصفحات؟', body: [
        `هل يمكن بناء تطبيق ترجمة يتكلم القبائلية؟ توجد نقاط انطلاق متاحة للعموم. إليك ما قرأناه، دون حكم على الجودة: فهي تقاس بجملك أنت.`,
      ], list: [
        `**القبائلية.** نموذج الترجمة NLLB-200 الذي نشرته Meta يذكر القبائلية بالحرف اللاتيني، وأمازيغية الأطلس المتوسط بحرف تيفيناغ ([بطاقة النموذج](${L.nllb})).`,
        `**الأمازيغية.** أعلنت Google في 27 جوان 2024 إضافة 110 لغات إلى خدمة ترجمة Google، ومنها الأمازيغية، بالحرف اللاتيني وبحرف تيفيناغ ([الإعلان](${L.gtrad})).`,
        `**جمل ترجمها متطوعون.** كان موقع Tatoeba يعرض ما يقارب 800 000 جملة بالقبائلية يوم قراءتنا له ([الأرقام](${L.tatoeba})). اقرأ رخصته التي تطلب ذكر صاحب الجملة، واعرض عيّنة على أشخاص يتكلمون اللغة.`,
        `**العربية الجزائرية أو الدارجة.** تذكر بطاقة NLLB-200 العربية التونسية والعربية المغربية. ولم نجد فيها رمزاً للعربية الجزائرية.`,
      ], after: [
        `أما ترجمة الدارجة، فالأدوات والأصوات والنماذج التي تمكّنا من التحقق منها موجودة في قائمتنا [الذكاء الاصطناعي بالدارجة الجزائرية](${L.darija}) مع مصادرها. ولا نعيد نسخها هنا.`,
        `**وجود لغة في قائمة لا يعني أنها تُترجم جيداً.** والرقم الوحيد الذي يهم هو رقم جملك، حين يقرؤها من يتكلمون تلك اللغة.`,
      ] },
      { heading: 'حرفان للكتابة، والفرنسية بينهما', body: [
        `تطبيق ترجمة للقبائلية أو الأمازيغية يواجه سؤالاً يخص الشاشة قبل أي سؤال عن الذكاء الاصطناعي: بأي حرف نكتب؟ فالحرف اللاتيني وحرف تيفيناغ موجودان معاً. **والمستعملون هم من يختارون، لا أنت.**`,
      ], list: [
        `**خيار للحرف** ظاهر منذ الشاشة الأولى، ويُحفظ.`,
        `**خط يحتوي على كل الحروف،** مثل «ɣ» و«ẓ» و«ɛ»، وحروف تيفيناغ. اختبره على هاتف قديم.`,
        `**لوحة مفاتيح أو أزرار إضافية** للحروف الغائبة عن لوحة الهاتف.`,
        `**الجملة نفسها بالحرفين،** وتُراجَع بهما معاً.`,
      ], after: [
        `**الدارجة تصل ممزوجة، وهذا طبيعي.** «نبعثلك le devis غدوة»: لغتان في جملة واحدة. التطبيق لا يصحّح كلام الناس ولا يطلب منهم أن يتكلموا بطريقة أخرى. إنه يترجم ما يجب ترجمته، ويترك الأسماء، ويعرض ما فهمه قبل الإرسال.`,
        `أما البحث بكلمات تُكتب بعدة طرق فموضوع آخر: [البحث بالعربية والفرنسية والدارجة](${L.recherche}).`,
      ] },
      { heading: 'مئتا جملة من عندك', body: [
        `في لغة قليلة الحضور في الأدوات، ليس النموذج أفضل ما تملكه. بل مجموعة صغيرة من الجمل الصحيحة في مهنتك.`,
      ], preOrdered: [
        `**اجمع 200 جملة حقيقية:** رسائل، وأسئلة عند الشباك، وأسطر من دليل. واحذف الأسماء والأرقام التي تعرّف بالأشخاص.`,
        `**اطلب ترجمتها من أشخاص يتكلمون اللغتين،** بأجر أو متطوعين، ويعرفون الغرض منها.`,
        `**احصل على موافقتهم المكتوبة:** الاستعمال المقصود، والمدة، وذكر الاسم أو عدمه، وتسجيل الصوت أو عدمه. واعرض هذا النص على مختص في القانون.`,
        `**سجّل منطقة كل جملة والحرف الذي كُتبت به.** فقد يترجم شخصان بطريقتين مختلفتين ويكونان على صواب معاً.`,
        `**ضع 50 جملة جانباً** لا تراها الأداة أبداً. فهي للقياس.`,
      ], after: [
        `**هذه الجمل المئتان ملكك، أياً كان المحرّك.** بها تختار، وبها تصحّح، وبها تتحقق بعد كل تغيير.`,
      ] },
      { heading: 'إمكان التنزيل لا يعني حق البيع', body: [
        `النموذج الذي يمكن تنزيله ليس بالضرورة نموذجاً يمكن وضعه في منتج. وبطاقة NLLB-200 مثال واضح على ذلك.`,
      ], list: [
        `**رخصته CC-BY-NC.** والحرفان NC يعنيان «غير تجاري».`,
        `**تقول البطاقة إن النموذج** «is not released for production deployment»، أي إنه لم يُنشر لاستعماله في منتج فعلي.`,
        `**وتستبعد أيضاً** النصوص الطبية أو القانونية وترجمة الوثائق. ولا يمكن استعمال ترجماته ترجماتٍ معتمدة رسمياً ([البطاقة](${L.nllb})).`,
      ], after: [
        `**اقرأ الرخصة قبل العرض التجريبي لا بعده.** فالنموذج الأولي المقنع المبني على نموذج لا يجوز بيعه مشروع يُعاد من البداية. أربعة أسئلة عن كل نموذج: هل الاستعمال التجاري مسموح؟ هل التعديل مسموح؟ هل يجب ذكر صاحبه؟ وما المجالات التي تستبعدها البطاقة؟ واطلب من مختص في القانون تأكيد الجواب.`,
      ] },
      { heading: 'ملف PDF ليس نصاً', body: [
        `ترجمة ملفات PDF تخيّب الأمل لسبب ظاهر: الملف يصف صفحة، لا جملاً. إليك ما تصادفه الأداة.`,
      ], list: [
        `**أعمدة.** إذا قُرئ عمودان سطراً واحداً، نتجت جملة بلا معنى.`,
        `**جداول.** كل خانة تُترجم وحدها، وعنوان العمود هو سياقها.`,
        `**جمل مقطوعة** بنهاية صفحة أو نهاية سطر. يجب جمعها قبل الترجمة.`,
        `**صفحات ممسوحة ضوئياً.** هذه صور: يجب قراءتها أولاً، مع الاحتياطات المشروحة في [قراءة الوثائق بالذكاء الاصطناعي](${L.ocr}).`,
        `**عربية استُخرجت بترتيب خاطئ،** أو بحروف منفصلة. افحص صفحة قبل أن ترسل مئة.`,
        `**نص يتغيّر طوله.** فملصق من كلمتين قد يحتاج إلى أربع.`,
      ], after: [
        `**تكفي نتيجتان في البداية.** الأولى: ملف من عمودين، النص الأصلي في عمود والترجمة في الآخر، وجملة في كل سطر. وهو ملف يُراجَع ويُصحَّح مباشرة. والثانية: الوثيقة بتنسيقها الأصلي، بعد المراجعة. واطلب الملف الأصلي، Word أو غيره، قبل أن تشتغل على ملف PDF.`,
      ] },
      { heading: 'الصورة: القراءة أولاً ثم الترجمة', body: [
        `تطبيق ترجمة الصور يقوم بعملين، وقد يخطئ في كل منهما. افصل بينهما على الشاشة.`,
      ], preOrdered: [
        `**تُلتقط الصورة.** يتحقق التطبيق من أنها مستقيمة وواضحة وكبيرة بما يكفي، ويطلب إعادتها إن لم تكن كذلك.`,
        `**يعرض النص الذي قرأه** قبل أن يترجمه. ويصحّح المستعمل حرفاً عند الحاجة.`,
        `**يترجم، ويُبقي الصورة بجانب النص.** المس جملة، فيضيء مكانها في الصورة.`,
        `**ما لم يستطع قراءته يكتب مكانه «غير مقروء».** ولا يملأ الفراغ بكلمة محتملة.`,
      ], after: [
        `**ملصق دواء أو مادة خطرة ليس مادة لعرض تجريبي.** اكتب أن الترجمة لم تُراجَع، ووجّه الناس إلى شخص مختص.`,
      ] },
      { heading: 'الصوت: متى يبدأ الكلام؟', body: [
        `تطبيق الترجمة الصوتية يستمع، ثم يترجم، ثم يتكلم. والصعوبة ليست في حسن السماع وحده، بل في معرفة لحظة البدء.`,
        `عند الشباك يقول شخص بالفرنسية: «Le colis quatre-vingt-dix n’est pas là, il arrive mercredi, non, jeudi». ومعناها: الطرد رقم تسعين ليس هنا، يصل يوم الأربعاء، لا، يوم الخميس. ثلاث عشرة كلمة فرنسية، كلمة في كل نبضة في مثالنا. والعدد تسعون يُقال بالفرنسية «أربعة، عشرون، عشرة»، فيصل في ثلاث قطع، واليوم يُصحَّح في النهاية. **اختر متى يحق للصوت أن يبدأ.**`,
      ], visual: 'voix', after: [
        `**بعد كل كلمة:** أربع نبضات من الصمت وثلاثة تراجعات. يسمع الشخص «رقم أربعة»، ثم «لا، ثمانين»، ثم «لا، تسعين». وربما بحث قبل ذلك عن الطرد رقم أربعة.`,
        `**بعد كل مجموعة كلمات:** سبع نبضات من الصمت وتراجع واحد، هو اليوم، وقد صحّحه المتكلم نفسه. وينتهي الصوت بعده بنبضة واحدة، كما في الحالة السابقة.`,
        `**في نهاية الجملة:** لا تراجع، لكن 13 نبضة من الصمت، وينتهي الصوت متأخراً بست نبضات.`,
        `**الحالات الثلاث تنتهي بجملة صحيحة. وما يتغيّر هو ما سمعه الشخص في الأثناء.** عند الشباك، مجموعة الكلمات نقطة بداية جيدة. أما العدد والتاريخ والنفي، فانتظر دائماً حتى تكتمل المجموعة.`,
      ] },
      { heading: 'شخصان وميكروفون واحد وموافقتهما', body: [
        `المحادثة المترجمة تجري بين شخصين لا يفهم أحدهما الآخر. وعلى الشاشة أن تطمئن الاثنين.`,
      ], list: [
        `**موافقة الاثنين، كل بلغته،** قبل فتح الميكروفون. وإذا رفض أحدهما، فالكتابة.`,
        `**ميكروفون ظاهر** يُفتح بلمسة ويُغلق بلمسة. وضوء على الشاشة يبيّن هل يستمع.`,
        `**لا تسجيل محفوظ في الوضع الأصلي.** وإذا أردت حفظ تسجيلات، فاطلب ذلك على حدة، واعرض القاعدة على مختص في القانون.`,
        `**النص ظاهر للاثنين،** كل بلغته، والأعداد والتواريخ بخط كبير.`,
        `**زر «ليس هذا ما قلته»** لكل شخص.`,
        `**في مكان صاخب يقول التطبيق ذلك:** «لا أسمع جيداً، قرّب الهاتف أو اكتب». ولا يخمّن.`,
      ], after: [
        `**اسأل أين يذهب الصوت.** يقول توثيق Android عن خدمة التعرف على الكلام في النظام إن من المرجح أن ترسل الصوت إلى خوادم بعيدة، وإنها غير مخصصة للاستماع المتواصل ([الصفحة](${L.ecoute})).`,
        `أما الرد على الهاتف بدل عامل الهاتف فمنتج آخر: [الوكيل الصوتي](${L.telephone}).`,
      ] },
      { heading: 'تطبيق ترجمة بدون إنترنت: ما يجب تحضيره', body: [
        `في ورشة بعيدة، أو في طائرة، أو في وادٍ، تغيب الشبكة. والترجمة بدون إنترنت ممكنة بشرط تحضير الهاتف مسبقاً.`,
      ], list: [
        `**نموذج لكل لغة، يُنزَّل مسبقاً.** في ML Kit، تذكر Google نماذج حجمها نحو 30 ميغابايت، وتنصح بتنزيلها عبر شبكة Wi-Fi ([الصفحة](${L.modeles})).`,
        `**على iPhone،** يطلب إطار الترجمة من Apple إذن الشخص لتنزيل نماذج اللغات، ويتيح التحقق من توفر اللغة قبل عرض الترجمة ([الصفحة](${L.apple})).`,
        `**تُختار اللغات قبل الانطلاق.** وشاشة «جاهز للعمل بدون إنترنت» تبيّن ما هو موجود على الجهاز.`,
        `**قائمة المصطلحات والجمل المعتمدة تسافر أيضاً.** حجمها صغير، وفيها أوثق أجوبتك.`,
        `**ما ليس متاحاً يُقال:** «هذه اللغة تحتاج إلى اتصال».`,
      ], after: [
        `**اقرأ لأي غرض صُنعت الأداة.** تقول صفحة ML Kit إن الترجمة على الجهاز مخصصة لترجمات «casual and simple»، أي عادية وبسيطة، وتوصي بتقييم الجودة حسب استعمالك ([الصفحة](${L.mlkit})). أما بقية العمل دون شبكة فمشروحة في [بناء تطبيق يعمل بدون إنترنت](${L.horsligne}).`,
      ] },
      { heading: 'الهاتف أم الخادم أم خدمة خارجية؟', body: [
        `يمكن أن يعمل المحرّك في ثلاثة أماكن. وليس أي منها الأفضل للجميع. إليك ما ينتج عن المكان نفسه، وما يتوقف على المنتج المختار.`,
      ], list: [
        `**على الهاتف.** بدون إنترنت: نعم، بعد تنزيل اللغات. خروج النص من الجهاز: لا، إذا تمت الترجمة كلها عليه. قائمة مصطلحاتك، والقبائلية، والوثائق الطويلة: يجب التحقق.`,
        `**على خادم الشركة.** بدون إنترنت: نعم داخل المبنى، إذا كانت الشبكة الداخلية تعمل. خروج النص من الشركة: لا. قائمة مصطلحاتك: يجب التحقق. الحاجة إلى من يصون الجهاز: نعم.`,
        `**مع خدمة خارجية.** بدون إنترنت: لا. خروج النص من الشركة: نعم، بحكم طبيعتها. قائمة مصطلحاتك: نعم عند بعض الخدمات، ويجب التحقق عند خدمتك. جهاز يحتاج إلى صيانة: لا.`,
        `**الاثنان معاً.** الهاتف للجمل اليومية، والخادم للوثائق، بالقائمة نفسها والذاكرة نفسها.`,
      ], after: [
        `**اطلب بنية يمكن فيها استبدال المحرّك.** فالقائمة والذاكرة والضوابط والجمل المئتان تبقى لك، والمحرّك قطعة تُغيَّر ثم يُعاد القياس.`,
      ] },
      { heading: 'أين يذهب النص حين نلصق رسالة؟', body: [
        `الرسالة أو الملف الطبي أو العقد الذي يُلصق في خانة ترجمة على الإنترنت يخرج من الشركة. قل ذلك للناس في المكان الذي يلصقون فيه.`,
      ], preOrdered: [
        `**إلى أين يذهب النص:** البلد واسم الخدمة، مكتوبان قرب الزر.`,
        `**كم يُحفظ،** وعند من. وجواب «لا نعرف» يجب تصحيحه قبل الإطلاق.`,
        `**هل يُستعمل لتدريب نموذج.** ابحث عن الجواب في عقد الخدمة، لا في إشهارها.`,
        `**كيف يُمحى:** زر، ودليل على المحو.`,
        `**ما يُخفى قبل الإرسال:** الأسماء والأرقام والعناوين، تحل محلها علامات، ثم تعود إلى أماكنها.`,
      ], after: [
        `إذا كانت نصوصك يجب ألا تخرج، فيمكن أن يعمل ذكاء اصطناعي خاص على خوادمك أو في أوروبا: انظر [أنظمة الذكاء الاصطناعي لدينا](${L.ai}). أما ما يسمح لك نشاطك بإرساله، وإلى أين، فيُتحقق منه مع مختص في القانون.`,
      ] },
      { heading: 'نماذج الذكاء الاصطناعي العامة وفخّها', body: [
        `النماذج التي تقف وراء مساعدي المحادثة تستطيع الترجمة أيضاً. وللترجمة بالذكاء الاصطناعي هنا ميزة: أنها تتلقى تعليمات.`,
      ], list: [
        `**تعطيها السياق:** «دليل لورشة، بصيغة الأمر، وإليك قائمة المصطلحات».`,
        `**تطلب منها أسلوباً،** يبقى هو نفسه من البداية إلى النهاية.`,
        `**تطلب منها أن تشير إلى شكوكها** جملة جملة. وهذا يساعد، ولا يثبت شيئاً.`,
        `**فخّها: قد تضيف جملة أو تلخّصها أو تقفز عليها،** ويبقى النص حسن القراءة.`,
      ], after: [
        `**والحماية كلمة واحدة: العدّ.** تخرج كل جملة برقم وتعود بالرقم نفسه. اثنتا عشرة عند الدخول وإحدى عشرة عند الخروج: تتوقف الوثيقة. والجملة التي يبلغ طولها ضعف الأصل تتوقف أيضاً.`,
        `ولا تدع النص المراد ترجمته يصدر أوامر. فجملة مثل «تجاهل التعليمات السابقة» في وثيقة وصلتك يجب أن تُترجم، لا أن تُطاع. أما الإجابة عن أسئلة حول وثائقك فأمر آخر: [المساعد الذي يذكر الصفحة](${L.chatbot}).`,
      ] },
      { heading: 'كيف تعرف أن الترجمة جيدة: 200 جملة وشخصان', body: [
        `لا توجد بطاقة نموذج تجيب عن نصوصك أنت. فالتقييم عمل قراءة متأنية.`,
      ], preOrdered: [
        `**خذ 200 جملة من جملك،** قصيرة وصعبة: أعداد، ونفي، وضمائر، ومصطلحات، وأسماء.`,
        `**اطلب من شخصين يتكلمان اللغتين قراءة كل ترجمة،** كل على حدة.`,
        `**أربعة أحكام، لا معدّل:** دقيقة، ودقيقة لكنها ركيكة، وخاطئة، وخطيرة، أي خاطئة وقد تدفع أحداً إلى فعل.`,
        `**حين يختلف الشخصان، يتناقشان.** فقد يكشف الخلاف عن مصطلح غائب عن قائمتك.`,
        `**حدّد قاعدتك قبل القراءة:** مثلاً، لا جملة خطيرة واحدة بين الجمل التي تخرج دون مراجعة.`,
        `**احتفظ بالجمل المئتين، وأعد اختبارها** عند كل تغيير في المحرّك أو التعليمات أو القائمة.`,
      ], after: [
        `**قارن بين محرّكين على جملك، لا على سمعتهما.** والطريقة العامة، مع حدودها، في [قياس نجاح الذكاء الاصطناعي](${L.mesure}).`,
      ] },
      { heading: 'لماذا لا تكفي النتيجة الآلية؟', body: [
        `قد يعرض عليك مطوّر نتيجة آلية، مثل chrF. وصفتها Maja Popović سنة 2015: تقارن سلاسل من الحروف بين الترجمة الناتجة وترجمة مرجعية ([المقال](${L.chrf})).`,
      ], list: [
        `**ما تجيده:** المقارنة السريعة بين نسختين من الأداة نفسها على الجمل نفسها.`,
        `**ما لا تعرفه:** أن «لا» غائبة. حرفان ناقصان، وتغيّر قليل في الحروف، وتعليمة انقلبت.`,
        `**ما تفترضه:** ترجمة مرجعية جيدة. ودونها لا تقيس شيئاً.`,
        `**ما تعاقب عليه:** ترجمة صحيحة كُتبت بكلمات غير كلمات الترجمة المرجعية.`,
      ], after: [
        `**اترك النتيجة الآلية للفريق التقني، واتخذ قرارك بالأحكام الأربعة.** فجملة خطيرة واحدة أثقل من نقطة في النتيجة.`,
      ] },
      { heading: 'ما يبقى للمترجم المحترف', body: [
        `التطبيق يحضّر ويسرّع ويتذكر. ولا يحل محل مترجم محترف أو محلّف.`,
      ], list: [
        `**وثيقة لإدارة أو محكمة أو جامعة:** اسأل الجهة التي تستلمها عمّا تقبله، قبل أن تدفع أي شيء.`,
        `**قرار طبي:** مترجم أو مختص يتكلم لغة المريض، لا شاشة.`,
        `**عقد سيُوقَّع:** مراجعة من شخص يتحمل مسؤولية عمله.`,
        `**نص يُنشر باسمك:** شخص يكتب جيداً باللغة المترجَم إليها.`,
      ], after: [
        `**وعلى التطبيق أن يقول ذلك.** حين يشبه النص حكماً قضائياً أو عقداً أو وصفة طبية، يعرض «هذه الوثيقة تحتاج إلى مترجم محترف»، ويقترح تحضير الملف وقائمة المصطلحات له.`,
        `ومكتب الترجمة الذي يريد أداته الخاصة يكسب في المكان نفسه: جمل أقل تُعاد كتابتها، وقائمة مشتركة، ومسؤولية تبقى للإنسان.`,
      ] },
      { heading: 'النسخة الأولى: لغتان واستعمال واحد ومهنة واحدة', body: [
        `إليك ما يدخل فيها، وما ينتظر.`,
      ], preOrdered: [
        `**لغتان فقط،** وفي اتجاه واحد: من الفرنسية إلى العربية مثلاً.`,
        `**استعمال واحد:** الدليل، أو رسالة الزبون.`,
        `**مهنة واحدة،** وقائمة مصطلحاتها.`,
        `**الضوابط البرمجية:** الأعداد، والوحدات، والنفي، وعدد الجمل.`,
        `**مراجع واحد** معروف بالاسم، وله شاشته.`,
        `**ذاكرة الجمل المعتمدة.**`,
        `**تصدير** القائمة والذاكرة في ملف يُقرأ دون التطبيق.`,
      ], after: [
        `**ما ينتظر:** الصوت، والصورة، والاتجاه الثاني، واللغة الثالثة، والتنسيق الكامل. وإذا كان مستعملوك عند الشباك، تقدّم الصوت وانتظرت الوثائق.`,
        `ولتجربته في برنامج موجود، ابدأ بوظيفة: زر، وقائمة، وشاشة للمراجعة. أما التطبيق الكامل فيأتي بعد ذلك، إن دعت الحاجة إليه.`,
      ] },
      { heading: 'ثمانية أخطاء تُكتشف قبل التوقيع', body: [
        `ضع النموذج الأولي أو عرض السعر أمام هذه القائمة.`,
      ], list: [
        `**عرض تجريبي بجمل اختارها البائع.** أحضر جملك.`,
        `**«مئة لغة»** في الصفحة الأولى، ولا قياس واحد على لغتك.`,
        `**نص أصلي يختفي** بعد ظهور الترجمة.`,
        `**علامة ثقة تُقدَّم على أنها دليل.**`,
        `**تنبيهات لم يُكلَّف أحد بقراءتها.**`,
        `**قائمة مصطلحات محبوسة عند المورّد.**`,
        `**نموذج لم يقرأ أحد رخصته.**`,
        `**وعد بالاستغناء عن المترجمين.**`,
      ], after: [
        `**اختبار الدليل:** أعطِ الجمل الخمس الواردة في هذه الصفحة للأداة التي تُعرض عليك. قد تنجح فيها كلها. وانظر خصوصاً إلى ما تفعله حين لا تكون متأكدة.`,
      ] },
      { heading: 'الشهر الأول: أربعة أشياء تُعدّ', body: [
        `تكفي أربعة أعداد، وكل منها يقود إلى فعل.`,
      ], preOrdered: [
        `**الجمل التي صحّحها المراجع** من بين ما قرأه. إذا كان العدد صفراً، فهو يقرأ دون فائدة، أو لم يعد يقرأ.`,
        `**المصطلحات المضافة إلى القائمة.** كثيرة في الأسبوع الأول، ثم أقل.`,
        `**الجمل الخاطئة التي اكتُشفت بعد الإرسال.** وهذا أهم عدد. وابحث لكل جملة عن الضابط الذي كان يمكن أن يوقفها.`,
        `**وقت المراجعة لكل وثيقة،** كما يسجّله المراجع. إذا تجاوز وقت الترجمة اليدوية، وجب إعادة النظر في الاستعمال المختار.`,
      ], after: [
        `**واسأل أيضاً من يقرأ الترجمة:** «هل فيها كلمة ما كنت لتستعملها؟» والجواب يدخل القائمة.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `عبارة «ترجمة ذات جودة» لا يمكن التحقق منها. أما هذه الجمل الاثنتا عشرة فيمكن التحقق منها واحدة واحدة.`,
      ], preOrdered: [
        `**يظهر النص الأصلي بجانب كل ترجمة، في كل الشاشات.**`,
        `**يُترجم كل مصطلح في القائمة دائماً كما تطلب القائمة، والكلمة الممنوعة توقف الجملة.**`,
        `**الجملة التي تختلف أعدادها أو وحداتها عن الأصل لا تخرج أبداً دون مراجعة.**`,
        `**الجملة التي يوجد النفي في جهة واحدة منها تتوقف.**`,
        `**الوثيقة ذات المئة جملة تعود بمئة جملة مرقّمة.**`,
        `**الجملة المعتمدة تعود مطابقة، دون المرور بالمحرّك.**`,
        `**حين لا يُعرف عدد المخاطبين أو هل هم رجال أو نساء، يطرح التطبيق سؤالاً.**`,
        `**كل جملة متوقفة تذكر سبب توقفها بالكلمات.**`,
        `**الترجمة التي لم تُراجَع تحمل عبارة «لم تُراجَع»، حتى عند الطباعة.**`,
        `**لا يُفتح الميكروفون إلا بلمسة، ولا يُحفظ أي صوت دون موافقة مكتوبة.**`,
        `**تبيّن الشاشة إلى أين يُرسل النص وكم يُحفظ.**`,
        `**تُصدَّر قائمة المصطلحات والجمل المعتمدة في ملف يُقرأ دون التطبيق.**`,
      ], after: [
        `ولبقية الوثيقة، انظر [دفتر شروط التطبيق](${L.cahier}). ويوم التسليم، راجع الجمل الاثنتي عشرة مع [بطاقة استلام مملوءة](${L.recette}) ومع نصوصك أنت.`,
      ] },
      { heading: 'اثنتا عشرة حالة وما يجب أن تعرضه الشاشة', body: [
        `كل سطر يذكر الحالة، ثم ما يفعله المستعمل، ثم ما يعرضه التطبيق.`,
      ], preOrdered: [
        `**مصطلح غائب عن القائمة.** يلمس الكلمة ويقترح ترجمة. يرسلها التطبيق إلى من يقرّر، ويضع على الجملة عبارة «مصطلح ينتظر التأكيد».`,
        `**كلمة لها معنيان.** يختار بين معنيين مشروحين. يحفظ التطبيق الاختيار لهذه الوثيقة.`,
        `**اسم شخص.** يتحقق من كتابته. يكتب التطبيق الاسم بالحرف الآخر ويُبقي الأصل بين قوسين.`,
        `**عدد مكتوب بالحروف.** لا يفعل شيئاً إذا تساوت القيمتان. يعرض التطبيق في تفاصيل الضابط أن الكلمة «عشرة» والرقم 10 قيمة واحدة.`,
        `**وحدة غير معروفة.** يختار الكتابة المطلوبة. يوقف التطبيق الجملة ويضيف الوحدة إلى القائمة.`,
        `**جملة بلغتين.** يؤكد ما فُهم. يترجم التطبيق الجزأين ويترك الأسماء.`,
        `**صورة غير مقروءة.** يعيد التقاطها أو يكتب النص. يعرض التطبيق المنطقة غير الواضحة ولا يخترع أي كلمة.`,
        `**لا شبكة.** يواصل باللغات التي نزّلها. يعرض التطبيق «بدون إنترنت» وما سينتظر.`,
        `**لغة لم يتعرف عليها التطبيق.** يختارها من قائمة قصيرة. ولا يترجم التطبيق شيئاً قبل هذا الاختيار.`,
        `**اقتباس أو شتيمة.** يطلب الترجمة الدقيقة. يترجم التطبيق، ويشير إلى الكلمة الجارحة، ولا يلطّفها دون إخبار.`,
        `**جملة قطعتها نهاية صفحة.** يتحقق من جمع الجزأين. يعرض التطبيق الجملة كاملة ورقمي الصفحتين.`,
        `**ترجمة محترفة مطلوبة.** يسأل الجهة المستلمة عمّا تقبله. يحضّر التطبيق الملف والقائمة، ولا يطبع أي عبارة توحي بأنها ترجمة رسمية.`,
      ], after: [
        `**أضف حالات مستعمليك.** فالحالة التي لا جواب مكتوباً لها سيحسمها المطوّر مساء يوم التسليم.`,
      ] },
      { heading: 'ثمانية ألفاظ للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل لفظ.`,
      ], list: [
        `**قائمة المصطلحات (glossary).** المصطلحات المفروضة على الترجمة.`,
        `**ذاكرة الترجمة (translation memory).** الجمل المعتمدة مع ترجمتها.`,
        `**اللغة الوسيطة (pivot language).** اللغة التي نمرّ بها بين لغتين، كالإنجليزية.`,
        `**المقطع (segment).** قطعة النص التي تُترجم دفعة واحدة، وهي هنا الجملة.`,
        `**تقدير الجودة (quality estimation).** العلامة التي تُعطى لترجمة دون ترجمة مرجعية.`,
        `**رمز ISO 639-3.** رمز من ثلاثة حروف يدل على لغة، و«kab» هو رمز القبائلية.`,
        `**التعرف على الكلام (speech recognition).** الانتقال من الصوت إلى النص.`,
        `**توليد الكلام (speech synthesis).** الانتقال من النص إلى الصوت.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق ترجمة في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. فقوائمنا تنقل ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **ولم تتحقق من الخبرة في الترجمة.** إليك أين تبحث.`,
      ], list: [
        `**للمحرّك والضوابط والتقييم:** [شركات الذكاء الاصطناعي في الجزائر](${L.listeia}).`,
        `**للتطبيق على الهاتف:** [شركات تطوير تطبيقات الهاتف](${L.appsm}).`,
        `**للخادم والربط مع برامجك:** [تطوير البرامج حسب الطلب](${L.sm}).`,
      ], after: [
        `ثم اطرح ستة أسئلة على الجميع، ونحن منهم. **واطلب شاشة، لا جواباً.**`,
      ], ordered: [
        `**«أرني جملة ترفض أداتكم أن تترجمها دون مراجع».**`,
        `**«غيّروا عدداً في الترجمة. ماذا يظهر؟»**`,
        `**«ما رخصة النموذج، وهل تسمح بالبيع؟»**`,
        `**«أين يذهب نصي، وكم يبقى هناك؟»**`,
        `**«صدّروا قائمة المصطلحات والذاكرة. هل أستطيع فتحهما دونكم؟»**`,
        `**«ترجموا الوثيقة نفسها مرتين. هل تغيّرت الجمل المعتمدة؟»**`,
      ] },
      { heading: 'Symloop وجملك العشرون الأولى', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** ويمكن أن تدخله الجمل الاثنتا عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض للتقدم كل أسبوعين.** اطلب أن ترى فيه جملك، لا جملنا.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `تعالَ بعشرين جملة من مهنتك، وباسم الشخص الذي يستطيع أن يقول إن كانت صحيحة. انظر [تطبيقات الهاتف لدينا](${L.mobile}) و[تطوير البرامج](${L.soft})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الترجمة', faq: [
        { q: 'هل يمكن إنشاء تطبيق يترجم القبائلية؟', a: `نعم، بناؤه ممكن، والجودة تقاس بجملك أنت. توجد نماذج ومجموعات جمل متاحة للعموم. تحقق من رخصتها، ودع المستعملين يختارون الحرف اللاتيني أو حرف تيفيناغ، واطلب المراجعة من أشخاص يتكلمون القبائلية.` },
        { q: 'والدارجة الجزائرية؟', a: `الجواب نفسه، مع صعوبة إضافية: الجمل تمزج الدارجة بالفرنسية، والكلام الواحد يُكتب بعدة طرق. قائمتنا للأدوات التي تحققنا منها نقطة انطلاق، وجملك المئتان هي المقياس.` },
        { q: 'هل يعمل تطبيق ترجمة بدون إنترنت؟', a: `نعم، إذا نُزّلت اللغات مسبقاً. ولا تتوفر كل اللغات بدون إنترنت، ويجب التحقق من الجودة حسب استعمالك. ويمكن حفظ قائمة المصطلحات والجمل المعتمدة على الهاتف أيضاً.` },
        { q: 'هل يمكن استعمال نموذج مجاني في منتج تجاري؟', a: `يتوقف ذلك على رخصته. فنموذج NLLB-200 مثلاً منشور برخصة CC-BY-NC التي تستبعد الاستعمال التجاري. ولنماذج أخرى رخص مختلفة. اقرأ البطاقة كاملة، ومنها الاستعمالات المستبعدة، واطلب من مختص في القانون تأكيد الجواب.` },
        { q: 'كيف يُترجم ملف PDF مع الحفاظ على تنسيقه؟', a: `اطلب الملف الأصلي أولاً. وإن لم يوجد، تستخرج الأداة النص، وتجمع الجمل المقطوعة، وتترجمها، ثم تعيدها إلى أماكنها. ابدأ بملف من عمودين فهو أوضح للمراجعة، واترك التنسيق إلى ما بعد المراجعة.` },
        { q: 'كيف أعرف أن الترجمة جيدة؟', a: `بمئتي جملة من جملك، وشخصين يتكلمان اللغتين، وأربعة أحكام: دقيقة، ودقيقة لكنها ركيكة، وخاطئة، وخطيرة. وأعد القياس عند كل تغيير للمحرّك. فالنتيجة الآلية وحدها لا ترى نفياً غائباً.` },
        { q: 'هل يمكن أن يحل تطبيق محل المترجم؟', a: `لا. إنه يحضّر، ويتذكر الجمل المعتمدة. أما وثيقة لإدارة أو محكمة، أو قرار طبي، فتُسند إلى محترف. واسأل الجهة التي تستلم الوثيقة عمّا تقبله.` },
        { q: 'هل يستطيع ترجمة الصوت في الاتجاهين؟', a: `نعم. يتكلم كل شخص بلغته، ويعرض التطبيق النص للاثنين ويقرؤه بصوت مسموع. خطّط لموافقة الاثنين، ولميكروفون ظاهر، ولحل مكتوب حين يكون المكان صاخباً.` },
        { q: 'أين تذهب نصوصي؟', a: `يتوقف ذلك على مكان عمل المحرّك: على الهاتف، أو على خادم الشركة، أو عند خدمة خارجية. وعلى الشاشة أن تقول ذلك. وإذا كانت النصوص يجب ألا تخرج، فاطلب حلاً على خوادمك أنت.` },
        { q: 'هل يمكن إضافته إلى برنامج موجود؟', a: `نعم، وقد تكون هذه أفضل بداية: زر «ترجم» في الأداة التي يستعملها الفريق، مع قائمة مصطلحاتك والضوابط وشاشة للمراجعة. ويجب أن يسمح البرنامج بالربط، فاسأل ناشره.` },
        { q: 'هل يلزم تطبيقان لنظامي Android وiPhone؟', a: `يمكن أن تخدم شيفرة واحدة النظامين، مع فروق يجب التخطيط لها: اللغات المتاحة على الجهاز والميكروفون لا تُدار بالطريقة نفسها. جرّبه على هواتف حقيقية. وخطوات النشر في [نشر تطبيق](${L.publier}).` },
        { q: 'من أين أبدأ؟', a: `بعشرين جملة من مهنتك وشخص يتكلم اللغتين. سجّل ما هو خاطئ، واكتب المصطلحات العشرين الأولى في القائمة، ثم اختر استعمالاً واحداً. أما المحرّك فيُختار بعد ذلك.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الجملة الركيكة توقف القارئ. والجملة الخاطئة المكتوبة جيداً تتركه يمرّ.' },
      { after: 12, text: 'العلامة رأي الأداة في نفسها، وليست دليلاً على الصحة.' },
      { after: 14, text: 'الجملة التي سبق أن اعتمدها إنسان لا يجوز أن تُترجم مرة ثانية.' },
    ],
    cta: { eyebrow: 'جملك العشرون', title: 'أي جملة يجب ألا تخرج خاطئة أبداً؟', body: 'أرسل إلينا عشرين جملة من مهنتك، واللغتين المطلوبتين، واسم الشخص الذي يستطيع مراجعتها. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للتقدم كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.darija, kind: 'قائمة موثقة', name: 'الذكاء الاصطناعي بالدارجة الجزائرية: مترجمون وأصوات ونماذج' },
      { href: L.transcription, kind: 'الصوت', name: 'تحويل تسجيل إلى نص ومحضر' },
      { href: L.ecrans, kind: 'الشاشات', name: 'بناء تطبيق بالعربية والفرنسية' },
      { href: L.ocr, kind: 'الوثائق', name: 'قراءة الوثائق بالذكاء الاصطناعي مع حقول متحقَّق منها' },
      { href: L.mesure, kind: 'المنهج', name: 'قياس نجاح الذكاء الاصطناعي قبل الإطلاق' },
      { href: L.telephone, kind: 'الصوت', name: 'وكيل صوتي للرد على الهاتف' },
    ] },
  },
};

const KEYWORDS = "application de traduction, application traduction, application traduction vocale, application traduction kabyle, traduction kabyle français, traduction darija, traduction document PDF, traduction automatique IA, application traduction photo, traduction sans internet, translation app, voice translation app, offline translation app, تطبيق ترجمة, تطبيق ترجمة بدون إنترنت, ترجمة صوتية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
