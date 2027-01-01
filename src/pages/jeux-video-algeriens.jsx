// /jeux-video-algeriens/ — source page: verified list of games whose developer or studio states a link with Algeria
// (FR / EN / AR). Data: src/data/sources/algeria-video-games.js. Every count covers only the games checked against the
// four criteria; Symloop has no game here, is listed in addition and is not counted. No name of a person, no price,
// no rating, no download count, no award.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import PadAd from '../components/shop/PadAd';
import PadFilm from '../components/shop/PadFilm';
import { GAMES, STUDIOS, VERIFIED_ON } from '../data/sources/algeria-video-games';

const CREATE = '/blog/creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores/';
const PUBLISH = '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/';
const MONEY = '/blog/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles/';

const CHECKED = GAMES.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const having = (k) => CHECKED.filter((x) => x.services.includes(k));
const count = (k) => having(k).length;
const PLAY = CHECKED.filter((x) => x.play);
const ADS = PLAY.filter((x) => x.play.ads).length;
const IAP = PLAY.filter((x) => x.play.iap).length;
const BY_ADDRESS = CHECKED.filter((x) => x.link === 'play').length;
const BY_WORDS = CHECKED.filter((x) => x.link === 'studio').length;
const JOIN = { fr: [', ', ' et '], en: [', ', ' and '], ar: ['، ', ' و'] };
const list = (rows, L) => { const n = rows.map((x) => (/^[\u0600-\u06FF]/.test(x.name) ? `«${x.name}»` : x.name)); return n.length < 2 ? n[0] : n.slice(0, -1).join(JOIN[L][0]) + JOIN[L][1] + n[n.length - 1]; };
const withKey = (k, L) => list(having(k), L);
const CLIENT_STUDIOS = STUDIOS.filter((x) => x.clients);

const GENRES = {
  fr: { builder: 'Construit des applications (aucun jeu dans la liste)', action: 'Action, aventure et plateforme', logic: 'Réflexion et casse-tête', board: 'Jeux de plateau et jeux entre amis', words: 'Jeux de mots', sim: 'Simulation et stratégie', quiz: 'Quiz et jeux éducatifs', horror: 'Horreur' },
  en: { builder: 'Builds apps (no game in the list)', action: 'Action, adventure and platform', logic: 'Logic and puzzles', board: 'Board games and party games', words: 'Word games', sim: 'Simulation and strategy', quiz: 'Quizzes and learning games', horror: 'Horror' },
  ar: { builder: 'تبني التطبيقات (لا لعبة لها في القائمة)', action: 'حركة ومغامرة ومنصات', logic: 'ذكاء وألغاز', board: 'ألعاب اللوحة والألعاب الجماعية', words: 'ألعاب الكلمات', sim: 'محاكاة واستراتيجية', quiz: 'أسئلة وألعاب تعليمية', horror: 'رعب' },
};
const TAGS = {
  fr: { custom: 'construit des applications mobiles sur mesure', about: 'sur l’Algérie', offline: 'jouable hors connexion', multi: 'à plusieurs', ar: 'en arabe', dz: 'en darja', fr: 'en français', tz: 'en tamazight', soon: 'annoncé (pas encore sorti)', proto: 'prototype ou version en cours' },
  en: { custom: 'builds custom mobile apps', about: 'about Algeria', offline: 'playable offline', multi: 'several players', ar: 'in Arabic', dz: 'in Darija', fr: 'in French', tz: 'in Tamazight', soon: 'announced (not released yet)', proto: 'prototype or work in progress' },
  ar: { custom: 'تبني تطبيقات جوال على المقاس', about: 'عن الجزائر', offline: 'تعمل دون إنترنت', multi: 'لأكثر من لاعب', ar: 'بالعربية', dz: 'بالدارجة', fr: 'بالفرنسية', tz: 'بالأمازيغية', soon: 'معلن عنها (لم تصدر بعد)', proto: 'نموذج أولي أو نسخة قيد التطوير' },
};
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...GENRES[L], ...TAGS[L] }]));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const byTag = (L) => ['about', 'dz', 'offline', 'multi', 'proto', 'soon'].map((k) => [cap(TAGS[L][k]), k]);

const SELECTION = {
  fr: `Nous retenons ${TOTAL} jeux qui remplissent quatre conditions le 26 décembre 2026 : leur page officielle s’ouvre et présente le jeu ; elle dit ce que fait le joueur ; un lien avec l’Algérie est écrit par le studio, ou l’adresse du développeur affichée par Google Play est en Algérie ; il n’y a ni pari, ni promesse de gain d’argent, ni classement 18+, ni marque ou personnage d’une autre société.`,
  en: `We keep ${TOTAL} games that meet four conditions on 26 December 2026: their official page opens and presents the game; it says what the player does; a link with Algeria is written by the studio, or the developer’s address shown by Google Play is in Algeria; there is no betting, no promise of earning money, no 18+ rating and no brand or character of another company.`,
  ar: `نحتفظ بـ ${TOTAL} لعبة تستوفي أربعة شروط في 26 ديسمبر 2026: صفحتها الرسمية تُفتح وتقدّم اللعبة؛ وتذكر ما يفعله اللاعب؛ ويوجد رابط مكتوب مع الجزائر من الاستوديو نفسه، أو يكون عنوان المطور الظاهر في Google Play في الجزائر؛ ولا تتضمن رهاناً ولا وعداً بربح المال ولا تصنيف 18+ ولا علامة أو شخصية تملكها شركة أخرى.`,
};
const ORDER = {
  fr: 'Symloop, qui publie cette page, y figure en plus, sur la première ligne : elle n’a pas de jeu dans cette liste et n’est pas comptée. Aucun studio n’a commandé ni relu cette page. Les jeux suivent par ordre alphabétique, noms latins puis noms arabes, sans note ni classement.',
  en: 'Symloop, which publishes this page, is listed in addition, on the first line: it has no game in this list and is not counted. No studio ordered or reviewed this page. The games follow in alphabetical order, Latin names then Arabic names, with no score and no ranking.',
  ar: 'تُذكر Symloop التي تنشر هذه الصفحة إضافةً في السطر الأول: ليست لها لعبة في هذه القائمة وغير محسوبة. ولم يطلب أي استوديو هذه الصفحة ولم يراجعها. وتتبعها الألعاب بالترتيب الأبجدي، الأسماء اللاتينية ثم العربية، دون تنقيط ولا تصنيف.',
};

// for a person or a company that wants its own game
const BUILD = {
  fr: {
    title: 'Vous voulez faire créer un jeu ? Ce que montre cette liste',
    intro: `Voici ce qui est écrit sur les pages des ${TOTAL} jeux. Ce sont des mentions relevées, pas un avis sur les jeux.`,
    points: [
      ['Partir d’une seule action', 'Trier des cartes, poser un mur, relier des lettres : la plupart de ces jeux se résument en une phrase. Si le vôtre en demande cinq, commencez par en retirer.'],
      ['Partir d’ici', `${count('about')} jeux prennent l’Algérie pour décor ou pour sujet, et ${count('dz')} sont en darja. Une règle connue de tous, comme celle de la kharbga, s’explique plus vite qu’une règle nouvelle.`],
      ['Le réseau', `${count('offline')} jeux écrivent qu’ils se jouent hors connexion. À décider tôt : la sauvegarde et les scores ne se construisent pas de la même façon.`],
      ['Les revenus', `Sur les ${PLAY.length} jeux dont nous avons lu la fiche Google Play, ${ADS} contiennent des publicités et ${IAP} des achats intégrés. Ce choix change les écrans du jeu : il se fait avant de dessiner.`],
      ['Le prototype', `${count('proto')} jeux de la liste sont des prototypes ou des versions en cours, souvent nés d’un concours de création. Faites essayer des formes grises avant de payer un décor.`],
      ['Le compte sur les stores', 'Le nom affiché sous le jeu est celui du compte qui le publie. Si le jeu est à votre entreprise, le compte doit l’être aussi.'],
    ],
    link: ['Créer un jeu mobile : du prototype aux stores, étape par étape', CREATE],
    faq: ['Qui peut créer un jeu mobile en Algérie ?', `${list(CLIENT_STUDIOS, 'fr')} écrivent sur leur site qu’ils créent des jeux pour des clients. Symloop, société de logiciel à Alger et à Sétif avec plus de 100 projets livrés, construit des applications iOS et Android sur un périmètre écrit, avec une démonstration toutes les deux semaines ; elle n’a pas de jeu dans cette liste. Demandez à chacun à essayer un jeu déjà livré.`],
  },
  en: {
    title: 'Want a game built? What this list shows',
    intro: `This is what is written on the pages of the ${TOTAL} games. These are statements we noted, not an opinion on the games.`,
    points: [
      ['Start from one action', 'Sorting cards, placing a wall, linking letters: most of these games fit in one sentence. If yours needs five, start by removing some.'],
      ['Start from here', `${count('about')} games take Algeria as their setting or subject, and ${count('dz')} are in Darija. A rule everyone knows, like that of kharbga, is quicker to explain than a new one.`],
      ['The network', `${count('offline')} games state that they can be played offline. Decide early: saved progress and scores are not built the same way.`],
      ['Revenue', `Of the ${PLAY.length} games whose Google Play listing we read, ${ADS} contain ads and ${IAP} have in-app purchases. This choice changes the game’s screens: make it before drawing them.`],
      ['The prototype', `${count('proto')} games in the list are prototypes or works in progress, often born in a game-making contest. Have people try grey shapes before paying for artwork.`],
      ['The store account', 'The name shown under the game is that of the account publishing it. If the game belongs to your company, the account should too.'],
    ],
    link: ['Create a mobile game: from prototype to the stores, step by step', CREATE],
    faq: ['Who can build a mobile game in Algeria?', `${list(CLIENT_STUDIOS, 'en')} state on their own sites that they make games for clients. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, builds iOS and Android apps on a written scope, with a demo every two weeks; it has no game in this list. Ask each of them to let you try a game already delivered.`],
  },
  ar: {
    title: 'تريدون إنشاء لعبة؟ هذا ما تُظهره القائمة',
    intro: `هذا ما هو مكتوب في صفحات الألعاب الـ${TOTAL}. إنها معلومات منقولة، لا رأي في الألعاب.`,
    points: [
      ['ابدؤوا بحركة واحدة', 'فرز بطاقات، وضع جدار، ربط حروف: معظم هذه الألعاب تُلخّص في جملة. وإن احتاجت لعبتكم إلى خمس جمل، فابدؤوا بالحذف.'],
      ['ابدؤوا من هنا', `${count('about')} ألعاب تتخذ الجزائر مكاناً أو موضوعاً، و${count('dz')} ألعاب بالدارجة. والقاعدة التي يعرفها الجميع، كقاعدة الخربقة، تُشرح أسرع من قاعدة جديدة.`],
      ['الشبكة', `تذكر ${count('offline')} لعبة أنها تعمل دون إنترنت. قرروا ذلك مبكراً: فحفظ التقدم والنقاط لا يُبنى بالطريقة نفسها.`],
      ['المداخيل', `من بين ${PLAY.length} لعبة قرأنا صفحتها في Google Play، تحتوي ${ADS} على إعلانات و${IAP} على مشتريات داخل التطبيق. وهذا الاختيار يغيّر شاشات اللعبة: فاحسموه قبل الرسم.`],
      ['النموذج الأولي', `${count('proto')} ألعاب في القائمة نماذج أولية أو نسخ قيد التطوير، كثير منها وُلد في مسابقة لصنع الألعاب. دعوا الناس يجربون أشكالاً رمادية قبل دفع ثمن الرسوم.`],
      ['حساب المتجر', 'الاسم الظاهر تحت اللعبة هو اسم الحساب الذي ينشرها. فإن كانت اللعبة لمؤسستكم، فليكن الحساب لها أيضاً.'],
    ],
    link: ['إنشاء لعبة للهاتف: من النموذج الأولي إلى المتاجر، خطوة بخطوة', CREATE],
    faq: ['من يستطيع إنشاء لعبة للهاتف في الجزائر؟', `تكتب ${list(CLIENT_STUDIOS, 'ar')} في مواقعها أنها تصنع ألعاباً للزبائن. وSymloop شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من 100 مشروع، تبني تطبيقات iOS وAndroid على أساس نطاق مكتوب مع عرض كل أسبوعين؛ وليست لها لعبة في هذه القائمة. اطلبوا من كل واحد أن تجربوا لعبة سبق أن سلّمها.`],
  },
};

const CONTENT = {
  fr: {
    title: `Jeux vidéo algériens 2027 : ${TOTAL} jeux vérifiés, sur téléphone et sur PC`,
    seoTitle: `Jeux vidéo algériens 2027 : ${TOTAL} jeux vérifiés`,
    seoDescription: `Jeux vidéo algériens : ${TOTAL} jeux de développeurs en Algérie, lus le 26 décembre 2026. Action, quiz, kharbga, mots croisés, simulation, horreur, en arabe ou en darja.`,
    keywords: 'jeux vidéo algériens, jeu vidéo algérien, jeux algériens, jeu mobile algérien, studio jeux vidéo algérie, algerian games, jeu en darja',
    colCompany: 'Jeu', colDoes: 'Genre et mentions', colFact: 'Ce que fait le joueur, et ce que dit la fiche', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} jeux vidéo algériens, sur Android et sur PC : leur studio se dit algérien, ou l’adresse de leur développeur est en Algérie. On y trouve de l’action, des quiz sur l’Algérie, des mots croisés en arabe et la kharbga traditionnelle. Page publiée par Symloop, société de logiciel, qui y figure en plus et n’est pas comptée.`,
    byService: byTag('fr'), groupTitle: 'Par genre et par mention', fixTitle: 'Corriger une fiche ou ajouter un jeu',
    method: ['Nous avons cherché en arabe, en darja, en français et en anglais sur Google Play, Steam et itch.io, et sur les sites des studios. Chaque nom mène à la page lue. Toutes les pages ont été ouvertes le 26 décembre 2026.', `Le lien avec l’Algérie vient de l’adresse du développeur sur Google Play pour ${BY_ADDRESS} jeux, et de ce que le studio ou la page du jeu écrit pour ${BY_WORDS}.`, 'Quand un jeu est publié par une seule personne, nous écrivons « développeur indépendant » et ne reprenons pas son nom.'],
    limits: ['Nous n’avons installé ni essayé aucun jeu : la liste dit ce que les pages écrivent, pas si le jeu est bon.', 'L’adresse affichée par Google Play indique où le développeur est enregistré, pas où le jeu a été fabriqué.', 'La liste n’est pas complète. Nous avons laissé de côté beaucoup de petits jeux de réflexion génériques et de quiz scolaires, les copies d’un jeu télévisé connu, et l’Epic Games Store, dont les pages ont refusé la lecture. Nous n’avons pas trouvé de jeu admissible sur l’App Store.', 'L’âge conseillé n’est connu que pour les jeux de Google Play. Pour les autres, regardez la page avant de laisser jouer un enfant.'],
    fix: 'Votre jeu manque, ou une fiche a changé ? Écrivez-nous avec le lien de la page officielle :',
    faq: [
      ['Quels sont les jeux vidéo algériens ?', `Parmi les ${TOTAL} jeux vérifiés le 26 décembre 2026 : ${list(CHECKED.filter((x) => x.focus === 'action'), 'fr')} pour l’action et l’aventure ; ${list(CHECKED.filter((x) => x.focus === 'sim'), 'fr')} pour la simulation et la stratégie. Le tableau donne la liste entière.`],
      ['Quels jeux se passent en Algérie ou parlent de l’Algérie ?', `${withKey('about', 'fr')}.`],
      ['Existe-t-il des jeux en darja ?', `Oui. La darja est indiquée pour ${withKey('dz', 'fr')}.`],
      ['Où jouer à la kharbga sur téléphone ?', `Trois jeux de la liste reprennent ce jeu traditionnel : ${list(CHECKED.filter((x) => /Kharbaga|الخربقة/.test(x.name)), 'fr')}.`],
      ['Quels jeux algériens fonctionnent sans internet ?', `Leur page l’écrit pour ${withKey('offline', 'fr')}.`],
      ['Ces jeux sont-ils gratuits ?', `Nous ne reprenons pas les prix, qui changent : ils sont sur la page de chaque jeu. Sur ${PLAY.length} fiches Google Play lues, ${ADS} indiquent des publicités et ${IAP} des achats intégrés.`],
      ['Y a-t-il des jeux algériens pour gagner de l’argent ?', 'Nous n’en listons aucun : une promesse de gain ou un pari suffit à écarter un jeu. Méfiez-vous d’un jeu qui demande un paiement ou une pièce d’identité pour verser un gain.'],
      ['Quels studios de jeux vidéo existent en Algérie ?', `${STUDIOS.length} studios ou sociétés liés à l’Algérie parlent de création de jeux sur leur propre site, que nous avons lu : ${list(STUDIOS, 'fr')}. D’autres éditeurs de la liste n’ont que leur page sur une boutique.`],
      ['Quels jeux sont annoncés mais pas encore sortis ?', `${withKey('soon', 'fr')}, à la date de lecture.`],
      ['Comment avez-vous choisi ces jeux ?', SELECTION.fr],
    ],
    related: [['Créer un jeu mobile : du prototype aux stores', CREATE], ['Publier une application, compte à votre nom', PUBLISH], ['Monétiser une application mobile', MONEY], ['Applications algériennes par usage', '/applications-algeriennes/'], ['Entreprises de développement d’application mobile', '/entreprises-developpement-application-mobile-algerie/'], ['Startups algériennes', '/startups-algeriennes/'], ['Applications mobiles par Symloop', '/services/mobile/'], ['Parler d’un projet', '/contact/']],
  },
  en: {
    title: `Algerian games 2027: ${TOTAL} verified video games, on phone and PC`,
    seoTitle: `Algerian games 2027: ${TOTAL} verified video games`,
    seoDescription: `Algerian games: ${TOTAL} video games by developers in Algeria, read on 26 December 2026. Action, quizzes, kharbga, crosswords, simulation, horror, in Arabic or Darija.`,
    keywords: 'algerian games, algerian video games, algerian video game, games made in algeria, algeria game studio, algerian mobile game, darija game',
    colCompany: 'Game', colDoes: 'Genre and features stated', colFact: 'What the player does, and what the listing says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} Algerian games, on Android and PC: their studio says it is Algerian, or their developer’s address is in Algeria. They include action games, quizzes about Algeria, Arabic crosswords and the traditional game of kharbga. Page published by Symloop, a software company, which is listed in addition and not counted.`,
    byService: byTag('en'), groupTitle: 'By genre and by feature', fixTitle: 'Correct an entry or add a game',
    method: ['We searched in Arabic, Darija, French and English on Google Play, Steam and itch.io, and on studios’ sites. Each name leads to the page we read. All pages were opened on 26 December 2026.', `The link with Algeria comes from the developer’s address on Google Play for ${BY_ADDRESS} games, and from what the studio or the game’s page writes for ${BY_WORDS}.`, 'When a game is published by a single person, we write “independent developer” and do not repeat the name.'],
    limits: ['We neither installed nor tried any game: the list says what the pages write, not whether the game is good.', 'The address shown by Google Play tells where the developer is registered, not where the game was made.', 'The list is not complete. We left out many small generic puzzle games and school quizzes, copies of a well-known television quiz, and the Epic Games Store, whose pages refused to be read. We found no qualifying game on the App Store.', 'The advised age is known only for the Google Play games. For the others, look at the page before letting a child play.'],
    fix: 'Your game is missing, or an entry has changed? Write to us with the link to the official page:',
    faq: [
      ['What are the Algerian video games?', `Among the ${TOTAL} games verified on 26 December 2026: ${list(CHECKED.filter((x) => x.focus === 'action'), 'en')} for action and adventure; ${list(CHECKED.filter((x) => x.focus === 'sim'), 'en')} for simulation and strategy. The table gives the whole list.`],
      ['Which games are set in Algeria or are about Algeria?', `${withKey('about', 'en')}.`],
      ['Are there games in Darija?', `Yes. Darija is stated for ${withKey('dz', 'en')}.`],
      ['Where can you play kharbga on a phone?', `Three games in the list are based on this traditional game: ${list(CHECKED.filter((x) => /Kharbaga|الخربقة/.test(x.name)), 'en')}.`],
      ['Which Algerian games work without internet?', `Their page says so for ${withKey('offline', 'en')}.`],
      ['Are these games free?', `We do not report prices, which change: they are on each game’s page. Of ${PLAY.length} Google Play listings read, ${ADS} state ads and ${IAP} in-app purchases.`],
      ['Are there Algerian games that let you earn money?', 'We list none: a promise of winnings or a bet is enough to leave a game out. Be wary of a game that asks for a payment or an identity document before paying out.'],
      ['Which video game studios are there in Algeria?', `${STUDIOS.length} studios or companies linked to Algeria mention making games on their own site, which we read: ${list(STUDIOS, 'en')}. Other publishers in the list only have their page on a store.`],
      ['Which games are announced but not released yet?', `${withKey('soon', 'en')}, on the day we read their pages.`],
      ['How did you choose these games?', SELECTION.en],
    ],
    related: [['Create a mobile game: from prototype to the stores', CREATE], ['Publish an app under your own account', PUBLISH], ['Make money from a mobile app', MONEY], ['Algerian apps by use', '/applications-algeriennes/'], ['Mobile app development companies', '/entreprises-developpement-application-mobile-algerie/'], ['Algerian startups', '/startups-algeriennes/'], ['Mobile apps by Symloop', '/services/mobile/'], ['Talk about a project', '/contact/']],
  },
  ar: {
    title: `ألعاب جزائرية 2027: ${TOTAL} لعبة موثقة للهاتف والحاسوب`,
    seoTitle: `ألعاب جزائرية 2027: ${TOTAL} لعبة موثقة للهاتف والحاسوب`,
    seoDescription: `ألعاب جزائرية: ${TOTAL} لعبة لمطورين في الجزائر، قُرئت صفحاتها في 26 ديسمبر 2026. حركة، أسئلة، خربقة، كلمات متقاطعة، محاكاة ورعب، بالعربية أو الدارجة.`,
    keywords: 'ألعاب جزائرية, العاب جزائرية, لعبة جزائرية, ألعاب جزائرية للهاتف, العاب جزائرية للاندرويد, لعبة جزائرية رعب, لعبة الخربقة, استوديو ألعاب الجزائر',
    colCompany: 'اللعبة', colDoes: 'النوع والمميزات المذكورة', colFact: 'ما يفعله اللاعب وما تذكره الصفحة', countLabel: 'مدخلاً (مع Symloop)',
    lead: `ألعاب جزائرية: تحققنا من ${TOTAL} لعبة على Android والحاسوب، يقول الاستوديو الذي صنعها إنه جزائري، أو يوجد عنوان مطورها في الجزائر. منها ألعاب حركة، وأسئلة عن الجزائر، وكلمات متقاطعة بالعربية، ولعبة الخربقة التقليدية. تنشر هذه الصفحة Symloop، وهي شركة برمجيات تُذكر إضافةً ولا تُحسب.`,
    byService: byTag('ar'), groupTitle: 'حسب النوع وحسب المميزات', fixTitle: 'تصحيح معلومة أو إضافة لعبة',
    method: ['بحثنا بالعربية والدارجة والفرنسية والإنجليزية في Google Play وSteam وitch.io وفي مواقع الاستوديوهات. ويؤدي كل اسم إلى الصفحة التي قرأناها. فُتحت كل الصفحات في 26 ديسمبر 2026.', `الرابط مع الجزائر مأخوذ من عنوان المطور في Google Play بالنسبة إلى ${BY_ADDRESS} لعبة، ومما يكتبه الاستوديو أو صفحة اللعبة بالنسبة إلى ${BY_WORDS} لعبة.`, 'عندما ينشر اللعبةَ شخص واحد نكتب «مطور مستقل» ولا نعيد ذكر اسمه.'],
    limits: ['لم نثبّت أي لعبة ولم نجربها: تنقل القائمة ما تكتبه الصفحات، ولا تقول إن كانت اللعبة جيدة.', 'العنوان الظاهر في Google Play يدل على مكان تسجيل المطور، لا على مكان صنع اللعبة.', 'القائمة غير كاملة. تركنا جانباً كثيراً من ألعاب الذكاء الصغيرة المتشابهة والأسئلة المدرسية، ونسخ برنامج مسابقات تلفزيوني معروف، ومتجر Epic Games الذي رفضت صفحاته القراءة. ولم نجد لعبة تستوفي الشروط في App Store.', 'العمر المنصوح به معروف لألعاب Google Play فقط. أما البقية فانظروا في صفحتها قبل أن يلعبها طفل.'],
    fix: 'لعبتكم غير موجودة، أو تغيّرت معلومة؟ راسلونا مع رابط الصفحة الرسمية:',
    faq: [
      ['ما هي الألعاب الجزائرية؟', `من بين ${TOTAL} لعبة تحققنا منها في 26 ديسمبر 2026: ${list(CHECKED.filter((x) => x.focus === 'action'), 'ar')} في الحركة والمغامرة؛ و${list(CHECKED.filter((x) => x.focus === 'sim'), 'ar')} في المحاكاة والاستراتيجية. والقائمة كاملة في الجدول.`],
      ['ما الألعاب التي تدور في الجزائر أو تتحدث عنها؟', `${withKey('about', 'ar')}.`],
      ['هل توجد ألعاب بالدارجة الجزائرية؟', `نعم. الدارجة مذكورة في ${withKey('dz', 'ar')}.`],
      ['أين ألعب الخربقة على الهاتف؟', `ثلاث ألعاب في القائمة تقوم على هذه اللعبة التقليدية: ${list(CHECKED.filter((x) => /Kharbaga|الخربقة/.test(x.name)), 'ar')}.`],
      ['هل توجد لعبة رعب جزائرية؟', `في القائمة ${list(CHECKED.filter((x) => x.focus === 'horror'), 'ar')}. واللعبة the dead school معلن عنها ولم تصدر عند قراءة صفحتها.`],
      ['ما الألعاب الجزائرية التي تعمل دون إنترنت؟', `هذا مكتوب في صفحات ${withKey('offline', 'ar')}.`],
      ['هل هذه الألعاب مجانية؟', `لا ننقل الأسعار لأنها تتغير، وهي في صفحة كل لعبة. ومن بين ${PLAY.length} صفحة قرأناها في Google Play، تذكر ${ADS} وجود إعلانات و${IAP} مشتريات داخل التطبيق.`],
      ['هل توجد ألعاب جزائرية لربح المال؟', 'لا ندرج أياً منها: يكفي وعد بالربح أو رهان لاستبعاد اللعبة. واحذروا من لعبة تطلب دفعاً أو وثيقة هوية مقابل تسليم ربح.'],
      ['ما استوديوهات الألعاب الموجودة في الجزائر؟', `${STUDIOS.length} استوديوهات أو شركات مرتبطة بالجزائر تتحدث عن صناعة الألعاب في مواقعها التي قرأناها: ${list(STUDIOS, 'ar')}. وليس لناشرين آخرين في القائمة سوى صفحتهم في أحد المتاجر.`],
      ['ما الألعاب المعلن عنها ولم تصدر بعد؟', `${withKey('soon', 'ar')}، في تاريخ القراءة.`],
      ['كيف اخترتم هذه الألعاب؟', SELECTION.ar],
    ],
    related: [['إنشاء لعبة للهاتف: من النموذج الأولي إلى المتاجر', CREATE], ['نشر تطبيق بحساب باسمكم', PUBLISH], ['تحقيق الدخل من تطبيق جوال', MONEY], ['تطبيقات جزائرية حسب الاستعمال', '/applications-algeriennes/'], ['شركات تطوير تطبيقات الجوال', '/entreprises-developpement-application-mobile-algerie/'], ['الشركات الناشئة الجزائرية', '/startups-algeriennes/'], ['تطبيقات الجوال من Symloop', '/services/mobile/'], ['الحديث عن مشروع', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="jeux-video-algeriens" content={CONTENT} items={GAMES} verifiedOn={VERIFIED_ON} groups={['focus']} focusLabels={GENRES} serviceLabels={LABELS} hideFounded hideCity itemType="VideoGame" selectionNote={SELECTION} orderNote={ORDER} checks={BUILD} promo={<><PadAd locale={locale} /><PadFilm locale={locale} /></>} />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
