// Data and words of the figures of site-en-application.mjs (DRAWN) and of the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything is a constructed example: the plant nursery, its six screens, its hundred
// visitors and the rules used to count are invented to explain how a website becomes an application. What the stores and
// the browsers allow comes from their own pages, read on 24 December 2026. No amount of money, no building time.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. four ways: which of the six screens stay the website's ─────────────
export const VO_OPT = ['raccourci', 'boite', 'mixte', 'vraie'];
export const VO_DEF = 'mixte';
export const SCREENS = 6;
export const NEW = { raccourci: [], boite: [], mixte: [4, 5], vraie: [0, 1, 2, 3, 4, 5] };
export const fresh = (k) => NEW[k].length;
export const kept = (k) => SCREENS - fresh(k);

// ── 2. six needs, the lightest way that covers them all ───────────────────
// each need has the number of the first way that covers it; the answer is the largest number ticked, and 1 when nothing is
export const BE_OPT = ['rappel', 'calendrier', 'play', 'photo', 'apple', 'journee'];
export const BE_MIN = { rappel: 1, calendrier: 1, play: 2, photo: 3, apple: 3, journee: 4 };
export const BE_DEF = { rappel: true, calendrier: true, play: false, photo: true, apple: false, journee: false };
export const way = (s) => Math.max(1, ...BE_OPT.filter((k) => s[k]).map((k) => BE_MIN[k]));

// ── 3. five moments in the orchard ────────────────────────────────────────
export const VE_OPT = ['ouverture', 'reseau', 'retour', 'connexion', 'lien'];
export const VE_DEF = 'reseau';

// ── 4. one source, or three copies ────────────────────────────────────────
export const SO_OPT = ['prix', 'conseil', 'partage'];
export const SO_DEF = { prix: true, conseil: true, partage: false };
export const PLACES = 3;
export const changes = (s) => (s.prix ? 1 : 0) + (s.conseil ? 1 : 0);
export const each = (s) => (s.partage ? 1 : PLACES);
export const writes = (s) => changes(s) * each(s);

// ── 5. a hundred visitors, the invented rule: one weekly visitor out of two installs ──
export const SE = { total: 100, min: 0, max: 60, step: 10, def: 30 };
export const installs = (r) => r / 2;
export const passing = (r) => SE.total - r;

// ── the sentences under the controls ──────────────────────────────────────
const VO_SAY = {
  fr: {
    raccourci: (w, n) => `Le raccourci. Écrans du site : ${w}. Écrans nouveaux : ${n}. On gagne une icône et le plein écran, sans magasin. Il convient pour essayer, ou quand vos clients ont déjà votre lien.`,
    boite: (w, n) => `Le site en boîte. Écrans du site : ${w}. Écrans nouveaux : ${n}. On gagne un fichier à installer et une fiche possible sur Google Play. Le retour, le réseau et la connexion restent à soigner. Il convient à un site déjà très bon sur téléphone.`,
    mixte: (w, n) => `L’application mixte. Écrans du site : ${w}. Écrans nouveaux : ${n}, le calendrier et le compte. On construit seulement ce qui sert au verger. Elle convient quand une ou deux habitudes portent tout.`,
    vraie: (w, n) => `La vraie application. Écrans du site : ${w}. Écrans nouveaux : ${n}. Tout est dessiné pour le téléphone, et le serveur reste le même. Elle convient quand on s’en sert longtemps, souvent, et sans réseau.`,
  },
  en: {
    raccourci: (w, n) => `The shortcut. Screens from the website: ${w}. New screens: ${n}. You gain an icon and the full screen, with no store. It suits a trial, or customers who already have your link.`,
    boite: (w, n) => `The website in a box. Screens from the website: ${w}. New screens: ${n}. You gain a file to install and a possible listing on Google Play. The back button, the network and signing in still need care. It suits a website that is already very good on a phone.`,
    mixte: (w, n) => `The mixed app. Screens from the website: ${w}. New screens: ${n}, the calendar and the account. You build only what is used in the orchard. It suits a case where one or two habits carry everything.`,
    vraie: (w, n) => `The real app. Screens from the website: ${w}. New screens: ${n}. Everything is drawn for the phone, and the server stays the same. It suits long, frequent use without a network.`,
  },
  ar: {
    raccourci: (w, n) => `الاختصار. شاشات من الموقع: ${w}. شاشات جديدة: ${n}. تكسبون أيقونة وشاشة كاملة دون متجر. يناسب التجربة، أو زبائن لديهم رابطكم من قبل.`,
    boite: (w, n) => `الموقع في علبة. شاشات من الموقع: ${w}. شاشات جديدة: ${n}. تكسبون ملفاً للتثبيت وصفحة ممكنة على Google Play. ويبقى زر الرجوع والشبكة وتسجيل الدخول في حاجة إلى عناية. يناسب موقعاً ممتازاً أصلاً على الهاتف.`,
    mixte: (w, n) => `التطبيق المختلط. شاشات من الموقع: ${w}. شاشات جديدة: ${n}، وهي الرزنامة والحساب. تبنون فقط ما يفيد في البستان. يناسبكم حين تحمل عادة أو عادتان كل شيء.`,
    vraie: (w, n) => `التطبيق الحقيقي. شاشات من الموقع: ${w}. شاشات جديدة: ${n}. كل شيء مرسوم للهاتف، والخادم يبقى نفسه. يناسب الاستعمال الطويل والمتكرّر ودون شبكة.`,
  },
};
const WAYS = {
  fr: ['le raccourci', 'le site en boîte', 'l’application mixte', 'la vraie application'],
  en: ['the shortcut', 'the website in a box', 'the mixed app', 'the real app'],
  ar: ['الاختصار', 'الموقع في علبة', 'التطبيق المختلط', 'التطبيق الحقيقي'],
};
const ticked = (s) => BE_OPT.filter((k) => s[k]).length;
const BE_SAY = {
  fr: (s) => `${ticked(s) ? `Besoins cochés : ${ticked(s)} sur 6. Le plus grand numéro est ${way(s)}.` : 'Rien n’est coché : l’icône seule demande la façon 1.'} La façon la plus légère qui suffit : ${WAYS.fr[way(s) - 1]}. ${s.journee ? 'Un outil de travail tenu toute la journée mérite ses propres écrans.' : s.photo && s.apple ? 'La photo qui part seule et l’App Store demandent tous deux des écrans faits pour l’application.' : s.photo ? 'C’est la photo qui part toute seule, plus tard, qui demande un vrai morceau d’application.' : s.apple ? 'C’est l’App Store qui demande plus qu’un site emballé.' : s.play ? `C’est la fiche Google Play qui demande un paquet à publier.${s.rappel || s.calendrier ? ' Pour garder le rappel et le calendrier, faites-le avec une Trusted Web Activity.' : ''}` : 'Aucun magasin n’est nécessaire pour cela.'} ${EX.fr}`,
  en: (s) => `${ticked(s) ? `Needs ticked: ${ticked(s)} of 6. The largest number is ${way(s)}.` : 'Nothing is ticked: an icon alone needs way 1.'} The lightest way that is enough: ${WAYS.en[way(s) - 1]}. ${s.journee ? 'A working tool held all day deserves its own screens.' : s.photo && s.apple ? 'The photo that leaves by itself and the App Store both call for screens made for the app.' : s.photo ? 'It is the photo that leaves by itself, later, that calls for a real piece of app.' : s.apple ? 'It is the App Store that asks for more than a wrapped website.' : s.play ? `It is the Google Play listing that needs a package to publish.${s.rappel || s.calendrier ? ' To keep the reminder and the calendar, build it as a Trusted Web Activity.' : ''}` : 'No store is needed for that.'} ${EX.en}`,
  ar: (s) => `${ticked(s) ? `الحاجات المختارة: ${ticked(s)} من 6. أكبر رقم هو ${way(s)}.` : 'لا شيء مختار: الأيقونة وحدها تحتاج إلى الطريقة 1.'} أخفّ طريقة تكفي: ${WAYS.ar[way(s) - 1]}. ${s.journee ? 'أداة عمل تُحمل طوال اليوم تستحق شاشاتها الخاصة.' : s.photo && s.apple ? 'الصورة التي تُرسل وحدها ومتجر App Store يتطلّبان معاً شاشات مصنوعة للتطبيق.' : s.photo ? 'الصورة التي تُرسل وحدها لاحقاً هي التي تتطلّب جزءاً حقيقياً من تطبيق.' : s.apple ? 'متجر App Store هو الذي يطلب أكثر من موقع مغلّف.' : s.play ? `صفحة Google Play هي التي تحتاج إلى حزمة للنشر.${s.rappel || s.calendrier ? ' وللحفاظ على التذكير والرزنامة، ابنوه بصيغة Trusted Web Activity.' : ''}` : 'لا حاجة إلى أي متجر من أجل ذلك.'} ${EX.ar}`,
};
const VE_SAY = {
  fr: {
    ouverture: 'La première ouverture. La boîte montre un logo, puis l’accueil du site, avec le menu deux fois. L’application ouvre la semaine en cours : que faire maintenant ?',
    reseau: 'Pas de réseau. La boîte attend une page qui ne vient pas : l’écran est blanc. L’application montre le calendrier gardé dans le téléphone, avec la date de sa dernière mise à jour.',
    retour: 'Le bouton retour. Dans la boîte livrée ici, personne ne l’a réglé : tout se ferme. Dans l’application, il ramène à la liste des arbres, au même endroit.',
    connexion: 'La réservation. La boîte redemande l’e-mail et le mot de passe. L’application se souvient de la personne et montre sa réservation.',
    lien: 'Un lien reçu par message. La boîte s’ouvre sur l’accueil, ou ne s’ouvre pas. L’application va droit à la fiche de l’olivier.',
  },
  en: {
    ouverture: 'The first opening. The box shows a logo, then the website’s home page, with the menu twice. The app opens the current week: what should I do now?',
    reseau: 'No network. The box waits for a page that never comes: the screen is blank. The app shows the calendar kept in the phone, with the date it was last updated.',
    retour: 'The back button. In the box delivered here, nobody set it up: everything closes. In the app, it returns to the list of trees, at the same place.',
    connexion: 'The reservation. The box asks for the e-mail and password again. The app remembers the person and shows the reservation.',
    lien: 'A link received in a message. The box opens on the home page, or does not open. The app goes straight to the olive tree’s page.',
  },
  ar: {
    ouverture: 'أول فتح. تعرض العلبة شعاراً ثم صفحة الموقع الرئيسية والقائمة مرّتين. أما التطبيق فيفتح على الأسبوع الحالي: ماذا أفعل الآن؟',
    reseau: 'لا شبكة. تنتظر العلبة صفحة لا تأتي: الشاشة بيضاء. أما التطبيق فيعرض الرزنامة المحفوظة في الهاتف مع تاريخ آخر تحديث لها.',
    retour: 'زر الرجوع. في العلبة المسلَّمة هنا لم يضبطه أحد: يُغلق كل شيء. أما في التطبيق فيعيدكم إلى قائمة الأشجار، إلى المكان نفسه.',
    connexion: 'الحجز. تطلب العلبة البريد وكلمة السر من جديد. أما التطبيق فيتذكّر الشخص ويعرض حجزه.',
    lien: 'رابط وصل في رسالة. تُفتح العلبة على الصفحة الرئيسية أو لا تُفتح. أما التطبيق فيذهب مباشرة إلى صفحة شجرة الزيتون.',
  },
};
const SO_SAY = {
  fr: (s) => { const n = changes(s); return `${n === 0 ? 'Rien n’a changé : les trois endroits disent la même chose.' : `${n} ${n > 1 ? 'informations changées' : 'information changée'}, ${each(s)} ${each(s) > 1 ? 'endroits où l’écrire' : 'endroit où l’écrire'} : ${n} × ${each(s)} = ${writes(s)}.`} ${n === 0 ? (s.partage ? 'Tout vient du même serveur.' : 'Pour l’instant. Ce sont trois copies.') : s.partage ? 'Le site, l’application et l’étiquette suivent ensemble.' : 'Ici, on a écrit sur le site seulement : l’application et l’étiquette disent encore l’ancien.'} ${EX.fr}`; },
  en: (s) => { const n = changes(s); return `${n === 0 ? 'Nothing has changed: the three places say the same thing.' : `${n} ${n > 1 ? 'pieces of information changed' : 'piece of information changed'}, ${each(s)} ${each(s) > 1 ? 'places to write it' : 'place to write it'}: ${n} × ${each(s)} = ${writes(s)}.`} ${n === 0 ? (s.partage ? 'Everything comes from the same server.' : 'For now. These are three copies.') : s.partage ? 'The website, the app and the label follow together.' : 'Here, someone wrote on the website only: the app and the label still say the old version.'} ${EX.en}`; },
  ar: (s) => { const n = changes(s); return `${n === 0 ? 'لم يتغيّر شيء: الأماكن الثلاثة تقول الشيء نفسه.' : `عدد المعلومات المتغيّرة ${n}، وعدد أماكن الكتابة ${each(s)}: ${n} × ${each(s)} = ${writes(s)}.`} ${n === 0 ? (s.partage ? 'كل شيء يأتي من الخادم نفسه.' : 'حتى الآن فقط، فهي ثلاث نسخ منفصلة.') : s.partage ? 'الموقع والتطبيق والبطاقة تتغيّر معاً.' : 'هنا كُتب الجديد على الموقع وحده، وما زال التطبيق والبطاقة يقولان القديم.'} ${EX.ar}`; },
};
const SE_SAY = {
  fr: (r) => `${r === 0 ? 'Personne ne revient chaque semaine : 0 installation, et le site suffit aux 100.' : `Sur 100 visiteurs, ${r} reviennent chaque semaine. Règle inventée : un sur deux installe, ${r} ÷ 2 = ${installs(r)}. Les autres, 100 − ${r} = ${passing(r)}, passent de temps en temps et gardent le site.`} ${EX.fr}`,
  en: (r) => `${r === 0 ? 'Nobody comes back every week: 0 installs, and the website is enough for all 100.' : `Out of 100 visitors, ${r} come back every week. Invented rule: one in two installs, ${r} ÷ 2 = ${installs(r)}. The others, 100 − ${r} = ${passing(r)}, drop by now and then and keep the website.`} ${EX.en}`,
  ar: (r) => `${r === 0 ? 'لا أحد يعود كل أسبوع: عدد التثبيتات 0، والموقع يكفي الزوّار الـ100 كلهم.' : `من بين 100 زائر، عدد من يعودون كل أسبوع ${r}. قاعدة من الخيال: واحد من كل اثنين يثبّت، ${r} ÷ 2 = ${installs(r)}. أما الباقون، 100 − ${r} = ${passing(r)}، فيمرّون من حين إلى آخر ويبقى الموقع لهم.`} ${EX.ar}`,
};
const voSay = (l) => (k) => `${VO_SAY[l][k](kept(k), fresh(k))} ${EX[l]}`;
const veSay = (l) => (k) => `${VE_SAY[l][k]} ${EX[l]}`;

export const CONTROLS = {
  fr: {
    voies: { label: 'La façon', options: ['Raccourci', 'Site en boîte', 'Application mixte', 'Vraie application'], say: voSay('fr') },
    besoins: { label: 'Il faut', options: ['Un rappel', 'Calendrier sans réseau', 'Google Play', 'Photo envoyée plus tard', 'App Store', 'Outil de toute la journée'], say: BE_SAY.fr },
    verger: { label: 'Le moment', options: ['Première ouverture', 'Pas de réseau', 'Bouton retour', 'Réservation', 'Lien reçu'], say: veSay('fr') },
    source: { label: 'La pépinière', options: ['Change un prix', 'Change un conseil', 'A un seul serveur'], say: SO_SAY.fr },
    semis: { label: 'Reviennent chaque semaine', format: (v) => `${v} / 100`, say: SE_SAY.fr },
  },
  en: {
    voies: { label: 'The way', options: ['Shortcut', 'Website in a box', 'Mixed app', 'Real app'], say: voSay('en') },
    besoins: { label: 'It needs', options: ['A reminder', 'Calendar with no network', 'Google Play', 'Photo sent later', 'App Store', 'An all-day tool'], say: BE_SAY.en },
    verger: { label: 'The moment', options: ['First opening', 'No network', 'Back button', 'Reservation', 'Link received'], say: veSay('en') },
    source: { label: 'The nursery', options: ['Changes a price', 'Changes advice', 'Has one server'], say: SO_SAY.en },
    semis: { label: 'Come back every week', format: (v) => `${v} / 100`, say: SE_SAY.en },
  },
  ar: {
    voies: { label: 'الطريقة', options: ['اختصار', 'موقع في علبة', 'تطبيق مختلط', 'تطبيق حقيقي'], say: voSay('ar') },
    besoins: { label: 'نحتاج إلى', options: ['تذكير', 'رزنامة دون شبكة', 'Google Play', 'صورة تُرسل لاحقاً', 'App Store', 'أداة لليوم كله'], say: BE_SAY.ar },
    verger: { label: 'اللحظة', options: ['أول فتح', 'لا شبكة', 'زر الرجوع', 'الحجز', 'رابط مستلَم'], say: veSay('ar') },
    source: { label: 'المشتلة', options: ['تغيّر سعراً', 'تغيّر نصيحة', 'لديها خادم واحد'], say: SO_SAY.ar },
    semis: { label: 'يعودون كل أسبوع من 100', format: (v) => String(v), say: SE_SAY.ar },
  },
};

// ── the words drawn inside the figures ────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'DU SITE À L’APPLICATION · ALGÉRIE · 2027', title: ['Transformer un site', 'web en application'], titleSize: 84, subtitle: ['On change le pot.', 'On garde les racines.'], root: ['serveur', 'données', 'comptes'] },
    voies: {
      title: 'Quatre façons, les mêmes racines', header: 'Choisissez une façon · exemple construit',
      alt: 'Une plante vue en coupe. Sous la terre, quatre racines toujours gardées : serveur, données, comptes, règles. Au-dessus, six feuilles, les six écrans. Raccourci et site en boîte : 6 écrans du site, 0 nouveau. Application mixte : 4 écrans du site, 2 nouveaux. Vraie application : 0 écran du site, 6 nouveaux. Exemple construit.',
      leaf: ['Accueil', 'Catalogue', 'Conseils', 'Réserver', 'Calendrier', 'Compte'], root: ['Serveur', 'Données', 'Comptes', 'Règles'], count: [['écrans', 'du site'], ['écrans', 'nouveaux']], under: 'Les racines restent, quelle que soit la façon',
      row: ['On gagne', 'Il manque', 'Convient si'],
      cell: {
        raccourci: [['Une icône, le plein écran,', 'aucun magasin à passer'], ['Une fiche dans les magasins,', 'un écran fait pour le verger'], ['Vous voulez essayer, ou', 'vos clients ont votre lien']],
        boite: [['Un fichier à installer,', 'Google Play possible'], ['Un retour réglé, le hors', 'réseau, une raison d’ouvrir'], ['Le site est déjà très bon', 'sur un téléphone']],
        mixte: [['Le calendrier sans réseau,', 'un compte qui se souvient'], ['Quatre écrans vivent', 'encore avec le réseau'], ['Une ou deux habitudes', 'portent tout le reste']],
        vraie: [['Tous les écrans faits pour', 'le téléphone, même au champ'], ['Rien à l’écran, mais deux', 'faces à entretenir'], ['On s’en sert souvent,', 'longtemps et sans réseau']],
      },
      line1: 'On remplace des feuilles, jamais les racines.', foot: 'Exemple construit : une pépinière, six écrans inventés.',
    },
    besoins: {
      title: 'La façon la plus légère qui suffit', header: 'Cochez les besoins · le plus grand numéro décide',
      alt: 'Six sachets de graines, six besoins, chacun avec le numéro de la première façon qui le couvre : un rappel 1, le calendrier lu sans réseau 1, être sur Google Play 2, une photo prise sans réseau et envoyée toute seule 3, être sur l’App Store 3, un outil tenu toute la journée 4. Le plus grand numéro coché donne la façon. Règle construite pour cet exemple.',
      need: [['Un rappel', 'demandé'], ['Calendrier', 'sans réseau'], ['Être sur', 'Google Play'], ['Photo qui', 'part plus tard'], ['Être sur', 'l’App Store'], ['Outil de toute', 'la journée']],
      step: ['Raccourci', 'Site en boîte', 'Mixte', 'Vraie app'], res: ['Le raccourci suffit', 'Le site en boîte suffit', 'Il faut l’application mixte', 'Il faut la vraie application'], max: 'Le plus grand numéro :',
      line1: 'Ne montez que les marches dont vous avez besoin.', foot: 'Règle construite pour l’exemple. L’icône vient avec chaque façon.',
    },
    verger: {
      title: 'Cinq moments, debout dans le verger', header: 'Choisissez un moment · exemple construit',
      alt: 'Deux téléphones côte à côte, un site en boîte et une vraie application. Première ouverture : un logo et deux menus, ou la semaine en cours. Pas de réseau : un écran blanc, ou le calendrier gardé. Bouton retour : tout se ferme, ou la liste des arbres. Réservation : un mot de passe encore, ou la réservation. Lien reçu : l’accueil, ou la fiche de l’olivier. Exemple construit.',
      box: 'Site en boîte', app: 'Vraie application',
      say: { ouverture: [['Un logo, l’accueil,', 'et le menu deux fois'], ['La semaine en cours,', 'tout de suite']], reseau: [['Une page attendue', 'qui ne vient pas'], ['Le calendrier gardé', 'dans le téléphone']], retour: [['Un geste de trop,', 'tout se ferme'], ['Retour à la liste,', 'au même endroit']], connexion: [['Le mot de passe,', 'encore une fois'], ['La personne', 'est reconnue']], lien: [['L’accueil, et il faut', 'chercher l’arbre'], ['La fiche de l’olivier,', 'directement']] },
      ui: { logo: 'La pépinière', home: 'Accueil', menu: 'Menu', week: 'Cette semaine', task: ['Arroser', 'Tailler', 'Protéger', 'du gel'], blank: 'Pas de réseau', kept: 'mis à jour hier', closed: 'Fermé', list: 'Vos arbres', tree: ['Olivier', 'Figuier', 'Amandier'], back: 'Retour', login: 'Connexion', mail: 'E-mail', pass: 'Mot de passe', hello: 'Votre réservation', booked: ['Olivier', 'réservé'], sheet: 'Olivier', see: 'Réserver' },
      line1: 'Le même site : ce sont les gestes qui manquent.', foot: 'Exemple construit. Une boîte soignée en corrige une partie.',
    },
    source: {
      title: 'Écrire une fois, ou écrire partout', header: 'Changez quelque chose · exemple construit',
      alt: 'Trois pots : le site, l’application, l’étiquette imprimée. Avec un seul serveur, un prix ou un conseil changé une fois arrive aux trois. Avec trois copies, écrire sur le site ne change que le site. Le compte est le nombre de changements multiplié par le nombre d’endroits : 2 × 1 = 2 avec un serveur, 2 × 3 = 6 avec des copies. Exemple construit.',
      tank: 'Un seul serveur', copy: 'copie', place: ['Le site', 'L’application', 'L’étiquette'], item: ['Prix', 'Conseil'], old: 'ancien', neu: 'nouveau', same: 'à jour', write: 'À écrire', times: 'fois',
      line1: 'Des racines communes, et personne n’oublie un pot.', foot: 'Exemple construit : ce qui change, multiplié par les endroits.',
    },
    semis: {
      title: 'Cent visiteurs dans un plateau de semis', header: 'Déplacez le curseur · règle inventée',
      alt: 'Un plateau de cent cases, une par visiteur. Les graines passent de temps en temps, les pousses reviennent chaque semaine, les pots ont installé l’application. Règle inventée : un visiteur hebdomadaire sur deux installe. Pour 30 visiteurs qui reviennent, 30 ÷ 2 = 15 installent et 100 − 30 = 70 gardent le site. Exemple construit.',
      stat: [['reviennent', 'chaque semaine'], ['installent', 'l’application'], ['passent parfois,', 'le site leur suffit']],
      line1: 'L’application est pour ceux qui reviennent.', foot: 'Règle inventée pour compter : un sur deux installe.',
    },
  },
  en: {
    cover: { eyebrow: 'FROM WEBSITE TO APP · ALGERIA · 2027', title: ['Convert a website', 'into an app'], titleSize: 92, subtitle: ['Change the pot.', 'Keep the roots.'], root: ['server', 'data', 'accounts'] },
    voies: {
      title: 'Four ways, the same roots', header: 'Choose a way · constructed example',
      alt: 'A plant seen in section. Under the soil, four roots that are always kept: server, data, accounts, rules. Above, six leaves, the six screens. Shortcut and website in a box: 6 screens from the website, 0 new. Mixed app: 4 screens from the website, 2 new. Real app: 0 screens from the website, 6 new. Constructed example.',
      leaf: ['Home', 'Catalogue', 'Advice', 'Reserve', 'Calendar', 'Account'], root: ['Server', 'Data', 'Accounts', 'Rules'], count: [['website', 'screens'], ['new', 'screens']], under: 'The roots stay, whichever way you choose',
      row: ['You gain', 'Missing', 'Suits you if'],
      cell: {
        raccourci: [['An icon, the full screen,', 'no store to go through'], ['A listing in the stores,', 'a screen made for the field'], ['You want to try, or your', 'customers have your link']],
        boite: [['A file to install,', 'Google Play is possible'], ['A working back button, use', 'offline, a reason to open it'], ['The website is already', 'very good on a phone']],
        mixte: [['The calendar offline,', 'an account that remembers'], ['Four screens still live', 'with the network'], ['One or two habits', 'carry all the rest']],
        vraie: [['Every screen made for the', 'phone, even in the field'], ['Nothing on screen, but two', 'faces to look after'], ['People use it often, for', 'long, without a network']],
      },
      line1: 'You replace leaves, never the roots.', foot: 'Constructed example: a plant nursery, six invented screens.',
    },
    besoins: {
      title: 'The lightest way that is enough', header: 'Tick the needs · the largest number decides',
      alt: 'Six seed packets, six needs, each with the number of the first way that covers it: a reminder 1, the calendar read with no network 1, being on Google Play 2, a photo taken with no network that leaves by itself 3, being on the App Store 3, a tool held all day 4. The largest number ticked gives the way. A rule constructed for this example.',
      need: [['A reminder', 'they asked for'], ['Calendar with', 'no network'], ['Being on', 'Google Play'], ['Photo that', 'leaves later'], ['Being on the', 'App Store'], ['A tool used', 'all day']],
      step: ['Shortcut', 'In a box', 'Mixed', 'Real app'], res: ['The shortcut is enough', 'The box is enough', 'It takes the mixed app', 'It takes the real app'], max: 'The largest number:',
      line1: 'Climb only the steps you need.', foot: 'Rule constructed for the example. The icon comes with every way.',
    },
    verger: {
      title: 'Five moments, standing in the orchard', header: 'Choose a moment · constructed example',
      alt: 'Two phones side by side, a website in a box and a real app. First opening: a logo and two menus, or the current week. No network: a blank screen, or the calendar that was kept. Back button: everything closes, or the list of trees. Reservation: a password again, or the reservation. Link received: the home page, or the olive tree’s page. Constructed example.',
      box: 'Website in a box', app: 'Real app',
      say: { ouverture: [['A logo, the home page,', 'and the menu twice'], ['The current week,', 'straight away']], reseau: [['A page awaited', 'that never comes'], ['The calendar kept', 'in the phone']], retour: [['One tap too many,', 'everything closes'], ['Back to the list,', 'at the same place']], connexion: [['The password,', 'once again'], ['The person', 'is recognised']], lien: [['The home page, then', 'look for the tree'], ['The olive tree’s page,', 'directly']] },
      ui: { logo: 'The nursery', home: 'Home', menu: 'Menu', week: 'This week', task: ['Water', 'Prune', 'Protect', 'from frost'], blank: 'No network', kept: 'kept yesterday', closed: 'Closed', list: 'Your trees', tree: ['Olive tree', 'Fig tree', 'Almond tree'], back: 'Back', login: 'Sign in', mail: 'E-mail', pass: 'Password', hello: 'Your reservation', booked: ['Olive tree', 'reserved'], sheet: 'Olive tree', see: 'Reserve' },
      line1: 'The same website: it is the gestures that are missing.', foot: 'Constructed example. A well-made box fixes part of this.',
    },
    source: {
      title: 'Write once, or write everywhere', header: 'Change something · constructed example',
      alt: 'Three pots: the website, the app, the printed label. With one server, a price or a piece of advice changed once reaches all three. With three copies, writing on the website changes only the website. The count is the number of changes multiplied by the number of places: 2 × 1 = 2 with one server, 2 × 3 = 6 with copies. Constructed example.',
      tank: 'One server', copy: 'copy', place: ['The website', 'The app', 'The label'], item: ['Price', 'Advice'], old: 'old', neu: 'new', same: 'same', write: 'To write', times: 'times',
      line1: 'Shared roots, and nobody forgets a pot.', foot: 'Constructed example: what changes, multiplied by the places.',
    },
    semis: {
      title: 'A hundred visitors in a seed tray', header: 'Move the slider · invented rule',
      alt: 'A tray of one hundred cells, one per visitor. Seeds drop by now and then, sprouts come back every week, pots have installed the app. Invented rule: one weekly visitor out of two installs. For 30 visitors who come back, 30 ÷ 2 = 15 install and 100 − 30 = 70 keep the website. Constructed example.',
      stat: [['come back', 'every week'], ['install', 'the app'], ['drop by, the', 'website is enough']],
      line1: 'The app is for those who come back.', foot: 'Rule invented for counting: one in two installs.',
    },
  },
  ar: {
    cover: { eyebrow: 'من الموقع إلى التطبيق · الجزائر · 2027', title: ['تحويل موقع', 'إلى تطبيق'], titleSize: 100, subtitle: ['نغيّر الأصيص.', 'ونحتفظ بالجذور.'], root: ['الخادم', 'البيانات', 'الحسابات'] },
    voies: {
      title: 'أربع طرق والجذور نفسها', header: 'اختاروا طريقة · مثال مركّب',
      alt: 'نبتة في مقطع عمودي. تحت التراب أربعة جذور نحتفظ بها دائماً: الخادم والبيانات والحسابات والقواعد. وفوقه ست أوراق هي الشاشات الست. الاختصار والموقع في علبة: 6 شاشات من الموقع و0 جديدة. التطبيق المختلط: 4 من الموقع و2 جديدتان. التطبيق الحقيقي: 0 من الموقع و6 جديدة. مثال مركّب.',
      leaf: ['الرئيسية', 'الكتالوج', 'النصائح', 'الحجز', 'الرزنامة', 'الحساب'], root: ['الخادم', 'البيانات', 'الحسابات', 'القواعد'], count: [['شاشات', 'من الموقع'], ['شاشات', 'جديدة']], under: 'الجذور تبقى مهما كانت الطريقة',
      row: ['ما نكسبه', 'ما ينقص', 'تناسب إذا'],
      cell: {
        raccourci: [['أيقونة وشاشة كاملة،', 'دون المرور بأي متجر'], ['صفحة في المتاجر،', 'وشاشة مصنوعة للبستان'], ['أردتم التجربة، أو كان', 'رابطكم لدى الزبائن']],
        boite: [['ملف للتثبيت،', 'وGoogle Play ممكن'], ['رجوع مضبوط، وعمل دون', 'شبكة، وسبب للفتح'], ['كان الموقع ممتازاً', 'أصلاً على الهاتف']],
        mixte: [['الرزنامة دون شبكة،', 'وحساب يتذكّر صاحبه'], ['أربع شاشات ما زالت', 'تحتاج إلى الشبكة'], ['كانت عادة أو عادتان', 'تحملان كل الباقي']],
        vraie: [['كل الشاشات مصنوعة', 'للهاتف، حتى في الحقل'], ['لا شيء على الشاشة، لكن', 'هناك وجهان للصيانة'], ['كان الاستعمال متكرّراً', 'وطويلاً ودون شبكة']],
      },
      line1: 'نستبدل الأوراق، ولا نستبدل الجذور أبداً.', foot: 'مثال مركّب: مشتلة وست شاشات من الخيال.',
    },
    besoins: {
      title: 'أخفّ طريقة تكفي', header: 'اختاروا الحاجات · أكبر رقم هو الذي يقرّر',
      alt: 'ستة أكياس بذور تمثّل ست حاجات، ولكل منها رقم أول طريقة تغطّيها: تذكير 1، قراءة الرزنامة دون شبكة 1، الوجود على Google Play 2، صورة تُلتقط دون شبكة وتُرسل وحدها 3، الوجود على App Store 3، أداة تُحمل طوال اليوم 4. أكبر رقم مختار يعطي الطريقة. قاعدة مركّبة لهذا المثال.',
      need: [['تذكير', 'طلبه الزبون'], ['رزنامة', 'دون شبكة'], ['الوجود على', 'Google Play'], ['صورة تُرسل', 'لاحقاً'], ['الوجود على', 'App Store'], ['أداة', 'لليوم كله']],
      step: ['اختصار', 'في علبة', 'مختلط', 'حقيقي'], res: ['الاختصار يكفي', 'الموقع في علبة يكفي', 'يلزم التطبيق المختلط', 'يلزم التطبيق الحقيقي'], max: 'أكبر رقم:',
      line1: 'لا تصعدوا إلا الدرجات التي تحتاجون إليها.', foot: 'قاعدة مركّبة للمثال. والأيقونة تأتي مع كل طريقة.',
    },
    verger: {
      title: 'خمس لحظات وقوفاً في البستان', header: 'اختاروا لحظة · مثال مركّب',
      alt: 'هاتفان جنباً إلى جنب: موقع في علبة وتطبيق حقيقي. أول فتح: شعار وقائمتان، أو الأسبوع الحالي. لا شبكة: شاشة بيضاء، أو الرزنامة المحفوظة. زر الرجوع: يُغلق كل شيء، أو قائمة الأشجار. الحجز: كلمة السر من جديد، أو الحجز نفسه. رابط مستلَم: الصفحة الرئيسية، أو صفحة شجرة الزيتون. مثال مركّب.',
      box: 'موقع في علبة', app: 'تطبيق حقيقي',
      say: { ouverture: [['شعار ثم الرئيسية،', 'والقائمة مرّتين'], ['الأسبوع الحالي', 'مباشرة']], reseau: [['صفحة ننتظرها', 'ولا تأتي'], ['الرزنامة المحفوظة', 'في الهاتف']], retour: [['لمسة زائدة', 'فيُغلق كل شيء'], ['عودة إلى القائمة،', 'إلى المكان نفسه']], connexion: [['كلمة السر', 'مرّة أخرى'], ['التطبيق يعرف', 'صاحبه']], lien: [['الصفحة الرئيسية،', 'ثم البحث عن الشجرة'], ['صفحة الزيتون', 'مباشرة']] },
      ui: { logo: 'المشتلة', home: 'الرئيسية', menu: 'القائمة', week: 'هذا الأسبوع', task: ['السقي', 'التقليم', 'الحماية', 'من الصقيع'], blank: 'لا شبكة', kept: 'حُدّثت أمس', closed: 'أُغلق', list: 'أشجاركم', tree: ['زيتون', 'تين', 'لوز'], back: 'رجوع', login: 'تسجيل الدخول', mail: 'البريد', pass: 'كلمة السر', hello: 'حجزكم', booked: ['شجرة زيتون', 'محجوزة'], sheet: 'شجرة زيتون', see: 'احجزوا' },
      line1: 'الموقع نفسه، وما ينقص هو الحركات.', foot: 'مثال مركّب. والعلبة المتقنة تصلح جزءاً من ذلك.',
    },
    source: {
      title: 'نكتب مرّة واحدة أو نكتب في كل مكان', header: 'غيّروا شيئاً · مثال مركّب',
      alt: 'ثلاثة أصص: الموقع والتطبيق والبطاقة المطبوعة. مع خادم واحد يصل السعر أو النصيحة المتغيّرة مرّة واحدة إلى الثلاثة. ومع ثلاث نسخ لا تغيّر الكتابة على الموقع إلا الموقع. الحساب هو عدد التغييرات مضروباً في عدد الأماكن: 2 × 1 = 2 مع خادم واحد، و2 × 3 = 6 مع النسخ. مثال مركّب.',
      tank: 'خادم واحد', copy: 'نسخة', place: ['الموقع', 'التطبيق', 'البطاقة'], item: ['السعر', 'النصيحة'], old: 'قديم', neu: 'جديد', same: 'محدَّث', write: 'عدد الكتابات', times: '',
      line1: 'جذور مشتركة، فلا يُنسى أي أصيص.', foot: 'مثال مركّب: ما يتغيّر مضروباً في عدد الأماكن.',
    },
    semis: {
      title: 'مئة زائر في صينية بذور', header: 'حرّكوا المؤشّر · قاعدة من الخيال',
      alt: 'صينية فيها مئة خانة، واحدة لكل زائر. البذور تمرّ من حين إلى آخر، والنبتات تعود كل أسبوع، والأصص ثبّتت التطبيق. قاعدة من الخيال: واحد من كل اثنين من زوّار الأسبوع يثبّت. مع 30 زائراً يعودون: 30 ÷ 2 = 15 يثبّتون، و100 − 30 = 70 يبقى لهم الموقع. مثال مركّب.',
      stat: [['يعودون', 'كل أسبوع'], ['يثبّتون', 'التطبيق'], ['يمرّون أحياناً،', 'والموقع يكفيهم']],
      line1: 'التطبيق لمن يعودون.', foot: 'قاعدة من الخيال للحساب: واحد من كل اثنين يثبّت.',
    },
  },
};
