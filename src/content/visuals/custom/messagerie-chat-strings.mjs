// Data and words of the figures of messagerie-chat.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the depot, the driver, order 214, the groups, the tests
// and the numbers are invented to explain how a chat is built. None describes a real messenger or a result obtained by
// anybody. No amount of money, no percentage.
const iso = (x) => '\u2066' + x + '\u2069';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. where is the message? ──────────────────────────────────────────────
export const TR_OPT = ['moi', 'tunnel', 'fermee', 'ouverte', 'lue'];
export const TR_DEF = 'tunnel';
export const stage = (k) => ({ moi: 0, tunnel: 1, fermee: 1, ouverte: 2, lue: 3 }[k]); // 0 waiting, 1 sent, 2 delivered, 3 read

// ── 2. catching up from the last number received ──────────────────────────
export const RA = { min: 0, max: 12, def: 7, all: 12 };
export const missing = (v) => RA.all - v;

// ── 3. one message, many deliveries ───────────────────────────────────────
export const GR = { min: 0, max: 5, def: 4, size: [2, 5, 10, 20, 50, 100] };
export const size = (v) => GR.size[v];
export const deliveries = (v) => size(v) - 1;
export const receipts = (v) => 2 * deliveries(v);
export const trips = (v) => deliveries(v) + receipts(v);

// ── 4. end-to-end encryption and three requests ───────────────────────────
export const CL_OPT = ['bout', 'recherche', 'historique', 'archive'];
export const CL_DEF = { bout: true, recherche: true, historique: true, archive: false };
export const answer = (s, k) => (!s[k] ? 'off' : !s.bout ? 'oui' : k === 'historique' ? 'cle' : 'non');
export const verdict = (s) => { const asked = s.recherche || s.historique || s.archive; return !s.bout ? (asked ? 'lit' : 'inutile') : s.recherche || s.archive ? 'choix' : s.historique ? 'cle' : 'net'; };

// ── 5. six nasty tests ────────────────────────────────────────────────────
export const ES_OPT = ['avion', 'tuee', 'horloge', 'file', 'bloque', 'arabe'];
export const ES_DEF = 'avion';
export const FILE = { all: 500, first: 20 };

// ── the sentences under the controls ──────────────────────────────────────
const TR_SAY = {
  fr: {
    moi: 'Votre téléphone n’a pas de réseau. Le message est écrit sur votre téléphone, avec une petite horloge : en attente. Le serveur ne le connaît pas encore. L’application réessaiera toute seule.',
    tunnel: 'Le chauffeur est dans un tunnel. Le serveur a le message et le garde : une coche, envoyé. Personne ne l’a reçu. C’est le moment où l’on croit, à tort, que c’est réglé.',
    fermee: 'Le téléphone du chauffeur a du réseau, mais l’application est fermée. Une alerte s’affiche ; le message, lui, attend au serveur que l’application vienne le chercher. Toujours une seule coche.',
    ouverte: 'L’application du chauffeur est ouverte sur un autre écran. Son téléphone a enregistré le message et l’a confirmé au serveur : deux coches, reçu. Il ne l’a pas encore lu.',
    lue: 'Le chauffeur a la conversation sous les yeux. Son téléphone le dit au serveur, qui vous le dit : lu. C’est le seul état qui permette de penser à autre chose, et encore : pour un ordre important, demandez une réponse.',
  },
  en: {
    moi: 'Your phone has no network. The message is written on your phone, with a small clock: waiting. The server does not know it yet. The app will try again by itself.',
    tunnel: 'The driver is in a tunnel. The server has the message and keeps it: one tick, sent. Nobody has received it. This is the moment when people wrongly believe the matter is settled.',
    fermee: 'The driver’s phone has a network, but the app is closed. An alert appears; the message itself waits on the server until the app comes to fetch it. Still a single tick.',
    ouverte: 'The driver’s app is open on another screen. His phone has saved the message and confirmed it to the server: two ticks, delivered. He has not read it yet.',
    lue: 'The driver has the conversation in front of him. His phone tells the server, which tells you: read. It is the only state that lets you think about something else, and even then: for an important order, ask for an answer.',
  },
  ar: {
    moi: 'هاتفك بلا شبكة. الرسالة مكتوبة على هاتفك وبجانبها ساعة صغيرة: في الانتظار. الخادم لا يعرفها بعد، وسيعيد التطبيق المحاولة وحده.',
    tunnel: 'السائق داخل نفق. الرسالة عند الخادم وهو يحفظها: علامة واحدة، أي أُرسلت. لم يستلمها أحد. في هذه اللحظة بالذات نظنّ خطأً أن الأمر انتهى.',
    fermee: 'هاتف السائق متّصل بالشبكة، لكن التطبيق مغلق. يظهر تنبيه، أما الرسالة نفسها فتنتظر عند الخادم حتى يأتي التطبيق ليأخذها. ما زالت علامة واحدة.',
    ouverte: 'تطبيق السائق مفتوح على شاشة أخرى. حفظ هاتفه الرسالة وأكّد ذلك للخادم: علامتان، أي وصلت. لكنه لم يقرأها بعد.',
    lue: 'المحادثة أمام عيني السائق. يخبر هاتفه الخادم، والخادم يخبرك: قُرئت. هذه هي الحالة الوحيدة التي تسمح بالتفكير في شيء آخر، ومع ذلك اطلبوا ردّاً إذا كان الأمر مهمّاً.',
  },
};
function raSay(lang, v) {
  const m = missing(v); const eq = `${RA.all} − ${v} = ${m}`; const from = v + 1;
  if (lang === 'fr') return `${v ? `Le téléphone dit : « mon dernier numéro est le ${v} ».` : 'Le téléphone est neuf ou vide. Il dit : « je n’ai rien, mon dernier numéro est 0 ».'} Le serveur en a ${RA.all}. ${m ? `${eq} : il envoie ${m === 1 ? `le numéro ${RA.all}, et lui seul` : `les numéros ${from} à ${RA.all}, dans l’ordre`}${v ? `, sans renvoyer ce qui est déjà là` : ''}.` : `${eq} : rien à envoyer, la conversation est complète.`} ${EX.fr}`;
  if (lang === 'en') return `${v ? `The phone says: “my last number is ${v}”.` : 'The phone is new or empty. It says: “I have nothing, my last number is 0”.'} The server has ${RA.all}. ${m ? `${eq}: it sends ${m === 1 ? `number ${RA.all}, and only that one` : `numbers ${from} to ${RA.all}, in order`}${v ? ', without resending what is already there' : ''}.` : `${eq}: nothing to send, the conversation is complete.`} ${EX.en}`;
  return `${v ? `يقول الهاتف: «آخر رقم عندي هو ${iso(v)}».` : `الهاتف جديد أو فارغ. يقول: «ليس عندي شيء، آخر رقم عندي هو ${iso(0)}».`} وعند الخادم ${iso(RA.all)} رسالة. ${m ? `${iso(eq)}: ${m === 1 ? `يرسل الخادم الرسالة رقم ${iso(RA.all)} وحدها` : `يرسل الخادم الرسائل من ${iso(from)} إلى ${iso(RA.all)} بالترتيب`}${v ? '، دون أن يعيد ما وصل من قبل' : ''}.` : `${iso(eq)}: لا شيء يُرسَل، المحادثة كاملة.`} ${EX.ar}`;
}
export const arMembers = (n) => (n === 2 ? 'عضوان' : n <= 10 ? `${iso(n)} أعضاء` : n < 100 ? `${iso(n)} عضواً` : `${iso(n)} عضو`);
function grSay(lang, v) {
  const n = size(v); const d = deliveries(v); const r = receipts(v); const t = trips(v);
  if (lang === 'fr') return `Groupe de ${n} membres, un seul message. Livraisons : ${n} − 1 = ${d}. Accusés, « reçu » puis « lu » : jusqu’à 2 × ${d} = ${r}. En tout, ${d} + ${r} = ${t} petits envois au plus pour une phrase. ${v < 3 ? 'À cette taille, on peut montrer qui a lu, nom par nom.' : 'À cette taille, on compte les accusés et on les regroupe, au lieu de les annoncer un par un.'} ${EX.fr}`;
  if (lang === 'en') return `A group of ${n} members, a single message. Deliveries: ${n} − 1 = ${d}. Receipts, “delivered” then “read”: up to 2 × ${d} = ${r}. In all, ${d} + ${r} = ${t} small sends at most for one sentence. ${v < 3 ? 'At this size, you can show who has read it, name by name.' : 'At this size, receipts are counted and grouped, instead of being announced one by one.'} ${EX.en}`;
  return `مجموعة فيها ${arMembers(n)} ورسالة واحدة. التسليمات: ${iso(`${n} − 1 = ${d}`)}. الإشعارات بالوصول ثم بالقراءة، على الأكثر: ${iso(`2 × ${d} = ${r}`)}. والمجموع على الأكثر: ${iso(`${d} + ${r} = ${t}`)}، من أجل جملة واحدة. ${v < 3 ? 'في هذا الحجم يمكن إظهار من قرأ، اسماً اسماً.' : 'في هذا الحجم نعدّ الإشعارات ونجمعها، بدل الإعلان عنها واحداً واحداً.'} ${EX.ar}`;
}
const CL_SAY = {
  fr: {
    head: { 1: 'De bout en bout : seuls les téléphones des participants ouvrent le message.', 0: 'Protégé pendant le trajet seulement : le serveur peut lire le message.' },
    recherche: { oui: 'La recherche sur le serveur marche.', non: 'La recherche sur le serveur devient impossible ; il reste celle du téléphone.' },
    historique: { oui: 'Le nouveau téléphone retrouve tout.', cle: 'Le nouveau téléphone retrouve l’historique seulement si une sauvegarde chiffrée existe et que la personne a gardé sa clé.' },
    archive: { oui: 'L’archive de l’entreprise est possible, si elle est annoncée aux salariés.', non: 'L’archive de l’entreprise n’est plus possible, sauf à lui donner une clé : elle devient alors un participant, et il faut le dire.' },
    none: 'Aucune des trois demandes n’est activée.',
    v: { lit: 'Tout marche, parce que le serveur lit. Dites-le aux utilisateurs.', inutile: 'Le serveur peut lire, et personne n’en a besoin : c’est le cas où le bout en bout se discute.', choix: 'Il y a un choix à faire, et il ne se corrige pas après coup.', cle: 'C’est compatible, à cette condition.', net: 'Rien ne s’y oppose.' },
  },
  en: {
    head: { 1: 'End-to-end: only the participants’ phones open the message.', 0: 'Protected on the way only: the server can read the message.' },
    recherche: { oui: 'Searching on the server works.', non: 'Searching on the server becomes impossible; searching on the phone remains.' },
    historique: { oui: 'The new phone finds everything again.', cle: 'The new phone finds the history only if an encrypted backup exists and the person has kept its key.' },
    archive: { oui: 'The company archive is possible, if employees are told about it.', non: 'The company archive is no longer possible, unless the company is given a key: it then becomes a participant, and that must be said.' },
    none: 'None of the three requests is switched on.',
    v: { lit: 'Everything works, because the server reads. Tell your users.', inutile: 'The server can read, and nobody needs it to: this is the case where end-to-end deserves a discussion.', choix: 'There is a choice to make, and it cannot be corrected afterwards.', cle: 'It is compatible, on that condition.', net: 'Nothing stands against it.' },
  },
  ar: {
    head: { 1: 'تشفير من طرف إلى طرف: لا يفتح الرسالة إلا هواتف المشاركين.', 0: 'حماية أثناء الطريق فقط: يستطيع الخادم أن يقرأ الرسالة.' },
    recherche: { oui: 'البحث على الخادم يعمل.', non: 'يصير البحث على الخادم مستحيلاً، ويبقى البحث داخل الهاتف.' },
    historique: { oui: 'يستعيد الهاتف الجديد كل شيء.', cle: 'لا يستعيد الهاتف الجديد المحادثات القديمة إلا إذا وُجدت نسخة احتياطية مشفّرة وكان صاحبها قد احتفظ بمفتاحها.' },
    archive: { oui: 'أرشيف المؤسسة ممكن، بشرط إعلام الموظّفين به.', non: 'لا يعود أرشيف المؤسسة ممكناً، إلا إذا أُعطيت مفتاحاً: فتصير عندئذ طرفاً في المحادثة، ويجب قول ذلك.' },
    none: 'لم يُفعَّل أي من الطلبات الثلاثة.',
    v: { lit: 'كل شيء يعمل لأن الخادم يقرأ. قولوا ذلك للمستعملين.', inutile: 'يستطيع الخادم أن يقرأ ولا أحد يحتاج إلى ذلك: هنا يستحقّ التشفير من طرف إلى طرف النقاش.', choix: 'هناك اختيار يجب القيام به، ولا يُصحَّح بعد فوات الأوان.', cle: 'الأمران متوافقان بهذا الشرط.', net: 'لا شيء يعارض ذلك.' },
  },
};
function clSay(lang, s) {
  const W = CL_SAY[lang]; const asked = CL_OPT.slice(1).filter((k) => s[k]).map((k) => W[k][answer(s, k)]);
  return `${W.head[s.bout ? 1 : 0]} ${asked.length ? asked.join(' ') : W.none} ${W.v[verdict(s)]} ${EX[lang]}`;
}
const ES_SAY = {
  fr: {
    avion: 'Écrivez deux messages en mode avion, puis rallumez le réseau. Le chat du week-end envoie le premier deux fois et perd le second. Le bon chat livre chacun une seule fois, dans l’ordre.',
    tuee: 'Écrivez, touchez « envoyer » et fermez l’application aussitôt. Le chat du week-end a tout oublié. Le bon chat avait écrit le message sur le téléphone avant de l’envoyer ; il part à la réouverture.',
    horloge: 'Retardez d’une heure l’horloge d’un des deux téléphones. Le chat du week-end range par l’heure des téléphones : la réponse de 9 h 04 passe avant la question de 10 h 02. Le bon chat range par le numéro du serveur : 31, puis 32.',
    file: `Laissez ${FILE.all} messages s’accumuler, puis ouvrez. Le chat du week-end veut tout charger d’un coup et se fige. Le bon chat montre les ${FILE.first} derniers et va chercher les autres quand on remonte : ${FILE.first} + ${FILE.all - FILE.first} = ${FILE.all}.`,
    bloque: 'Bloquez une personne, puis demandez-lui d’écrire. Le chat du week-end cache son nom, mais le message et l’alerte passent quand même. Le bon chat arrête le message au serveur : ni bulle, ni alerte.',
    arabe: 'Envoyez une longue phrase en arabe avec un numéro en lettres latines. Le chat du week-end la lit de gauche à droite et mélange les morceaux. Le bon chat suit le sens de la phrase, même dans une application en français.',
  },
  en: {
    avion: 'Write two messages in airplane mode, then switch the network back on. The weekend chat sends the first one twice and loses the second. The good chat delivers each one once, in order.',
    tuee: 'Write, tap “send” and close the app at once. The weekend chat has forgotten everything. The good chat had written the message on the phone before sending it; it leaves when the app opens again.',
    horloge: 'Set the clock of one of the two phones one hour late. The weekend chat sorts by the phones’ time: the answer stamped 9:04 comes before the question stamped 10:02. The good chat sorts by the server’s number: 31, then 32.',
    file: `Let ${FILE.all} messages pile up, then open. The weekend chat wants to load everything at once and freezes. The good chat shows the last ${FILE.first} and fetches the others as you scroll up: ${FILE.first} + ${FILE.all - FILE.first} = ${FILE.all}.`,
    bloque: 'Block somebody, then ask them to write. The weekend chat hides the name, but the message and the alert still get through. The good chat stops the message at the server: no bubble, no alert.',
    arabe: 'Send a long sentence in Arabic with a reference in Latin letters. The weekend chat reads it from left to right and mixes up the pieces. The good chat follows the direction of the sentence, even in an app in English.',
  },
  ar: {
    avion: 'اكتبوا رسالتين في وضع الطيران، ثم أعيدوا تشغيل الشبكة. دردشة نهاية الأسبوع ترسل الأولى مرّتين وتضيّع الثانية. والدردشة الجيّدة توصل كل واحدة مرة واحدة، بالترتيب.',
    tuee: 'اكتبوا والمسوا «إرسال» وأغلقوا التطبيق فوراً. دردشة نهاية الأسبوع نسيت كل شيء. والدردشة الجيّدة كتبت الرسالة على الهاتف قبل إرسالها، فتنطلق عند إعادة الفتح.',
    horloge: `أخّروا ساعة أحد الهاتفين بساعة كاملة. دردشة نهاية الأسبوع ترتّب بساعة الهواتف: يأتي الجواب المؤرَّخ ${iso('9:04')} قبل السؤال المؤرَّخ ${iso('10:02')}. والدردشة الجيّدة ترتّب برقم الخادم: ${iso(31)} ثم ${iso(32)}.`,
    file: `دعوا ${iso(FILE.all)} رسالة تتراكم ثم افتحوا التطبيق. دردشة نهاية الأسبوع تريد تحميل كل شيء دفعة واحدة فتتجمّد. والدردشة الجيّدة تعرض آخر ${iso(FILE.first)} رسالة وتجلب الباقي حين نصعد: ${iso(`${FILE.first} + ${FILE.all - FILE.first} = ${FILE.all}`)}.`,
    bloque: 'احظروا شخصاً ثم اطلبوا منه أن يكتب. دردشة نهاية الأسبوع تخفي اسمه، لكن الرسالة والتنبيه يمرّان مع ذلك. والدردشة الجيّدة توقف الرسالة عند الخادم: لا فقاعة ولا تنبيه.',
    arabe: 'أرسلوا جملة طويلة بالعربية فيها رقم بحروف لاتينية. دردشة نهاية الأسبوع تقرؤها من اليسار إلى اليمين وتخلط أجزاءها. والدردشة الجيّدة تتبع اتجاه الجملة، حتى في تطبيق بالفرنسية.',
  },
};

export const CONTROLS = {
  fr: {
    trajet: { label: 'La situation', options: ['je n’ai pas de réseau', 'il est dans un tunnel', 'son application est fermée', 'son application est ouverte', 'il regarde la conversation'], say: (k) => `${TR_SAY.fr[k]} ${EX.fr}` },
    rattrapage: { label: 'Dernier numéro reçu', format: (v) => String(v), say: (v) => raSay('fr', v) },
    groupe: { label: 'Membres du groupe', format: (v) => String(size(v)), say: (v) => grSay('fr', v) },
    cles: { label: 'Ce que l’on veut', options: ['bout en bout', 'recherche sur le serveur', 'historique sur un nouveau téléphone', 'archive de l’entreprise'], say: (s) => clSay('fr', s) },
    essais: { label: 'L’essai', options: ['mode avion', 'application fermée d’un coup', 'horloge fausse', '500 messages en attente', 'personne bloquée', 'arabe et lettres latines'], say: (k) => `${ES_SAY.fr[k]} ${EX.fr}` },
  },
  en: {
    trajet: { label: 'The situation', options: ['I have no network', 'he is in a tunnel', 'his app is closed', 'his app is open', 'he is looking at the chat'], say: (k) => `${TR_SAY.en[k]} ${EX.en}` },
    rattrapage: { label: 'Last number received', format: (v) => String(v), say: (v) => raSay('en', v) },
    groupe: { label: 'Members in the group', format: (v) => String(size(v)), say: (v) => grSay('en', v) },
    cles: { label: 'What you want', options: ['end-to-end', 'search on the server', 'history on a new phone', 'company archive'], say: (s) => clSay('en', s) },
    essais: { label: 'The test', options: ['airplane mode', 'app killed at once', 'wrong clock', '500 messages waiting', 'blocked person', 'Arabic with Latin letters'], say: (k) => `${ES_SAY.en[k]} ${EX.en}` },
  },
  ar: {
    trajet: { label: 'الحالة', options: ['هاتفي بلا شبكة', 'السائق في نفق', 'تطبيقه مغلق', 'تطبيقه مفتوح', 'المحادثة أمامه'], say: (k) => `${TR_SAY.ar[k]} ${EX.ar}` },
    rattrapage: { label: 'آخر رقم وصل', format: (v) => iso(v), say: (v) => raSay('ar', v) },
    groupe: { label: 'عدد أعضاء المجموعة', format: (v) => iso(size(v)), say: (v) => grSay('ar', v) },
    cles: { label: 'ما نريده', options: ['من طرف إلى طرف', 'البحث على الخادم', 'المحادثات القديمة على هاتف جديد', 'أرشيف المؤسسة'], say: (s) => clSay('ar', s) },
    essais: { label: 'الاختبار', options: ['وضع الطيران', 'إغلاق التطبيق فجأة', 'ساعة خاطئة', `${iso(500)} رسالة تنتظر`, 'شخص محظور', 'عربية وحروف لاتينية'], say: (k) => `${ES_SAY.ar[k]} ${EX.ar}` },
  },
};

// the same Arabic sentence in the three languages: it is the test itself
const MIXED = ['الطلبية CMD-214 جاهزة،', 'والباقي غداً صباحاً.'];

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Applications de messagerie · Algérie · 2027', title: ['Créer une', 'application de chat'], titleSize: 92, subtitle: ['Une bulle affichée n’est pas', 'encore un message reçu.'], ask: 'Ne livrez pas la 214', state: 'envoyé' },
    trajet: {
      title: 'Où est le message, en ce moment ?',
      alt: 'Un responsable de dépôt écrit « Ne livrez pas la 214 » à un chauffeur. Sans réseau chez l’expéditeur, le message est sur son téléphone : en attente. Chauffeur dans un tunnel : le message est au serveur, une coche, envoyé. Application du chauffeur fermée : une alerte s’affiche, le message attend au serveur, une coche. Application ouverte : le message est sur son téléphone, deux coches, reçu. Conversation à l’écran : lu. Exemple construit.',
      header: 'Changez la situation · exemple construit', stop: ['Votre téléphone', 'Le serveur', 'Son téléphone'], msg: 'Ne livrez pas la 214', you: 'Vous voyez', he: 'Il voit',
      word: ['en attente', 'envoyé', 'reçu', 'lu'], see: { moi: 'rien du tout', tunnel: 'rien : pas de réseau', fermee: 'une alerte, pas encore le message', ouverte: 'un message de plus dans la liste', lue: 'le message, sous ses yeux' }, alert: '1 message',
      line1: 'Afficher une bulle est facile. Savoir où elle est, moins.', foot: 'Exemple construit : dépôt, chauffeur et commande inventés.',
    },
    rattrapage: {
      title: 'Le téléphone revient. Que lui manque-t-il ?',
      alt: 'Douze messages numérotés, dessinés comme les wagons d’un train. Le téléphone annonce le dernier numéro reçu et le serveur envoie la suite. Dernier numéro 7 : 12 − 7 = 5 messages, de 8 à 12. Dernier numéro 0 : les 12. Dernier numéro 12 : rien à envoyer. Exemple construit.',
      header: 'Changez le dernier numéro reçu · exemple construit', phone: 'Le téléphone', server: 'Le serveur',
      ask: (v) => (v ? `mon dernier : ${v}` : 'je n’ai rien : 0'), give: (v) => (v === 12 ? 'rien de nouveau' : v === 11 ? 'voici le 12' : `voici ${v + 1} à 12`), sum: (m) => (m < 2 ? 'message demandé' : 'messages demandés'), key: ['déjà reçu', 'à envoyer'],
      line1: 'Un numéro suffit pour savoir ce qui manque.', foot: 'Exemple construit : une conversation de 12 messages.',
    },
    groupe: {
      title: 'Une phrase, une volée d’envois',
      alt: 'Un message dans un groupe, dessiné comme des oiseaux sur des fils : un oiseau par livraison, avec deux petits carrés pour les accusés « reçu » et « lu ». Groupe de 2 : 1 livraison, 2 accusés. De 5 : 4 et 8. De 10 : 9 et 18. De 20 : 19 et 38. De 50 : 49 et 98. De 100 : 99 et 198. Exemple construit.',
      header: 'Agrandissez le groupe · exemple construit', big: [(n) => (n > 1 ? 'membres' : 'membre'), (n) => (n > 1 ? 'livraisons' : 'livraison'), () => 'accusés, au plus'], key: ['une livraison', 'reçu', 'lu'], total: (t) => `${t} petits envois au plus, pour une phrase`,
      line1: 'Un membre de plus, jusqu’à trois envois de plus.', foot: 'Exemple construit : 1 livraison et 2 accusés par destinataire.',
    },
    cles: {
      title: 'Qui peut ouvrir le message ?',
      alt: 'Un message passe d’un téléphone à l’autre par le serveur. Sans chiffrement de bout en bout, la boîte est transparente pour le serveur : la recherche sur le serveur, l’historique sur un nouveau téléphone et l’archive de l’entreprise sont possibles. Avec le bout en bout, la boîte est scellée : recherche sur le serveur non, historique oui avec une sauvegarde et sa clé, archive non sauf si l’entreprise reçoit une clé. Exemple construit.',
      header: 'Activez ce que vous voulez · exemple construit', side: ['Expéditeur', 'Destinataire'], server: { 1: 'Le serveur transporte sans lire', 0: 'Le serveur peut lire' }, transit: 'protégé pendant le trajet, dans les deux cas',
      stall: { recherche: ['Recherche', 'sur le serveur'], historique: ['Historique', 'nouveau téléphone'], archive: ['Archive', 'de l’entreprise'] },
      state: { off: 'non demandé', oui: 'oui', cle: 'oui, si…', non: 'non' },
      why: { recherche: { oui: ['le serveur lit', 'et retrouve'], non: ['seulement dans', 'le téléphone'] }, historique: { oui: ['tout est gardé', 'au serveur'], cle: ['la clé gardée', 'par la personne'] }, archive: { oui: ['annoncée', 'aux salariés'], non: ['sauf si elle', 'reçoit une clé'] } },
      v: { lit: 'Tout marche, et le serveur lit', inutile: 'Le serveur peut lire, sans utilité', choix: 'Un choix à faire avant de construire', cle: 'Compatible, avec une clé de secours', net: 'Bout en bout, sans rien perdre' },
      line1: 'On ne peut pas tout avoir. On peut le décider à temps.', foot: 'Exemple construit : trois demandes courantes, simplifiées.',
    },
    essais: {
      title: 'Six essais méchants, deux chats',
      alt: 'Six essais comparent un chat fait en un week-end et un bon chat. Mode avion : message en double et message perdu, contre chacun une fois. Application fermée d’un coup : texte perdu, contre message gardé puis parti. Horloge fausse : la réponse avant la question, contre le bon ordre. 500 messages en attente : écran figé, contre 20 affichés et 480 à la demande. Personne bloquée : le message passe, contre rien. Arabe et lettres latines : phrase mélangée, contre phrase lisible. Exemple construit.',
      header: 'Choisissez un essai · exemple construit', name: ['Chat du week-end', 'Bon chat'], a: 'Ne livrez pas la 214', b: 'Livrez la 215', q: 'On livre ce matin ?', r: 'Oui, à 10 h 30', bad: 'Réponds-moi !', lost: 'message perdu', empty: 'texte perdu', wait: 'en attente', gone: 'parti', twice: 'deux fois', no: 'n°', t: ['10 h 02', '9 h 04'], spin: '500 messages…', first: 'les 20 derniers', more: '480 en remontant', quiet: 'aucun message', alert: 'nouveau message',
      mixed: MIXED, out: { avion: ['doublé, puis perdu', 'une fois chacun'], tuee: ['tout est oublié', 'gardé, puis envoyé'], horloge: ['réponse avant question', 'question, puis réponse'], file: ['écran figé', 'on lit tout de suite'], bloque: ['le message passe', 'arrêté au serveur'], arabe: ['phrase mélangée', 'phrase lisible'] },
      line1: 'Demandez ces essais devant vous, sur deux vrais téléphones.', foot: 'Exemple construit : messages, heures et numéros inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Messaging apps · Algeria · 2027', title: ['Create a', 'chat app'], titleSize: 104, subtitle: ['A bubble on your screen is not', 'yet a message received.'], ask: 'Do not deliver 214', state: 'sent' },
    trajet: {
      title: 'Where is the message right now?',
      alt: 'A depot manager writes “Do not deliver 214” to a driver. With no network on the sender’s side, the message is on his phone: waiting. Driver in a tunnel: the message is on the server, one tick, sent. Driver’s app closed: an alert appears, the message waits on the server, one tick. App open: the message is on his phone, two ticks, delivered. Conversation on screen: read. Constructed example.',
      header: 'Change the situation · constructed example', stop: ['Your phone', 'The server', 'His phone'], msg: 'Do not deliver 214', you: 'You see', he: 'He sees',
      word: ['waiting', 'sent', 'delivered', 'read'], see: { moi: 'nothing at all', tunnel: 'nothing: no network', fermee: 'an alert, not the message yet', ouverte: 'one more message in the list', lue: 'the message, in front of him' }, alert: '1 message',
      line1: 'Showing a bubble is easy. Knowing where it is takes a craft.', foot: 'Constructed example: invented depot, driver and order.',
    },
    rattrapage: {
      title: 'The phone is back. What is it missing?',
      alt: 'Twelve numbered messages drawn as the wagons of a train. The phone states the last number it received and the server sends the rest. Last number 7: 12 − 7 = 5 messages, 8 to 12. Last number 0: all 12. Last number 12: nothing to send. Constructed example.',
      header: 'Change the last number received · constructed example', phone: 'The phone', server: 'The server',
      ask: (v) => (v ? `my last one: ${v}` : 'I have nothing: 0'), give: (v) => (v === 12 ? 'nothing new' : v === 11 ? 'here is 12' : `here are ${v + 1} to 12`), sum: (m) => (m === 1 ? 'message requested' : 'messages requested'), key: ['already received', 'to be sent'],
      line1: 'One number is enough to know what is missing.', foot: 'Constructed example: a conversation of 12 messages.',
    },
    groupe: {
      title: 'One sentence, a flock of sends',
      alt: 'One message in a group, drawn as birds on wires: one bird per delivery, with two small squares for the “delivered” and “read” receipts. Group of 2: 1 delivery, 2 receipts. Of 5: 4 and 8. Of 10: 9 and 18. Of 20: 19 and 38. Of 50: 49 and 98. Of 100: 99 and 198. Constructed example.',
      header: 'Make the group bigger · constructed example', big: [() => 'members', (n) => (n > 1 ? 'deliveries' : 'delivery'), () => 'receipts, at most'], key: ['one delivery', 'delivered', 'read'], total: (t) => `${t} small sends at most, for one sentence`,
      line1: 'One more member, up to three more sends.', foot: 'Constructed example: 1 delivery and 2 receipts per recipient.',
    },
    cles: {
      title: 'Who can open the message?',
      alt: 'A message goes from one phone to the other through the server. Without end-to-end encryption, the box is transparent to the server: search on the server, history on a new phone and the company archive are possible. With end-to-end, the box is sealed: search on the server no, history yes with a backup and its key, archive no unless the company is given a key. Constructed example.',
      header: 'Switch on what you want · constructed example', side: ['Sender', 'Recipient'], server: { 1: 'The server carries without reading', 0: 'The server can read' }, transit: 'protected on the way, in both cases',
      stall: { recherche: ['Search', 'on the server'], historique: ['History', 'on a new phone'], archive: ['Archive', 'for the company'] },
      state: { off: 'not requested', oui: 'yes', cle: 'yes, if…', non: 'no' },
      why: { recherche: { oui: ['the server reads', 'and finds'], non: ['only inside', 'the phone'] }, historique: { oui: ['all is kept', 'on the server'], cle: ['the backup key', 'was kept'] }, archive: { oui: ['announced', 'to employees'], non: ['unless it is', 'given a key'] } },
      v: { lit: 'Everything works, and the server reads', inutile: 'The server can read, for no purpose', choix: 'A choice to make before building', cle: 'Compatible, with a backup key', net: 'End-to-end, with nothing lost' },
      line1: 'You cannot have everything. You can decide in time.', foot: 'Constructed example: three common requests, simplified.',
    },
    essais: {
      title: 'Six nasty tests, two chats',
      alt: 'Six tests compare a chat made in a weekend and a good chat. Airplane mode: one message doubled and one lost, against each one once. App killed at once: text lost, against message kept then sent. Wrong clock: the answer before the question, against the right order. 500 messages waiting: frozen screen, against 20 shown and 480 on demand. Blocked person: the message gets through, against nothing. Arabic with Latin letters: scrambled sentence, against a readable one. Constructed example.',
      header: 'Choose a test · constructed example', name: ['Weekend chat', 'Good chat'], a: 'Do not deliver 214', b: 'Deliver 215', q: 'Delivery today?', r: 'Yes, at 10:30', bad: 'Answer me!', lost: 'message lost', empty: 'text lost', wait: 'waiting', gone: 'sent', twice: 'twice', no: 'no.', t: ['10:02', '9:04'], spin: '500 messages…', first: 'the last 20', more: '480 on scrolling', quiet: 'no message', alert: 'new message',
      mixed: MIXED, out: { avion: ['doubled, then lost', 'each one once'], tuee: ['all forgotten', 'kept, then sent'], horloge: ['answer before question', 'question, then answer'], file: ['frozen screen', 'readable at once'], bloque: ['the message gets in', 'stopped at the server'], arabe: ['scrambled sentence', 'readable sentence'] },
      line1: 'Ask to see these tests live, on two real phones.', foot: 'Constructed example: invented messages, times and numbers.',
    },
  },
  ar: {
    cover: { eyebrow: `تطبيقات المراسلة · الجزائر · ${iso(2027)}`, title: ['إنشاء', 'تطبيق دردشة'], titleSize: 96, subtitle: ['ظهور الفقاعة على شاشتك', 'لا يعني أن الرسالة وصلت.'], ask: `لا تسلّموا الطلبية ${iso(214)}`, state: 'أُرسلت' },
    trajet: {
      title: 'أين الرسالة الآن؟',
      alt: `مسؤول مستودع يكتب إلى سائق «لا تسلّموا الطلبية ${iso(214)}». إذا كان المرسل بلا شبكة فالرسالة على هاتفه: في الانتظار. السائق في نفق: الرسالة عند الخادم، علامة واحدة، أُرسلت. تطبيق السائق مغلق: يظهر تنبيه والرسالة تنتظر عند الخادم، علامة واحدة. التطبيق مفتوح: الرسالة على هاتفه، علامتان، وصلت. المحادثة على الشاشة: قُرئت. مثال مركّب.`,
      header: 'غيّروا الحالة · مثال مركّب', stop: ['هاتفك', 'الخادم', 'هاتفه'], msg: `لا تسلّموا الطلبية ${iso(214)}`, you: 'أنت ترى', he: 'هو يرى',
      word: ['في الانتظار', 'أُرسلت', 'وصلت', 'قُرئت'], see: { moi: 'لا شيء', tunnel: 'لا شيء: لا توجد شبكة', fermee: 'تنبيهاً، لا الرسالة بعد', ouverte: 'رسالة جديدة في القائمة', lue: 'الرسالة أمام عينيه' }, alert: 'رسالة',
      line1: 'إظهار الفقاعة سهل، ومعرفة مكان الرسالة هي المهنة.', foot: 'مثال مركّب: المستودع والسائق والطلبية من الخيال.',
    },
    rattrapage: {
      title: 'عاد الهاتف، فماذا ينقصه؟',
      alt: `${iso(12)} رسالة مرقّمة مرسومة كعربات قطار. يذكر الهاتف آخر رقم وصله فيرسل الخادم الباقي. آخر رقم ${iso(7)}: ${iso('12 − 7 = 5')}، أي الرسائل من ${iso(8)} إلى ${iso(12)}. آخر رقم ${iso(0)}: الرسائل كلها. آخر رقم ${iso(12)}: لا شيء يُرسَل. مثال مركّب.`,
      header: 'غيّروا آخر رقم وصل · مثال مركّب', phone: 'الهاتف', server: 'الخادم',
      ask: (v) => (v ? `آخر رقم عندي: ${iso(v)}` : `ليس عندي شيء: ${iso(0)}`), give: (v) => (v === 12 ? 'لا جديد' : v === 11 ? `إليك رقم ${iso(12)}` : `إليك من ${iso(v + 1)} إلى ${iso(12)}`), sum: () => 'عدد الرسائل المطلوبة', key: ['وصلت من قبل', 'تُرسَل الآن'],
      line1: 'رقم واحد يكفي لمعرفة ما ينقص.', foot: `مثال مركّب: محادثة من ${iso(12)} رسالة.`,
    },
    groupe: {
      title: 'جملة واحدة وسرب من الإرسالات',
      alt: `رسالة واحدة في مجموعة مرسومة كطيور على أسلاك: طائر لكل تسليم، ومعه مربّعان صغيران لإشعاري الوصول والقراءة. مجموعة من ${iso(2)}: التسليمات ${iso(1)} والإشعارات ${iso(2)}. من ${iso(5)}: ${iso(4)} و${iso(8)}. من ${iso(10)}: ${iso(9)} و${iso(18)}. من ${iso(20)}: ${iso(19)} و${iso(38)}. من ${iso(50)}: ${iso(49)} و${iso(98)}. من ${iso(100)}: ${iso(99)} و${iso(198)}. مثال مركّب.`,
      header: 'كبّروا المجموعة · مثال مركّب', big: [() => 'الأعضاء', () => 'التسليمات', () => 'الإشعارات، على الأكثر'], key: ['تسليم واحد', 'وصلت', 'قُرئت'], total: (t) => `المجموع على الأكثر: ${iso(t)}، من أجل جملة واحدة`,
      line1: 'عضو واحد أكثر، وثلاثة إرسالات أكثر على الأكثر.', foot: 'مثال مركّب: تسليم واحد وإشعاران لكل مستلم.',
    },
    cles: {
      title: 'من يستطيع فتح الرسالة؟',
      alt: 'رسالة تنتقل من هاتف إلى آخر عبر الخادم. من دون تشفير من طرف إلى طرف يكون الصندوق شفّافاً أمام الخادم: البحث على الخادم والمحادثات القديمة على هاتف جديد وأرشيف المؤسسة كلها ممكنة. ومع التشفير من طرف إلى طرف يكون الصندوق مختوماً: لا بحث على الخادم، والمحادثات القديمة ممكنة مع نسخة احتياطية ومفتاحها، ولا أرشيف إلا إذا أُعطيت المؤسسة مفتاحاً. مثال مركّب.',
      header: 'فعّلوا ما تريدون · مثال مركّب', side: ['المرسل', 'المستلم'], server: { 1: 'الخادم ينقل دون أن يقرأ', 0: 'الخادم يستطيع القراءة' }, transit: 'محميّة أثناء الطريق في الحالتين',
      stall: { recherche: ['البحث', 'على الخادم'], historique: ['محادثات قديمة', 'على هاتف جديد'], archive: ['أرشيف', 'المؤسسة'] },
      state: { off: 'غير مطلوب', oui: 'نعم', cle: 'نعم، بشرط', non: 'لا' },
      why: { recherche: { oui: ['الخادم يقرأ', 'فيجد'], non: ['داخل الهاتف', 'فقط'] }, historique: { oui: ['كل شيء محفوظ', 'عند الخادم'], cle: ['حفظ مفتاح', 'النسخة'] }, archive: { oui: ['مع إعلام', 'الموظّفين'], non: ['إلا إذا أُعطيت', 'مفتاحاً'] } },
      v: { lit: 'كل شيء يعمل، والخادم يقرأ', inutile: 'الخادم يستطيع القراءة دون فائدة', choix: 'اختيار يجب حسمه قبل البناء', cle: 'متوافق، مع مفتاح احتياطي', net: 'من طرف إلى طرف، دون خسارة' },
      line1: 'لا يمكن الجمع بين كل شيء، لكن يمكن أن نقرّر في الوقت المناسب.', foot: 'مثال مركّب: ثلاثة طلبات شائعة بصورة مبسّطة.',
    },
    essais: {
      title: 'ستة اختبارات قاسية ودردشتان',
      alt: `ستة اختبارات تقارن دردشة بُنيت في نهاية أسبوع بدردشة جيّدة. وضع الطيران: رسالة مكرّرة وأخرى ضائعة، مقابل كل رسالة مرة واحدة. إغلاق التطبيق فجأة: نصّ ضائع، مقابل رسالة محفوظة ثم مرسلة. ساعة خاطئة: الجواب قبل السؤال، مقابل الترتيب الصحيح. ${iso(500)} رسالة تنتظر: شاشة متجمّدة، مقابل ${iso(20)} معروضة و${iso(480)} عند الطلب. شخص محظور: تمرّ الرسالة، مقابل لا شيء. عربية وحروف لاتينية: جملة مختلطة، مقابل جملة مقروءة. مثال مركّب.`,
      header: 'اختاروا اختباراً · مثال مركّب', name: ['دردشة نهاية الأسبوع', 'دردشة جيّدة'], a: `لا تسلّموا الطلبية ${iso(214)}`, b: `سلّموا الطلبية ${iso(215)}`, q: 'هل نسلّم هذا الصباح؟', r: `نعم، على ${iso('10:30')}`, bad: 'أجبني!', lost: 'رسالة ضائعة', empty: 'نصّ ضائع', wait: 'في الانتظار', gone: 'أُرسلت', twice: 'مرّتين', no: 'رقم', t: [iso('10:02'), iso('9:04')], spin: `${iso(500)} رسالة…`, first: `آخر ${iso(20)} رسالة`, more: `${iso(480)} عند الصعود`, quiet: 'لا رسالة', alert: 'رسالة جديدة',
      mixed: MIXED, out: { avion: ['مكرّرة ثم ضائعة', 'كل واحدة مرة واحدة'], tuee: ['نُسي كل شيء', 'حُفظت ثم أُرسلت'], horloge: ['الجواب قبل السؤال', 'السؤال ثم الجواب'], file: ['شاشة متجمّدة', 'قراءة فورية'], bloque: ['الرسالة تمرّ', 'أُوقفت عند الخادم'], arabe: ['جملة مختلطة', 'جملة مقروءة'] },
      line1: 'اطلبوا رؤية هذه الاختبارات أمامكم، على هاتفين حقيقيين.', foot: 'مثال مركّب: الرسائل والأوقات والأرقام من الخيال.',
    },
  },
};
