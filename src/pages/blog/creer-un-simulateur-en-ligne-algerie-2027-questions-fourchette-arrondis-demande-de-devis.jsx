import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-simulateur-en-ligne-algerie-2027-questions-fourchette-arrondis-demande-de-devis.mjs';

const SLUG = 'creer-un-simulateur-en-ligne-algerie-2027-questions-fourchette-arrondis-demande-de-devis';
const FIGURES = ['questions', 'arrondi', 'largeur', 'telephone', 'garder'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  web: '/agences-web-algerie/',
  sites: '/top-agences-creation-site-web-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  saas: '/developpement-saas-algerie/',
  banques: '/liste-banques-algerie-code-banque-rib-excel-json/',
  feries: '/jours-feries-algerie-2027-calendrier-excel-ics-json/',
  config: '/blog/chaque-devis-prend-deux-heures-configurateur-produit-sur-mesure-application-algerie-2027-options-contraintes-regles-de-prix-nomenclature/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  landing: '/blog/landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande/',
  devis: '/blog/du-devis-a-la-facture-sans-ressaisie-application-algerie-2027-moteur-de-prix-remises-approbation-versions-acceptation-ce-qu-on-construit/',
  excel: '/blog/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android/',
  whatsapp: '/blog/agent-ia-whatsapp-entreprise-algerie-2027-architecture-fenetre-24-heures-templates-passage-humain-cout-message/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  acces: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/',
  arfr: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  lent: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  solaire: '/blog/installateur-solaire-algerie-2027-devis-chantier-monitoring-installations-maintenance/',
  courtier: '/blog/logiciel-courtier-assurance-algerie-2027-portefeuille-contrats-echeances-quittances-sinistres/',
  cahier: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  govq: 'https://design-system.service.gov.uk/patterns/question-pages/',
  clavier: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode',
  epsilon: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON',
  message: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage',
  google: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
  adresse: 'https://support.google.com/analytics/answer/6366371?hl=en',
  inp: 'https://web.dev/articles/inp',
  statut: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html',
  outils: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview',
};

const CONTENT = {
  fr: {
    kind: 'Magasins, installateurs, assurance, crédit, formation, startups · Le simulateur sur votre site · Algérie · 2027',
    title: 'Créer un simulateur en ligne en Algérie (2027) : peu de questions, une fourchette qui tient, une demande complète',
    dek: 'Votre site annonce 37 cartons, votre comptoir en compte 40. Personne ne s’est trompé dans le calcul. Voici comment écrire un simulateur dont le résultat tient encore le jour du vrai devis.',
    publishedAt: 'Décembre 2026', readTime: '38 min de lecture', author: 'Symloop', about: ['Créer un simulateur en ligne', 'Simulateur de devis', 'Simulateur de prix', 'Calculateur en ligne', 'Simulateur sur Excel', 'Simulateur de crédit', 'Simulateur panneau solaire', 'Demande de devis'],
    intro: [
      `**Créer un simulateur en ligne utile, c’est poser peu de questions, donner une fourchette que l’on peut tenir et dire ce que l’on a supposé, puis envoyer à l’équipe de vente une demande complète au lieu d’un simple numéro de téléphone.** Le calcul est la petite partie du travail : les questions, l’arrondi, la phrase du résultat et ce que l’on garde décident si le nombre tient encore le jour du vrai devis.`,
      `Cette page s’adresse à une entreprise dont le site reçoit des messages « c’est combien ? » : carrelage, peinture, panneaux solaires, fenêtres, assurance, crédit, formation, transport, événements. Elle sert aussi à une startup dont le simulateur est le produit. Vous n’avez pas besoin de savoir coder. Il suffit de connaître votre calcul, même s’il vit aujourd’hui dans un tableau Excel qu’une seule personne maîtrise.`,
      `**Tous les exemples comptent des cartons de carrelage et des mètres carrés, jamais de l’argent.** La méthode est la même pour un devis.`,
      `**Une précision, valable pour toute la page.** Le magasin, les quatre pièces, les 10 % ajoutés pour les coupes, les vingt chantiers, les neuf informations, les huit questions du comptoir et tous leurs nombres sont des exemples construits, ni des mesures, ni des conseils de pose. Les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: '37 cartons à l’écran, 40 au comptoir', body: [
        `La scène est construite pour l’exemple. Un magasin de carrelage met un simulateur sur son site. Une personne qui refait quatre pièces tape « 49 m² » et lit : « 37 cartons ». Elle emprunte une camionnette et se présente au magasin.`,
        `Au comptoir, on lui demande la taille de chaque pièce, on calcule, et on lui dit : « 40 cartons. »`,
        `Elle montre son téléphone. Le vendeur montre sa feuille. Les deux calculs sont justes.`,
      ], after: [
        `Le site avait arrondi le total au nombre le plus proche. Le magasin arrondit au-dessus, pièce par pièce, parce que dans sa règle une coupe d’une pièce ne sert pas dans une autre. **Ce sont deux règles, pas une erreur.**`,
        `La personne ne retient pas cela. Elle retient que l’entreprise n’est pas d’accord avec son propre site. **Un simulateur est une promesse faite quand personne de chez vous n’est là pour l’expliquer.** Toute la page part de cette phrase.`,
      ] },
      { heading: 'La réponse courte, en huit idées', body: [
        `Gardez ces huit phrases à côté de vous. Chacune a sa partie dans la page.`,
      ], list: [
        `**Une question ne se pose que si elle resserre la réponse.** Les autres viennent après, ou jamais.`,
        `**« Je ne sais pas » est une réponse.** Elle déclenche une hypothèse, et l’hypothèse se lit à l’écran.`,
        `**Une fourchette qui tient vaut mieux qu’un nombre précis qui ne tient pas.**`,
        `**L’arrondi est une décision du métier,** pas un détail du développeur.`,
        `**Une seule règle, écrite une fois,** utilisée par le site, le comptoir et l’équipe de vente.`,
        `**Le résultat s’affiche avant de demander un numéro.** La personne décide ensuite.`,
        `**Un résultat gardé dit avec quelle règle il a été calculé,** et quel jour.`,
        `**Une IA peut recueillir les réponses en langage courant.** Une règle écrite fait le calcul.`,
      ], after: [
        `Des sujets voisins ont déjà leur page, et nous ne les répétons pas ici. Recevoir des demandes sans doublons ni messages indésirables : [faire un formulaire en ligne](${L.formulaire}). Construire la page qui accueille un clic : [la landing page](${L.landing}). Passer du devis accepté à la facture : [du devis à la facture](${L.devis}).`,
      ] },
      { heading: 'Tableau, simulateur ou visite : quel outil faut-il ?', body: [
        `Un simulateur n’est pas toujours la bonne réponse. Trois cas, honnêtement.`,
      ], preOrdered: [
        `**Un tableau dans la page suffit.** Une seule question change le résultat, et il y a moins de dix lignes. « Pour une pièce de 12 m² : 10 cartons » se lit sans rien taper, s’imprime et se trouve dans Google.`,
        `**Un simulateur se justifie.** Deux à cinq réponses se combinent, chacune connue de la personne chez elle, et le calcul suit une règle que vous pouvez écrire.`,
        `**Une visite ou un appel est nécessaire.** Le résultat dépend de ce qu’il faut voir : un mur humide, une toiture, un accès, un état de santé, un dossier. Dites-le, et proposez un rendez-vous. Un simulateur qui l’ignore produit un nombre que quelqu’un devra démentir.`,
      ], after: [
        `**Simulateur ou configurateur ?** Dans [un configurateur](${L.config}), une personne de l’entreprise définit un produit exact, avec ses options. Ici, une personne inconnue estime seule, en sachant peu de choses.`,
        `Les trois cas peuvent vivre sur la même page : le tableau en haut, le simulateur dessous, et le rendez-vous quand le résultat sort de ce que l’on peut estimer à distance.`,
      ] },
      { heading: 'Quelles questions poser ? Celles qui resserrent la réponse', body: [
        `La personne a tapé « 49 m² », de mémoire. Voici sept questions que le magasin pourrait ajouter. Tant qu’une question n’est pas posée, le simulateur doit supposer quelque chose. Voici ce qu’il suppose dans notre exemple construit :`,
      ], list: [
        `**La surface exacte :** entre 44 et 54 m², puisque 49 est une estimation.`,
        `**Le nombre de pièces :** entre 3 et 5. Chaque pièce arrondie peut ajouter un carton.`,
        `**La taille du carreau :** un carton couvre 1,28 ou 1,44 m² selon le modèle.`,
        `**La pose :** 10 % de plus pour une pose droite, 15 % pour une pose en biais. C’est la règle inventée pour ce magasin.`,
        `**La plinthe taillée dans le même carreau :** aucun ajout, ou 9 % de plus.`,
        `**La reprise des cartons non ouverts et la couleur :** aucun effet sur le nombre.`,
        `**Posez une question, puis une autre,** et regardez les deux pinces de laiton se rapprocher.`,
      ], visual: 'questions', after: [
        `Sans aucune question, le résultat va de 34 à 57 cartons : 23 d’écart. Les mesures des pièces seules le ramènent de 40 à 49. Ajoutez la taille du carreau : de 40 à 44. La plinthe : de 40 à 41. La pose : 40.`,
        `**Deux questions sur sept font presque tout le travail :** l’écart passe de 23 à 4 cartons. À l’inverse, si l’on pose toutes les questions sauf les mesures, il reste 11 cartons d’écart.`,
        `**La couleur ne change rien au nombre.** Elle appartient à la commande. La reprise des cartons ne change pas le calcul non plus, seulement une phrase, qui peut décider quelqu’un à prendre un carton de plus. Et le nombre de pièces devient inutile dès que l’on a leurs mesures.`,
        `Faites cet exercice avec vos propres questions, sur une feuille. Pour chacune : que suppose-t-on si personne ne répond, et de combien le résultat bouge-t-il ? Une question qui ne bouge rien sort du simulateur.`,
      ] },
      { heading: 'Une question à la fois, ou toutes sur une page ?', body: [
        `Les deux se défendent. Le choix dépend de la longueur et de la façon dont on répond.`,
      ], preOrdered: [
        `**Une question par écran.** Elle laisse de la place pour une image et une explication. Elle convient au téléphone et à des questions que l’on découvre. Elle demande plus d’appuis, et rend la comparaison plus lente.`,
        `**Tout sur une page.** On voit ce qui sera demandé, et le résultat bouge sous les yeux quand on change une réponse. C’est le bon choix pour deux à quatre questions courtes, et pour qui veut essayer plusieurs cas.`,
        `**Un mélange.** Les deux questions qui comptent, le résultat, puis « préciser » pour les autres. La fourchette se resserre à chaque précision.`,
      ], after: [
        `Le système de design du gouvernement britannique conseille de commencer par une question par page. Il demande aussi un lien de retour, et de laisser répondre « je ne sais pas » quand c’est une réponse valable ([la page](${L.govq})). Ses pages servent des démarches publiques : prenez le raisonnement, pas la mise en page.`,
        `**Pour notre magasin, le mélange gagne :** mesures et carreau d’abord, puis un résultat, puis la pose et la plinthe.`,
      ] },
      { heading: 'Écrire une question que l’on comprend sans vendeur', body: [
        `Au comptoir, quelqu’un reformule. Sur le site, la question est seule. Neuf points à vérifier.`,
      ], preOrdered: [
        `**Les mots de la personne.** « Vous posez droit ou en biais ? », avec deux petits dessins, et non « type de calepinage ».`,
        `**L’unité est écrite à côté du champ.** « Longueur, en mètres ». Quelqu’un tapera 410 en pensant à des centimètres.`,
        `**« Je ne sais pas » existe toujours,** et dit ce qu’il entraîne : « nous comptons une pose droite ; en biais, il en faut un peu plus ».`,
        `**La virgule et le point sont acceptés.** 4,1 et 4.1 donnent la même pièce. Les chiffres ٤٫١ aussi.`,
        `**Le bon clavier s’ouvre sur le téléphone.** L’attribut inputmode avec la valeur « decimal » affiche les chiffres et le séparateur de la langue de la personne ([la page](${L.clavier})). La même page précise qu’il ne vérifie rien : la vérification reste à écrire.`,
        `**Les limites expliquent.** « 300 m² pour une chambre ? Vérifiez l’unité », et non « valeur incorrecte ».`,
        `**Zéro et vide ne sont pas pareils.** Un champ vide veut dire « pas encore répondu ».`,
        `**Revenir en arrière garde tout.** Avec le bouton de la page comme avec celui du navigateur.`,
        `**Pourquoi on demande,** en une phrase courte, quand la question surprend.`,
      ], after: [
        `**Faites lire vos questions à haute voix par une personne extérieure à l’entreprise.** Là où elle demande « c’est-à-dire ? », la phrase est à réécrire.`,
      ] },
      { heading: 'Où arrondir ? La scène du début, expliquée', body: [
        `Revenons aux quatre pièces. Elles mesurent 4,1 × 3,2, puis 3,6 × 3,1, puis 5,2 × 3,9, puis 2,4 × 1,8 m. Cela fait 13,12 + 11,16 + 20,28 + 4,32 = 48,88 m². Un carton couvre 1,44 m², et la règle du magasin ajoute 10 % pour les coupes : il faut 53,77 m².`,
        `**Choisissez l’endroit où l’on arrondit.** Les cartons sont remis à la première pièce, puis à la deuxième, jusqu’au dernier.`,
      ], visual: 'arrondi', after: [
        `**Au plus proche, sur le total :** 37 cartons. Ils couvrent 53,28 m², il en manque 0,49. **Au-dessus, sur le total :** 38 cartons, assez sur le papier. **Au-dessus, pièce par pièce :** 11 + 9 + 16 + 4 = 40 cartons.`,
        `Avec 38, la surface totale est couverte, mais la quatrième pièce attend encore 2 cartons, si l’on refuse d’y poser les coupes des trois autres. **Qui a raison ? Celui qui pose le carrelage.** La question n’est pas une question d’informatique.`,
        `Regardez aussi la première pièce : elle demande 10,02 cartons, et la règle en donne 11. Au comptoir, une personne peut décider que 10 suffisent. Le simulateur, lui, applique la règle. S’il peut le dire, « cette pièce est tout juste au-dessus de 10 cartons », il rend un vrai service.`,
        `**Écrivez donc la règle d’arrondi en toutes lettres,** avec son endroit : par pièce, par étage, par commande. C’est la ligne la plus courte de votre règle, et celle qui a envoyé la camionnette pour rien.`,
      ] },
      { heading: 'Le carton de trop qui vient de l’ordinateur', body: [
        `Un piège discret, à transmettre à la personne qui développe. Un ordinateur garde les nombres à virgule avec une minuscule approximation. La documentation de Mozilla le montre : 0,1 + 0,2 n’est pas exactement égal à 0,3 ([la page](${L.epsilon})).`,
        `Prenez une pièce de 4 × 3,6 m avec notre règle. Sur le papier : 14,4 m², puis 15,84 m² avec les 10 %, soit 11 cartons tout juste. En JavaScript, le même calcul écrit avec des virgules donne 11,000000000000002. On arrondit au-dessus, et le site annonce 12 cartons.`,
      ], after: [
        `**Le remède : calculer en nombres entiers.** 400 × 360 = 144000 centimètres carrés, plus 10 %, divisés par 14400 : 11 cartons. Nous avons vérifié les deux calculs.`,
        `Gardez cette pièce dans vos cas d’essai. Elle ne coûte rien, et elle attrape une erreur que l’œil ne voit pas.`,
      ] },
      { heading: 'Une fourchette qui tient, mesurée sur vos anciens chantiers', body: [
        `Même avec toutes les réponses, le vrai chantier réserve des surprises. Quelle largeur donner à la fourchette ? Elle ne se choisit pas au goût. **Reprenez vos vingt derniers chantiers et rejouez-les.**`,
        `Voici ceux du magasin, construits pour l’exemple. Le premier nombre est calculé, le second est réellement utilisé :`,
      ], list: [
        `**Chantiers 1 à 10 :** 40 et 40 ; 25 et 25 ; 32 et 32 ; 18 et 18 ; 44 et 42 ; 50 et 52 ; 40 et 42 ; 20 et 21 ; 60 et 63 ; 33 et 36.`,
        `**Chantiers 11 à 20 :** 44 et 40 ; 52 et 57 ; 30 et 33 ; 28 et 32 ; 35 et 40 ; 45 et 54 ; 21 et 26 ; 26 et 34 ; 48 et 63 ; 36 et 48.`,
        `**Faites glisser l’écart accepté de chaque côté,** et comptez les perles qui restent entre les pinces.`,
      ], visual: 'largeur', after: [
        `Sans fourchette, 4 chantiers sur 20 tombent juste. À 5 %, 9. À 10 %, 13. À 15 %, 15. À 20 %, 16. À 25 %, 17.`,
        `**Trois chantiers restent dehors, même à 25 %, et chacun a une cause :** une pièce avec beaucoup d’angles, une pièce ajoutée pendant les travaux, un mur mal mesuré. Aucune fourchette ne les rattrape. Une phrase, oui : « ajoutez un carton par pièce qui a plus de six angles », ou « mesurez deux fois le mur le plus long ».`,
        `**Une fourchette trop large ne dit plus rien.** « De 30 à 50 cartons » n’aide personne à choisir une camionnette. Choisissez la largeur avec l’équipe de vente, nombres en main, et écrivez à côté ce qui reste dehors.`,
        `Ce rejeu décrit vos chantiers passés. Il ne garantit rien pour le suivant. Refaites-le quand le produit ou la façon de poser change.`,
      ] },
      { heading: 'Écrire le résultat : six éléments sur un seul écran', body: [
        `Un nombre seul se fait mal comprendre. Voici ce qu’un bon écran de résultat contient, dans cet ordre.`,
      ], preOrdered: [
        `**La phrase.** « Comptez 40 cartons », avec un verbe et une unité.`,
        `**La fourchette.** « Entre 36 et 44, selon les coupes sur place. »`,
        `**Ce qui a été supposé.** Une ligne par réponse, celles données et celles devinées, sans mélanger les deux.`,
        `**Ce qui n’est pas compté.** La colle, les joints, la livraison, la pose.`,
        `**Ce que ce résultat n’est pas.** « Ce résultat est une estimation. Ce n’est pas un devis. » La portée exacte de cette phrase se vérifie avec un juriste.`,
        `**La date et la règle.** « Calculé le 2 décembre 2026, règle n° 3. »`,
      ], after: [
        `**Chaque réponse se corrige depuis cet écran.** On touche « pose droite », on choisit « en biais », et le nombre change sans tout recommencer.`,
        `Évitez la fausse précision. « 37,34 cartons » donne l’impression d’un calcul sérieux et ne correspond à rien que l’on puisse acheter.`,
      ] },
      { heading: 'Un écran de résultat, rempli', body: [
        `Voici l’écran de notre magasin, avec les quatre pièces de l’exemple.`,
      ], list: [
        `**Votre estimation :** comptez 40 cartons, entre 36 et 44 selon les coupes sur place.`,
        `**Vos réponses :** quatre pièces, 48,88 m² au total ; carreau de 30 × 60 cm, 1,44 m² par carton ; pas de plinthe.`,
        `**Nous avons supposé :** une pose droite, avec 10 % pour les coupes. Vous aviez répondu « je ne sais pas ». En biais : 41 cartons.`,
        `**Pièce par pièce :** 11, 9, 16 et 4 cartons.`,
        `**Non compté :** la colle, les joints, la livraison et la pose.`,
        `**Avant d’acheter :** mesurez deux fois le mur le plus long. Une pièce avec beaucoup d’angles demande plus de carreaux.`,
        `**Ce résultat est une estimation, pas un devis.** Calculé le 2 décembre 2026, règle n° 3.`,
        `**Vous pouvez :** modifier une réponse, copier le lien, imprimer, ou envoyer cette estimation au magasin avec une question.`,
      ], after: [
        `Tout tient sur deux écrans de téléphone. Au comptoir, la personne montre cette page, et tout est écrit.`,
      ] },
      { heading: 'Le modèle vide, prêt à copier', body: [
        `Copiez ces dix lignes et remplissez-les avec un cas réel de votre métier, avant tout développement.`,
      ], preOrdered: [
        `**La phrase du résultat.** Verbe, nombre, unité.`,
        `**La fourchette.** Du nombre bas au nombre haut, et la raison de l’écart.`,
        `**Les réponses données.** Une ligne chacune, modifiable.`,
        `**Les réponses supposées.** Ce que l’on a choisi, et l’effet de l’autre choix.`,
        `**Le détail.** Les lignes qui font le total.`,
        `**Non compté.** Trois à cinq éléments.`,
        `**Un conseil avant de décider.** Celui que l’on donne au comptoir.`,
        `**La phrase « estimation, pas un devis ».** Relue par un juriste.`,
        `**La date et le numéro de la règle.**`,
        `**La suite possible.** Modifier, garder, envoyer, prendre rendez-vous.`,
      ], after: [
        `Si vous ne savez pas remplir la ligne 4, votre simulateur devine sans le dire. C’est la première chose à corriger.`,
      ] },
      { heading: 'Quand demander le numéro de téléphone ?', body: [
        `La tentation est de le demander d’abord : « laissez votre numéro pour voir le résultat ». Comparons trois moments, par ce que chaque côté sait. Les neuf informations utiles au premier appel et les cinq éléments vus par la personne sont construits pour l’exemple.`,
      ], list: [
        `**Avant le résultat :** le premier écran demande un prénom et un numéro, et rien d’autre n’est encore connu.`,
        `**Après, si la personne le veut :** elle lit le résultat, puis choisit de l’envoyer avec sa question.`,
        `**Jamais :** un bouton « envoyer » prépare un message avec les réponses, et la personne l’envoie depuis sa propre messagerie.`,
        `**Choisissez un moment,** et regardez les deux bouliers.`,
      ], visual: 'telephone', after: [
        `**Avant :** la personne a vu 0 élément sur 5, et l’équipe de vente reçoit 2 informations sur 9. **Après :** 5 sur 5, et 9 sur 9 si la demande est envoyée. **Jamais demandé :** 4 sur 5, et 7 sur 9 ; il manque le prénom et ce que la personne demande.`,
        `Ce tableau ne dit pas combien de personnes enverront leur numéro : seul votre site peut le mesurer. Il dit ce que vaut chaque demande reçue. **Un numéro seul oblige à rappeler pour tout redemander. Une demande remplie commence à la bonne question.**`,
        `Si le numéro est demandé après les questions mais avant le résultat, l’équipe de vente reçoit plus, mais la personne n’a toujours rien vu. Notre conseil : montrez le résultat, puis dites ce qui se passe si l’on envoie la demande, et laissez le choix entre un appel et un message écrit.`,
        `Les données que vous gardez, leur durée et les mentions à afficher se décident avec un juriste.`,
      ] },
      { heading: 'La demande qui arrive dans l’entreprise, remplie', body: [
        `Un simulateur de devis se juge au message qu’il produit. Voici celui de notre exemple, tel que l’équipe de vente le lit.`,
      ], list: [
        `**Objet :** estimation carrelage, 40 cartons, quatre pièces.`,
        `**Répondre à :** Nadia (prénom inventé), par message écrit, plutôt le soir.`,
        `**Sa question :** « Est-ce que vous livrez au deuxième étage, et avez-vous ce carreau en gris ? »`,
        `**Ses réponses :** 4,1 × 3,2 ; 3,6 × 3,1 ; 5,2 × 3,9 ; 2,4 × 1,8 m. Carreau 30 × 60 cm. Sans plinthe.`,
        `**Ce qu’elle ne savait pas :** la pose, droite ou en biais. Le simulateur a compté droite.`,
        `**Ce qu’elle a lu :** 40 cartons, entre 36 et 44.`,
        `**Règle n° 3, le 2 décembre 2026 à 21 h 14.** Un lien rouvre exactement le même écran.`,
        `**À vérifier avant de répondre :** la pose, puis l’étage.`,
      ], after: [
        `**Comparez avec « 0X XX XX XX XX, rappeler ».** La première phrase de la réponse est déjà écrite : « Bonjour Nadia, pour vos 40 cartons, posez-vous droit ou en biais ? »`,
        `La couleur apparaît ici, et seulement ici. Elle ne servait à rien dans le calcul. Elle est au centre de la demande.`,
      ] },
      { heading: 'Qui répond, et avec quelle feuille ?', body: [
        `Une demande complète qui attend n’aide personne. Quatre décisions à prendre avant la mise en ligne.`,
      ], preOrdered: [
        `**Un nom, pas une boîte commune.** Qui lit les demandes le matin, et qui le remplace.`,
        `**Une seule place pour les demandes.** Un tableau partagé suffit au départ, avec trois états : reçue, répondue, devis fait.`,
        `**Le même calcul au comptoir.** L’équipe de vente ouvre le lien et voit l’écran de la personne. Elle ne refait pas le compte sur une autre feuille.`,
        `**L’écart se note.** Quand le devis diffère de l’estimation, on écrit la raison en trois mots. Ces raisons feront la prochaine version de la règle.`,
      ], after: [
        `Dites à la personne ce qui va se passer, avec des mots que vous tiendrez : par quel moyen, et par qui. N’affichez un délai que si vous l’avez observé chez vous.`,
        `**Une même demande ne doit pas arriver deux fois** parce que quelqu’un a touché le bouton deux fois. Le mécanisme est dans [la page sur les formulaires](${L.formulaire}).`,
      ] },
      { heading: 'Trois semaines plus tard, le lien est rouvert', body: [
        `Le 2 décembre, la personne a lu 40 cartons. Le 14 décembre, le fournisseur du magasin change l’emballage : 7 carreaux par carton au lieu de 8, donc 1,26 m² au lieu de 1,44. Le 23 décembre, elle arrive au comptoir avec son lien. Tout est construit pour l’exemple.`,
        `Avec la nouvelle règle, les mêmes pièces demandent 12 + 10 + 18 + 4 = 44 cartons. Au comptoir, huit questions peuvent se poser : quelles pièces, quelle pose, quel carreau, quel nombre ce jour-là, quel jour, avec quelle règle, combien aujourd’hui, et pourquoi cet écart. **Choisissez ce que le site avait gardé.**`,
      ], visual: 'garder', after: [
        `**Le résultat seul :** le comptoir affiche 40, et répond à 1 question sur 8. Impossible de recalculer : les pièces ont disparu.`,
        `**Les réponses seules :** le comptoir affiche 44, et répond à 4 questions sur 8. Le calcul est à jour, mais la personne a lu 40 et personne ne peut lui dire pourquoi. Son lien a changé d’avis tout seul.`,
        `**Les réponses, le résultat, la règle et la date :** l’écran affiche 40, puis 44, et dit pourquoi. 8 sur 8.`,
        `**La bonne phrase :** « Le 2 décembre, nous avions compté 40 cartons de 8 carreaux. Depuis le 14 décembre, les cartons en contiennent 7 : il en faut 44. La surface à couvrir n’a pas changé. »`,
        `**Un lien qui revient donne d’abord le même nombre, puis dit ce qui a changé.** Si vous vous engagez sur un résultat pendant une durée, écrivez-la à l’écran, après l’avis d’un juriste.`,
      ] },
      { heading: 'Simulateur sur Excel : de la feuille à la règle écrite', body: [
        `Votre calcul vit peut-être déjà dans un classeur. C’est une bonne base : il existe et il a servi. **Un simulateur sur Excel fonctionne très bien pour une personne qui sait quelles cases toucher.** Il reste à le traduire en une règle que tout le monde lit.`,
      ], preOrdered: [
        `**Nommez chaque case.** « C7 » devient « mètres carrés par carton ». Une case que personne ne sait nommer est la première question à poser.`,
        `**Séparez trois sortes de cases :** ce que la personne répond, ce que l’entreprise décide, ce que la feuille calcule.`,
        `**Écrivez la règle en phrases.** « Pour chaque pièce : longueur fois largeur, plus 10 % en pose droite ou 15 % en biais, divisé par la surface d’un carton, arrondi au-dessus. Puis on additionne les pièces. »`,
        `**Donnez un responsable à chaque valeur.** Les 10 % viennent de l’équipe de pose. Les 1,44 m² viennent du fournisseur.`,
        `**Donnez une date à chaque valeur :** « à partir du 14 décembre 2026 ». L’ancienne valeur reste, avec sa date de fin.`,
        `**Cherchez les exceptions gardées en tête.** « Pour l’escalier, on compte autrement. » Demandez : dans quel cas n’utilisez-vous pas la feuille ?`,
        `**Numérotez.** Règle n° 3. Un changement donne la règle n° 4, et la n° 3 reste lisible.`,
      ], after: [
        `**La règle tient sur une page, et l’équipe du comptoir la relit et la valide.** Ensuite seulement, on la programme, une fois, et le site comme le comptoir l’utilisent.`,
        `Si c’est toute la feuille qui doit devenir un outil de travail, avec ses couleurs et ses macros, le sujet est dans [transformer un fichier Excel en application](${L.excel}).`,
      ] },
      { heading: 'Dix cas d’essai, rejoués à chaque changement', body: [
        `Comment savoir que le simulateur est juste ? Avec dix cas dont vous connaissez la réponse, calculés à la main par la personne qui maîtrise la feuille. Voici ceux de notre exemple, règle n° 3.`,
      ], preOrdered: [
        `**Les quatre pièces, pose droite :** 40 cartons.`,
        `**Les mêmes, pose en biais :** 41 cartons.`,
        `**Une pièce de 4 × 3,6 m :** 11 cartons, et non 12.`,
        `**Une pièce de 4,1 × 3,2 m :** 11 cartons.`,
        `**Une pièce de 2,4 × 1,8 m :** 4 cartons.`,
        `**« 4,1 » puis « 4.1 » :** le même résultat, 11 cartons.`,
        `**« ٤٫١ » et « ٣٫٢ » :** le même résultat encore, 11 cartons.`,
        `**« 49 m² », quatre pièces, sans les mesures :** de 34 à 45 cartons.`,
        `**Une chambre de 300 m² :** aucun nombre, et une demande de vérification.`,
        `**Un champ vide :** aucun nombre, et la question reste posée.`,
      ], after: [
        `**Chaque nouvelle règle repasse les dix cas avant la mise en ligne.** Si un nombre change, quelqu’un dit : « oui, c’est voulu ». Avec les cartons de 7 carreaux, le premier cas passe de 40 à 44, et la feuille d’essai change le même jour que la règle.`,
        `Ajoutez un cas chaque fois qu’un devis réel surprend tout le monde. Ce sont les meilleurs.`,
      ] },
      { heading: 'Où se fait le calcul : chez la personne, ou chez vous ?', body: [
        `Le calcul peut tourner dans le navigateur, sur le téléphone de la personne, ou sur votre serveur. La différence tient à deux choses : la vitesse, et qui peut lire la règle.`,
      ], list: [
        `**Dans le navigateur.** Le résultat bouge tout de suite, même avec un réseau faible, une fois la page chargée. En échange, toute personne curieuse peut lire la règle dans le code de la page.`,
        `**Sur le serveur.** La règle reste chez vous. Une seule version sert le site, l’application et le comptoir. En échange, chaque calcul demande un aller-retour, et rien ne répond sans réseau.`,
        `**Les deux.** Un ordre de grandeur dans le navigateur, puis le résultat officiel par le serveur. Vérifiez alors que les deux donnent le même nombre : c’est la scène du début, déplacée dans le code.`,
      ], after: [
        `**Notre conseil : règle publique dans le navigateur, règle privée sur le serveur.** Une surface de carrelage n’a rien de secret. Une grille de remises, si.`,
        `Même sur un serveur, une personne patiente peut deviner une règle en essayant beaucoup de valeurs. Limitez le nombre d’essais, et ne mettez pas dans un simulateur public ce que vous ne diriez pas au comptoir.`,
      ] },
      { heading: 'Vous avez déjà un site : comment l’ajouter', body: [
        `Il n’est pas nécessaire de refaire le site. Deux façons de faire, selon qui le gère.`,
      ], preOrdered: [
        `**Une page de votre site.** Le simulateur est écrit avec les mêmes outils que le reste. Même adresse, même menu, mêmes mesures de visite. C’est le choix le plus simple à faire vivre, si vous avez accès au code.`,
        `**Un cadre inséré dans la page (une iframe).** Le simulateur vit à une autre adresse, et votre page lui ouvre une fenêtre. Utile quand le site est difficile à modifier. Prévoyez la hauteur, qui change selon les questions, et la langue.`,
      ], after: [
        `Avec un cadre, les deux fenêtres se parlent pour transmettre la hauteur ou la demande. La documentation de Mozilla est ferme sur ce point : il faut toujours vérifier l’identité de l’expéditeur du message, par son origine, et indiquer une destination exacte ([la page](${L.message})). Transmettez cette phrase à la personne qui développe.`,
        `**Prévoyez aussi le cas où le cadre ne s’ouvre pas :** un tableau de trois lignes et un moyen de vous écrire, visibles dans la page elle-même.`,
      ] },
      { heading: 'Une page que Google peut comprendre', body: [
        `Un simulateur seul est une page presque vide : des champs, un bouton. Google explique qu’il traite les pages JavaScript en trois phases, exploration, rendu et indexation. Il ajoute que préparer la page sur le serveur reste une bonne idée, car tous les robots n’exécutent pas le JavaScript ([la page](${L.google})).`,
        `**Écrivez donc le calcul en texte autour du simulateur,** avec un petit tableau tout prêt. Pour une seule pièce, pose droite, avec notre règle construite :`,
      ], list: [
        `**10 m² :** 8 cartons.`,
        `**12 m² :** 10 cartons.`,
        `**15 m² :** 12 cartons.`,
        `**20 m² :** 16 cartons.`,
        `**30 m² :** 23 cartons.`,
      ], after: [
        `Ce tableau aide aussi la personne pressée, celle qui imprime, et celle dont le téléphone ne lance pas le simulateur. **Ajoutez la règle en trois phrases, les hypothèses et la date.** C’est ce qu’un assistant ou un moteur de recherche peut citer correctement.`,
        `Une adresse claire et un titre qui dit « calculer le nombre de cartons de carrelage » valent mieux que « outil ». Personne ne peut promettre un classement.`,
      ] },
      { heading: 'Jamais un nom dans l’adresse de la page', body: [
        `Un lien qui rouvre le simulateur porte les réponses dans l’adresse, ou un code. C’est commode. C’est aussi l’endroit où des données personnelles s’échappent.`,
      ], list: [
        `**Dans l’adresse, d’accord :** les mesures, le carreau, la pose, le numéro de la règle.`,
        `**Dans l’adresse, jamais :** un nom, un numéro de téléphone, une adresse électronique, une adresse de maison.`,
        `**Pour une demande envoyée :** un code long et tiré au hasard, qui ne dit rien et ne se devine pas.`,
      ], after: [
        `Google Analytics enregistre l’adresse et le titre de chaque page vue. Sa page d’aide demande que le chemin et les paramètres de l’adresse ne contiennent aucune information personnelle ([la page](${L.adresse})). Les adresses se retrouvent aussi dans l’historique du navigateur et dans les captures d’écran que l’on s’envoie.`,
        `**Pour un simulateur de santé, de crédit ou d’assurance, soyez plus strict :** certaines réponses sont sensibles sans aucun nom. Voyez avec un juriste ce qui peut être gardé.`,
      ] },
      { heading: 'Sur un téléphone, avec un réseau faible', body: [
        `Imaginez la personne dans la pièce à carreler, un mètre dans une main, le téléphone dans l’autre. C’est là que votre simulateur sert.`,
      ], preOrdered: [
        `**La page se charge une fois, puis calcule sans réseau.** Une règle publique dans le navigateur le permet.`,
        `**Les réponses restent sur le téléphone.** Une coupure ou un appel reçu ne les efface pas.`,
        `**La demande attend.** Sans réseau, le site écrit « pas encore envoyée », garde le message, et propose de réessayer.`,
        `**De grandes touches, un champ à la fois à l’écran,** et le résultat visible sans fermer le clavier.`,
        `**Des images légères.** Deux dessins pour la pose, pas une galerie.`,
      ], after: [
        `**La réaction se mesure.** L’indicateur INP observe le délai entre un appui et la réponse visible. Le guide de Google classe comme bon un INP de 200 millisecondes ou moins, et comme mauvais un INP de plus de 500 ([la page](${L.inp})). Un simulateur qui recalcule tout à chaque chiffre tapé peut dépasser ce seuil sur un vieux téléphone : essayez-le sur le plus ancien du bureau.`,
        `Le reste du sujet est dans [une application lente et un réseau faible](${L.lent}).`,
      ] },
      { heading: 'Le résultat change : encore faut-il l’entendre', body: [
        `Une personne aveugle ou malvoyante remplit les champs avec un lecteur d’écran. Le nombre change plus haut dans la page, sans rechargement. Si rien ne l’annonce, elle ne le sait pas.`,
      ], list: [
        `**Annoncer le résultat.** Le critère 4.1.3 des règles WCAG 2.2 traite des messages d’état : une technologie d’assistance doit pouvoir les présenter sans que le curseur se déplace ([la page](${L.statut})).`,
        `**Annoncer la phrase entière.** « 40 cartons, entre 36 et 44 », et non « 40 ».`,
        `**Annoncer une fois la saisie finie,** pas à chaque chiffre.`,
        `**Écrire l’erreur à côté du champ,** avec la façon de la corriger.`,
        `**Ne rien dire par la couleur seule.** Une fourchette rouge ou verte a besoin d’un mot.`,
      ], after: [
        `La méthode d’essai est dans [la page sur l’accessibilité](${L.acces}). Commencez par un essai de cinq minutes : remplissez votre simulateur sans souris, au clavier seulement.`,
      ] },
      { heading: 'Trois langues, deux virgules', body: [
        `En français, on écrit 48,88. En anglais, 48.88. En arabe, la page va de droite à gauche, et les nombres gardent leur sens de lecture.`,
      ], preOrdered: [
        `**On accepte tout à la saisie,** virgule, point, chiffres arabes ou latins, et l’on affiche selon la langue.`,
        `**Attention à « 1.500 ».** Mille cinq cents, ou un et demi ? Si le doute existe, le site le demande.`,
        `**Les unités se traduisent,** et restent collées au bon nombre.`,
        `**La phrase du résultat se rédige trois fois.** Le pluriel de « carton » n’obéit pas aux mêmes règles en arabe.`,
        `**Le lien garde la langue,** et l’équipe de vente lit la demande dans la sienne, avec le texte d’origine.`,
      ], after: [
        `Le détail de la mise en page est dans [construire en arabe et en français](${L.arfr}). **La règle, elle, n’a pas de langue : une seule pour les trois.** Trois simulateurs traduits séparément finiront par donner trois nombres.`,
      ] },
      { heading: 'Simulateur de prix : peut-on afficher un montant ?', body: [
        `Oui, avec plus de prudence que pour une quantité. Un nombre de cartons se vérifie avec un mètre. Un prix change avec le fournisseur, la saison, l’accès et la décision de quelqu’un.`,
      ], list: [
        `**Affichez d’abord la quantité,** puis le montant qui en découle. La personne comprend d’où il vient.`,
        `**Séparez ce que vous maîtrisez :** votre produit, oui. La pose par quelqu’un d’autre, non.`,
        `**Dites ce qui est compris,** et si les taxes le sont. La mention exacte se vérifie avec un juriste ou un comptable.`,
        `**Datez la grille.** Un simulateur qui garde les prix de l’an dernier fait plus de tort qu’une page sans prix.`,
        `**Si vous ne voulez pas afficher de prix,** donnez la quantité et dites-le franchement : « le prix dépend de l’étage et de la date, nous l’écrivons dans le devis ».`,
      ], after: [
        `Ce qu’un prix affiché vous engage à faire est une question pour un juriste. Cette page n’énonce aucune règle sur ce point.`,
      ] },
      { heading: 'Simulateur de crédit : la règle vient de l’établissement', body: [
        `Un simulateur de crédit intéresse une banque, un vendeur qui propose un paiement échelonné, ou une startup. Il touche à l’argent des gens : le nombre affiché pèse plus lourd qu’un carton.`,
      ], list: [
        `**Les questions :** l’objet, le montant souhaité, la durée, l’apport, la situation. Chacune avec « je ne sais pas ».`,
        `**Ce qui reste une fourchette ou un exemple :** tout ce qui dépend de l’étude du dossier. Le simulateur ne dit jamais « accepté ».`,
        `**Qui valide la règle :** l’établissement qui accorde le crédit, par écrit, avec une date. Personne d’autre ne peut l’inventer.`,
        `**Les mentions à afficher :** elles se confirment avec le service juridique de l’établissement, avant la mise en ligne.`,
      ], after: [
        `Nous ne donnons ici ni taux, ni calcul, ni conseil financier.`,
      ] },
      { heading: 'Simulateur d’assurance : peu de questions, beaucoup de cas', body: [
        `Une compagnie ou un courtier reçoit la même question que le magasin : « c’est combien ? ». La réponse dépend de garanties, d’exclusions et d’un examen.`,
      ], list: [
        `**Les questions :** ce que l’on assure, son usage, la période, les garanties souhaitées. Une question sur la santé ou sur un sinistre passé demande une prudence particulière.`,
        `**Ce qui reste une fourchette :** le montant, tant qu’une personne n’a pas étudié la demande.`,
        `**Ce qui s’écrit en clair :** ce qui n’est pas couvert, avec autant de place que le reste.`,
        `**Qui valide :** la compagnie pour la règle, son service juridique pour les mentions.`,
      ], after: [
        `La suite, du contrat à l’échéance, est dans [le logiciel d’un courtier](${L.courtier}). Rien ici n’est un conseil en assurance.`,
      ] },
      { heading: 'Simulateur de panneau solaire : estimer sans voir le toit', body: [
        `Ici, le résultat dépend de ce que la personne ne voit pas : l’orientation, l’ombre, l’état du toit. C’est le cas mixte, un ordre de grandeur puis une visite.`,
      ], list: [
        `**Les questions :** la commune, le type de toit, la surface libre, ce que l’on veut alimenter, le besoin quand le réseau est coupé.`,
        `**Ce qui reste une fourchette :** la production et le nombre de panneaux. L’ombre d’un immeuble peut tout changer.`,
        `**Ce que l’on demande plutôt en photo :** le toit et le tableau électrique, à joindre à la demande.`,
        `**Qui valide :** la personne qui dimensionne les installations chez vous, avec ses chantiers rejoués comme plus haut.`,
      ], after: [
        `Le parcours complet, du devis au suivi, est dans [le logiciel d’un installateur solaire](${L.solaire}). Nous ne publions ici ni rendement ni économie attendue.`,
      ] },
      { heading: 'L’IA recueille les réponses, la règle calcule', body: [
        `Une personne écrit : « deux chambres et un couloir, je pose en biais ». Un modèle d’IA peut transformer cette phrase en réponses. C’est utile, à une condition : **le calcul reste à la règle.**`,
      ], preOrdered: [
        `**La personne parle ou écrit,** en français, en arabe ou en darija.`,
        `**L’IA propose les réponses trouvées :** trois pièces, pose en biais, mesures inconnues, carreau inconnu.`,
        `**La personne les voit et les corrige** avant tout calcul.`,
        `**L’IA demande ce qui manque,** une chose à la fois : « quelle est la taille de la première chambre ? »`,
        `**La règle écrite fait le calcul,** la même que sur le site.`,
        `**L’IA explique le résultat** avec les hypothèses, sans changer le nombre.`,
      ], after: [
        `Techniquement, cela s’appelle l’appel d’outil. La documentation d’Anthropic décrit le mécanisme : le modèle renvoie une demande structurée, et votre application l’exécute. Elle prévient aussi que, si une information manque, un modèle peut en déduire une valeur au lieu de la demander ([la page](${L.outils})). **C’est exactement le risque à tester : une taille de chambre inventée.**`,
        `**Trois interdits :** calculer elle-même, inventer une mesure, promettre un prix. Mesurez le reste avec vos propres phrases, darija comprise, comme dans [mesurer qu’une IA marche](${L.mesure}).`,
        `Pour répondre dans une messagerie, voyez [l’agent IA sur WhatsApp](${L.whatsapp}) ; pour des questions sur vos documents, [le chatbot d’entreprise](${L.chatbot}) ; et pour le reste, [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Que mesurer une fois le simulateur en ligne ?', body: [
        `Quatre mesures suffisent. Aucune n’a besoin d’un nom.`,
      ], preOrdered: [
        `**La question où l’on s’arrête.** Si l’on quitte la page à « surface d’un carton », la question est mal posée, ou de trop.`,
        `**Les « je ne sais pas », question par question.** Un grand nombre signifie que la personne n’a pas l’information chez elle. Changez la question.`,
        `**Les résultats hors limites.** Des chambres de 300 m² à répétition annoncent un problème d’unité.`,
        `**L’écart entre l’estimation et le vrai devis.** C’est la mesure la plus utile, et la seule que votre outil de statistiques ne connaît pas. Elle demande de noter le numéro de l’estimation sur le devis.`,
      ], after: [
        `**Une fois par trimestre, rejouez les vingt derniers devis** comme plus haut. Si les écarts vont tous dans le même sens, la règle a vieilli.`,
      ] },
      { heading: 'Neuf erreurs à éviter', body: [
        `Relisez cette liste devant votre maquette.`,
      ], list: [
        `**Un numéro de téléphone obligatoire** avant de montrer quoi que ce soit.`,
        `**Un résultat caché** derrière « un conseiller vous contactera ».`,
        `**Une précision à l’unité** quand les réponses sont approximatives.`,
        `**Une règle que connaît une seule personne,** et qui part en congé avec elle.`,
        `**La règle de l’an dernier,** toujours en ligne, sans date.`,
        `**Deux calculs,** un pour le site et un pour le comptoir.`,
        `**Une hypothèse muette.** Le site a compté une pose droite et ne l’a pas dit.`,
        `**Dix questions,** dont six ne changent rien au résultat.`,
        `**Un message « erreur »** sans dire quoi corriger.`,
      ], after: [
        `Un essai rapide : donnez le même cas au site, au comptoir et à la personne qui vend au téléphone. **Trois réponses identiques, ou trois conversations à avoir.**`,
      ] },
      { heading: 'Outil de formulaire, module du site ou sur mesure ?', body: [
        `Trois cas honnêtes. Aucun produit n’est nommé.`,
      ], preOrdered: [
        `**Un outil de formulaire qui sait calculer.** Une multiplication, deux questions, peu de demandes. Vérifiez trois choses : l’arrondi que vous voulez, l’arabe, et le contenu du message reçu.`,
        `**Un module de votre site.** Votre site est construit sur un système qui en propose, et votre règle entre dans ses cases. Vérifiez qui le met à jour, et si vous pouvez exporter les réponses.`,
        `**Du sur-mesure.** Votre règle a des exceptions, elle doit servir aussi au comptoir, rester privée, garder ses versions, ou parler à un logiciel que vous avez déjà.`,
      ], after: [
        `**Le même essai pour les trois :** faites entrer les quatre pièces de l’exemple et demandez 40. Puis changez la surface d’un carton, et rouvrez l’ancien lien. Vous saurez vite où vous êtes.`,
        `Pour construire, voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'La première version : un produit, quatre questions, une règle', body: [
        `Ne mettez pas tout le catalogue en ligne. Prenez le produit que l’on vous demande le plus.`,
      ], preOrdered: [
        `**Écrivez la règle sur une page,** avec la personne du comptoir.`,
        `**Calculez dix cas à la main.**`,
        `**Choisissez quatre questions au plus,** avec l’exercice des pinces.`,
        `**Dessinez l’écran de résultat sur papier,** à partir du modèle vide.`,
        `**Essayez-le avec cinq personnes** qui ne travaillent pas chez vous. Regardez, sans aider.`,
        `**Rejouez vingt anciens chantiers** et fixez la fourchette.`,
        `**Mettez en ligne,** avec la demande qui arrive à un nom précis.`,
        `**Comparez les premiers devis aux estimations,** puis corrigez la règle.`,
      ], after: [
        `Les étapes 1 à 6 se font sans écrire une ligne de code. **Si elles sont difficiles, le simulateur l’aurait été aussi :** mieux vaut le découvrir sur du papier.`,
      ] },
      { heading: 'Si le simulateur est votre produit', body: [
        `Pour une startup, le simulateur n’amène pas vers un produit : il est le produit. Quatre points changent.`,
      ], list: [
        `**La règle vient d’ailleurs.** Chaque entreprise cliente a la sienne. Il faut un écran où elle l’écrit, la date et l’essaie, sans vous appeler.`,
        `**Les cas d’essai aussi.** Chaque cliente a ses dix cas, et ne peut publier une règle que s’ils passent.`,
        `**Les données de l’une ne se voient jamais chez l’autre.**`,
        `**Dites qui parle.** Si vous comparez des offres, écrivez d’où viennent les règles, de quand elles datent, et qui vous paie.`,
      ], after: [
        `Commencez avec une seule entreprise cliente et un seul métier. Pour voir qui construit ce genre de produit en Algérie, consultez [le développement SaaS](${L.saas}).`,
      ] },
      { heading: 'Douze situations : ce que voit la personne, ce que reçoit l’entreprise', body: [
        `À remplir avec votre équipe avant de construire. Chaque ligne donne la situation, puis les deux côtés.`,
      ], preOrdered: [
        `**Mesure inconnue.** La personne : une fourchette plus large, et la raison. L’entreprise : « mesures à prendre ».`,
        `**Mesure énorme.** La personne : « 300 m² pour une chambre ? Vérifiez l’unité ». L’entreprise : rien, sauf si elle confirme.`,
        `**Virgule ou point.** La personne : le même résultat. L’entreprise : un nombre propre.`,
        `**Réseau coupé à l’envoi.** La personne : « pas encore envoyée », et ses réponses gardées. L’entreprise : une seule demande, plus tard.`,
        `**Bouton retour.** La personne : ses réponses intactes. L’entreprise : rien de nouveau.`,
        `**Lien rouvert trois semaines plus tard.** La personne : l’ancien nombre, puis le nouveau et la raison. L’entreprise : les deux règles, avec leurs dates.`,
        `**Règle changée pendant la saisie.** La personne : le résultat de la règle ouverte au début, avec sa date. L’entreprise : un avertissement si la nouvelle règle donne un autre nombre.`,
        `**Deux onglets.** La personne : deux estimations séparées, chacune avec son lien. L’entreprise : celle qui a été envoyée.`,
        `**Chiffres arabes.** La personne : « ٤٫١ » est accepté. L’entreprise : 4,1.`,
        `**Résultat hors de ce que vous vendez.** La personne : « nous ne faisons pas cela », ou un rendez-vous. L’entreprise : la demande, marquée hors catalogue, si la personne l’envoie.`,
        `**Demande d’appel.** La personne : ce qui va se passer, et par qui. L’entreprise : le résultat sous les yeux avant d’appeler.`,
        `**Une personne essaie cent valeurs pour deviner la règle.** Elle : une limite, dite calmement. L’entreprise : un signalement, sans bloquer les autres.`,
      ], after: [
        `**Une ligne sans réponse côté entreprise est une demande qui se perdra.**`,
      ] },
      { heading: 'Douze phrases pour votre cahier des charges', body: [
        `« Le simulateur sera simple et précis » ne se vérifie pas. Ces phrases, oui.`,
      ], preOrdered: [
        `**La règle est écrite en français courant, sur une page, avec un numéro et une date.**`,
        `**Le site et le comptoir utilisent le même calcul et donnent le même nombre.**`,
        `**L’endroit de l’arrondi est écrit : par pièce, vers le haut.**`,
        `**Chaque question accepte « je ne sais pas » et affiche l’hypothèse choisie.**`,
        `**4,1 et 4.1 et ٤٫١ donnent le même résultat.**`,
        `**Le résultat s’affiche sans nom, ni numéro, ni adresse électronique.**`,
        `**Le résultat montre la fourchette, les hypothèses, ce qui n’est pas compté, la date et la règle.**`,
        `**Une estimation rouverte montre d’abord le nombre du premier jour, puis ce qui a changé.**`,
        `**Aucune donnée personnelle n’apparaît dans l’adresse de la page.**`,
        `**Une demande envoyée contient toutes les réponses, et n’arrive qu’une fois.**`,
        `**Les dix cas d’essai passent avant chaque mise en ligne d’une règle.**`,
        `**Une personne de l’entreprise peut changer une valeur et sa date, sans modifier le code.**`,
      ], after: [
        `Le reste du document est dans [le cahier des charges d’un site web](${L.cahier}). Le jour de la livraison, reprenez les douze phrases et les dix cas avec [une fiche de recette remplie](${L.recette}).`,
      ] },
      { heading: 'Dix mots pour la personne technique', body: [
        `Une phrase par mot, pour suivre la réunion.`,
      ], list: [
        `**Moteur de règles, ou rule engine.** La partie qui applique la règle écrite, séparée des écrans.`,
        `**Validation.** Le contrôle d’une réponse avant le calcul : unité, limites, format.`,
        `**Arrondi, ou rounding.** Le passage à un nombre entier, avec un sens et un endroit.`,
        `**Version.** Le numéro d’une règle, valable d’une date à une autre.`,
        `**Requête idempotente.** Une demande envoyée deux fois et enregistrée une seule.`,
        `**Webhook.** Un message automatique qui prévient un autre logiciel qu’une demande est arrivée.`,
        `**Iframe.** Un cadre qui montre une page dans une autre.`,
        `**Côté serveur, ou server-side.** Ce qui s’exécute chez vous, et que le navigateur ne voit pas.`,
        `**Événement de mesure, ou analytics event.** Une ligne qui note « question 3 répondue », sans dire par qui.`,
        `**Appel d’outil, ou tool use.** Une IA qui demande à votre programme de faire le calcul, au lieu de le faire elle-même.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un simulateur en ligne en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience des simulateurs.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Un simulateur dans un site :** les [agences web en Algérie](${L.web}) et la liste des [agences de création de site](${L.sites}) avec des sites livrés à consulter.`,
        `**Un simulateur dans une application :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une règle partagée par le site et le comptoir :** le [développement de logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Puis six questions, à toutes, la nôtre comprise. **Regardez surtout si l’on vous montre quelque chose.**`,
      ], ordered: [
        `**« Montrez-moi ce que devient le résultat quand la règle change. »**`,
        `**« Où arrondissez-vous, et où est-ce écrit ? »**`,
        `**« Tapez 4,1, puis 4.1, puis ٤٫١. Que se passe-t-il ? »**`,
        `**« Que reçoit mon équipe quand une personne envoie sa demande ? »**`,
        `**« Qui peut changer une valeur, et comment les cas d’essai sont-ils rejoués ? »**`,
        `**« Coupez le réseau au moment d’envoyer. Que voit la personne ? »**`,
      ] },
      { heading: 'Symloop, et deux calculateurs à essayer', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Sur ce sujet, le plus simple est d’essayer.** Notre site publie deux calculateurs en ligne gratuits, qui calculent dans votre navigateur : [la vérification d’un RIB](${L.banques}) et [le nombre de jours ouvrés entre deux dates de 2027](${L.feries}). Regardez ce qu’ils demandent, et ce qu’ils disent de leurs limites.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Vos douze phrases et vos dix cas d’essai peuvent y entrer.`,
        `**Une démonstration toutes les deux semaines.** Demandez-y un changement de règle et un ancien lien rouvert.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez votre feuille Excel et trois devis réels au premier échange. Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur le simulateur en ligne', faq: [
        { q: 'Comment créer un simulateur en ligne ?', a: `Écrivez la règle sur une page, calculez dix cas à la main, gardez les trois ou quatre questions qui resserrent la réponse, dessinez l’écran de résultat, puis rejouez vingt anciens cas pour fixer la fourchette. Le développement vient après, et utilise la même règle pour le site et le comptoir.` },
        { q: 'Peut-on créer un simulateur sur Excel ?', a: `Oui, pour un usage interne ou pour préparer la règle. Pour des visiteurs, une feuille envoyée se copie, vieillit et s’ouvre mal sur un téléphone. Servez-vous d’Excel pour écrire et essayer la règle, puis mettez cette règle dans une page.` },
        { q: 'Faut-il obliger à laisser un numéro de téléphone ?', a: `Nous le déconseillons. Montrez le résultat, puis proposez de l’envoyer avec une question. Dans notre exemple construit, une demande envoyée après le résultat contient 9 informations sur 9, contre 2 quand le numéro est demandé en premier.` },
        { q: 'Vaut-il mieux une fourchette ou un nombre exact ?', a: `Une fourchette, avec un nombre conseillé dedans, tant que des réponses sont approximatives ou que le chantier peut surprendre. Sa largeur vient de vos anciens cas rejoués. Un nombre seul convient quand la règle est exacte et les réponses vérifiables.` },
        { q: 'Combien de questions un simulateur doit-il poser ?', a: `Autant que de réponses qui changent vraiment le résultat. Dans l’exemple construit, deux questions sur sept ramènent l’écart de 23 à 4 cartons. Commencez avec quatre au plus, et proposez de préciser ensuite.` },
        { q: 'Le résultat d’un simulateur est-il un devis ?', a: `Présentez-le comme une estimation et écrivez-le à l’écran, avec la date, les hypothèses et ce qui n’est pas compté. Ce qu’un nombre affiché vous engage à faire est une question juridique : posez-la à un juriste avant la mise en ligne.` },
        { q: 'Peut-on l’ajouter à un site qui existe déjà ?', a: `Oui, comme une page du site ou comme un cadre inséré dans une page. La page est plus simple à faire vivre si vous avez accès au code. Avec un cadre, il faut gérer la hauteur, la langue et la vérification des messages échangés.` },
        { q: 'Le calcul peut-il rester privé ?', a: `Oui, s’il se fait sur votre serveur. Dans le navigateur, une personne curieuse peut lire la règle. Même côté serveur, limitez les essais répétés, et ne mettez pas en ligne ce que vous ne diriez pas au comptoir.` },
        { q: 'Un simulateur marche-t-il sur un téléphone avec un réseau faible ?', a: `Il le peut, si la page est légère et si la règle est dans le navigateur : une fois chargée, elle calcule sans réseau. La demande, elle, est gardée et envoyée plus tard, avec un message clair. Essayez en mode avion.` },
        { q: 'L’IA peut-elle faire le calcul ?', a: `Elle ne doit pas. Elle peut transformer une phrase en réponses, demander ce qui manque et expliquer le résultat. Le calcul reste une règle écrite et testée, appelée par l’IA. Vérifiez surtout qu’elle n’invente pas une mesure absente.` },
        { q: 'Comment savoir si le simulateur est juste ?', a: `Avec dix cas dont la réponse est calculée à la main, rejoués à chaque changement de règle, et avec l’écart entre les estimations et les vrais devis. Si tous les écarts vont dans le même sens, la règle est à revoir.` },
        { q: 'Le même simulateur peut-il servir au magasin ?', a: `Oui, et c’est le but. L’équipe du comptoir ouvre le lien de la personne ou refait le calcul avec la même règle. Elle peut avoir des champs en plus, pourvu que le calcul reste commun.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un simulateur est une promesse faite quand personne de chez vous n’est là pour l’expliquer.' },
      { after: 12, text: 'Un numéro seul oblige à rappeler pour tout redemander.' },
      { after: 15, text: 'Un lien qui revient donne d’abord le même nombre, puis dit ce qui a changé.' },
    ],
    cta: { eyebrow: 'Votre première règle', title: 'Quel nombre donne votre site, et quel nombre donne votre comptoir ?', body: 'Envoyez-nous un seul calcul : la feuille Excel, trois cas réels et la question que l’on vous pose le plus. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.config, kind: 'Sur mesure', name: 'Le configurateur de produit pour l’équipe de vente' },
      { href: L.formulaire, kind: 'Demandes', name: 'Faire un formulaire en ligne' },
      { href: L.devis, kind: 'Devis', name: 'Du devis à la facture, sans ressaisie' },
      { href: L.excel, kind: 'Excel', name: 'Transformer un fichier Excel en application' },
      { href: L.landing, kind: 'Page', name: 'Créer une landing page' },
      { href: L.banques, kind: 'À essayer', name: 'Vérifier un RIB, liste des banques' },
    ] },
  },
  en: {
    kind: 'Shops, installers, insurance, credit, training, startups · The calculator on your website · Algeria · 2027',
    title: 'Create an online calculator in Algeria (2027): few questions, a range that holds, a complete request',
    dek: 'Your website says 37 boxes, your counter says 40. Nobody made a calculation error. Here is how to write a calculator whose result still holds on the day of the real quote.',
    publishedAt: 'December 2026', readTime: '38 min read', author: 'Symloop', about: ['Create an online calculator', 'Quote calculator', 'Price calculator', 'Online estimator', 'Excel calculator', 'Loan calculator', 'Solar panel calculator', 'Quote request'],
    intro: [
      `**Create an online calculator that is useful, and it does three things: it asks few questions, it gives a range you can keep and says what it assumed, then it sends your sales team a complete request instead of a bare telephone number.** The calculation is the small part of the work: the questions, the rounding, the wording of the result and what is saved decide whether the number still holds on the day of the real quote.`,
      `This page is for a company whose website receives “how much is it?” messages: tiles, paint, solar panels, windows, insurance, credit, training, transport, events. It is also for a startup whose product is the calculator. You do not need to know how to code. Knowing your own calculation is enough, even if it lives today in an Excel sheet that only one person understands.`,
      `**Every example counts boxes of tiles and square metres, never money.** The method is the same for a quote.`,
      `**One clarification, valid for the whole page.** The shop, the four rooms, the 10% added for cuts, the twenty jobs, the nine facts, the eight questions at the counter and all their numbers are constructed examples, neither measures nor advice on laying tiles. The official pages quoted were read on 29 December 2026: they may change.`,
    ],
    sections: [
      { heading: '37 boxes on the screen, 40 at the counter', body: [
        `The scene is constructed for the example. A tile shop puts a calculator on its website. Somebody who is redoing four rooms types “49 m²” and reads: “37 boxes”. They borrow a van and drive to the shop.`,
        `At the counter, they are asked for the size of each room, the salesperson calculates, and says: “40 boxes.”`,
        `They show their phone. The salesperson shows their sheet. Both calculations are right.`,
      ], after: [
        `The website had rounded the total to the nearest number. The shop rounds up, room by room, because under its rule a piece cut in one room is not used in another. **These are two rules, not one mistake.**`,
        `The visitor does not remember that. They remember that the company does not agree with its own website. **A calculator is a promise made when nobody from your company is there to explain it.** The whole page starts from that sentence.`,
      ] },
      { heading: 'The short answer, in eight ideas', body: [
        `Keep these eight sentences beside you. Each one has its own section on the page.`,
      ], list: [
        `**A question is worth asking only if it narrows the answer.** The others come later, or never.`,
        `**“I don’t know” is an answer.** It triggers an assumption, and the assumption can be read on the screen.`,
        `**A range that holds is worth more than a precise number that does not.**`,
        `**Rounding is a decision for the trade,** not a detail for the developer.`,
        `**One rule, written once,** used by the website, the counter and the sales team.`,
        `**The result is shown before a number is asked for.** Then the visitor decides.`,
        `**A saved result says which rule it was calculated with,** and on what day.`,
        `**An AI can collect the answers in ordinary words.** A written rule does the calculation.`,
      ], after: [
        `Neighbouring subjects already have their own page, and we do not repeat them here. Receiving requests without duplicates or spam: [making an online form](${L.formulaire}). Building the page that receives a click: [the landing page](${L.landing}). Going from the accepted quote to the invoice: [from quote to invoice](${L.devis}).`,
      ] },
      { heading: 'Table, calculator or visit: which tool do you need?', body: [
        `A calculator is not always the right answer. Three cases, honestly.`,
      ], preOrdered: [
        `**A table on the page is enough.** Only one question changes the result, and there are fewer than ten lines. “For a room of 12 m²: 10 boxes” can be read without typing anything, printed, and found in Google.`,
        `**A calculator is justified.** Two to five answers combine, the visitor knows each of them at home, and the calculation follows a rule that you can write down.`,
        `**A visit or a call is needed.** The result depends on what has to be seen: a damp wall, a roof, the way in, a state of health, an application file. Say so, and offer an appointment. A calculator that ignores this produces a number that somebody will have to deny.`,
      ], after: [
        `**Calculator or configurator?** In [a configurator](${L.config}), somebody from the company defines an exact product, with its options. Here, an unknown visitor makes an estimate alone, knowing little.`,
        `The three cases can live on the same page: the table at the top, the calculator below, and the appointment when the result goes beyond what can be estimated from a distance.`,
      ] },
      { heading: 'Which questions are worth asking? Those that narrow the answer', body: [
        `The visitor typed “49 m²”, from memory. Here are seven questions the shop could add. As long as a question has not been asked, the calculator has to assume something. This is what it assumes in our constructed example:`,
      ], list: [
        `**The exact area:** between 44 and 54 m², since 49 is an estimate.`,
        `**The number of rooms:** between 3 and 5. Each room that is rounded can add a box.`,
        `**The tile size:** a box covers 1.28 or 1.44 m² depending on the tile.`,
        `**The laying:** 10% more for straight laying, 15% for diagonal laying. This is the rule invented for this shop.`,
        `**Skirting cut from the same tile:** nothing to add, or 9% more.`,
        `**Taking back unopened boxes, and the colour:** no effect on the number.`,
        `**Ask one question, then another,** and watch the two brass clips move closer.`,
      ], visual: 'questions', after: [
        `Without any question, the result goes from 34 to 57 boxes: a gap of 23. The size of each room alone brings it to between 40 and 49. Add the tile size: 40 to 44. The skirting: 40 to 41. The laying: 40.`,
        `**Two questions out of seven do almost all the work:** the gap goes from 23 boxes to 4. On the other hand, if every question is asked except the sizes, a gap of 11 boxes remains.`,
        `**The colour changes nothing in the number.** It belongs to the order. Taking boxes back does not change the calculation either, only one sentence, which may help somebody decide to take one more box. And the number of rooms becomes useless as soon as their sizes are known.`,
        `Do this exercise with your own questions, on a sheet of paper. For each one: what is assumed if nobody answers, and how far does the result move? A question that moves nothing leaves the calculator.`,
      ] },
      { heading: 'One question at a time, or all on one page?', body: [
        `Both can be defended. The choice depends on the length and on the way people answer.`,
      ], preOrdered: [
        `**One question per screen.** It leaves room for a picture and an explanation. It suits the phone, and questions that visitors discover as they go. It takes more taps, and makes comparing slower.`,
        `**Everything on one page.** Visitors see what will be asked, and the result moves before their eyes when an answer changes. It is the right choice for two to four short questions, and for anybody who wants to try several cases.`,
        `**A mixture.** The two questions that matter, the result, then “make it more precise” for the others. The range narrows with each detail.`,
      ], after: [
        `The design system of the British government advises starting with one question per page. It also asks for a back link, and for letting people answer “I do not know” when that is a valid response ([the page](${L.govq})). Its pages serve public procedures: take the reasoning, not the layout.`,
        `**For our shop, the mixture wins:** sizes and tile first, then a result, then the laying and the skirting.`,
      ] },
      { heading: 'Writing a question that is understood without a salesperson', body: [
        `At the counter, somebody rephrases. On the website, the question has no help. Nine points to check.`,
      ], preOrdered: [
        `**The visitor’s words.** “Will you lay them straight or diagonally?”, with two small drawings, and not “laying pattern type”.`,
        `**The unit is written next to the field.** “Length, in metres”. Somebody will type 410, thinking in centimetres.`,
        `**“I don’t know” is always there,** and says what follows: “we count straight laying; diagonal laying needs a little more”.`,
        `**The comma and the point are both accepted.** 4,1 and 4.1 give the same room. So do the digits ٤٫١.`,
        `**The right keyboard opens on the phone.** The inputmode attribute with the value “decimal” shows the digits and the separator of the visitor’s language ([the page](${L.clavier})). The same page states that it checks nothing: the validation still has to be written.`,
        `**Limits explain.** “300 m² for a bedroom? Check the unit”, and not “invalid value”.`,
        `**Zero and empty are not the same.** An empty field means “not answered yet”.`,
        `**Going back keeps everything.** With the button on the page as well as the one in the browser.`,
        `**Why you are asking,** in one short sentence, when the question is surprising.`,
      ], after: [
        `**Have your questions read aloud by somebody from outside the company.** Wherever they ask “meaning what?”, the sentence has to be rewritten.`,
      ] },
      { heading: 'Where should it be rounded? The opening scene, explained', body: [
        `Back to the four rooms. They measure 4.1 × 3.2, then 3.6 × 3.1, then 5.2 × 3.9, then 2.4 × 1.8 m. That makes 13.12 + 11.16 + 20.28 + 4.32 = 48.88 m². A box covers 1.44 m², and the shop’s rule adds 10% for cuts: 53.77 m² are needed.`,
        `**Choose the place where the number is rounded.** The boxes are handed to the first room, then to the second, until none is left.`,
      ], visual: 'arrondi', after: [
        `**To the nearest, on the total:** 37 boxes. They cover 53.28 m², which is 0.49 short. **Up, on the total:** 38 boxes, enough on paper. **Up, room by room:** 11 + 9 + 16 + 4 = 40 boxes.`,
        `With 38, the total area is covered, but the fourth room is still waiting for 2 boxes, if you refuse to use the offcuts of the other three there. **Who is right? The person who lays the tiles.** It is not a question for the software.`,
        `Look at the first room too: it needs 10.02 boxes, and the rule gives 11. At the counter, somebody can decide that 10 are enough. The calculator simply applies the rule. If it can say so, “this room is only just above 10 boxes”, it is doing the visitor a real service.`,
        `**So write the rounding rule in full,** with its place: per room, per floor, per order. It is the shortest line of your rule, and the one that sent the van for nothing.`,
      ] },
      { heading: 'The extra box that comes from the computer', body: [
        `A quiet trap, to pass on to your developer. A computer keeps decimal numbers with a tiny approximation. Mozilla’s documentation shows it: 0.1 + 0.2 is not exactly equal to 0.3 ([the page](${L.epsilon})).`,
        `Take a room of 4 × 3.6 m with our rule. On paper: 14.4 m², then 15.84 m² with the 10%, which is exactly 11 boxes. In JavaScript, the same calculation written with decimals gives 11.000000000000002. It is rounded up, and the website says 12 boxes.`,
      ], after: [
        `**The remedy: calculate in whole numbers.** 400 × 360 = 144000 square centimetres, plus 10%, divided by 14400: 11 boxes. We checked both calculations.`,
        `Keep this room among your test cases. It costs nothing, and it catches an error that the eye does not see.`,
      ] },
      { heading: 'A range that holds, measured on your past jobs', body: [
        `Even with every answer, the real job has surprises in store. How wide should the range be? It is not a matter of taste. **Take your last twenty jobs and replay them.**`,
        `Here are the shop’s jobs, constructed for the example. The first number was calculated, the second was really used:`,
      ], list: [
        `**Jobs 1 to 10:** 40 and 40; 25 and 25; 32 and 32; 18 and 18; 44 and 42; 50 and 52; 40 and 42; 20 and 21; 60 and 63; 33 and 36.`,
        `**Jobs 11 to 20:** 44 and 40; 52 and 57; 30 and 33; 28 and 32; 35 and 40; 45 and 54; 21 and 26; 26 and 34; 48 and 63; 36 and 48.`,
        `**Slide the margin accepted on each side,** and count the beads that stay between the clips.`,
      ], visual: 'largeur', after: [
        `Without a range, 4 jobs out of 20 are exactly right. At 5%, 9. At 10%, 13. At 15%, 15. At 20%, 16. At 25%, 17.`,
        `**Three jobs stay outside, even at 25%, and each has a cause:** a room with many corners, a room added during the work, a wall measured wrongly. No range catches them. A sentence does: “add one box for each room with more than six corners”, or “measure the longest wall twice”.`,
        `**A range that is too wide no longer says anything.** “From 30 to 50 boxes” helps nobody choose a van. Choose the width with the sales team, numbers in hand, and write next to it what stays outside.`,
        `This replay describes your past jobs. It guarantees nothing for the next one. Do it again when the product or the way of laying changes.`,
      ] },
      { heading: 'Writing the result: six elements on a single screen', body: [
        `A number on its own is easily misread. This is what a good result screen contains, in this order.`,
      ], preOrdered: [
        `**The sentence.** “Allow for 40 boxes”, with a verb and a unit.`,
        `**The range.** “Between 36 and 44, depending on the cuts made on site.”`,
        `**What was assumed.** One line per answer, those given and those guessed, without mixing the two.`,
        `**What is not counted.** Adhesive, grout, delivery, laying.`,
        `**What this result is not.** “This result is an estimate. It is not a quote.” Have the exact scope of that sentence checked by a lawyer.`,
        `**The date and the rule.** “Calculated on 2 December 2026, rule no. 3.”`,
      ], after: [
        `**Every answer can be corrected from this screen.** The visitor taps “straight laying”, chooses “diagonal”, and the number changes without starting again.`,
        `Avoid false precision. “37.34 boxes” gives the impression of a serious calculation and matches nothing that anybody can buy.`,
      ] },
      { heading: 'A result screen, filled in', body: [
        `Here is our shop’s screen, with the four rooms of the example.`,
      ], list: [
        `**Your estimate:** allow for 40 boxes, between 36 and 44 depending on the cuts made on site.`,
        `**Your answers:** four rooms, 48.88 m² in total; 30 × 60 cm tile, 1.44 m² per box; no skirting.`,
        `**We assumed:** straight laying, with 10% for cuts. You had answered “I don’t know”. Diagonally: 41 boxes.`,
        `**Room by room:** 11, 9, 16 and 4 boxes.`,
        `**Not counted:** adhesive, grout, delivery and laying.`,
        `**Before you buy:** measure the longest wall twice. A room with many corners needs more tiles.`,
        `**This result is an estimate, not a quote.** Calculated on 2 December 2026, rule no. 3.`,
        `**You can:** change an answer, copy the link, print, or send this estimate to the shop with a question.`,
      ], after: [
        `Everything fits on two phone screens. At the counter, the visitor shows this page, and everything is written there.`,
      ] },
      { heading: 'The empty template, ready to copy', body: [
        `Copy these ten lines and fill them in with a real case from your trade, before any development.`,
      ], preOrdered: [
        `**The sentence of the result.** Verb, number, unit.`,
        `**The range.** From the low number to the high number, and the reason for the gap.`,
        `**The answers given.** One line each, and each can be changed.`,
        `**The answers assumed.** What was chosen, and the effect of the other choice.`,
        `**The detail.** The lines that make up the total.`,
        `**Not counted.** Three to five items.`,
        `**One piece of advice before deciding.** The one given at the counter.`,
        `**The sentence “estimate, not a quote”.** Checked by a lawyer.`,
        `**The date and the number of the rule.**`,
        `**What can come next.** Change, save, send, book an appointment.`,
      ], after: [
        `If you cannot fill in line 4, your calculator is guessing without saying so. That is the first thing to fix.`,
      ] },
      { heading: 'When should the telephone number be asked for?', body: [
        `The temptation is to ask for it first: “leave your number to see the result”. Let us compare three moments, by what each side knows. The nine facts that are useful for the first call and the five items seen by the visitor are constructed for the example.`,
      ], list: [
        `**Before the result:** the first screen asks for a first name and a number, and nothing else is known yet.`,
        `**After it, if the person wants to:** they read the result, then choose to send it with their question.`,
        `**Never:** a “send” button prepares a message with the answers, and the visitor sends it from their own messaging app or mailbox.`,
        `**Choose a moment,** and look at the two counting frames.`,
      ], visual: 'telephone', after: [
        `**Before:** the visitor has seen 0 items out of 5, and the salesperson receives 2 facts out of 9. **After:** 5 out of 5, and 9 out of 9 if the request is sent. **Never asked for:** 4 out of 5, and 7 out of 9; the first name and what the person is asking are missing.`,
        `This table does not say how many people will send their number: only your website can measure that. It says what each request is worth once received. **A bare number means calling back to ask for everything again. A filled request starts with the right question.**`,
        `If the number is asked for after the questions but before the result, the salesperson receives more, but the visitor has still seen nothing. Our advice: show the result, then say what happens if the request is sent, and leave the choice between a call and a written message.`,
        `The data you keep, for how long, and the notices to display are to be decided with a lawyer.`,
      ] },
      { heading: 'The request that reaches the company, filled in', body: [
        `A quote calculator is judged by the message it produces. Here is the one from our example, as the sales team reads it.`,
      ], list: [
        `**Subject:** tile estimate, 40 boxes, four rooms.`,
        `**Reply to:** Nadia (an invented name), in writing, preferably in the evening.`,
        `**Their question:** “Do you deliver to the second floor, and do you have this tile in grey?”`,
        `**Their answers:** 4.1 × 3.2; 3.6 × 3.1; 5.2 × 3.9; 2.4 × 1.8 m. 30 × 60 cm tile. No skirting.`,
        `**What they did not know:** the laying, straight or diagonal. The calculator counted straight.`,
        `**What they read:** 40 boxes, between 36 and 44.`,
        `**Rule no. 3, on 2 December 2026 at 21:14.** A link reopens exactly the same screen.`,
        `**To check before replying:** the laying, then the floor.`,
      ], after: [
        `**Compare with “0X XX XX XX XX, call back”.** The first sentence of the reply is already written: “Hello Nadia, for your 40 boxes, will you lay them straight or diagonally?”`,
        `The colour appears here, and only here. It was of no use in the calculation. It is at the centre of the request.`,
      ] },
      { heading: 'Who replies, and with which sheet?', body: [
        `A complete request that waits helps nobody. Four decisions to make before going live.`,
      ], preOrdered: [
        `**A name, not a shared mailbox.** Who reads the requests in the morning, and who stands in for them.`,
        `**One place for the requests.** A shared table is enough to begin with, with three states: received, answered, quote made.`,
        `**The same calculation at the counter.** The sales team opens the link and sees the visitor’s screen. They do not count again on another sheet.`,
        `**The gap is noted.** When the quote differs from the estimate, the reason is written in three words. Those reasons will make the next version of the rule.`,
      ], after: [
        `Tell the visitor what will happen, in words you will keep: by what means, and by whom. Give a response time only if you have observed it in your own company.`,
        `**The same request must not arrive twice** because somebody tapped the button twice. The mechanism is in [the page on forms](${L.formulaire}).`,
      ] },
      { heading: 'Three weeks later, the link is opened again', body: [
        `On 2 December, the visitor read 40 boxes. On 14 December, the shop’s supplier changes the packaging: 7 tiles per box instead of 8, so 1.26 m² instead of 1.44. On 23 December, the visitor arrives at the counter with their link. Everything is constructed for the example.`,
        `With the new rule, the same rooms need 12 + 10 + 18 + 4 = 44 boxes. At the counter, eight questions can come up: which rooms, which laying, which tile, which number that day, on what day, with which rule, how many today, and why the difference. **Choose what the website had saved.**`,
      ], visual: 'garder', after: [
        `**The result only:** the counter shows 40, and answers 1 question out of 8. Calculating again is impossible: the rooms have gone.`,
        `**The answers only:** the counter shows 44, and answers 4 questions out of 8. The calculation is up to date, but the visitor read 40 and nobody can tell them why. Their link changed its mind without a word.`,
        `**The answers, the result, the rule and the date:** the screen shows 40, then 44, and says why. 8 out of 8.`,
        `**The right sentence:** “On 2 December, we counted 40 boxes of 8 tiles. Since 14 December, the boxes contain 7: 44 are needed. The area to cover has not changed.”`,
        `**A link that comes back first gives the same number, then says what has changed.** If you commit to a result for a period, write that period on the screen, after a lawyer’s opinion.`,
      ] },
      { heading: 'Excel calculator: from the sheet to the written rule', body: [
        `Your calculation may already live in a workbook. That is a good base: it exists and it has been used. **An Excel calculator works very well for somebody who knows which cells to touch.** It still has to be translated into a rule that everybody can read.`,
      ], preOrdered: [
        `**Name every cell.** “C7” becomes “square metres per box”. A cell that nobody can name is the first question to ask.`,
        `**Separate three kinds of cells:** what the visitor answers, what the company decides, what the sheet calculates.`,
        `**Write the rule in sentences.** “For each room: length times width, plus 10% for straight laying or 15% for diagonal laying, divided by the area of a box, rounded up. Then the rooms are added.”`,
        `**Give every value an owner.** The 10% comes from the laying team. The 1.44 m² comes from the supplier.`,
        `**Give every value a date:** “from 14 December 2026”. The old value stays, with its end date.`,
        `**Look for the exceptions kept in somebody’s head.** “For the stairs, we count differently.” Ask: in which case do you not use the sheet?`,
        `**Number it.** Rule no. 3. A change gives rule no. 4, and no. 3 can still be read.`,
      ], after: [
        `**The rule fits on one page, and the counter team checks and approves it.** Only then is it programmed, once, and both the website and the counter use it.`,
        `If the whole sheet has to become a working tool, with its colours and its macros, that subject is in [turning an Excel file into an application](${L.excel}).`,
      ] },
      { heading: 'Ten test cases, replayed at every change', body: [
        `How do you know that the calculator is right? With ten cases whose answer you know, calculated by hand by the person who knows the sheet best. Here are those of our example, rule no. 3.`,
      ], preOrdered: [
        `**The four rooms, straight laying:** 40 boxes.`,
        `**The same, diagonal laying:** 41 boxes.`,
        `**A room of 4 × 3.6 m:** 11 boxes, and not 12.`,
        `**A room of 4.1 × 3.2 m:** 11 boxes.`,
        `**A room of 2.4 × 1.8 m:** 4 boxes.`,
        `**“4,1” then “4.1”:** the same result, 11 boxes.`,
        `**“٤٫١” and “٣٫٢”:** the same result again, 11 boxes.`,
        `**“49 m²”, four rooms, without the sizes:** from 34 to 45 boxes.`,
        `**A bedroom of 300 m²:** no number, and a request to check.`,
        `**An empty field:** no number, and the question stays on the screen.`,
      ], after: [
        `**Every new rule goes through the ten cases before it goes live.** If a number changes, somebody says: “yes, that is intended”. With the boxes of 7 tiles, the first case goes from 40 to 44, and the test sheet changes on the same day as the rule.`,
        `Add a case every time a real quote surprises everybody. Those are the best ones.`,
      ] },
      { heading: 'Where does the calculation run: on their side, or on yours?', body: [
        `The calculation can run in the browser, on the visitor’s phone, or on your server. The difference comes down to two things: speed, and who can read the rule.`,
      ], list: [
        `**In the browser.** The result moves at once, even on a weak network, once the page has loaded. In return, any curious person can read the rule in the code of the page.`,
        `**On the server.** The rule stays with you. A single version serves the website, the app and the counter. In return, every calculation needs a round trip, and nothing answers offline.`,
        `**Both.** A rough figure in the browser, then the official result from the server. In that case, check that the two give the same number: it is the opening scene, moved into the code.`,
      ], after: [
        `**Our advice: a public rule in the browser, a private rule on the server.** There is nothing secret about the area of a floor. A table of discounts is another matter.`,
        `Even on a server, a patient person can work out a rule by trying many values. Limit the number of attempts, and do not put in a public calculator what you would not say at the counter.`,
      ] },
      { heading: 'You already have a website: how to add it', body: [
        `There is no need to rebuild the website. Two ways to do it, depending on who manages it.`,
      ], preOrdered: [
        `**A page of your website.** The calculator is written with the same tools as the rest. Same address, same menu, same visit statistics. It is the easier choice to maintain, if you have access to the code.`,
        `**A frame inserted in the page (an iframe).** The calculator lives at another address, and your page opens a window onto it. Useful when the website is hard to change. Plan for the height, which varies with the questions, and for the language.`,
      ], after: [
        `With a frame, the two windows talk to each other to pass on the height or the request. Mozilla’s documentation is firm on this point: always verify the identity of the sender of a message, by its origin, and always specify an exact target ([the page](${L.message})). Pass that sentence on to your developer.`,
        `**Plan too for the case where the frame does not open:** a table of three lines and a way to write to you, visible on the page itself.`,
      ] },
      { heading: 'A page that Google can understand', body: [
        `A calculator on its own is an almost empty page: some fields, a button. Google explains that it processes JavaScript pages in three phases, crawling, rendering and indexing. It adds that preparing the page on the server is still a good idea, because not all bots can run JavaScript ([the page](${L.google})).`,
        `**So write the calculation in text around the calculator,** with a small ready-made table. For a single room, straight laying, with our constructed rule:`,
      ], list: [
        `**10 m²:** 8 boxes.`,
        `**12 m²:** 10 boxes.`,
        `**15 m²:** 12 boxes.`,
        `**20 m²:** 16 boxes.`,
        `**30 m²:** 23 boxes.`,
      ], after: [
        `This table also helps the visitor in a hurry, the one who prints, and the one whose phone does not start the calculator. **Add the rule in three sentences, the assumptions and the date.** That is what an assistant or a search engine can quote correctly.`,
        `A clear address and a title that says “calculate the number of boxes of tiles” are worth more than “tool”. Nobody can promise a ranking.`,
      ] },
      { heading: 'Never a name in the page address', body: [
        `A link that reopens the calculator carries the answers in the address, or a code. It is convenient. It is also a place where personal data leaks out.`,
      ], list: [
        `**In the address, fine:** the sizes, the tile, the laying, the number of the rule.`,
        `**In the address, never:** a name, a telephone number, an email address, a home address.`,
        `**For a request that has been sent:** a long code drawn at random, which says nothing and cannot be guessed.`,
      ], after: [
        `Google Analytics records the address and the title of every page viewed. Its help page says that the path and the parameters of the address must be free of personally identifiable information ([the page](${L.adresse})). Addresses also end up in the browser history and in the screenshots people send each other.`,
        `**For a health, credit or insurance calculator, be stricter:** some answers are sensitive without any name. Ask a lawyer what may be kept.`,
      ] },
      { heading: 'On a phone, with a weak network', body: [
        `Picture the visitor in the room to be tiled, a tape measure in one hand, the phone in the other. That is where your calculator is used.`,
      ], preOrdered: [
        `**The page loads once, then calculates offline.** A public rule in the browser makes that possible.`,
        `**The answers stay on the phone.** A dropped connection or an incoming call does not erase them.`,
        `**The request waits.** Offline, the website writes “not sent yet”, keeps the message, and offers to try again.`,
        `**Large keys, one field at a time on the screen,** and the result visible without closing the keyboard.`,
        `**Light images.** Two drawings for the laying, not a gallery.`,
      ], after: [
        `**Responsiveness can be measured.** The INP metric observes the delay between a tap and the visible response. Google’s guide rates an INP of 200 milliseconds or less as good, and an INP above 500 as poor ([the page](${L.inp})). A calculator that recalculates everything at each digit typed can exceed that threshold on an old phone: try it on the oldest one in the office.`,
        `The rest of the subject is in [a slow application and a weak network](${L.lent}).`,
      ] },
      { heading: 'The result changes: it still has to be heard', body: [
        `A blind or partially sighted person fills in the fields with a screen reader. The number changes higher up on the page, without reloading. If nothing announces it, they do not know.`,
      ], list: [
        `**Announce the result.** Criterion 4.1.3 of WCAG 2.2 deals with status messages: assistive technologies must be able to present them without the focus moving ([the page](${L.statut})).`,
        `**Announce the whole sentence.** “40 boxes, between 36 and 44”, and not “40”.`,
        `**Announce once the typing is finished,** not at each digit.`,
        `**Write the error next to the field,** with the way to correct it.`,
        `**Say nothing by colour alone.** A red or green range needs a word.`,
      ], after: [
        `The test method is in [the page on accessibility](${L.acces}). Start with a five-minute trial: fill in your calculator without a mouse, with the keyboard only.`,
      ] },
      { heading: 'Three languages, two decimal marks', body: [
        `In French, people write 48,88. In English, 48.88. In Arabic, the page runs from right to left, and numbers keep their own reading direction.`,
      ], preOrdered: [
        `**Accept everything when it is typed,** comma, point, Arabic or Latin digits, and display according to the language.`,
        `**Beware of “1.500”.** One thousand five hundred, or one and a half? If there is a doubt, the website asks.`,
        `**Units are translated,** and stay attached to the right number.`,
        `**The sentence of the result is written three times.** The plural of “box” does not follow the same rules in Arabic.`,
        `**The link keeps the language,** and the sales team reads the request in their own, with the original text.`,
      ], after: [
        `The detail of the layout is in [building in Arabic and in French](${L.arfr}). **The rule has no language: one for all three.** Three calculators translated separately will end up giving three numbers.`,
      ] },
      { heading: 'Price calculator: can an amount be shown?', body: [
        `Yes, with more caution than for a quantity. A number of boxes can be checked with a tape measure. A price changes with the supplier, the season, the access and somebody’s decision.`,
      ], list: [
        `**Show the quantity first,** then the amount that follows from it. The visitor understands where it comes from.`,
        `**Separate what you control:** your product, yes. Laying by somebody else, no.`,
        `**Say what is included,** and whether taxes are. Have the exact wording checked by a lawyer or an accountant.`,
        `**Date the price list.** A calculator that keeps last year’s prices does more harm than a page without prices.`,
        `**If you do not want to show a price,** give the quantity and say it frankly: “the price depends on the floor and the date, we write it in the quote”.`,
      ], after: [
        `What a displayed price commits you to is a question for a lawyer. This page states no rule on that point.`,
      ] },
      { heading: 'Loan calculator: the rule comes from the institution', body: [
        `A loan calculator interests a bank, a seller who offers payment in instalments, or a startup. It touches people’s money: the number displayed weighs more than a box.`,
      ], list: [
        `**The questions:** the purpose, the amount wanted, the duration, the contribution, the situation. Each with “I don’t know”.`,
        `**What stays a range or an example:** everything that depends on the review of the application. The calculator never says “accepted”.`,
        `**Who approves the rule:** the institution that grants the credit, in writing, with a date. Nobody else can invent it.`,
        `**The wording to display:** to be confirmed with the institution’s legal department, before going live.`,
      ], after: [
        `We give no rate, no calculation and no financial advice here.`,
      ] },
      { heading: 'Insurance calculator: few questions, many cases', body: [
        `An insurer or a broker receives the same question as the shop: “how much is it?”. The answer depends on cover, exclusions and an examination.`,
      ], list: [
        `**The questions:** what is being insured, how it is used, the period, the cover wanted. A question about health or about a past claim calls for particular care.`,
        `**What stays a range:** the amount, as long as nobody has studied the request.`,
        `**What is written plainly:** what is not covered, with as much room as the rest.`,
        `**Who approves:** the insurer for the rule, its legal department for the wording.`,
      ], after: [
        `What follows, from the contract to the renewal date, is in [the software of an insurance broker](${L.courtier}). Nothing here is insurance advice.`,
      ] },
      { heading: 'Solar panel calculator: estimating without seeing the roof', body: [
        `Here, the result depends on what the visitor does not see: the orientation, the shade, the state of the roof. It is the mixed case, a rough figure and then a visit.`,
      ], list: [
        `**The questions:** the municipality, the type of roof, the free area, what is to be powered, the need when the grid is down.`,
        `**What stays a range:** the production and the number of panels. The shade of one building can change everything.`,
        `**What is better asked for as a photo:** the roof and the electrical panel, to attach to the request.`,
        `**Who approves:** the person who sizes the installations in your company, with their jobs replayed as above.`,
      ], after: [
        `The full path, from the quote to the monitoring, is in [the software of a solar installer](${L.solaire}). We publish no yield and no expected saving here.`,
      ] },
      { heading: 'AI collects the answers, the rule calculates', body: [
        `Somebody writes: “two bedrooms and a hallway, I am laying them diagonally”. An AI model can turn that sentence into answers. It is useful, on one condition: **the calculation stays with the rule.**`,
      ], preOrdered: [
        `**The visitor speaks or writes,** in French, in Arabic or in darija.`,
        `**The AI proposes the answers it found:** three rooms, diagonal laying, sizes unknown, tile unknown.`,
        `**The visitor sees them and corrects them** before any calculation.`,
        `**The AI asks for what is missing,** one thing at a time: “what is the size of the first bedroom?”`,
        `**The written rule does the calculation,** the same one as on the website.`,
        `**The AI explains the result** with the assumptions, without changing the number.`,
      ], after: [
        `The technical name is tool use. Anthropic’s documentation describes the mechanism: the model returns a structured call, and your application runs it. It also warns that, when a piece of information is missing, a model may infer a value instead of asking for it ([the page](${L.outils})). **That is exactly the risk to test: an invented bedroom size.**`,
        `**Three things are forbidden:** calculating by itself, inventing a size, promising a price. Measure the rest with your own sentences, darija included, as in [measuring whether an AI works](${L.mesure}).`,
        `To reply in a messaging app, see [the AI agent on WhatsApp](${L.whatsapp}); for questions about your documents, [the company chatbot](${L.chatbot}); and for the rest, [our AI systems](${L.ai}).`,
      ] },
      { heading: 'What should be measured once the calculator is online?', body: [
        `Four measures are enough. None of them needs a name.`,
      ], preOrdered: [
        `**The question where people stop.** If they leave the page at “area of a box”, the question is badly put, or unnecessary.`,
        `**The “I don’t know” answers, question by question.** A large number means that visitors do not have the information at home. Change the question.`,
        `**The results outside the limits.** Repeated bedrooms of 300 m² point to a problem with the unit.`,
        `**The gap between the estimate and the real quote.** It is the most useful measure, and the only one your statistics tool does not know. It requires writing the number of the estimate on the quote.`,
      ], after: [
        `**Once a quarter, replay the last twenty quotes** as above. If the gaps all go the same way, the rule has aged.`,
      ] },
      { heading: 'Nine mistakes to avoid', body: [
        `Go through this list in front of your mock-up.`,
      ], list: [
        `**A mandatory telephone number** before showing anything at all.`,
        `**A result hidden** behind “an adviser will contact you”.`,
        `**Precision to the unit** when the answers are approximate.`,
        `**A rule that only one person knows,** and that goes on leave with them.`,
        `**Last year’s rule,** still online, without a date.`,
        `**Two calculations,** one for the website and one for the counter.`,
        `**A silent assumption.** The website counted straight laying and did not say so.`,
        `**Ten questions,** six of which change nothing in the result.`,
        `**An “error” message** that does not say what to correct.`,
      ], after: [
        `A quick trial: give the same case to the website, to the counter and to the person who sells by telephone. **Three identical answers, or three conversations to have.**`,
      ] },
      { heading: 'Form tool, website module or custom software?', body: [
        `Three honest cases. No product is named.`,
      ], preOrdered: [
        `**A form tool that can calculate.** One multiplication, two questions, few requests. Check three things: the rounding you want, Arabic, and the content of the message received.`,
        `**A module of your website.** Your website is built on a system that offers some, and your rule fits into its boxes. Check who updates it, and whether you can export the answers.`,
        `**Custom software.** Your rule has exceptions, it must also serve the counter, stay private, keep its versions, or talk to software you already have.`,
      ], after: [
        `**The same trial for all three:** enter the four rooms of the example and expect 40. Then change the area of a box, and reopen the old link. You will soon know where you stand.`,
        `To build, see [software development](${L.soft}) and [mobile applications](${L.mobile}).`,
      ] },
      { heading: 'The first version: one product, four questions, one rule', body: [
        `Do not put the whole catalogue online. Take the product people ask you about most.`,
      ], preOrdered: [
        `**Write the rule on one page,** with the person at the counter.`,
        `**Calculate ten cases by hand.**`,
        `**Choose four questions at most,** with the exercise of the clips.`,
        `**Draw the result screen on paper,** from the empty template.`,
        `**Try it with five people** who do not work for you. Watch, without helping.`,
        `**Replay twenty past jobs** and set the range.`,
        `**Go live,** with the request reaching a named person.`,
        `**Compare the first quotes with the estimates,** then correct the rule.`,
      ], after: [
        `Steps 1 to 6 are done without writing a line of code. **If they are difficult, the calculator would have been too:** it is better to find out on paper.`,
      ] },
      { heading: 'If the calculator is your product', body: [
        `For a startup, the calculator does not lead to a product: it is the product. Four points change.`,
      ], list: [
        `**The rule comes from elsewhere.** Every client company has its own. It needs a screen where it writes the rule, dates it and tries it, without calling you.`,
        `**So do the test cases.** Every client has its ten cases, and can publish a rule only if they pass.`,
        `**The data of one client is never visible to another.**`,
        `**Say who is speaking.** If you compare offers, write where the rules come from, how old they are, and who pays you.`,
      ], after: [
        `Start with a single client company and a single trade. To see who builds this kind of product in Algeria, look at [SaaS development](${L.saas}).`,
      ] },
      { heading: 'Twelve situations: what the visitor sees, what the company receives', body: [
        `To be filled in with your team before building. Each line gives the situation, then both sides.`,
      ], preOrdered: [
        `**Unknown size.** The visitor: a wider range, and the reason. The company: “sizes to be taken”.`,
        `**Enormous size.** The visitor: “300 m² for a bedroom? Check the unit”. The company: nothing, unless they confirm.`,
        `**Comma or point.** The visitor: the same result. The company: a clean number.`,
        `**Connection lost while sending.** The visitor: “not sent yet”, and their answers kept. The company: a single request, later.`,
        `**Back button.** The visitor: their answers intact. The company: nothing new.`,
        `**Link reopened three weeks later.** The visitor: the old number, then the new one and the reason. The company: both rules, with their dates.`,
        `**Rule changed while they were typing.** The visitor: the result of the rule open at the start, with its date. The company: a warning if the new rule gives another number.`,
        `**Two tabs.** The visitor: two separate estimates, each with its link. The company: the one that was sent.`,
        `**Arabic digits.** The visitor: “٤٫١” is accepted. The company: 4.1.`,
        `**Result outside what you sell.** The visitor: “we do not do this”, or an appointment. The company: the request, marked outside the catalogue, if the visitor sends it.`,
        `**Request for a call.** The visitor: what will happen, and by whom. The company: the result before their eyes before calling.`,
        `**Somebody tries a hundred values to work out the rule.** They see a limit, stated calmly. The company: an alert, without blocking the others.`,
      ], after: [
        `**A line without an answer on the company side is a request that will be lost.**`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `“The calculator will be simple and precise” cannot be checked. These sentences can.`,
      ], preOrdered: [
        `**The rule is written in plain language, on one page, with a number and a date.**`,
        `**The website and the counter use the same calculation and give the same number.**`,
        `**The place of the rounding is written: per room, upwards.**`,
        `**Every question accepts “I don’t know” and shows the assumption chosen.**`,
        `**4,1 and 4.1 and ٤٫١ give the same result.**`,
        `**The result is shown without a name, a number or an email address.**`,
        `**The result shows the range, the assumptions, what is not counted, the date and the rule.**`,
        `**A reopened estimate first shows the number of the first day, then what has changed.**`,
        `**No personal data appears in the address of the page.**`,
        `**A request that is sent contains all the answers, and arrives only once.**`,
        `**The ten test cases pass before any rule goes live.**`,
        `**Somebody in the company can change a value and its date, without changing the code.**`,
      ], after: [
        `The rest of the document is in [the specification of a website](${L.cahier}). On delivery day, go through the twelve sentences and the ten cases with [an acceptance test sheet already filled in](${L.recette}).`,
      ] },
      { heading: 'Ten terms for the technical reader', body: [
        `One sentence per term, to follow the meeting.`,
      ], list: [
        `**Rule engine.** The part that applies the written rule, kept separate from the screens.`,
        `**Validation.** The check of an answer before the calculation: unit, limits, format.`,
        `**Rounding.** The move to a whole number, with a direction and a place.`,
        `**Version.** The number of a rule, valid from one date to another.`,
        `**Idempotent request.** A request sent twice and recorded once.`,
        `**Webhook.** An automatic message that tells another program that a request has arrived.`,
        `**Iframe.** A frame that shows one page inside another.`,
        `**Server-side.** What runs on your side, and that the browser does not see.`,
        `**Analytics event.** A line that notes “question 3 answered”, without saying by whom.`,
        `**Tool use.** An AI that asks your program to do the calculation, instead of doing it itself.`,
      ] },
      { heading: 'The best companies to create an online calculator in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date it was read. **They did not check experience with calculators.** Here is where to look, then what to ask.`,
      ], list: [
        `**A calculator in a website:** the [web agencies in Algeria](${L.web}) and the list of [website creation agencies](${L.sites}) with delivered sites to visit.`,
        `**A calculator in an app:** the [application development companies](${L.apps}).`,
        `**A rule shared by the website and the counter:** [custom software development](${L.sm}).`,
      ], after: [
        `Then six questions, for all of them, ours included. **Look above all at whether you are shown something.**`,
      ], ordered: [
        `**“Show me what becomes of the result when the rule changes.”**`,
        `**“Where do you round, and where is it written?”**`,
        `**“Type 4,1, then 4.1, then ٤٫١. What happens?”**`,
        `**“What does my team receive when somebody sends their request?”**`,
        `**“Who can change a value, and how are the test cases replayed?”**`,
        `**“Cut the connection at the moment of sending. What does the visitor see?”**`,
      ] },
      { heading: 'Symloop, and two calculators to try', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**On this subject, the best thing is to try.** Our website publishes two free online calculators, which run in your browser: [checking a RIB](${L.banques}), the Algerian bank account number, and [the number of working days between two dates in 2027](${L.feries}). Look at what they ask, and at what they say about their limits.`,
      ], list: [
        `**A written scope before starting.** Your twelve sentences and your ten test cases can go into it.`,
        `**A demo every two weeks.** Ask to see a change of rule and an old link reopened.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Bring your Excel sheet and three real quotes to the first conversation. See [software development](${L.soft}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the online calculator', faq: [
        { q: 'How do I create an online calculator?', a: `Write the rule on one page, calculate ten cases by hand, keep the three or four questions that narrow the answer, draw the result screen, then replay twenty past cases to set the range. Development comes after, and uses the same rule for the website and the counter.` },
        { q: 'Can a calculator be made with Excel?', a: `Yes, for internal use or to prepare the rule. For visitors, a sheet sent around gets copied, grows old and opens badly on a phone. Use Excel to write and try the rule, then put that rule in a page.` },
        { q: 'Should visitors have to leave a telephone number?', a: `We advise against it. Show the result, then offer to send it with a question. In our constructed example, a request sent after the result contains 9 facts out of 9, against 2 when the number is asked for first.` },
        { q: 'Is a range better than an exact number?', a: `A range, with a recommended number inside it, as long as answers are approximate or the job can bring surprises. Its width comes from your past cases replayed. A single number suits a rule that is exact and answers that can be checked.` },
        { q: 'How many questions should a calculator ask?', a: `As many as there are answers that really change the result. In the constructed example, two questions out of seven bring the gap from 23 boxes to 4. Start with four at most, and offer more detail afterwards.` },
        { q: 'Is the result of a calculator a quote?', a: `Present it as an estimate and write so on the screen, with the date, the assumptions and what is not counted. What a displayed number commits you to is a legal question: put it to a lawyer before going live.` },
        { q: 'Can it be added to an existing website?', a: `Yes, as a page of the website or as a frame inserted in a page. The page is easier to maintain if you have access to the code. With a frame, you have to handle the height, the language and the verification of the messages exchanged.` },
        { q: 'Can the calculation stay private?', a: `Yes, if it runs on your server. In the browser, a curious person can read the rule. Even on the server side, limit repeated attempts, and do not put online what you would not say at the counter.` },
        { q: 'Does a calculator work on a phone with a weak network?', a: `It can, if the page is light and the rule is in the browser: once loaded, it calculates offline. The request is kept and sent later, with a clear message. Try it in airplane mode.` },
        { q: 'Can AI do the calculation?', a: `It must not. It can turn a sentence into answers, ask for what is missing and explain the result. The calculation stays a written and tested rule, called by the AI. Check above all that it does not invent a missing size.` },
        { q: 'How do I know that the calculator is right?', a: `With ten cases whose answer is calculated by hand, replayed at every change of rule, and with the gap between the estimates and the real quotes. If all the gaps go the same way, the rule needs reviewing.` },
        { q: 'Can the same calculator serve the shop?', a: `Yes, and that is the aim. The counter team opens the visitor’s link or calculates again with the same rule. It can have extra fields, provided that the calculation stays shared.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A calculator is a promise made when nobody from your company is there to explain it.' },
      { after: 12, text: 'A bare number means calling back to ask for everything again.' },
      { after: 15, text: 'A link that comes back first gives the same number, then says what has changed.' },
    ],
    cta: { eyebrow: 'Your first rule', title: 'Which number does your website give, and which number does your counter give?', body: 'Send us a single calculation: the Excel sheet, three real cases and the question you are asked most. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.config, kind: 'Made to measure', name: 'The product configurator for the sales team' },
      { href: L.formulaire, kind: 'Requests', name: 'Making an online form' },
      { href: L.devis, kind: 'Quotes', name: 'From quote to invoice, without retyping' },
      { href: L.excel, kind: 'Excel', name: 'Turning an Excel file into an application' },
      { href: L.landing, kind: 'Page', name: 'Creating a landing page' },
      { href: L.banques, kind: 'To try', name: 'Checking a RIB, list of banks' },
    ] },
  },
  ar: {
    kind: 'محلات، ومركّبون، وتأمين، وقروض، وتكوين، وشركات ناشئة · الحاسبة على موقعكم · الجزائر · 2027',
    title: 'إنشاء حاسبة أونلاين لموقعك في الجزائر (2027): أسئلة قليلة، ومجال يصمد، وطلب كامل',
    dek: 'يقول موقعك 37 علبة، ويقول البائع في المحل 40. لم يخطئ أحد في الحساب. إليك كيف تُكتب حاسبة تبقى نتيجتها صحيحة يوم عرض السعر الحقيقي.',
    publishedAt: 'ديسمبر 2026', readTime: '38 دقيقة قراءة', author: 'Symloop', about: ['إنشاء حاسبة أونلاين', 'حاسبة عرض السعر', 'حاسبة الأسعار', 'حاسبة لموقع إلكتروني', 'حاسبة على Excel', 'حاسبة القرض', 'حاسبة الألواح الشمسية', 'طلب عرض سعر'],
    intro: [
      `**إنشاء حاسبة أونلاين مفيدة يعني طرح أسئلة قليلة، وإعطاء مجال يمكن الالتزام به مع ذكر ما افترضته الحاسبة، ثم إرسال طلب كامل إلى البائع بدل رقم هاتف وحده.** الحساب هو الجزء الصغير من العمل: فالأسئلة والتقريب وصياغة النتيجة وما يُحفظ هي التي تقرّر هل يبقى الرقم صحيحاً يوم عرض السعر الحقيقي.`,
      `هذه الصفحة لكل شركة يتلقى موقعها رسائل «بكم؟»: البلاط، والدهان، والألواح الشمسية، والنوافذ، والتأمين، والقروض، والتكوين، والنقل، والمناسبات. وهي أيضاً لشركة ناشئة تكون الحاسبة نفسها منتجها. لا تحتاج إلى معرفة البرمجة. يكفي أن تعرف طريقة حسابك، حتى لو كانت اليوم في ملف Excel لا يتقنه إلا شخص واحد. ويسمّي بعضهم الحاسبة «محاكي»، وسنكتب هنا «الحاسبة» دائماً.`,
      `**كل الأمثلة تعدّ علب البلاط والأمتار المربعة، ولا تذكر المال أبداً.** والطريقة نفسها تصلح لعرض السعر.`,
      `**توضيح يصلح للصفحة كلها.** المحل، والغرف الأربع، وزيادة 10% للقص، والورشات العشرون، والمعلومات التسع، والأسئلة الثمانية عند البائع، وكل أرقامها أمثلة مركّبة، وليست قياسات ولا نصائح في التبليط. أما الصفحات الرسمية المذكورة فقد قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: '37 علبة على الشاشة، و40 في المحل', body: [
        `المشهد مركّب للمثال. يضع محل للبلاط حاسبة على موقعه. يكتب زائر يجدّد أربع غرف «49 م²»، فيقرأ: «37 علبة». يستعير شاحنة صغيرة ويتوجه إلى المحل.`,
        `يسأله البائع عن قياسات كل غرفة، ثم يحسب ويقول: «40 علبة».`,
        `يُظهر الزائر هاتفه، ويُظهر البائع ورقته. والحسابان صحيحان.`,
      ], after: [
        `قرّب الموقع المجموع إلى أقرب عدد. أما المحل فيقرّب إلى الأعلى، غرفة بغرفة، لأن القطعة المقصوصة في غرفة لا تُستعمل، حسب قاعدته، في غرفة أخرى. **هما قاعدتان، وليس بينهما خطأ.**`,
        `لا يتذكر الزائر هذا. يتذكر أن الشركة لا تتفق مع موقعها. **الحاسبة وعد يُقدَّم حين لا يكون أحد من شركتك حاضراً ليشرحه.** ومن هذه الجملة تنطلق الصفحة كلها.`,
      ] },
      { heading: 'الجواب القصير، في ثماني أفكار', body: [
        `احتفظ بهذه الجمل الثماني بجانبك. لكل واحدة قسمها في الصفحة.`,
      ], list: [
        `**لا يُطرح السؤال إلا إذا ضيّق الجواب.** وما بقي يأتي لاحقاً، أو لا يأتي.`,
        `**«لا أعرف» جواب.** يؤدي إلى افتراض، والافتراض يُقرأ على الشاشة.`,
        `**مجال يصمد خير من رقم دقيق لا يصمد.**`,
        `**التقريب قرار أهل المهنة،** وليس تفصيلاً يخص المطوّر.`,
        `**قاعدة واحدة، تُكتب مرة واحدة،** ويستعملها الموقع والمحل وفريق البيع.`,
        `**تظهر النتيجة قبل طلب رقم الهاتف.** ثم يقرّر الزائر.`,
        `**النتيجة المحفوظة تذكر القاعدة التي حُسبت بها،** واليوم.`,
        `**يمكن للذكاء الاصطناعي أن يجمع الإجابات بالكلام العادي.** أما الحساب فتقوم به قاعدة مكتوبة.`,
      ], after: [
        `للمواضيع القريبة صفحاتها، ولا نكرّرها هنا. لاستقبال الطلبات دون تكرار ولا رسائل مزعجة: [إنشاء استمارة أونلاين](${L.formulaire}). ولبناء الصفحة التي تستقبل النقرة: [صفحة الهبوط](${L.landing}). وللانتقال من عرض السعر المقبول إلى الفاتورة: [من عرض السعر إلى الفاتورة](${L.devis}).`,
      ] },
      { heading: 'جدول أم حاسبة أم زيارة: أي أداة تحتاج؟', body: [
        `الحاسبة ليست دائماً الجواب المناسب. هذه ثلاث حالات، بصراحة.`,
      ], preOrdered: [
        `**يكفي جدول في الصفحة.** سؤال واحد فقط يغيّر النتيجة، وعدد الأسطر أقل من عشرة. جملة «لغرفة من 12 م²: 10 علب» تُقرأ دون كتابة أي شيء، وتُطبع، ويُعثر عليها في Google.`,
        `**الحاسبة مبرَّرة.** تجتمع إجابتان إلى خمس إجابات، يعرف الزائر كل واحدة منها وهو في بيته، ويتبع الحساب قاعدة يمكنك كتابتها.`,
        `**لا بد من زيارة أو اتصال.** تتوقف النتيجة على ما يجب أن يُرى: جدار رطب، أو سطح، أو مدخل، أو حالة صحية، أو ملف. قل ذلك واقترح موعداً. الحاسبة التي تتجاهل هذا تعطي رقماً سيضطر أحد إلى نفيه.`,
      ], after: [
        `**حاسبة أم أداة تهيئة المنتج؟** في [أداة التهيئة](${L.config}) يحدّد شخص من الشركة منتجاً دقيقاً بخياراته. أما هنا فزائر لا تعرفه يقدّر وحده، ولا يعرف إلا القليل.`,
        `يمكن أن تجتمع الحالات الثلاث في صفحة واحدة: الجدول في الأعلى، والحاسبة تحته، والموعد حين تتجاوز النتيجة ما يمكن تقديره عن بُعد.`,
      ] },
      { heading: 'أي أسئلة تستحق أن تُطرح؟ التي تضيّق الجواب', body: [
        `كتب الزائر «49 م²» من ذاكرته. هذه سبعة أسئلة يمكن للمحل أن يضيفها. وما دام السؤال لم يُطرح، فعلى الحاسبة أن تفترض شيئاً. وهذا ما تفترضه في مثالنا المركّب:`,
      ], list: [
        `**المساحة الدقيقة:** بين 44 و54 م²، لأن الرقم 49 تقدير.`,
        `**عدد الغرف:** بين ثلاث وخمس. كل غرفة تُقرَّب قد تضيف علبة.`,
        `**قياس البلاطة:** تغطي العلبة 1.28 أو 1.44 م² حسب النوع.`,
        `**التركيب:** زيادة 10% للتركيب المستقيم، و15% للتركيب المائل. هذه قاعدة اخترعناها لهذا المحل.`,
        `**الوزرة المقصوصة من البلاط نفسه، أي الشريط السفلي للجدار:** لا زيادة، أو زيادة 9%.`,
        `**إرجاع العلب المغلقة، واللون:** لا أثر لهما على العدد.`,
        `**اطرح سؤالاً، ثم آخر،** وانظر كيف يقترب المشبكان النحاسيان.`,
      ], visual: 'questions', after: [
        `دون أي سؤال، تمتد النتيجة من 34 إلى 57 علبة: الفارق 23 علبة. قياسات الغرف وحدها تجعلها بين 40 و49. أضف قياس البلاطة: من 40 إلى 44. ثم الوزرة: من 40 إلى 41. ثم التركيب: 40.`,
        `**سؤالان من أصل سبعة يقومان بمعظم العمل:** ينزل الفارق من 23 علبة إلى أربع علب. وبالمقابل، إذا طُرحت كل الأسئلة ما عدا القياسات، بقي فارق قدره 11 علبة.`,
        `**اللون لا يغيّر شيئاً في العدد.** مكانه في الطلبية. وإرجاع العلب لا يغيّر الحساب أيضاً، بل جملة واحدة قد تساعد الزائر على أخذ علبة إضافية. أما عدد الغرف فيصبح بلا فائدة حين تُعرف قياساتها.`,
        `قم بهذا التمرين مع أسئلتك، على ورقة. لكل سؤال: ماذا نفترض إذا لم يُجب أحد، وكم تتغيّر النتيجة؟ السؤال الذي لا يغيّر شيئاً يخرج من الحاسبة.`,
      ] },
      { heading: 'سؤال واحد في كل مرة، أم كل الأسئلة في صفحة؟', body: [
        `لكل خيار حجته. يتوقف الاختيار على عدد الأسئلة وعلى طريقة الإجابة عنها.`,
      ], preOrdered: [
        `**سؤال في كل شاشة.** يترك مكاناً لصورة وشرح. يناسب الهاتف والأسئلة التي يكتشفها الزائر. لكنه يتطلب لمسات أكثر، ويجعل المقارنة أبطأ.`,
        `**كل شيء في صفحة واحدة.** يرى الزائر ما سيُطلب منه، وتتغيّر النتيجة أمامه حين يغيّر إجابة. هذا هو الاختيار المناسب لسؤالين إلى أربعة أسئلة قصيرة، ولمن يريد تجربة حالات عدة.`,
        `**مزيج.** السؤالان المهمان، ثم النتيجة، ثم زر «مزيد من الدقة» لما بقي. ويضيق المجال مع كل تفصيل.`,
      ], after: [
        `ينصح نظام التصميم الخاص بالحكومة البريطانية بالبدء بسؤال واحد في كل صفحة. ويطلب أيضاً رابطاً للرجوع، والسماح بالإجابة «لا أعرف» حين تكون إجابة مقبولة ([الصفحة](${L.govq})). صفحاته موجّهة لإجراءات عمومية: خذ منها طريقة التفكير، لا الشكل.`,
        `**في محلنا، المزيج هو الأفضل:** القياسات والبلاطة أولاً، ثم نتيجة، ثم التركيب والوزرة.`,
      ] },
      { heading: 'كيف يُكتب سؤال يُفهم دون بائع', body: [
        `في المحل، يعيد البائع صياغة السؤال. أما في الموقع فلا أحد يشرحه. تسع نقاط للتحقق.`,
      ], preOrdered: [
        `**كلمات الزائر.** «هل ستركّب البلاط مستقيماً أم مائلاً؟» مع رسمين صغيرين، وليس «نمط التبليط».`,
        `**الوحدة مكتوبة بجانب الخانة.** «الطول بالمتر». سيكتب أحدهم 410 وهو يفكّر بالسنتيمتر.`,
        `**«لا أعرف» موجودة دائماً،** وتقول ما يترتب عليها: «نحسب تركيباً مستقيماً؛ والمائل يحتاج إلى أكثر بقليل».`,
        `**الفاصلة والنقطة مقبولتان.** 4,1 و4.1 تعطيان الغرفة نفسها. وكذلك الأرقام ٤٫١.`,
        `**لوحة المفاتيح المناسبة تُفتح على الهاتف.** الخاصية inputmode بقيمة decimal تعرض الأرقام والفاصل العشري المستعمل في لغة الزائر ([الصفحة](${L.clavier})). وتوضّح الصفحة نفسها أنها لا تتحقق من شيء: فالتحقق يبقى مطلوباً كتابته.`,
        `**الحدود تشرح.** «300 م² لغرفة نوم؟ تحقق من الوحدة»، وليس «قيمة غير صحيحة».`,
        `**الصفر والخانة الفارغة ليسا سواء.** الخانة الفارغة تعني «لم تُجب بعد».`,
        `**الرجوع إلى الخلف يحفظ كل شيء.** بزر الصفحة وبزر المتصفح.`,
        `**لماذا نسأل،** في جملة قصيرة، حين يكون السؤال مفاجئاً.`,
      ], after: [
        `**اطلب من شخص خارج الشركة أن يقرأ أسئلتك بصوت عالٍ.** حيث يسأل «ماذا يعني هذا؟»، يجب إعادة كتابة الجملة.`,
      ] },
      { heading: 'أين يكون التقريب؟ شرح المشهد الأول', body: [
        `لنعد إلى الغرف الأربع. قياساتها 4.1 × 3.2، ثم 3.6 × 3.1، ثم 5.2 × 3.9، ثم 2.4 × 1.8 م. أي 13.12 + 11.16 + 20.28 + 4.32 = 48.88 م². تغطي العلبة 1.44 م²، وتضيف قاعدة المحل 10% للقص: المطلوب 53.77 م².`,
        `**اختر المكان الذي يحدث فيه التقريب.** تُسلَّم العلب للغرفة الأولى، ثم الثانية، إلى أن تنفد.`,
      ], visual: 'arrondi', after: [
        `**إلى الأقرب، على المجموع:** 37 علبة. تغطي 53.28 م²، وينقص 0.49. **إلى الأعلى، على المجموع:** 38 علبة، وهي كافية على الورق. **إلى الأعلى، غرفة بغرفة:** 11 + 9 + 16 + 4 = 40 علبة.`,
        `مع 38 علبة، المساحة الكلية مغطاة، لكن الغرفة الرابعة ما زالت تنتظر علبتين، إذا رفضنا أن نستعمل فيها بقايا القص من الغرف الثلاث الأخرى. **من على حق؟ من يركّب البلاط.** فالسؤال ليس سؤال برمجة.`,
        `انظر أيضاً إلى الغرفة الأولى: تحتاج إلى 10.02 علبة، وتعطيها القاعدة 11. في المحل، يمكن للبائع أن يقرّر أن 10 تكفي. أما الحاسبة فتطبّق القاعدة. وإذا استطاعت أن تقول «هذه الغرفة تتجاوز 10 علب بقليل جداً»، فقد أفادت الزائر حقاً.`,
        `**اكتب إذن قاعدة التقريب كاملة،** مع مكانها: لكل غرفة، أو لكل طابق، أو لكل طلبية. هي أقصر سطر في قاعدتك، وهي التي أرسلت الشاحنة بلا فائدة.`,
      ] },
      { heading: 'العلبة الزائدة التي تأتي من الحاسوب', body: [
        `فخ خفي، بلّغه لمن يطوّر الحاسبة. يحفظ الحاسوب الأعداد العشرية بتقريب ضئيل جداً. وتبيّن وثائق Mozilla ذلك: 0.1 + 0.2 لا يساوي 0.3 بالضبط ([الصفحة](${L.epsilon})).`,
        `خذ غرفة قياسها 4 × 3.6 م مع قاعدتنا. على الورق: 14.4 م²، ثم 15.84 م² مع زيادة 10%، أي 11 علبة بالضبط. وفي JavaScript، يعطي الحساب نفسه بالأعداد العشرية 11.000000000000002. فيُقرَّب إلى الأعلى، ويعرض الموقع 12 علبة.`,
      ], after: [
        `**العلاج: الحساب بأعداد صحيحة.** 400 × 360 = 144000 سنتيمتر مربع، زائد 10%، مقسومة على 14400: الناتج 11 علبة. وقد تحققنا من الحسابين.`,
        `احتفظ بهذه الغرفة ضمن حالات الاختبار. لا تكلّف شيئاً، وتكشف خطأ لا تراه العين.`,
      ] },
      { heading: 'مجال يصمد، يُقاس على ورشاتك السابقة', body: [
        `حتى مع كل الإجابات، تحمل الورشة الحقيقية مفاجآت. فما عرض المجال؟ لا يُختار حسب الذوق. **خذ آخر عشرين ورشة لديك وأعد حسابها.**`,
        `هذه ورشات المحل، مركّبة للمثال. العدد الأول هو المحسوب، والثاني هو المستعمل فعلاً:`,
      ], list: [
        `**الورشات من الأولى إلى العاشرة:** 40 و40؛ 25 و25؛ 32 و32؛ 18 و18؛ 44 و42؛ 50 و52؛ 40 و42؛ 20 و21؛ 60 و63؛ 33 و36.`,
        `**الورشات من الحادية عشرة إلى العشرين:** 44 و40؛ 52 و57؛ 30 و33؛ 28 و32؛ 35 و40؛ 45 و54؛ 21 و26؛ 26 و34؛ 48 و63؛ 36 و48.`,
        `**حرّك الهامش المقبول من كل جهة،** وعُدّ الخرزات التي تبقى بين المشبكين.`,
      ], visual: 'largeur', after: [
        `دون مجال، تصيب الحاسبة تماماً في أربع ورشات من أصل 20. وبهامش 5%، في تسع ورشات. وبهامش 10%، في 13. وبهامش 15%، في 15. وبهامش 20%، في 16. وبهامش 25%، في 17.`,
        `**ثلاث ورشات تبقى خارج المجال حتى مع 25%، ولكل واحدة سبب:** غرفة كثيرة الزوايا، وغرفة أُضيفت أثناء العمل، وجدار قيس خطأً. لا يستوعبها أي مجال. أما الجملة فتفعل: «أضف علبة لكل غرفة لها أكثر من ست زوايا»، أو «قِس أطول جدار مرتين».`,
        `**المجال الواسع جداً لا يقول شيئاً.** «من 30 إلى 50 علبة» لا تساعد أحداً على اختيار شاحنة. اختر العرض مع فريق البيع والأرقام أمامكم، واكتب بجانبه ما يبقى خارجه.`,
        `تصف هذه الإعادة ورشاتك السابقة، ولا تضمن شيئاً للورشة القادمة. أعدها حين يتغيّر المنتج أو طريقة التركيب.`,
      ] },
      { heading: 'كتابة النتيجة: ستة عناصر في شاشة واحدة', body: [
        `الرقم وحده يُفهم خطأً بسهولة. هذا ما تحتويه شاشة نتيجة جيدة، بهذا الترتيب.`,
      ], preOrdered: [
        `**الجملة.** «احسب 40 علبة»، بفعل ووحدة.`,
        `**المجال.** «بين 36 و44، حسب القص في المكان».`,
        `**ما افترضته الحاسبة.** سطر لكل إجابة، المعطاة والمفترضة، دون خلط بينهما.`,
        `**ما لم يُحسب.** اللاصق، ومادة الفواصل، والتوصيل، والتركيب.`,
        `**ما لا تمثّله هذه النتيجة.** «هذه النتيجة تقدير، وليست عرض سعر». تحقق من مدى هذه الجملة مع محامٍ.`,
        `**التاريخ والقاعدة.** «حُسبت في 2 ديسمبر 2026، القاعدة رقم 3».`,
      ], after: [
        `**كل إجابة تُصحَّح من هذه الشاشة.** يلمس الزائر «تركيب مستقيم»، ويختار «مائل»، فيتغيّر الرقم دون البدء من جديد.`,
        `تجنّب الدقة الوهمية. «37.34 علبة» توحي بحساب جدي، ولا تطابق شيئاً يمكن شراؤه.`,
      ] },
      { heading: 'شاشة نتيجة مملوءة', body: [
        `هذه شاشة محلنا، مع الغرف الأربع في المثال.`,
      ], list: [
        `**تقديرك:** احسب 40 علبة، بين 36 و44 حسب القص في المكان.`,
        `**إجاباتك:** أربع غرف، 48.88 م² في المجموع؛ بلاطة 30 × 60 سم، والعلبة 1.44 م²؛ دون وزرة.`,
        `**افترضنا:** تركيباً مستقيماً، مع 10% للقص. كنت قد أجبت «لا أعرف». وبالتركيب المائل: 41 علبة.`,
        `**غرفة بغرفة:** 11 ثم 9 ثم 16 ثم 4 علب.`,
        `**لم يُحسب:** اللاصق، ومادة الفواصل، والتوصيل، والتركيب.`,
        `**قبل الشراء:** قِس أطول جدار مرتين. الغرفة الكثيرة الزوايا تحتاج إلى بلاط أكثر.`,
        `**هذه النتيجة تقدير، وليست عرض سعر.** حُسبت في 2 ديسمبر 2026، القاعدة رقم 3.`,
        `**يمكنك:** تغيير إجابة، أو نسخ الرابط، أو الطباعة، أو إرسال هذا التقدير إلى المحل مع سؤال.`,
      ], after: [
        `كل شيء في شاشتين من شاشات الهاتف. وفي المحل، يُظهر الزائر هذه الصفحة، وكل شيء مكتوب فيها.`,
      ] },
      { heading: 'النموذج الفارغ، جاهز للنسخ', body: [
        `انسخ هذه الأسطر العشرة واملأها بحالة حقيقية من مهنتك، قبل أي تطوير.`,
      ], preOrdered: [
        `**جملة النتيجة.** فعل، وعدد، ووحدة.`,
        `**المجال.** من العدد الأدنى إلى العدد الأعلى، وسبب الفارق.`,
        `**الإجابات المعطاة.** سطر لكل إجابة، يمكن تغييره.`,
        `**الإجابات المفترضة.** ما اختارته الحاسبة، وأثر الاختيار الآخر.`,
        `**التفصيل.** الأسطر التي تكوّن المجموع.`,
        `**ما لم يُحسب.** ثلاثة إلى خمسة عناصر.`,
        `**نصيحة قبل القرار.** تلك التي يقولها البائع في المحل.`,
        `**جملة «تقدير، وليس عرض سعر».** يراجعها محامٍ.`,
        `**التاريخ ورقم القاعدة.**`,
        `**ما يمكن فعله بعدها.** تغيير، أو حفظ، أو إرسال، أو موعد.`,
      ], after: [
        `إذا لم تعرف كيف تملأ السطر الرابع، فحاسبتك تخمّن دون أن تقول ذلك. هذا أول ما يجب تصحيحه.`,
      ] },
      { heading: 'متى يُطلب رقم الهاتف؟', body: [
        `الإغراء هو طلبه أولاً: «اترك رقمك لترى النتيجة». لنقارن ثلاث لحظات بما يعرفه كل طرف. المعلومات التسع المفيدة لأول اتصال، والأمور الخمسة التي يراها الزائر، مركّبة للمثال.`,
      ], list: [
        `**قبل النتيجة:** تطلب الشاشة الأولى اسماً ورقماً، ولا يُعرف شيء آخر بعد.`,
        `**بعدها، إن أراد الزائر:** يقرأ النتيجة، ثم يختار إرسالها مع سؤاله.`,
        `**لا يُطلب أبداً:** زر «إرسال» يجهّز رسالة بالإجابات، ويرسلها الزائر من بريده أو من تطبيق المراسلة الخاص به.`,
        `**اختر لحظة،** وانظر إلى المعدادين.`,
      ], visual: 'telephone', after: [
        `**قبلها:** لم ير الزائر شيئاً من الأمور الخمسة، ووصلت إلى البائع معلومتان من أصل تسع. **بعدها:** رأى الأمور الخمسة كلها، وتصل المعلومات التسع إذا أُرسل الطلب. **دون طلبه أبداً:** أربعة أمور من أصل خمسة، وسبع معلومات من أصل تسع؛ ينقص الاسم وما يطلبه الزائر.`,
        `لا يقول هذا الجدول كم شخصاً سيرسل رقمه: موقعك وحده يمكنه قياس ذلك. إنما يقول ما قيمة كل طلب يصل. **رقم وحده يعني الاتصال من جديد للسؤال عن كل شيء. والطلب المملوء يبدأ بالسؤال الصحيح.**`,
        `إذا طُلب الرقم بعد الأسئلة وقبل النتيجة، وصل إلى البائع أكثر، لكن الزائر لم ير شيئاً بعد. نصيحتنا: اعرض النتيجة، ثم قل ما يحدث إذا أُرسل الطلب، واترك الاختيار بين اتصال ورسالة مكتوبة.`,
        `البيانات التي تحتفظ بها، ومدتها، والعبارات التي يجب عرضها، تُقرَّر مع محامٍ.`,
      ] },
      { heading: 'الطلب الذي يصل إلى الشركة، مملوءاً', body: [
        `تُقيَّم حاسبة عرض السعر بالرسالة التي تنتجها. هذه رسالة مثالنا، كما يقرؤها البائع.`,
      ], list: [
        `**الموضوع:** تقدير بلاط، 40 علبة، أربع غرف.`,
        `**الرد على:** نادية (اسم مخترع)، برسالة مكتوبة، ويُفضَّل مساءً.`,
        `**سؤالها:** «هل توصلون إلى الطابق الثاني، وهل لديكم هذه البلاطة بالرمادي؟»`,
        `**إجاباتها:** 4.1 × 3.2؛ 3.6 × 3.1؛ 5.2 × 3.9؛ 2.4 × 1.8 م. بلاطة 30 × 60 سم. دون وزرة.`,
        `**ما لم تكن تعرفه:** التركيب، مستقيم أم مائل. حسبته الحاسبة مستقيماً.`,
        `**ما قرأته:** 40 علبة، بين 36 و44.`,
        `**القاعدة رقم 3، في 2 ديسمبر 2026 على الساعة 21:14.** ورابط يعيد فتح الشاشة نفسها تماماً.`,
        `**للتحقق قبل الرد:** التركيب، ثم الطابق.`,
      ], after: [
        `**قارن مع «0X XX XX XX XX، معاودة الاتصال».** الجملة الأولى من الرد مكتوبة سلفاً: «مرحباً نادية، بخصوص علبك الأربعين، هل ستركّبين البلاط مستقيماً أم مائلاً؟»`,
        `يظهر اللون هنا، وهنا فقط. لم يفد الحساب في شيء، وهو في صميم الطلب.`,
      ] },
      { heading: 'من يرد، وبأي ورقة؟', body: [
        `الطلب الكامل الذي ينتظر لا يفيد أحداً. أربعة قرارات قبل النشر.`,
      ], preOrdered: [
        `**اسم، لا بريد مشترك.** من يقرأ الطلبات صباحاً، ومن ينوب عنه.`,
        `**مكان واحد للطلبات.** يكفي في البداية جدول مشترك بثلاث حالات: وصل، أُجيب عنه، أُعدّ عرض السعر.`,
        `**الحساب نفسه في المحل.** يفتح البائع الرابط ويرى شاشة الزائر، ولا يعيد العدّ على ورقة أخرى.`,
        `**يُسجَّل الفارق.** حين يختلف عرض السعر عن التقدير، يُكتب السبب في ثلاث كلمات. ومن هذه الأسباب تُصنع النسخة القادمة من القاعدة.`,
      ], after: [
        `قل للزائر ما سيحدث، بكلمات ستلتزم بها: بأي وسيلة، ومن سيرد. ولا تعرض مدة إلا إذا لاحظتها فعلاً في شركتك.`,
        `**يجب ألا يصل الطلب نفسه مرتين** لأن أحداً لمس الزر مرتين. والطريقة في [صفحة الاستمارات](${L.formulaire}).`,
      ] },
      { heading: 'بعد ثلاثة أسابيع، يُفتح الرابط من جديد', body: [
        `في 2 ديسمبر، قرأ الزائر 40 علبة. وفي 14 ديسمبر، غيّر مورّد المحل التغليف: سبع بلاطات في العلبة بدل ثمان، أي 1.26 م² بدل 1.44. وفي 23 ديسمبر، يصل الزائر إلى المحل ومعه الرابط. كل هذا مركّب للمثال.`,
        `بالقاعدة الجديدة، تحتاج الغرف نفسها إلى 12 + 10 + 18 + 4 = 44 علبة. وقد تُطرح عند البائع ثمانية أسئلة: أي غرف، وأي تركيب، وأي بلاطة، وأي رقم في ذلك اليوم، وفي أي يوم، وبأي قاعدة، وكم علبة اليوم، ولماذا هذا الفارق. **اختر ما كان الموقع قد حفظه.**`,
      ], visual: 'garder', after: [
        `**النتيجة وحدها:** تعرض الشاشة 40، وتجيب عن سؤال واحد من أصل ثمانية. وإعادة الحساب مستحيلة، فقد ضاعت الغرف.`,
        `**الإجابات وحدها:** تعرض الشاشة 44، وتجيب عن أربعة أسئلة من أصل ثمانية. الحساب محدَّث، لكن الزائر قرأ 40 ولا أحد يستطيع أن يقول له السبب. لقد غيّر رابطه الرقم دون أن يخبره.`,
        `**الإجابات والنتيجة والقاعدة والتاريخ:** تعرض الشاشة 40، ثم 44، وتذكر السبب. ثمانية أجوبة من أصل ثمانية.`,
        `**الجملة الصحيحة:** «في 2 ديسمبر، حسبنا 40 علبة في كل منها ثماني بلاطات. ومنذ 14 ديسمبر، صارت العلبة تحتوي على سبع بلاطات: المطلوب 44 علبة. أما المساحة فلم تتغيّر».`,
        `**الرابط الذي يعود يعطي أولاً الرقم نفسه، ثم يقول ما الذي تغيّر.** وإذا التزمت بنتيجة لمدة معينة، فاكتب المدة على الشاشة، بعد رأي محامٍ.`,
      ] },
      { heading: 'حاسبة على Excel: من الورقة إلى القاعدة المكتوبة', body: [
        `ربما يوجد حسابك اليوم في ملف Excel. هذه بداية جيدة: فالحساب موجود، وقد استُعمل. **الحاسبة على Excel تعمل جيداً لمن يعرف أي خانات يلمس.** ويبقى تحويلها إلى قاعدة يقرؤها الجميع.`,
      ], preOrdered: [
        `**أعطِ اسماً لكل خانة.** تصبح «C7» «المتر المربع في العلبة». والخانة التي لا يعرف أحد اسمها هي أول سؤال يُطرح.`,
        `**افصل بين ثلاثة أنواع من الخانات:** ما يجيب به الزائر، وما تقرّره الشركة، وما تحسبه الورقة.`,
        `**اكتب القاعدة في جمل.** «لكل غرفة: الطول في العرض، زائد 10% للتركيب المستقيم أو 15% للمائل، مقسوماً على مساحة العلبة، ومقرَّباً إلى الأعلى. ثم تُجمع الغرف».`,
        `**اجعل لكل قيمة مسؤولاً.** نسبة 10% تأتي من فريق التركيب. و1.44 م² تأتي من المورّد.`,
        `**ضع لكل قيمة تاريخاً:** «ابتداءً من 14 ديسمبر 2026». وتبقى القيمة القديمة مع تاريخ نهايتها.`,
        `**ابحث عن الاستثناءات المحفوظة في الذاكرة.** «للسلالم نحسب بطريقة أخرى». اسأل: في أي حالة لا تستعمل الورقة؟`,
        `**رقّم.** القاعدة رقم 3. وكل تغيير يعطي قاعدة برقم جديد، وتبقى السابقة قابلة للقراءة.`,
      ], after: [
        `**تكفي صفحة واحدة لكتابة القاعدة، ويراجعها فريق المحل ويوافق عليها.** بعد ذلك فقط تُبرمَج، مرة واحدة، ويستعملها الموقع والمحل معاً.`,
        `وإذا كان المطلوب تحويل الورقة كلها إلى أداة عمل، بألوانها وأوامرها الآلية، فالموضوع في [تحويل ملف Excel إلى تطبيق](${L.excel}).`,
      ] },
      { heading: 'عشر حالات اختبار تُعاد عند كل تغيير', body: [
        `كيف تعرف أن الحاسبة صحيحة؟ بعشر حالات تعرف جوابها، حسبها يدوياً الشخص الذي يتقن الورقة. هذه حالات مثالنا، بالقاعدة رقم 3.`,
      ], preOrdered: [
        `**الغرف الأربع، تركيب مستقيم:** 40 علبة.`,
        `**الغرف نفسها، تركيب مائل:** 41 علبة.`,
        `**غرفة 4 × 3.6 م:** 11 علبة، وليس 12.`,
        `**غرفة 4.1 × 3.2 م:** 11 علبة.`,
        `**غرفة 2.4 × 1.8 م:** أربع علب.`,
        `**«4,1» ثم «4.1»:** النتيجة نفسها، 11 علبة.`,
        `**«٤٫١» و«٣٫٢»:** النتيجة نفسها أيضاً، 11 علبة.`,
        `**«49 م²»، أربع غرف، دون القياسات:** من 34 إلى 45 علبة.`,
        `**غرفة نوم من 300 م²:** لا رقم، وطلب للتحقق.`,
        `**خانة فارغة:** لا رقم، ويبقى السؤال مطروحاً.`,
      ], after: [
        `**تمر كل قاعدة جديدة بالحالات العشر قبل النشر.** وإذا تغيّر رقم، قال أحدهم: «نعم، هذا مقصود». مع العلب ذات البلاطات السبع، تنتقل الحالة الأولى من 40 إلى 44، وتتغيّر ورقة الاختبار في اليوم نفسه الذي تتغيّر فيه القاعدة.`,
        `أضف حالة كلما فاجأ عرض سعر حقيقي الجميع. تلك هي أفضل الحالات.`,
      ] },
      { heading: 'أين يجري الحساب: عند الزائر أم عندك؟', body: [
        `يمكن أن يجري الحساب في المتصفح، على هاتف الزائر، أو على خادمك. والفرق في أمرين: السرعة، ومن يستطيع قراءة القاعدة.`,
      ], list: [
        `**في المتصفح.** تتغيّر النتيجة فوراً، حتى مع شبكة ضعيفة، بعد تحميل الصفحة. وفي المقابل، يستطيع أي فضولي قراءة القاعدة في شيفرة الصفحة.`,
        `**على الخادم.** تبقى القاعدة عندك. ونسخة واحدة تخدم الموقع والتطبيق والمحل. وفي المقابل، يحتاج كل حساب إلى ذهاب وإياب، ولا جواب دون شبكة.`,
        `**الاثنان معاً.** رقم تقريبي في المتصفح، ثم النتيجة الرسمية من الخادم. تحقق عندئذ من أن الاثنين يعطيان الرقم نفسه: إنه المشهد الأول، منقولاً إلى الشيفرة.`,
      ], after: [
        `**نصيحتنا: القاعدة العلنية في المتصفح، والقاعدة الخاصة على الخادم.** مساحة البلاط ليست سراً. أما جدول التخفيضات فأمر آخر.`,
        `وحتى على الخادم، يمكن لشخص صبور أن يستنتج القاعدة بتجربة قيم كثيرة. حدّد عدد المحاولات، ولا تضع في حاسبة علنية ما لا تقوله في المحل.`,
      ] },
      { heading: 'لديك موقع بالفعل: كيف تضيفها إليه', body: [
        `لا حاجة إلى إعادة بناء الموقع. هناك طريقتان، حسب من يديره.`,
      ], preOrdered: [
        `**صفحة من صفحات موقعك.** تُكتب الحاسبة بالأدوات نفسها التي كُتب بها الموقع. العنوان نفسه، والقائمة نفسها، وإحصاءات الزيارة نفسها. وهو الاختيار الأسهل في الصيانة إذا كنت تملك الشيفرة.`,
        `**إطار يُدرج في الصفحة (iframe).** توجد الحاسبة في عنوان آخر، وتفتح صفحتك نافذة عليها. مفيد حين يصعب تعديل الموقع. احسب حساب الارتفاع الذي يتغيّر مع الأسئلة، وحساب اللغة.`,
      ], after: [
        `مع الإطار، تتبادل النافذتان الرسائل لنقل الارتفاع أو الطلب. ووثائق Mozilla حازمة في هذه النقطة: يجب دائماً التحقق من هوية مرسل الرسالة عبر مصدره، وتحديد وجهة دقيقة ([الصفحة](${L.message})). بلّغ هذه الجملة لمن يطوّر الحاسبة.`,
        `**فكّر أيضاً في حالة عدم فتح الإطار:** جدول من ثلاثة أسطر ووسيلة لمراسلتك، يظهران في الصفحة نفسها.`,
      ] },
      { heading: 'صفحة يفهمها Google', body: [
        `الحاسبة وحدها صفحة شبه فارغة: خانات وزر. يشرح Google أنه يعالج صفحات JavaScript في ثلاث مراحل: الزحف، ثم العرض، ثم الفهرسة. ويضيف أن تجهيز الصفحة على الخادم يبقى فكرة جيدة، لأن بعض برامج الزحف لا تشغّل JavaScript ([الصفحة](${L.google})).`,
        `**لذلك اكتب الحساب نصاً حول الحاسبة،** مع جدول صغير جاهز. لغرفة واحدة وتركيب مستقيم، بقاعدتنا المركّبة:`,
      ], list: [
        `**10 م²:** ثماني علب.`,
        `**12 م²:** عشر علب.`,
        `**15 م²:** 12 علبة.`,
        `**20 م²:** 16 علبة.`,
        `**30 م²:** 23 علبة.`,
      ], after: [
        `يفيد هذا الجدول أيضاً الزائر المستعجل، ومن يطبع، ومن لا يشغّل هاتفه الحاسبة. **أضف القاعدة في ثلاث جمل، والافتراضات، والتاريخ.** هذا ما يمكن لمساعد ذكي أو محرك بحث أن ينقله نقلاً صحيحاً.`,
        `عنوان واضح يقول «حساب عدد علب البلاط» خير من كلمة «أداة». ولا أحد يستطيع أن يعد بترتيب معيّن.`,
      ] },
      { heading: 'لا يوضع اسم أبداً في رابط الصفحة', body: [
        `الرابط الذي يعيد فتح الحاسبة يحمل الإجابات في داخله، أو يحمل رمزاً. هذا مريح، لكنه أيضاً موضع تتسرب منه البيانات الشخصية.`,
      ], list: [
        `**مسموح في الرابط:** القياسات، والبلاطة، والتركيب، ورقم القاعدة.`,
        `**ممنوع في الرابط:** اسم، أو رقم هاتف، أو بريد إلكتروني، أو عنوان منزل.`,
        `**لطلب أُرسل:** رمز طويل يُسحب عشوائياً، لا يقول شيئاً ولا يمكن تخمينه.`,
      ], after: [
        `يسجّل Google Analytics رابط كل صفحة تُشاهَد وعنوانها. وتطلب صفحة المساعدة الخاصة به أن يكون مسار الرابط ومعاملاته خاليين من أي معلومات تعرّف بالأشخاص ([الصفحة](${L.adresse})). وتبقى الروابط أيضاً في سجل المتصفح وفي صور الشاشة التي يتبادلها الناس.`,
        `**في حاسبة تخص الصحة أو القرض أو التأمين، كن أكثر صرامة:** بعض الإجابات حساسة حتى دون اسم. اسأل محامياً عما يمكن الاحتفاظ به.`,
      ] },
      { heading: 'على الهاتف، ومع شبكة ضعيفة', body: [
        `تخيّل الزائر في الغرفة التي سيبلّطها، شريط القياس في يد والهاتف في الأخرى. هناك تُستعمل حاسبتك.`,
      ], preOrdered: [
        `**تُحمَّل الصفحة مرة واحدة، ثم تحسب دون شبكة.** القاعدة العلنية في المتصفح تتيح ذلك.`,
        `**تبقى الإجابات على الهاتف.** لا يمحوها انقطاع ولا مكالمة واردة.`,
        `**الطلب ينتظر.** دون شبكة، يكتب الموقع «لم يُرسل بعد»، ويحفظ الرسالة، ويقترح المحاولة من جديد.`,
        `**أزرار كبيرة، وخانة واحدة في كل مرة على الشاشة،** والنتيجة ظاهرة دون إغلاق لوحة المفاتيح.`,
        `**صور خفيفة.** رسمان للتركيب، لا معرض صور.`,
      ], after: [
        `**سرعة الاستجابة تُقاس.** يرصد مؤشر INP المدة بين اللمسة والاستجابة الظاهرة. ويصنّف دليل Google مؤشراً قدره 200 ميلي ثانية أو أقل على أنه جيد، وما فوق 500 على أنه ضعيف ([الصفحة](${L.inp})). والحاسبة التي تعيد حساب كل شيء مع كل رقم يُكتب قد تتجاوز هذا الحد على هاتف قديم: جرّبها على أقدم هاتف في المكتب.`,
        `وبقية الموضوع في [تطبيق بطيء وشبكة ضعيفة](${L.lent}).`,
      ] },
      { heading: 'تتغيّر النتيجة: يجب أيضاً أن تُسمع', body: [
        `يملأ شخص كفيف أو ضعيف البصر الخانات بواسطة قارئ الشاشة. ويتغيّر الرقم في أعلى الصفحة دون إعادة تحميل. فإذا لم يُعلَن عنه، لم يعرف ذلك.`,
      ], list: [
        `**أعلن النتيجة.** يتناول المعيار 4.1.3 من WCAG 2.2 رسائل الحالة: يجب أن تتمكن التقنيات المساعدة من تقديمها دون أن ينتقل التركيز ([الصفحة](${L.statut})).`,
        `**أعلن الجملة كاملة.** «40 علبة، بين 36 و44»، وليس «40».`,
        `**أعلنها مرة واحدة بعد انتهاء الكتابة،** لا مع كل رقم.`,
        `**اكتب الخطأ بجانب الخانة،** مع طريقة تصحيحه.`,
        `**لا تقل شيئاً باللون وحده.** المجال الأحمر أو الأخضر يحتاج إلى كلمة.`,
      ], after: [
        `طريقة الاختبار في [صفحة سهولة الوصول](${L.acces}). ابدأ بتجربة من خمس دقائق: املأ حاسبتك دون فأرة، بلوحة المفاتيح فقط.`,
      ] },
      { heading: 'ثلاث لغات، وفاصلان عشريان', body: [
        `بالفرنسية نكتب 48,88. وبالإنجليزية 48.88. وبالعربية تسير الصفحة من اليمين إلى اليسار، وتحتفظ الأعداد باتجاه قراءتها.`,
      ], preOrdered: [
        `**يُقبل كل شيء عند الكتابة،** الفاصلة والنقطة، والأرقام العربية أو اللاتينية، ثم يكون العرض حسب اللغة.`,
        `**احذر من «1.500».** هل هي ألف وخمسمئة، أم واحد ونصف؟ إذا وُجد الشك، سأل الموقع.`,
        `**الوحدات تُترجم،** وتبقى ملتصقة بالعدد الصحيح.`,
        `**جملة النتيجة تُكتب ثلاث مرات.** جمع كلمة «علبة» في العربية لا يتبع قواعد الفرنسية.`,
        `**الرابط يحفظ اللغة،** ويقرأ البائع الطلب بلغته، مع النص الأصلي.`,
      ], after: [
        `تفاصيل تخطيط الصفحة في [البناء بالعربية والفرنسية](${L.arfr}). **أما القاعدة فلا لغة لها: قاعدة واحدة للغات الثلاث.** وثلاث حاسبات تُترجم كل واحدة على حدة ستنتهي بثلاثة أرقام.`,
      ] },
      { heading: 'حاسبة الأسعار: هل يمكن عرض مبلغ؟', body: [
        `نعم، بحذر أكبر من عرض الكمية. عدد العلب يمكن التحقق منه بشريط القياس. أما السعر فيتغيّر مع المورّد، والموسم، والمدخل، وقرار شخص ما.`,
      ], list: [
        `**اعرض الكمية أولاً،** ثم المبلغ الناتج عنها. فيفهم الزائر من أين جاء.`,
        `**افصل ما تتحكم فيه:** منتجك، نعم. أما التركيب على يد غيرك، فلا.`,
        `**قل ما الذي يشمله السعر،** وهل يشمل الرسوم. وتحقق من العبارة الدقيقة مع محامٍ أو محاسب.`,
        `**ضع تاريخاً لقائمة الأسعار.** الحاسبة التي تحتفظ بأسعار العام الماضي تضر أكثر من صفحة بلا أسعار.`,
        `**إذا لم ترد عرض سعر،** فأعطِ الكمية وقل ذلك بصراحة: «يتوقف السعر على الطابق والتاريخ، ونكتبه في عرض السعر».`,
      ], after: [
        `ما يلزمك به سعر معروض سؤال يُطرح على محامٍ. ولا تذكر هذه الصفحة أي قاعدة في هذا الشأن.`,
      ] },
      { heading: 'حاسبة القرض: القاعدة تأتي من المؤسسة', body: [
        `تهم حاسبة القرض بنكاً، أو بائعاً يقترح الدفع بالتقسيط، أو شركة ناشئة. وهي تمس أموال الناس: الرقم المعروض أثقل من علبة بلاط.`,
      ], list: [
        `**الأسئلة:** الغرض، والمبلغ المطلوب، والمدة، والمساهمة الشخصية، والوضعية. ومع كل سؤال «لا أعرف».`,
        `**ما يبقى مجالاً أو مثالاً:** كل ما يتوقف على دراسة الملف. ولا تقول الحاسبة أبداً «مقبول».`,
        `**من يوافق على القاعدة:** المؤسسة التي تمنح القرض، كتابةً وبتاريخ. ولا يحق لغيرها اختراعها.`,
        `**العبارات التي يجب عرضها:** تُؤكَّد مع المصلحة القانونية للمؤسسة قبل النشر.`,
      ], after: [
        `لا نقدّم هنا أي نسبة، ولا أي حساب، ولا أي نصيحة مالية.`,
      ] },
      { heading: 'حاسبة التأمين: أسئلة قليلة وحالات كثيرة', body: [
        `تتلقى شركة التأمين أو الوسيط السؤال نفسه الذي يتلقاه المحل: «بكم؟». ويتوقف الجواب على ضمانات واستثناءات ودراسة.`,
      ], list: [
        `**الأسئلة:** ما الذي يُؤمَّن، وكيف يُستعمل، والفترة، والضمانات المطلوبة. والسؤال عن الصحة أو عن حادث سابق يتطلب حذراً خاصاً.`,
        `**ما يبقى مجالاً:** المبلغ، ما دام لم يدرس أحد الطلب.`,
        `**ما يُكتب بوضوح:** ما لا يغطيه التأمين، بمساحة لا تقل عن بقية النص.`,
        `**من يوافق:** الشركة على القاعدة، ومصلحتها القانونية على العبارات.`,
      ], after: [
        `ما يلي ذلك، من العقد إلى موعد التجديد، في [برنامج وسيط التأمين](${L.courtier}). ولا شيء هنا يُعد نصيحة في التأمين.`,
      ] },
      { heading: 'حاسبة الألواح الشمسية: تقدير دون رؤية السطح', body: [
        `هنا تتوقف النتيجة على ما لا يراه الزائر: الاتجاه، والظل، وحالة السطح. هي الحالة المختلطة: رقم تقريبي ثم زيارة.`,
      ], list: [
        `**الأسئلة:** البلدية، ونوع السطح، والمساحة الحرة، وما يُراد تشغيله، والحاجة عند انقطاع الكهرباء.`,
        `**ما يبقى مجالاً:** الإنتاج وعدد الألواح. ظل عمارة واحدة قد يغيّر كل شيء.`,
        `**ما يُطلب صورةً بدل السؤال:** السطح ولوحة الكهرباء، تُرفقان بالطلب.`,
        `**من يوافق:** الشخص الذي يحدّد حجم التركيبات في شركتك، بعد إعادة حساب ورشاته كما سبق.`,
      ], after: [
        `المسار الكامل، من عرض السعر إلى المتابعة، في [برنامج مركّب الألواح الشمسية](${L.solaire}). ولا ننشر هنا أي مردود ولا أي توفير متوقع.`,
      ] },
      { heading: 'الذكاء الاصطناعي يجمع الإجابات، والقاعدة تحسب', body: [
        `يكتب الزائر: «غرفتا نوم ورواق، وسأركّب البلاط مائلاً». يمكن لنموذج ذكاء اصطناعي أن يحوّل هذه الجملة إلى إجابات. وهذا مفيد بشرط واحد: **أن يبقى الحساب للقاعدة.**`,
      ], preOrdered: [
        `**يتكلم الزائر أو يكتب،** بالعربية أو بالفرنسية أو بالدارجة.`,
        `**يقترح الذكاء الاصطناعي الإجابات التي وجدها:** ثلاث غرف، وتركيب مائل، وقياسات مجهولة، وبلاطة مجهولة.`,
        `**يراها الزائر ويصحّحها** قبل أي حساب.`,
        `**يسأل الذكاء الاصطناعي عما ينقص،** شيئاً واحداً في كل مرة: «ما قياس غرفة النوم الأولى؟»`,
        `**تقوم القاعدة المكتوبة بالحساب،** وهي نفسها التي في الموقع.`,
        `**يشرح الذكاء الاصطناعي النتيجة** مع الافتراضات، دون تغيير الرقم.`,
      ], after: [
        `الاسم التقني لهذا هو استدعاء الأدوات. تصف وثائق Anthropic الطريقة: يعيد النموذج طلباً منظَّماً، وينفّذه تطبيقك. وتنبّه أيضاً إلى أن النموذج قد يستنتج قيمة من عنده حين تنقص معلومة، بدل أن يسأل عنها ([الصفحة](${L.outils})). **هذا بالضبط هو الخطر الذي يجب اختباره: قياس غرفة مخترَع.**`,
        `**ثلاثة ممنوعات:** أن يحسب بنفسه، أو يخترع قياساً، أو يعد بسعر. وقِس ما بقي بجملك أنت، ومنها الدارجة، كما في [قياس عمل الذكاء الاصطناعي](${L.mesure}).`,
        `للرد في تطبيق مراسلة، انظر [وكيل الذكاء الاصطناعي على WhatsApp](${L.whatsapp})؛ وللأسئلة عن مستنداتك، [روبوت المحادثة للشركة](${L.chatbot})؛ ولما سوى ذلك، [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'ماذا نقيس بعد نشر الحاسبة؟', body: [
        `تكفي أربعة قياسات. ولا يحتاج أي منها إلى اسم.`,
      ], preOrdered: [
        `**السؤال الذي يتوقف عنده الزوار.** إذا غادروا الصفحة عند «مساحة العلبة»، فالسؤال غير واضح، أو زائد.`,
        `**إجابات «لا أعرف»، سؤالاً بسؤال.** العدد الكبير يعني أن الزائر لا يملك المعلومة في بيته. غيّر السؤال.`,
        `**النتائج خارج الحدود.** تكرار غرف نوم من 300 م² يدل على مشكلة في الوحدة.`,
        `**الفارق بين التقدير وعرض السعر الحقيقي.** هذا أنفع قياس، وهو الوحيد الذي لا تعرفه أداة الإحصاءات. ويتطلب كتابة رقم التقدير على عرض السعر.`,
      ], after: [
        `**مرة كل ثلاثة أشهر، أعد حساب آخر عشرين عرض سعر** كما سبق. وإذا سارت الفوارق كلها في الاتجاه نفسه، فقد قدُمت القاعدة.`,
      ] },
      { heading: 'تسعة أخطاء يجب تجنبها', body: [
        `راجع هذه القائمة أمام النموذج الأولي.`,
      ], list: [
        `**رقم هاتف إجباري** قبل عرض أي شيء.`,
        `**نتيجة مخفية** وراء جملة «سيتصل بك مستشار».`,
        `**دقة إلى حد الوحدة** بينما الإجابات تقريبية.`,
        `**قاعدة يعرفها شخص واحد،** وتغيب معه في عطلته.`,
        `**قاعدة العام الماضي،** ما زالت منشورة، ودون تاريخ.`,
        `**حسابان،** واحد للموقع وآخر للمحل.`,
        `**افتراض صامت.** حسب الموقع تركيباً مستقيماً ولم يقل ذلك.`,
        `**عشرة أسئلة،** ستة منها لا تغيّر شيئاً في النتيجة.`,
        `**رسالة «خطأ»** لا تقول ما الذي يجب تصحيحه.`,
      ], after: [
        `تجربة سريعة: أعطِ الحالة نفسها للموقع، وللبائع في المحل، ولمن يبيع بالهاتف. **ثلاثة أجوبة متطابقة، أو ثلاثة أحاديث يجب أن تجري.**`,
      ] },
      { heading: 'أداة استمارات أم وحدة في الموقع أم تطوير خاص؟', body: [
        `ثلاث حالات بصراحة. ولا نذكر اسم أي منتج.`,
      ], preOrdered: [
        `**أداة استمارات تعرف كيف تحسب.** عملية ضرب واحدة، وسؤالان، وطلبات قليلة. تحقق من ثلاثة أمور: التقريب الذي تريده، والعربية، ومحتوى الرسالة التي تصلك.`,
        `**وحدة جاهزة في موقعك.** موقعك مبني على نظام يقترح وحدات، وقاعدتك تدخل في خاناتها. تحقق ممن يحدّثها، ومن إمكان تصدير الإجابات.`,
        `**تطوير خاص.** لقاعدتك استثناءات، أو يجب أن تخدم المحل أيضاً، أو تبقى خاصة، أو تحفظ نسخها، أو تتواصل مع برنامج لديك.`,
      ], after: [
        `**التجربة نفسها للثلاثة:** أدخل الغرف الأربع في المثال وانتظر 40. ثم غيّر مساحة العلبة، وافتح الرابط القديم من جديد. ستعرف سريعاً أين أنت.`,
        `وللبناء، انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile}).`,
      ] },
      { heading: 'النسخة الأولى: منتج واحد، وأربعة أسئلة، وقاعدة واحدة', body: [
        `لا تنشر الفهرس كله. خذ المنتج الذي يسألك عنه الناس أكثر من غيره.`,
      ], preOrdered: [
        `**اكتب القاعدة في صفحة واحدة،** مع البائع في المحل.`,
        `**احسب عشر حالات يدوياً.**`,
        `**اختر أربعة أسئلة على الأكثر،** بتمرين المشبكين.`,
        `**ارسم شاشة النتيجة على ورق،** انطلاقاً من النموذج الفارغ.`,
        `**جرّبها مع خمسة أشخاص** لا يعملون عندك. راقب دون أن تساعد.`,
        `**أعد حساب عشرين ورشة سابقة** وحدّد المجال.`,
        `**انشرها،** على أن يصل الطلب إلى شخص معروف بالاسم.`,
        `**قارن أول عروض الأسعار بالتقديرات،** ثم صحّح القاعدة.`,
      ], after: [
        `الخطوات الست الأولى تتم دون كتابة أي سطر برمجي. **فإذا كانت صعبة، كانت الحاسبة ستكون صعبة أيضاً:** ومن الأفضل أن تكتشف ذلك على الورق.`,
      ] },
      { heading: 'إذا كانت الحاسبة هي منتجك', body: [
        `في الشركة الناشئة، لا تقود الحاسبة إلى منتج: هي المنتج. وتتغيّر أربع نقاط.`,
      ], list: [
        `**القاعدة تأتي من الخارج.** لكل شركة زبونة قاعدتها. وتحتاج إلى شاشة تكتبها فيها وتؤرّخها وتجرّبها دون الاتصال بك.`,
        `**وكذلك حالات الاختبار.** لكل شركة حالاتها العشر، ولا تنشر قاعدة إلا إذا نجحت كلها.`,
        `**بيانات شركة لا تظهر أبداً عند شركة أخرى.**`,
        `**قل من يتكلم.** إذا كنت تقارن بين عروض، فاكتب من أين جاءت القواعد، وما تاريخها، ومن يدفع لك.`,
      ], after: [
        `ابدأ بشركة زبونة واحدة ومهنة واحدة. ولمعرفة من يبني هذا النوع من المنتجات في الجزائر، راجع [تطوير خدمات SaaS](${L.saas}).`,
      ] },
      { heading: 'اثنا عشر موقفاً: ما يراه الزائر، وما يصل إلى الشركة', body: [
        `تُملأ مع فريقك قبل البناء. في كل سطر الموقف، ثم الطرفان.`,
      ], preOrdered: [
        `**قياس مجهول.** الزائر: مجال أوسع، مع السبب. الشركة: «يجب أخذ القياسات».`,
        `**قياس ضخم.** الزائر: «300 م² لغرفة نوم؟ تحقق من الوحدة». الشركة: لا شيء، إلا إذا أكّد.`,
        `**فاصلة أو نقطة.** الزائر: النتيجة نفسها. الشركة: عدد سليم.`,
        `**انقطاع الشبكة عند الإرسال.** الزائر: «لم يُرسل بعد»، وإجاباته محفوظة. الشركة: طلب واحد، لاحقاً.`,
        `**زر الرجوع.** الزائر: إجاباته كما هي. الشركة: لا جديد.`,
        `**رابط يُفتح بعد ثلاثة أسابيع.** الزائر: الرقم القديم، ثم الجديد مع السبب. الشركة: القاعدتان بتاريخيهما.`,
        `**تغيّرت القاعدة أثناء الكتابة.** الزائر: نتيجة القاعدة المفتوحة في البداية، بتاريخها. الشركة: تنبيه إذا أعطت القاعدة الجديدة رقماً آخر.`,
        `**علامتا تبويب.** الزائر: تقديران منفصلان، لكل منهما رابطه. الشركة: التقدير الذي أُرسل.`,
        `**أرقام عربية.** الزائر: «٤٫١» مقبولة. الشركة: 4.1.`,
        `**نتيجة خارج ما تبيعه.** الزائر: «لا نقدّم هذا»، أو موعد. الشركة: الطلب، مع علامة «خارج الفهرس»، إذا أرسله الزائر.`,
        `**طلب اتصال.** الزائر: ما سيحدث، ومن سيتصل. الشركة: النتيجة أمام العين قبل الاتصال.`,
        `**شخص يجرّب مئة قيمة ليستنتج القاعدة.** هو: حدّ يُذكر بهدوء. الشركة: تنبيه، دون منع الآخرين.`,
      ], after: [
        `**السطر الذي لا جواب له من جهة الشركة هو طلب سيضيع.**`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `جملة «ستكون الحاسبة بسيطة ودقيقة» لا يمكن التحقق منها. أما هذه فيمكن.`,
      ], preOrdered: [
        `**القاعدة مكتوبة بلغة واضحة، في صفحة واحدة، برقم وتاريخ.**`,
        `**يستعمل الموقع والمحل الحساب نفسه ويعطيان الرقم نفسه.**`,
        `**مكان التقريب مكتوب: لكل غرفة، إلى الأعلى.**`,
        `**كل سؤال يقبل «لا أعرف» ويعرض الافتراض المختار.**`,
        `**4,1 و4.1 و٤٫١ تعطي النتيجة نفسها.**`,
        `**تظهر النتيجة دون اسم ولا رقم هاتف ولا بريد إلكتروني.**`,
        `**تعرض النتيجة المجال، والافتراضات، وما لم يُحسب، والتاريخ، والقاعدة.**`,
        `**التقدير الذي يُفتح من جديد يعرض أولاً رقم اليوم الأول، ثم ما الذي تغيّر.**`,
        `**لا تظهر أي بيانات شخصية في رابط الصفحة.**`,
        `**الطلب المرسل يحتوي على كل الإجابات، ولا يصل إلا مرة واحدة.**`,
        `**تنجح حالات الاختبار العشر قبل نشر أي قاعدة.**`,
        `**يستطيع شخص من الشركة تغيير قيمة وتاريخها، دون تعديل الشيفرة.**`,
      ], after: [
        `بقية المستند في [دفتر شروط موقع إلكتروني](${L.cahier}). ويوم التسليم، راجع الجمل الاثنتي عشرة والحالات العشر بواسطة [بطاقة اختبار قبول مملوءة](${L.recette}).`,
      ] },
      { heading: 'عشرة مصطلحات للقارئ التقني', body: [
        `جملة لكل مصطلح، لمتابعة الاجتماع.`,
      ], list: [
        `**محرك القواعد (rule engine).** الجزء الذي يطبّق القاعدة المكتوبة، منفصلاً عن الشاشات.`,
        `**التحقق من المدخلات (validation).** فحص الإجابة قبل الحساب: الوحدة، والحدود، والصيغة.`,
        `**التقريب (rounding).** الانتقال إلى عدد صحيح، باتجاه ومكان محددين.`,
        `**النسخة (version).** رقم القاعدة، صالح من تاريخ إلى تاريخ.`,
        `**الطلب متساوي الأثر (idempotent request).** طلب يُرسل مرتين ويُسجَّل مرة واحدة.`,
        `**الإشعار الآلي بين البرامج (webhook).** رسالة تلقائية تخبر برنامجاً آخر بوصول طلب.`,
        `**الإطار (iframe).** نافذة تعرض صفحة داخل صفحة أخرى.`,
        `**من جهة الخادم (server-side).** ما يُنفَّذ عندك ولا يراه المتصفح.`,
        `**حدث القياس (analytics event).** سطر يسجّل «أُجيب عن السؤال الثالث»، دون ذكر من أجاب.`,
        `**استدعاء الأدوات (tool use).** ذكاء اصطناعي يطلب من برنامجك القيام بالحساب، بدل أن يقوم به بنفسه.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء حاسبة أونلاين في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تنقل قوائمنا ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **ولم تتحقق من الخبرة في الحاسبات.** إليك أين تنظر، ثم ماذا تسأل.`,
      ], list: [
        `**حاسبة داخل موقع:** [وكالات الويب في الجزائر](${L.web})، وقائمة [وكالات إنشاء المواقع](${L.sites}) مع مواقع مسلَّمة يمكن زيارتها.`,
        `**حاسبة داخل تطبيق:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**قاعدة يتقاسمها الموقع والمحل:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
      ], after: [
        `ثم ستة أسئلة تُطرح على الجميع، ونحن منهم. **وانظر خاصة هل يعرضون عليك شيئاً فعلاً.**`,
      ], ordered: [
        `**«أرني ماذا يحدث للنتيجة حين تتغيّر القاعدة».**`,
        `**«أين تقرّبون، وأين كُتب ذلك؟»**`,
        `**«اكتب 4,1 ثم 4.1 ثم ٤٫١. ماذا يحدث؟»**`,
        `**«ماذا يصل إلى فريقي حين يرسل الزائر طلبه؟»**`,
        `**«من يستطيع تغيير قيمة، وكيف تُعاد حالات الاختبار؟»**`,
        `**«اقطع الشبكة لحظة الإرسال. ماذا يرى الزائر؟»**`,
      ] },
      { heading: 'Symloop، وحاسبتان للتجربة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
        `**في هذا الموضوع، الأفضل هو التجربة.** ينشر موقعنا حاسبتين مجانيتين تعملان في متصفحك: [التحقق من رقم الحساب البنكي RIB](${L.banques}) و[عدد أيام العمل بين تاريخين في 2027](${L.feries}). انظر ماذا تطلبان، وماذا تقولان عن حدودهما.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن أن تدخل فيه جملك الاثنتا عشرة وحالاتك العشر.`,
        `**عرض توضيحي كل أسبوعين.** اطلب فيه تغيير قاعدة، وفتح رابط قديم من جديد.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر ملف Excel وثلاثة عروض أسعار حقيقية إلى أول لقاء. انظر [تطوير البرمجيات](${L.soft})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن الحاسبة أونلاين', faq: [
        { q: 'كيف يمكن إنشاء حاسبة أونلاين؟', a: `اكتب القاعدة في صفحة واحدة، واحسب عشر حالات يدوياً، واحتفظ بالأسئلة الثلاثة أو الأربعة التي تضيّق الجواب، وارسم شاشة النتيجة، ثم أعد حساب عشرين حالة سابقة لتحديد المجال. ويأتي التطوير بعد ذلك، بالقاعدة نفسها للموقع والمحل.` },
        { q: 'هل يمكن إنشاء حاسبة على Excel؟', a: `نعم، للاستعمال الداخلي أو لتحضير القاعدة. أما للزوار، فالملف المرسل يُنسخ ويقدُم ويصعب فتحه على الهاتف. استعمل Excel لكتابة القاعدة وتجربتها، ثم ضع هذه القاعدة في صفحة.` },
        { q: 'هل يجب إجبار الزائر على ترك رقم هاتفه؟', a: `لا ننصح بذلك. اعرض النتيجة، ثم اقترح إرسالها مع سؤال. في مثالنا المركّب، يحتوي الطلب المرسل بعد النتيجة على المعلومات التسع كلها، مقابل معلومتين حين يُطلب الرقم أولاً.` },
        { q: 'هل المجال أفضل أم الرقم الدقيق؟', a: `المجال، وفي داخله رقم مقترح، ما دامت الإجابات تقريبية أو كانت الورشة قد تحمل مفاجآت. ويأتي عرضه من إعادة حساب حالاتك السابقة. ويصلح الرقم الواحد حين تكون القاعدة دقيقة والإجابات قابلة للتحقق.` },
        { q: 'كم سؤالاً يجب أن تطرح الحاسبة؟', a: `بعدد الإجابات التي تغيّر النتيجة حقاً. في المثال المركّب، سؤالان من أصل سبعة ينزلان بالفارق من 23 علبة إلى أربع علب. ابدأ بأربعة أسئلة على الأكثر، واقترح مزيداً من الدقة بعدها.` },
        { q: 'هل نتيجة الحاسبة عرض سعر؟', a: `قدّمها على أنها تقدير، واكتب ذلك على الشاشة مع التاريخ والافتراضات وما لم يُحسب. أما ما يلزمك به رقم معروض فسؤال قانوني: اطرحه على محامٍ قبل النشر.` },
        { q: 'هل يمكن إضافتها إلى موقع موجود؟', a: `نعم، كصفحة من الموقع أو كإطار يُدرج في صفحة. والصفحة أسهل في الصيانة إذا كنت تملك الشيفرة. ومع الإطار، يجب ضبط الارتفاع واللغة والتحقق من الرسائل المتبادلة.` },
        { q: 'هل يمكن أن يبقى الحساب خاصاً؟', a: `نعم، إذا جرى على خادمك. أما في المتصفح فيستطيع شخص فضولي قراءة القاعدة. وحتى على الخادم، حدّد المحاولات المتكررة، ولا تنشر ما لا تقوله في المحل.` },
        { q: 'هل تعمل الحاسبة على هاتف مع شبكة ضعيفة؟', a: `يمكنها ذلك إذا كانت الصفحة خفيفة والقاعدة في المتصفح: بعد التحميل تحسب دون شبكة. أما الطلب فيُحفظ ويُرسل لاحقاً مع رسالة واضحة. جرّبها في وضع الطيران.` },
        { q: 'هل يستطيع الذكاء الاصطناعي القيام بالحساب؟', a: `يجب ألا يفعل. يمكنه تحويل جملة إلى إجابات، والسؤال عما ينقص، وشرح النتيجة. ويبقى الحساب قاعدة مكتوبة ومختبَرة يستدعيها. وتحقق خاصة من أنه لا يخترع قياساً ناقصاً.` },
        { q: 'كيف نعرف أن الحاسبة صحيحة؟', a: `بعشر حالات حُسب جوابها يدوياً، تُعاد عند كل تغيير في القاعدة، وبالفارق بين التقديرات وعروض الأسعار الحقيقية. وإذا سارت كل الفوارق في الاتجاه نفسه، وجبت مراجعة القاعدة.` },
        { q: 'هل يمكن أن تخدم الحاسبة نفسها المحل؟', a: `نعم، وهذا هو الهدف. يفتح البائع رابط الزائر أو يعيد الحساب بالقاعدة نفسها. وقد تكون لديه خانات إضافية، بشرط أن يبقى الحساب مشتركاً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الحاسبة وعد يُقدَّم حين لا يكون أحد من شركتك حاضراً ليشرحه.' },
      { after: 12, text: 'رقم وحده يعني الاتصال من جديد للسؤال عن كل شيء.' },
      { after: 15, text: 'الرابط الذي يعود يعطي أولاً الرقم نفسه، ثم يقول ما الذي تغيّر.' },
    ],
    cta: { eyebrow: 'قاعدتك الأولى', title: 'أي رقم يعطيه موقعك، وأي رقم يعطيه البائع في محلك؟', body: 'أرسل إلينا حساباً واحداً: ملف Excel، وثلاث حالات حقيقية، والسؤال الذي يُطرح عليك أكثر من غيره. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض توضيحي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.config, kind: 'حسب الطلب', name: 'أداة تهيئة المنتج لفريق البيع' },
      { href: L.formulaire, kind: 'الطلبات', name: 'إنشاء استمارة أونلاين' },
      { href: L.devis, kind: 'عروض الأسعار', name: 'من عرض السعر إلى الفاتورة دون إعادة إدخال' },
      { href: L.excel, kind: 'Excel', name: 'تحويل ملف Excel إلى تطبيق' },
      { href: L.landing, kind: 'صفحة', name: 'إنشاء صفحة هبوط' },
      { href: L.banques, kind: 'للتجربة', name: 'التحقق من RIB، وقائمة البنوك' },
    ] },
  },
};

const KEYWORDS = "créer un simulateur en ligne, créer un simulateur, simulateur en ligne, simulateur de devis, simulateur de prix, calculateur en ligne, simulateur sur excel, simulateur de crédit, simulateur panneau solaire, simulateur algérie, create an online calculator, quote calculator, online estimator, إنشاء حاسبة أونلاين, حاسبة أونلاين, حاسبة لموقع إلكتروني";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
