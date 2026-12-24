// Data and words of the figures of reseau-social.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the network, its members, its groups, the posts, the
// rules, the thresholds and the numbers are invented to explain how a community app is built. None is a figure of a real
// network, a statistic or a result obtained by anybody. No amount of money, no percentage.
const iso = (x) => '\u2066' + x + '\u2069';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
// thousands: 3 000 in French and Arabic, 3,000 in English
export const big = (lang, n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '\u00A0');
const num = (lang) => (x) => { const s = typeof x === 'number' ? big(lang, x) : String(x); return lang === 'ar' ? iso(s) : s; };

// ── 1. sixty members, spread over more or fewer subjects ──────────────────
export const DE = { members: 60, per: 10 }; // one answer for ten readers, chosen for the example
export const DE_OPT = ['g12', 'g6', 'g3', 'g1'];
export const DE_DEF = 'g12';
export const groups = (k) => Number(k.slice(1));
export const inGroup = (k) => DE.members / groups(k);
export const readers = (k) => inGroup(k) - 1;
export const answers = (k) => Math.floor(readers(k) / DE.per);

// ── 2. six posts, four rules ──────────────────────────────────────────────
// a network of growers; the reader follows "olive" and "bees", and last came 90 minutes ago
export const POSTS = [
  { id: 'leaf', group: 'olive', min: 180, rep: 0, ask: true },
  { id: 'crop', group: 'tomato', min: 5, rep: 12, ask: false },
  { id: 'tractor', group: 'tools', min: 20, rep: 0, ask: true },
  { id: 'honey', group: 'bees', min: 60, rep: 4, ask: false },
  { id: 'compost', group: 'tomato', min: 120, rep: 7, ask: true },
  { id: 'prune', group: 'olive', min: 1560, rep: 9, ask: false },
];
export const LAST = 90;
export const FI_OPT = ['recent', 'groupes', 'attente', 'points'];
export const FI_DEF = 'points';
export const mine = (p) => p.group === 'olive' || p.group === 'bees';
export const waiting = (p) => p.ask && p.rep === 0;
export const points = (p) => (mine(p) ? 3 : 0) + (waiting(p) ? 2 : 0) + (p.min < 60 ? 1 : 0);
export function order(k) {
  const L = POSTS.map((p, i) => ({ p, i })); const fresh = (a, b) => a.p.min - b.p.min;
  const by = {
    recent: fresh,
    groupes: (a, b) => mine(b.p) - mine(a.p) || fresh(a, b),
    attente: (a, b) => waiting(b.p) - waiting(a.p) || (waiting(a.p) ? b.p.min - a.p.min : fresh(a, b)), // the longest wait first
    points: (a, b) => points(b.p) - points(a.p) || fresh(a, b),
  }[k];
  return L.sort(by).map((x) => x.i);
}
export const unseen = POSTS.filter((p) => p.min < LAST).length;

// ── 3. the path of a report ───────────────────────────────────────────────
export const MO_OPT = ['danger', 'regle', 'deja', 'appel'];
export const MO_DEF = { danger: false, regle: true, deja: false, appel: true };
export const MO_COMBOS = span(0, 15).map((n) => Object.fromEntries(MO_OPT.map((o, i) => [o, !!(n & (1 << i))])));
export const place = (s) => (s.danger ? 1 : 4); // place in a queue of five
export const doors = (s) => (!s.regle ? ['rien'] : s.deja ? ['masquer', 'suspendre'] : ['masquer', 'avertir']);
export const reread = (s) => s.regle && s.appel;

// ── 4. one account, three posts, many feeds ───────────────────────────────
export const EC = { min: 0, max: 5, def: 3, posts: 3, fans: [10, 50, 200, 1000, 5000, 10000], cell: 30, cols: 50, rows: 20, follows: 40, limit: 1000 };
export const fans = (v) => EC.fans[v];
export const writes = (v) => EC.posts * fans(v);
export const cells = (v) => writes(v) / EC.cell;
export const onOpen = (v) => fans(v) > EC.limit;

// ── 5. two launches, six weeks ────────────────────────────────────────────
export const IM = {
  min: 1, max: 6, def: 6, unit: 5, cols: 14,
  tous: { all: [300, 420, 500, 560, 600, 630], act: [30, 20, 10, 10, 5, 5] },
  portes: { all: [40, 70, 110, 150, 200, 260], act: [20, 30, 45, 65, 90, 120] },
};

// ── the sentences under the controls ──────────────────────────────────────
function deSay(lang, k) {
  const N = num(lang); const g = groups(k); const n = inGroup(k); const r = readers(k); const a = answers(k);
  if (lang === 'fr') return `${DE.members} membres ${g > 1 ? `répartis sur ${g} sujets : ${DE.members} ÷ ${g} = ${n} par sujet` : 'réunis autour d’un seul sujet'}. Une question peut être lue par ${n} − 1 = ${r} personnes. Avec une réponse pour ${DE.per} lecteurs, la règle choisie ici, elle reçoit ${a ? `${a} réponse${a > 1 ? 's' : ''}` : 'zéro réponse : le membre conclut que l’application est vide'}. ${EX.fr}`;
  if (lang === 'en') return `${DE.members} members ${g > 1 ? `spread over ${g} subjects: ${DE.members} ÷ ${g} = ${n} per subject` : 'gathered around a single subject'}. A question can be read by ${n} − 1 = ${r} people. With one answer for every ${DE.per} readers, the rule chosen here, it gets ${a ? `${a} answer${a > 1 ? 's' : ''}` : 'no answer: the member concludes that the app is empty'}. ${EX.en}`;
  const per = n <= 10 ? `${N(n)} أعضاء` : `${N(n)} عضواً`; const who = r <= 10 ? `${N(r)} أشخاص` : `${N(r)} شخصاً`;
  return `${N(DE.members)} عضواً ${g > 1 ? `موزّعون على ${g > 10 ? `${N(g)} موضوعاً` : `${N(g)} مواضيع`}، أي ${per} في كل موضوع` : 'مجتمعون حول موضوع واحد'}. يستطيع قراءة السؤال ${who}. وبقاعدة المثال، ردّ واحد لكل ${N(DE.per)} قرّاء، ${a === 0 ? 'لا يصل أي ردّ، فيستنتج العضو أن التطبيق فارغ' : a === 1 ? 'يصل ردّ واحد' : `تصل ${N(a)} ردود`}. ${EX.ar}`;
}
const TITLES = {
  fr: { leaf: 'Des taches sur les feuilles ?', crop: 'La récolte de ce matin', tractor: 'Qui prête un tracteur ?', honey: 'Mon premier miel', compost: 'Quel compost choisir ?', prune: 'La taille, avant et après' },
  en: { leaf: 'Spots on the leaves?', crop: 'This morning’s harvest', tractor: 'Who can lend a tractor?', honey: 'My first honey', compost: 'Which compost to choose?', prune: 'Pruning, before and after' },
  ar: { leaf: 'ما هذه البقع على الأوراق؟', crop: 'محصول هذا الصباح', tractor: 'من يعير جرّاراً؟', honey: 'أول عسل عندي', compost: 'أي سماد نختار؟', prune: 'التقليم، قبل وبعد' },
};
const quote = (lang, x) => (lang === 'fr' ? `« ${x} »` : lang === 'en' ? `“${x}”` : `«${x}»`);
function fiSay(lang, k) {
  const N = num(lang); const ids = order(k).map((i) => POSTS[i]); const q = (p) => quote(lang, TITLES[lang][p.id]); const [a, b] = ids;
  const W = {
    fr: {
      recent: `Le plus récent d’abord. En tête : ${q(a)}. Après ${unseen} nouveautés, le fil dit « vous êtes à jour ». La question ${q(POSTS[0])}, posée il y a 3 h, est en ${ids.indexOf(POSTS[0]) + 1}e place.`,
      groupes: `Vos groupes d’abord, puis le reste, du plus récent au plus ancien. En tête : ${q(a)}, puis ${q(b)}. Le tracteur, demandé dans un autre groupe, descend en ${ids.indexOf(POSTS[2]) + 1}e place.`,
      attente: `Les questions sans réponse d’abord, celle qui attend depuis le plus longtemps en tête : ${q(a)}, puis ${q(b)}. La règle sert à aider, pas à faire défiler.`,
      points: `Trois points si c’est votre groupe, deux si la question attend une réponse, un si le message a moins d’une heure. ${q(a)} obtient 3 + 2 = ${points(a)} points et passe devant. À égalité, le plus récent gagne.`,
    },
    en: {
      recent: `Newest first. At the top: ${q(a)}. After ${unseen} new posts, the feed says “you are up to date”. The question ${q(POSTS[0])}, asked 3 hours ago, is number ${ids.indexOf(POSTS[0]) + 1}.`,
      groupes: `Your groups first, then the rest, from newest to oldest. At the top: ${q(a)}, then ${q(b)}. The tractor, asked for in another group, drops to number ${ids.indexOf(POSTS[2]) + 1}.`,
      attente: `Questions with no answer first, the longest wait at the top: ${q(a)}, then ${q(b)}. The rule is there to help people, not to keep them scrolling.`,
      points: `Three points if it is your group, two if the question is waiting for an answer, one if the post is less than an hour old. ${q(a)} gets 3 + 2 = ${points(a)} points and goes first. If points are equal, the newer post wins.`,
    },
    ar: {
      recent: `الأحدث أولاً. في الأعلى ${q(a)}. وبعد ${N(unseen)} منشورات جديدة تقول الخلاصة «اطّلعت على كل جديد». أما سؤال ${q(POSTS[0])} الذي طُرح قبل ${N(3)} ساعات فهو في المرتبة ${N(ids.indexOf(POSTS[0]) + 1)}.`,
      groupes: `مجموعاتك أولاً ثم الباقي، من الأحدث إلى الأقدم. في الأعلى ${q(a)}، ثم ${q(b)}. وطلب الجرّار، وهو في مجموعة أخرى، ينزل إلى المرتبة ${N(ids.indexOf(POSTS[2]) + 1)}.`,
      attente: `الأسئلة التي لم يُجب عنها أحد أولاً، وأطولها انتظاراً في الأعلى: ${q(a)}، ثم ${q(b)}. هذه القاعدة غايتها المساعدة لا إطالة التصفّح.`,
      points: `ثلاث نقاط إذا كان المنشور من مجموعتك، ونقطتان إذا كان السؤال ينتظر ردّاً، ونقطة إذا كان عمره أقلّ من ساعة. ينال ${q(a)} ${N(points(a))} نقاط فيتقدّم. وعند التساوي يتقدّم الأحدث.`,
    },
  };
  return `${W[lang][k]} ${EX[lang]}`;
}
function moSay(lang, s) {
  const N = num(lang); const P = place(s);
  if (lang === 'fr') {
    const a = s.danger ? 'Quelqu’un peut être en danger : le message est masqué tout de suite, en attendant, et le signalement passe en tête de la file.' : `Rien ne presse : le message reste visible et le signalement attend son tour, à la ${P}e place.`;
    const b = !s.regle ? `Une personne lit : aucune règle n’est enfreinte. ${s.danger ? 'Le message revient en ligne' : 'Le message reste en ligne'}, et celui qui a signalé est prévenu.${s.deja ? ' L’ancien avertissement de l’auteur ne change rien.' : ''}` : s.deja ? 'Une personne lit : la règle est enfreinte, et l’auteur avait déjà été averti. Le message est masqué, le compte est suspendu.' : 'Une personne lit : la règle est enfreinte, c’est la première fois. Le message est masqué, l’auteur reçoit un avertissement avec la raison.';
    const c = !s.appel ? '' : s.regle ? ' L’auteur conteste : une autre personne relit.' : ' Il n’y a rien à contester, puisque rien n’est retiré.';
    return `${a} ${b}${c} Tout est écrit dans le journal. ${EX.fr}`;
  }
  if (lang === 'en') {
    const a = s.danger ? 'Somebody may be in danger: the post is hidden at once, for the time being, and the report goes to the front of the queue.' : `Nothing is urgent: the post stays visible and the report waits its turn, at number ${P}.`;
    const b = !s.regle ? `A person reads it: no rule is broken. The post ${s.danger ? 'comes back online' : 'stays online'}, and whoever reported it is told.${s.deja ? ' The author’s earlier warning changes nothing.' : ''}` : s.deja ? 'A person reads it: the rule is broken, and the author had already been warned. The post is hidden, the account is suspended.' : 'A person reads it: the rule is broken, for the first time. The post is hidden, the author gets a warning with the reason.';
    const c = !s.appel ? '' : s.regle ? ' The author appeals: another person reads it again.' : ' There is nothing to appeal, since nothing is removed.';
    return `${a} ${b}${c} Everything is written in the log. ${EX.en}`;
  }
  const a = s.danger ? 'قد يكون أحد في خطر: يُخفى المنشور فوراً بصفة مؤقّتة، وينتقل البلاغ إلى أول الطابور.' : `لا شيء مستعجل: يبقى المنشور ظاهراً، وينتظر البلاغ دوره في المرتبة ${N(P)}.`;
  const b = !s.regle ? `يقرأ شخص المنشور: لا مخالفة فيه. ${s.danger ? 'يعود المنشور إلى الظهور' : 'يبقى المنشور ظاهراً'}، ويُخبَر من أبلغ عنه.${s.deja ? ' والإنذار السابق لا يغيّر شيئاً.' : ''}` : s.deja ? 'يقرأ شخص المنشور: فيه مخالفة، وسبق أن أُنذر صاحبه. يُخفى المنشور ويُوقَف الحساب.' : 'يقرأ شخص المنشور: فيه مخالفة، وهي الأولى. يُخفى المنشور ويصل إلى صاحبه إنذار يذكر السبب.';
  const c = !s.appel ? '' : s.regle ? ' يعترض صاحبه، فيعيد شخص آخر القراءة.' : ' ولا شيء يُعترض عليه، لأن شيئاً لم يُحذف.';
  return `${a} ${b}${c} وكل ذلك مكتوب في السجلّ. ${EX.ar}`;
}
function ecSay(lang, v) {
  const N = num(lang); const f = fans(v); const w = writes(v); const eq = `${EC.posts} × ${big(lang, f)} = ${big(lang, w)}`;
  if (lang === 'fr') return `Un compte suivi par ${N(f)} personnes publie ${EC.posts} messages. Écrits à la publication : ${eq} écritures, et chaque abonné n’a plus qu’une liste à lire. Composés à l’ouverture : ${EC.posts} écritures, mais chaque ouverture réunit les messages des ${EC.follows} comptes suivis. Ici, ${onOpen(v) ? `au-delà de ${N(EC.limit)} abonnés, on compose à l’ouverture.` : `jusqu’à ${N(EC.limit)} abonnés, on écrit à la publication.`} ${EX.fr}`;
  if (lang === 'en') return `An account followed by ${N(f)} people publishes ${EC.posts} posts. Written when posting: ${eq} writes, and each follower then has a single list to read. Composed when opening: ${EC.posts} writes, but each opening gathers the posts of the ${EC.follows} accounts followed. Here, ${onOpen(v) ? `above ${N(EC.limit)} followers, the feed is composed when opened.` : `up to ${N(EC.limit)} followers, the feed is written when posting.`} ${EX.en}`;
  return `حساب عدد متابعيه ${N(f)} ينشر ${N(EC.posts)} منشورات. الكتابة عند النشر: ${iso(eq)} كتابة، ثم لا يقرأ كل متابع إلا قائمة واحدة. التركيب عند الفتح: ${N(EC.posts)} كتابات فقط، لكن كل فتح يجمع منشورات ${N(EC.follows)} حساباً. وفي هذا المثال ${onOpen(v) ? `نركّب عند الفتح إذا زاد عدد المتابعين على ${N(EC.limit)}.` : `نكتب عند النشر ما دام عدد المتابعين لا يتجاوز ${N(EC.limit)}.`} ${EX.ar}`;
}
function imSay(lang, v) {
  const N = num(lang); const i = v - 1; const [A, a, B, b] = [IM.tous.all[i], IM.tous.act[i], IM.portes.all[i], IM.portes.act[i]];
  if (lang === 'fr') return `Semaine ${v}. Ouvert à tous : ${A} inscrits, ${a} ont publié ou répondu. Ouvert groupe par groupe : ${B} inscrits, ${b} ont publié ou répondu. ${b > a ? `Le plus petit des deux a ${b} − ${a} = ${b - a} membres actifs de plus.` : 'Le grand lancement semble gagner, pour l’instant.'} ${EX.fr}`;
  if (lang === 'en') return `Week ${v}. Open to everybody: ${A} sign-ups, ${a} posted or replied. Opened group by group: ${B} sign-ups, ${b} posted or replied. ${b > a ? `The smaller of the two has ${b} − ${a} = ${b - a} more active members.` : 'The big launch seems to be winning, for now.'} ${EX.en}`;
  return `الأسبوع ${N(v)}. مفتوح للجميع، المسجّلون: ${N(A)}، ومن نشروا أو ردّوا: ${N(a)}. مفتوح مجموعة بعد مجموعة، المسجّلون: ${N(B)}، ومن نشروا أو ردّوا: ${N(b)}. ${b > a ? `الفرق لصالح الشبكة الأصغر: ${iso(`${b} − ${a} = ${b - a}`)}.` : 'يبدو الإطلاق الكبير متقدّماً، في الوقت الحالي.'} ${EX.ar}`;
}

export const CONTROLS = {
  fr: {
    densite: { label: '60 membres sur', options: ['12 sujets', '6 sujets', '3 sujets', '1 seul sujet'], say: (k) => deSay('fr', k) },
    fil: { label: 'La règle du fil', options: ['le plus récent', 'mes groupes d’abord', 'sans réponse d’abord', 'trois règles en points'], say: (k) => fiSay('fr', k) },
    signalement: { label: 'Le message signalé', options: ['quelqu’un est en danger', 'une règle est enfreinte', 'auteur déjà averti', 'l’auteur conteste'], say: (s) => moSay('fr', s) },
    ecritures: { label: 'Abonnés du compte', format: (v) => big('fr', fans(v)), say: (v) => ecSay('fr', v) },
    immeubles: { label: 'Semaine', format: (v) => String(v), say: (v) => imSay('fr', v) },
  },
  en: {
    densite: { label: '60 members over', options: ['12 subjects', '6 subjects', '3 subjects', '1 single subject'], say: (k) => deSay('en', k) },
    fil: { label: 'The rule of the feed', options: ['newest', 'my groups first', 'unanswered first', 'three rules in points'], say: (k) => fiSay('en', k) },
    signalement: { label: 'The reported post', options: ['somebody is in danger', 'a rule is broken', 'author already warned', 'the author appeals'], say: (s) => moSay('en', s) },
    ecritures: { label: 'Followers of the account', format: (v) => big('en', fans(v)), say: (v) => ecSay('en', v) },
    immeubles: { label: 'Week', format: (v) => String(v), say: (v) => imSay('en', v) },
  },
  ar: {
    densite: { label: `${iso(60)} عضواً على`, options: [`${iso(12)} موضوعاً`, `${iso(6)} مواضيع`, `${iso(3)} مواضيع`, 'موضوع واحد'], say: (k) => deSay('ar', k) },
    fil: { label: 'قاعدة الخلاصة', options: ['الأحدث', 'مجموعاتي أولاً', 'ما لا ردّ عليه أولاً', 'ثلاث قواعد بالنقاط'], say: (k) => fiSay('ar', k) },
    signalement: { label: 'المنشور المبلَّغ عنه', options: ['أحد في خطر', 'فيه مخالفة', 'سبق إنذار صاحبه', 'صاحبه يعترض'], say: (s) => moSay('ar', s) },
    ecritures: { label: 'متابعو الحساب', format: (v) => iso(big('ar', fans(v))), say: (v) => ecSay('ar', v) },
    immeubles: { label: 'الأسبوع', format: (v) => iso(v), say: (v) => imSay('ar', v) },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Applications communautaires · Algérie · 2027', title: ['Créer un', 'réseau social'], titleSize: 96, subtitle: ['Un fil vide ne retient personne.', 'Commencer par un groupe', 'qui a une raison de parler.'], ask: 'Il y a quelqu’un ?' },
    densite: {
      title: 'Soixante membres, une question',
      alt: 'Soixante membres répartis sur 12, 6, 3 ou 1 sujet. Avec 12 sujets, ils sont 5 par sujet et une question a 4 lecteurs. Avec 6 sujets, 10 par sujet et 9 lecteurs. Avec 3 sujets, 20 par sujet et 19 lecteurs. Avec 1 sujet, 59 lecteurs. Si une réponse arrive pour 10 lecteurs, la question reçoit 0, 0, 1 ou 5 réponses. Exemple construit.',
      header: 'Répartissez-les autrement · exemple construit', big: ['membres', 'peuvent lire la question', 'réponse'], many: 'réponses',
      line1: 'Autant de membres, et pas du tout la même vie.', foot: 'Exemple construit : une réponse pour 10 lecteurs.',
    },
    fil: {
      lang: 'fr', title: 'Six messages, quatre façons de les ranger',
      alt: 'Six messages d’un réseau d’agriculteurs construit pour l’exemple, rangés selon quatre règles. Le plus récent d’abord : la récolte de ce matin, le tracteur, le miel, puis « vous êtes à jour ». Mes groupes d’abord : le miel, les taches sur les feuilles, la taille. Sans réponse d’abord : les taches sur les feuilles, puis le tracteur. Avec trois règles en points : les taches sur les feuilles, 5 points, puis le tracteur, le miel et la taille, 3 points chacun. Exemple construit.',
      header: 'Changez la règle, l’ordre change · exemple construit', titles: TITLES.fr, group: { olive: 'Oliviers', tomato: 'Tomates', bees: 'Abeilles', tools: 'Matériel' }, ago: { 180: '3 h', 5: '5 min', 20: '20 min', 60: '1 h', 120: '2 h', 1560: 'hier' },
      rep: (n) => (n ? `${n} réponses` : '0 réponse'), yours: 'votre groupe', other: 'autre groupe', none: 'sans réponse', pts: (n) => `${n} point${n > 1 ? 's' : ''}`, done: 'Vous êtes à jour',
      line1: 'Une bonne règle s’explique en une phrase à un membre.', foot: 'Exemple construit : le lecteur suit Oliviers et Abeilles.',
    },
    signalement: {
      title: 'Le trajet d’un signalement',
      alt: 'Le trajet d’un message signalé. Deux touches suffisent pour signaler. S’il y a un danger, le message est masqué en attendant et passe en 1re place de la file ; sinon il attend en 4e place. Une personne décide. Aucune règle enfreinte : le message reste. Règle enfreinte : le message est masqué et l’auteur averti ; s’il avait déjà été averti, son compte est suspendu. Si l’auteur conteste, une autre personne relit. Tout est écrit dans le journal. Exemple construit.',
      header: 'Changez le cas · exemple construit', tap: ['Signaler', 'Choisir une raison'], taps: 'deux touches', seen: 'visible en attendant', veil: 'masqué en attendant', queue: 'File d’attente', rank: { 1: '1re place', 4: '4e place' }, human: ['Une personne lit', 'et décide'],
      door: { rien: ['Laisser', 'en ligne'], masquer: ['Masquer', 'le message'], avertir: ['Avertir', 'l’auteur'], suspendre: ['Suspendre', 'le compte'] },
      again: 'Contestation : une autre personne relit', calm: 'Pas de contestation à traiter', moot: 'Rien à contester : rien n’est retiré', log: 'Journal : qui, quoi, quand, pourquoi',
      line1: 'Le filtre trie. La décision reste humaine.', foot: 'Exemple construit : file de 5 signalements.',
    },
    ecritures: {
      lang: 'fr', title: 'Trois messages, combien d’écritures ?',
      alt: 'Un compte publie 3 messages. Écrits dans le fil de chaque abonné, ils demandent 30 écritures pour 10 abonnés, 150 pour 50, 600 pour 200, 3 000 pour 1 000, 15 000 pour 5 000 et 30 000 pour 10 000. Composés à l’ouverture, ils demandent 3 écritures, mais chaque ouverture réunit les messages de 40 comptes. Une case vaut 30 écritures. Exemple construit.',
      header: 'Faites grandir le compte · exemple construit', eq: ['messages', 'abonnés', 'écritures'], cell: '1 case allumée = 30 écritures', post: 'Écrit à la publication', open: 'Composé à l’ouverture', w: (n) => `${n} écritures`, r1: 'ouvrir : 1 liste prête', r2: 'ouvrir : 40 comptes à réunir', pick: 'choisi ici',
      line1: 'Petit réseau : prenez le plus simple, puis mesurez.', foot: 'Exemple construit : seuil fixé à 1 000 abonnés.',
    },
    immeubles: {
      lang: 'fr', title: 'Deux lancements, les fenêtres allumées',
      alt: 'Deux immeubles, une fenêtre pour 5 inscrits, allumée si 5 membres ont publié ou répondu dans la semaine. Ouvert à tous : de 300 inscrits en semaine 1 à 630 en semaine 6, et de 30 membres actifs à 5. Ouvert groupe par groupe : de 40 inscrits à 260, et de 20 membres actifs à 120. Exemple construit.',
      header: 'Avancez de semaine en semaine · exemple construit', name: { tous: 'Ouvert à tous', portes: 'Groupe par groupe' }, week: (n) => `semaine ${n}`, all: (n) => `${n} inscrits`, act: (n) => `${n} actifs`, key: ['5 inscrits silencieux', '5 membres actifs'],
      line1: 'Le total des inscrits ne redescend jamais. C’est son défaut.', foot: 'Actif : a publié ou répondu dans la semaine. Exemple construit.',
    },
  },
  en: {
    cover: { eyebrow: 'Community apps · Algeria · 2027', title: ['Create a social', 'network app'], titleSize: 88, subtitle: ['Nobody stays in an empty feed.', 'Start with one group', 'that has a reason to talk.'], ask: 'Is anybody there?' },
    densite: {
      title: 'Sixty members, one question',
      alt: 'Sixty members spread over 12, 6, 3 or 1 subject. With 12 subjects, there are 5 per subject and a question has 4 readers. With 6 subjects, 10 per subject and 9 readers. With 3 subjects, 20 per subject and 19 readers. With 1 subject, 59 readers. If one answer comes for every 10 readers, the question gets 0, 0, 1 or 5 answers. Constructed example.',
      header: 'Spread them differently · constructed example', big: ['members', 'can read the question', 'answer'], many: 'answers',
      line1: 'The same number of members, and not the same life at all.', foot: 'Constructed example: one answer for every 10 readers.',
    },
    fil: {
      lang: 'en', title: 'Six posts, four ways to order them',
      alt: 'Six posts from a growers’ network constructed for the example, ordered by four rules. Newest first: this morning’s harvest, the tractor, the honey, then “you are up to date”. My groups first: the honey, the spots on the leaves, the pruning. Unanswered first: the spots on the leaves, then the tractor. With three rules in points: the spots on the leaves, 5 points, then the tractor, the honey and the pruning, 3 points each. Constructed example.',
      header: 'Change the rule, the order changes · constructed example', titles: TITLES.en, group: { olive: 'Olive trees', tomato: 'Tomatoes', bees: 'Bees', tools: 'Equipment' }, ago: { 180: '3 h', 5: '5 min', 20: '20 min', 60: '1 h', 120: '2 h', 1560: 'yesterday' },
      rep: (n) => `${n} replies`, yours: 'your group', other: 'other group', none: 'no answer', pts: (n) => `${n} point${n === 1 ? '' : 's'}`, done: 'You are up to date',
      line1: 'A good rule can be explained to a member in one sentence.', foot: 'Constructed example: the reader follows Olive trees and Bees.',
    },
    signalement: {
      title: 'The path of a report',
      alt: 'The path of a reported post. Two taps are enough to report. If there is a danger, the post is hidden for the time being and goes to 1st place in the queue; otherwise it waits in 4th place. A person decides. No rule broken: the post stays. Rule broken: the post is hidden and the author warned; if the author had already been warned, the account is suspended. If the author appeals, another person reads it again. Everything is written in the log. Constructed example.',
      header: 'Change the case · constructed example', tap: ['Report', 'Choose a reason'], taps: 'two taps', seen: 'visible meanwhile', veil: 'hidden meanwhile', queue: 'The queue', rank: { 1: '1st place', 4: '4th place' }, human: ['A person reads', 'and decides'],
      door: { rien: ['Leave it', 'online'], masquer: ['Hide', 'the post'], avertir: ['Warn', 'the author'], suspendre: ['Suspend', 'the account'] },
      again: 'Appeal: another person reads it again', calm: 'No appeal to handle', moot: 'Nothing to appeal: nothing is removed', log: 'Log: who, what, when, why',
      line1: 'The filter sorts. The decision stays human.', foot: 'Constructed example: a queue of 5 reports.',
    },
    ecritures: {
      lang: 'en', title: 'Three posts, how many writes?',
      alt: 'An account publishes 3 posts. Written into every follower’s feed, they need 30 writes for 10 followers, 150 for 50, 600 for 200, 3,000 for 1,000, 15,000 for 5,000 and 30,000 for 10,000. Composed when the feed is opened, they need 3 writes, but each opening gathers the posts of 40 accounts. One cell is worth 30 writes. Constructed example.',
      header: 'Make the account grow · constructed example', eq: ['posts', 'followers', 'writes'], cell: '1 lit cell = 30 writes', post: 'Written when posting', open: 'Composed when opening', w: (n) => `${n} writes`, r1: 'opening: 1 ready list', r2: 'opening: gather 40 accounts', pick: 'chosen here',
      line1: 'Small network: take the simplest way, then measure.', foot: 'Constructed example: threshold set at 1,000 followers.',
    },
    immeubles: {
      lang: 'en', title: 'Two launches, and the lit windows',
      alt: 'Two buildings, one window for 5 sign-ups, lit if 5 members posted or replied during the week. Open to everybody: from 300 sign-ups in week 1 to 630 in week 6, and from 30 active members to 5. Opened group by group: from 40 sign-ups to 260, and from 20 active members to 120. Constructed example.',
      header: 'Move forward week by week · constructed example', name: { tous: 'Open to everybody', portes: 'Group by group' }, week: (n) => `week ${n}`, all: (n) => `${n} sign-ups`, act: (n) => `${n} active`, key: ['5 silent sign-ups', '5 active members'],
      line1: 'The total of sign-ups never goes down. That is its flaw.', foot: 'Active: posted or replied that week. Constructed example.',
    },
  },
  ar: {
    cover: { eyebrow: `تطبيقات المجتمعات · الجزائر · ${iso(2027)}`, title: ['إنشاء تطبيق', 'تواصل اجتماعي'], titleSize: 88, subtitle: ['لا أحد يبقى في صفحة فارغة.', 'ابدؤوا بمجموعة واحدة', 'لها سبب لتتحدّث.'], ask: 'هل من أحد هنا؟' },
    densite: {
      title: 'ستّون عضواً وسؤال واحد',
      alt: `ستّون عضواً موزّعون على ${iso(12)} موضوعاً، أو ${iso(6)} مواضيع، أو ${iso(3)} مواضيع، أو موضوع واحد. عدد من يستطيعون قراءة السؤال على التوالي: ${iso(4)}، ${iso(9)}، ${iso(19)}، ${iso(59)}. وإذا وصل ردّ واحد لكل ${iso(10)} قرّاء، كان عدد الردود: ${iso(0)}، ${iso(0)}، ${iso(1)}، ${iso(5)}. مثال مركّب.`,
      header: 'وزّعوهم بطريقة أخرى · مثال مركّب', big: ['عضواً', 'يستطيعون قراءة السؤال', 'ردّ'], many: 'ردود',
      line1: 'العدد نفسه من الأعضاء، وحياة مختلفة تماماً.', foot: `مثال مركّب: ردّ واحد لكل ${iso(10)} قرّاء.`,
    },
    fil: {
      lang: 'ar', title: 'ستة منشورات وأربع طرق لترتيبها',
      alt: `ستة منشورات من شبكة فلاحين مركّبة للمثال، مرتّبة بأربع قواعد. الأحدث أولاً: محصول الصباح، ثم الجرّار، ثم العسل، ثم «اطّلعت على كل جديد». مجموعاتي أولاً: العسل، ثم البقع على الأوراق، ثم التقليم. ما لا ردّ عليه أولاً: البقع على الأوراق، ثم الجرّار. بثلاث قواعد بالنقاط: البقع على الأوراق بـ${iso(5)} نقاط، ثم الجرّار والعسل والتقليم بـ${iso(3)} نقاط لكل منها. مثال مركّب.`,
      header: 'غيّروا القاعدة يتغيّر الترتيب · مثال مركّب', titles: TITLES.ar, group: { olive: 'الزيتون', tomato: 'الطماطم', bees: 'النحل', tools: 'العتاد' }, ago: { 180: `${iso(3)} ساعات`, 5: `${iso(5)} دقائق`, 20: `${iso(20)} دقيقة`, 60: 'ساعة', 120: 'ساعتان', 1560: 'أمس' },
      rep: (n) => (n === 0 ? 'لا ردود' : n > 10 ? `${iso(n)} ردّاً` : `${iso(n)} ردود`), yours: 'مجموعتك', other: 'مجموعة أخرى', none: 'دون ردّ', pts: (n) => (n === 0 ? `${iso(0)} نقطة` : n === 1 ? 'نقطة واحدة' : n === 2 ? 'نقطتان' : `${iso(n)} نقاط`), done: 'اطّلعت على كل جديد',
      line1: 'القاعدة الجيّدة تُشرح للعضو في جملة واحدة.', foot: 'مثال مركّب: القارئ يتابع مجموعتي الزيتون والنحل.',
    },
    signalement: {
      title: 'طريق البلاغ',
      alt: `طريق منشور أُبلغ عنه. تكفي لمستان للإبلاغ. إذا كان هناك خطر أُخفي المنشور مؤقّتاً وصار في المرتبة ${iso(1)} من الطابور، وإلا انتظر في المرتبة ${iso(4)}. ثم يقرّر شخص. لا مخالفة: يبقى المنشور. مخالفة: يُخفى المنشور ويُنذَر صاحبه، وإذا سبق إنذاره أُوقف الحساب. وإذا اعترض صاحبه أعاد شخص آخر القراءة. وكل شيء مكتوب في السجلّ. مثال مركّب.`,
      header: 'غيّروا الحالة · مثال مركّب', tap: ['إبلاغ', 'اختيار السبب'], taps: 'لمستان', seen: 'ظاهر في الانتظار', veil: 'مخفيّ في الانتظار', queue: 'الطابور', rank: { 1: `المرتبة ${iso(1)}`, 4: `المرتبة ${iso(4)}` }, human: ['شخص يقرأ', 'ويقرّر'],
      door: { rien: ['إبقاء', 'المنشور'], masquer: ['إخفاء', 'المنشور'], avertir: ['إنذار', 'صاحبه'], suspendre: ['إيقاف', 'الحساب'] },
      again: 'اعتراض: شخص آخر يعيد القراءة', calm: 'لا اعتراض للمعالجة', moot: 'لا شيء يُعترض عليه: لم يُحذف شيء', log: 'السجلّ: من، وماذا، ومتى، ولماذا',
      line1: 'المرشّح الآلي يفرز، والقرار يبقى للإنسان.', foot: `مثال مركّب: طابور من ${iso(5)} بلاغات.`,
    },
    ecritures: {
      lang: 'ar', title: 'ثلاثة منشورات، فكم كتابة؟',
      alt: `حساب ينشر ${iso(3)} منشورات. إذا كُتبت في خلاصة كل متابع كان عدد الكتابات ${iso(30)} حين يكون عدد المتابعين ${iso(10)}، و${iso(150)} مع ${iso(50)}، و${iso(600)} مع ${iso(200)}، و${iso('3 000')} مع ${iso('1 000')}، و${iso('15 000')} مع ${iso('5 000')}، و${iso('30 000')} مع ${iso('10 000')}. وإذا رُكّبت عند الفتح كفت ${iso(3)} كتابات، لكن كل فتح يجمع منشورات ${iso(40)} حساباً. الخانة المضيئة تساوي ${iso(30)} كتابة. مثال مركّب.`,
      header: 'كبّروا الحساب · مثال مركّب', eq: ['منشورات', 'المتابعون', 'الكتابات'], cell: `الخانة المضيئة = ${iso(30)} كتابة`, post: 'الكتابة عند النشر', open: 'التركيب عند الفتح', w: (n) => `الكتابات: ${iso(n)}`, r1: 'الفتح: قائمة واحدة جاهزة', r2: `الفتح: جمع ${iso(40)} حساباً`, pick: 'المختار هنا',
      line1: 'للشبكة الصغيرة: خذوا الأبسط، ثم قيسوا.', foot: `مثال مركّب: الحدّ المختار ${iso('1 000')} متابع.`,
    },
    immeubles: {
      lang: 'ar', title: 'إطلاقان، والنوافذ المضيئة',
      alt: `عمارتان، نافذة لكل ${iso(5)} مسجّلين، وتضيء إذا نشر ${iso(5)} أعضاء أو ردّوا خلال الأسبوع. مفتوح للجميع: ارتفع عدد المسجّلين من ${iso(300)} في الأسبوع الأول إلى ${iso(630)} في الأسبوع السادس، ونزل عدد النشطين من ${iso(30)} إلى ${iso(5)}. مفتوح مجموعة بعد مجموعة: ارتفع عدد المسجّلين من ${iso(40)} إلى ${iso(260)}، وعدد النشطين من ${iso(20)} إلى ${iso(120)}. مثال مركّب.`,
      header: 'تقدّموا أسبوعاً بعد أسبوع · مثال مركّب', name: { tous: 'مفتوح للجميع', portes: 'مجموعة بعد مجموعة' }, week: (n) => `الأسبوع ${iso(n)}`, all: (n) => `المسجّلون: ${iso(n)}`, act: (n) => `النشطون: ${iso(n)}`, key: [`${iso(5)} مسجّلين صامتين`, `${iso(5)} أعضاء نشطين`],
      line1: 'مجموع المسجّلين لا ينزل أبداً، وهذا عيبه.', foot: 'النشط: من نشر أو ردّ خلال الأسبوع. مثال مركّب.',
    },
  },
};
