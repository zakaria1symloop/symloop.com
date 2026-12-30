// Data and words of the figures of application-web.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the rental company, its two branches, the mini-excavator
// MP-04, the days, the weights and the connection speeds are invented to explain how a web application is built. None
// describes a real company or a result obtained by anybody. No amount of money, no duration of a project.
const iso = (x) => '\u2066' + x + '\u2069';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. four needs, three forms ────────────────────────────────────────────
export const FO_OPT = ['google', 'comptes', 'terrain', 'telephone'];
export const FO_DEF = { google: true, comptes: true, terrain: false, telephone: false };
export const form = (s, k) => (k === 'S' ? !!s.google : k === 'W' ? !!s.comptes || (!!s.terrain && !s.telephone) : !!s.telephone);
export const combo = (s) => ['S', 'W', 'M'].filter((k) => form(s, k)).join('') || 'O';

// ── 2. one machine, five screens ──────────────────────────────────────────
export const RO_OPT = ['comptoir', 'atelier', 'chauffeur', 'gerant', 'client'];
export const RO_DEF = 'comptoir';

// ── 3. the second click ───────────────────────────────────────────────────
export const DO_OPT = ['meme', 'minute', 'chevauche', 'suite', 'coupe'];
export const DO_DEF = 'meme';
export const ASK_A = [0, 1]; // Thursday and Friday
export const askB = (k) => ({ meme: [0, 1], minute: [0, 1], chevauche: [1, 2], suite: [2, 3], coupe: [0, 1] }[k]);
export const outB = (k) => (k === 'suite' ? 'ok' : k === 'coupe' ? 'wait' : 'no');
export const hourB = (k) => ({ meme: '9:14:03', minute: '9:15:03', chevauche: '9:20:10', suite: '9:20:10', coupe: '' }[k]);
export const HOUR_A = '9:14:03';

// ── 4. the weight of a page ───────────────────────────────────────────────
export const LO = { min: 0, max: 5, def: 3, rows: [50, 100, 250, 500, 1000, 2000], per: 2, speed: [500, 2000, 8000] };
export const rows = (v) => LO.rows[v];
export const weight = (v) => rows(v) * LO.per; // kilobytes
export const bits = (v) => weight(v) * 8; // kilobits
export const secs = (v, i) => bits(v) / LO.speed[i];

// ── 5. by layers or by slices ─────────────────────────────────────────────
export const TA = { min: 1, max: 6, def: 3, jobs: 6, floors: 3 };
export const usableLayers = (v) => (v <= 4 ? 0 : v === 5 ? 3 : 6);
export const usableSlices = (v) => v;

const nf = { fr: (n) => String(n).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), en: (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','), ar: (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') };
// decimals never reach a thousand here, so the grouping above only touches whole numbers

// ── the sentences under the controls ──────────────────────────────────────
const FO_SAY = {
  fr: {
    O: 'Aucun de ces quatre besoins : un site simple, ou un outil qui existe déjà, suffit sans doute. Ne faites rien développer pour l’instant.',
    S: 'Un site web suffit : des pages publiques, faciles à trouver et à lire.',
    W: 'Une application web : tout le monde y travaille depuis un navigateur, à la même adresse.',
    M: 'Une application mobile, installée depuis les stores : c’est le téléphone lui-même qui est utile.',
    SW: 'Un site public pour être trouvé, et une application web derrière une porte fermée. Deux entrées, une seule base.',
    SM: 'Un site public pour être trouvé, et une application mobile pour ceux qui l’utilisent. Une seule base derrière.',
    WM: 'Une application web pour le bureau, une application mobile pour ceux qui bougent. Une seule base derrière.',
    SWM: 'Les trois formes, sur une seule base. Ne les construisez pas ensemble : commencez par celle où le travail se fait.',
    comptes: 'Chacun a son compte et ses droits.', offM: 'Le mobile garde une copie locale et l’envoie quand le réseau revient.', offW: 'Pour le terrain, l’application web doit être installable et garder une copie locale : essayez-la en mode avion.',
  },
  en: {
    O: 'None of these four needs: a simple website, or a tool that already exists, is probably enough. Have nothing built for now.',
    S: 'A website is enough: public pages, easy to find and to read.',
    W: 'A web application: everybody works in it from a browser, at the same address.',
    M: 'A mobile app, installed from the stores: it is the phone itself that is useful.',
    SW: 'A public website to be found, and a web application behind a closed door. Two entrances, a single database.',
    SM: 'A public website to be found, and a mobile app for those who use it. A single database behind.',
    WM: 'A web application for the office, a mobile app for those who move. A single database behind.',
    SWM: 'All three forms, on a single database. Do not build them together: start with the one where the work happens.',
    comptes: 'Everyone has an account and their own rights.', offM: 'The mobile app keeps a local copy and sends it when the network returns.', offW: 'For the field, the web application must be installable and keep a local copy: try it in airplane mode.',
  },
  ar: {
    O: 'لا حاجة من هذه الحاجات الأربع: يكفي على الأرجح موقع بسيط أو أداة موجودة. لا تطلبوا تطوير شيء الآن.',
    S: 'موقع ويب يكفي: صفحات عامة يسهل العثور عليها وقراءتها.',
    W: 'تطبيق ويب: يعمل فيه الجميع من المتصفّح وعلى العنوان نفسه.',
    M: 'تطبيق هاتف يُثبَّت من المتاجر: الهاتف نفسه هو المفيد هنا.',
    SW: 'موقع عام ليجدكم الناس، وتطبيق ويب خلف باب مغلق. مدخلان وقاعدة بيانات واحدة.',
    SM: 'موقع عام ليجدكم الناس، وتطبيق هاتف لمن يستعملونه. وخلفهما قاعدة بيانات واحدة.',
    WM: 'تطبيق ويب للمكتب، وتطبيق هاتف لمن يتنقّلون. وخلفهما قاعدة بيانات واحدة.',
    SWM: 'الأشكال الثلاثة على قاعدة بيانات واحدة. لا تبنوها معاً: ابدؤوا بالشكل الذي يجري فيه العمل.',
    comptes: 'لكل شخص حسابه وصلاحياته.', offM: 'يحتفظ تطبيق الهاتف بنسخة محلية ويرسلها عند عودة الشبكة.', offW: 'للعمل في الميدان يجب أن يكون تطبيق الويب قابلاً للتثبيت وأن يحتفظ بنسخة محلية: جرّبوه في وضع الطيران.',
  },
};
const foSay = (l) => (s) => { const t = FO_SAY[l]; return [t[combo(s)], s.comptes ? t.comptes : '', s.terrain ? (s.telephone ? t.offM : t.offW) : ''].filter(Boolean).join(' '); };

const RO_SAY = {
  fr: {
    comptoir: 'Le comptoir voit le planning. Il réserve et remet la machine. Il ne change pas les tarifs.',
    atelier: 'L’atelier voit le carnet d’entretien. S’il bloque la machine, elle disparaît des machines à louer, dans les deux agences.',
    chauffeur: 'Le chauffeur voit sa tournée sur son téléphone : l’heure, l’endroit, la photo à prendre. Les prix ne lui sont pas envoyés du tout.',
    gerant: 'Le gérant voit la semaine et l’historique. Il change les tarifs. Même lui ne peut pas effacer une réservation passée.',
    client: 'Le client voit ses propres locations, et seulement elles. Il demande une prolongation ou signale un problème.',
  },
  en: {
    comptoir: 'The counter sees the schedule. It books and hands over the machine. It does not change the rates.',
    atelier: 'The workshop sees the maintenance log. If it blocks the machine, the machine leaves the list for hire, in both branches.',
    chauffeur: 'The driver sees his round on his phone: the time, the place, the photo to take. The prices are not sent to him at all.',
    gerant: 'The manager sees the week and the history, and changes the rates. Even the manager cannot erase a past booking.',
    client: 'The customer sees their own rentals, and only those. They ask for an extension or report a problem.',
  },
  ar: {
    comptoir: 'يرى موظّف الاستقبال جدول الحجوزات. يحجز الآلة ويسلّمها، ولا يغيّر الأسعار.',
    atelier: 'ترى الورشة سجلّ الصيانة. إذا أوقفت الآلة اختفت من قائمة الآلات المعروضة للكراء في الفرعين.',
    chauffeur: 'يرى السائق جولته على هاتفه: الساعة والمكان والصورة المطلوبة. أما الأسعار فلا تُرسَل إليه أصلاً.',
    gerant: 'يرى المسيّر الأسبوع والسجلّ ويغيّر الأسعار. وحتى هو لا يستطيع محو حجز قديم.',
    client: 'يرى الزبون عمليات الكراء الخاصة به وحدها. ويطلب التمديد أو يبلّغ عن مشكلة.',
  },
};
const DO_SAY = {
  fr: {
    meme: 'Les deux demandes arrivent à la même seconde. La base les traite l’une après l’autre : Alger passe, Sétif est refusé. Sétif voit aussitôt qui a la machine, jusqu’à quand, et qu’une autre, MP-07, est libre.',
    minute: 'L’écran de Sétif disait encore « libre », car il a été ouvert avant. La base, elle, sait. Elle refuse, l’écran se met à jour et propose MP-07.',
    chevauche: 'Sétif demande vendredi et samedi. Alger a jeudi et vendredi. Un seul jour en commun suffit : la base refuse, et dit lequel.',
    suite: 'Alger rend la machine vendredi soir. Sétif la demande samedi et dimanche : aucun jour en commun, les deux réservations sont acceptées.',
    coupe: 'Sétif n’a pas de réseau. La demande attend sur son écran et n’est pas une promesse. Au retour du réseau, la base répondra : ici, ce sera non, avec MP-07 à la place.',
  },
  en: {
    meme: 'Both requests arrive in the same second. The database handles them one after the other: Algiers goes through, Sétif is refused. Sétif sees at once who has the machine, until when, and that another one, MP-07, is free.',
    minute: 'The Sétif screen still said “free”, because it was opened earlier. The database knows better. It refuses, the screen updates and offers MP-07.',
    chevauche: 'Sétif asks for Friday and Saturday. Algiers has Thursday and Friday. One shared day is enough: the database refuses, and says which day.',
    suite: 'Algiers returns the machine on Friday evening. Sétif asks for Saturday and Sunday: no shared day, both bookings are accepted.',
    coupe: 'Sétif has no network. The request waits on its screen and is not a promise. When the network returns the database will answer: here it will be no, with MP-07 instead.',
  },
  ar: {
    meme: `يصل الطلبان في الثانية نفسها. تعالجهما قاعدة البيانات واحداً بعد الآخر: يُقبل طلب الجزائر ويُرفض طلب سطيف. ويرى فرع سطيف فوراً من أخذ الآلة وإلى متى، وأن آلة أخرى، ${iso('MP-07')}، متاحة.`,
    minute: `كانت شاشة سطيف ما زالت تقول «متاحة» لأنها فُتحت من قبل. لكن قاعدة البيانات تعرف الحقيقة: ترفض، فتتحدّث الشاشة وتقترح ${iso('MP-07')}.`,
    chevauche: 'يطلب فرع سطيف الجمعة والسبت، ولدى فرع الجزائر الخميس والجمعة. يوم مشترك واحد يكفي: ترفض قاعدة البيانات وتذكر اليوم.',
    suite: 'يعيد فرع الجزائر الآلة مساء الجمعة، ويطلبها فرع سطيف السبت والأحد: لا يوم مشترك، فيُقبل الحجزان.',
    coupe: `لا شبكة في سطيف. ينتظر الطلب على الشاشة وليس وعداً. وعند عودة الشبكة تجيب قاعدة البيانات: هنا سيكون الجواب لا، مع ${iso('MP-07')} بديلاً.`,
  },
};
const T3 = (l, v) => LO.speed.map((_, i) => nf[l](secs(v, i)));
const LO_SAY = {
  fr: (v) => { const t = T3('fr', v); return `${nf.fr(rows(v))} lignes à ${LO.per} ko : une page de ${nf.fr(weight(v))} ko, soit ${nf.fr(weight(v))} × 8 = ${nf.fr(bits(v))} kilobits. Attente : ${t[0]} s à 500 kb/s, ${t[1]} s à ${nf.fr(2000)} kb/s, ${t[2]} s à ${nf.fr(8000)} kb/s. ${EX.fr}`; },
  en: (v) => { const t = T3('en', v); return `${nf.en(rows(v))} rows of ${LO.per} KB: a page of ${nf.en(weight(v))} KB, that is ${nf.en(weight(v))} × 8 = ${nf.en(bits(v))} kilobits. Wait: ${t[0]} s at 500 kb/s, ${t[1]} s at 2,000 kb/s, ${t[2]} s at 8,000 kb/s. ${EX.en}`; },
  ar: (v) => { const t = T3('ar', v); return `عدد الأسطر ${iso(nf.ar(rows(v)))} ووزن السطر ${iso('2 KB')}: وزن الصفحة ${iso(nf.ar(weight(v)) + ' KB')}، أي ${iso(`${nf.ar(weight(v))} × 8 = ${nf.ar(bits(v))}`)} كيلوبت. الانتظار بالثواني: ${iso(t[0])} بسرعة ${iso('500 kb/s')}، و${iso(t[1])} بسرعة ${iso('2,000 kb/s')}، و${iso(t[2])} بسرعة ${iso('8,000 kb/s')}. ${EX.ar}`; },
};
const TA_SAY = {
  fr: (v) => { const a = usableLayers(v); return `Démonstration ${v} : 3 × ${v} = ${3 * v} cases posées de chaque côté, donc le même travail. Par couches, ${a === 0 ? 'personne ne peut encore rien utiliser' : a === 3 ? 'trois travaux s’ouvrent d’un coup' : 'tout s’ouvre enfin'}. Par tranches, ${v === 1 ? 'on peut déjà louer une machine et la récupérer' : `${v} travaux complets servent déjà`}. ${EX.fr}`; },
  en: (v) => { const a = usableLayers(v); return `Demo ${v}: 3 × ${v} = ${3 * v} boxes placed on each side, so the same amount of work. By layers, ${a === 0 ? 'nobody can use anything yet' : a === 3 ? 'three jobs open all at once' : 'everything opens at last'}. By slices, ${v === 1 ? 'a machine can already be rented out and taken back' : `${v} complete jobs are already in use`}. ${EX.en}`; },
  ar: (v) => { const a = usableLayers(v); return `العرض ${iso(v)}: عدد الخانات في كل جهة ${iso(`3 × ${v} = ${3 * v}`)}، أي العمل نفسه. بالطبقات: ${a === 0 ? 'لا يستطيع أحد استعمال شيء بعد' : a === 3 ? 'تُفتح ثلاث مهام دفعة واحدة' : 'يُفتح كل شيء أخيراً'}. بالشرائح: ${v === 1 ? 'يمكن من الآن كراء آلة واسترجاعها' : v === 2 ? 'مهمتان كاملتان قيد الاستعمال' : `${iso(v)} مهام كاملة قيد الاستعمال`}. ${EX.ar}`; },
};
const kb = { fr: (v) => `${nf.fr(weight(v))} ko`, en: (v) => `${nf.en(weight(v))} KB`, ar: (v) => iso(`${nf.ar(weight(v))} KB`) };

export const CONTROLS = {
  fr: {
    formes: { label: 'Il faut', options: ['être trouvé sur Google', 'des comptes', 'travailler sans réseau', 'le téléphone ou les stores'], say: foSay('fr') },
    roles: { label: 'Qui se connecte', options: ['Comptoir', 'Atelier', 'Chauffeur', 'Gérant', 'Client'], say: (k) => RO_SAY.fr[k] },
    double: { label: 'Le second clic', options: ['À la même seconde', 'Une minute après', 'Un jour en commun', 'Après le retour', 'Sans réseau'], say: (k) => DO_SAY.fr[k] },
    lourd: { label: 'Poids de la page', format: kb.fr, say: LO_SAY.fr },
    tranches: { label: 'Démonstration', format: (v) => `${v} / 6`, say: TA_SAY.fr },
  },
  en: {
    formes: { label: 'It must', options: ['be found on Google', 'have accounts', 'work without network', 'use the phone or stores'], say: foSay('en') },
    roles: { label: 'Who signs in', options: ['Counter', 'Workshop', 'Driver', 'Manager', 'Customer'], say: (k) => RO_SAY.en[k] },
    double: { label: 'The second click', options: ['In the same second', 'One minute later', 'One shared day', 'After the return', 'No network'], say: (k) => DO_SAY.en[k] },
    lourd: { label: 'Page weight', format: kb.en, say: LO_SAY.en },
    tranches: { label: 'Demo', format: (v) => `${v} / 6`, say: TA_SAY.en },
  },
  ar: {
    formes: { label: 'المطلوب', options: ['الظهور في غوغل', 'حسابات', 'العمل دون شبكة', 'الهاتف أو المتاجر'], say: foSay('ar') },
    roles: { label: 'من يدخل', options: ['الاستقبال', 'الورشة', 'السائق', 'المسيّر', 'الزبون'], say: (k) => RO_SAY.ar[k] },
    double: { label: 'النقرة الثانية', options: ['في الثانية نفسها', 'بعد دقيقة', 'يوم مشترك', 'بعد الإرجاع', 'دون شبكة'], say: (k) => DO_SAY.ar[k] },
    lourd: { label: 'وزن الصفحة', format: kb.ar, say: LO_SAY.ar },
    tranches: { label: 'العرض', format: (v) => iso(`${v} / 6`), say: TA_SAY.ar },
  },
};

// ── the words drawn in the figures ────────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'APPLICATIONS WEB · ALGÉRIE · 2027', title: ['Créer une', 'application web'], titleSize: 92, subtitle: ['Deux camions, une seule mini-pelle.', 'Qui décide ?'], free: 'libre', branch: ['Alger', 'Sétif'] },
    formes: {
      title: 'De quelle forme avez-vous besoin ?', header: 'Changez vos besoins · exemple construit',
      alt: 'Quatre besoins reliés par des câbles à trois formes. Être trouvé sur Google : un site web. Des comptes : une application web. Le téléphone ou les stores : une application mobile. Travailler sans réseau : une copie locale, sur le mobile s’il existe, sinon dans une application web installable. Les formes choisies partagent une seule base de données. Aucun besoin : un site simple ou un outil existant suffit sans doute. Exemple construit.',
      need: { google: ['Trouvé', 'sur Google'], comptes: ['Des comptes', 'et des droits'], terrain: ['Sans réseau', 'sur le terrain'], telephone: ['Le téléphone', 'ou les stores'] },
      form: [['Site web', 'on le lit'], ['Application web', 'on y travaille'], ['Application mobile', 'dans la poche']], pack: 'copie locale', base: 'une seule base',
      v: { O: 'Un site simple ou un outil existant', S: 'Un site web suffit', W: 'Une application web', M: 'Une application mobile', SW: 'Un site public et une application web', SM: 'Un site public et une application mobile', WM: 'Application web et application mobile', SWM: 'Les trois, mais pas en même temps' },
      line1: 'Partez du besoin, pas du mot à la mode.', foot: 'Exemple construit, simplifié : votre métier peut nuancer.',
    },
    roles: {
      title: 'Une seule machine, cinq écrans', header: 'Choisissez qui se connecte · exemple construit',
      alt: 'La même mini-pelle MP-04 vue par cinq personnes. Le comptoir voit le planning, réserve et remet. L’atelier voit l’entretien, bloque la machine ou la déclare réparée. Le chauffeur voit sa tournée, sans les prix. Le gérant voit la semaine, les tarifs et l’historique. Le client voit seulement sa réservation. Exemple construit.',
      kind: 'Mini-pelle', who: ['Comptoir', 'Atelier', 'Chauffeur', 'Gérant', 'Client'],
      s: {
        comptoir: ['Planning', ['Jeudi, vendredi : réservée', 'Samedi : libre', 'Départ : agence d’Alger'], ['Réserver', 'Remettre'], 'Ne change pas les tarifs'],
        atelier: ['Carnet d’entretien', ['Flexible à remplacer', 'Graissage fait lundi', 'Deux photos jointes'], ['Bloquer', 'Réparée'], 'Ne voit pas les factures'],
        chauffeur: ['Ma tournée', ['Jeudi, 7 h 30', 'Portail bleu', 'Photo au départ'], ['Livrée', 'Appeler'], 'Ne reçoit pas les prix'],
        gerant: ['La semaine', ['Louée : 2 jours sur 5', 'Double réservation : 1 refus', 'Atelier : 1 réparation'], ['Tarifs', 'Historique'], 'N’efface pas le passé'],
        client: ['Ma réservation', ['Mini-pelle, 2 jours', 'Retour : vendredi', 'Facture au retour'], ['Prolonger', 'Signaler'], 'Ne voit que ses locations'],
      },
      line1: 'Ce qui n’est pas permis n’est pas caché : il n’est pas envoyé.', foot: 'Exemple construit : machine, agences et personnes inventées.',
    },
    double: {
      title: 'Deux clics, une seule mini-pelle', header: 'Choisissez le moment du second clic · exemple construit',
      alt: 'Un planning de cinq jours. Alger réserve la mini-pelle MP-04 jeudi et vendredi à 9:14:03. Sétif demande à la même seconde ou une minute après : refusé. Sétif demande vendredi et samedi : refusé, vendredi est en commun. Sétif demande samedi et dimanche : accepté. Sétif n’a pas de réseau : la demande attend et n’est pas une promesse. En cas de refus, MP-07 est proposée. Exemple construit.',
      branch: ['Alger', 'Sétif'], days: ['Jeu', 'Ven', 'Sam', 'Dim', 'Lun'], ask: { meme: 'jeudi, vendredi', minute: 'jeudi, vendredi', chevauche: 'vendredi, samedi', suite: 'samedi, dimanche', coupe: 'jeudi, vendredi' }, askA: 'jeudi, vendredi', none: 'pas encore envoyé',
      base: 'Base', okA: 'Réservée', out: { meme: 'Refusée : prise', minute: 'Refusée : prise', chevauche: 'Refusée : vendredi', suite: 'Réservée', coupe: 'En attente' }, offer: 'proposée', free: 'libre',
      told: { meme: 'Sétif le sait avant de raccrocher.', minute: 'L’écran resté ouvert se corrige.', chevauche: 'Un jour en commun suffit pour refuser.', suite: 'Aucun jour en commun : deux oui.', coupe: 'Une demande en attente ne promet rien.' },
      line1: 'L’écran informe. C’est la base qui décide.', foot: 'Exemple construit : agences, machines et heures inventées.',
    },
    lourd: {
      title: 'Une page est un chargement', header: 'Changez le poids de la page · exemple construit',
      alt: 'Le poids d’une page dessiné en caisses de 100 ko, et l’attente en carrés d’une seconde sur trois connexions. 50 lignes, 100 ko : 1,6 s, 0,4 s et 0,1 s. 500 lignes, 1 000 ko : 16 s, 4 s et 1 s. 2 000 lignes, 4 000 ko : 64 s, 16 s et 4 s, à 500, 2 000 et 8 000 kilobits par seconde. Exemple construit.',
      rows: (n) => `${n} lignes affichées`, kb: 'ko', kbit: 'kilobits', net: ['Connexion lente', 'Connexion moyenne', 'Bonne connexion'], unit: 's', key: ['une caisse = 100 ko', 'un carré = 1 seconde'],
      line1: 'Afficher 50 lignes, puis la suite à la demande.', foot: 'Exemple construit : 2 ko par ligne, transfert seul.',
    },
    tranches: {
      title: 'Même travail, deux montages', header: 'Avancez d’une démonstration à l’autre · exemple construit',
      alt: 'Deux échafaudages de six travées et trois étages : données, règles, écrans. Chaque démonstration pose trois cases de chaque côté. Par couches, rien n’est utilisable de la démonstration 1 à la 4, trois travaux à la 5, six à la 6. Par tranches, un travail complet de plus à chaque démonstration : louer et récupérer, facturer, réparer, espace client, transférer, tableau de bord. Exemple construit.',
      name: ['Par couches', 'Par tranches'], floor: ['Données', 'Règles', 'Écrans'], jobs: ['Louer et récupérer', 'Facturer', 'Réparer', 'Espace client', 'Transférer', 'Tableau de bord'], use: (n) => `Utilisables : ${n} sur 6`, laid: 'cases posées de chaque côté',
      line1: 'Demandez : que peut faire un vrai utilisateur aujourd’hui ?', foot: 'Exemple construit : aucun projet réel, aucun calendrier.',
    },
  },
  en: {
    cover: { eyebrow: 'WEB APPLICATIONS · ALGERIA · 2027', title: ['Create a', 'web app'], titleSize: 100, subtitle: ['Two trucks, a single mini-excavator.', 'Who decides?'], free: 'free', branch: ['Algiers', 'Sétif'] },
    formes: {
      title: 'Which form do you need?', header: 'Change your needs · constructed example',
      alt: 'Four needs wired to three forms. Be found on Google: a website. Accounts: a web application. The phone or the stores: a mobile app. Work without a network: a local copy, on the mobile app if there is one, otherwise in an installable web application. The chosen forms share a single database. No need at all: a simple website or an existing tool is probably enough. Constructed example.',
      need: { google: ['Found', 'on Google'], comptes: ['Accounts', 'and rights'], terrain: ['No network', 'in the field'], telephone: ['The phone', 'or the stores'] },
      form: [['Website', 'people read it'], ['Web application', 'people work in it'], ['Mobile app', 'in the pocket']], pack: 'local copy', base: 'a single database',
      v: { O: 'A simple website or an existing tool', S: 'A website is enough', W: 'A web application', M: 'A mobile app', SW: 'A public website and a web application', SM: 'A public website and a mobile app', WM: 'A web application and a mobile app', SWM: 'All three, but not at the same time' },
      line1: 'Start from the need, not from the fashionable word.', foot: 'Constructed, simplified example: your trade may add nuance.',
    },
    roles: {
      title: 'One machine, five screens', header: 'Choose who signs in · constructed example',
      alt: 'The same mini-excavator MP-04 seen by five people. The counter sees the schedule, books and hands over. The workshop sees the maintenance, blocks the machine or marks it repaired. The driver sees his round, without prices. The manager sees the week, the rates and the history. The customer sees only their booking. Constructed example.',
      kind: 'Mini-excavator', who: ['Counter', 'Workshop', 'Driver', 'Manager', 'Customer'],
      s: {
        comptoir: ['Schedule', ['Thursday, Friday: booked', 'Saturday: free', 'Leaves from: Algiers'], ['Book', 'Hand over'], 'Does not change the rates'],
        atelier: ['Maintenance log', ['Hose to replace', 'Greased on Monday', 'Two photos attached'], ['Block', 'Repaired'], 'Does not see the invoices'],
        chauffeur: ['My round', ['Thursday, 7:30', 'Blue gate', 'Photo at departure'], ['Delivered', 'Call'], 'Does not receive the prices'],
        gerant: ['The week', ['Rented: 2 days out of 5', 'Double booking: 1 refused', 'Workshop: 1 repair'], ['Rates', 'History'], 'Does not erase the past'],
        client: ['My booking', ['Excavator, 2 days', 'Return: Friday', 'Invoice on return'], ['Extend', 'Report'], 'Sees only their own rentals'],
      },
      line1: 'What is not allowed is not hidden: it is not sent.', foot: 'Constructed example: invented machine, branches and people.',
    },
    double: {
      title: 'Two clicks, one mini-excavator', header: 'Choose the moment of the second click · constructed example',
      alt: 'A five-day board. Algiers books mini-excavator MP-04 for Thursday and Friday at 9:14:03. Sétif asks in the same second or one minute later: refused. Sétif asks for Friday and Saturday: refused, Friday is shared. Sétif asks for Saturday and Sunday: accepted. Sétif has no network: the request waits and is not a promise. When refused, MP-07 is offered. Constructed example.',
      branch: ['Algiers', 'Sétif'], days: ['Thu', 'Fri', 'Sat', 'Sun', 'Mon'], ask: { meme: 'Thursday, Friday', minute: 'Thursday, Friday', chevauche: 'Friday, Saturday', suite: 'Saturday, Sunday', coupe: 'Thursday, Friday' }, askA: 'Thursday, Friday', none: 'not sent yet',
      base: 'Database', okA: 'Booked', out: { meme: 'Refused: taken', minute: 'Refused: taken', chevauche: 'Refused: Friday', suite: 'Booked', coupe: 'Waiting' }, offer: 'offered', free: 'free',
      told: { meme: 'Sétif knows before hanging up.', minute: 'The screen left open corrects itself.', chevauche: 'One shared day is enough to refuse.', suite: 'No shared day: two yeses.', coupe: 'A waiting request promises nothing.' },
      line1: 'The screen informs. The database decides.', foot: 'Constructed example: invented branches, machines and times.',
    },
    lourd: {
      title: 'A page is a load to carry', header: 'Change the weight of the page · constructed example',
      alt: 'The weight of a page drawn as crates of 100 KB, and the wait as squares of one second on three connections. 50 rows, 100 KB: 1.6 s, 0.4 s and 0.1 s. 500 rows, 1,000 KB: 16 s, 4 s and 1 s. 2,000 rows, 4,000 KB: 64 s, 16 s and 4 s, at 500, 2,000 and 8,000 kilobits per second. Constructed example.',
      rows: (n) => `${n} rows on the page`, kb: 'KB', kbit: 'kilobits', net: ['Slow connection', 'Average connection', 'Good connection'], unit: 's', key: ['one crate = 100 KB', 'one square = 1 second'],
      line1: 'Show 50 rows, then the rest on request.', foot: 'Constructed example: 2 KB per row, transfer only.',
    },
    tranches: {
      title: 'Same work, two ways to build', header: 'Move from one demo to the next · constructed example',
      alt: 'Two scaffolds with six bays and three floors: data, rules, screens. Each demo places three boxes on each side. By layers, nothing is usable from demo 1 to demo 4, three jobs at demo 5, six at demo 6. By slices, one more complete job at each demo: rent out and take back, invoice, repair, customer area, transfer, dashboard. Constructed example.',
      name: ['By layers', 'By slices'], floor: ['Data', 'Rules', 'Screens'], jobs: ['Rent out, take back', 'Invoice', 'Repair', 'Customer area', 'Transfer', 'Dashboard'], use: (n) => `Usable: ${n} out of 6`, laid: 'boxes placed on each side',
      line1: 'Ask: what can a real user do today?', foot: 'Constructed example: no real project, no calendar.',
    },
  },
  ar: {
    cover: { eyebrow: `تطبيقات الويب · الجزائر · ${iso(2027)}`, title: ['إنشاء', 'تطبيق ويب'], titleSize: 100, subtitle: ['شاحنتان وحفّارة صغيرة واحدة.', 'من يقرّر؟'], free: 'متاحة', branch: ['الجزائر', 'سطيف'] },
    formes: {
      title: 'أي شكل تحتاجون؟', header: 'غيّروا حاجاتكم · مثال مركّب',
      alt: 'أربع حاجات موصولة بثلاثة أشكال. الظهور في غوغل: موقع ويب. حسابات: تطبيق ويب. الهاتف أو المتاجر: تطبيق هاتف. العمل دون شبكة: نسخة محلية في تطبيق الهاتف إن وُجد، وإلا ففي تطبيق ويب قابل للتثبيت. وتشترك الأشكال المختارة في قاعدة بيانات واحدة. لا حاجة: يكفي على الأرجح موقع بسيط أو أداة موجودة. مثال مركّب.',
      need: { google: ['الظهور', 'في غوغل'], comptes: ['حسابات', 'وصلاحيات'], terrain: ['دون شبكة', 'في الميدان'], telephone: ['الهاتف', 'أو المتاجر'] },
      form: [['موقع ويب', 'نقرؤه'], ['تطبيق ويب', 'نعمل فيه'], ['تطبيق هاتف', 'في الجيب']], pack: 'نسخة محلية', base: 'قاعدة بيانات واحدة',
      v: { O: 'موقع بسيط أو أداة موجودة', S: 'موقع ويب يكفي', W: 'تطبيق ويب', M: 'تطبيق هاتف', SW: 'موقع عام وتطبيق ويب', SM: 'موقع عام وتطبيق هاتف', WM: 'تطبيق ويب وتطبيق هاتف', SWM: 'الثلاثة، لكن ليس في وقت واحد' },
      line1: 'انطلقوا من الحاجة، لا من الكلمة الرائجة.', foot: 'مثال مركّب ومبسّط: قد تضيف مهنتكم تفاصيل أخرى.',
    },
    roles: {
      title: 'آلة واحدة وخمس شاشات', header: 'اختاروا من يدخل · مثال مركّب',
      alt: `الحفّارة نفسها ${iso('MP-04')} كما يراها خمسة أشخاص. الاستقبال يرى الجدول ويحجز ويسلّم. الورشة ترى الصيانة وتوقف الآلة أو تعلن إصلاحها. السائق يرى جولته دون الأسعار. المسيّر يرى الأسبوع والأسعار والسجلّ. الزبون لا يرى إلا حجزه. مثال مركّب.`,
      kind: 'حفّارة صغيرة', who: ['الاستقبال', 'الورشة', 'السائق', 'المسيّر', 'الزبون'],
      s: {
        comptoir: ['جدول الحجوزات', ['الخميس والجمعة: محجوزة', 'السبت: متاحة', 'الانطلاق: فرع الجزائر'], ['حجز', 'تسليم'], 'لا يغيّر الأسعار'],
        atelier: ['سجلّ الصيانة', ['أنبوب يجب تبديله', 'التشحيم: يوم الإثنين', 'صورتان مرفقتان'], ['إيقاف', 'أُصلحت'], 'لا ترى الفواتير'],
        chauffeur: ['جولتي', [`الخميس ${iso('7:30')}`, 'البوابة الزرقاء', 'صورة عند الانطلاق'], ['سُلّمت', 'اتصال'], 'لا تصله الأسعار'],
        gerant: ['الأسبوع', [`أيام الكراء: ${iso(2)} من ${iso(5)}`, 'حجز مزدوج: رفض واحد', 'الورشة: إصلاح واحد'], ['الأسعار', 'السجلّ'], 'لا يمحو الماضي'],
        client: ['حجزي', ['حفّارة لمدة يومين', 'الإرجاع: الجمعة', 'الفاتورة عند الإرجاع'], ['تمديد', 'إبلاغ'], 'لا يرى إلا ما كراه هو'],
      },
      line1: 'ما ليس مسموحاً لا يُخفى فقط: إنه لا يُرسَل.', foot: 'مثال مركّب: الآلة والفرعان والأشخاص من الخيال.',
    },
    double: {
      title: 'نقرتان وحفّارة واحدة', header: 'اختاروا لحظة النقرة الثانية · مثال مركّب',
      alt: `جدول من خمسة أيام. يحجز فرع الجزائر الحفّارة ${iso('MP-04')} الخميس والجمعة على ${iso('9:14:03')}. يطلبها فرع سطيف في الثانية نفسها أو بعد دقيقة: مرفوض. يطلب الجمعة والسبت: مرفوض لأن الجمعة مشتركة. يطلب السبت والأحد: مقبول. لا شبكة في سطيف: ينتظر الطلب وليس وعداً. وعند الرفض تُقترح ${iso('MP-07')}. مثال مركّب.`,
      branch: ['الجزائر', 'سطيف'], days: ['الخميس', 'الجمعة', 'السبت', 'الأحد', 'الإثنين'], ask: { meme: 'الخميس والجمعة', minute: 'الخميس والجمعة', chevauche: 'الجمعة والسبت', suite: 'السبت والأحد', coupe: 'الخميس والجمعة' }, askA: 'الخميس والجمعة', none: 'لم يُرسَل بعد',
      base: 'القاعدة', okA: 'محجوزة', out: { meme: 'مرفوض: محجوزة', minute: 'مرفوض: محجوزة', chevauche: 'مرفوض: الجمعة', suite: 'محجوزة', coupe: 'في الانتظار' }, offer: 'مقترحة', free: 'متاحة',
      told: { meme: 'يعرف فرع سطيف قبل إنهاء المكالمة.', minute: 'الشاشة التي بقيت مفتوحة تصحّح نفسها.', chevauche: 'يوم مشترك واحد يكفي للرفض.', suite: 'لا يوم مشترك: قبول الطلبين.', coupe: 'الطلب المنتظر لا يَعِد بشيء.' },
      line1: 'الشاشة تُخبر، وقاعدة البيانات تقرّر.', foot: 'مثال مركّب: الفرعان والآلات والأوقات من الخيال.',
    },
    lourd: {
      title: 'الصفحة حمولة تُنقل', header: 'غيّروا وزن الصفحة · مثال مركّب',
      alt: `وزن الصفحة مرسوم بصناديق وزن الواحد ${iso('100 KB')}، والانتظار بمربّعات من ثانية على ثلاثة اتصالات سرعتها ${iso(500)} و${iso('2,000')} و${iso('8,000')} كيلوبت في الثانية. صفحة ${iso('100 KB')}: ${iso('1.6')} و${iso('0.4')} و${iso('0.1')} ثانية. صفحة ${iso('1,000 KB')}: ${iso(16)} و${iso(4)} و${iso(1)}. صفحة ${iso('4,000 KB')}: ${iso(64)} و${iso(16)} و${iso(4)}. مثال مركّب.`,
      rows: (n) => `الأسطر المعروضة: ${iso(n)}`, kb: 'KB', kbit: 'كيلوبت', net: ['اتصال بطيء', 'اتصال متوسّط', 'اتصال جيّد'], unit: 'ث', key: [`صندوق = ${iso('100 KB')}`, 'مربّع = ثانية واحدة'],
      line1: `اعرضوا ${iso(50)} سطراً، ثم الباقي عند الطلب.`, foot: `مثال مركّب: ${iso('2 KB')} لكل سطر، والنقل وحده.`,
    },
    tranches: {
      title: 'العمل نفسه وطريقتان للبناء', header: 'انتقلوا من عرض إلى آخر · مثال مركّب',
      alt: `سقالتان من ستة أعمدة وثلاثة طوابق: البيانات والقواعد والشاشات. يضع كل عرض ثلاث خانات في كل جهة. بالطبقات لا شيء صالح للاستعمال من العرض ${iso(1)} إلى العرض ${iso(4)}، ثم ثلاث مهام في العرض ${iso(5)}، وست في العرض ${iso(6)}. بالشرائح مهمة كاملة إضافية في كل عرض: الكراء والاسترجاع، والفوترة، والإصلاح، وفضاء الزبون، والنقل، ولوحة المتابعة. مثال مركّب.`,
      name: ['بالطبقات', 'بالشرائح'], floor: ['البيانات', 'القواعد', 'الشاشات'], jobs: ['الكراء والاسترجاع', 'الفوترة', 'الإصلاح', 'فضاء الزبون', 'النقل بين الفرعين', 'لوحة المتابعة'], use: (n) => `صالح للاستعمال: ${iso(n)} من ${iso(6)}`, laid: 'الخانات في كل جهة',
      line1: 'اسألوا: ماذا يستطيع مستعمل حقيقي أن يفعل اليوم؟', foot: 'مثال مركّب: لا مشروع حقيقي ولا رزنامة.',
    },
  },
};
export { nf };
