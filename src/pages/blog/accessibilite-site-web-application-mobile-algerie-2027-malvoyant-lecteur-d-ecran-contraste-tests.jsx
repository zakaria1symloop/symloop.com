import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests.mjs';

const SLUG = 'accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests';
const FIGURES = ['marches', 'contraste', 'voix', 'texte', 'essais'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  agences: '/top-agences-creation-site-web-algerie/',
  web: '/agences-web-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  infos: '/entreprises-informatiques-algerie/',
  maquette: '/blog/maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  vocal: '/blog/agent-vocal-ia-standard-telephonique-ia-algerie-2027-appels-manques-prise-de-rendez-vous-francais-arabe-darija-temps-de-reponse-transfert/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  cahiersite: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  talkon: 'https://support.google.com/accessibility/android/answer/6007100?hl=fr',
  voiceover: 'https://support.apple.com/fr-fr/guide/iphone/iph3e2e415f/ios',
  nvda: 'https://www.nvaccess.org/about-nvda/',
  contrast: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
  wcag: 'https://www.w3.org/TR/WCAG22/',
  android: 'https://developer.android.com/guide/topics/ui/accessibility/apps',
  tools: 'https://www.w3.org/WAI/test-evaluate/tools/selecting/',
  involve: 'https://www.w3.org/WAI/test-evaluate/involving-users/',
  scanner: 'https://support.google.com/accessibility/android/answer/6376570?hl=fr',
  rgaa: 'https://accessibilite.numerique.gouv.fr/',
};

const CONTENT = {
  fr: {
    kind: 'Boutique, école, clinique, institution, fondateurs · Lire, écouter, commander sans aide · Algérie · 2027',
    title: 'Accessibilité d’un site web et d’une application en Algérie (2027) : que tout le monde puisse commander sans aide',
    dek: 'Une personne vous dit qu’elle n’arrive pas à utiliser votre site. Voici ce qui l’arrête, comment le réparer, et cinq essais que vous pouvez faire cette semaine, sans savoir coder.',
    publishedAt: 'Décembre 2026', readTime: '38 min de lecture', author: 'Symloop', about: ['Accessibilité d’un site web', 'Accessibilité web', 'Accessibilité numérique', 'Application pour malvoyant', 'Lecteur d’écran', 'WCAG', 'Contraste', 'Test accessibilité site web'],
    intro: [
      `**Accessibilité d’un site web ou d’une application : une personne qui voit mal, ne voit pas, entend mal, ne peut pas tenir une souris ou n’a qu’une main libre peut y faire la même chose que tout le monde, sans aide.** Cela se construit avec un texte lisible, des boutons qui ont un nom, des formulaires qui expliquent les erreurs avec des mots, et cela se vérifie avec cinq essais simples.`,
      `Cette page est écrite pour une direction, une boutique, une école, une clinique, une institution ou une personne qui fonde un projet. Vous venez d’apprendre qu’un client, un parent d’élève ou un collègue ne peut pas utiliser votre site. Vous n’avez pas besoin de savoir coder.`,
      `**Vous cherchez plutôt une application pour vous, ou pour un proche qui voit mal ?** La troisième partie est pour vous. Elle est courte, et elle mène aux pages d’aide officielles.`,
      `**Deux précisions, une seule fois.** La boutique, ses vingt-quatre visiteurs, ses trente obstacles et tous les comptes sont des exemples construits, pas des mesures. Les rapports de contraste, eux, sont réels : ils sont calculés à partir des couleurs dessinées. Les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'La porte est ouverte, en haut de trois marches', body: [
        `La scène est construite pour l’exemple. Une boutique ouvre sa vente en ligne. Une cliente fidèle voit mal : elle a réglé son téléphone sur un grand texte. Chez elle, le bouton « Commander » glisse sous le bord de l’écran et disparaît. Elle appelle la boutique et commande par téléphone. Un jour, elle commande ailleurs.`,
        `La même semaine, un livreur en plein soleil n’arrive pas à lire l’adresse, écrite en gris pâle. Un parent qui porte un enfant vise trois fois une croix minuscule, et abandonne.`,
      ], after: [
        `Personne n’a rien remarqué : le site marchait. **Personne n’avait mal travaillé non plus. Personne n’avait essayé de cette façon.**`,
        `Imaginez une boutique dont la porte est ouverte, en haut de trois marches. Qui monte facilement ne voit pas les marches. Une rampe sert à la personne en fauteuil roulant. Elle sert aussi à la poussette, au chariot de cartons, à la valise et au client fatigué.`,
        `**Cette page parle d’un seul sujet : les marches devant la porte, et comment les enlever.** Une marche est un obstacle. Une rampe est une réparation. La porte ouverte, c’est la commande terminée.`,
      ] },
      { heading: 'Site web accessible : un exemple en une minute', body: [
        `Prenons un seul écran, celui d’un produit. Il est accessible quand ces cinq phrases sont vraies.`,
      ], list: [
        `**On peut le lire.** Le texte se détache du fond, et il s’agrandit sans rien perdre.`,
        `**On peut l’écouter.** La photo, le prix et chaque bouton ont un nom qu’une voix peut dire.`,
        `**On peut s’en servir sans souris.** Avec un clavier, avec un doigt qui tremble, avec une seule main.`,
        `**On comprend ses erreurs.** Un message dit ce qui manque et comment le corriger.`,
        `**Rien n’est dit par la couleur seule.** « Épuisé » est écrit, pas seulement rouge.`,
      ], after: [
        `Le reste de la page explique comment y arriver, dans quel ordre, et comment le vérifier. Trois sujets voisins ont leur propre page : [la maquette d’une application](${L.maquette}), avant de coder ; [l’arabe et le français dans une même application](${L.arabe}) ; et [la vitesse avec un réseau faible](${L.lente}).`,
      ] },
      { heading: 'Vous cherchez une application pour malvoyant ou non voyant', body: [
        `**La première application est peut-être déjà dans le téléphone.** Elle s’appelle un lecteur d’écran : une voix lit ce que l’écran affiche, et l’on se déplace avec des gestes. Regardez là avant d’installer quoi que ce soit.`,
      ], list: [
        `**Sur Android : TalkBack.** Ouvrez Paramètres, puis Accessibilité, puis TalkBack. Le chemin peut changer un peu d’un téléphone à l’autre ([la page d’aide de Google](${L.talkon})).`,
        `**Sur iPhone : VoiceOver.** Ouvrez Réglages, puis Accessibilité, puis VoiceOver. On peut aussi le demander à Siri ([la page d’aide d’Apple](${L.voiceover})).`,
        `**Sur un ordinateur Windows : NVDA.** C’est un lecteur d’écran gratuit, à télécharger sur le site de l’organisation qui le publie ([la page](${L.nvda})).`,
        `**Pour une personne qui voit encore un peu.** Dans les mêmes réglages d’accessibilité, cherchez la taille du texte, le texte en gras, le zoom ou l’agrandissement, et l’inversion des couleurs.`,
      ], after: [
        `**Un conseil avant de commencer : les gestes changent dès que la voix est active.** Lisez d’abord comment l’éteindre. Avec TalkBack, on touche un élément pour l’entendre, puis on touche deux fois pour l’ouvrir. Prévoyez une demi-heure calme, à deux, avec une application que la personne connaît déjà.`,
        `Un lecteur d’écran ne peut dire que ce que l’application contient. C’est le sujet de la suite : ce que doit faire la personne qui possède le site.`,
      ] },
      { heading: 'Qui s’arrête, et pendant combien de temps', body: [
        `On imagine un petit groupe, toujours le même. Regardez plutôt les situations. Elles durent toute une vie, quelques semaines, ou un après-midi.`,
      ], list: [
        `**Tout le temps.** Des personnes aveugles, des personnes malvoyantes, des personnes sourdes, une personne dont la main tremble, une personne qui confond le rouge et le vert, une personne qui lit lentement.`,
        `**Quelques semaines.** Un bras dans le plâtre, une opération des yeux, des lunettes cassées, une souris en panne.`,
        `**Cet après-midi.** Le plein soleil, un enfant dans les bras, un écran fendu, le bruit du marché, un vieux téléphone, la fatigue.`,
      ], after: [
        `**Ce qui aide une personne tous les jours en aide beaucoup d’autres un jour donné.** Un texte bien contrasté sert à la cliente qui voit mal et au livreur au soleil. Des sous-titres servent à une personne sourde et à quelqu’un dans un bus.`,
        `Ces personnes sont vos clients, vos collègues, les parents de vos élèves, vos fournisseurs. Elles ne demandent pas une faveur. Elles viennent commander.`,
      ] },
      { heading: 'Quelles marches enlevez-vous ?', body: [
        `Dans l’exemple, vingt-quatre personnes viennent commander cette semaine. Six marches se trouvent devant la porte. Certaines personnes sont arrêtées par une seule marche, d’autres par deux ou trois. Quatre passent toujours.`,
        `**Cochez les marches que vous enlevez,** et regardez qui arrive jusqu’à la porte.`,
      ], visual: 'marches', after: [
        `Au départ, 4 personnes finissent leur commande et 20 s’arrêtent. Un texte plus foncé en laisse passer 2 de plus. Un texte qui s’agrandit, ajouté au premier, en laisse passer encore 4 : on arrive à 10.`,
        `**Les marches se cumulent.** Trois visiteurs écoutent l’écran. Donner un nom aux boutons suffit à un seul d’entre eux. Les deux autres rencontrent encore la souris obligatoire, ou une erreur sans mots.`,
        `**Et quand les six marches sont enlevées, deux personnes s’arrêtent quand même.** L’une n’a plus de crédit, l’autre cherche un produit absent. L’accessibilité ne résout pas tout. Elle enlève ce qui dépend de vous.`,
      ] },
      { heading: 'Les dix réparations les plus utiles', body: [
        `Chacune tient en trois temps : ce que la personne rencontre, ce que l’on veut, et comment on voit que c’est fait.`,
      ], preOrdered: [
        `**Le contraste du texte.** Elle rencontre un gris pâle sur blanc. On veut un texte qui se détache. C’est fait quand le rapport calculé atteint 4,5:1 pour le texte courant.`,
        `**Le texte qui s’agrandit.** Elle rencontre des mots coupés. On veut une page qui s’allonge. C’est fait quand tout reste lisible et utilisable à 200 %.`,
        `**Le nom des boutons et des images.** Elle entend « bouton » et rien d’autre. On veut « Ajouter au panier, bouton ». C’est fait quand on commande les yeux fermés.`,
        `**Le clavier, et le repère visible.** Elle appuie sur Tab et ne sait plus où elle est. On veut un cadre net autour de l’élément actif. C’est fait quand la souris reste dans le tiroir.`,
        `**La couleur, jamais seule.** Elle voit deux pastilles identiques. On veut un mot ou une forme en plus. C’est fait quand la page imprimée en gris reste claire.`,
        `**La taille des cibles.** Elle vise une croix minuscule. On veut une zone large, avec de l’espace autour. C’est fait quand on la touche avec le pouce, en marchant.`,
        `**Les erreurs en mots.** Elle voit un cadre rouge. On veut « Il manque un chiffre au numéro », à côté du champ. C’est fait quand une autre personne corrige sans demander.`,
        `**Les titres et l’ordre de la page.** Elle écoute tout depuis le début, à chaque fois. On veut de vrais titres, dans l’ordre. C’est fait quand on peut sauter de titre en titre.`,
        `**Les sous-titres et le texte des vidéos.** Elle voit des lèvres bouger. On veut les paroles écrites. C’est fait quand on comprend la vidéo sans le son.`,
        `**Le temps et la connexion, sans jeu de mémoire.** Elle est déconnectée au milieu du paiement. On veut du temps, et un mot de passe que l’on peut coller. C’est fait quand on peut s’arrêter cinq minutes et reprendre.`,
      ], after: [
        `**Une bonne nouvelle : une marche se répare une seule fois.** Si le bouton « Ajouter au panier » est un composant commun, le corriger une fois le corrige sur tous les écrans qui l’utilisent. Demandez à votre équipe si c’est le cas chez vous.`,
      ] },
      { heading: 'Le contraste : la même enseigne, cinq peintures', body: [
        `Le contraste compare la clarté du texte et celle du fond. Il s’écrit comme un rapport, de 1:1, invisible, à 21:1, noir sur blanc. Les règles du W3C pour le web, les WCAG, demandent au moins 4,5:1 pour le texte courant et 3:1 pour le grand texte, c’est-à-dire à partir de 18 points, ou de 14 points en gras. Elles précisent que l’on n’arrondit pas : 4,499:1 n’atteint pas 4,5:1 ([la page](${L.contrast})).`,
        `**Choisissez une peinture,** et regardez la même enseigne à l’ombre, au soleil et vue floue.`,
      ], visual: 'contraste', after: [
        `Le gris pâle donne 2,0:1 : il ne suffit nulle part. L’orange donne 3,5:1 : il suffit pour un grand titre, pas pour une adresse. Le blanc sur vert foncé donne 6,4:1, et le bleu foncé 9,7:1.`,
        `**Le gris moyen est le plus instructif.** Un œil reposé le lit sans y penser. Son rapport est de 4,4:1 : il passe juste sous le seuil. Votre œil, sur votre bon écran, n’est donc pas un instrument de mesure.`,
        `Le soleil et le flou sont des effets de dessin, pour donner une idée. Le rapport, lui, est calculé avec la formule des WCAG. Demandez-le pour chaque couple de couleurs de votre site.`,
      ] },
      { heading: 'La couleur de votre marque ne passe pas ? Gardez-la', body: [
        `Notre orange d’exemple, code D9661F, donne 3,5:1 sur blanc. Il n’y a pas à changer de marque. Il faut changer son emploi.`,
      ], list: [
        `**La couleur vive pour les grandes formes.** Un bandeau, une illustration, un fond de carte sans texte.`,
        `**Une teinte plus foncée de la même famille pour les mots.** Le code A84A10 donne 5,7:1 sur blanc, et l’œil reconnaît encore l’orange.`,
        `**Du texte foncé sur la couleur vive.** Un mot bleu nuit sur un bouton jaune peut mieux se lire qu’un mot blanc. Calculez les deux.`,
        `**Une liste courte, écrite.** Quatre ou cinq couples « texte et fond » autorisés, avec leur rapport. Toute l’équipe s’en sert.`,
      ], after: [
        `**Un site accessible n’est pas un site triste.** Il a des couleurs, des photos et du caractère. Il choisit seulement avec soin celles qui portent des mots.`,
      ] },
      { heading: 'Ce que l’oreille reçoit', body: [
        `Un bouton sans nom est une porte sans enseigne. Le lecteur d’écran dit « bouton », et rien d’autre. À l’œil, tout va bien : l’icône est là.`,
        `**Voici un écran de produit, identique dans les quatre cas.** Choisissez les noms que l’équipe lui a donnés, et lisez ce que la voix prononce. L’exemple est simplifié : les mots exacts dépendent du lecteur et de la langue.`,
      ], visual: 'voix', after: [
        `Dans cet exemple construit, sans nom, la voix annonce 10 éléments, dont 8 ne disent rien d’utile. Le prix, affiché dans une image, reste muet. Il faut 17 gestes pour arriver au dernier bouton, et rien ne dit que c’est le bon.`,
        `**Un nom laissé par la machine ne vaut pas mieux.** « IMG_2041 » et « button4 » ont un sens pour un ordinateur. Et le même nom partout, « En savoir plus » cinq fois, fait entendre le prix sans permettre de commander.`,
        `Avec des noms choisis, 9 éléments sont annoncés, tous utiles. La vague décorative se tait. La commande demande 8 gestes au lieu de 17.`,
      ] },
      { heading: 'Écrire un bon nom : cinq exemples', body: [
        `Un bon nom dit ce que la chose fait ou ce qu’elle apprend. Il est court. Il ne commence pas par « image de » : la voix l’annonce déjà.`,
      ], list: [
        `**Une image décorative.** À éviter : « vague bleue 3 ». Mieux : aucun nom, laissé vide exprès, pour que la voix passe.`,
        `**La photo d’un produit.** À éviter : « photo ». Mieux : « Théière bleue à anse de bois, un litre ».`,
        `**Une icône qui agit.** À éviter : « cœur ». Mieux : « Garder pour plus tard ». Le nom dit l’action, pas le dessin.`,
        `**Un lien.** À éviter : « cliquez ici ». Mieux : « Voir les horaires de la clinique ». Lu seul, il a encore un sens.`,
        `**Un graphique.** À éviter : « graphique ». Mieux : « Inscriptions par mois, en hausse depuis septembre », et les nombres dans un tableau juste dessous.`,
      ], after: [
        `**La question qui aide : si je décrivais cette page au téléphone, que dirais-je ici ?** Si vous ne diriez rien, l’image est une décoration.`,
        `Écrivez ces noms avec la personne qui connaît les produits. Elle sait que l’anse est en bois.`,
      ] },
      { heading: 'Le texte grandit : l’écran suit ou non', body: [
        `Revenons à la cliente fidèle. Son téléphone affiche un texte plus grand, dans toutes ses applications. Les WCAG demandent que le texte puisse être agrandi jusqu’à 200 % sans perte de contenu ni de fonction, avec des exceptions pour les sous-titres et le texte en image ([critère 1.4.4](${L.wcag})).`,
        `**Faites glisser la taille du texte.** À gauche, un écran aux boîtes figées. À droite, le même écran avec des boîtes souples.`,
      ], visual: 'texte', after: [
        `Dans l’exemple construit, à 120 %, le bouton de l’écran figé est encore entier, mais 3 mots sont déjà coupés. À 130 %, le bouton est à moitié sorti. À 150 %, il a disparu, et la cliente ne peut pas savoir qu’il existe.`,
        `**L’écran souple n’a rien de magique : il s’allonge.** À 200 %, il compte 14 lignes et mesure 2,8 écrans de haut. Elle fait défiler plus longtemps, et elle commande.`,
        `La phrase à dire à l’équipe est simple : aucune hauteur fixe autour d’un texte, et aucun mot coupé par trois points sans moyen de le lire en entier.`,
      ] },
      { heading: 'Les formulaires : là où l’on perd les gens', body: [
        `Une personne peut lire toute la boutique et s’arrêter à la dernière page. Le formulaire est un endroit où l’on demande un effort. Il doit rendre cet effort petit.`,
      ], list: [
        `**L’étiquette reste visible.** « Numéro de téléphone » est écrit au-dessus du champ. Un mot gris dans le champ disparaît dès que l’on tape.`,
        `**Un exemple accompagne la règle.** « Dix chiffres, comme 0550 00 00 00 ».`,
        `**L’erreur est écrite, à côté du champ.** « Il manque un chiffre », pas seulement un cadre rouge. Le lecteur d’écran la lit au bon moment.`,
        `**Rien ne s’efface.** Après une erreur, les onze autres réponses sont toujours là.`,
        `**On ne demande pas deux fois la même chose.** Dans une même démarche, une adresse déjà donnée est remplie ou proposée. C’est le critère 3.3.7 des WCAG, avec quelques exceptions.`,
        `**Le code reçu par SMS se colle.** Le critère 3.3.8 demande qu’une connexion ne repose pas seulement sur la mémoire ou la résolution d’une énigme, sauf si une autre voie ou une aide existe ([les deux critères](${L.wcag})). Un champ qui accepte le collage aide beaucoup. Six petites cases qui le refusent font l’inverse.`,
      ], after: [
        `La construction d’un formulaire complet, avec l’accusé de réception et les doublons, est dans [faire un formulaire en ligne](${L.formulaire}).`,
      ] },
      { heading: 'Pages en arabe et en français : dites la langue', body: [
        `Un lecteur d’écran choisit sa prononciation d’après la langue déclarée dans la page. Si une page en arabe se déclare en français, la voix peut lire de travers, ou se taire.`,
      ], list: [
        `**Chaque page déclare sa langue.** Une ligne dans le code. Demandez à la voir sur la version arabe et sur la version française.`,
        `**Chaque passage aussi.** Une phrase en français dans une page en arabe porte sa propre déclaration.`,
        `**Le sens de lecture est donné par la page,** de droite à gauche pour l’arabe, et pas seulement par la mise en forme.`,
        `**Un texte arabe en image est muet.** Une belle calligraphie en photo ne se lit pas à voix haute, ne s’agrandit pas proprement et ne se copie pas. Mettez aussi le texte.`,
        `**Les abréviations et les nombres s’écoutent.** « Dim-jeu 8h-16h » peut donner un résultat étrange. « Du dimanche au jeudi, de 8 h à 16 h » est plus sûr.`,
      ], after: [
        `**Écoutez chaque page dans ses deux langues, avec la voix de votre téléphone.** Nous ne disons rien de la qualité des voix arabes : elle dépend de l’appareil, de la voix installée et de votre texte. Votre oreille jugera.`,
        `Tout ce qui concerne le miroir des écrans, les chiffres et les polices est dans [l’arabe et le français dans une même application](${L.arabe}).`,
      ] },
      { heading: 'Rendre une application mobile accessible', body: [
        `Les mêmes idées valent dans une application. Sept points sont propres au téléphone.`,
      ], list: [
        `**Le nom des icônes.** Le panier, la loupe, la croix : chacun a un nom écrit par l’équipe.`,
        `**L’ordre de lecture.** La voix suit l’ordre logique : le produit, son prix, puis son bouton.`,
        `**La taille de texte du téléphone est respectée.** L’application suit le réglage que la personne a déjà choisi.`,
        `**Un geste a toujours son bouton.** Glisser pour supprimer est pratique. Un bouton « Supprimer » doit exister aussi.`,
        `**Des cibles larges.** La documentation d’Android recommande des zones tactiles d’au moins 48 sur 48 dp, une unité qui ne dépend pas de l’écran ([la page](${L.android})). Sur le web, le critère 2.5.8 des WCAG fixe un minimum de 24 sur 24 pixels CSS, avec des exceptions.`,
        `**Debout ou couché.** Un téléphone fixé sur un fauteuil ne tourne pas. L’écran s’adapte à lui.`,
        `**Des notifications complètes.** « Votre commande est prête, dépôt Nord » s’écoute mieux que « Du nouveau ! ».`,
      ], after: [
        `Demandez à l’équipe d’activer le lecteur d’écran pendant la construction, sur un écran terminé, puis sur le suivant. Voyez aussi [nos applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Menus, affiches, vidéos, cartes : quand l’information est enfermée', body: [
        `Une photo d’un texte ne dit rien. Le menu du restaurant, la liste des fournitures, l’affiche des horaires : l’œil les lit, la voix passe.`,
      ], list: [
        `**Une affiche ou une liste de prix en photo.** Écrivez le même texte sous l’image.`,
        `**Un PDF.** Un document scanné est une photo. Partez du fichier d’origine, avec de vrais titres, ou publiez une page web à la place.`,
        `**Une vidéo.** Des sous-titres, relus par une personne. Et une ligne qui dit ce que l’on voit, si c’est important.`,
        `**Un message vocal.** Trois phrases écrites à côté. Elles servent aussi à la personne qui est en réunion.`,
        `**Une carte.** L’adresse en mots, avec un repère : « à côté de la poste, entrée par la cour ».`,
        `**Une fenêtre de discussion.** Elle s’ouvre et se ferme au clavier, et ne couvre pas le bouton « Commander ».`,
        `**Une énigme contre les robots.** Jamais seule. Une image à déchiffrer arrête des clients bien réels. Il faut un autre chemin.`,
      ], after: [
        `**Offrez aussi une voie humaine.** Un numéro de téléphone lisible reste un excellent moyen d’accès. Un accueil vocal peut l’aider quand personne ne décroche : [agent vocal au téléphone](${L.vocal}).`,
      ] },
      { heading: 'L’IA peut proposer, une personne relit', body: [
        `Vous avez trois cents photos sans description. Un système d’IA peut proposer un premier texte pour chacune. C’est un brouillon.`,
      ], list: [
        `**Elle décrit ce qui se voit.** « Théière bleue sur une table. » Elle ne sait pas que l’anse est en bois d’olivier, ni que le couvercle est vendu à part.`,
        `**Elle peut se tromper avec assurance.** Une taille, une matière ou un nom inventé peuvent coûter un retour.`,
        `**La personne qui connaît le produit relit.** Elle corrige, raccourcit, ou écrit « décoration ».`,
        `**Mesurez sur vos photos.** Prenez-en cinquante, comptez les descriptions gardées, corrigées et jetées. Décidez ensuite.`,
      ], after: [
        `Voyez [nos systèmes d’IA](${L.ai}) si le nombre de documents rend ce travail impossible à la main.`,
      ] },
      { heading: 'Qui trouve quoi ?', body: [
        `Trente obstacles sont cachés dans le site de l’exemple. Six essais permettent d’en chercher. Chaque obstacle est montré par un, deux ou trois essais, et deux d’entre eux par aucun.`,
        `**Cochez les essais que vous faites,** et regardez les pavés de la rue. La répartition est inventée : elle ne mesure aucun outil réel.`,
      ], visual: 'essais', after: [
        `Dans cet exemple, l’outil automatique seul montre 6 obstacles sur 30. Ajoutez le lecteur d’écran : 15. Faites les cinq premiers essais, sans la personne concernée : 24. Avec les six : 28.`,
        `**Le W3C l’écrit pour les vrais outils : « tools can’t do it all ».** Les outils ne peuvent pas tout faire, et un jugement humain est nécessaire ([la page](${L.tools})).`,
        `**Et il en reste deux.** C’est pour eux que votre page de contact doit accueillir un message. Un modèle est plus bas.`,
      ] },
      { heading: 'Tester l’accessibilité d’un site web : cinq essais cette semaine', body: [
        `Vous n’avez rien à acheter. Prenez votre chemin le plus important, par exemple « trouver un produit et le commander », et refaites-le cinq fois.`,
      ], preOrdered: [
        `**Sans souris.** Sur un ordinateur, rangez-la. Avancez avec la touche Tab, reculez avec Maj et Tab, validez avec Entrée. Voyez-vous toujours où vous êtes ? Arrivez-vous à la fin ?`,
        `**Texte à 200 %.** Dans le navigateur, appuyez sur Ctrl et + jusqu’à 200 %. Sur le téléphone, montez la taille du texte dans les réglages. Cherchez les mots coupés et le bouton disparu.`,
        `**Avec la voix, écran couvert.** Lisez d’abord comment éteindre TalkBack ou VoiceOver, car les gestes changent. Entraînez-vous sur une page simple. Puis posez une feuille sur l’écran, et commandez.`,
        `**Au soleil, d’une main.** Sortez à midi. Baissez la luminosité. Tenez un sac dans l’autre main. Lisez l’adresse, touchez la croix, payez.`,
        `**En gris.** Imprimez la page en nuances de gris, ou passez l’écran en gris dans ses réglages. Sait-on encore ce qui est épuisé, obligatoire ou en erreur ?`,
      ], after: [
        `**Notez seulement trois choses à chaque arrêt :** l’écran, ce que vous vouliez faire, ce qui s’est passé. Ces notes deviennent les lignes de la fiche, plus bas.`,
        `Vous n’êtes pas une utilisatrice ou un utilisateur habituel du lecteur d’écran. Votre essai montre les grosses marches. Il ne dit pas ce que vit une personne qui s’en sert chaque jour.`,
      ] },
      { heading: 'Inviter une personne concernée, avec respect', body: [
        `Enlevez d’abord les marches que vous connaissez. Il est inutile de faire venir quelqu’un pour lui montrer un bouton sans nom que vous avez déjà trouvé. Ensuite, invitez.`,
      ], preOrdered: [
        `**Dites pourquoi.** « Nous voulons que notre boutique soit utilisable par tous nos clients. Voulez-vous passer une commande avec nous ? »`,
        `**Son temps a de la valeur.** Prévoyez une rémunération, comme pour tout travail, et annoncez-la dès l’invitation.`,
        `**Demandez ce qu’il lui faut.** Le lieu, l’heure, le transport, le format des documents, son propre appareil avec ses propres réglages.`,
        `**Donnez un but, pas un mode d’emploi.** « Commandez une théière bleue. » Rien de plus.`,
        `**Regardez, et taisez-vous.** Si vous expliquez où est le bouton, l’essai est fini.`,
        `**Demandez après.** « Où avez-vous hésité ? Qu’attendiez-vous ? »`,
        `**Remerciez, puis dites ce que vous avez réparé.** Un message deux mois plus tard vaut un beau discours.`,
      ], after: [
        `Le W3C conseille de commencer simplement, par exemple en demandant à une personne qui utilise un lecteur d’écran de faire une tâche, en observant et en discutant. Il rappelle aussi qu’une seule personne ne représente pas toutes les autres ([la page](${L.involve})).`,
        `**Une cliente aveugle n’est pas « les personnes aveugles ».** Elle a ses habitudes, son appareil et son caractère.`,
      ] },
      { heading: 'Les outils automatiques : un bon début', body: [
        `Un outil d’évaluation parcourt une page et signale ce qu’une machine sait reconnaître. Il est rapide, et il ne se lasse pas.`,
      ], list: [
        `**Pour un site :** Lighthouse, dans le navigateur Chrome, donne une liste de points et une note.`,
        `**Pour une application Android :** Accessibility Scanner, de Google, regarde les libellés, la taille des cibles, les éléments cliquables et le contraste. Sa page précise qu’il ne remplace pas les tests manuels et ne garantit pas l’accessibilité ([la page](${L.scanner})).`,
        `**Ce qu’il voit bien :** une image sans nom, un contraste trop faible, un champ sans étiquette.`,
        `**Ce qu’il ne voit pas :** si le nom est juste, si l’ordre a un sens, si l’erreur aide, si la personne arrive à commander.`,
      ], after: [
        `**Une note de 100 n’est pas une porte ouverte.** « Photo » est un nom, donc la machine est satisfaite. La cliente, elle, ne sait toujours pas ce que vous vendez.`,
        `Passez l’outil d’abord : il évite de déranger une personne pour ce qu’une machine trouve.`,
      ] },
      { heading: 'WCAG 2.2 et RGAA : c’est quoi ?', body: [
        `Vous lirez peut-être ces sigles dans un devis. Voici leur sens, en mots simples.`,
      ], list: [
        `**WCAG.** Les règles pour l’accessibilité des contenus web, publiées par le W3C. Chaque règle, appelée critère, peut être vérifiée.`,
        `**2.2.** Le numéro de la version, publiée en octobre 2023 et mise à jour en décembre 2024 ([le texte](${L.wcag})). Une traduction française est publiée sur le site du W3C.`,
        `**A, AA, AAA.** Trois niveaux. A enlève les plus grosses marches. AA comprend A, plus, par exemple, le contraste de 4,5:1 et le texte à 200 %. AAA va plus loin encore, et ne convient pas à tous les contenus.`,
        `**RGAA.** Le référentiel français, publié par l’administration française. Sa version 4.1.2 compte 106 critères, avec une façon de les contrôler ([le site](${L.rgaa})).`,
      ], after: [
        `**Le RGAA est une référence écrite en France.** Vous pouvez vous en servir comme d’une bonne liste de contrôle, où que vous soyez. Sur les obligations qui concernent votre organisation, ici ou dans un pays où vous vendez, cette page ne dit rien : posez la question à un avocat.`,
        `Méfiez-vous aussi du mot « conforme » écrit seul. Demandez : quelle version, quel niveau, quelles pages, quel jour, vérifié par qui ?`,
      ] },
      { heading: 'La fiche remplie : douze lignes de la boutique', body: [
        `Voici la fiche de la boutique de l’exemple. Tout est inventé. Chaque ligne dit où, quel obstacle, qui s’arrête, la réparation, la façon de vérifier, et si c’est fait.`,
      ], preOrdered: [
        `**Accueil, adresse.** Gris pâle sur blanc. Arrête : le livreur au soleil. Réparer : gris foncé. Vérifier : rapport d’au moins 4,5:1. Fait : oui.`,
        `**Accueil, bandeau.** La promotion est une image. Arrête : qui écoute. Réparer : écrire le texte. Vérifier : la voix lit la promotion. Fait : oui.`,
        `**Toutes les pages, menu.** S’ouvre seulement au passage de la souris. Arrête : qui utilise le clavier. Réparer : ouverture avec Entrée. Vérifier : Tab, puis Entrée. Fait : oui.`,
        `**Toutes les pages, repère.** Le cadre autour de l’élément actif a été retiré. Arrête : qui utilise le clavier. Réparer : un cadre épais. Vérifier : on le suit du doigt. Fait : oui.`,
        `**Liste, disponibilité.** Pastille verte ou rouge. Arrête : qui confond les deux. Réparer : écrire « Disponible » ou « Épuisé ». Vérifier : impression en gris. Fait : oui.`,
        `**Produit, photo.** Se nomme « IMG_2041 ». Arrête : qui écoute. Réparer : un vrai nom. Vérifier : relu par le magasin. Fait : en cours, 40 photos sur 300.`,
        `**Produit, moins et plus.** Boutons sans nom. Arrête : qui écoute. Réparer : « Enlever une théière », « Ajouter une théière ». Vérifier : avec la voix. Fait : oui.`,
        `**Panier, croix.** Trop petite et collée au prix. Arrête : la main qui tremble. Réparer : une zone de 48 sur 48. Vérifier : au pouce, en marchant. Fait : oui.`,
        `**Commande, bouton.** Sort de l’écran en grand texte. Arrête : la cliente fidèle. Réparer : hauteur libre. Vérifier : texte à 200 %. Fait : oui.`,
        `**Commande, téléphone.** Cadre rouge, sans mot. Arrête : qui lit lentement. Réparer : « Il manque un chiffre ». Vérifier : une collègue corrige sans demander. Fait : oui.`,
        `**Commande, code SMS.** Six cases, collage refusé. Arrête : qui écoute, qui tremble. Réparer : un seul champ. Vérifier : coller le code. Fait : non, prévu.`,
        `**Aide, vidéo.** Aucun sous-titre. Arrête : une personne sourde, un client dans le bus. Réparer : sous-titres relus. Vérifier : regarder sans le son. Fait : non, prévu.`,
      ], after: [
        `**Neuf lignes faites, une en cours, deux prévues.** La fiche ne dit pas « nous sommes accessibles ». Elle dit où l’on en est, ligne par ligne, et c’est beaucoup plus utile.`,
      ] },
      { heading: 'Le modèle vide, prêt à copier', body: [
        `Collez ces neuf titres sur la première rangée d’un tableur. Une ligne par obstacle.`,
      ], preOrdered: [
        `**Numéro.**`,
        `**Page ou écran.**`,
        `**Ce que l’on rencontre.** Un fait, pas un avis.`,
        `**Qui s’arrête.** La situation, pas le nom d’une personne.`,
        `**Réparation.**`,
        `**Composant commun ?** Oui ou non. Si oui, la ligne vaut pour tous les écrans.`,
        `**Comment vérifier.** Un geste que n’importe qui peut refaire.`,
        `**Responsable.**`,
        `**Fait, avec la date.**`,
      ], after: [
        `**N’écrivez jamais dans ce tableau la santé d’une personne.** « Un client à la caisse 2, malvoyant » n’a rien à y faire. « Texte à 200 % » suffit.`,
      ] },
      { heading: 'Par où commencer', body: [
        `Ne réparez pas page après page. Suivez une personne qui vient acheter.`,
      ], preOrdered: [
        `**Le chemin qui compte.** Trouver, commander, payer, contacter. Pour une école : lire l’annonce, inscrire, joindre. Pour une clinique : trouver le médecin, prendre rendez-vous.`,
        `**Dans ce chemin, ce qui bloque.** Un bouton que l’on ne peut pas atteindre passe avant une couleur un peu claire.`,
        `**Les composants communs.** Le bouton, le champ, le menu, le message d’erreur. Une réparation, tous les écrans.`,
        `**Les contenus les plus lus.** Les vingt produits les plus demandés, avant les archives.`,
        `**Le reste, peu à peu.** Quelques lignes à chaque mise à jour.`,
      ], after: [
        `**Le meilleur moment est celui où l’on dessine les écrans :** voyez [la maquette](${L.maquette}). Une [refonte du site](${L.refonte}) est une autre bonne occasion. Mais il n’est jamais trop tard pour commencer par le bouton « Commander ».`,
      ] },
      { heading: 'Dix phrases pour votre cahier des charges', body: [
        `Une phrase comme « le site sera accessible » ne se vérifie pas. Celles-ci, oui. Copiez celles qui vous concernent.`,
      ], preOrdered: [
        `**Une commande complète se fait au clavier,** sans souris, avec un repère toujours visible.`,
        `**Une commande complète se fait avec TalkBack et avec VoiceOver,** en français et en arabe, écran couvert.`,
        `**Le texte courant a un contraste d’au moins 4,5:1,** et le grand texte d’au moins 3:1. La liste des couples de couleurs est fournie.`,
        `**À 200 %, aucun mot n’est coupé** et aucun bouton ne sort de l’écran.`,
        `**Chaque bouton, chaque icône et chaque image utile a un nom,** écrit en français et en arabe.`,
        `**Aucune information n’est donnée par la couleur seule.**`,
        `**Chaque erreur de formulaire est écrite,** à côté du champ, et la saisie est conservée.`,
        `**Chaque page déclare sa langue et son sens de lecture.**`,
        `**Dans l’application, les cibles mesurent au moins 48 sur 48 dp,** et la taille de texte du téléphone est respectée.`,
        `**Ces neuf points sont montrés pendant les démonstrations,** pas seulement à la fin.`,
      ], after: [
        `**Aucune de ces phrases ne promet un pourcentage de conformité.** Elles décrivent des gestes que vous pouvez refaire vous-même.`,
        `Le document complet est dans [le cahier des charges d’une application](${L.cahier}), et, pour un site, dans [le cahier des charges page par page](${L.cahiersite}).`,
      ] },
      { heading: '« Nous n’avons pas de clients aveugles »', body: [
        `C’est une phrase sincère. Elle repose sur ce que l’on voit depuis le comptoir.`,
      ], after: [
        `**On ne peut pas le savoir.** Une personne qui n’a pas pu entrer n’a pas laissé de message. Elle a refermé la page, et vos chiffres montrent une visite de plus, sans commande.`,
        `Regardez aussi la rue autrement. Une boutique en haut de trois marches dira, elle aussi, qu’elle n’a pas de clients en fauteuil roulant.`,
        `**Et si vraiment aucune personne aveugle ne vient cette année, vous n’avez pas travaillé pour rien.** Les mêmes réparations servent au livreur au soleil, à l’œil fatigué le soir, au parent qui n’a qu’une main, et à vous dans quelques années.`,
      ] },
      { heading: 'Ce que cela apporte, sans rien promettre', body: [
        `Voici seulement ce qui est certain.`,
      ], list: [
        `**Plus de personnes peuvent aller au bout.** C’est le but, et cela se vérifie avec une seule commande.`,
        `**Des titres dans l’ordre et du vrai texte se lisent aussi par des machines.** Une affiche en photo, non. Cela ne garantit aucune place dans un moteur de recherche.`,
        `**Des erreurs expliquées en mots** évitent à une personne de vous appeler pour comprendre.`,
        `**Une équipe qui a une liste** discute moins des goûts et davantage des faits.`,
      ], after: [
        `**Nous ne promettons ni ventes, ni économies, ni position sur Google.** Si quelqu’un vous en promet, demandez comment il les mesurera.`,
      ] },
      { heading: 'Six erreurs de bonne volonté', body: [
        `Elles partent toutes d’une bonne intention. Elles laissent pourtant la marche en place.`,
      ], preOrdered: [
        `**Un bouton « contraste » sur l’accueil.** Il aide sur cette page. La commande, elle, garde son gris pâle. Le bon contraste doit être celui de départ.`,
        `**Un module ajouté par-dessus le site.** Il peut offrir des réglages. Il ne remplace pas un nom juste, écrit dans le code de chaque bouton.`,
        `**Le cadre de focus retiré, parce qu’il est laid.** Dessinez-en un beau, à vos couleurs. Sans lui, la personne au clavier avance dans le noir.`,
        `**Le texte dans l’image, pour garder la belle police.** La page peut porter la police elle-même.`,
        `**Tout décrire, même la vague décorative.** La personne écoute trente ornements avant le prix. Le silence est aussi un choix.`,
        `**Une version spéciale, à part.** Le jour où le prix change, elle reste à l’ancien. Une seule boutique, une seule porte.`,
      ], after: [
        `Si l’une d’elles est déjà chez vous, il n’y a rien à regretter. Gardez l’intention, et ajoutez une ligne à la fiche.`,
      ] },
      { heading: 'Garder la rampe en place', body: [
        `Une réparation peut disparaître à la mise à jour suivante. Quelques habitudes suffisent.`,
      ], list: [
        `**Une ligne dans l’essai avant d’accepter.** « Commander sans souris, texte à 200 %. » Le modèle est dans [le cahier de recette](${L.recette}).`,
        `**Un contrôle à chaque mise à jour.** Le même chemin, avec la voix et au clavier.`,
        `**Une règle pour les nouveaux contenus.** Pas de photo publiée sans nom, pas d’affiche sans texte.`,
        `**Une personne qui répond.** Un prénom, pas une boîte vide. Elle aide d’abord la personne à finir, puis elle ajoute une ligne à la fiche.`,
      ], after: [
        `**Le message d’un client bloqué est un cadeau.** Il a pris du temps pour vous montrer une marche. Remerciez, réparez, et écrivez-lui quand c’est fait.`,
      ] },
      { heading: 'Un message pour votre page de contact, à copier', body: [
        `Changez les mots entre crochets. Gardez-le court, en vrai texte, et facile à trouver.`,
      ], preOrdered: [
        `**Titre.** « Un problème pour utiliser ce site ? »`,
        `**Message.** « Nous voulons que chaque personne puisse commander ici sans aide. Si quelque chose vous arrête, dites-le-nous : la page, ce que vous vouliez faire, et l’appareil utilisé si vous le connaissez. »`,
        `**Contact.** « Écrivez à [adresse], appelez le [numéro] ou envoyez un message vocal. [Prénom] vous répond, et peut prendre votre commande tout de suite. »`,
        `**Honnêteté.** « Nous savons que [les vidéos] n’ont pas encore de sous-titres. Nous y travaillons. »`,
      ], after: [
        `La version arabe du même message est dans la version arabe de cette page. **N’écrivez pas « site conforme » si personne ne l’a contrôlé.** Dire ce qui manque inspire plus de confiance.`,
      ] },
      { heading: 'Douze mots pour la personne technique', body: [
        `Une phrase par mot, pour suivre la réunion.`,
      ], list: [
        `**Lecteur d’écran.** Un programme qui dit à voix haute, ou en braille, ce que contient l’écran.`,
        `**Nom accessible.** Le nom d’un bouton ou d’une image, tel que le lecteur d’écran le reçoit.`,
        `**Texte alternatif, ou alt.** Le texte donné à une image dans le code. Vide pour une décoration.`,
        `**Étiquette, ou label.** Le nom d’un champ, relié au champ dans le code.`,
        `**HTML sémantique.** Employer un vrai bouton pour un bouton, un vrai titre pour un titre. Le lecteur d’écran comprend alors leur rôle.`,
        `**ARIA.** Des indications ajoutées au code quand l’élément ordinaire ne suffit pas. À employer avec mesure.`,
        `**Focus.** L’élément actif, celui qui recevra la touche Entrée.`,
        `**Repère, ou landmark.** Une zone nommée de la page : menu, contenu, pied de page. On saute de l’une à l’autre.`,
        `**Niveau de titre.** Le rang d’un titre, de 1 à 6, comme dans un plan.`,
        `**Zone vivante, ou live region.** Un endroit dont les changements sont annoncés, comme « Article ajouté ».`,
        `**Rapport de contraste.** La comparaison entre la clarté du texte et celle du fond.`,
        `**Redistribution, ou reflow.** Le contenu se range en une colonne quand on agrandit, sans défilement de côté.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un site ou une application en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’accessibilité.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Un site :** les [agences de création de site web](${L.agences}), et les [agences web](${L.web}).`,
        `**Une application, toutes plateformes :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une application mobile :** les [entreprises de développement mobile](${L.mobiles}).`,
        `**Un logiciel de gestion à votre mesure :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une vue plus large :** les [entreprises informatiques](${L.infos}).`,
      ], after: [
        `Puis six questions, à toutes, la nôtre comprise. **Écoutez surtout si l’on vous montre quelque chose.**`,
      ], ordered: [
        `**« Montrez-nous une commande faite sans souris. »**`,
        `**« Que se passe-t-il quand le texte du téléphone est réglé au plus grand ? »**`,
        `**« Qui écrit les noms des images et des boutons, en français et en arabe ? »**`,
        `**« Quels couples de couleurs proposez-vous, et quel est leur rapport ? »**`,
        `**« Quels essais faites-vous à la main, en plus d’un outil ? »**`,
        `**« Pouvons-nous écrire ces points dans le périmètre ? »**`,
      ] },
      { heading: 'Symloop, et vos dix phrases', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Vous préparez un site ou une application ? Apportez les dix phrases au premier échange.** Cette page est un guide, pas un certificat, pour nos pages comme pour les vôtres. Quatre points à connaître.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Vos dix phrases peuvent y entrer, avec la façon de les vérifier.`,
        `**Une démonstration toutes les deux semaines.** Un bon moment pour régler le téléphone en grand texte, ou pour activer un lecteur d’écran.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Si un point compte pour vous, demandez qu’il soit écrit avant de commencer. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’accessibilité', faq: [
        { q: 'Qu’est-ce que l’accessibilité d’un site web ?', a: `C’est ce qui permet à une personne qui voit mal, ne voit pas, entend mal ou ne peut pas tenir une souris de faire la même chose que tout le monde, sans aide. Elle repose sur du texte lisible, des boutons nommés, des formulaires clairs et des essais simples.` },
        { q: 'Existe-t-il une application pour malvoyant ou non voyant ?', a: `Commencez par ce qui est déjà dans le téléphone : [TalkBack](${L.talkon}) sur Android, [VoiceOver](${L.voiceover}) sur iPhone. Ils lisent l’écran à voix haute. Pour une personne qui voit encore, essayez aussi le grand texte et l’agrandissement, dans les réglages d’accessibilité.` },
        { q: 'Qu’est-ce qu’un lecteur d’écran ?', a: `C’est un programme qui dit à voix haute ce que contient l’écran, élément par élément : un titre, un prix, un bouton. On se déplace avec des gestes ou avec le clavier. Il ne peut dire que ce qui a été écrit dans le site ou l’application.` },
        { q: 'Comment faire un test d’accessibilité d’un site web sans rien acheter ?', a: `Refaites votre commande cinq fois : sans souris, avec le texte à 200 %, avec le lecteur d’écran et l’écran couvert, au soleil d’une seule main, puis en nuances de gris. Notez chaque arrêt. Ensuite, demandez à une personne concernée d’essayer, en la rémunérant.` },
        { q: 'Quel contraste faut-il ?', a: `Les WCAG demandent au moins 4,5:1 pour le texte courant et 3:1 pour le grand texte, au niveau AA. On n’arrondit pas. Dans notre figure, le gris moyen donne 4,4:1 et n’atteint pas le seuil, alors qu’un œil reposé le lit sans effort.` },
        { q: 'Que sont les WCAG ?', a: `Des règles publiées par le W3C pour rendre les contenus web accessibles. La version 2.2 date d’octobre 2023. Elle contient des critères vérifiables, rangés en trois niveaux : A, AA et AAA. Ses idées servent aussi pour une application mobile.` },
        { q: 'Le RGAA, c’est quoi, et s’applique-t-il ici ?', a: `C’est un référentiel écrit en France : 106 critères dans sa version 4.1.2. Vous pouvez l’employer comme liste de contrôle. Pour savoir si une règle, d’ici ou d’ailleurs, s’applique à votre organisation, posez la question à un avocat : cette page ne répond pas à cela.` },
        { q: 'Un site accessible est-il forcément laid ?', a: `Non. La marque garde ses couleurs vives pour les grandes formes, et une teinte plus foncée porte les mots. Le cadre de focus peut être beau. Un visiteur pressé remarque seulement que la page est claire.` },
        { q: 'Faut-il tout refaire ?', a: `Pas pour commencer. Prenez le chemin de la commande, puis les composants communs : le bouton, le champ, le menu, le message d’erreur. Une réparation dans un composant commun vaut pour tous les écrans qui l’emploient. Regardez ensuite ce qui reste.` },
        { q: 'Combien de temps cela prend-il ?', a: `Cela dépend de ce que l’on trouve, donc aucune durée sérieuse ne se donne avant d’avoir regardé. Remplissez la fiche, rangez les lignes par ordre d’importance, puis demandez une estimation ligne par ligne à l’équipe qui connaît votre code.` },
        { q: 'L’accessibilité aide-t-elle sur Google ?', a: `Des titres en ordre, du vrai texte et des images décrites sont lisibles par une machine. C’est tout ce que nous affirmons. Nous n’annonçons aucune position, et ce n’est pas la raison de le faire : la raison est la personne qui veut commander.` },
        { q: 'Comment rendre accessible une application mobile qui existe déjà ?', a: `Activez TalkBack ou VoiceOver, et faites une commande. Notez les boutons sans nom, puis montez la taille du texte. Corrigez d’abord les composants communs. Google propose aussi [Accessibility Scanner](${L.scanner}) pour un premier relevé sur Android. Refaites la commande à chaque version.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Qui monte facilement ne voit pas les marches.' },
      { after: 9, text: 'Un bouton sans nom est une porte sans enseigne.' },
      { after: 25, text: 'La personne qui n’a pas pu entrer n’a pas laissé de message.' },
    ],
    cta: { eyebrow: 'Une commande, sans souris', title: 'Quelle marche avez-vous trouvée devant votre porte ?', body: 'Racontez-nous l’écran, ce que la personne voulait faire et ce qui l’a arrêtée, sans aucune donnée de santé. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.maquette, kind: 'Avant', name: 'La maquette d’une application, avant le code' },
      { href: L.arabe, kind: 'Langues', name: 'Une application en arabe et en français' },
      { href: L.recette, kind: 'Vérifier', name: 'Cahier de recette : un exemple rempli' },
      { href: L.formulaire, kind: 'Formulaires', name: 'Faire un formulaire en ligne' },
      { href: L.lente, kind: 'Vitesse', name: 'Une application rapide avec un réseau faible' },
      { href: L.refonte, kind: 'Site', name: 'Refaire son site sans perdre Google' },
    ] },
  },
  en: {
    kind: 'Shop, school, clinic, institution, founders · Read, listen, order without help · Algeria · 2027',
    title: 'Web accessibility in Algeria (2027): a website and an app that everyone can order from without help',
    dek: 'Someone tells you that they cannot use your site. Here is what stops them, how to fix it, and five tests you can do this week without knowing how to code.',
    publishedAt: 'December 2026', readTime: '38 min read', author: 'Symloop', about: ['Web accessibility', 'Website accessibility', 'App for blind people', 'Web accessibility evaluation tool', 'Screen reader', 'WCAG 2.2', 'Colour contrast', 'Accessible website example'],
    intro: [
      `**Web accessibility means that a person who sees poorly, does not see, hears poorly, cannot hold a mouse or has only one free hand can do the same thing as everybody else on your site or in your app, without help.** It is built with readable text, buttons that have a name and forms that explain errors in words, and it is checked with five simple tests.`,
      `This page is written for a manager, a shop, a school, a clinic, an institution or the founder of a project. You have just learned that a customer, a pupil’s parent or a colleague cannot use your site. You do not need to know how to code.`,
      `**Are you looking for an app for yourself, or for a relative who has low vision?** The third part is for you. It is short, and it leads to the official help pages.`,
      `**Two notes before we start.** The shop, its twenty-four visitors, its thirty obstacles and all the counts are constructed examples, not measurements. The contrast ratios are real: they are calculated from the colours in the drawing. The official pages quoted here were read on 29 December 2026: they may change.`,
    ],
    sections: [
      { heading: 'The door is open, at the top of three steps', body: [
        `The scene is made up for the example. A shop opens its online store. A regular customer has low vision and has set their phone to large text. On their screen, the “Place order” button slides below the edge and disappears. They call the shop and order by phone. One day, they order somewhere else.`,
        `The same week, a delivery driver in full sun cannot read the address, written in pale grey. A parent holding a child tries three times to hit a tiny close button, and gives up.`,
      ], after: [
        `Nobody noticed anything: the site was working. **Nobody had done a bad job either. Nobody had tried it this way.**`,
        `Picture a shop whose door is open, at the top of three steps. People who climb easily do not see the steps. A ramp helps the person in a wheelchair. It also helps the pushchair, the trolley of boxes, the suitcase and the tired customer.`,
        `**This page has one subject: the steps in front of the door, and how to remove them.** A step is an obstacle. A ramp is a fix. The open door is the finished order.`,
      ] },
      { heading: 'An accessible website: an example in one minute', body: [
        `Take a single screen, the one that shows a product. It is accessible when these five sentences are true.`,
      ], list: [
        `**People can read it.** The text stands out from the background, and it can be enlarged without losing anything.`,
        `**People can listen to it.** The photo, the price and every button have a name that a voice can say.`,
        `**People can use it without a mouse.** With a keyboard, with a finger that trembles, with one hand.`,
        `**People can understand their errors.** A message says what is missing and how to put it right.`,
        `**Nothing is said by colour alone.** “Sold out” is written, not just shown in red.`,
      ], after: [
        `The rest of the page explains how to get there, in which order, and how to check it. Three neighbouring subjects have their own page: [the mock-up of an application](${L.maquette}), before the code; [Arabic and French in the same application](${L.arabe}); and [speed on a weak network](${L.lente}).`,
      ] },
      { heading: 'Looking for an app for blind people, or for someone with low vision', body: [
        `**The first app may already be on the phone.** It is called a screen reader: a voice reads what the screen shows, and you move around with gestures. Look there before installing anything.`,
      ], list: [
        `**On Android: TalkBack.** Open Settings, then Accessibility, then TalkBack. The path can differ a little from one phone to another ([Google’s help page](${L.talkon}), in French, with a language menu at the bottom).`,
        `**On iPhone: VoiceOver.** Open Settings, then Accessibility, then VoiceOver. You can also ask Siri ([Apple’s help page](${L.voiceover}), in French).`,
        `**On a Windows computer: NVDA.** It is a free screen reader, to be downloaded from the site of the organisation that publishes it ([the page](${L.nvda})).`,
        `**For a person who still sees a little.** In the same accessibility settings, look for text size, bold text, zoom or magnification, and inverted colours.`,
      ], after: [
        `**One piece of advice before you start: the gestures change as soon as the voice is on.** Read first how to turn it off. With TalkBack, you touch an item to hear it, then double-tap to open it. Set aside a quiet half hour, with two of you, and an app the person already knows.`,
        `A screen reader can only say what the app contains. That is the subject of what follows: what the owner of the site has to do.`,
      ] },
      { heading: 'Who gets stopped, and for how long', body: [
        `It is easy to imagine a small group that is always the same. Look at the situations instead. They last a lifetime, a few weeks, or one afternoon.`,
      ], list: [
        `**All the time.** Blind people, people with low vision, deaf people, a person whose hand trembles, a person who confuses red and green, a person who reads slowly.`,
        `**A few weeks.** An arm in plaster, an eye operation, broken glasses, a mouse that no longer works.`,
        `**This afternoon.** Full sun, a child in your arms, a cracked screen, the noise of the market, an old phone, tiredness.`,
      ], after: [
        `**What helps one person every day helps many others on a given day.** Text with good contrast helps the customer with low vision and the driver in the sun. Captions help a deaf person and someone on a bus.`,
        `These people are your customers, your colleagues, your pupils’ parents, your suppliers. They are not asking for a favour. They have come to order.`,
      ] },
      { heading: 'Which steps do you remove?', body: [
        `In the example, twenty-four people come to order this week. There are six steps in front of the door. Some people are stopped by a single step, others by two or three. Four always get through.`,
        `**Tick the steps you remove,** and see who reaches the door.`,
      ], visual: 'marches', after: [
        `At the start, 4 people finish their order and 20 stop. Darker text lets 2 more through. Text that enlarges, added to the first fix, lets another 4 through: that makes 10.`,
        `**Steps add up.** Three visitors listen to the screen. Giving the buttons a name is enough for only one of them. The other two still run into a mouse that is required, or an error with no words.`,
        `**And when all six steps are gone, two people still stop.** One has no phone credit left, the other is looking for a product that is missing. Accessibility does not solve everything. It removes what depends on you.`,
      ] },
      { heading: 'The ten most useful fixes', body: [
        `Each one has three parts: what the person meets, what you want, and how you can see that it is done.`,
      ], preOrdered: [
        `**Text contrast.** They meet pale grey on white. You want text that stands out. It is done when the calculated ratio reaches 4.5:1 for normal text.`,
        `**Text that enlarges.** They meet words that are cut off. You want a page that gets longer. It is done when everything can still be read and used at 200%.`,
        `**Names for buttons and images.** They hear “button” and nothing else. You want “Add to basket, button”. It is done when you can order with your eyes closed.`,
        `**The keyboard, and a visible marker.** They press Tab and no longer know where they are. You want a clear outline around the active item. It is done when the mouse stays in the drawer.`,
        `**Colour, never alone.** They see two identical dots. You want a word or a shape as well. It is done when the page printed in grey is still clear.`,
        `**The size of targets.** They try to hit a tiny close button. You want a wide area with space around it. It is done when you can hit it with your thumb while walking.`,
        `**Errors in words.** They see a red outline. You want “One digit is missing from the number”, next to the field. It is done when someone else corrects it without asking.`,
        `**Headings and the order of the page.** They listen to everything from the beginning, every time. You want real headings, in order. It is done when you can jump from heading to heading.`,
        `**Captions and text for videos.** They see lips moving. You want the words written down. It is done when the video makes sense with the sound off.`,
        `**Time and login, without a memory game.** They are logged out in the middle of paying. You want enough time, and a password that can be pasted. It is done when you can stop for five minutes and carry on.`,
      ], after: [
        `**Good news: a step only has to be fixed once.** If the “Add to basket” button is a shared component, fixing it once fixes it on every screen that uses it. Ask your team whether that is the case for you.`,
      ] },
      { heading: 'Contrast: the same sign, painted five ways', body: [
        `Contrast compares how light the text is with how light the background is. It is written as a ratio, from 1:1, invisible, to 21:1, black on white. The W3C’s guidelines for the web, WCAG, ask for at least 4.5:1 for normal text and 3:1 for large text, which means from 18 point, or 14 point in bold. They state that you do not round up: 4.499:1 does not meet 4.5:1 ([the page](${L.contrast})).`,
        `**Choose a paint,** and look at the same sign in the shade, in the sun and seen blurred.`,
      ], visual: 'contraste', after: [
        `Pale grey gives 2.0:1: it is not enough anywhere. Orange gives 3.5:1: it is enough for a large heading, not for an address. White on dark green gives 6.4:1, and dark blue 9.7:1.`,
        `**Mid grey teaches the most.** A rested eye reads it without a thought. Its ratio is 4.4:1: it falls just below the threshold. So your eye, on your good screen, is not a measuring instrument.`,
        `The sun and the blur are drawing effects, to give an idea. The ratio is calculated with the WCAG formula. Ask for it for every pair of colours on your site.`,
      ] },
      { heading: 'Your brand colour does not pass? Keep it', body: [
        `Our example orange, code D9661F, gives 3.5:1 on white. There is no need to change the brand. What needs to change is where the colour is used.`,
      ], list: [
        `**The bright colour for large shapes.** A banner, an illustration, the background of a card with no text.`,
        `**A darker shade of the same family for words.** Code A84A10 gives 5.7:1 on white, and the eye still recognises the orange.`,
        `**Dark text on the bright colour.** A navy word on a yellow button can be easier to read than a white one. Calculate both.`,
        `**A short written list.** Four or five approved pairs of text and background, with their ratio. The whole team uses it.`,
      ], after: [
        `**An accessible site is not a dull site.** It has colours, photos and character. It simply chooses with care the ones that carry words.`,
      ] },
      { heading: 'What the ear receives', body: [
        `A button without a name is a door without a sign. The screen reader says “button”, and nothing else. To the eye, all is well: the icon is there.`,
        `**Here is a product screen, identical in all four cases.** Choose the names the team gave it, and read what the voice says. The example is simplified: the exact words depend on the screen reader and the language.`,
      ], visual: 'voix', after: [
        `In this constructed example, with no names, the voice announces 10 items, and 8 of them say nothing useful. The price, shown inside an image, stays silent. It takes 17 gestures to reach the last button, and nothing says that it is the right one.`,
        `**A name left by the machine is no better.** “IMG_2041” and “button4” mean something to a computer. And the same name everywhere, “Learn more” five times, lets the price be heard without making it possible to order.`,
        `With chosen names, 9 items are announced, all of them useful. The decorative wave stays silent. The order takes 8 gestures instead of 17.`,
      ] },
      { heading: 'Writing a good name: five examples', body: [
        `A good name says what the thing does or what it tells you. It is short. It does not start with “image of”: the voice already says that.`,
      ], list: [
        `**A decorative image.** Avoid: “blue wave 3”. Better: no name, left empty on purpose, so that the voice moves on.`,
        `**A product photo.** Avoid: “photo”. Better: “Blue teapot with a wooden handle, one litre”.`,
        `**An icon that does something.** Avoid: “heart”. Better: “Save for later”. The name gives the action, not the drawing.`,
        `**A link.** Avoid: “click here”. Better: “See the clinic’s opening hours”. Read out of context, it still makes sense.`,
        `**A chart.** Avoid: “chart”. Better: “Enrolments by month, rising since September”, with the numbers in a table just below.`,
      ], after: [
        `**The question that helps: if I described this page over the phone, what would I say here?** If you would say nothing, the image is decoration.`,
        `Write these names with the person who knows the products. They know that the handle is wooden.`,
      ] },
      { heading: 'The text grows: the screen follows, or not', body: [
        `Back to our regular customer. Their phone shows larger text in all their apps. WCAG asks that text can be enlarged up to 200% without loss of content or functionality, with exceptions for captions and images of text ([criterion 1.4.4](${L.wcag})).`,
        `**Slide the text size.** On the left, a screen with fixed boxes. On the right, the same screen with flexible boxes.`,
      ], visual: 'texte', after: [
        `In the constructed example, at 120%, the button on the fixed screen is still whole, but 3 words are already cut. At 130%, the button is partly off the screen. At 150%, it has disappeared, and the customer has no way of knowing that it exists.`,
        `**There is no magic in the flexible screen: it gets longer.** At 200%, it has 14 lines and is 2.8 screens high. The customer scrolls for longer, and places the order.`,
        `What to tell the team is simple: no fixed height around text, and no word cut off by three dots without a way to read it in full.`,
      ] },
      { heading: 'Forms: where people get lost', body: [
        `A person can read the whole shop and stop on the last page. A form is a place where you ask for an effort. It should keep that effort small.`,
      ], list: [
        `**The label stays visible.** “Phone number” is written above the field. A grey word inside the field disappears as soon as you type.`,
        `**An example comes with the rule.** “Ten digits, such as 0550 00 00 00”.`,
        `**The error is written, next to the field.** “One digit is missing”, not just a red outline. The screen reader reads it at the right moment.`,
        `**Nothing is erased.** After an error, the eleven other answers are still there.`,
        `**You do not ask for the same thing twice.** Within the same process, an address already given is filled in or offered. This is WCAG criterion 3.3.7, with a few exceptions.`,
        `**The code sent by SMS can be pasted.** Criterion 3.3.8 asks that logging in should not rest only on memory or on solving a puzzle, unless another way or some help exists ([both criteria](${L.wcag})). A field that accepts pasting helps a lot. Six small boxes that refuse it do the opposite.`,
      ], after: [
        `How to build a complete form, with the acknowledgement and the duplicates, is in [making an online form](${L.formulaire}).`,
      ] },
      { heading: 'Pages in Arabic and French: declare the language', body: [
        `A screen reader chooses its pronunciation from the language declared in the page. If an Arabic page declares itself as French, the voice may read it wrongly, or stay silent.`,
      ], list: [
        `**Every page declares its language.** One line in the code. Ask to see it on the Arabic version and on the French version.`,
        `**So does every passage.** A sentence in French inside an Arabic page carries its own declaration.`,
        `**The reading direction is set by the page,** right to left for Arabic, and not only by the styling.`,
        `**Arabic text inside an image is silent.** A photo of fine calligraphy cannot be read aloud, does not enlarge cleanly and cannot be copied. Add the text as well.`,
        `**Abbreviations and numbers are heard too.** “Sun-Thu 8-16” can give a strange result. “Sunday to Thursday, from 8 am to 4 pm” is safer.`,
      ], after: [
        `**Listen to every page in both languages, with the voice of your own phone.** We say nothing about the quality of Arabic voices: it depends on the device, the voice installed and your text. Your ear will be the judge.`,
        `Everything about mirrored screens, digits and fonts is in [Arabic and French in the same application](${L.arabe}).`,
      ] },
      { heading: 'Making a mobile app accessible', body: [
        `The same ideas hold in an app. Seven points are specific to the phone.`,
      ], list: [
        `**The names of icons.** The basket, the magnifying glass, the close button: each one has a name written by the team.`,
        `**The reading order.** The voice follows the logical order: the product, its price, then its button.`,
        `**The phone’s text size is respected.** The app follows the setting the person has already chosen.`,
        `**A gesture always has a button too.** Swiping to delete is handy. A “Delete” button must exist as well.`,
        `**Wide targets.** Android’s documentation recommends touch areas of at least 48 by 48 dp, a unit that does not depend on the screen ([the page](${L.android})). On the web, WCAG criterion 2.5.8 sets a minimum of 24 by 24 CSS pixels, with exceptions.`,
        `**Upright or on its side.** A phone fixed to a wheelchair does not turn. The screen adapts to it.`,
        `**Complete notifications.** “Your order is ready, North depot” is easier to follow by ear than “Something new!”.`,
      ], after: [
        `Ask the team to turn on the screen reader during the build, on one finished screen, then on the next. See also [our mobile apps](${L.mobile}).`,
      ] },
      { heading: 'Menus, posters, videos, maps: when the information is locked in', body: [
        `A photo of a text says nothing. The restaurant menu, the list of school supplies, the poster with the opening hours: the eye reads them, the voice skips them.`,
      ], list: [
        `**A poster or a price list as a photo.** Write the same text below the image.`,
        `**A PDF.** A scanned document is a photo. Start from the original file, with real headings, or publish a web page instead.`,
        `**A video.** Captions, checked by a person. And one line saying what can be seen, if it matters.`,
        `**A voice message.** Three written sentences beside it. They also help someone who is in a meeting.`,
        `**A map.** The address in words, with a landmark: “next to the post office, entrance through the courtyard”.`,
        `**A chat window.** It opens and closes with the keyboard, and does not cover the “Place order” button.`,
        `**A puzzle against robots.** Never on its own. An image to decipher stops very real customers. There has to be another way through.`,
      ], after: [
        `**Offer a human route as well.** A phone number that can be read is still an excellent way in. A voice agent can help when nobody picks up: [voice agent on the phone](${L.vocal}).`,
      ] },
      { heading: 'AI can suggest, a person checks', body: [
        `You have three hundred photos without a description. An AI system can suggest a first text for each one. It is a draft.`,
      ], list: [
        `**It describes what can be seen.** “Blue teapot on a table.” It does not know that the handle is made of olive wood, or that the lid is sold separately.`,
        `**It can be wrong with confidence.** An invented size, material or name can cost you a return.`,
        `**The person who knows the product checks.** They correct, shorten, or write “decoration”.`,
        `**Measure with your own photos.** Take fifty, count the descriptions kept, corrected and thrown away. Then decide.`,
      ], after: [
        `See [our AI systems](${L.ai}) if the number of documents makes this work impossible by hand.`,
      ] },
      { heading: 'Who finds what?', body: [
        `Thirty obstacles are hidden in the site of the example. Six tests can look for them. Each obstacle is shown by one, two or three tests, and two of them by none.`,
        `**Tick the tests you do,** and look at the paving stones in the street. The shares are invented: they do not measure any real tool.`,
      ], visual: 'essais', after: [
        `In this example, the automatic tool alone shows 6 obstacles out of 30. Add the screen reader: 15. Do the first five tests, without the person who lives with these obstacles: 24. With all six: 28.`,
        `**The W3C writes it about real tools: “tools can’t do it all”.** Human judgement is required ([the page](${L.tools})).`,
        `**And two remain.** They are the reason why your contact page should welcome a message. There is a template further down.`,
      ] },
      { heading: 'Testing the accessibility of a website: five tests this week', body: [
        `You have nothing to buy. Take your most important path, for example “find a product and order it”, and do it again five times.`,
      ], preOrdered: [
        `**Without a mouse.** On a computer, put it away. Move forward with the Tab key, go back with Shift and Tab, confirm with Enter. Can you always see where you are? Can you reach the end?`,
        `**Text at 200%.** In the browser, press Ctrl and + until you reach 200%. On the phone, raise the text size in the settings. Look for the words that are cut and the button that has gone.`,
        `**With the voice, screen covered.** Read first how to turn off TalkBack or VoiceOver, because the gestures change. Practise on a simple page. Then lay a sheet of paper over the screen, and place an order.`,
        `**In the sun, with one hand.** Go outside at midday. Lower the brightness. Hold a bag in the other hand. Read the address, tap the close button, pay.`,
        `**In grey.** Print the page in shades of grey, or switch the screen to grey in its settings. Can you still tell what is sold out, required or in error?`,
      ], after: [
        `**Write down only three things each time you stop:** the screen, what you wanted to do, what happened. These notes become the lines of the sheet, further down.`,
        `You are not a regular user of a screen reader. Your test shows the big steps. It does not tell you what someone who uses one every day goes through.`,
      ] },
      { heading: 'Inviting someone who lives with these obstacles, with respect', body: [
        `First remove the steps you know about. There is no point in bringing someone in to show them a button without a name that you have already found. Then send the invitation.`,
      ], preOrdered: [
        `**Say why.** “We want our shop to be usable by all our customers. Would you place an order with us?”`,
        `**Their time has value.** Plan to pay for it, as for any work, and say so in the invitation.`,
        `**Ask what they need.** The place, the time, transport, the format of documents, their own device with their own settings.`,
        `**Give a goal, not instructions.** “Order a blue teapot.” Nothing more.`,
        `**Watch, and stay quiet.** If you explain where the button is, the test is over.`,
        `**Ask afterwards.** “Where did you hesitate? What were you expecting?”`,
        `**Say thank you, then say what you fixed.** A message two months later is worth a fine speech.`,
      ], after: [
        `The W3C suggests starting simply, for example by asking someone who uses a screen reader to do a task, observing and discussing it. It also points out that one person does not stand for all the others ([the page](${L.involve})).`,
        `**One blind customer is not “blind people”.** They have their own habits, their own device and their own character.`,
      ] },
      { heading: 'Automatic tools: a good beginning', body: [
        `A web accessibility evaluation tool goes through a page and reports what a machine can recognise. It is quick, and it does not get tired.`,
      ], list: [
        `**For a website:** Lighthouse, in the Chrome browser, gives a list of points and a score.`,
        `**For an Android app:** Accessibility Scanner, from Google, looks at labels, the size of targets, clickable items and contrast. Its page states that it does not replace manual tests and does not guarantee accessibility ([the page](${L.scanner}), in French).`,
        `**What it sees well:** an image with no name, contrast that is too low, a field with no label.`,
        `**What it does not see:** whether the name is right, whether the order makes sense, whether the error message helps, whether the person manages to order.`,
      ], after: [
        `**A score of 100 is not an open door.** “Photo” is a name, so the machine is satisfied. The customer still does not know what you sell.`,
        `Run the tool first: it saves you from taking up a person’s time for something a machine can find.`,
      ] },
      { heading: 'WCAG 2.2 and RGAA: what are they?', body: [
        `You may read these initials in a proposal. Here is what they mean, in plain words.`,
      ], list: [
        `**WCAG.** The guidelines for accessible web content, published by the W3C. Each rule, called a success criterion, can be checked.`,
        `**2.2.** The version number, published in October 2023 and updated in December 2024 ([the text](${L.wcag})). A French translation is published on the W3C site.`,
        `**A, AA, AAA.** Three levels. A removes the biggest steps. AA includes A, plus, for example, the 4.5:1 contrast and text at 200%. AAA goes further still, and does not suit all content.`,
        `**RGAA.** The French reference, published by the French administration. Its version 4.1.2 has 106 criteria, with a way of checking them ([the site](${L.rgaa}), in French).`,
      ], after: [
        `**RGAA is a reference written in France.** You can use it as a good checklist wherever you are. As for the obligations of your organisation, here or in a country where you sell, this page says nothing: ask a lawyer.`,
        `Be careful, too, with the word “compliant” on its own. Ask: which version, which level, which pages, on what day, checked by whom?`,
      ] },
      { heading: 'The sheet filled in: twelve lines from the shop', body: [
        `Here is the sheet of the shop in the example. Everything is invented. Each line says where, which obstacle, who is stopped, the fix, how to check, and whether it is done.`,
      ], preOrdered: [
        `**Home page, address.** Pale grey on white. Stops: the driver in the sun. Fix: dark grey. Check: a ratio of at least 4.5:1. Done: yes.`,
        `**Home page, banner.** The offer is an image. Stops: anyone listening. Fix: write the text. Check: the voice reads the offer. Done: yes.`,
        `**All pages, menu.** Opens only when the mouse passes over it. Stops: anyone using the keyboard. Fix: open with Enter. Check: Tab, then Enter. Done: yes.`,
        `**All pages, marker.** The outline around the active item was removed. Stops: anyone using the keyboard. Fix: a thick outline. Check: follow it with a finger. Done: yes.`,
        `**List, availability.** A green or red dot. Stops: anyone who confuses the two. Fix: write “Available” or “Sold out”. Check: print in grey. Done: yes.`,
        `**Product, photo.** Named “IMG_2041”. Stops: anyone listening. Fix: a real name. Check: read through by the shop. Done: in progress, 40 photos out of 300.`,
        `**Product, minus and plus.** Buttons without a name. Stops: anyone listening. Fix: “Remove one teapot”, “Add one teapot”. Check: with the voice. Done: yes.`,
        `**Basket, close button.** Too small and right against the price. Stops: the hand that trembles. Fix: an area of 48 by 48. Check: with a thumb, while walking. Done: yes.`,
        `**Order, button.** Goes off the screen in large text. Stops: the regular customer. Fix: free height. Check: text at 200%. Done: yes.`,
        `**Order, phone number.** A red outline, no words. Stops: anyone who reads slowly. Fix: “One digit is missing”. Check: a colleague corrects it without asking. Done: yes.`,
        `**Order, SMS code.** Six boxes, pasting refused. Stops: anyone listening, or whose hand trembles. Fix: a single field. Check: paste the code. Done: no, planned.`,
        `**Help, video.** No captions. Stops: a deaf person, a customer on the bus. Fix: captions that have been checked. Check: watch with the sound off. Done: no, planned.`,
      ], after: [
        `**Nine lines done, one in progress, two planned.** The sheet does not say “we are accessible”. It says where things stand, line by line, and that is far more useful.`,
      ] },
      { heading: 'The empty template, ready to copy', body: [
        `Paste these nine titles into the first row of a spreadsheet. One line for each obstacle.`,
      ], preOrdered: [
        `**Number.**`,
        `**Page or screen.**`,
        `**What people meet.** A fact, not an opinion.`,
        `**Who is stopped.** The situation, not a person’s name.`,
        `**Fix.**`,
        `**Shared component?** Yes or no. If yes, the line covers every screen.`,
        `**How to check.** Something anyone can do again.`,
        `**Person in charge.**`,
        `**Done, with the date.**`,
      ], after: [
        `**Never write about a person’s health in this table.** “A customer at till 2, low vision” has no place in it. “Text at 200%” is enough.`,
      ] },
      { heading: 'Where to begin', body: [
        `Do not fix page after page. Follow a person who has come to buy.`,
      ], preOrdered: [
        `**The path that matters.** Find, order, pay, contact. For a school: read the notice, enrol, get in touch. For a clinic: find the doctor, book an appointment.`,
        `**On that path, whatever blocks.** A button that cannot be reached comes before a colour that is a little pale.`,
        `**The shared components.** The button, the field, the menu, the error message. One fix, every screen.`,
        `**The content people read most.** The twenty products in greatest demand, before the archives.`,
        `**The rest, little by little.** A few lines with each update.`,
      ], after: [
        `**The best moment is when the screens are being drawn:** see [the mock-up](${L.maquette}). A [redesign of the site](${L.refonte}) is another good opportunity. But it is never too late to begin with the “Place order” button.`,
      ] },
      { heading: 'Ten sentences for your specification', body: [
        `A sentence such as “the site will be accessible” cannot be checked. These can. Copy the ones that apply to you.`,
      ], preOrdered: [
        `**A complete order can be placed with the keyboard,** without a mouse, with a marker that is always visible.`,
        `**A complete order can be placed with TalkBack and with VoiceOver,** in French and in Arabic, with the screen covered.`,
        `**Normal text has a contrast of at least 4.5:1,** and large text at least 3:1. The list of colour pairs is supplied.`,
        `**At 200%, no word is cut** and no button goes off the screen.`,
        `**Every button, every icon and every useful image has a name,** written in French and in Arabic.`,
        `**No information is given by colour alone.**`,
        `**Every form error is written,** next to the field, and what was typed is kept.`,
        `**Every page declares its language and its reading direction.**`,
        `**In the app, targets measure at least 48 by 48 dp,** and the phone’s text size is respected.`,
        `**These nine points are shown during the demos,** not only at the end.`,
      ], after: [
        `**None of these sentences promises a percentage of compliance.** They describe things you can check again yourself.`,
        `The complete document is in [the specification of an application](${L.cahier}) and, for a site, in [the specification page by page](${L.cahiersite}).`,
      ] },
      { heading: '“We have no blind customers”', body: [
        `It is a sincere sentence. It rests on what can be seen from the counter.`,
      ], after: [
        `**You cannot know.** A person who could not get in did not leave a message. They closed the page, and your figures show one more visit, without an order.`,
        `Look at the street in another way, too. A shop at the top of three steps will also say that it has no customers in a wheelchair.`,
        `**And if no blind person comes this year, the work has not been for nothing.** The same fixes help the driver in the sun, the tired eye in the evening, the parent with one free hand, and you a few years from now.`,
      ] },
      { heading: 'What you gain, with no promises', body: [
        `Here is only what is certain.`,
      ], list: [
        `**More people can get to the end.** That is the aim, and it can be checked with a single order.`,
        `**Headings in order and real text can also be read by machines.** A photo of a poster cannot. This guarantees no place in a search engine.`,
        `**Errors explained in words** save a person from having to call you to understand.`,
        `**A team that has a list** argues less about taste and talks more about facts.`,
      ], after: [
        `**We promise no sales, no savings and no Google ranking.** If someone promises you these, ask how they will measure them.`,
      ] },
      { heading: 'Six well-meant mistakes', body: [
        `They all start from a good intention. Yet they leave the step where it is.`,
      ], preOrdered: [
        `**A “contrast” button on the home page.** It helps on that page. The order page keeps its pale grey. Good contrast should be the starting point.`,
        `**A module added on top of the site.** It can offer settings. It does not replace a proper name, written in the code of each button.`,
        `**The focus outline removed because it is ugly.** Draw a good-looking one, in your colours. Without it, the person on the keyboard moves in the dark.`,
        `**Text in the image, to keep the beautiful font.** The page can carry the font itself.`,
        `**Describing everything, even the decorative wave.** The person listens to thirty ornaments before the price. Silence is a choice too.`,
        `**A special version, kept apart.** The day the price changes, it keeps the old one. One shop, one door.`,
      ], after: [
        `If one of these is already on your site, there is nothing to regret. Keep the intention, and add a line to the sheet.`,
      ] },
      { heading: 'Keeping the ramp in place', body: [
        `A fix can disappear with the next update. A few habits are enough.`,
      ], list: [
        `**One line in the test before you accept.** “Order without a mouse, text at 200%.” The template is in [the acceptance test](${L.recette}).`,
        `**One check with every update.** The same path, with the voice and with the keyboard.`,
        `**A rule for new content.** No photo published without a name, no poster without text.`,
        `**A person who answers.** A first name, not an empty mailbox. They first help the person to finish, then add a line to the sheet.`,
      ], after: [
        `**A message from a customer who is stuck is a gift.** They took the time to show you a step. Say thank you, fix it, and write to them when it is done.`,
      ] },
      { heading: 'A message for your contact page, to copy', body: [
        `Change the words in brackets. Keep it short, in real text, and easy to find.`,
      ], preOrdered: [
        `**Title.** “Having trouble using this site?”`,
        `**Message.** “We want everyone to be able to order here without help. If something stops you, please tell us: the page, what you wanted to do, and the device you were using if you know it.”`,
        `**Contact.** “Write to [address], call [number] or send a voice message. [First name] will answer, and can take your order straight away.”`,
        `**Honesty.** “We know that [the videos] do not have captions yet. We are working on it.”`,
      ], after: [
        `The French and Arabic versions of the same message are in the French and Arabic versions of this page. **Do not write “compliant site” if nobody has checked it.** Saying what is missing inspires more trust.`,
      ] },
      { heading: 'Twelve words for the technical person', body: [
        `One sentence for each word, to follow the meeting.`,
      ], list: [
        `**Screen reader.** A program that says aloud, or gives in braille, what the screen contains.`,
        `**Accessible name.** The name of a button or an image, as the screen reader receives it.`,
        `**Alt text.** The text given to an image in the code. Empty for decoration.`,
        `**Label.** The name of a field, linked to the field in the code.`,
        `**Semantic HTML.** Using a real button for a button, a real heading for a heading. The screen reader then knows their role.`,
        `**ARIA.** Indications added to the code when the ordinary element is not enough. To be used sparingly.`,
        `**Focus.** The active item, the one that will receive the Enter key.`,
        `**Landmark.** A named area of the page: menu, content, footer. You can jump from one to another.`,
        `**Heading level.** The rank of a heading, from 1 to 6, as in an outline.`,
        `**Live region.** A place whose changes are announced, such as “Item added”.`,
        `**Contrast ratio.** The comparison between how light the text is and how light the background is.`,
        `**Reflow.** The content arranges itself in one column when enlarged, with no sideways scrolling.`,
      ] },
      { heading: 'The best companies to create a website or an app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date it was read. **They did not check accessibility.** Here is where to look, then what to ask.`,
      ], list: [
        `**A website:** [website design agencies](${L.agences}), and [web agencies](${L.web}).`,
        `**An application on any platform:** [application development companies](${L.apps}).`,
        `**A mobile app:** [mobile development companies](${L.mobiles}).`,
        `**Management software made to measure:** [custom software development](${L.sm}).`,
        `**A wider view:** [IT companies](${L.infos}).`,
      ], after: [
        `Then six questions, for all of them, ours included. **Above all, notice whether they show you something.**`,
      ], ordered: [
        `**“Show us an order placed without a mouse.”**`,
        `**“What happens when the phone’s text is set to its largest size?”**`,
        `**“Who writes the names of images and buttons, in French and in Arabic?”**`,
        `**“Which colour pairs do you propose, and what is their ratio?”**`,
        `**“Which tests do you do by hand, in addition to a tool?”**`,
        `**“Can we write these points into the scope?”**`,
      ] },
      { heading: 'Symloop, and your ten sentences', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
        `**Are you preparing a site or an app? Bring the ten sentences to the first conversation.** This page is a guide, not a certificate, for our pages as well as yours. Four points to know.`,
      ], list: [
        `**A written scope before starting.** Your ten sentences can go into it, with the way to check them.`,
        `**A demo every two weeks.** A good moment to set the phone to large text, or to turn on a screen reader.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written into the scope.`,
        `**A 5.0 rating on Clutch,** to be read at the source.`,
      ], after: [
        `If a point matters to you, ask for it to be written down before work begins. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about accessibility', faq: [
        { q: 'What is web accessibility?', a: `It is what allows a person who sees poorly, does not see, hears poorly or cannot hold a mouse to do the same thing as everybody else, without help. It rests on readable text, named buttons, clear forms and simple tests.` },
        { q: 'Is there an app for blind people or people with low vision?', a: `Start with what is already on the phone: [TalkBack](${L.talkon}) on Android, [VoiceOver](${L.voiceover}) on iPhone. They read the screen aloud. For a person who still sees a little, also try large text and magnification, in the accessibility settings.` },
        { q: 'What is a screen reader?', a: `It is a program that says aloud what the screen contains, item by item: a heading, a price, a button. You move around with gestures or with the keyboard. It can only say what was written in the site or the app.` },
        { q: 'How can I test the accessibility of a website without buying anything?', a: `Place your order five times: without a mouse, with text at 200%, with the screen reader and the screen covered, in the sun with one hand, then in shades of grey. Write down each stop. Then ask someone who lives with these obstacles to try, and pay them for it.` },
        { q: 'How much contrast is needed?', a: `WCAG asks for at least 4.5:1 for normal text and 3:1 for large text, at level AA. You do not round up. In our figure, mid grey gives 4.4:1 and does not reach the threshold, although a rested eye reads it without effort.` },
        { q: 'What is WCAG 2.2?', a: `Guidelines published by the W3C to make web content accessible. Version 2.2 dates from October 2023. It contains criteria that can be checked, sorted into three levels: A, AA and AAA. Its ideas are also useful for a mobile app.` },
        { q: 'What is RGAA, and does it apply here?', a: `It is a reference written in France: 106 criteria in its version 4.1.2. You can use it as a checklist. To find out whether a rule, from here or elsewhere, applies to your organisation, ask a lawyer: this page does not answer that.` },
        { q: 'Does an accessible site have to be ugly?', a: `No. The brand keeps its bright colours for large shapes, and a darker shade carries the words. The focus outline can be beautiful. A visitor in a hurry only notices that the page is clear.` },
        { q: 'Does everything have to be redone?', a: `Not to begin with. Take the order path, then the shared components: the button, the field, the menu, the error message. A fix in a shared component counts for every screen that uses it. Then look at what is left.` },
        { q: 'How long does it take?', a: `It depends on what is found, so no serious duration can be given before looking. Fill in the sheet, sort the lines by importance, then ask the team that knows your code for an estimate line by line.` },
        { q: 'Does accessibility help on Google?', a: `Headings in order, real text and described images can be read by a machine. That is all we claim. We promise no ranking, and it is not the reason to do it: the reason is the person who wants to order.` },
        { q: 'How do I make an existing mobile app accessible?', a: `Turn on TalkBack or VoiceOver, and place an order. Write down the buttons without a name, then raise the text size. Fix the shared components first. Google also offers [Accessibility Scanner](${L.scanner}) for a first survey on Android. Place the order again with every version.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'People who climb easily do not see the steps.' },
      { after: 9, text: 'A button without a name is a door without a sign.' },
      { after: 25, text: 'The person who could not get in did not leave a message.' },
    ],
    cta: { eyebrow: 'One order, without a mouse', title: 'Which step did you find in front of your door?', body: 'Tell us about the screen, what the person wanted to do and what stopped them, without any health information. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.maquette, kind: 'Before', name: 'The mock-up of an application, before the code' },
      { href: L.arabe, kind: 'Languages', name: 'One application in Arabic and French' },
      { href: L.recette, kind: 'Check', name: 'User acceptance testing: a filled example' },
      { href: L.formulaire, kind: 'Forms', name: 'Making an online form' },
      { href: L.lente, kind: 'Speed', name: 'A fast application on a weak network' },
      { href: L.refonte, kind: 'Website', name: 'Redesigning a site without losing Google' },
    ] },
  },
  ar: {
    kind: 'متجر، مدرسة، عيادة، مؤسسة، مؤسّسو مشاريع · القراءة والاستماع والطلب دون مساعدة · الجزائر · 2027',
    title: 'سهولة الوصول إلى المواقع والتطبيقات في الجزائر (2027): كي يستطيع الجميع أن يطلب دون مساعدة',
    dek: 'يقول لك شخص إنه لا يستطيع استعمال موقعك. إليك ما الذي يوقفه، وكيف تصلحه، وخمسة اختبارات يمكنك إجراؤها هذا الأسبوع دون معرفة البرمجة.',
    publishedAt: 'ديسمبر 2026', readTime: '38 دقيقة قراءة', author: 'Symloop', about: ['سهولة الوصول إلى المواقع والتطبيقات', 'سهولة الوصول الرقمي', 'تطبيق للمكفوفين', 'برنامج للمكفوفين', 'قارئ الشاشة', 'WCAG', 'التباين', 'اختبار سهولة الوصول'],
    intro: [
      `**سهولة الوصول إلى المواقع والتطبيقات تعني أن من يرى بصعوبة، أو لا يرى، أو يسمع بصعوبة، أو لا يستطيع إمساك الفأرة، أو ليس له إلا يد واحدة حرة، يستطيع أن يفعل فيها ما يفعله الجميع، دون مساعدة.** وهي تُبنى بنص مقروء، وأزرار لها أسماء، ونماذج تشرح الأخطاء بالكلمات، ويُتحقق منها بخمسة اختبارات بسيطة.`,
      `هذه الصفحة مكتوبة لمدير، أو متجر، أو مدرسة، أو عيادة، أو مؤسسة، أو صاحب مشروع. علمتَ قبل قليل أن زبوناً، أو ولي تلميذ، أو زميلاً لا يستطيع استعمال موقعك. لا تحتاج إلى معرفة البرمجة.`,
      `**هل تبحث بالأحرى عن تطبيق لك، أو لقريب من ضعاف البصر؟** الجزء الثالث لك. وهو قصير، ويقود إلى صفحات المساعدة الرسمية.`,
      `**توضيحان، مرة واحدة فقط.** المتجر، وزواره الأربعة والعشرون، وعوائقه الثلاثون، وكل الأعداد أمثلة مركّبة، لا قياسات. أما نسب التباين فهي حقيقية: حُسبت من الألوان المرسومة. وقد قُرئت الصفحات الرسمية المذكورة هنا في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'الباب مفتوح، في أعلى ثلاث درجات', body: [
        `المشهد مركّب من أجل المثال. يفتح متجر بيعه على الإنترنت. زبونة وفية ترى بصعوبة، وقد ضبطت هاتفها على نص كبير. على شاشتها ينزلق زر «تأكيد الطلب» تحت حافة الشاشة ويختفي. تتصل بالمتجر وتطلب بالهاتف. وفي يوم ما تطلب من مكان آخر.`,
        `وفي الأسبوع نفسه، لا يستطيع عامل توصيل تحت الشمس أن يقرأ العنوان المكتوب برمادي باهت. ويحاول أب يحمل طفله أن يلمس علامة إغلاق صغيرة جداً ثلاث مرات، ثم يستسلم.`,
      ], after: [
        `لم يلاحظ أحد شيئاً: كان الموقع يعمل. **ولم يقصّر أحد في عمله أيضاً. لم يجرّب أحد بهذه الطريقة، هذا كل ما في الأمر.**`,
        `تخيّل متجراً بابه مفتوح، في أعلى ثلاث درجات. من يصعد بسهولة لا يرى الدرجات. المنحدر يفيد من يستعمل كرسياً متحركاً. ويفيد أيضاً عربة الأطفال، وعربة الصناديق، والحقيبة، والزبون المتعب.`,
        `**لهذه الصفحة موضوع واحد: الدرجات التي أمام الباب، وكيف تُزال.** الدرجة عائق. والمنحدر إصلاح. والباب المفتوح هو الطلب المكتمل.`,
      ] },
      { heading: 'موقع سهل الوصول: مثال في دقيقة واحدة', body: [
        `لنأخذ شاشة واحدة، هي شاشة منتج. تكون سهلة الوصول حين تصدق هذه الجمل الخمس.`,
      ], list: [
        `**يمكن قراءتها.** النص بارز على الخلفية، ويكبر دون أن يضيع منه شيء.`,
        `**يمكن الاستماع إليها.** للصورة وللسعر ولكل زر اسم يستطيع صوت أن ينطقه.`,
        `**يمكن استعمالها دون فأرة.** بلوحة المفاتيح، أو بإصبع يرتجف، أو بيد واحدة.`,
        `**يمكن فهم الأخطاء فيها.** رسالة تقول ما الناقص وكيف يُصحَّح.`,
        `**لا شيء يقوله اللون وحده.** عبارة «نفد من المخزون» مكتوبة، لا مجرد لون أحمر.`,
      ], after: [
        `بقية الصفحة تشرح كيف تصل إلى ذلك، وبأي ترتيب، وكيف تتحقق منه. وثلاثة مواضيع مجاورة لها صفحاتها: [نموذج شاشات التطبيق](${L.maquette}) قبل البرمجة، و[العربية والفرنسية في تطبيق واحد](${L.arabe})، و[السرعة مع شبكة ضعيفة](${L.lente}).`,
      ] },
      { heading: 'هل تبحث عن تطبيق للمكفوفين أو لضعاف البصر؟', body: [
        `**قد يكون التطبيق الأول موجوداً في الهاتف من قبل.** اسمه قارئ الشاشة: صوت يقرأ ما تعرضه الشاشة، والتنقل يكون بالحركات. ابحث هناك قبل أن تثبّت أي برنامج للمكفوفين.`,
      ], list: [
        `**على أندرويد: TalkBack.** افتح الإعدادات، ثم إمكانية الوصول، ثم TalkBack. وقد يختلف المسار قليلاً من هاتف إلى آخر ([صفحة المساعدة من Google](${L.talkon})، بالفرنسية، وفي أسفلها قائمة اللغات).`,
        `**على آيفون: VoiceOver.** افتح الإعدادات، ثم تسهيلات الاستخدام، ثم VoiceOver. ويمكن أيضاً أن تطلبه من Siri ([صفحة المساعدة من Apple](${L.voiceover})، بالفرنسية).`,
        `**على حاسوب بنظام Windows: برنامج NVDA.** قارئ شاشة مجاني، يُحمَّل من موقع المنظمة التي تنشره ([الصفحة](${L.nvda})، بالإنجليزية).`,
        `**لمن لا يزال يرى قليلاً.** في الإعدادات نفسها، ابحث عن حجم النص، والنص العريض، والتكبير، وعكس الألوان.`,
      ], after: [
        `**نصيحة قبل البداية: تتغيّر الحركات بمجرد أن يعمل الصوت.** اقرأ أولاً كيف تطفئه. مع TalkBack تلمس العنصر لتسمعه، ثم تنقر نقرتين لتفتحه. خصّصا نصف ساعة هادئة، أنتما الاثنان، مع تطبيق يعرفه الشخص من قبل.`,
        `لا يستطيع قارئ الشاشة أن يقول إلا ما يحتويه التطبيق. وهذا موضوع ما يلي: ما على صاحب الموقع أن يفعله.`,
      ] },
      { heading: 'من الذي يتوقف، وكم يدوم ذلك', body: [
        `نتخيّل مجموعة صغيرة هي نفسها دائماً. انظر بالأحرى إلى المواقف. بعضها يدوم العمر كله، وبعضها أسابيع، وبعضها عصر يوم واحد.`,
      ], list: [
        `**طوال الوقت.** مكفوفون، وضعاف بصر، وصمّ، وشخص ترتجف يده، وشخص يخلط بين الأحمر والأخضر، وشخص يقرأ ببطء.`,
        `**بضعة أسابيع.** ذراع في الجبس، وعملية في العين، ونظارات مكسورة، وفأرة معطّلة.`,
        `**عصر هذا اليوم.** شمس قوية، وطفل بين الذراعين، وشاشة مشقوقة، وضجيج السوق، وهاتف قديم، وتعب.`,
      ], after: [
        `**ما يساعد شخصاً كل يوم يساعد كثيرين غيره في يوم معيّن.** النص ذو التباين الجيد يفيد الزبونة التي ترى بصعوبة، ويفيد عامل التوصيل تحت الشمس. والترجمة المكتوبة للفيديو تفيد شخصاً أصمّ، وتفيد راكباً في حافلة.`,
        `هؤلاء زبائنك وزملاؤك وأولياء تلاميذك ومورّدوك. لا يطلبون معروفاً. جاؤوا ليطلبوا سلعة.`,
      ] },
      { heading: 'أي الدرجات تزيل؟', body: [
        `في المثال، يأتي أربعة وعشرون شخصاً للطلب هذا الأسبوع. وأمام الباب ست درجات. بعضهم توقفه درجة واحدة، وبعضهم درجتان أو ثلاث. وأربعة منهم يمرّون دائماً.`,
        `**ضع علامة على الدرجات التي تزيلها،** وانظر من يصل إلى الباب.`,
      ], visual: 'marches', after: [
        `في البداية يُتمّ أربعة أشخاص طلبهم، ويتوقف 20. النص الأغمق يسمح بمرور اثنين آخرين. وإذا أُضيف إليه نص يكبر، مرّ أربعة آخرون: فيصير المجموع 10.`,
        `**الدرجات تتراكم.** ثلاثة زوار يستمعون إلى الشاشة. إعطاء الأزرار أسماء يكفي واحداً منهم فقط. أما الآخران فيصادفان بعدها الفأرة الإلزامية، أو خطأ بلا كلمات.`,
        `**وحين تُزال الدرجات الست، يتوقف شخصان رغم ذلك.** أحدهما نفد رصيده، والآخر يبحث عن منتج غير متوفر. سهولة الوصول لا تحل كل شيء. إنها تزيل ما هو بيدك.`,
      ] },
      { heading: 'الإصلاحات العشرة الأكثر فائدة', body: [
        `لكل إصلاح ثلاثة أجزاء: ما يصادفه الشخص، وما نريده، وكيف نرى أنه أُنجز.`,
      ], preOrdered: [
        `**تباين النص.** يصادف رمادياً باهتاً على أبيض. نريد نصاً بارزاً. يكون قد أُنجز حين تبلغ النسبة المحسوبة 4.5:1 للنص العادي.`,
        `**النص الذي يكبر.** يصادف كلمات مقطوعة. نريد صفحة تطول. يكون قد أُنجز حين يبقى كل شيء مقروءاً وصالحاً للاستعمال بحجم 200%.`,
        `**اسم الأزرار والصور.** يسمع «زر» ولا شيء غيره. نريد «إضافة إلى السلة، زر». يكون قد أُنجز حين تطلب وعيناك مغمضتان.`,
        `**لوحة المفاتيح، والعلامة الظاهرة.** يضغط على Tab فلا يعود يعرف أين هو. نريد إطاراً واضحاً حول العنصر النشط. يكون قد أُنجز حين تبقى الفأرة في الدرج.`,
        `**اللون، لا وحده أبداً.** يرى دائرتين متطابقتين. نريد كلمة أو شكلاً إضافياً. يكون قد أُنجز حين تبقى الصفحة المطبوعة بالرمادي واضحة.`,
        `**حجم الأهداف.** يحاول لمس علامة إغلاق صغيرة جداً. نريد مساحة واسعة وحولها فراغ. يكون قد أُنجز حين تلمسها بالإبهام وأنت تمشي.`,
        `**الأخطاء بالكلمات.** يرى إطاراً أحمر. نريد «ينقص رقم واحد» بجانب الخانة. يكون قد أُنجز حين يصحّح شخص آخر دون أن يسأل.`,
        `**العناوين وترتيب الصفحة.** يستمع إلى كل شيء من البداية في كل مرة. نريد عناوين حقيقية مرتّبة. يكون قد أُنجز حين يمكن القفز من عنوان إلى عنوان.`,
        `**الكلام المكتوب في الفيديو.** يرى شفاهاً تتحرك. نريد الكلام مكتوباً. يكون قد أُنجز حين يُفهم الفيديو دون صوت.`,
        `**الوقت والدخول، دون لعبة ذاكرة.** تُغلق جلسته في منتصف الدفع. نريد وقتاً كافياً، وكلمة مرور يمكن لصقها. يكون قد أُنجز حين يمكن التوقف خمس دقائق ثم المتابعة.`,
      ], after: [
        `**خبر جيد: الدرجة تُصلَح مرة واحدة.** إذا كان زر «إضافة إلى السلة» مكوّناً مشتركاً، فإن إصلاحه مرة يصلحه في كل الشاشات التي تستعمله. اسأل فريقك هل هذا هو الحال عندك.`,
      ] },
      { heading: 'التباين: اللافتة نفسها بخمسة ألوان', body: [
        `التباين يقارن سطوع النص بسطوع الخلفية. ويُكتب نسبةً تبدأ من 1:1، أي غير مرئي، وتصل إلى 21:1، أي أسود على أبيض. وقواعد W3C للويب، واسمها WCAG، تطلب 4.5:1 على الأقل للنص العادي، و3:1 للنص الكبير، أي ابتداءً من 18 نقطة، أو 14 نقطة بالخط العريض. وتوضّح أنه لا يجوز التقريب: 4.499:1 لا تبلغ 4.5:1 ([الصفحة](${L.contrast})).`,
        `**اختر لوناً،** وانظر إلى اللافتة نفسها في الظل، وتحت الشمس، وبنظر ضبابي.`,
      ], visual: 'contraste', after: [
        `الرمادي الباهت يعطي 2.0:1، ولا يكفي في أي مكان. والبرتقالي يعطي 3.5:1، فيكفي لعنوان كبير لا لعنوان المتجر المكتوب بخط صغير. والأبيض على أخضر داكن يعطي 6.4:1، والأزرق الداكن 9.7:1.`,
        `**الرمادي المتوسط أكثرها تعليماً.** تقرؤه العين المرتاحة بلا تفكير. ونسبته 4.4:1، أي تحت الحد بقليل. فعينك، على شاشتك الجيدة، ليست أداة قياس.`,
        `الشمس والضباب من تأثيرات الرسم، لإعطاء فكرة. أما النسبة فمحسوبة بمعادلة WCAG. اطلبها لكل زوج من الألوان في موقعك.`,
      ] },
      { heading: 'لون علامتك لا يبلغ الحد؟ احتفظ به', body: [
        `البرتقالي في مثالنا، ورمزه D9661F، يعطي 3.5:1 على الأبيض. لا داعي لتغيير العلامة. الذي يتغيّر هو موضع استعمال اللون.`,
      ], list: [
        `**اللون الزاهي للأشكال الكبيرة.** شريط، أو رسم، أو خلفية بطاقة بلا نص.`,
        `**درجة لون أغمق من العائلة نفسها للكلمات.** الرمز A84A10 يعطي 5.7:1 على الأبيض، وتبقى العين تتعرّف على البرتقالي.`,
        `**نص داكن على اللون الزاهي.** قد تكون كلمة كحلية على زر أصفر أسهل قراءة من كلمة بيضاء. احسب الاثنتين.`,
        `**قائمة قصيرة مكتوبة.** أربعة أزواج أو خمسة من «نص وخلفية» مسموح بها، مع نسبة كل زوج. ويستعملها الفريق كله.`,
      ], after: [
        `**الموقع سهل الوصول ليس موقعاً باهتاً.** فيه ألوان وصور وشخصية. لكنه يختار بعناية الألوان التي تحمل الكلمات.`,
      ] },
      { heading: 'ما الذي تسمعه الأذن', body: [
        `الزر بلا اسم باب بلا لافتة. يقول قارئ الشاشة «زر»، ولا شيء غير ذلك. أما للعين فكل شيء على ما يرام: الأيقونة موجودة.`,
        `**هذه شاشة منتج، وهي نفسها في الحالات الأربع.** اختر الأسماء التي أعطاها الفريق لعناصرها، واقرأ ما ينطق به الصوت. المثال مبسّط: الكلمات الدقيقة تتغيّر بحسب قارئ الشاشة واللغة.`,
      ], visual: 'voix', after: [
        `في هذا المثال المركّب، وبلا أسماء، يعلن الصوت 10 عناصر، منها ثمانية لا تقول شيئاً مفيداً. والسعر المعروض داخل صورة يبقى صامتاً. ويحتاج الوصول إلى الزر الأخير إلى 17 حركة، ولا شيء يقول إنه الزر المطلوب.`,
        `**والاسم الذي تركته الآلة ليس أفضل.** «IMG_2041» و«button4» لهما معنى عند الحاسوب. والاسم نفسه في كل مكان، أي «معرفة المزيد» خمس مرات، يجعل السعر مسموعاً ولا يسمح بالطلب.`,
        `وبأسماء مختارة، يعلن الصوت تسعة عناصر كلها مفيدة. وتصمت الزخرفة. ويحتاج الطلب إلى ثماني حركات بدل 17.`,
      ] },
      { heading: 'كتابة اسم جيد: خمسة أمثلة', body: [
        `الاسم الجيد يقول ما يفعله الشيء أو ما يخبر به. وهو قصير. ولا يبدأ بعبارة «صورة لـ»، فالصوت يعلن ذلك من نفسه.`,
      ], list: [
        `**صورة للزخرفة.** تجنّب: «موجة زرقاء ثالثة». والأفضل: لا اسم، ويُترك فارغاً عن قصد كي يتابع الصوت.`,
        `**صورة منتج.** تجنّب: «صورة». والأفضل: «إبريق شاي أزرق بمقبض خشبي، سعته لتر واحد».`,
        `**أيقونة تنفّذ عملاً.** تجنّب: «قلب». والأفضل: «الحفظ لوقت لاحق». الاسم يقول الفعل، لا الرسم.`,
        `**رابط.** تجنّب: «اضغط هنا». والأفضل: «مواعيد عمل العيادة». إذا قُرئ وحده بقي له معنى.`,
        `**رسم بياني.** تجنّب: «رسم بياني». والأفضل: «التسجيلات بحسب الشهر، في ارتفاع منذ سبتمبر»، والأرقام في جدول تحته مباشرة.`,
      ], after: [
        `**السؤال الذي يساعد: لو وصفتُ هذه الصفحة بالهاتف، فماذا أقول هنا؟** إذا كنت لن تقول شيئاً، فالصورة زخرفة.`,
        `اكتب هذه الأسماء مع من يعرف المنتجات. فهو يعرف أن المقبض من خشب.`,
      ] },
      { heading: 'النص يكبر: فهل تتبعه الشاشة؟', body: [
        `لنعد إلى الزبونة الوفية. هاتفها يعرض نصاً أكبر في كل تطبيقاتها. وتطلب WCAG أن يكون تكبير النص ممكناً حتى 200% دون فقدان المحتوى أو الوظائف، مع استثناء الكلام المكتوب في الفيديو والنص الموجود داخل صورة ([المعيار 1.4.4](${L.wcag})، بالإنجليزية).`,
        `**حرّك حجم النص.** شاشة صناديقها جامدة، وبجانبها الشاشة نفسها بصناديق مرنة.`,
      ], visual: 'texte', after: [
        `في المثال المركّب، عند 120%، يبقى زر الشاشة الجامدة كاملاً، لكن ثلاث كلمات مقطوعة. وعند 130% يخرج جزء من الزر. وعند 150% يختفي، ولا سبيل للزبونة إلى أن تعرف أنه موجود.`,
        `**لا سحر في الشاشة المرنة: إنها تطول.** عند 200% فيها 14 سطراً، وارتفاعها 2.8 من ارتفاع الشاشة. تمرّر الزبونة مدة أطول، ثم تطلب.`,
        `والجملة التي تقال للفريق بسيطة: لا ارتفاع ثابتاً حول نص، ولا كلمة مقطوعة بثلاث نقاط دون وسيلة لقراءتها كاملة.`,
      ] },
      { heading: 'النماذج: حيث نفقد الناس', body: [
        `قد يقرأ شخص المتجر كله ويتوقف في الصفحة الأخيرة. النموذج مكان نطلب فيه جهداً. وعليه أن يجعل هذا الجهد صغيراً.`,
      ], list: [
        `**اسم الخانة يبقى ظاهراً.** «رقم الهاتف» مكتوب فوق الخانة. أما الكلمة الرمادية داخل الخانة فتختفي بمجرد الكتابة.`,
        `**مثال يرافق القاعدة.** «عشرة أرقام، مثل 0550 00 00 00».`,
        `**الخطأ مكتوب بجانب الخانة.** «ينقص رقم واحد»، لا مجرد إطار أحمر. فيقرؤه قارئ الشاشة في اللحظة المناسبة.`,
        `**لا شيء يُمحى.** بعد الخطأ تبقى الأجوبة الأخرى الأحد عشر في مكانها.`,
        `**لا نطلب الشيء نفسه مرتين.** في العملية نفسها، يُملأ العنوان الذي أُعطي من قبل أو يُقترح. هذا هو المعيار 3.3.7 من WCAG، وله بعض الاستثناءات.`,
        `**الرمز الذي يصل برسالة SMS يمكن لصقه.** المعيار 3.3.8 يطلب ألا يعتمد تسجيل الدخول على الذاكرة أو حل لغز وحدهما، إلا إذا وُجد طريق آخر أو وسيلة مساعدة ([المعياران](${L.wcag})). الخانة التي تقبل اللصق تساعد كثيراً. وست خانات صغيرة ترفضه تفعل العكس.`,
      ], after: [
        `بناء نموذج كامل، مع إشعار الاستلام والتكرارات، مشروح في [إنشاء نموذج على الإنترنت](${L.formulaire}).`,
      ] },
      { heading: 'صفحات بالعربية والفرنسية: صرّح باللغة', body: [
        `يختار قارئ الشاشة نطقه بحسب اللغة المصرَّح بها في الصفحة. فإذا صرّحت صفحة عربية بأنها فرنسية، فقد يقرؤها الصوت قراءة خاطئة، أو يصمت.`,
      ], list: [
        `**كل صفحة تصرّح بلغتها.** سطر واحد في الشيفرة. اطلب أن تراه في النسخة العربية وفي النسخة الفرنسية.`,
        `**وكل مقطع أيضاً.** جملة فرنسية داخل صفحة عربية تحمل تصريحها الخاص.`,
        `**اتجاه القراءة تحدّده الصفحة نفسها،** من اليمين إلى اليسار للعربية، ولا يكفي أن يحدّده التنسيق.`,
        `**النص العربي داخل صورة صامت.** الخط الجميل في صورة لا يُقرأ بصوت مسموع، ولا يكبر بوضوح، ولا يُنسخ. فأضف النص أيضاً.`,
        `**الاختصارات والأرقام تُسمع.** قد تعطي «أح-خم 8-16» نتيجة غريبة. وعبارة «من الأحد إلى الخميس، من الثامنة صباحاً إلى الرابعة بعد الزوال» أضمن.`,
      ], after: [
        `**استمع إلى كل صفحة بلغتيها، بصوت هاتفك أنت.** لا نقول شيئاً عن جودة الأصوات العربية: فهي تتعلق بالجهاز، وبالصوت المثبَّت، وبنصك. وأذنك هي الحَكَم.`,
        `كل ما يخص انعكاس الشاشات والأرقام والخطوط موجود في [العربية والفرنسية في تطبيق واحد](${L.arabe}).`,
      ] },
      { heading: 'كيف تجعل تطبيق الهاتف سهل الوصول', body: [
        `الأفكار نفسها صالحة في التطبيق. وهناك سبع نقاط خاصة بالهاتف.`,
      ], list: [
        `**أسماء الأيقونات.** السلة، والعدسة، وعلامة الإغلاق: لكل واحدة اسم يكتبه الفريق.`,
        `**ترتيب القراءة.** يتبع الصوت الترتيب المنطقي: المنتج، ثم سعره، ثم زره.`,
        `**حجم النص في الهاتف محترم.** يتبع التطبيق الإعداد الذي اختاره الشخص من قبل.`,
        `**لكل حركة زر أيضاً.** السحب للحذف عملي. لكن يجب أن يوجد زر «حذف» كذلك.`,
        `**أهداف واسعة.** توصي وثائق أندرويد بمساحات لمس لا تقل عن 48 على 48 dp، وهي وحدة لا تتعلق بالشاشة ([الصفحة](${L.android})، بالإنجليزية). وعلى الويب، يحدّد المعيار 2.5.8 من WCAG حداً أدنى هو 24 على 24 بكسل CSS، مع استثناءات.`,
        `**عمودياً أو أفقياً.** الهاتف المثبَّت على كرسي متحرك لا يدور. فالشاشة هي التي تتكيّف معه.`,
        `**إشعارات كاملة.** «طلبك جاهز في المستودع الشمالي» تُفهم بالأذن أفضل من «لديك جديد!».`,
      ], after: [
        `اطلب من الفريق أن يشغّل قارئ الشاشة أثناء البناء، على شاشة منتهية، ثم على التي تليها. وانظر أيضاً [تطبيقات الهاتف عندنا](${L.mobile}).`,
      ] },
      { heading: 'قوائم وملصقات وفيديوهات وخرائط: حين تكون المعلومة محبوسة', body: [
        `صورة النص لا تقول شيئاً. قائمة المطعم، وقائمة الأدوات المدرسية، وملصق المواعيد: تقرؤها العين، ويمرّ عليها الصوت دون أن يقولها.`,
      ], list: [
        `**ملصق أو قائمة أسعار في صورة.** اكتب النص نفسه تحت الصورة.`,
        `**ملف PDF.** الوثيقة الممسوحة ضوئياً صورة. انطلق من الملف الأصلي بعناوين حقيقية، أو انشر صفحة ويب بدله.`,
        `**فيديو.** كلام مكتوب يراجعه شخص. وسطر يقول ما الذي يُرى، إذا كان مهماً.`,
        `**رسالة صوتية.** ثلاث جمل مكتوبة بجانبها. وهي تفيد أيضاً من كان في اجتماع.`,
        `**خريطة.** العنوان بالكلمات، مع معلم قريب: «بجانب مكتب البريد، المدخل من الساحة».`,
        `**نافذة محادثة.** تُفتح وتُغلق بلوحة المفاتيح، ولا تغطي زر «تأكيد الطلب».`,
        `**لغز لصدّ الروبوتات.** لا يكون وحده أبداً. فصورة يجب فك رموزها توقف زبائن حقيقيين. ولا بد من طريق آخر.`,
      ], after: [
        `**وفّر أيضاً طريقاً بشرياً.** رقم هاتف مقروء يبقى وسيلة ممتازة للوصول. ويمكن لوكيل صوتي أن يساعد حين لا يرد أحد: [وكيل صوتي على الهاتف](${L.vocal}).`,
      ] },
      { heading: 'الذكاء الاصطناعي يقترح، وشخص يراجع', body: [
        `لديك ثلاثمئة صورة بلا وصف. يستطيع نظام ذكاء اصطناعي أن يقترح نصاً أول لكل صورة. إنه مسودة.`,
      ], list: [
        `**يصف ما يُرى.** «إبريق شاي أزرق على طاولة». ولا يعرف أن المقبض من خشب الزيتون، ولا أن الغطاء يباع وحده.`,
        `**قد يخطئ بثقة.** مقاس أو مادة أو اسم مختلَق قد يكلّفك إرجاع سلعة.`,
        `**من يعرف المنتج يراجع.** يصحّح، أو يختصر، أو يكتب «زخرفة».`,
        `**قِس على صورك أنت.** خذ خمسين منها، وعُدّ الأوصاف التي احتُفظ بها، والتي صُحّحت، والتي حُذفت. ثم قرّر.`,
      ], after: [
        `انظر [أنظمة الذكاء الاصطناعي عندنا](${L.ai}) إذا كان عدد الوثائق يجعل هذا العمل مستحيلاً باليد.`,
      ] },
      { heading: 'من يجد ماذا؟', body: [
        `في موقع المثال ثلاثون عائقاً مخفياً. وستة اختبارات تسمح بالبحث عنها. كل عائق يُظهره اختبار أو اختباران أو ثلاثة، وعائقان لا يُظهرهما أي اختبار.`,
        `**ضع علامة على الاختبارات التي تجريها،** وانظر إلى بلاط الشارع. التوزيع مُختلَق، ولا يقيس أي أداة حقيقية.`,
      ], visual: 'essais', after: [
        `في هذا المثال، تُظهر الأداة الآلية وحدها ستة عوائق من 30. أضف قارئ الشاشة، فيصير العدد 15. وأجرِ الاختبارات الخمسة الأولى دون الشخص المعنيّ، فيصير 24. ومع الستة كلها 28.`,
        `**ويكتب W3C عن الأدوات الحقيقية: «tools can’t do it all»،** أي إن الأدوات لا تستطيع أن تفعل كل شيء، وإن حكم الإنسان ضروري ([الصفحة](${L.tools})، بالإنجليزية).`,
        `**ويبقى عائقان.** من أجلهما يجب أن ترحّب صفحة الاتصال عندك برسالة. والنموذج في الأسفل.`,
      ] },
      { heading: 'اختبار سهولة الوصول إلى موقع: خمسة اختبارات هذا الأسبوع', body: [
        `لا تحتاج إلى شراء أي شيء. خذ أهم مسار عندك، مثل «إيجاد منتج وطلبه»، وأعده خمس مرات.`,
      ], preOrdered: [
        `**دون فأرة.** على الحاسوب، أبعِد الفأرة. تقدّم بمفتاح Tab، وارجع بمفتاحي Shift وTab، وأكّد بمفتاح Enter. هل ترى دائماً أين أنت؟ وهل تصل إلى النهاية؟`,
        `**النص بحجم 200%.** في المتصفح، اضغط على Ctrl و+ حتى تبلغ 200%. وفي الهاتف، ارفع حجم النص من الإعدادات. ابحث عن الكلمات المقطوعة والزر المختفي.`,
        `**بالصوت، والشاشة مغطاة.** اقرأ أولاً كيف تطفئ TalkBack أو VoiceOver، فالحركات تتغيّر. تدرّب على صفحة بسيطة. ثم ضع ورقة على الشاشة، واطلب.`,
        `**تحت الشمس، وبيد واحدة.** اخرج عند الظهر. اخفض سطوع الشاشة. احمل كيساً باليد الأخرى. اقرأ العنوان، والمس علامة الإغلاق، وادفع.`,
        `**بالرمادي.** اطبع الصفحة بدرجات الرمادي، أو حوّل الشاشة إلى الرمادي من إعداداتها. هل ما زلت تعرف ما الذي نفد، وما هو إلزامي، وما فيه خطأ؟`,
      ], after: [
        `**دوّن ثلاثة أشياء فقط عند كل توقف:** الشاشة، وما كنت تريد فعله، وما حدث. وهذه الملاحظات تصبح أسطر الجدول في الأسفل.`,
        `أنت لا تستعمل قارئ الشاشة كل يوم. اختبارك يُظهر الدرجات الكبيرة. ولا يقول ما يعيشه من يستعمله يومياً.`,
      ] },
      { heading: 'دعوة شخص معنيّ، باحترام', body: [
        `أزِل أولاً الدرجات التي تعرفها. لا فائدة من استدعاء شخص لتُريه زراً بلا اسم وجدتَه من قبل. وبعد ذلك وجّه الدعوة.`,
      ], preOrdered: [
        `**قل لماذا.** «نريد أن يستطيع كل زبائننا استعمال متجرنا. هل تقبل أن تُجري طلباً معنا؟»`,
        `**وقته له قيمة.** خصّص له أجراً كأي عمل، واذكره في الدعوة نفسها.`,
        `**اسأله عمّا يحتاج إليه.** المكان، والوقت، والنقل، وصيغة الوثائق، وجهازه هو بإعداداته هو.`,
        `**أعطه هدفاً، لا طريقة استعمال.** «اطلب إبريق شاي أزرق». لا أكثر.`,
        `**انظر، والزم الصمت.** إذا شرحت أين الزر، انتهى الاختبار.`,
        `**اسأل بعد ذلك.** «أين ترددت؟ وماذا كنت تنتظر؟»`,
        `**اشكره، ثم أخبره بما أصلحته.** رسالة بعد شهرين تساوي خطاباً جميلاً.`,
      ], after: [
        `ينصح W3C بالبدء ببساطة، مثل أن تطلب من شخص يستعمل قارئ الشاشة أن ينجز مهمة، ثم تلاحظ وتناقش. ويذكّر أيضاً بأن شخصاً واحداً لا يمثّل كل الآخرين ([الصفحة](${L.involve})، بالإنجليزية).`,
        `**زبونة كفيفة واحدة ليست «المكفوفين».** لها عاداتها، وجهازها، وطبعها.`,
      ] },
      { heading: 'الأدوات الآلية: بداية جيدة', body: [
        `أداة التقييم تمرّ على الصفحة وتشير إلى ما تستطيع الآلة أن تتعرّف عليه. وهي سريعة، ولا تملّ.`,
      ], list: [
        `**للموقع:** أداة Lighthouse في متصفح Chrome تعطي قائمة نقاط وعلامة.`,
        `**لتطبيق أندرويد:** أداة Accessibility Scanner من Google تنظر إلى الأسماء، وحجم الأهداف، والعناصر القابلة للنقر، والتباين. وتوضّح صفحتها أنها لا تعوّض الاختبارات اليدوية ولا تضمن سهولة الوصول ([الصفحة](${L.scanner})، بالفرنسية).`,
        `**ما تراه جيداً:** صورة بلا اسم، وتباين ضعيف جداً، وخانة بلا اسم.`,
        `**ما لا تراه:** هل الاسم صحيح، وهل للترتيب معنى، وهل رسالة الخطأ تساعد، وهل ينجح الشخص في الطلب.`,
      ], after: [
        `**علامة 100 ليست باباً مفتوحاً.** كلمة «صورة» اسم، فالآلة راضية. أما الزبونة فما زالت لا تعرف ماذا تبيع.`,
        `ابدأ بالأداة: فهي تغنيك عن أخذ وقت شخص من أجل ما تجده الآلة.`,
      ] },
      { heading: 'ما هي WCAG 2.2، وما هو RGAA؟', body: [
        `قد تقرأ هذه الأحرف في عرض سعر. إليك معناها بكلمات بسيطة.`,
      ], list: [
        `**WCAG.** قواعد سهولة الوصول إلى محتوى الويب، ينشرها W3C. وكل قاعدة، وتسمى معياراً، يمكن التحقق منها.`,
        `**2.2.** رقم النسخة التي نُشرت في أكتوبر 2023 وحُدّثت في ديسمبر 2024 ([النص](${L.wcag})، بالإنجليزية). وتوجد ترجمة فرنسية منشورة على موقع W3C.`,
        `**A وAA وAAA.** ثلاثة مستويات. المستوى A يزيل أكبر الدرجات. والمستوى AA يشمل A ويضيف، مثلاً، تباين 4.5:1 والنص بحجم 200%. والمستوى AAA يذهب أبعد، ولا يناسب كل المحتويات.`,
        `**RGAA.** المرجع الفرنسي، تنشره الإدارة الفرنسية. وفي نسخته 4.1.2 عدد 106 معايير، مع طريقة لمراقبتها ([الموقع](${L.rgaa})، بالفرنسية).`,
      ], after: [
        `**RGAA مرجع كُتب في فرنسا.** يمكنك أن تستعمله قائمة مراجعة جيدة أينما كنت. أما ما يلزم مؤسستك، هنا أو في بلد تبيع فيه، فهذه الصفحة لا تقول عنه شيئاً: اسأل محامياً.`,
        `وانتبه أيضاً إلى كلمة «مطابق» حين تُكتب وحدها. اسأل: أي نسخة، وأي مستوى، وأي صفحات، وفي أي يوم، ومن الذي تحقق؟`,
      ] },
      { heading: 'الجدول مملوءاً: اثنا عشر سطراً من المتجر', body: [
        `هذا جدول متجر المثال. كل ما فيه مُختلَق. كل سطر يقول أين، وما العائق، ومن يتوقف، والإصلاح، وطريقة التحقق، وهل أُنجز.`,
      ], preOrdered: [
        `**الصفحة الأولى، العنوان.** رمادي باهت على أبيض. يوقف: عامل التوصيل تحت الشمس. الإصلاح: رمادي داكن. التحقق: نسبة لا تقل عن 4.5:1. أُنجز: نعم.`,
        `**الصفحة الأولى، الشريط.** العرض الخاص صورة. يوقف: من يستمع. الإصلاح: كتابة النص. التحقق: الصوت يقرأ العرض. أُنجز: نعم.`,
        `**كل الصفحات، القائمة.** لا تُفتح إلا بمرور الفأرة. يوقف: من يستعمل لوحة المفاتيح. الإصلاح: الفتح بمفتاح Enter. التحقق: Tab ثم Enter. أُنجز: نعم.`,
        `**كل الصفحات، العلامة.** حُذف الإطار حول العنصر النشط. يوقف: من يستعمل لوحة المفاتيح. الإصلاح: إطار سميك. التحقق: يُتابَع بالإصبع. أُنجز: نعم.`,
        `**القائمة، التوفّر.** دائرة خضراء أو حمراء. يوقف: من يخلط بينهما. الإصلاح: كتابة «متوفر» أو «نفد من المخزون». التحقق: طباعة بالرمادي. أُنجز: نعم.`,
        `**المنتج، الصورة.** اسمها «IMG_2041». يوقف: من يستمع. الإصلاح: اسم حقيقي. التحقق: يراجعه المتجر. أُنجز: العمل جارٍ، 40 صورة من 300.`,
        `**المنتج، ناقص وزائد.** زران بلا اسم. يوقف: من يستمع. الإصلاح: «إنقاص إبريق»، «إضافة إبريق». التحقق: بالصوت. أُنجز: نعم.`,
        `**السلة، علامة الإغلاق.** صغيرة جداً وملتصقة بالسعر. يوقف: من ترتجف يده. الإصلاح: مساحة 48 على 48. التحقق: بالإبهام أثناء المشي. أُنجز: نعم.`,
        `**الطلب، الزر.** يخرج من الشاشة مع النص الكبير. يوقف: الزبونة الوفية. الإصلاح: ارتفاع حر. التحقق: النص بحجم 200%. أُنجز: نعم.`,
        `**الطلب، الهاتف.** إطار أحمر بلا كلمة. يوقف: من يقرأ ببطء. الإصلاح: «ينقص رقم واحد». التحقق: زميلة تصحّح دون أن تسأل. أُنجز: نعم.`,
        `**الطلب، رمز SMS.** ست خانات، واللصق مرفوض. يوقف: من يستمع، ومن ترتجف يده. الإصلاح: خانة واحدة. التحقق: لصق الرمز. أُنجز: لا، مقرّر.`,
        `**المساعدة، الفيديو.** لا كلام مكتوباً. يوقف: شخصاً أصمّ، وزبوناً في الحافلة. الإصلاح: كلام مكتوب ومراجَع. التحقق: المشاهدة دون صوت. أُنجز: لا، مقرّر.`,
      ], after: [
        `**تسعة أسطر أُنجزت، وسطر جارٍ، وسطران مقرّران.** لا يقول الجدول «موقعنا سهل الوصول». بل يقول أين وصل العمل، سطراً سطراً، وهذا أنفع بكثير.`,
      ] },
      { heading: 'النموذج الفارغ، جاهز للنسخ', body: [
        `ألصق هذه العناوين التسعة في الصف الأول من جدول. سطر لكل عائق.`,
      ], preOrdered: [
        `**الرقم.**`,
        `**الصفحة أو الشاشة.**`,
        `**ما الذي نصادفه.** واقعة، لا رأي.`,
        `**من يتوقف.** الموقف، لا اسم شخص.`,
        `**الإصلاح.**`,
        `**هل هو مكوّن مشترك؟** نعم أو لا. إذا كان نعم، فالسطر صالح لكل الشاشات.`,
        `**كيف نتحقق.** فعل يستطيع أي شخص أن يعيده.`,
        `**المسؤول.**`,
        `**أُنجز، مع التاريخ.**`,
      ], after: [
        `**لا تكتب أبداً في هذا الجدول شيئاً عن صحة شخص.** عبارة «زبون عند الصندوق الثاني، ضعيف البصر» لا مكان لها فيه. ويكفي أن تكتب «النص بحجم 200%».`,
      ] },
      { heading: 'من أين تبدأ', body: [
        `لا تصلح صفحة بعد صفحة. اتبع شخصاً جاء ليشتري.`,
      ], preOrdered: [
        `**المسار المهم.** الإيجاد، والطلب، والدفع، والاتصال. للمدرسة: قراءة الإعلان، والتسجيل، والتواصل. وللعيادة: إيجاد الطبيب، وحجز موعد.`,
        `**في هذا المسار، ما يمنع التقدّم.** زر لا يمكن الوصول إليه يأتي قبل لون فاتح قليلاً.`,
        `**المكوّنات المشتركة.** الزر، والخانة، والقائمة، ورسالة الخطأ. إصلاح واحد لكل الشاشات.`,
        `**المحتويات الأكثر قراءة.** المنتجات العشرون الأكثر طلباً، قبل الأرشيف.`,
        `**والباقي شيئاً فشيئاً.** بضعة أسطر مع كل تحديث.`,
      ], after: [
        `**أفضل وقت هو وقت رسم الشاشات:** انظر [نموذج الشاشات](${L.maquette}). و[تجديد الموقع](${L.refonte}) فرصة جيدة أخرى. لكن الوقت لا يفوت أبداً للبدء بزر «تأكيد الطلب».`,
      ] },
      { heading: 'عشر جمل لدفتر الشروط', body: [
        `جملة مثل «سيكون الموقع سهل الوصول» لا يمكن التحقق منها. أما هذه فنعم. انسخ ما يخصّك منها.`,
      ], preOrdered: [
        `**يمكن إجراء طلب كامل بلوحة المفاتيح،** دون فأرة، مع علامة ظاهرة دائماً.`,
        `**يمكن إجراء طلب كامل بقارئ الشاشة TalkBack وبقارئ الشاشة VoiceOver،** بالفرنسية وبالعربية، والشاشة مغطاة.`,
        `**تباين النص العادي لا يقل عن 4.5:1،** وتباين النص الكبير لا يقل عن 3:1. وتُسلَّم قائمة أزواج الألوان.`,
        `**بحجم 200% لا تُقطع أي كلمة،** ولا يخرج أي زر من الشاشة.`,
        `**لكل زر ولكل أيقونة ولكل صورة مفيدة اسم،** مكتوب بالفرنسية وبالعربية.`,
        `**لا معلومة يعطيها اللون وحده.**`,
        `**كل خطأ في نموذج مكتوب** بجانب الخانة، وما كُتب يبقى محفوظاً.`,
        `**كل صفحة تصرّح بلغتها وباتجاه قراءتها.**`,
        `**في التطبيق، لا تقل مساحة الأهداف عن 48 على 48 dp،** وحجم النص في الهاتف محترم.`,
        `**تُعرض هذه النقاط التسع أثناء العروض التوضيحية،** لا في النهاية فقط.`,
      ], after: [
        `**لا جملة من هذه الجمل تعِد بنسبة مطابقة.** إنها تصف أفعالاً تستطيع أن تعيدها بنفسك.`,
        `الوثيقة الكاملة في [دفتر شروط التطبيق](${L.cahier})، وللموقع في [دفتر الشروط صفحة بصفحة](${L.cahiersite}).`,
      ] },
      { heading: '«ليس لدينا زبائن مكفوفون»', body: [
        `هذه جملة صادقة. وهي مبنية على ما يُرى من وراء المنضدة.`,
      ], after: [
        `**لا يمكنك أن تعرف.** من لم يستطع الدخول لم يترك رسالة. أغلق الصفحة، وأرقامك تُظهر زيارة إضافية بلا طلب.`,
        `وانظر إلى الشارع أيضاً بطريقة أخرى. المتجر الذي في أعلى ثلاث درجات سيقول هو أيضاً إنه لا يعرف زبائن على كرسي متحرك.`,
        `**وإذا لم يأتِ أي كفيف هذا العام، فلم يذهب عملك هباءً.** الإصلاحات نفسها تفيد عامل التوصيل تحت الشمس، والعين المتعبة في المساء، ومن له يد واحدة حرة، وتفيدك أنت بعد سنوات.`,
      ] },
      { heading: 'ماذا تجلب لك، دون أي وعد', body: [
        `هذا هو المؤكد فقط.`,
      ], list: [
        `**يستطيع عدد أكبر من الناس بلوغ النهاية.** هذا هو الهدف، ويمكن التحقق منه بطلب واحد.`,
        `**العناوين المرتّبة والنص الحقيقي تقرؤها الآلات أيضاً.** أما الملصق في صورة فلا. وهذا لا يضمن أي مرتبة في محرك بحث.`,
        `**الأخطاء المشروحة بالكلمات** تغني شخصاً عن الاتصال بك كي يفهم.`,
        `**الفريق الذي عنده قائمة** يناقش الأذواق أقل، والوقائع أكثر.`,
      ], after: [
        `**لا نعِد بمبيعات، ولا بتوفير، ولا بمرتبة في Google.** وإذا وعدك أحد بذلك، فاسأله كيف سيقيسه.`,
      ] },
      { heading: 'ستة أخطاء بنيّة حسنة', body: [
        `كلها تنطلق من نية طيبة. ومع ذلك تترك الدرجة في مكانها.`,
      ], preOrdered: [
        `**زر «التباين» في الصفحة الأولى.** يساعد في تلك الصفحة. أما صفحة الطلب فتحتفظ برماديها الباهت. يجب أن يكون التباين الجيد هو الأصل.`,
        `**وحدة تُضاف فوق الموقع.** قد توفّر إعدادات. لكنها لا تعوّض اسماً صحيحاً مكتوباً في شيفرة كل زر.`,
        `**حذف إطار العنصر النشط لأنه قبيح.** ارسم إطاراً جميلاً بألوانك. فبدونه يتقدّم مستعمل لوحة المفاتيح في الظلام.`,
        `**النص داخل الصورة، حفاظاً على الخط الجميل.** يمكن للصفحة أن تحمل الخط نفسه.`,
        `**وصف كل شيء، حتى الموجة الزخرفية.** يستمع الشخص إلى ثلاثين زخرفة قبل السعر. والصمت اختيار أيضاً.`,
        `**نسخة خاصة منفصلة.** يوم يتغيّر السعر تبقى على السعر السابق. متجر واحد، وباب واحد.`,
      ], after: [
        `إذا كان أحدها موجوداً عندك، فلا شيء يدعو إلى الندم. احتفظ بالنية، وأضف سطراً إلى الجدول.`,
      ] },
      { heading: 'كيف يبقى المنحدر في مكانه', body: [
        `قد يختفي إصلاح مع التحديث التالي. وتكفي بضع عادات.`,
      ], list: [
        `**سطر في الاختبار قبل القبول.** «الطلب دون فأرة، والنص بحجم 200%». والنموذج في [دفتر اختبار القبول](${L.recette}).`,
        `**تحقق مع كل تحديث.** المسار نفسه، بالصوت وبلوحة المفاتيح.`,
        `**قاعدة للمحتويات الجديدة.** لا صورة تُنشر بلا اسم، ولا ملصق بلا نص.`,
        `**شخص يجيب.** اسم شخص، لا صندوق بريد فارغ. يساعد أولاً من توقف كي يُتمّ طلبه، ثم يضيف سطراً إلى الجدول.`,
      ], after: [
        `**رسالة زبون عالق هدية.** أخذ من وقته ليُريك درجة. اشكره، وأصلحها، واكتب إليه حين يتم ذلك.`,
      ] },
      { heading: 'رسالة لصفحة الاتصال عندك، جاهزة للنسخ', body: [
        `غيّر الكلمات التي بين قوسين معقوفين. واجعلها قصيرة، بنص حقيقي، وسهلة الإيجاد.`,
      ], preOrdered: [
        `**العنوان.** «هل تجد صعوبة في استعمال هذا الموقع؟»`,
        `**الرسالة.** «نريد أن يستطيع كل شخص أن يطلب هنا دون مساعدة. إذا أوقفك شيء، فأخبرنا: الصفحة، وما كنت تريد فعله، والجهاز المستعمل إن كنت تعرفه».`,
        `**الاتصال.** «اكتب إلى [البريد]، أو اتصل بالرقم [الرقم]، أو أرسل رسالة صوتية. يجيبك [الاسم]، ويمكنه أن يسجّل طلبك في الحال».`,
        `**الصدق.** «نعلم أن [الفيديوهات] ليس فيها كلام مكتوب بعد. ونحن نعمل على ذلك».`,
      ], after: [
        `النسخة الفرنسية من الرسالة نفسها في النسخة الفرنسية من هذه الصفحة. **لا تكتب «موقع مطابق» إذا لم يراقبه أحد.** قول ما ينقص يبعث على ثقة أكبر.`,
      ] },
      { heading: 'اثنتا عشرة كلمة للشخص التقني', body: [
        `جملة لكل كلمة، كي تتابع الاجتماع.`,
      ], list: [
        `**قارئ الشاشة، screen reader.** برنامج ينطق بما في الشاشة، أو يعطيه بطريقة برايل.`,
        `**الاسم الذي يصل إلى القارئ، accessible name.** اسم الزر أو الصورة كما يتلقاه قارئ الشاشة.`,
        `**النص البديل، alt.** النص الذي يُعطى للصورة في الشيفرة. ويُترك فارغاً للزخرفة.`,
        `**اسم الخانة، label.** اسم خانة في نموذج، مربوط بها في الشيفرة.`,
        `**HTML الدلالي.** استعمال زر حقيقي للزر، وعنوان حقيقي للعنوان. فيعرف قارئ الشاشة دور كل منهما.`,
        `**ARIA.** إشارات تُضاف إلى الشيفرة حين لا يكفي العنصر العادي. وتُستعمل باعتدال.`,
        `**التركيز، focus.** العنصر النشط، أي الذي سيتلقى مفتاح Enter.`,
        `**المعلم، landmark.** منطقة لها اسم في الصفحة: القائمة، والمحتوى، وأسفل الصفحة. ويمكن القفز بينها.`,
        `**مستوى العنوان، heading level.** رتبة العنوان، من الأول إلى السادس، كما في فهرس.`,
        `**المنطقة الحية، live region.** مكان تُعلَن تغيّراته، مثل «أُضيفت السلعة».`,
        `**نسبة التباين، contrast ratio.** المقارنة بين سطوع النص وسطوع الخلفية.`,
        `**إعادة الترتيب، reflow.** ينتظم المحتوى في عمود واحد عند التكبير، دون تمرير جانبي.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء موقع أو تطبيق في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. قوائمنا تنقل ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **ولم تتحقق هذه القوائم من سهولة الوصول.** إليك أين تنظر، ثم ماذا تسأل.`,
      ], list: [
        `**موقع:** [وكالات إنشاء المواقع](${L.agences})، و[وكالات الويب](${L.web}).`,
        `**تطبيق على كل المنصات:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**تطبيق للهاتف:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**برنامج تسيير على مقاسك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**نظرة أوسع:** [شركات الإعلام الآلي](${L.infos}).`,
      ], after: [
        `ثم ستة أسئلة للجميع، ونحن منهم. **وانتبه خصوصاً هل يُرونك شيئاً.**`,
      ], ordered: [
        `**«أرونا طلباً أُجري دون فأرة».**`,
        `**«ماذا يحدث حين يُضبط نص الهاتف على أكبر حجم؟»**`,
        `**«من يكتب أسماء الصور والأزرار، بالفرنسية وبالعربية؟»**`,
        `**«أي أزواج ألوان تقترحون، وما نسبة كل زوج؟»**`,
        `**«أي اختبارات تجرونها باليد، إضافة إلى الأداة؟»**`,
        `**«هل يمكن أن نكتب هذه النقاط في نطاق العمل؟»**`,
      ] },
      { heading: 'Symloop وجُملك العشر', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون أو في أوروبا.`,
        `**هل تحضّر موقعاً أو تطبيقاً؟ أحضر الجمل العشر إلى أول لقاء.** هذه الصفحة دليل، لا شهادة، لصفحاتنا كما لصفحاتك. وإليك أربع نقاط.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البداية.** يمكن أن تدخل فيه جُملك العشر، مع طريقة التحقق منها.`,
        `**عرض توضيحي كل أسبوعين.** وقت مناسب لضبط الهاتف على نص كبير، أو لتشغيل قارئ الشاشة.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `إذا كانت نقطة تهمّك، فاطلب كتابتها قبل البداية. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن سهولة الوصول', faq: [
        { q: 'ما هي سهولة الوصول إلى المواقع والتطبيقات؟', a: `هي ما يسمح لمن يرى بصعوبة، أو لا يرى، أو يسمع بصعوبة، أو لا يستطيع إمساك الفأرة، أن يفعل ما يفعله الجميع دون مساعدة. وهي تقوم على نص مقروء، وأزرار لها أسماء، ونماذج واضحة، واختبارات بسيطة.` },
        { q: 'هل يوجد تطبيق للمكفوفين أو لضعاف البصر؟', a: `ابدأ بما هو موجود في الهاتف: [TalkBack](${L.talkon}) على أندرويد، و[VoiceOver](${L.voiceover}) على آيفون. كلاهما يقرأ الشاشة بصوت مسموع. ولمن لا يزال يرى قليلاً، جرّب أيضاً النص الكبير والتكبير في إعدادات إمكانية الوصول.` },
        { q: 'ما هو قارئ الشاشة؟', a: `برنامج ينطق بما في الشاشة عنصراً بعد عنصر: عنوان، ثم سعر، ثم زر. ويكون التنقل بالحركات أو بلوحة المفاتيح. ولا يستطيع أن يقول إلا ما كُتب في الموقع أو التطبيق.` },
        { q: 'كيف أختبر سهولة الوصول إلى موقع دون شراء أي شيء؟', a: `أعد طلبك خمس مرات: دون فأرة، ثم بنص حجمه 200%، ثم بقارئ الشاشة والشاشة مغطاة، ثم تحت الشمس بيد واحدة، ثم بدرجات الرمادي. دوّن كل توقف. وبعدها اطلب من شخص معنيّ أن يجرّب، وادفع له أجراً.` },
        { q: 'ما التباين المطلوب؟', a: `تطلب WCAG ما لا يقل عن 4.5:1 للنص العادي و3:1 للنص الكبير، في المستوى AA. ولا يجوز التقريب. وفي الشكل الذي رسمناه يعطي الرمادي المتوسط 4.4:1 ولا يبلغ الحد، مع أن العين المرتاحة تقرؤه بلا جهد.` },
        { q: 'ما هي WCAG؟', a: `قواعد ينشرها W3C لجعل محتوى الويب سهل الوصول. تعود النسخة 2.2 إلى أكتوبر 2023. وفيها معايير يمكن التحقق منها، مرتّبة في ثلاثة مستويات: A وAA وAAA. وأفكارها تفيد أيضاً في تطبيق للهاتف.` },
        { q: 'ما هو RGAA، وهل ينطبق هنا؟', a: `مرجع كُتب في فرنسا، وفي نسخته 4.1.2 عدد 106 معايير. يمكنك استعماله قائمة مراجعة. ولمعرفة هل تنطبق قاعدة، من هنا أو من غيره، على مؤسستك، اسأل محامياً: فهذه الصفحة لا تجيب عن ذلك.` },
        { q: 'هل يكون الموقع سهل الوصول قبيحاً بالضرورة؟', a: `لا. تحتفظ العلامة بألوانها الزاهية للأشكال الكبيرة، وتحمل درجة لون أغمق الكلمات. ويمكن أن يكون إطار العنصر النشط جميلاً. ولا يلاحظ الزائر المستعجل إلا أن الصفحة واضحة.` },
        { q: 'هل يجب إعادة كل شيء؟', a: `ليس في البداية. خذ مسار الطلب، ثم المكوّنات المشتركة: الزر، والخانة، والقائمة، ورسالة الخطأ. الإصلاح في مكوّن مشترك صالح لكل الشاشات التي تستعمله. وانظر بعد ذلك إلى ما بقي.` },
        { q: 'كم يستغرق ذلك من الوقت؟', a: `يتوقف ذلك على ما سيُكتشف، فلا مدة جدية قبل النظر. املأ الجدول، ورتّب الأسطر بحسب أهميتها، ثم اطلب تقديراً سطراً سطراً من الفريق الذي يعرف شيفرتك.` },
        { q: 'هل تساعد سهولة الوصول في Google؟', a: `العناوين المرتّبة والنص الحقيقي والصور الموصوفة تستطيع الآلة قراءتها. هذا كل ما نؤكده. لا نعلن أي مرتبة، وليس هذا سبب العمل: السبب هو الشخص الذي يريد أن يطلب.` },
        { q: 'كيف أجعل تطبيق هاتف موجوداً من قبل سهل الوصول؟', a: `شغّل TalkBack أو VoiceOver، وأجرِ طلباً. دوّن الأزرار التي بلا اسم، ثم ارفع حجم النص. أصلح المكوّنات المشتركة أولاً. وتوفّر Google أيضاً [Accessibility Scanner](${L.scanner}) لجرد أول على أندرويد. وأعد الطلب مع كل نسخة.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'من يصعد بسهولة لا يرى الدرجات.' },
      { after: 9, text: 'الزر بلا اسم باب بلا لافتة.' },
      { after: 25, text: 'من لم يستطع الدخول لم يترك رسالة.' },
    ],
    cta: { eyebrow: 'طلب واحد، دون فأرة', title: 'أي درجة وجدتَ أمام بابك؟', body: 'حدّثنا عن الشاشة، وعمّا كان الشخص يريد فعله، وما الذي أوقفه، دون أي معلومة صحية. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البداية، وعرض توضيحي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.maquette, kind: 'قبل البناء', name: 'نموذج شاشات التطبيق قبل البرمجة' },
      { href: L.arabe, kind: 'اللغات', name: 'تطبيق واحد بالعربية والفرنسية' },
      { href: L.recette, kind: 'التحقق', name: 'اختبار قبول البرمجيات: دفتر مملوء' },
      { href: L.formulaire, kind: 'النماذج', name: 'إنشاء نموذج على الإنترنت' },
      { href: L.lente, kind: 'السرعة', name: 'تطبيق سريع مع شبكة ضعيفة' },
      { href: L.refonte, kind: 'الموقع', name: 'تجديد الموقع دون خسارة Google' },
    ] },
  },
};

const KEYWORDS = "accessibilité site web, accessibilité web, accessibilité numérique, application pour malvoyant, application pour non voyant, lecteur d'écran, TalkBack, VoiceOver, test accessibilité site web, site web accessible exemple, WCAG, RGAA, contraste, web accessibility, app for blind people, web accessibility evaluation tool, WCAG 2.2, سهولة الوصول إلى المواقع والتطبيقات, تطبيق للمكفوفين, برنامج للمكفوفين, قارئ الشاشة, التباين";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
