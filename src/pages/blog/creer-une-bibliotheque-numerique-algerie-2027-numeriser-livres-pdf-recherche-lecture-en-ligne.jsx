import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne.mjs';

const SLUG = 'creer-une-bibliotheque-numerique-algerie-2027-numeriser-livres-pdf-recherche-lecture-en-ligne';
const FIGURES = ['finesse', 'tiroir', 'plateau', 'maree', 'portes'];
const DATE = '2026-12-26';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sites: '/top-agences-creation-site-web-algerie/',
  ged: '/logiciels-ged-algerie/',
  ia: '/top-entreprises-ia-algerie/',
  biblio: '/blog/logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  gedpost: '/blog/logiciel-ged-dematerialisation-documents-algerie-2026/',
  formation: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  journal: '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  maintenance: '/blog/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  // public pages, read in December 2026
  sndl: 'https://www.sndl.cerist.dz/',
  tess: 'https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html',
  pdf7: 'https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7',
  epub: 'https://www.w3.org/TR/epub-overview-33/',
  pdfa: 'https://pdfa.org/resource/iso-19005-pdfa/',
  oai: 'https://www.openarchives.org/pmh/',
  iiif: 'https://iiif.io/get-started/how-iiif-works/',
  dspace: 'https://github.com/DSpace/DSpace',
  omeka: 'https://omeka.org/',
};

const CONTENT = {
  fr: {
    kind: 'Universités, fonds anciens, éditeurs, entreprises, applications de lecture · Algérie · 2027',
    title: 'Créer une bibliothèque numérique en Algérie (2027) : numériser des livres, PDF, recherche et lecture en ligne',
    dek: 'Scanner, tout le monde le voit. Décrire, personne ne l’applaudit, et c’est pourtant ce qui fait la bibliothèque. Voici comment passer de quatre mille fichiers à un lieu où l’on trouve, où l’on lit, et qui dure. Ou comment vous passer d’un développeur.',
    publishedAt: 'Décembre 2026', readTime: '31 min de lecture', author: 'Symloop', about: ['Créer une bibliothèque numérique', 'Créer une bibliothèque virtuelle', 'Bibliothèque en ligne', 'Bibliothèque numérique PDF', 'Logiciel bibliothèque numérique', 'Application bibliothèque numérique', 'Numériser des livres', 'Reconnaissance de texte', 'Conservation numérique', 'Bibliothèque numérique en Algérie'],
    intro: [
      `**Créer une bibliothèque numérique, ce n’est pas remplir un disque de livres scannés.** C’est permettre à une personne qui ne connaît ni l’auteur ni le titre de trouver la bonne page, de la lire, et de la citer. Un coquillage sans étiquette est joli. Un scan sans fiche est une image.`,
      `Vous dirigez une université, un institut, une école, avec des thèses, des cours et des livres anciens. Ou vous tenez, dans une association, une fondation ou une famille, une collection de livres, de manuscrits, de photographies. Ou vous publiez, et vous voulez un lieu de lecture en ligne. Ou votre entreprise possède trente ans de manuels et de plans. Ou vous rêvez d’une application de lecture en arabe, en français, en tamazight. Cette page est pour vous.`,
      `**Vous cherchez seulement un accès à une bibliothèque numérique qui existe déjà, pour un mémoire par exemple ?** Cette page n’en donne pas. Le Système national de documentation en ligne, le SNDL, a [son site officiel](${L.sndl}), qui renvoie les questions vers la personne responsable de la bibliothèque dans votre établissement. Commencez par elle.`,
      `**Une précision, une seule fois.** Les droits d’auteur, le dépôt, le patrimoine, les manuscrits et les données des personnes ont leurs règles. Demandez-les à qui détient les droits, à l’autorité compétente ou à un avocat, à une avocate, AVANT de mettre une œuvre en ligne. Cette page n’en résume aucune. Un livre trouvé en PDF sur internet n’est pas un livre que vous pouvez republier. La collection, les lecteurs, les poids et tous les comptes qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Le fichier s’appelle scan_0417.pdf', body: [
        `La scène est inventée. Deux étés de numérisation, un scanner qui chauffe, quatre mille fichiers, un disque dur, une petite fête. Tout le monde est fier, et à raison. En septembre, une personne écrit : « Avez-vous le vieux traité sur l’olivier, celui avec les planches dessinées à la main ? »`,
        `Oui. Il est là. Il s’appelle scan_0417.pdf. Il pèse 180 Mo. On ne peut pas chercher un mot dedans. Deux planches manquent, et personne ne sait sur quelle étagère se trouve l’original. Personne ne sait non plus que c’est lui. On répond donc : « Désolé, nous n’avons pas cela. » **Les livres ont été photographiés. La bibliothèque n’a pas été faite.**`,
      ], after: [
        `Dans un cabinet de naturaliste, chaque coquillage a sa petite étiquette : quoi, où, quand, qui. Sans elle, le plus beau spécimen n’apprend rien à personne. Ici, c’est pareil.`,
        `Trois idées tiennent toute cette page. Scanner est la partie que l’on voit, décrire est la partie qui fait la bibliothèque. Une collection se juge avec le lecteur qui ne connaît PAS le titre. **Et le fichier doit survivre au logiciel, au disque, et à la personne qui l’a scanné.**`,
      ] },
      { heading: 'Cinquante PDF en ligne ce soir, sans développeur', body: [
        `Vous avez cinquante fichiers, le droit de les partager, et une classe ou une équipe qui les attend ? Ne payez personne. Voici trois façons simples.`,
      ], list: [
        `**Un dossier partagé.** Un lien, en lecture seule, chez le service que vous utilisez déjà. Donnez de vrais noms aux fichiers : auteur, titre, année. C’est déjà la moitié d’une fiche.`,
        `**Un tableau à côté du dossier.** Une ligne par document : titre, auteur, date, langue, sujet, lien. Les gens cherchent dans le tableau, puis ouvrent.`,
        `**Une application de bibliothèque libre, prête à l’emploi.** Elle affiche les couvertures, cherche dans les titres, ouvre les livres. Une personne à l’aise avec un ordinateur peut l’essayer en une soirée, sur une machine du bureau.`,
      ], after: [
        `Gardez le tableau, même si vous changez d’outil. Le jour où vous construirez quelque chose de plus grand, c’est lui que l’on importera, pas le dossier.`,
        `La suite est pour les cas où cela ne suffit plus : des milliers de pages, deux alphabets, des droits différents d’un document à l’autre, des lecteurs que vous ne connaissez pas.`,
      ] },
      { heading: 'Cinq bibliothèques qui n’ont que le nom en commun', body: [
        `« Il nous faut une bibliothèque en ligne. » Laquelle ? Pour chacune, regardez qui lit, ce que l’on demande, et la panne qui la tue.`,
      ], preOrdered: [
        `**L’université, l’institut.** Lisent des étudiants, des étudiantes, des chercheurs. On demande : « Qu’a-t-on déjà écrit ici sur ce sujet ? » Ce qui la tue : la thèse arrive sur un CD, dans un tiroir, et n’en sort plus.`,
        `**Le fonds ancien, la famille, l’association.** Lisent des curieux, des spécialistes, des gens du village. On demande : « Avez-vous une photo de la place avant le marché couvert ? » Ce qui la tue : la seule personne qui savait reconnaître les lieux n’a rien écrit.`,
        `**L’éditeur, ou l’application de lecture.** Lisent des abonnés, des enfants, des gens dans le bus. On demande : « Où en étais-je ? » Ce qui la tue : on lit mieux ailleurs.`,
        `**L’entreprise, l’institution.** Lisent des techniciens, de nouvelles recrues. On demande : « Où est le plan de la pompe, la dernière version ? » Ce qui la tue : deux versions du même plan, et aucune ne dit laquelle est la bonne.`,
        `**L’école, l’association de quartier.** Lisent des élèves et leurs parents, sur un téléphone. On demande : « C’est quoi, le livre pour demain ? » Ce qui la tue : il faut un compte, un mot de passe, et une bonne connexion.`,
      ], after: [
        `Et ce qui n’est pas ici. Prêter des livres en papier, suivre les retours : [le logiciel de gestion de bibliothèque](${L.biblio}). Ranger les papiers administratifs d’une société : [archiver des documents en entreprise](${L.archiver}) et [la GED](${L.gedpost}). Vendre des cours : [une plateforme de formation](${L.formation}). Publier l’actualité : [créer un journal en ligne](${L.journal}).`,
        `**Choisissez une seule des cinq pour commencer.** Une bibliothèque virtuelle qui veut servir tout le monde ne sait plus quoi mettre sur sa première page.`,
      ] },
      { heading: 'Avant le scanner : trier, choisir, compter', body: [
        `Le scanner donne envie de commencer par la première étagère. Résistez une semaine. Chaque livre que vous ne scannez pas pour rien vous rend du temps pour en décrire un autre.`,
      ], list: [
        `**Écrivez le but en une phrase.** « Que toute personne qui prépare un mémoire sur l’eau trouve ici ce que nous avons sur l’eau. » Cette phrase décidera de l’ordre.`,
        `**Comptez.** Combien de documents, de pages, de formats, de langues ? Mesurez dix étagères et multipliez. Une estimation écrite vaut mieux qu’un « beaucoup ».`,
        `**Écrivez ce qui ne sera PAS scanné.** Ce qui est déjà en ligne chez une source légitime : mettez un lien. Ce qui est trop abîmé : gardez-le pour une personne de métier. Ce qui n’a pas de permission : faites la fiche, attendez pour le reste.`,
        `**Commencez par ce qui est unique.** L’album de photographies que personne d’autre ne possède passe avant un manuel présent partout.`,
        `**Faites un lot d’essai,** très mélangé : vingt documents, dont les pires. Vous apprendrez plus avec vingt documents difficiles qu’avec deux cents faciles.`,
      ], after: [
        `Et nommez une personne qui a le droit de dire non. Sans elle, la liste grandit à chaque réunion, et l’été se termine avant.`,
      ] },
      { heading: 'À quelle finesse numériser des livres ?', body: [
        `On vous dira « à 300 ». C’est un bon point de départ : la documentation de Tesseract, un logiciel libre de reconnaissance de texte, écrit qu’il [fonctionne mieux avec des images d’au moins 300 points par pouce](${L.tess}). Mais votre vraie question est ailleurs : quelle est la plus PETITE lettre de vos livres ? Une note de bas de page, une légende de carte, les points d’une lettre arabe.`,
        `Prenons une lettre imprimée haute de 1,6 mm, exemple construit. Selon la finesse, le scanner n’en garde pas le même nombre de pixels. **Changez la résolution, et regardez la lettre.**`,
      ], visual: 'finesse', after: [
        `À 150 points par pouce, la lettre tient en 9,4 pixels de haut : on la devine. À 300, elle en a 18,9, et la page A4 mesure 2 481 × 3 507 pixels, soit 26,1 Mo en couleur avant compression. À 600, la lettre passe à 37,8 pixels, et la page à 104,4 Mo : quatre fois plus lourd que 300.`,
        `**Choisissez donc sur VOTRE plus petite lettre, et essayez sur dix pages, les pires,** avant d’en lancer quatre mille. Scanner deux fois coûte un deuxième été. Gardez de chaque page un fichier maître, de bonne qualité, que personne ne modifie. Les copies légères pour l’écran se fabriquent à partir de lui, autant de fois qu’il le faudra.`,
      ] },
      { heading: 'Le papier passe avant l’image', body: [
        `Un livre qui a tenu cent ans peut mourir en dix minutes sur une vitre. Voici la discipline de l’atelier. Elle est ennuyeuse. Elle évite les regrets.`,
      ], list: [
        `**Un livre relié ne s’aplatit pas de force.** On l’ouvre en V, sur un berceau, et l’on photographie d’en haut. Si le dos craque, on s’arrête.`,
        `**Un papier fragile va chez des gens dont c’est le métier.** Moisissure, encre qui s’écaille, feuilles collées : ne les confiez pas à la bonne volonté.`,
        `**La couleur, sauf raison contraire.** Un tampon, une encre rouge, une correction au crayon disent quelque chose. Le gris convient à un texte imprimé en noir, sans annotation.`,
        `**On compte les pages, puis les images.** 212 pages et 210 images : il en manque deux, et on le sait le jour même. Pas en septembre.`,
        `**Le nom du fichier dit quelque chose.** Un numéro d’inventaire, un tiret, le numéro de page. Le même numéro est écrit sur la fiche et sur la boîte de l’original.`,
        `**L’original retourne à sa place, avec son numéro.** On ne jette rien parce que « c’est scanné ».`,
      ], after: [
        `Notez aussi qui a scanné, quand, et avec quel réglage. Dans cinq ans, quelqu’un se demandera pourquoi ces trois cents pages sont plus sombres que les autres.`,
      ] },
      { heading: 'La fiche : huit champs, toujours remplis', body: [
        `Voici l’étiquette du coquillage. Une fiche de quarante champs à moitié vides ne sert à personne. Huit champs remplis partout changent tout.`,
      ], list: [
        `**Le titre,** tel qu’il est écrit. S’il n’y en a pas, on en donne un entre crochets : [Photographie de la place, vue du nord].`,
        `**L’auteur ou l’autrice,** ou « inconnu ». « Inconnu » est une information. Un champ vide n’en est pas une.`,
        `**La date,** même approchée : « vers 1930 ».`,
        `**La langue, ou les langues.**`,
        `**Le sujet,** choisi dans une liste commune. On y vient tout de suite.`,
        `**La source.** Qui l’a donné, d’où il vient, ce que l’on sait de son histoire.`,
        `**Les droits.** Qui a permis quoi, à quelle date, jusqu’à quand.`,
        `**La place de l’original.** Salle, armoire, boîte, numéro.`,
      ], after: [
        `Ces champs ressemblent à ceux du Dublin Core, un vocabulaire connu de ce métier. En suivant des noms de champs connus dès le premier jour, vous pourrez échanger vos fiches plus tard sans tout refaire.`,
        `**Décidez aussi qui saisit, et qui relit.** Deux personnes différentes. Et montrez les fiches incomplètes dans une liste, chaque lundi : « 37 documents sans date ». Une liste courte se vide. Une honte secrète grandit.`,
      ] },
      { heading: 'Une question, douze documents', body: [
        `Une personne demande tout ce que vous avez sur « pressoir à olives ». Dans notre collection construite pour l’exemple, douze documents en parlent vraiment. Un mémoire, un album de photographies, un cours, un vieux traité, un registre en arabe. Combien en trouve-t-elle ?`,
        `Cela dépend du travail fait avant sa question. Il y en a cinq. **Cochez-les, et regardez les coquillages se retourner.**`,
      ], visual: 'tiroir', after: [
        `Si rien n’est fait, elle trouve 1 document sur 12, celui dont le nom de fichier contient par chance les bons mots. Avec des titres bien saisis, 3. Avec les mots sujets seuls, 4. Avec le texte des pages lu par la machine, 5. **Aucun travail ne suffit seul.** Les cinq ensemble donnent les 12.`,
        `Regardez deux cases en particulier. Rapprocher les écritures ne sert à rien si rien n’a été saisi ni lu. Et lier l’arabe et le français ne sert à rien sans mots sujets. L’ordre compte. La photographie d’automne, elle, n’a pas de texte du tout : aucune machine à lire ne la trouvera. Il faut que quelqu’un ait écrit de quoi elle parle.`,
        `La façon de construire le moteur lui-même, avec les fautes et les synonymes, a sa propre page : [la recherche dans une application](${L.recherche}).`,
      ] },
      { heading: 'La liste de mots, avant la machine', body: [
        `Un document porte le mot « olivier ». Un autre, « oléiculture ». Un troisième, « olives (culture) ». Trois personnes ont bien travaillé, et la collection est coupée en trois. La solution est une liste, sur une feuille, décidée ensemble.`,
      ], list: [
        `**Un sujet, un mot choisi.** Les autres façons de le dire renvoient vers lui. « Oléiculture : voir Olivier. »`,
        `**Courte au début.** Deux cents mots que tout le monde connaît valent mieux que cinq mille que personne n’ouvre.`,
        `**En arabe et en français, reliés.** Le même sujet, deux étiquettes. Et en tamazight, si votre collection le demande.`,
        `**Une seule personne ajoute un mot.** Les autres proposent. L’outil bloque la saisie libre, avec un bouton « proposer ».`,
        `**Une personne, une fiche.** Le même nom s’écrit en arabe, puis de trois façons en lettres latines. On crée une fiche pour la personne, avec toutes ses écritures, et les documents pointent vers elle.`,
      ], after: [
        `**Cette liste coûte des gens, pas des machines.** Quatre réunions, un peu de patience. Décidez-la avant d’acheter le scanner : c’est elle qui dira au lecteur ce que vous avez.`,
      ] },
      { heading: '« Lu juste à 95 % » : que manque-t-il ?', body: [
        `La reconnaissance de texte transforme l’image d’une page en texte que l’on peut chercher. On vous l’annonce avec un pourcentage. 95 %, cela sonne bien. Faisons le calcul.`,
        `Exemple construit, avec une simplification : les erreurs tombent au hasard. Une page de 2 000 caractères. Un mot de 6 lettres, écrit 100 fois dans toute la collection. Pour que la recherche le trouve, ses six lettres doivent être justes. **Déplacez le pourcentage.**`,
      ], visual: 'plateau', after: [
        `À 95 %, une page contient 100 erreurs, et le mot est trouvé 74 fois sur 100. Plus d’une fois sur quatre, il est là, et la recherche ne le voit pas. À 90 %, il ne reste que 53 passages trouvés. À 99 %, 94. À 99,9 %, 99, et encore 2 erreurs dans la page.`,
        `**Demandez donc la mesure sur VOS pages,** pas sur celles de la démonstration. Le français imprimé, l’arabe imprimé, l’arabe vocalisé et l’écriture à la main sont quatre essais différents. L’écriture à la main et les écritures anciennes sont plus difficiles : ne croyez aucun chiffre avant un échantillon de chez vous.`,
        `Trois habitudes protègent le lecteur. L’image de la page reste à côté du texte. Le texte porte la mention « lu par une machine, erreurs possibles ». Et un bouton permet de corriger, avec une personne qui valide. **Le texte reconnu aide à trouver. Il n’est jamais l’original.**`,
      ] },
      { heading: 'La page où l’on lit vraiment', body: [
        `Beaucoup de soin va à la page d’accueil. Le lecteur, lui, passe son temps sur une autre : celle du livre ouvert. Voici ce qu’une bonne page de lecture sait faire.`,
      ], list: [
        `**Montrer la page, tout de suite.** Pas un bouton « Télécharger », la page.`,
        `**Agrandir une planche** jusqu’au trait du crayon, sans recharger le livre entier.`,
        `**Tourner dans le bon sens.** Un livre arabe s’ouvre de droite à gauche. Les flèches aussi. Vérifiez avec un livre où les deux langues se suivent. Les autres pièges sont dans [une application en arabe et en français](${L.bilingue}).`,
        `**Un sommaire cliquable,** et le vrai numéro de page, celui qui est imprimé, à côté du numéro de l’image.`,
        `**Un lien vers UNE page.** « Regarde la planche, page 84 » : le lien ouvre la page 84, pas la couverture.`,
        `**La source prête à copier.** Auteur, titre, date, institution, page, adresse. Une personne qui cite vous fait connaître.`,
        `**Le mot cherché, surligné,** et la liste des pages où il apparaît.`,
      ], after: [
        `Faites l’essai avec une personne qui n’a jamais vu l’outil. Une seule consigne : « Trouve le dessin de la meule. » Ne dites rien d’autre. Regardez ses mains.`,
      ] },
      { heading: 'Écouter un livre que l’on ne voit pas', body: [
        `Une personne aveugle ouvre votre PDF scanné. Son téléphone sait lire à voix haute. Il ne dit rien. Le W3C l’explique simplement : [un document fait d’images de texte scannées n’est pas accessible en soi, et les outils d’assistance ne peuvent pas en lire les mots](${L.pdf7}).`,
      ], list: [
        `**Un vrai texte sous l’image.** La reconnaissance de texte le fournit, une personne en corrige au moins les titres et le sommaire.`,
        `**Une phrase pour chaque planche.** « Dessin d’un pressoir à vis, vu de côté. » Elle sert à la personne qui écoute, et à la recherche.`,
        `**Des lettres qui grandissent.** Beaucoup de personnes voient, mais mal.`,
        `**Tout au clavier.** Tourner la page, agrandir, revenir au sommaire, sans souris.`,
        `**L’audio, quand quelqu’un l’a enregistré.** Une voix humaine pour les contes du village vaut un chapitre entier de technique.`,
      ], after: [
        `Demandez l’essai à une personne concernée, pas à un logiciel de contrôle. Vingt minutes avec elle changent une liste de priorités.`,
      ] },
      { heading: 'Le livre de 180 Mo et le téléphone au village', body: [
        `Voici un livre de 240 pages, exemple construit. En un seul fichier, à 0,75 Mo la page, il pèse 180 Mo. Le même livre peut aussi être préparé page par page pour l’écran, à 0,12 Mo la page. La connexion est de 2 Mbit/s, soit 0,25 Mo par seconde.`,
        `La question qui décide : combien de pages cette personne ouvrira-t-elle vraiment ? **Déplacez le nombre, et comparez les deux vagues.**`,
      ], visual: 'maree', after: [
        `Pour 10 pages, le page par page demande 1,2 Mo et 4,8 secondes. Le fichier entier demande 180 Mo et 720 secondes, soit 12 minutes, même pour voir une seule planche. Et les 240 pages préparées pèsent 28,8 Mo : 115 secondes.`,
        `**Mais soyons honnêtes : le page par page n’a pas toujours raison.** La personne qui veut lire ce soir, chez ses parents, sans réseau, a besoin du fichier entier. Dans une version LÉGÈRE. Offrez les deux, et écrivez le poids à côté du bouton : « Tout le livre, 28,8 Mo ». Elle saura quoi faire.`,
      ] },
      { heading: 'Une bibliothèque sans internet', body: [
        `Une salle de lecture en montagne. Un bus. Un site industriel où le téléphone ne passe pas. Le livre doit être là quand même.`,
      ], list: [
        `**Le livre gardé.** Un geste, « garder sur ce téléphone ». L’application dit combien de place il prend, et comment l’enlever.`,
        `**La page où l’on s’est arrêté,** retrouvée sur l’autre appareil quand le réseau revient. Les règles de cet échange sont dans [la synchronisation hors ligne](${L.horsligne}).`,
        `**La salle sans internet.** Un petit ordinateur dans l’armoire garde une copie de la collection et la sert aux téléphones de la salle, par un Wi-Fi local.`,
        `**La clé.** Pour une école éloignée : la collection choisie sur une clé, avec un index et une recherche simple, qui s’ouvrent sans installation.`,
        `**La date de la copie, écrite.** « Collection au 1er décembre 2026. » Une copie sans date finit par mentir.`,
      ], after: [
        `Une application n’est utile que si elle apporte cela, ou une vraie habitude de lecture. Pour consulter un document une fois, un bon site suffit.`,
      ] },
      { heading: 'Qui peut ouvrir quoi ?', body: [
        `« On met tout en ligne ? » « On ferme tout ? » Les deux réponses sont mauvaises, parce que la question est mal posée. Les droits ne sont pas un bouton pour tout le site. Ils sont un CHAMP dans chaque fiche.`,
        `Un document a au moins six portes : voir la fiche, voir un extrait, chercher dedans, lire sur place, lire de chez soi, télécharger. Voici quatre documents. Les réglages sont les nôtres, pour l’exemple. Les vôtres viennent de ce que l’on vous a permis. **Choisissez un document.**`,
      ], visual: 'portes', after: [
        `L’œuvre qui appartient à l’institution ouvre ses 6 portes, parce qu’un accord signé le dit. La thèse à accès limité en ouvre 2, puis les autres à la date écrite. Le livre sous licence en ouvre 5, sans téléchargement, et pour 3 personnes à la fois dans cet exemple. **Le document dont personne ne connaît les droits en ouvre 1 : la fiche, et rien d’autre, tant que personne n’a répondu.**`,
        `Cette fiche seule rend déjà service. On sait que le document existe, où il est, à qui s’adresser. Et gardez la trace de la question : à qui, quel jour, quelle réponse.`,
        `Un bon logiciel applique ce que l’on vous a permis, document par document, et ouvre une porte à la bonne date sans que personne y pense. **Il ne décide pas à votre place.** Savoir qui peut modifier ces champs, et garder l’histoire des changements : [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Faut-il un compte pour lire ?', body: [
        `Chaque formulaire à l’entrée fait partir des gens. La règle est donc simple : pas de compte, chaque fois que c’est possible.`,
      ], list: [
        `**Ouvert à tout le monde.** Le bon choix pour ce que vous avez le droit de montrer. Un lien, et l’on lit.`,
        `**La connexion de l’université.** Le même identifiant que pour les notes. Personne ne crée un deuxième mot de passe, et l’accès se ferme quand la personne quitte l’établissement.`,
        `**Une classe, un groupe.** Un code pour le semestre, qui expire tout seul.`,
        `**La lecture sur place.** Le document s’ouvre sur les postes de la salle, ou sur le Wi-Fi de la bibliothèque, et pas ailleurs.`,
        `**Un compte personnel,** seulement s’il rend un service : retrouver sa page, ses notes, ses livres gardés.`,
      ], after: [
        `**Ce qu’une personne lit ne regarde qu’elle.** Un livre sur une maladie, sur un divorce, sur une dette. N’enregistrez que ce dont le service a besoin, et effacez-le quand il n’en a plus besoin. Pour vos bilans, des totaux suffisent : « ce traité a été ouvert 60 fois », sans noms.`,
      ] },
      { heading: 'EPUB ou PDF ? Une question de forme', body: [
        `Un PDF est une photographie de la mise en page. Un EPUB est un texte qui prend la forme de l’écran. Le W3C décrit EPUB comme [un format conçu pour une mise en page dynamique : le contenu se met en forme au moment de la lecture, au lieu d’être fixé en pages à l’avance](${L.epub}).`,
      ], list: [
        `**Un roman, un essai, un conte, lus sur un téléphone :** EPUB. Les lettres grandissent, la ligne se refait.`,
        `**Une carte, une partition, une planche, un vieux livre dont la page elle-même compte :** l’image, ou le PDF. La forme fait partie du document.`,
        `**Un manuel avec des schémas et des tableaux :** essayez sur un vrai téléphone avant de décider.`,
        `**Un livre arabe :** vérifiez le sens des pages, les voyelles, les notes, dans l’appareil de vos lecteurs. Pas seulement sur l’ordinateur de la personne qui l’a préparé.`,
        `**Les deux,** quand vous le pouvez : l’EPUB pour lire, l’image pour vérifier.`,
      ], after: [
        `Passer d’un scan à un EPUB propre demande une relecture humaine, du premier au dernier chapitre. Faites-le pour les livres que l’on lit en entier, pas pour toute la collection.`,
      ] },
      { heading: 'Empêcher la copie : ce que l’on peut, ce que l’on ne peut pas', body: [
        `Un éditeur demande : « Comment être sûr que personne ne copiera ? » Réponse franche : on ne peut pas l’être. Une personne peut photographier un écran. Ce que l’on règle, c’est l’effort.`,
      ], list: [
        `**Lecture à l’écran, sans téléchargement.** Cela ralentit. Cela gêne aussi la personne honnête qui voyage.`,
        `**Un nombre d’appareils, ou de personnes à la fois.** Écrit dans la licence, compté par l’outil, avec une file d’attente polie.`,
        `**Le nom de l’acheteur dans le fichier.** Discret, il fait réfléchir avant un partage. Il ne bloque personne.`,
        `**Un verrou technique fort.** Il protège davantage, et il apporte des pannes : le nouvel appareil, le livre acheté que l’on n’ouvre plus. Prévoyez qui répondra.`,
        `**Un bon service.** Facile à acheter, facile à ouvrir, page retrouvée. C’est aussi une protection.`,
      ], after: [
        `**Choisissez avec l’éditeur, livre par livre,** et essayez vous-même le chemin d’un lecteur qui a payé. S’il est plus pénible que celui de la copie, vous punissez la mauvaise personne.`,
      ] },
      { heading: 'Quand les lecteurs remplissent les tiroirs', body: [
        `Une bibliothèque vivante reçoit. Mais ce qui entre sans contrôle ressort en désordre. Deux exemples.`,
      ], list: [
        `**La thèse, déposée par la personne qui l’a écrite.** Une route en quatre arrêts : dépôt, contrôle, permission, publication. À chaque arrêt, un nom. La personne voit où en est son travail, sans écrire à personne.`,
        `**Ce que contrôle le deuxième arrêt.** Le fichier s’ouvre, le nombre de pages est bon, la version est la version finale, les champs sont remplis.`,
        `**La photographie, reconnue par le village.** « Le deuxième à gauche, c’est le boulanger. » Un bouton « Je reconnais » sous chaque image, un champ, un envoi.`,
        `**Une personne qui valide,** avant l’affichage. Deux familles peuvent reconnaître deux boulangers. On garde les deux propositions, et l’on écrit « selon ».`,
        `**Un moyen de demander un retrait.** Une personne visible sur une photo peut vous écrire. Quelqu’un lui répond.`,
      ], after: [
        `Remerciez par le nom, si la personne le veut bien. « Identifié grâce à… » fait venir trois autres albums.`,
      ] },
      { heading: 'Que restera-t-il dans vingt ans ?', body: [
        `Le disque de l’été est dans un tiroir. Il suffit d’une chute. Garder est un travail, avec un calendrier. Voici le minimum.`,
      ], list: [
        `**Trois copies, dans des endroits différents.** Dont une loin : une autre ville, un autre bâtiment qui ne brûlera pas avec le vôtre.`,
        `**Une empreinte par fichier.** C’est un petit nombre calculé à partir du contenu. S’il change, le fichier a changé. On vérifie à date fixe, et l’on remplace le fichier abîmé par une bonne copie.`,
        `**Des formats décrits publiquement.** Pour les documents en pages, la PDF Association décrit [PDF/A, défini par la norme ISO 19005, comme une façon de garder l’aspect d’un document dans le temps, quels que soient les outils qui l’ont créé, stocké ou affiché](${L.pdfa}).`,
        `**Une copie que l’on a déjà restaurée.** Une fois au moins, sur une autre machine, pour de vrai. La méthode est dans [sauvegardes et restauration testée](${L.sauvegarde}).`,
        `**Un export complet.** Tous les fichiers, toutes les fiches, dans un format qu’un AUTRE outil sait lire. Demandez-le la première année, pas le jour du départ.`,
        `**Un nom pour chaque tâche.** La personne qui a tout scanné partira un jour.`,
      ], after: [
        `**Un logiciel de bibliothèque numérique est un lecteur. La collection, ce sont les fichiers et les fiches.** Le premier se remplace. La seconde, non. Où poser les copies, en Algérie ou ailleurs : [où héberger une application](${L.heberger}). Et l’entretien de chaque mois : [la maintenance d’un site](${L.maintenance}).`,
      ] },
      { heading: 'Une adresse que l’on peut encore citer', body: [
        `Une étudiante cite votre traité dans son mémoire. Dix ans après, quelqu’un clique. Deux choses font qu’il s’ouvre, et deux autres font que l’on vous trouve de loin.`,
      ], list: [
        `**Une adresse permanente par document.** Courte, faite d’un numéro, sans nom de logiciel dedans. Si vous changez d’outil, l’adresse reste et mène au même traité.`,
        `**Une page pour ce qui n’est plus visible.** « Ce document a été retiré le… » vaut mieux qu’une erreur.`,
        `**Des fiches que d’autres peuvent récolter.** Le protocole OAI-PMH se présente comme [un mécanisme d’accès simple pour faire communiquer les dépôts](${L.oai}) : vous exposez vos fiches, d’autres viennent les chercher. Vos documents apparaissent dans des catalogues communs, et le lecteur revient chez vous.`,
        `**Des images que d’autres visionneuses savent ouvrir.** C’est l’idée de IIIF, [un ensemble de normes ouvertes pour diffuser des objets numériques de haute qualité](${L.iiif}). Deux moitiés d’un manuscrit, gardées dans deux villes, peuvent se lire côte à côte.`,
      ], after: [
        `Vous n’avez pas besoin de tout cela le premier jour. Demandez seulement que rien ne l’empêche.`,
      ] },
      { heading: 'L’IA au cabinet : elle propose, elle montre la page', body: [
        `Une IA peut faire gagner beaucoup de temps à une petite équipe. Elle peut aussi inventer un livre qui n’existe pas, avec un titre très convaincant. Voici où la mettre.`,
      ], list: [
        `**Elle propose une fiche.** Titre, date, langue, trois mots sujets pris dans VOTRE liste. Une personne accepte ou corrige.`,
        `**Elle propose un résumé,** marqué comme tel, relu avant d’être montré.`,
        `**Elle propose une transcription** d’une page difficile. Un point d’interrogation reste sur chaque mot douteux.`,
        `**Elle répond à une question, avec la PAGE.** « Quelle essence de bois pour la vis du pressoir ? » La réponse cite le document et la page, et un clic ouvre l’image.`,
        `**Sans page, pas de réponse.** Quand elle ne trouve pas, elle a tendance à inventer. L’outil doit alors dire : « Je n’ai rien trouvé dans la collection. » C’est une bonne réponse.`,
        `**Elle respecte les portes.** Un document fermé ne doit pas ressortir dans une réponse.`,
      ], after: [
        `Pour une collection qui ne doit pas sortir de la maison, une IA privée peut tourner sur les serveurs de l’institution : [déployer un modèle sur ses propres serveurs](${L.llm}). Ce que Symloop construit en IA est sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'Les chiffres qui aident, et celui qui trompe', body: [
        `« Nous avons 4 000 documents en ligne. » C’est le chiffre des discours. Il compte les scans, pas les lecteurs servis. Regardez plutôt ceux-ci, une fois par mois.`,
      ], list: [
        `**Les recherches sans résultat.** La meilleure liste de travail qui soit. « Moulin à huile », cherché onze fois, zéro réponse : il manque un renvoi vers « pressoir ».`,
        `**Les documents jamais décrits.** Le nombre doit baisser.`,
        `**Les documents jamais ouverts.** Inutiles, ou introuvables ? Ouvrez-en cinq pour savoir.`,
        `**Les pages redemandées.** Une planche revue vingt fois mérite un meilleur scan.`,
        `**Les corrections proposées, et le temps pour y répondre.**`,
        `**La vérification des empreintes :** faite, à quelle date, combien de fichiers réparés.`,
      ], after: [
        `Puis une question, posée à trois lecteurs : « Qu’êtes-vous venu chercher, et l’avez-vous trouvé ? » Aucun tableau ne remplace cela.`,
      ] },
      { heading: 'Pour la personne de l’informatique', body: [
        `Les mots que vous entendrez, chacun avec un conseil.`,
      ], list: [
        `**Stockage objet.** Un grand entrepôt où chaque fichier a une clé. Conseil : les fichiers maîtres d’un côté, en écriture très limitée, les copies légères de l’autre.`,
        `**Serveur d’images et tuiles.** La page est coupée en petits carreaux, et l’on n’envoie que ceux que l’on regarde. Conseil : fabriquez-les à l’avance pour les pages les plus lues.`,
        `**IIIF.** Une façon commune de demander une image ou un morceau d’image. Conseil : utile dès que vous voulez partager des planches avec d’autres institutions.`,
        `**Dublin Core.** Des noms de champs communs. Conseil : gardez vos champs à vous, et une table qui les traduit.`,
        `**OAI-PMH.** La récolte des fiches. Conseil : n’exposez que les fiches permises, et testez avec un vrai moissonneur.`,
        `**PDF/A, EPUB.** Garder, lire. Conseil : vérifiez les fichiers avec un validateur, ne croyez pas l’extension.`,
        `**Couche de texte.** Le texte reconnu, posé sous l’image, avec la place de chaque mot. Conseil : gardez-la à part aussi, pour la refaire quand les outils progresseront.`,
        `**Index de recherche.** Conseil : il se reconstruit à partir des fiches. Ne stockez rien qui ne soit que là.`,
        `**File de traitement.** Quatre mille scans passent un par un, et une panne reprend où elle s’était arrêtée. Conseil : un écran qui montre ce qui a échoué, avec la raison.`,
        `**Empreintes, identifiants permanents, export.** Conseil : ces trois-là se demandent au premier jour. Les ajouter après coûte bien plus.`,
      ] },
      { heading: 'Prendre, relier ou bâtir', body: [
        `Soyons francs : **il existe des plateformes de bibliothèque libres, et elles suffisent à bien des institutions.** Regardez-les d’abord. Deux exemples, avec leurs propres mots.`,
      ], list: [
        `**DSpace** se décrit comme [une application de dépôt clé en main](${L.dspace}), qui donne un accès durable aux ressources numériques. À regarder pour des thèses et des travaux de recherche.`,
        `**Omeka** se présente comme [des plateformes libres pour partager des collections numériques et créer des expositions en ligne](${L.omeka}). À regarder pour un fonds, un musée, un projet de classe.`,
        `**Prendre.** Une langue ou deux, des documents classiques, quelqu’un pour les mises à jour. À vérifier sur l’outil même : l’arabe dans la recherche et le sens des pages, les droits par document, l’export.`,
        `**Relier.** La plateforme libre reste au centre. On construit à côté ce qui manque : la connexion des étudiants, le dépôt des thèses, une page de lecture plus douce sur téléphone, la reconnaissance de texte.`,
        `**Bâtir.** Une application de lecture à vous, avec abonnement. Deux langues et deux alphabets qui doivent vraiment vivre ensemble. Des documents particuliers : plans, partitions, enregistrements. Un lien profond avec un système existant. Ou la lecture hors réseau : c’est alors [un logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Installez une plateforme libre avec vingt vrais documents avant de décider. Une semaine avec elle vous dira ce qui vous manque, dans vos mots.`,
      ] },
      { heading: 'Quand il ne faut pas construire', body: [
        `Cinq cas où un développement ne vous aidera pas.`,
      ], list: [
        `**Vous avez moins de quelques centaines de documents simples.** Un dossier, un tableau, de bons noms.`,
        `**Personne n’a de temps pour décrire.** Aucun logiciel ne connaît le boulanger de la photo. Trouvez d’abord les deux personnes, puis l’outil.`,
        `**Vous n’avez pas les permissions.** Une belle application remplie de livres que vous n’avez pas le droit de montrer ferme le jour de son ouverture.`,
        `**La collection est déjà en ligne ailleurs,** chez une source légitime. Faites une page de liens commentés. C’est un vrai service.`,
        `**Le papier est en danger maintenant.** De l’humidité dans la réserve ? Réparez le toit. Le logiciel attendra.`,
      ], after: [
        `Revenez quand les lecteurs se plaignent toujours de la même chose. Vous saurez alors quoi demander.`,
      ] },
      { heading: 'Huit étapes, chacune avec sa preuve', body: [
        `On ne passe à la suivante que lorsque la preuve est sous vos yeux.`,
      ], preOrdered: [
        `**Vingt documents très différents, du papier au lecteur.** Un livre, un plan, une photo, une page manuscrite, deux langues. Preuve : une personne qui ne connaît pas les titres trouve la bonne page.`,
        `**La liste de mots et les fiches.** Preuve : deux personnes décrivent le même document chacune de leur côté, et choisissent les mêmes sujets.`,
        `**La chaîne de numérisation.** Preuve : on retire exprès deux images d’un livre, et l’outil le signale.`,
        `**Le texte reconnu.** Preuve : le taux mesuré sur vos pages, dans chaque langue, écrit noir sur blanc.`,
        `**La page de lecture.** Preuve : une planche s’ouvre sur un vieux téléphone, en données mobiles, et un livre arabe tourne dans le bon sens.`,
        `**Les portes.** Preuve : une personne extérieure essaie d’ouvrir un document fermé, par la recherche, par le lien, par l’IA. Trois échecs.`,
        `**La conservation.** Preuve : on abîme exprès un fichier d’essai, la vérification le trouve, une bonne copie le remplace.`,
        `**La sortie.** Preuve : fichiers et fiches, exportés, s’ouvrent dans un autre outil.`,
      ], after: [
        `La première étape contient tout le projet, en petit. Ne la sautez pas pour aller scanner plus vite.`,
      ] },
      { heading: 'Une page à envoyer, la même à toute société', body: [
        `Une feuille, écrite avec la personne qui répondra aux lecteurs. Envoyez exactement la même à tout le monde.`,
      ], preOrdered: [
        `**Laquelle des cinq bibliothèques,** et la phrase qui dit son but.`,
        `**Qui lit,** et trois vraies questions que l’on vous a posées.`,
        `**Combien de documents et de pages,** de quels genres, dans quel état.`,
        `**Les langues et les alphabets.**`,
        `**Ce qui est déjà scanné :** formats, finesse, noms des fichiers.`,
        `**Ce qui est déjà décrit :** un tableau, un registre, rien.`,
        `**Qui décrira, qui relira,** combien d’heures par semaine.`,
        `**Les droits :** ce qui est à vous, ce qui est permis, ce que l’on ignore.`,
        `**Qui entre :** tout le monde, une université, une salle.`,
        `**La connexion de vos lecteurs,** et la lecture sans réseau, oui ou non.`,
        `**Ce qu’il faut relier :** étudiants, abonnements, ventes, catalogue papier.`,
        `**Où vivront les trois copies,** et qui les vérifiera.`,
        `**Ce que vous voulez emporter** le jour où vous changerez d’outil.`,
        `**Ce que vous ne voulez pas.** « Pas de compte pour lire », par exemple.`,
      ], after: [
        `Joignez cinq scans, dont le pire. Et pour développer la feuille : [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une bibliothèque numérique en Algérie', body: [
        `Cette page ne classe personne. Et disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une bibliothèque numérique.** Demandez-le-leur. Voici des listes avec leurs sources, selon votre projet.`,
      ], list: [
        `**Une bibliothèque reliée à vos systèmes :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Des documents d’entreprise, avec des versions et des droits :** les [logiciels de GED en Algérie](${L.ged}).`,
        `**Un site pour montrer une collection :** les [agences de création de site web](${L.sites}).`,
        `**Une application de lecture :** les [entreprises de développement d’application](${L.apps}).`,
        `**Des questions posées à la collection, avec la page citée :** les [entreprises d’IA](${L.ia}).`,
      ], after: [
        `Puis sept questions, les mêmes pour toutes, la nôtre comprise.`,
      ], ordered: [
        `**« Voici cinq scans. Quel taux de lecture juste obtenez-vous, et comment l’avez-vous compté ? »**`,
        `**« Un livre arabe et un livre français, côte à côte. Montrez-nous comment on tourne les pages. »**`,
        `**« Je cherche un document dont j’ignore le titre. Trouvez-le devant nous. »**`,
        `**« Ce document est fermé jusqu’en 2028. Montrez tous les endroits où il pourrait fuir. »** La recherche, l’extrait, le lien, l’IA.`,
        `**« Un fichier s’abîme. Qui le voit, et quand ? »**`,
        `**« Montrez une collection en ligne que vous avez construite. »** Cherchez-y quelque chose vous-même.`,
        `**« Nous partons. Dans quel format recevons-nous les fichiers et les fiches ? »** Demandez à voir l’export.`,
      ] },
      { heading: 'Symloop : apportez votre pire scan', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Elle écrit le logiciel. La numérisation, les fiches, les permissions et le choix des œuvres restent les vôtres.**`,
        `Sa façon de travailler tient en quatre points.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** laquelle des cinq bibliothèques, les champs de la fiche, les langues, les portes, et ce que contient l’export.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui répond aux lecteurs, et une question difficile.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur les fichiers maîtres par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications iOS et Android](${L.mobile}), puis [écrivez-nous](${L.contact}). Trois choses suffisent : cinq scans dont le pire, vos fiches telles qu’elles sont, et une question à laquelle vous n’avez pas su répondre. Et si une plateforme libre fait l’affaire, prenez-la.`,
      ] },
      { heading: 'Les questions que l’on pose devant les cartons', faq: [
        { q: 'Quelle différence entre bibliothèque numérique, électronique et virtuelle ?', a: `Dans la vie courante, les trois mots désignent la même chose : des documents que l’on trouve et que l’on lit sur un écran. Certaines personnes gardent « numérique » pour une collection décrite et conservée, « électronique » pour des livres et revues achetés sous licence, et « virtuelle » pour un site qui rassemble des liens. Si quelqu’un vous en demande une, demandez-lui plutôt qui lira, et quoi.` },
        { q: 'Comment créer une bibliothèque virtuelle gratuitement ?', a: `Pour une petite collection que vous avez le droit de partager, un dossier en lecture seule et un tableau avec titre, auteur, date, langue et sujet suffisent dès ce soir. Une application de bibliothèque libre ajoute les couvertures et une recherche, si quelqu’un peut l’installer et la mettre à jour. Le logiciel peut être gratuit. Le temps de décrire les documents ne l’est jamais.` },
        { q: 'Quel logiciel choisir pour une bibliothèque numérique ?', a: `Partez de vos documents, pas d’une liste d’outils. Pour des thèses, regardez une plateforme de dépôt comme DSpace. Pour un fonds à exposer, regardez Omeka. Essayez avec vingt vrais documents, dont de l’arabe, puis vérifiez la recherche, le sens des pages, les droits par document et l’export. Le sur-mesure se justifie quand ces outils ne peuvent pas suivre votre façon de lire ou vos systèmes.` },
        { q: 'À quelle résolution faut-il numériser des livres ?', a: `La documentation de Tesseract conseille au moins 300 points par pouce pour la reconnaissance de texte. À cette finesse, une lettre de 1,6 mm occupe 18,9 pixels de haut. Pour des notes minuscules ou des planches fines, essayez 400 ou 600, et regardez le poids. Décidez sur dix de vos pires pages, gardez un fichier maître, et fabriquez les copies légères à partir de lui.` },
        { q: 'La reconnaissance de texte fonctionne-t-elle en arabe ?', a: `Oui, des outils lisent l’arabe imprimé, avec des erreurs. Le résultat dépend de la police, du papier, des voyelles et de la finesse du scan. Demandez une mesure sur un échantillon de VOS pages. Dans notre exemple construit, 95 % de caractères justes laissent encore 100 erreurs par page. Gardez donc l’image à côté du texte, et prévoyez une façon de corriger.` },
        { q: 'Peut-on numériser des manuscrits ?', a: `L’image, oui, avec des précautions : des manuscrits fragiles se confient à des personnes dont c’est le métier. La lecture par une machine est bien plus difficile que pour un imprimé, et doit être essayée sur quelques pages. Une bonne fiche, elle, rend tout de suite service. Avant toute mise en ligne, posez la question à l’autorité compétente et à qui détient les droits.` },
        { q: 'Faut-il choisir PDF ou EPUB ?', a: `L’EPUB pour un texte que l’on lit longtemps sur un téléphone, parce que les lettres grandissent et que la ligne s’adapte. Le PDF ou l’image quand la page elle-même compte : carte, planche, livre ancien, partition. Pour une bibliothèque numérique PDF déjà remplie, commencez par ajouter le texte et les fiches. Passez à l’EPUB les seuls livres que l’on lit en entier.` },
        { q: 'Ai-je le droit de mettre ce livre en ligne ?', a: `Une société de logiciel ne peut pas répondre à cette question, et cette page non plus. Demandez à la personne ou à la maison qui détient les droits, à l’autorité compétente, ou à un avocat, à une avocate, avant la mise en ligne. En attendant, publiez la fiche seule, sans le texte. Et notez dans cette fiche à qui vous avez demandé, quel jour, et ce que l’on vous a répondu.` },
        { q: 'Peut-on lire sans internet ?', a: `Oui. Une application peut garder les livres choisis sur le téléphone, et retrouver la page quand le réseau revient. Une salle peut avoir une copie locale de la collection, servie par un petit ordinateur en Wi-Fi. Une école éloignée peut recevoir une clé avec un index. Dans tous les cas, écrivez la date de la copie, et vérifiez que les droits permettent cet usage.` },
        { q: 'Vaut-il mieux une application ou un site ?', a: `Le site d’abord. Il s’ouvre partout, un lien mène à une page précise, et une personne de passage lit sans rien installer. Une application de bibliothèque numérique se justifie pour des gens qui lisent chaque semaine, qui lisent sans réseau, ou qui ont un abonnement. Si vous faites les deux, qu’ils partagent les mêmes fiches et les mêmes droits.` },
        { q: 'Comment garder les fichiers très longtemps ?', a: `Trois copies dans des endroits différents, dont une loin. Une empreinte par fichier, vérifiée à date fixe. Des formats décrits publiquement, comme PDF/A pour des documents en pages. Une restauration essayée pour de vrai. Un export complet que l’on sait ouvrir ailleurs. Et une personne nommée pour chaque tâche. Le logiciel changera plusieurs fois pendant ce temps : c’est prévu.` },
        { q: 'De quoi dépend le budget d’une bibliothèque numérique ?', a: `Du nombre de pages et de leur état, du travail de description, des langues, de la qualité de texte demandée, des droits à gérer, de la lecture hors réseau, d’une application ou non, et de ce qu’il faut relier. La part des personnes qui décrivent peut dépasser celle du logiciel. Personne ne peut répondre sérieusement sans un périmètre écrit : demandez-le, avec vingt documents comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 6, text: 'Huit champs remplis partout valent mieux que quarante à moitié vides.' },
      { after: 12, text: 'Écrivez le poids à côté du bouton. La personne saura quoi faire.' },
      { after: 21, text: 'Sans page, pas de réponse.' },
    ],
    cta: { eyebrow: 'Votre collection, votre pire scan', title: 'Que répondez-vous à la personne qui ne connaît pas le titre ?', body: 'Prenez une vraie question de lecteur, et cherchez la réponse dans vos fichiers, montre en main. Envoyez-nous la question, cinq scans et vos fiches telles qu’elles sont. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.biblio, kind: 'Prêts', name: 'Gérer une bibliothèque de livres en papier' },
      { href: L.recherche, kind: 'Recherche', name: 'Retrouver un texte malgré les fautes' },
      { href: L.archiver, kind: 'Archives', name: 'Ranger les documents d’une entreprise' },
      { href: L.bilingue, kind: 'Langues', name: 'Une application en arabe et en français' },
      { href: L.roles, kind: 'Droits', name: 'Qui voit quoi, qui modifie quoi' },
      { href: L.sauvegarde, kind: 'Sauvegarde', name: 'Si le serveur meurt demain' },
    ] },
  },
  en: {
    kind: 'Universities, old collections, publishers, companies, reading apps · Algeria · 2027',
    title: 'Create a digital library in Algeria (2027): digitise books, PDF files, full-text search and online reading',
    dek: 'Everybody sees the scanning. Nobody applauds the describing, and yet that is what makes the library. Here is how to go from four thousand files to a place where people find, read, and come back for years. Or how to do without a developer.',
    publishedAt: 'December 2026', readTime: '31 min read', author: 'Symloop', about: ['Create a digital library', 'Digital library website', 'Digital library software', 'Digitise books', 'Virtual library', 'PDF library', 'Reading app', 'Text recognition', 'Digital preservation', 'Digital library in Algeria'],
    intro: [
      `**Create a digital library, and you do more than fill a disk with scanned books.** You let a person who knows neither the author nor the title find the right page, read it, and quote it. A shell without its label is pretty. A scan without its record is a picture.`,
      `You run a university, an institute or a school, with theses, courses and old books. Or you look after a collection of books, manuscripts and photographs, in an association, a foundation or a family. Or you publish, and you want a place to read online. Or your company owns thirty years of manuals and plans. Or you dream of a reading app in Arabic, French and Tamazight. This page is for you.`,
      `**Are you only looking for access to a digital library that already exists, for a dissertation for example?** This page gives none. Algeria’s national system of online documentation, the SNDL, has [its official site](${L.sndl}), which sends questions to the person in charge of the library at your institution. Start with that person.`,
      `**One clarification, once only.** Copyright, deposit, heritage, manuscripts and personal data have their rules. Ask the holder of the rights, the competent authority or a lawyer about them BEFORE you put a work online. This page summarises none of them. A book found as a PDF on the internet is not a book you may publish again. The collection, the readers, the weights and all the counts that follow are constructed examples. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'The file is called scan_0417.pdf', body: [
        `The scene is invented. Two summers of digitising, a scanner running hot, four thousand files, a hard drive, a small party. Everybody is proud, and rightly so. In September, somebody writes: “Do you have the old treatise on olive trees, the one with the hand-drawn plates?”`,
        `Yes. It is there. It is called scan_0417.pdf. It weighs 180 MB. You cannot search for a word in it. Two plates are missing, and nobody knows which shelf holds the original. Nobody knows that this is the one, either. So the answer goes out: “Sorry, we do not have that.” **The books were photographed. The library was not made.**`,
      ], after: [
        `In a naturalist’s cabinet, every shell has its small label: what, where, when, who. Without it, the finest specimen teaches nobody anything. The same is true here.`,
        `Three ideas hold this whole page together. Scanning is the part people see, describing is the part that makes the library. A collection is judged by the reader who does NOT know the title. **And the file has to outlive the software, the disk, and the person who scanned it.**`,
      ] },
      { heading: 'Fifty PDF files online tonight, without a developer', body: [
        `You have fifty files, the right to share them, and a class or a team waiting? Pay nobody. Here are three simple ways.`,
      ], list: [
        `**A shared folder.** One link, read only, on the service you already use. Give the files real names: author, title, year. That is already half a record.`,
        `**A table beside the folder.** One line for each document: title, author, date, language, subject, link. People search the table, then open the file.`,
        `**A free library application, ready to use.** It shows the covers, searches the titles, opens the books. A person who is at ease with a computer can try it in one evening, on a machine at the office.`,
      ], after: [
        `Keep the table, even if you change tools. The day you build something bigger, the table is what will be imported, not the folder.`,
        `The rest is for the cases where this is no longer enough: thousands of pages, two alphabets, rights that change from one document to the next, readers you do not know.`,
      ] },
      { heading: 'Five libraries that share only a name', body: [
        `“We need a digital library website.” Which one? For each of them, look at who reads, what they ask, and the failure that kills it.`,
      ], preOrdered: [
        `**The university, the institute.** Students and researchers read. They ask: “What has already been written here on this subject?” What kills it: the thesis arrives on a CD, goes into a drawer, and never comes out.`,
        `**The old collection, the family, the association.** Curious people, specialists and people from the village read. They ask: “Do you have a photo of the square before the covered market?” What kills it: the one person who could recognise the places wrote nothing down.`,
        `**The publisher, or the reading app.** Subscribers, children and people on the bus read. They ask: “Where was I?” What kills it: reading is more pleasant somewhere else.`,
        `**The company, the institution.** Technicians and new recruits read. They ask: “Where is the plan of the pump, the latest version?” What kills it: two versions of the same plan, and neither says which one is right.`,
        `**The school, the local association.** Pupils and their parents read, on a phone. They ask: “Which book is it for tomorrow?” What kills it: you need an account, a password, and a good connection.`,
      ], after: [
        `And what is not here. Lending paper books and following returns: [library management software](${L.biblio}). Filing a company’s administrative papers: [archiving documents in a company](${L.archiver}) and [document management](${L.gedpost}). Selling courses: [an online training platform](${L.formation}). Publishing the news: [create an online newspaper](${L.journal}).`,
        `**Choose only one of the five to begin with.** A virtual library that wants to serve everybody no longer knows what to put on its first page.`,
      ] },
      { heading: 'Before the scanner: sort, choose, count', body: [
        `A scanner makes you want to start with the first shelf. Resist for a week. Every book you do not scan for nothing gives you time to describe another one.`,
      ], list: [
        `**Write the purpose in one sentence.** “That anybody preparing a dissertation on water finds here what we have on water.” That sentence will decide the order.`,
        `**Count.** How many documents, pages, sizes, languages? Measure ten shelves and multiply. A written estimate is worth more than “a lot”.`,
        `**Write down what will NOT be scanned.** What is already online from a legitimate source: put a link. What is too damaged: keep it for somebody whose trade it is. What has no permission: make the record, and wait for the rest.`,
        `**Start with what is unique.** The photograph album that nobody else owns comes before a textbook found everywhere.`,
        `**Make a trial batch,** very mixed: twenty documents, including the worst. You will learn more from twenty difficult documents than from two hundred easy ones.`,
      ], after: [
        `And name one person who has the right to say no. Without that person, the list grows at every meeting, and the summer ends first.`,
      ] },
      { heading: 'How finely should you digitise books?', body: [
        `People will tell you “at 300”. It is a good starting point: the documentation of Tesseract, a free text recognition program, says that it [works best on images of at least 300 dots per inch](${L.tess}). But your real question is another one: how small is the SMALLEST letter in your books? A footnote, a caption on a map, the dots of an Arabic letter.`,
        `Take a printed letter 1.6 mm high, a constructed example. Depending on how fine the scan is, the scanner does not keep the same number of pixels of it. **Change the resolution, and look at the letter.**`,
      ], visual: 'finesse', after: [
        `At 150 dots per inch, the letter fits in 9.4 pixels of height: you guess it. At 300, it has 18.9, and the A4 page measures 2,481 × 3,507 pixels, so 26.1 MB in colour before compression. At 600, the letter goes up to 37.8 pixels, and the page to 104.4 MB: four times heavier than 300.`,
        `**So choose on YOUR smallest letter, and try it on ten pages, the worst ones,** before launching four thousand. Scanning twice costs a second summer. For every page, keep one master file, of good quality, that nobody changes. The light copies for the screen are made from it, as many times as needed.`,
      ] },
      { heading: 'The paper comes before the picture', body: [
        `A book that has lasted a hundred years can die in ten minutes on a sheet of glass. Here is the discipline of the workshop. It is dull. It prevents regrets.`,
      ], list: [
        `**A bound book is never forced flat.** It is opened in a V, on a cradle, and photographed from above. If the spine cracks, you stop.`,
        `**Fragile paper goes to people whose trade it is.** Mould, flaking ink, leaves stuck together: do not hand them to goodwill.`,
        `**Colour, unless there is a reason not to.** A stamp, a red ink, a pencil correction all say something. Grey suits a text printed in black, without notes.`,
        `**Count the pages, then the pictures.** 212 pages and 210 pictures: two are missing, and you know it the same day. Not in September.`,
        `**The file name says something.** An inventory number, a hyphen, the page number. The same number is written on the record and on the box of the original.`,
        `**The original goes back to its place, with its number.** Nothing is thrown away because “it has been scanned”.`,
      ], after: [
        `Also note who scanned, when, and with which setting. In five years, somebody will wonder why these three hundred pages are darker than the others.`,
      ] },
      { heading: 'The record: eight fields, always filled', body: [
        `This is the label of the shell. A record with forty fields, half of them empty, helps nobody. Eight fields filled everywhere change everything.`,
      ], list: [
        `**The title,** as it is written. If there is none, give one in square brackets: [Photograph of the square, seen from the north].`,
        `**The author,** or “unknown”. “Unknown” is information. An empty field is not.`,
        `**The date,** even a rough one: “about 1930”.`,
        `**The language, or languages.**`,
        `**The subject,** chosen from one common list. We come to it in a moment.`,
        `**The source.** Who gave it, where it comes from, what is known of its history.`,
        `**The rights.** Who allowed what, on what date, until when.`,
        `**The place of the original.** Room, cupboard, box, number.`,
      ], after: [
        `These fields look like those of Dublin Core, a vocabulary well known in this trade. If you follow known field names from the first day, you can exchange your records later without doing everything again.`,
        `**Decide too who types, and who rereads.** Two different people. And show the incomplete records in a list, every Monday: “37 documents without a date”. A short list gets emptied. A secret shame grows.`,
      ] },
      { heading: 'One question, twelve documents', body: [
        `Somebody asks for everything you have on “olive press”. In our collection, constructed for the example, twelve documents really speak of it. A thesis, a photograph album, a course, an old treatise, a register in Arabic. How many does this person find?`,
        `It depends on the work done before the question. There are five kinds of it. **Tick them, and watch the shells turn over.**`,
      ], visual: 'tiroir', after: [
        `If nothing is done, the search finds 1 document out of 12, the one whose file name happens to contain the right words. With titles typed properly, 3. With subject words alone, 4. With the text of the pages read by the machine, 5. **No single kind of work is enough.** All five together give the 12.`,
        `Look at two boxes in particular. Bringing spellings together is useless if nothing has been typed or read. And linking the languages is useless without subject words. The order matters. The autumn photograph has no text at all: no reading machine will find it. Somebody has to have written what it is about.`,
        `How to build the engine itself, with typing errors and synonyms, has its own page: [search in an application](${L.recherche}).`,
      ] },
      { heading: 'The list of words, before the machine', body: [
        `One document carries the word “olive tree”. Another, “olive growing”. A third, “olives (cultivation)”. Three people worked well, and the collection is cut in three. The solution is a list, on a sheet of paper, decided together.`,
      ], list: [
        `**One subject, one chosen word.** The other ways of saying it point to it. “Olive growing: see Olive tree.”`,
        `**Short at first.** Two hundred words that everybody knows are worth more than five thousand that nobody opens.`,
        `**In Arabic and in French, linked.** The same subject, two labels. And in Tamazight, if your collection calls for it.`,
        `**One single person adds a word.** The others suggest. The tool blocks free typing, with a “suggest” button.`,
        `**One person, one record.** The same name is written in Arabic, then in three ways in Latin letters. You create one record for the person, with all the spellings, and the documents point to it.`,
      ], after: [
        `**This list costs people, not machines.** Four meetings, a little patience. Decide it before you buy the scanner: it is what will tell the reader what you have.`,
      ] },
      { heading: '“95% correct”: what is missing?', body: [
        `Text recognition turns the picture of a page into text that can be searched. It is announced to you with a percentage. 95% sounds good. Let us do the sum.`,
        `A constructed example, with a simplification: the errors fall at random. A page of 2,000 characters. A word of 6 letters, written 100 times in the whole collection. For the search to find it, its six letters must all be right. **Move the percentage.**`,
      ], visual: 'plateau', after: [
        `At 95%, a page holds 100 errors, and the word is found 74 times out of 100. More than one time in four, it is there, and the search does not see it. At 90%, only 53 passages are found. At 99%, 94. At 99.9%, 99, and still 2 errors on the page.`,
        `**So ask for the measure on YOUR pages,** not on those of the demonstration. Printed French, printed Arabic, Arabic with its vowel marks and handwriting are four different tests. Handwriting and old scripts are harder: believe no figure before a sample from your own shelves.`,
        `Three habits protect the reader. The picture of the page stays beside the text. The text carries the words “read by a machine, errors possible”. And a button lets people correct, with somebody who approves. **The recognised text helps you find. It is never the original.**`,
      ] },
      { heading: 'The page where people really read', body: [
        `A lot of care goes into the home page. Readers spend their time on another one: the page of the open book. Here is what a good reading page can do.`,
      ], list: [
        `**Show the page, straight away.** Not a “Download” button, the page.`,
        `**Zoom into a plate** down to the pencil stroke, without reloading the whole book.`,
        `**Turn in the right direction.** An Arabic book opens from right to left. So do the arrows. Check with a book where the two languages follow each other. The other traps are in [an application in Arabic and in French](${L.bilingue}).`,
        `**A table of contents you can click,** and the true page number, the printed one, beside the number of the picture.`,
        `**A link to ONE page.** “Look at the plate, page 84”: the link opens page 84, not the cover.`,
        `**The source ready to copy.** Author, title, date, institution, page, address. Somebody who quotes you makes you known.`,
        `**The word you searched for, highlighted,** and the list of pages where it appears.`,
      ], after: [
        `Test it with somebody who has never seen the tool. One instruction only: “Find the drawing of the millstone.” Say nothing else. Watch their hands.`,
      ] },
      { heading: 'Listening to a book you cannot see', body: [
        `A blind person opens your scanned PDF. Their phone can read aloud. It says nothing. The W3C explains it simply: [a document made of scanned images of text is inherently inaccessible, and assistive technologies cannot read or extract the words](${L.pdf7}).`,
      ], list: [
        `**Real text under the picture.** Text recognition supplies it, and somebody corrects at least the titles and the table of contents.`,
        `**One sentence for each plate.** “Drawing of a screw press, seen from the side.” It serves the person who listens, and the search.`,
        `**Letters that grow.** Many people can see, but badly.`,
        `**Everything from the keyboard.** Turn the page, zoom, go back to the contents, without a mouse.`,
        `**Audio, when somebody has recorded it.** A human voice for the tales of the village is worth a whole chapter of technique.`,
      ], after: [
        `Ask a person concerned to do the test, not a checking program. Twenty minutes with them will change a list of priorities.`,
      ] },
      { heading: 'The 180 MB book and the phone in the village', body: [
        `Here is a book of 240 pages, a constructed example. As one single file, at 0.75 MB a page, it weighs 180 MB. The same book can also be prepared page by page for the screen, at 0.12 MB a page. The connection is 2 Mbit/s, so 0.25 MB per second.`,
        `The question that decides: how many pages will this person really open? **Move the number, and compare the two waves.**`,
      ], visual: 'maree', after: [
        `For 10 pages, page by page asks for 1.2 MB and 4.8 seconds. The whole file asks for 180 MB and 720 seconds, that is 12 minutes, even to see a single plate. And the 240 prepared pages weigh 28.8 MB: 115 seconds.`,
        `**But let us be honest: page by page is not always right.** A person who wants to read tonight, at their parents’ house, without a network, needs the whole file. In a LIGHT version. Offer both, and write the weight beside the button: “The whole book, 28.8 MB”. They will know what to do.`,
      ] },
      { heading: 'A library without internet', body: [
        `A reading room in the mountains. A bus. An industrial site where phones do not work. The book has to be there all the same.`,
      ], list: [
        `**The book that is kept.** One gesture, “keep on this phone”. The app says how much room it takes, and how to remove it.`,
        `**The page where you stopped,** found again on the other device when the network returns. The rules of that exchange are in [offline synchronisation](${L.horsligne}).`,
        `**The room without internet.** A small computer in the cupboard keeps a copy of the collection and serves it to the phones in the room, over a local Wi-Fi.`,
        `**The USB stick.** For a remote school: the chosen collection on a stick, with an index and a simple search, which open without installing anything.`,
        `**The date of the copy, in writing.** “Collection as of 1 December 2026.” A copy without a date ends up lying.`,
      ], after: [
        `An app is useful only if it brings this, or a real habit of reading. To consult a document once, a good site is enough.`,
      ] },
      { heading: 'Who may open what?', body: [
        `“Shall we put everything online?” “Shall we close everything?” Both answers are bad, because the question is badly put. Rights are not one button for the whole site. They are a FIELD in every record.`,
        `A document has at least six doors: see the record, see an extract, search inside, read on site, read from home, download. Here are four documents. The settings are ours, for the example. Yours come from what you have been allowed. **Choose a document.**`,
      ], visual: 'portes', after: [
        `The work that belongs to the institution opens its 6 doors, because a signed permission says so. The thesis with limited access opens 2, then the others on the date written down. The book under licence opens 5, without download, and for 3 people at a time in this example. **The document whose rights nobody knows opens 1: the record, and nothing else, until somebody has answered.**`,
        `That record alone is already useful. People know that the document exists, where it is, and whom to ask. And keep a trace of the question: to whom, on what day, with what answer.`,
        `Good software applies what you were allowed, document by document, and opens a door on the right date without anybody thinking about it. **It does not decide for you.** Who may change these fields, and how to keep the history of the changes: [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'Do people need an account to read?', body: [
        `Every form at the entrance makes people leave. So the rule is simple: no account, whenever that is possible.`,
      ], list: [
        `**Open to everybody.** The right choice for what you are allowed to show. One link, and people read.`,
        `**The university’s sign-in.** The same login as for the marks. Nobody creates a second password, and access closes when the person leaves the institution.`,
        `**A class, a group.** A code for the term, which expires by itself.`,
        `**Reading on site.** The document opens on the computers of the room, or on the library’s Wi-Fi, and nowhere else.`,
        `**A personal account,** only if it does something useful: find your page again, your notes, the books you kept.`,
      ], after: [
        `**What a person reads is nobody else’s business.** A book about an illness, a divorce, a debt. Record only what the service needs, and erase it when the service no longer needs it. For your reports, totals are enough: “this treatise was opened 60 times”, without names.`,
      ] },
      { heading: 'EPUB or PDF? A question of shape', body: [
        `A PDF is a photograph of the layout. An EPUB is a text that takes the shape of the screen. The W3C describes EPUB as [a format designed for dynamic layout: the content is formatted on the fly rather than set in pages in advance](${L.epub}).`,
      ], list: [
        `**A novel, an essay, a tale, read on a phone:** EPUB. The letters grow, the line is made again.`,
        `**A map, a score, a plate, an old book whose page itself matters:** the picture, or the PDF. The shape is part of the document.`,
        `**A manual with diagrams and tables:** try it on a real phone before you decide.`,
        `**An Arabic book:** check the direction of the pages, the vowel marks and the notes, on your readers’ device. Not only on the computer of the person who prepared it.`,
        `**Both,** when you can: the EPUB to read, the picture to check.`,
      ], after: [
        `Going from a scan to a clean EPUB takes a human rereading, from the first chapter to the last. Do it for the books people read from end to end, not for the whole collection.`,
      ] },
      { heading: 'Preventing copies: what you can do, what you cannot', body: [
        `A publisher asks: “How can we be sure that nobody will copy?” A frank answer: you cannot be sure. A person can photograph a screen. What you set is the effort.`,
      ], list: [
        `**Reading on screen, without download.** It slows people down. It also hinders the honest person who travels.`,
        `**A number of devices, or of people at the same time.** Written in the licence, counted by the tool, with a polite queue.`,
        `**The buyer’s name in the file.** Discreet, it makes people think before they share. It blocks nobody.`,
        `**A strong technical lock.** It protects more, and it brings breakdowns: the new device, the paid book that no longer opens. Plan who will answer.`,
        `**A good service.** Easy to buy, easy to open, page found again. That is a protection too.`,
      ], after: [
        `**Choose with the publisher, book by book,** and try for yourself the path of a reader who has paid. If it is more painful than the path of the copy, you are punishing the wrong person.`,
      ] },
      { heading: 'When readers fill the drawers', body: [
        `A living library receives. But what comes in without a check goes out in disorder. Two examples.`,
      ], list: [
        `**The thesis, deposited by the person who wrote it.** A route with four stops: deposit, check, permission, publication. At every stop, a name. The author sees where their work stands, without writing to anybody.`,
        `**What the second stop checks.** The file opens, the number of pages is right, the version is the final one, the fields are filled.`,
        `**The photograph, recognised by the village.** “The second from the left is the baker.” An “I recognise this” button under each picture, one field, one press.`,
        `**Somebody who approves,** before it is shown. Two families may recognise two bakers. Keep both suggestions, and write “according to”.`,
        `**A way to ask for removal.** A person who can be seen in a photo can write to you. Somebody answers.`,
      ], after: [
        `Give thanks by name, if the person agrees. “Identified thanks to…” brings in three more albums.`,
      ] },
      { heading: 'What will be left in twenty years?', body: [
        `The hard drive of that summer is in a drawer. One fall is enough. Keeping is a job, with a calendar. Here is the minimum.`,
      ], list: [
        `**Three copies, in different places.** One of them far away: another city, another building that will not burn with yours.`,
        `**One checksum for each file.** It is a small number computed from the content. If it changes, the file has changed. Check on fixed dates, and replace the damaged file with a good copy.`,
        `**Formats that are publicly described.** For documents in pages, the PDF Association describes [PDF/A, defined by the ISO 19005 standard, as a way to keep the look of a document over time, whatever tools created, stored or displayed it](${L.pdfa}).`,
        `**A copy that has already been restored.** At least once, on another machine, for real. The method is in [backups and tested restoration](${L.sauvegarde}).`,
        `**A complete export.** All the files, all the records, in a format that ANOTHER tool can read. Ask for it in the first year, not on the day you leave.`,
        `**A name for each task.** The person who scanned everything will leave one day.`,
      ], after: [
        `**Digital library software is a reader. The collection is the files and the records.** The first can be replaced. The second cannot. Where to put the copies, in Algeria or elsewhere: [where to host an application](${L.heberger}). And the upkeep of every month: [website maintenance](${L.maintenance}).`,
      ] },
      { heading: 'An address that can still be quoted', body: [
        `A student quotes your treatise in a dissertation. Ten years later, somebody clicks. Two things make it open, and two others let people find you from far away.`,
      ], list: [
        `**One permanent address for each document.** Short, made of a number, with no software name in it. If you change tools, the address stays and leads to the same treatise.`,
        `**A page for what can no longer be seen.** “This document was withdrawn on…” is better than an error.`,
        `**Records that others can harvest.** The OAI-PMH protocol presents itself as [a low-barrier mechanism for repositories to work together](${L.oai}): you expose your records, others come and collect them. Your documents appear in shared catalogues, and the reader comes back to you.`,
        `**Pictures that other viewers can open.** That is the idea of IIIF, [a set of open standards for delivering high-quality digital objects](${L.iiif}). Two halves of one manuscript, kept in two cities, can be read side by side.`,
      ], after: [
        `You do not need all of that on the first day. Ask only that nothing prevents it.`,
      ] },
      { heading: 'AI in the cabinet: it suggests, it shows the page', body: [
        `An AI can save a small team a great deal of time. It can also invent a book that does not exist, with a very convincing title. Here is where to put it.`,
      ], list: [
        `**It suggests a record.** Title, date, language, three subject words taken from YOUR list. Somebody accepts or corrects.`,
        `**It suggests a summary,** marked as such, reread before it is shown.`,
        `**It suggests a transcription** of a difficult page. A question mark stays on every doubtful word.`,
        `**It answers a question, with the PAGE.** “Which wood was used for the screw of the press?” The answer quotes the document and the page, and one click opens the picture.`,
        `**No page, no answer.** When it does not find, it tends to invent. So the tool must say: “I found nothing in the collection.” That is a good answer.`,
        `**It respects the doors.** A closed document must not come out in an answer.`,
      ], after: [
        `For a collection that must not leave the house, a private AI can run on the institution’s own servers: [deploying a model on your own servers](${L.llm}). What Symloop builds in AI is on [the AI page](${L.ai}).`,
      ] },
      { heading: 'The figures that help, and the one that misleads', body: [
        `“We have 4,000 documents online.” That is the figure for speeches. It counts scans, not readers served. Look at these instead, once a month.`,
      ], list: [
        `**Searches without a result.** The best to-do list there is. “Oil mill”, searched eleven times, zero answers: a pointer to “press” is missing.`,
        `**Documents never described.** The number must go down.`,
        `**Documents never opened.** Useless, or impossible to find? Open five of them to know.`,
        `**Pages asked for again.** A plate looked at twenty times deserves a better scan.`,
        `**Corrections suggested, and the time taken to answer them.**`,
        `**The checksum check:** done, on what date, how many files repaired.`,
      ], after: [
        `Then one question, put to three readers: “What did you come to look for, and did you find it?” No dashboard replaces that.`,
      ] },
      { heading: 'For the person in charge of IT', body: [
        `The words you will hear, each with a piece of advice.`,
      ], list: [
        `**Object storage.** A large warehouse where every file has a key. Advice: master files on one side, with very limited writing, light copies on the other.`,
        `**Image server and tiles.** The page is cut into small squares, and only those being looked at are sent. Advice: make them in advance for the pages read most.`,
        `**IIIF.** A common way to ask for a picture or a piece of a picture. Advice: useful as soon as you want to share plates with other institutions.`,
        `**Dublin Core.** Common field names. Advice: keep your own fields, and a table that translates them.`,
        `**OAI-PMH.** The harvesting of records. Advice: expose only the records you may expose, and test with a real harvester.`,
        `**PDF/A, EPUB.** To keep, to read. Advice: check the files with a validator, do not trust the extension.`,
        `**Text layer.** The recognised text, laid under the picture, with the place of every word. Advice: keep it separately as well, to redo it when the tools improve.`,
        `**Search index.** Advice: it is rebuilt from the records. Store nothing that exists only there.`,
        `**Processing queue.** Four thousand scans go through one by one, and a breakdown resumes where it stopped. Advice: a screen that shows what failed, with the reason.`,
        `**Checksums, persistent identifiers, export.** Advice: ask for these three on the first day. Adding them afterwards costs far more.`,
      ] },
      { heading: 'Use, connect or build', body: [
        `Let us be frank: **open-source library platforms exist, and they are enough for a good many institutions.** Look at them first. Two examples, in their own words.`,
      ], list: [
        `**DSpace** describes itself as [a turnkey repository application](${L.dspace}) that gives durable access to digital resources. To look at for theses and research work.`,
        `**Omeka** presents itself as [open-source platforms for sharing digital collections and creating online exhibits](${L.omeka}). To look at for an old collection, a museum, a class project.`,
        `**Use.** One or two languages, classic documents, somebody for the updates. To check on the tool itself: Arabic in the search and in the direction of the pages, rights for each document, the export.`,
        `**Connect.** The open-source platform stays in the middle. You build beside it what is missing: the students’ sign-in, the deposit of theses, a gentler reading page on a phone, text recognition.`,
        `**Build.** A reading app of your own, with subscriptions. Two languages and two alphabets that must really live together. Special documents: plans, scores, recordings. A deep link with an existing system. Or reading offline: then it is [custom software](${L.sm}).`,
      ], after: [
        `Install an open-source platform with twenty real documents before you decide. A week with it will tell you what is missing, in your own words.`,
      ] },
      { heading: 'When not to build', body: [
        `Five cases where development will not help you.`,
      ], list: [
        `**You have fewer than a few hundred simple documents.** A folder, a table, good names.`,
        `**Nobody has time to describe.** No software knows the baker in the photo. Find the two people first, then the tool.`,
        `**You do not have the permissions.** A beautiful app full of books you are not allowed to show closes on the day it opens.`,
        `**The collection is already online elsewhere,** from a legitimate source. Make a page of links with comments. That is a real service.`,
        `**The paper is in danger now.** Damp in the store room? Repair the roof. The software will wait.`,
      ], after: [
        `Come back when readers keep complaining about the same thing. You will know what to ask for.`,
      ] },
      { heading: 'Eight steps, each with its proof', body: [
        `Move on to the next one only when the proof is in front of you.`,
      ], preOrdered: [
        `**Twenty very different documents, from paper to reader.** A book, a plan, a photo, a handwritten page, two languages. Proof: somebody who does not know the titles finds the right page.`,
        `**The word list and the records.** Proof: two people describe the same document separately, and choose the same subjects.`,
        `**The scanning line.** Proof: two pictures are removed from a book on purpose, and the tool reports it.`,
        `**The recognised text.** Proof: the rate measured on your pages, in each language, in black and white.`,
        `**The reading page.** Proof: a plate opens on an old phone, on mobile data, and an Arabic book turns the right way.`,
        `**The doors.** Proof: an outsider tries to open a closed document, through the search, through the link, through the AI. Three failures.`,
        `**The keeping.** Proof: a test file is damaged on purpose, the check finds it, a good copy replaces it.`,
        `**The way out.** Proof: files and records, once exported, open in another tool.`,
      ], after: [
        `The first step contains the whole project, in small. Do not skip it to go and scan faster.`,
      ] },
      { heading: 'One page to send, the same to every company', body: [
        `One sheet, written with the person who will answer the readers. Send exactly the same one to everybody.`,
      ], preOrdered: [
        `**Which of the five libraries,** and the sentence that says its purpose.`,
        `**Who reads,** and three real questions you have been asked.`,
        `**How many documents and pages,** of what kinds, in what state.`,
        `**The languages and the alphabets.**`,
        `**What is already scanned:** formats, resolution, file names.`,
        `**What is already described:** a table, a register, nothing.`,
        `**Who will describe, who will reread,** how many hours a week.`,
        `**The rights:** what is yours, what is permitted, what is unknown.`,
        `**Who comes in:** everybody, one university, one room.`,
        `**Your readers’ connection,** and reading offline, yes or no.`,
        `**What must be connected:** students, subscriptions, sales, paper catalogue.`,
        `**Where the three copies will live,** and who will check them.`,
        `**What you want to take with you** on the day you change tools.`,
        `**What you do not want.** “No account needed to read”, for example.`,
      ], after: [
        `Attach five scans, including the worst. And to develop the sheet: [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies to create a digital library in Algeria', body: [
        `This page ranks nobody. And let us say it plainly: **we have not checked which of these companies have already built a digital library.** Ask them. Here are lists with their sources, according to your project.`,
      ], list: [
        `**A library connected to your systems:** [custom software development](${L.sm}).`,
        `**Company documents, with versions and rights:** [document management software in Algeria](${L.ged}).`,
        `**A website to show a collection:** the [web design agencies](${L.sites}).`,
        `**A reading app:** the [app development companies](${L.apps}).`,
        `**Questions put to the collection, with the page quoted:** the [AI companies](${L.ia}).`,
      ], after: [
        `Then seven questions, the same for all of them, ours included.`,
      ], ordered: [
        `**“Here are five scans. What rate of correct reading do you get, and how did you count it?”**`,
        `**“One Arabic book and one French book, side by side. Show us how the pages turn.”**`,
        `**“I am looking for a document whose title I do not know. Find it in front of us.”**`,
        `**“This document is closed until 2028. Show every place where it could leak.”** The search, the extract, the link, the AI.`,
        `**“A file is damaged. Who sees it, and when?”**`,
        `**“Show an online collection you have built.”** Look for something in it yourself.`,
        `**“We are leaving. In what format do we receive the files and the records?”** Ask to see the export.`,
      ] },
      { heading: 'Symloop: bring your worst scan', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **It writes the software. The scanning, the records, the permissions and the choice of works remain yours.**`,
        `Its way of working fits in four points.`,
      ], list: [
        `**A written scope before starting:** which of the five libraries, the fields of the record, the languages, the doors, and what the export contains.`,
        `**A demo every two weeks.** Come with the person who answers the readers, and a difficult question.`,
        `**The code and the accounts in the client’s name.** For another rule, on the master files for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [iOS and Android apps](${L.mobile}), then [write to us](${L.contact}). Three things are enough: five scans including the worst, your records as they are, and one question you could not answer. And if an open-source platform does the job, take it.`,
      ] },
      { heading: 'The questions people ask in front of the boxes', faq: [
        { q: 'What is the difference between a digital, an electronic and a virtual library?', a: `In everyday life, the three words mean the same thing: documents that people find and read on a screen. Some people keep “digital” for a collection that is described and preserved, “electronic” for books and journals bought under licence, and “virtual” for a site that gathers links. If somebody asks you for one, ask instead who will read, and what.` },
        { q: 'How can I create a digital library for free?', a: `For a small collection that you are allowed to share, a read-only folder and a table with title, author, date, language and subject are enough, starting tonight. A free library application adds the covers and a search, if somebody can install it and keep it up to date. The software can be free. The time spent describing the documents never is.` },
        { q: 'Which digital library software should I choose?', a: `Start from your documents, not from a list of tools. For theses, look at a repository platform such as DSpace. For a collection to exhibit, look at Omeka. Try with twenty real documents, some of them in Arabic, then check the search, the direction of the pages, the rights for each document and the export. Custom software is justified when these tools cannot follow your way of reading or your systems.` },
        { q: 'At what resolution should books be digitised?', a: `The Tesseract documentation advises at least 300 dots per inch for text recognition. At that setting, a letter of 1.6 mm is 18.9 pixels high. For tiny notes or fine plates, try 400 or 600, and look at the weight. Decide on ten of your worst pages, keep a master file, and make the light copies from it.` },
        { q: 'Does text recognition work in Arabic?', a: `Yes, there are tools that read printed Arabic, with errors. The result depends on the typeface, the paper, the vowel marks and the resolution of the scan. Ask for a measure on a sample of YOUR pages. In our constructed example, 95% of correct characters still leave 100 errors per page. So keep the picture beside the text, and plan a way to correct.` },
        { q: 'Can manuscripts be digitised?', a: `The picture, yes, with care: fragile manuscripts are handed to people whose trade it is. Reading by a machine is much harder than for print, and has to be tried on a few pages. A good record is useful straight away. Before putting anything online, ask the competent authority and whoever holds the rights.` },
        { q: 'Should I choose PDF or EPUB?', a: `EPUB for a text that people read for a long time on a phone, because the letters grow and the line adapts. PDF or the picture when the page itself matters: a map, a plate, an old book, a score. For a PDF library that is already full, begin by adding the text and the records. Move to EPUB only the books people read from end to end.` },
        { q: 'Am I allowed to put this book online?', a: `A software company cannot answer that question, and neither can this page. Ask the person or the house that holds the rights, the competent authority, or a lawyer, before it goes online. Meanwhile, publish the record alone, without the text. And note in that record whom you asked, on what day, and what the answer was.` },
        { q: 'Can people read without internet?', a: `Yes. An app can keep the chosen books on the phone, and find the page again when the network returns. A room can have a local copy of the collection, served by a small computer over Wi-Fi. A remote school can receive a USB stick with an index. In every case, write the date of the copy, and check that the rights allow this use.` },
        { q: 'Is an app better than a website?', a: `The website first. It opens everywhere, a link leads to one exact page, and a passing visitor reads without installing anything. A digital library app is justified for people who read every week, who read offline, or who have a subscription. If you do both, let them share the same records and the same rights.` },
        { q: 'How do we keep the files for a very long time?', a: `Three copies in different places, one of them far away. A checksum for each file, verified on fixed dates. Publicly described formats, such as PDF/A for documents in pages. A restoration tried for real. A complete export that can be opened elsewhere. And a named person for each task. The software will change several times in the meantime: that is expected.` },
        { q: 'What does the budget of a digital library depend on?', a: `On the number of pages and their state, the work of describing, the languages, the quality of text required, the rights to manage, reading offline, an app or not, and what has to be connected. The share of the people who describe can be larger than that of the software. Nobody can answer seriously without a written scope: ask for one, with twenty documents as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 6, text: 'Eight fields filled everywhere are worth more than forty left half empty.' },
      { after: 12, text: 'Write the weight beside the button. The reader will know what to do.' },
      { after: 21, text: 'No page, no answer.' },
    ],
    cta: { eyebrow: 'Your collection, your worst scan', title: 'What do you answer the person who does not know the title?', body: 'Take a real question from a reader, and look for the answer in your files, with a watch in your hand. Send us the question, five scans and your records as they are. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.biblio, kind: 'Lending', name: 'Running a library of paper books' },
      { href: L.recherche, kind: 'Search', name: 'Finding a text in spite of typing errors' },
      { href: L.archiver, kind: 'Archives', name: 'Filing a company’s documents' },
      { href: L.bilingue, kind: 'Languages', name: 'An application in Arabic and in French' },
      { href: L.roles, kind: 'Rights', name: 'Who sees what, who changes what' },
      { href: L.sauvegarde, kind: 'Backup', name: 'If the server dies tomorrow' },
    ] },
  },
  ar: {
    kind: 'جامعات، مجموعات قديمة، ناشرون، مؤسسات، تطبيقات قراءة · الجزائر · 2027',
    title: 'إنشاء مكتبة رقمية في الجزائر (2027): رقمنة الكتب، وملفات PDF، والبحث، والقراءة على الإنترنت',
    dek: 'المسح يراه الجميع. أما الوصف فلا يصفّق له أحد، وهو مع ذلك ما يصنع المكتبة. إليك كيف تنتقل من أربعة آلاف ملف إلى مكان يجد فيه الناس ما يبحثون عنه، ويقرؤون، ويدوم. أو كيف تستغني عن مطوّر.',
    publishedAt: 'ديسمبر 2026', readTime: '31 دقيقة قراءة', author: 'Symloop', about: ['إنشاء مكتبة رقمية', 'إنشاء مكتبة إلكترونية', 'تصميم مكتبة رقمية', 'مشروع مكتبة إلكترونية', 'رقمنة الكتب', 'برنامج مكتبة رقمية', 'تطبيق قراءة', 'التعرّف على النص', 'الحفظ الرقمي', 'مكتبة رقمية في الجزائر'],
    intro: [
      `**إنشاء مكتبة رقمية ليس ملء قرص بكتب ممسوحة.** هو أن يستطيع شخص لا يعرف المؤلف ولا العنوان أن يجد الصفحة المناسبة، ويقرأها، ويستشهد بها. الصدفة بلا بطاقة جميلة فقط. والمسح بلا وصف صورة فقط.`,
      `قد تدير جامعة أو معهداً أو مدرسة، فيها أطروحات ودروس وكتب قديمة. أو ترعى في جمعية أو مؤسسة أو عائلة مجموعة من الكتب والمخطوطات والصور. أو تنشر الكتب، وتريد مكاناً للقراءة على الإنترنت. أو تملك مؤسستك ثلاثين سنة من الكتيّبات والمخططات. أو تحلم بتطبيق قراءة بالعربية والفرنسية والأمازيغية. هذه الصفحة لك.`,
      `**هل تبحث فقط عن دخول إلى مكتبة رقمية موجودة، لإعداد مذكرة مثلاً؟** هذه الصفحة لا تعطيه. للنظام الوطني للتوثيق على الإنترنت (SNDL) [موقعه الرسمي](${L.sndl})، وهو يوجّه الأسئلة إلى المسؤول عن المكتبة في مؤسستك. ابدأ من هناك.`,
      `**توضيح واحد، مرة واحدة.** لحقوق المؤلف والإيداع والتراث والمخطوطات وبيانات الأشخاص قواعدها. اسأل عنها صاحب الحقوق أو الجهة المختصة أو محامياً قبل أن تضع أي عمل على الإنترنت. هذه الصفحة لا تلخّص أي قاعدة. والكتاب الذي وجدته ملف PDF على الإنترنت ليس كتاباً يحق لك أن تعيد نشره. أما المجموعة والقرّاء والأوزان وكل الأعداد فيما يلي فأمثلة مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'اسم الملف scan_0417.pdf', body: [
        `المشهد متخيَّل. صيفان من الرقمنة، وماسح لا يبرد، وأربعة آلاف ملف، وقرص صلب، وحفلة صغيرة. الجميع فخور، وهم على حق. وفي سبتمبر يكتب أحدهم: «هل عندكم الرسالة القديمة في شجر الزيتون، تلك التي رُسمت لوحاتها باليد؟»`,
        `نعم. هي هنا. اسمها scan_0417.pdf. وزنها 180 ميغابايت. ولا يمكن البحث عن كلمة في داخلها. وتنقصها لوحتان، ولا أحد يعرف على أي رفّ يوجد الأصل. ولا أحد يعرف أنها هي. فيكون الجواب: «نعتذر، ليست عندنا». **صُوّرت الكتب. أما المكتبة فلم تُصنع.**`,
      ], after: [
        `في خزانة عالم الطبيعة، لكل صدفة بطاقتها الصغيرة: ماذا، وأين، ومتى، ومن. ومن غيرها لا تعلّم أجمل عيّنة أحداً شيئاً. والأمر هنا كذلك.`,
        `ثلاث أفكار تحمل هذه الصفحة كلها. المسح هو الجزء الذي نراه، والوصف هو الجزء الذي يصنع المكتبة. والمجموعة يحكم عليها القارئ الذي لا يعرف العنوان. **والملف يجب أن يعيش بعد البرنامج، وبعد القرص، وبعد الشخص الذي مسحه.**`,
      ] },
      { heading: 'خمسون ملف PDF على الإنترنت هذا المساء، ومن غير مطوّر', body: [
        `عندك خمسون ملفاً، ولك حق مشاركتها، وقسم أو فريق ينتظرها؟ لا تدفع لأحد. إليك ثلاث طرق بسيطة.`,
      ], list: [
        `**مجلد مشترك.** رابط واحد للقراءة فقط، في الخدمة التي تستعملها أصلاً. أعطِ الملفات أسماء حقيقية: المؤلف، والعنوان، والسنة. وهذا وحده نصف بطاقة.`,
        `**جدول بجانب المجلد.** سطر لكل وثيقة: العنوان، والمؤلف، والتاريخ، واللغة، والموضوع، والرابط. يبحث الناس في الجدول ثم يفتحون الملف.`,
        `**تطبيق مكتبة حرّ جاهز للاستعمال.** يعرض الأغلفة، ويبحث في العناوين، ويفتح الكتب. ومن يرتاح مع الحاسوب يستطيع أن يجرّبه في مساء واحد، على جهاز في المكتب.`,
      ], after: [
        `احتفظ بالجدول، حتى إن غيّرت الأداة. ففي اليوم الذي تبني فيه شيئاً أكبر، سيُستورد الجدول لا المجلد.`,
        `أما البقية فللحالات التي لا يكفي فيها هذا: آلاف الصفحات، وأبجديتان، وحقوق تختلف من وثيقة إلى أخرى، وقرّاء لا تعرفهم.`,
      ] },
      { heading: 'خمس مكتبات لا يجمعها إلا الاسم', body: [
        `«نحتاج إلى مكتبة إلكترونية». أيّ مكتبة؟ انظر في كل واحدة إلى من يقرأ، وما الذي يسأل عنه، والعطل الذي يقتلها.`,
      ], preOrdered: [
        `**الجامعة أو المعهد.** يقرأ الطلبة والباحثون. ويسألون: «ما الذي كُتب هنا من قبل في هذا الموضوع؟» وما يقتلها: تصل الأطروحة على قرص مضغوط، وتدخل دُرجاً، ولا تخرج منه.`,
        `**المجموعة القديمة أو العائلة أو الجمعية.** يقرأ الفضوليون والمختصون وأهل القرية. ويسألون: «هل عندكم صورة للساحة قبل السوق المغطاة؟» وما يقتلها: الشخص الوحيد الذي كان يعرف الأماكن لم يكتب شيئاً.`,
        `**الناشر، أو تطبيق القراءة.** يقرأ المشتركون والأطفال وركاب الحافلة. ويسألون: «أين توقفت؟» وما يقتلها: القراءة أمتع في مكان آخر.`,
        `**الشركة أو المؤسسة.** يقرأ التقنيون والموظفون الجدد. ويسألون: «أين مخطط المضخة، آخر نسخة؟» وما يقتلها: نسختان من المخطط نفسه، ولا واحدة منهما تقول أيهما الصحيحة.`,
        `**المدرسة أو جمعية الحي.** يقرأ التلاميذ وأولياؤهم، على الهاتف. ويسألون: «ما الكتاب المطلوب غداً؟» وما يقتلها: تحتاج إلى حساب وكلمة مرور واتصال جيد.`,
      ], after: [
        `وهذا ما لن تجده هنا. إعارة الكتب الورقية ومتابعة إرجاعها: [برنامج تسيير المكتبة](${L.biblio}). ترتيب الأوراق الإدارية لشركة: [أرشفة الوثائق في المؤسسة](${L.archiver}) و[التسيير الإلكتروني للوثائق](${L.gedpost}). بيع الدروس: [منصة تكوين على الإنترنت](${L.formation}). نشر الأخبار: [إنشاء جريدة إلكترونية](${L.journal}).`,
        `**اختر واحدة فقط من الخمس للبداية.** فمشروع مكتبة إلكترونية يريد أن يخدم الجميع لا يعرف ماذا يضع في صفحته الأولى.`,
      ] },
      { heading: 'قبل الماسح: افرز، واختر، وعُدّ', body: [
        `الماسح يغريك بأن تبدأ من الرفّ الأول. قاوم أسبوعاً. كل كتاب لا تمسحه بلا فائدة يعطيك وقتاً لتصف كتاباً آخر.`,
      ], list: [
        `**اكتب الهدف في جملة واحدة.** «أن يجد هنا كل من يعدّ مذكرة عن الماء ما عندنا عن الماء». هذه الجملة هي التي ستقرر الترتيب.`,
        `**عُدّ.** كم وثيقة، وكم صفحة، وأي مقاسات، وأي لغات؟ قِس عشرة رفوف واضرب. فتقدير مكتوب خير من كلمة «كثير».`,
        `**اكتب ما لن يُمسح.** ما هو موجود على الإنترنت من مصدر مشروع: ضع رابطاً. وما هو تالف جداً: احفظه لأهل الاختصاص. وما لا إذن له: اكتب بطاقته، وانتظر في الباقي.`,
        `**ابدأ بما هو فريد.** ألبوم الصور الذي لا يملكه أحد غيرك يسبق كتاباً مدرسياً موجوداً في كل مكان.`,
        `**اصنع دفعة تجريبية** متنوعة جداً: عشرون وثيقة، ومنها أسوؤها. ستتعلم من عشرين وثيقة صعبة أكثر مما تتعلم من مئتي وثيقة سهلة.`,
      ], after: [
        `وعيّن شخصاً يملك حق قول «لا». فمن غيره تطول القائمة في كل اجتماع، وينتهي الصيف قبلها.`,
      ] },
      { heading: 'بأي دقة تكون رقمنة الكتب؟', body: [
        `سيقال لك: «300». وهي بداية جيدة: توثيق Tesseract، وهو برنامج حر للتعرّف على النص، يقول إنه [يعمل أفضل مع صور لا تقل دقتها عن 300 نقطة في البوصة](${L.tess}). لكن سؤالك الحقيقي غير ذلك: ما أصغر حرف في كتبك؟ حاشية في أسفل صفحة، أو شرح على خريطة، أو نقاط حرف عربي.`,
        `لنأخذ حرفاً مطبوعاً ارتفاعه 1.6 مم، وهو مثال مركّب. لا يحتفظ الماسح منه بالعدد نفسه من البكسلات في كل دقة. **غيّر الدقة، وانظر إلى الحرف.**`,
      ], visual: 'finesse', after: [
        `بدقة 150 نقطة في البوصة يشغل الحرف 9.4 بكسل من الارتفاع: نخمّنه. وبدقة 300 يشغل 18.9، وتصبح صفحة A4 بمقاس 2,481 × 3,507 بكسل، أي 26.1 ميغابايت بالألوان قبل الضغط. وبدقة 600 يصل الحرف إلى 37.8 بكسل، والصفحة إلى 104.4 ميغابايت: أربعة أضعاف وزن 300.`,
        `**فاختر إذن بحسب أصغر حرف عندك أنت، وجرّب على عشر صفحات، أسوئها،** قبل أن تطلق أربعة آلاف. فالمسح مرتين يكلّف صيفاً ثانياً. واحتفظ لكل صفحة بملف أصلي جيد الجودة لا يعدّله أحد. ومنه تُصنع النسخ الخفيفة للشاشة، كلما احتجت إليها.`,
      ] },
      { heading: 'الورق قبل الصورة', body: [
        `كتاب صمد مئة سنة قد يموت في عشر دقائق على لوح زجاج. هذا انضباط الورشة. هو ممل، لكنه يجنّبك الندم.`,
      ], list: [
        `**الكتاب المجلَّد لا يُبسط بالقوة.** نفتحه على شكل زاوية فوق حامل، ونصوّره من الأعلى. وإن طقطق ظهره توقفنا.`,
        `**الورق الهشّ يذهب إلى أهل المهنة.** عفن، أو حبر يتقشر، أو أوراق ملتصقة: لا تسلّمها لحسن النية وحده.`,
        `**بالألوان، إلا لسبب.** فالختم والحبر الأحمر وتصحيح بقلم الرصاص كلها تقول شيئاً. والرمادي يناسب نصاً مطبوعاً بالأسود بلا ملاحظات.`,
        `**نعدّ الصفحات ثم الصور.** 212 صفحة و210 صور: تنقص اثنتان، ونعرف ذلك في اليوم نفسه، لا في سبتمبر.`,
        `**اسم الملف يقول شيئاً.** رقم الجرد، ثم شَرطة، ثم رقم الصفحة. والرقم نفسه مكتوب على البطاقة وعلى علبة الأصل.`,
        `**يعود الأصل إلى مكانه ومعه رقمه.** لا نرمي شيئاً بحجة أنه «مُسح».`,
      ], after: [
        `وسجّل أيضاً من مسح، ومتى، وبأي إعداد. فبعد خمس سنوات سيتساءل أحدهم لماذا هذه الصفحات الثلاثمئة أغمق من غيرها.`,
      ] },
      { heading: 'البطاقة: ثمانية حقول، مملوءة دائماً', body: [
        `هذه هي بطاقة الصدفة. بطاقة فيها أربعون حقلاً نصفها فارغ لا تنفع أحداً. وثمانية حقول مملوءة في كل مكان تغيّر كل شيء.`,
      ], list: [
        `**العنوان** كما هو مكتوب. وإن لم يوجد، نضع عنواناً بين معقوفين: [صورة الساحة من جهة الشمال].`,
        `**المؤلف** أو «مجهول». فكلمة «مجهول» معلومة، والحقل الفارغ ليس معلومة.`,
        `**التاريخ** ولو تقريباً: «نحو 1930».`,
        `**اللغة أو اللغات.**`,
        `**الموضوع** مختاراً من قائمة مشتركة. وسنعود إليها بعد قليل.`,
        `**المصدر.** من أهداه، ومن أين جاء، وما نعرفه من تاريخه.`,
        `**الحقوق.** من أذن بماذا، وفي أي تاريخ، وإلى متى.`,
        `**مكان الأصل.** القاعة، والخزانة، والعلبة، والرقم.`,
      ], after: [
        `هذه الحقول تشبه حقول Dublin Core، وهي مفردات معروفة في هذه المهنة. وإن اتبعت أسماء حقول معروفة منذ اليوم الأول، أمكنك أن تتبادل بطاقاتك لاحقاً من غير أن تعيد كل شيء.`,
        `**وقرّر أيضاً من يكتب ومن يراجع.** شخصان مختلفان. واعرض البطاقات الناقصة في قائمة كل أسبوع: «37 وثيقة بلا تاريخ». فالقائمة القصيرة تُفرَّغ، والخجل المخفي يكبر.`,
      ] },
      { heading: 'سؤال واحد، واثنتا عشرة وثيقة', body: [
        `يطلب شخص كل ما عندك عن «معصرة زيتون». في مجموعتنا المركّبة للمثال، اثنتا عشرة وثيقة تتحدث عنها فعلاً. مذكرة، وألبوم صور، ودرس، ورسالة قديمة، وسجل مكتوب بالفرنسية. كم وثيقة سيجد؟`,
        `هذا يتوقف على العمل المنجز قبل سؤاله. وهو خمسة أنواع. **أشّر عليها، وانظر إلى الأصداف وهي تنقلب.**`,
      ], visual: 'tiroir', after: [
        `إن لم يُنجز شيء، وجد وثيقة واحدة: 1 من 12، تلك التي يحمل اسم ملفها الكلمات المناسبة صدفةً. وبعناوين مكتوبة جيداً: 3. وبكلمات الموضوع وحدها: 4. وبقراءة الآلة لنص الصفحات: 5. **لا يكفي أي عمل وحده.** والخمسة معاً تعطي 12.`,
        `انظر إلى خانتين بالذات. جمع صور الإملاء لا ينفع إن لم يُكتب شيء ولم يُقرأ شيء. وهو بالعربية عمل كبير: الهمزة، والتاء المربوطة، والتشكيل. وربط العربية بالفرنسية لا ينفع من غير كلمات الموضوع. فالترتيب مهم. أما صورة الخريف فلا نص فيها أصلاً: لن تجدها أي آلة قراءة. لا بد أن يكون أحد قد كتب عمّ تتحدث.`,
        `أما بناء محرك البحث نفسه، بالأخطاء والمرادفات، فله صفحته: [البحث داخل تطبيق](${L.recherche}).`,
      ] },
      { heading: 'قائمة الكلمات، قبل الآلة', body: [
        `وثيقة تحمل كلمة «زيتون». وثانية «زراعة الزيتون». وثالثة «أشجار الزيت». ثلاثة أشخاص عملوا بإتقان، والمجموعة مقطوعة إلى ثلاثة. والحل قائمة على ورقة، نقررها معاً.`,
      ], list: [
        `**لكل موضوع كلمة مختارة.** والعبارات الأخرى تحيل إليها. «زراعة الزيتون: انظر زيتون».`,
        `**قصيرة في البداية.** مئتا كلمة يعرفها الجميع خير من خمسة آلاف لا يفتحها أحد.`,
        `**بالعربية والفرنسية، مرتبطتين.** الموضوع نفسه بتسميتين. وبالأمازيغية أيضاً إن احتاجت مجموعتك إليها.`,
        `**شخص واحد يضيف كلمة.** والآخرون يقترحون. والأداة تمنع الكتابة الحرة، وفيها زر «اقترح».`,
        `**لكل شخص بطاقة واحدة.** الاسم نفسه يُكتب بالعربية، ثم بثلاث صور بالحروف اللاتينية. فننشئ بطاقة واحدة للشخص فيها كل صور كتابته، وتشير إليها الوثائق.`,
      ], after: [
        `**هذه القائمة تكلّف أشخاصاً لا آلات.** أربعة اجتماعات وقليل من الصبر. قرّرها قبل أن تشتري الماسح: فهي التي ستخبر القارئ بما عندك.`,
      ] },
      { heading: '«صحيح بنسبة 95%»: ما الذي ينقص؟', body: [
        `التعرّف على النص يحوّل صورة الصفحة إلى نص يمكن البحث فيه. ويُعرض عليك بنسبة مئوية. 95% رقم جميل. لنحسب.`,
        `مثال مركّب، وفيه تبسيط: الأخطاء موزّعة عشوائياً. صفحة من 2,000 حرف. وكلمة من 6 أحرف، مكتوبة 100 مرة في المجموعة كلها. ولكي يجدها البحث يجب أن تكون أحرفها الستة صحيحة. **حرّك النسبة.**`,
      ], visual: 'plateau', after: [
        `عند 95% تحمل الصفحة 100 خطأ، وتُوجد الكلمة 74 مرة من 100. أي إنها موجودة أمامنا، والبحث لا يراها، أكثر من مرة في كل أربع. وعند 90% لا يبقى إلا 53 موضعاً. وعند 99%: 94. وعند 99.9%: 99، ويبقى في الصفحة خطآن (2).`,
        `**اطلب إذن القياس على صفحاتك أنت،** لا على صفحات العرض. فالفرنسية المطبوعة، والعربية المطبوعة، والعربية المشكولة، وخط اليد أربعة اختبارات مختلفة. وخط اليد والخطوط القديمة أصعب: لا تصدّق أي رقم قبل عيّنة من عندك.`,
        `ثلاث عادات تحمي القارئ. صورة الصفحة تبقى بجانب النص. والنص يحمل عبارة «قرأته آلة، والأخطاء ممكنة». وزر يسمح بالتصحيح، ومعه شخص يوافق. **النص المقروء بالآلة يساعد على العثور. وليس هو الأصل أبداً.**`,
      ] },
      { heading: 'الصفحة التي نقرأ فيها فعلاً', body: [
        `تنال الصفحة الرئيسية كثيراً من العناية. أما القارئ فيقضي وقته في صفحة أخرى: صفحة الكتاب المفتوح. وهذا ما تحسنه صفحة قراءة جيدة.`,
      ], list: [
        `**أن تعرض الصفحة فوراً.** لا زر «تنزيل»، بل الصفحة.`,
        `**أن تكبّر لوحة** حتى أثر القلم، من غير إعادة تحميل الكتاب كله.`,
        `**أن تقلب في الاتجاه الصحيح.** الكتاب العربي يُفتح من اليمين إلى اليسار، والأسهم كذلك. وتحقق بكتاب تتتابع فيه اللغتان. وبقية المطبّات في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
        `**فهرس يُنقر عليه،** ورقم الصفحة الحقيقي المطبوع، بجانب رقم الصورة.`,
        `**رابط إلى صفحة واحدة.** «انظر اللوحة في الصفحة 84»: يفتح الرابط الصفحة 84، لا الغلاف.`,
        `**المصدر جاهز للنسخ.** المؤلف، والعنوان، والتاريخ، والمؤسسة، والصفحة، والعنوان الإلكتروني. فمن يستشهد بك يعرّف الناس بك.`,
        `**الكلمة المبحوث عنها مظلَّلة،** ومعها قائمة الصفحات التي تظهر فيها.`,
      ], after: [
        `جرّبها مع شخص لم ير الأداة من قبل. وبتعليمة واحدة: «جد رسم حجر الرحى». لا تقل شيئاً آخر. وراقب يديه.`,
      ] },
      { heading: 'أن تسمع كتاباً لا تراه', body: [
        `يفتح شخص كفيف ملف PDF الممسوح عندك. هاتفه يعرف كيف يقرأ بصوت عالٍ. لكنه لا يقول شيئاً. وتشرح W3C ذلك ببساطة: [الوثيقة المكوّنة من صور نص ممسوحة غير قابلة للوصول في ذاتها، ولا تستطيع التقنيات المساعدة أن تقرأ كلماتها](${L.pdf7}).`,
      ], list: [
        `**نص حقيقي تحت الصورة.** يوفّره التعرّف على النص، ويصحّح شخص العناوين والفهرس على الأقل.`,
        `**جملة لكل لوحة.** «رسم معصرة لولبية من الجانب». تنفع من يستمع، وتنفع البحث.`,
        `**حروف تكبر.** كثير من الناس يرون، لكن بصعوبة.`,
        `**كل شيء بلوحة المفاتيح.** قلب الصفحة، والتكبير، والعودة إلى الفهرس، من غير فأرة.`,
        `**الصوت، حين يسجّله أحد.** صوت إنسان يروي حكايات القرية يساوي فصلاً كاملاً من التقنية.`,
      ], after: [
        `اطلب التجربة من شخص معني بالأمر، لا من برنامج فحص. عشرون دقيقة معه تغيّر قائمة الأولويات.`,
      ] },
      { heading: 'كتاب من 180 ميغابايت وهاتف في القرية', body: [
        `هذا كتاب من 240 صفحة، وهو مثال مركّب. في ملف واحد، وبمعدل 0.75 ميغابايت للصفحة، يزن 180 ميغابايت. ويمكن أيضاً أن يُحضَّر صفحة بعد صفحة للشاشة، بمعدل 0.12 ميغابايت للصفحة. والاتصال 2 ميغابت في الثانية، أي 0.25 ميغابايت في الثانية.`,
        `والسؤال الذي يحسم: كم صفحة سيفتح هذا الشخص فعلاً؟ **حرّك العدد، وقارن بين الموجتين.**`,
      ], visual: 'maree', after: [
        `مقابل 10 صفحات، تحتاج طريقة الصفحة بعد الصفحة إلى 1.2 ميغابايت و4.8 ثانية. ويحتاج الملف الكامل إلى 180 ميغابايت و720 ثانية، أي 12 دقيقة، حتى لرؤية لوحة واحدة. والصفحات المحضَّرة كلها، وعددها 240، تزن 28.8 ميغابايت: 115 ثانية.`,
        `**لكن لنكن صادقين: طريقة الصفحة بعد الصفحة ليست على حق دائماً.** من يريد أن يقرأ هذا المساء في بيت أهله من غير شبكة يحتاج إلى الملف الكامل. في نسخة خفيفة. فقدّم الاثنين، واكتب الوزن بجانب الزر: «الكتاب كله، 28.8 ميغابايت». وسيعرف القارئ ماذا يفعل.`,
      ] },
      { heading: 'مكتبة من غير إنترنت', body: [
        `قاعة مطالعة في الجبل. حافلة. موقع صناعي لا تصل إليه شبكة الهاتف. ومع ذلك يجب أن يكون الكتاب هناك.`,
      ], list: [
        `**الكتاب المحفوظ.** حركة واحدة: «احفظه في هذا الهاتف». ويقول التطبيق كم يأخذ من مساحة، وكيف نحذفه.`,
        `**الصفحة التي توقفنا عندها،** نجدها على الجهاز الآخر حين تعود الشبكة. وقواعد هذا التبادل في [المزامنة من غير اتصال](${L.horsligne}).`,
        `**القاعة التي لا إنترنت فيها.** حاسوب صغير في الخزانة يحتفظ بنسخة من المجموعة ويقدّمها لهواتف القاعة عبر شبكة Wi-Fi محلية.`,
        `**مفتاح USB.** لمدرسة بعيدة: المجموعة المختارة على مفتاح، ومعها فهرس وبحث بسيط، تُفتح من غير تثبيت.`,
        `**تاريخ النسخة مكتوباً.** «المجموعة كما كانت في 1 ديسمبر 2026». فالنسخة التي لا تاريخ لها تنتهي إلى الكذب.`,
      ], after: [
        `لا ينفع التطبيق إلا إن جاء بهذا، أو بعادة قراءة حقيقية. ومن يريد وثيقة مرة واحدة يكفيه موقع جيد.`,
      ] },
      { heading: 'من يفتح ماذا؟', body: [
        `«نضع كل شيء على الإنترنت؟» «نغلق كل شيء؟» الجوابان سيئان، لأن السؤال مطروح خطأً. فالحقوق ليست زراً واحداً للموقع كله. هي حقل في كل بطاقة.`,
        `للوثيقة ستة أبواب على الأقل: رؤية البطاقة، ورؤية مقتطف، والبحث في الداخل، والقراءة في المكان، والقراءة من البيت، والتنزيل. إليك أربع وثائق. والإعدادات من وضعنا للمثال. أما إعداداتك فتأتي مما أُذن لك به. **اختر وثيقة.**`,
      ], visual: 'portes', after: [
        `العمل الذي تملكه المؤسسة يفتح أبوابه كلها، وعددها 6، لأن إذناً موقَّعاً يقول ذلك. والأطروحة المحدودة الوصول تفتح بابين (2)، ثم الباقي في التاريخ المكتوب. والكتاب المرخَّص يفتح 5 من غير تنزيل، ولعدد من القرّاء في آن واحد، وهو 3 في هذا المثال. **والوثيقة التي لا يعرف أحد حقوقها تفتح باباً واحداً (1): البطاقة، ولا شيء غيرها، إلى أن يجيب أحد.**`,
        `وهذه البطاقة وحدها نافعة منذ الآن. نعرف أن الوثيقة موجودة، وأين هي، ومن نسأل. واحتفظ بأثر السؤال: لمن وُجّه، وفي أي يوم، وبماذا أُجيب.`,
        `البرنامج الجيد يطبّق ما أُذن لك به، وثيقةً وثيقة، ويفتح باباً في التاريخ الصحيح من غير أن يفكر أحد في ذلك. **ولا يقرر مكانك.** أما من يستطيع تعديل هذه الحقول، وكيف نحفظ تاريخ التغييرات، ففي [الأدوار والصلاحيات وسجل التدقيق](${L.roles}).`,
      ] },
      { heading: 'هل نحتاج إلى حساب لنقرأ؟', body: [
        `كل استمارة عند المدخل تجعل أناساً يغادرون. فالقاعدة إذن بسيطة: لا حساب، كلما أمكن ذلك.`,
      ], list: [
        `**مفتوحة للجميع.** الاختيار الصحيح لما يحق لك أن تعرضه. رابط واحد، ونقرأ.`,
        `**الدخول بحساب الجامعة.** المعرّف نفسه المستعمل للنقاط. فلا ينشئ أحد كلمة مرور ثانية، ويُغلق الدخول حين يغادر الشخص المؤسسة.`,
        `**قسم أو مجموعة.** رمز للسداسي، ينتهي وحده.`,
        `**القراءة في المكان.** تُفتح الوثيقة على حواسيب القاعة أو على شبكة المكتبة، لا في مكان آخر.`,
        `**حساب شخصي،** فقط إن قدّم خدمة: أن تجد صفحتك وملاحظاتك وكتبك المحفوظة.`,
      ], after: [
        `**ما يقرؤه الشخص لا يعني أحداً غيره.** كتاب عن مرض، أو عن طلاق، أو عن دَين. لا تسجّل إلا ما تحتاج إليه الخدمة، وامحُه حين لا تعود تحتاج إليه. ولتقاريرك تكفي المجاميع: «فُتحت هذه الرسالة 60 مرة»، بلا أسماء.`,
      ] },
      { heading: 'EPUB أم PDF؟ مسألة شكل', body: [
        `ملف PDF صورة عن الإخراج. وملف EPUB نص يأخذ شكل الشاشة. وتصف W3C صيغة EPUB بأنها [مصمَّمة لإخراج ديناميكي: يُنسَّق المحتوى لحظة القراءة، بدل أن يُثبَّت في صفحات مسبقاً](${L.epub}).`,
      ], list: [
        `**رواية أو مقالة طويلة أو حكاية تُقرأ على الهاتف:** EPUB. تكبر الحروف، ويُعاد ترتيب السطر.`,
        `**خريطة أو نوتة موسيقية أو لوحة أو كتاب قديم تهمّ صفحته نفسها:** الصورة أو PDF. فالشكل جزء من الوثيقة.`,
        `**كتيّب فيه رسوم وجداول:** جرّبه على هاتف حقيقي قبل أن تقرر.`,
        `**كتاب عربي:** تحقق من اتجاه الصفحات والتشكيل والحواشي على جهاز قرّائك، لا على حاسوب من أعدّه فقط.`,
        `**الاثنان معاً** حين تستطيع: EPUB للقراءة، والصورة للتحقق.`,
      ], after: [
        `الانتقال من مسح إلى ملف EPUB نظيف يحتاج إلى مراجعة إنسان من أول فصل إلى آخره. افعل ذلك للكتب التي تُقرأ كاملة، لا للمجموعة كلها.`,
      ] },
      { heading: 'منع النسخ: ما نستطيعه وما لا نستطيعه', body: [
        `يسأل ناشر: «كيف نضمن ألا ينسخ أحد؟» الجواب الصريح: لا يمكن ضمان ذلك. فأي شخص يستطيع أن يصوّر شاشة. ما نضبطه هو مقدار الجهد.`,
      ], list: [
        `**القراءة على الشاشة من غير تنزيل.** تُبطئ النسخ. وتزعج أيضاً القارئ النزيه المسافر.`,
        `**عدد من الأجهزة، أو من الأشخاص في آن واحد.** مكتوب في الرخصة، وتعدّه الأداة، ومعه طابور انتظار مهذب.`,
        `**اسم المشتري داخل الملف.** خفيّ، يجعل المرء يفكر قبل المشاركة. ولا يمنع أحداً.`,
        `**قفل تقني قوي.** يحمي أكثر، ويأتي بأعطاله: الجهاز الجديد، والكتاب المدفوع الذي لم يعد يُفتح. فقرّر من سيجيب.`,
        `**خدمة جيدة.** شراء سهل، وفتح سهل، وصفحة نجدها حيث تركناها. وهذه حماية أيضاً.`,
      ], after: [
        `**اختر مع الناشر، كتاباً كتاباً،** وجرّب بنفسك طريق قارئ دفع ثمن كتابه. فإن كان أشقّ من طريق النسخ، فأنت تعاقب الشخص الخطأ.`,
      ] },
      { heading: 'حين يملأ القرّاء الأدراج', body: [
        `المكتبة الحية تستقبل. لكن ما يدخل بلا تدقيق يخرج فوضى. إليك مثالين.`,
      ], list: [
        `**الأطروحة، يودعها من كتبها.** طريق فيه أربع محطات: الإيداع، والتدقيق، والإذن، والنشر. وعند كل محطة اسم. ويرى صاحب العمل أين وصل من غير أن يراسل أحداً.`,
        `**ما تدقّقه المحطة الثانية.** الملف يُفتح، وعدد الصفحات صحيح، والنسخة هي النهائية، والحقول مملوءة.`,
        `**الصورة، يتعرّف عليها أهل القرية.** «الثاني من اليسار هو الخبّاز». زر «أعرف هذا» تحت كل صورة، وحقل واحد، وإرسال.`,
        `**شخص يوافق** قبل العرض. فقد تتعرّف عائلتان على خبّازَين مختلفين. نحتفظ بالاقتراحين، ونكتب «بحسب فلان».`,
        `**وسيلة لطلب السحب.** من يظهر في صورة يستطيع أن يكتب إليك. وهناك من يجيبه.`,
      ], after: [
        `اشكر الناس بأسمائهم إن وافقوا. فعبارة «تعرّف عليها فلان مشكوراً» تأتي بثلاثة ألبومات أخرى.`,
      ] },
      { heading: 'ماذا سيبقى بعد عشرين سنة؟', body: [
        `قرص ذلك الصيف في دُرج. وتكفي سقطة واحدة. الحفظ عمل له رزنامة. وهذا هو الحد الأدنى.`,
      ], list: [
        `**ثلاث نسخ في أماكن مختلفة.** إحداها بعيدة: مدينة أخرى، ومبنى آخر لا يحترق مع مبناك.`,
        `**بصمة لكل ملف.** هي رقم صغير يُحسب من المحتوى. إن تغيّر فقد تغيّر الملف. نتحقق في مواعيد ثابتة، ونستبدل الملف التالف بنسخة سليمة.`,
        `**صيغ موصوفة علناً.** للوثائق ذات الصفحات، تصف جمعية PDF Association صيغة [PDF/A، التي يحددها معيار ISO 19005، بأنها طريقة تحفظ مظهر الوثيقة عبر الزمن، أياً كانت الأدوات التي أنشأتها أو خزّنتها أو عرضتها](${L.pdfa}).`,
        `**نسخة سبق أن استُعيدت.** مرة واحدة على الأقل، على جهاز آخر، فعلاً لا كلاماً. والطريقة في [النسخ الاحتياطية والاستعادة المجرَّبة](${L.sauvegarde}).`,
        `**تصدير كامل.** كل الملفات وكل البطاقات، بصيغة تعرف أداة أخرى قراءتها. اطلبه في السنة الأولى، لا يوم الرحيل.`,
        `**اسم لكل مهمة.** فمن مسح كل شيء سيغادر يوماً.`,
      ], after: [
        `**برنامج المكتبة الرقمية قارئ. أما المجموعة فهي الملفات والبطاقات.** الأول يُستبدل، والثانية لا. أين تضع النسخ، في الجزائر أم في غيرها: [أين تستضيف تطبيقاً](${L.heberger}). وعناية كل شهر: [صيانة الموقع](${L.maintenance}).`,
      ] },
      { heading: 'عنوان يمكن الاستشهاد به بعد سنوات', body: [
        `تستشهد طالبة برسالتك القديمة في مذكرتها. وبعد عشر سنوات ينقر أحدهم على الرابط. أمران يجعلانه يُفتح، وأمران آخران يجعلان الناس يجدونك من بعيد.`,
      ], list: [
        `**عنوان دائم لكل وثيقة.** قصير، فيه رقم، ولا اسم برنامج فيه. فإن غيّرت الأداة بقي العنوان وأوصل إلى الرسالة نفسها.`,
        `**صفحة لما لم يعد ظاهراً.** «سُحبت هذه الوثيقة في…» خير من رسالة خطأ.`,
        `**بطاقات يستطيع غيرك جمعها.** يقدّم بروتوكول OAI-PMH نفسه بأنه [آلية سهلة المدخل لتعمل المستودعات معاً](${L.oai}): تعرض بطاقاتك، ويأتي غيرك ليأخذها. فتظهر وثائقك في فهارس مشتركة، ويعود القارئ إليك.`,
        `**صور تعرف عارضات أخرى كيف تفتحها.** هذه فكرة IIIF، وهي [مجموعة معايير مفتوحة لتقديم مواد رقمية عالية الجودة](${L.iiif}). فنصفا مخطوط واحد، محفوظان في مدينتين، يمكن أن يُقرآ جنباً إلى جنب.`,
      ], after: [
        `لا تحتاج إلى كل هذا في اليوم الأول. اطلب فقط ألا يمنعه شيء.`,
      ] },
      { heading: 'الذكاء الاصطناعي في الخزانة: يقترح، ويُري الصفحة', body: [
        `يستطيع الذكاء الاصطناعي أن يوفّر وقتاً كثيراً لفريق صغير. ويستطيع أيضاً أن يخترع كتاباً لا وجود له، بعنوان مقنع جداً. إليك أين تضعه.`,
      ], list: [
        `**يقترح بطاقة.** العنوان، والتاريخ، واللغة، وثلاث كلمات للموضوع من قائمتك أنت. ويوافق شخص أو يصحّح.`,
        `**يقترح ملخصاً** عليه علامة تدل على ذلك، ويُراجَع قبل عرضه.`,
        `**يقترح نسخاً لنص** صفحة صعبة. وتبقى علامة استفهام على كل كلمة مشكوك فيها.`,
        `**يجيب عن سؤال، ومعه الصفحة.** «أي خشب استُعمل للولب المعصرة؟» يذكر الجواب الوثيقة والصفحة، ونقرة واحدة تفتح الصورة.`,
        `**لا صفحة، فلا جواب.** حين لا يجد، يميل إلى الاختراع. فعلى الأداة أن تقول: «لم أجد شيئاً في المجموعة». وهذا جواب جيد.`,
        `**يحترم الأبواب.** فالوثيقة المغلقة لا يجوز أن تخرج في جواب.`,
      ], after: [
        `ولمجموعة لا يجوز أن تغادر المؤسسة، يمكن أن يعمل ذكاء اصطناعي خاص على خوادمها: [تشغيل نموذج على خوادمك](${L.llm}). وما تبنيه Symloop في هذا المجال في [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'أرقام تنفع، ورقم يخدع', body: [
        `«عندنا 4,000 وثيقة على الإنترنت». هذا رقم الخطب. يعدّ ما مُسح، لا من خُدم. انظر بدلاً منه إلى هذه، مرة في الشهر.`,
      ], list: [
        `**عمليات البحث التي لا نتيجة لها.** هي أفضل قائمة عمل. «طاحونة زيت» بحث عنها الناس 11 مرة، ولا جواب: تنقص إحالة إلى «معصرة».`,
        `**الوثائق التي لم توصف قط.** يجب أن ينزل العدد.`,
        `**الوثائق التي لم تُفتح قط.** أهي بلا فائدة، أم لا يجدها أحد؟ افتح خمساً منها لتعرف.`,
        `**الصفحات التي تُطلب من جديد.** لوحة نظر إليها الناس عشرين مرة تستحق مسحاً أفضل.`,
        `**التصحيحات المقترحة، والوقت اللازم للرد عليها.**`,
        `**فحص البصمات:** أُجري، وفي أي تاريخ، وكم ملفاً أُصلح.`,
      ], after: [
        `ثم سؤال واحد لثلاثة قرّاء: «عمّ جئت تبحث، وهل وجدته؟» لا تغني عن ذلك أي لوحة أرقام.`,
      ] },
      { heading: 'لمسؤول المعلوماتية', body: [
        `الكلمات التي ستسمعها، ومع كل واحدة نصيحة.`,
      ], list: [
        `**التخزين الكائني.** مستودع كبير لكل ملف فيه مفتاح. النصيحة: الملفات الأصلية في جهة، والكتابة فيها محدودة جداً، والنسخ الخفيفة في جهة أخرى.`,
        `**خادم الصور والمربعات.** تُقطع الصفحة إلى مربعات صغيرة، ولا يُرسل إلا ما ننظر إليه. النصيحة: حضّرها مسبقاً للصفحات الأكثر قراءة.`,
        `**IIIF.** طريقة مشتركة لطلب صورة أو جزء من صورة. النصيحة: مفيدة حالما تريد مشاركة لوحات مع مؤسسات أخرى.`,
        `**Dublin Core.** أسماء حقول مشتركة. النصيحة: احتفظ بحقولك أنت، ومعها جدول يترجمها.`,
        `**OAI-PMH.** جمع البطاقات. النصيحة: لا تعرض إلا البطاقات المأذون بها، وجرّب مع أداة جمع حقيقية.`,
        `**PDF/A وEPUB.** للحفظ وللقراءة. النصيحة: افحص الملفات بمدقّق، ولا تصدّق الامتداد.`,
        `**طبقة النص.** النص المقروء بالآلة، موضوعاً تحت الصورة، ومعه مكان كل كلمة. النصيحة: احفظه منفصلاً أيضاً، لتعيده حين تتقدم الأدوات.`,
        `**فهرس البحث.** النصيحة: يُعاد بناؤه من البطاقات. لا تخزّن فيه شيئاً لا يوجد إلا فيه.`,
        `**طابور المعالجة.** تمرّ أربعة آلاف صورة واحدة بعد أخرى، وبعد العطل نستأنف من حيث توقفنا. النصيحة: شاشة تُظهر ما فشل، ومعه السبب.`,
        `**البصمات والمعرّفات الدائمة والتصدير.** النصيحة: هذه الثلاثة تُطلب في اليوم الأول. وإضافتها لاحقاً تكلّف أكثر بكثير.`,
      ] },
      { heading: 'أن تأخذ، أو تربط، أو تبني', body: [
        `لنكن صريحين: **توجد منصات مكتبات حرة، وهي تكفي عدداً غير قليل من المؤسسات.** انظر إليها أولاً. إليك مثالين بكلماتهما.`,
      ], list: [
        `**DSpace** يصف نفسه بأنه [تطبيق مستودع جاهز للاستعمال](${L.dspace}) يتيح وصولاً دائماً إلى الموارد الرقمية. انظر إليه للأطروحات وأعمال البحث.`,
        `**Omeka** يقدّم نفسه بأنه [منصات حرة لمشاركة المجموعات الرقمية وإنشاء معارض على الإنترنت](${L.omeka}). انظر إليه لمجموعة قديمة أو متحف أو مشروع قسم.`,
        `**أن تأخذ.** لغة أو لغتان، ووثائق عادية، وشخص للتحديثات. وما يجب التحقق منه في الأداة نفسها: العربية في البحث وفي اتجاه الصفحات، والحقوق لكل وثيقة، والتصدير.`,
        `**أن تربط.** تبقى المنصة الحرة في الوسط. ونبني بجانبها ما ينقص: دخول الطلبة، وإيداع الأطروحات، وصفحة قراءة ألطف على الهاتف، والتعرّف على النص.`,
        `**أن تبني.** تطبيق قراءة خاص بك، فيه اشتراكات. أو لغتان وأبجديتان يجب أن تعيشا معاً حقاً. أو وثائق خاصة: مخططات ونوتات وتسجيلات. أو ربط عميق بنظام موجود. أو قراءة من غير شبكة: وعندها هو [برنامج على المقاس](${L.sm}).`,
      ], after: [
        `ثبّت منصة حرة وجرّبها بعشرين وثيقة حقيقية قبل أن تقرر. أسبوع معها سيخبرك بما ينقصك، بكلماتك أنت.`,
      ] },
      { heading: 'متى لا يجب أن تبني', body: [
        `خمس حالات لن يساعدك فيها التطوير.`,
      ], list: [
        `**عندك أقل من بضع مئات من الوثائق البسيطة.** مجلد، وجدول، وأسماء جيدة.`,
        `**لا أحد عنده وقت للوصف.** لا برنامج يعرف الخبّاز الذي في الصورة. جد الشخصين أولاً، ثم الأداة.`,
        `**ليس عندك الإذن.** تطبيق جميل مليء بكتب لا يحق لك عرضها يُغلق يوم افتتاحه.`,
        `**المجموعة موجودة على الإنترنت في مكان آخر،** من مصدر مشروع. اصنع صفحة روابط مع تعليقات. وهذه خدمة حقيقية.`,
        `**الورق في خطر الآن.** رطوبة في المخزن؟ أصلح السقف. والبرنامج ينتظر.`,
      ], after: [
        `عد حين يشتكي القرّاء من الشيء نفسه كل مرة. ستعرف عندئذ ماذا تطلب.`,
      ] },
      { heading: 'ثماني خطوات، ومع كل خطوة دليلها', body: [
        `لا ننتقل إلى التالية إلا حين يكون الدليل أمام أعيننا.`,
      ], preOrdered: [
        `**عشرون وثيقة مختلفة جداً، من الورق إلى القارئ.** كتاب، ومخطط، وصورة، وصفحة بخط اليد، ولغتان. الدليل: شخص لا يعرف العناوين يجد الصفحة المناسبة.`,
        `**قائمة الكلمات والبطاقات.** الدليل: شخصان يصفان الوثيقة نفسها كل على حدة، ويختاران الموضوعات نفسها.`,
        `**سلسلة المسح.** الدليل: ننزع صورتين من كتاب عمداً، فتنبّهنا الأداة.`,
        `**النص المقروء بالآلة.** الدليل: النسبة مقيسة على صفحاتك، في كل لغة، ومكتوبة بوضوح.`,
        `**صفحة القراءة.** الدليل: لوحة تُفتح على هاتف قديم ببيانات الهاتف، وكتاب عربي يُقلب في الاتجاه الصحيح.`,
        `**الأبواب.** الدليل: يحاول شخص من الخارج أن يفتح وثيقة مغلقة بالبحث، وبالرابط، وبالذكاء الاصطناعي. ويفشل ثلاث مرات.`,
        `**الحفظ.** الدليل: نُتلف ملف تجربة عمداً، فيكشفه الفحص، وتحلّ محله نسخة سليمة.`,
        `**الخروج.** الدليل: الملفات والبطاقات، بعد تصديرها، تُفتح في أداة أخرى.`,
      ], after: [
        `الخطوة الأولى تحمل المشروع كله مصغَّراً. لا تقفز فوقها لكي تمسح أسرع.`,
      ] },
      { heading: 'صفحة واحدة ترسلها، هي نفسها لكل شركة', body: [
        `ورقة واحدة، تكتبها مع الشخص الذي سيجيب القرّاء. وأرسل الورقة نفسها تماماً إلى الجميع.`,
      ], preOrdered: [
        `**أيّ المكتبات الخمس،** والجملة التي تقول هدفها.`,
        `**من يقرأ،** وثلاثة أسئلة حقيقية طُرحت عليك.`,
        `**كم وثيقة وكم صفحة،** ومن أي نوع، وفي أي حالة.`,
        `**اللغات والأبجديات.**`,
        `**ما مُسح من قبل:** الصيغ، والدقة، وأسماء الملفات.`,
        `**ما وُصف من قبل:** جدول، أو سجل، أو لا شيء.`,
        `**من سيصف ومن سيراجع،** وكم ساعة في الأسبوع.`,
        `**الحقوق:** ما هو لك، وما أُذن به، وما نجهله.`,
        `**من يدخل:** الجميع، أو جامعة، أو قاعة.`,
        `**اتصال قرّائك،** والقراءة من غير شبكة: نعم أم لا.`,
        `**ما يجب ربطه:** الطلبة، والاشتراكات، والمبيعات، والفهرس الورقي.`,
        `**أين تعيش النسخ الثلاث،** ومن يفحصها.`,
        `**ما تريد أن تأخذه معك** يوم تغيّر الأداة.`,
        `**ما لا تريده.** «لا حساب من أجل القراءة»، مثلاً.`,
      ], after: [
        `أرفق خمس صفحات ممسوحة، ومنها أسوؤها. ولتوسيع الورقة: [دفتر شروط تطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء مكتبة رقمية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها بوضوح: **لم نتحقق أيُّ هذه الشركات سبق لها أن بنت مكتبة رقمية.** اسألها. وهذه قوائم مع مصادرها، بحسب مشروعك.`,
      ], list: [
        `**مكتبة مرتبطة بأنظمتك:** [تطوير البرامج على المقاس](${L.sm}).`,
        `**وثائق مؤسسة، بنسخ وصلاحيات:** [برامج تسيير الوثائق في الجزائر](${L.ged}).`,
        `**موقع لعرض مجموعة، أو تصميم مكتبة رقمية صغيرة:** [وكالات إنشاء المواقع](${L.sites}).`,
        `**تطبيق قراءة:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**أسئلة تُطرح على المجموعة، ومع الجواب صفحته:** [شركات الذكاء الاصطناعي](${L.ia}).`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها للجميع، ومنهم شركتنا.`,
      ], ordered: [
        `**«هذه خمس صفحات ممسوحة. ما نسبة القراءة الصحيحة التي تحصلون عليها، وكيف حسبتموها؟»**`,
        `**«كتاب عربي وكتاب فرنسي جنباً إلى جنب. أرونا كيف تُقلب الصفحات».**`,
        `**«أبحث عن وثيقة لا أعرف عنوانها. جدوها أمامنا».**`,
        `**«هذه الوثيقة مغلقة إلى 2028. أرونا كل مكان قد تتسرب منه».** البحث، والمقتطف، والرابط، والذكاء الاصطناعي.`,
        `**«تلف ملف. من يراه، ومتى؟»**`,
        `**«أرونا مجموعة على الإنترنت بنيتموها».** وابحث فيها عن شيء بنفسك.`,
        `**«نحن راحلون. بأي صيغة نستلم الملفات والبطاقات؟»** واطلب أن ترى التصدير.`,
      ] },
      { heading: 'Symloop: هات أسوأ صفحة ممسوحة عندك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي، ومنها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا. **هي تكتب البرنامج. أما الرقمنة والبطاقات والأذون واختيار الأعمال فتبقى لكم.**`,
        `وطريقة عملها في أربع نقاط.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** أيّ المكتبات الخمس، وحقول البطاقة، واللغات، والأبواب، وما يحويه التصدير.`,
        `**عرض كل أسبوعين.** تعال مع الشخص الذي يجيب القرّاء، ومعكما سؤال صعب.`,
        `**الكود والحسابات باسم العميل.** ومن أراد قاعدة أخرى، للملفات الأصلية مثلاً، فليطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يمكنك قراءته في مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft}) وعلى [تطبيقات iOS وAndroid](${L.mobile})، ثم [راسلنا](${L.contact}). تكفي ثلاثة أشياء: خمس صفحات ممسوحة منها أسوؤها، وبطاقاتك كما هي، وسؤال لم تعرف كيف تجيب عنه. وإن كفتك منصة حرة، فخذها.`,
      ] },
      { heading: 'أسئلة تُطرح أمام العلب', faq: [
        { q: 'ما الفرق بين المكتبة الرقمية والمكتبة الإلكترونية والمكتبة الافتراضية؟', a: `في الحياة اليومية تدل الكلمات الثلاث على الشيء نفسه: وثائق نجدها ونقرؤها على شاشة. وهناك من يخصّ «الرقمية» بمجموعة موصوفة ومحفوظة، و«الإلكترونية» بكتب ومجلات مشتراة برخصة، و«الافتراضية» بموقع يجمع روابط. فإن طلب منك أحد واحدة منها، فاسأله بالأحرى من سيقرأ، وماذا.` },
        { q: 'كيف يمكن إنشاء مكتبة إلكترونية مجاناً؟', a: `لمجموعة صغيرة يحق لك أن تشاركها، يكفي هذا المساء مجلد للقراءة فقط وجدول فيه العنوان والمؤلف والتاريخ واللغة والموضوع. وتطبيق مكتبة حر يضيف الأغلفة والبحث، إن وُجد من يثبّته ويحدّثه. قد يكون البرنامج مجانياً. أما وقت وصف الوثائق فليس مجانياً أبداً.` },
        { q: 'أي برنامج أختار لمكتبة رقمية؟', a: `انطلق من وثائقك، لا من قائمة أدوات. للأطروحات انظر إلى منصة مستودع مثل DSpace. ولمجموعة تريد عرضها انظر إلى Omeka. جرّب بعشرين وثيقة حقيقية فيها العربية، ثم تحقق من البحث واتجاه الصفحات والحقوق لكل وثيقة والتصدير. ويصبح البرنامج على المقاس مبرَّراً حين لا تستطيع هذه الأدوات أن تتبع طريقتك في القراءة أو أنظمتك.` },
        { q: 'بأي دقة يجب مسح الكتب؟', a: `ينصح توثيق Tesseract بما لا يقل عن 300 نقطة في البوصة للتعرّف على النص. وبهذه الدقة يشغل حرف ارتفاعه 1.6 مم 18.9 بكسل من الارتفاع. وللحواشي الصغيرة جداً أو اللوحات الدقيقة جرّب 400 أو 600، وانظر إلى الوزن. قرّر بناءً على عشر من أسوأ صفحاتك، واحتفظ بملف أصلي، واصنع منه النسخ الخفيفة.` },
        { q: 'هل يعمل التعرّف على النص بالعربية؟', a: `نعم، توجد أدوات تقرأ العربية المطبوعة، مع أخطاء. وتتوقف النتيجة على الخط والورق والتشكيل ودقة المسح. اطلب قياساً على عيّنة من صفحاتك أنت. وفي مثالنا المركّب، تترك نسبة 95% من الأحرف الصحيحة 100 خطأ في الصفحة. فاحتفظ بالصورة بجانب النص، وهيّئ طريقة للتصحيح.` },
        { q: 'هل يمكن رقمنة المخطوطات؟', a: `الصورة، نعم، باحتياطات: فالمخطوطات الهشة تُسلَّم إلى أهل المهنة. أما قراءتها بالآلة فأصعب بكثير من قراءة المطبوع، ويجب أن تُجرَّب على بضع صفحات. والبطاقة الجيدة تنفع فوراً. وقبل أي نشر على الإنترنت اسأل الجهة المختصة ومن يملك الحقوق.` },
        { q: 'هل أختار PDF أم EPUB؟', a: `صيغة EPUB لنص يُقرأ طويلاً على الهاتف، لأن الحروف تكبر والسطر يتكيّف. وصيغة PDF أو الصورة حين تهمّ الصفحة نفسها: خريطة، أو لوحة، أو كتاب قديم، أو نوتة. وإن كانت عندك مكتبة ملفات PDF مليئة، فابدأ بإضافة النص والبطاقات. وحوّل إلى EPUB الكتب التي تُقرأ كاملة فقط.` },
        { q: 'هل يحق لي أن أضع هذا الكتاب على الإنترنت؟', a: `لا تستطيع شركة برمجيات أن تجيب عن هذا السؤال، ولا هذه الصفحة. اسأل الشخص أو الدار صاحبة الحقوق، أو الجهة المختصة، أو محامياً، قبل النشر. وفي الانتظار انشر البطاقة وحدها من غير النص. وسجّل في هذه البطاقة من سألت، وفي أي يوم، وبماذا أُجبت.` },
        { q: 'هل تمكن القراءة من غير إنترنت؟', a: `نعم. يستطيع تطبيق أن يحفظ الكتب المختارة في الهاتف، وأن يجد الصفحة حين تعود الشبكة. ويمكن أن تكون في قاعة نسخة محلية من المجموعة يقدّمها حاسوب صغير عبر Wi-Fi. ويمكن أن تستلم مدرسة بعيدة مفتاح USB فيه فهرس. وفي كل الحالات اكتب تاريخ النسخة، وتحقق أن الحقوق تسمح بهذا الاستعمال.` },
        { q: 'أيهما أفضل، تطبيق أم موقع؟', a: `الموقع أولاً. يُفتح في كل مكان، ويوصل الرابط إلى صفحة بعينها، ويقرأ الزائر العابر من غير تثبيت شيء. ويصبح تطبيق المكتبة الرقمية مبرَّراً لمن يقرأ كل أسبوع، أو يقرأ من غير شبكة، أو له اشتراك. وإن فعلت الاثنين، فليتشاركا البطاقات نفسها والحقوق نفسها.` },
        { q: 'كيف نحفظ الملفات زمناً طويلاً جداً؟', a: `ثلاث نسخ في أماكن مختلفة، إحداها بعيدة. وبصمة لكل ملف تُفحص في مواعيد ثابتة. وصيغ موصوفة علناً، مثل PDF/A للوثائق ذات الصفحات. واستعادة جُرّبت فعلاً. وتصدير كامل يُفتح في مكان آخر. وشخص مسمّى لكل مهمة. وسيتغير البرنامج عدة مرات خلال ذلك: وهذا متوقع.` },
        { q: 'علامَ تتوقف ميزانية مكتبة رقمية؟', a: `على عدد الصفحات وحالتها، وعمل الوصف، واللغات، وجودة النص المطلوبة، والحقوق التي يجب تسييرها، والقراءة من غير شبكة، ووجود تطبيق أو لا، وما يجب ربطه. وقد يفوق نصيب من يصفون نصيب البرنامج. ولا يستطيع أحد أن يجيب بجدية من غير نطاق مكتوب: اطلبه، ومعه عشرون وثيقة خطوةً أولى.` },
      ] },
    ],
    pullQuotes: [
      { after: 6, text: 'ثمانية حقول مملوءة في كل مكان خير من أربعين حقلاً نصفها فارغ.' },
      { after: 12, text: 'اكتب الوزن بجانب الزر. وسيعرف القارئ ماذا يفعل.' },
      { after: 21, text: 'لا صفحة، فلا جواب.' },
    ],
    cta: { eyebrow: 'مجموعتك، وأسوأ صفحة ممسوحة عندك', title: 'بماذا تجيب من لا يعرف العنوان؟', body: 'خذ سؤالاً حقيقياً من قارئ، وابحث عن جوابه في ملفاتك والساعة في يدك. ثم أرسل إلينا السؤال، وخمس صفحات ممسوحة، وبطاقاتك كما هي. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.biblio, kind: 'إعارة', name: 'تسيير مكتبة كتب ورقية' },
      { href: L.recherche, kind: 'بحث', name: 'العثور على نص رغم الأخطاء' },
      { href: L.archiver, kind: 'أرشيف', name: 'ترتيب وثائق المؤسسة' },
      { href: L.bilingue, kind: 'لغات', name: 'تطبيق بالعربية والفرنسية' },
      { href: L.roles, kind: 'حقوق', name: 'من يرى ماذا، ومن يعدّل ماذا' },
      { href: L.sauvegarde, kind: 'نسخ احتياطي', name: 'إن تعطّل الخادم غداً' },
    ] },
  },
};

const KEYWORDS = "créer une bibliothèque numérique, créer une bibliothèque virtuelle, bibliothèque en ligne, bibliothèque numérique PDF, logiciel bibliothèque numérique, application bibliothèque numérique, numériser des livres, bibliothèque numérique en Algérie, create a digital library, digital library website, digital library software, digitise books, digital library Algeria, إنشاء مكتبة رقمية, إنشاء مكتبة إلكترونية, تصميم مكتبة رقمية, مشروع مكتبة إلكترونية, رقمنة الكتب, مكتبة رقمية في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
