// Data and words of the figures of boucherie.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example about one butcher's shop: "Boucherie A", "Fournisseur 1",
// "Restaurant A", every lot number, weight, date and count is an invented placeholder. The closing threshold and the cuts
// counted per lamb are settings of the example: each shop enters its own. A yield here is never a figure of the trade.
// No amount of money and no percentage anywhere: kilograms, counts and dates only.
const iso = (x) => '⁦' + x + '⁩';
const L3 = (lang, fr, en, ar) => (lang === 'fr' ? fr : lang === 'en' ? en : ar);
const n = (lang, x) => (lang === 'ar' ? iso(x) : String(x));
export const span = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// ── 1. the weight balance of one cutting session, lot L-0405, 08/04/2027 (kg) ──
export const BAL = { in: 120, cuts: 68, mince: 16, dry: 2, tol: 1, min: 0, max: 37, def: 28 };
BAL.start = BAL.in - BAL.dry; // weight on the scale when the session opens
BAL.bones = BAL.start - BAL.cuts - BAL.mince; // what the bones and fat really weigh in the example
BAL.sale = BAL.cuts + BAL.mince;
export const balState = (v) => { const found = BAL.cuts + BAL.mince + BAL.dry + v; const gap = BAL.in - found; return { found, gap, close: Math.abs(gap) <= BAL.tol }; };

// ── 2. eight sessions, two suppliers: [date, supplier, kg received, kg saleable] ──
export const SESS = [
  ['09/03', 1, 100, 74], ['11/03', 2, 100, 71], ['16/03', 2, 150, 105], ['18/03', 1, 120, 90],
  ['25/03', 1, 100, 76], ['30/03', 2, 100, 69], ['06/04', 1, 120, 90], ['08/04', 2, 120, 84],
];
export const per100 = ([, , r, s]) => (s * 100) / r;
export const bySup = (k) => { const l = SESS.filter((x) => x[1] === k); const r = l.reduce((a, x) => a + x[2], 0); const s = l.reduce((a, x) => a + x[3], 0); return { count: l.length, r, s, y: (s * 100) / r }; };
export const PAIR = [6, 7]; // two half-carcasses of the same weight, the same week
export const PAIR_GAP = SESS[PAIR[0]][3] - SESS[PAIR[1]][3];

// ── 3. the label: a 13-digit code made in the shop (prefix, article, grams, check digit) ──
export const LAB = { prefix: '20', article: '01012', grams: 1250, lot: 'L-0405', date: '08/04/2027' };
export const ean13 = (d12) => { const s = [...d12].reduce((a, x, i) => a + Number(x) * (i % 2 ? 3 : 1), 0); return d12 + String((10 - (s % 10)) % 10); };
export const CODE = ean13(LAB.prefix + LAB.article + String(LAB.grams).padStart(5, '0'));

// ── 4. the lots: which carcass went where ──
// destinations of the two products made on 08/04: [labels, kg] at the counter, [delivery notes, kg] on account, kg in stock
export const TR = {
  cuts: { kg: 68, counter: [41, 52], account: [2, 10], stock: 6 },
  mince: { from: { 'L-0405': 16, 'L-0404': 8 }, counter: [30, 15], account: [1, 6], stock: 3 },
};
TR.mince.kg = TR.mince.from['L-0405'] + TR.mince.from['L-0404'];
export const TR_OPT = ['label', 'note', 'carc'];
export const TR_DEF = 'label';
export const TR_SUM = { labels: TR.cuts.counter[0] + TR.mince.counter[0], notes: TR.cuts.account[0] + TR.mince.account[0], accounts: 2, stock: TR.cuts.stock + TR.mince.stock };
// nodes lit by each question, then the four counts
export const TR_LIT = {
  label: ['m1', 'mince', 'l05', 'l04', 's1', 's2'],
  note: ['c2', 'cuts', 'l05', 's2'],
  carc: ['l05', 'cuts', 'mince', 'c1', 'c2', 'c3', 'm1', 'm2', 'm3'],
};
export const TR_COUNT = { label: [1, 1, 2, 2], note: [1, 1, 1, 1], carc: [TR_SUM.labels, TR_SUM.notes, TR_SUM.accounts, TR_SUM.stock] };

// ── 5. orders before a busy day: [cut, per lamb, asked] ──
export const ORD = [['ep', 2, 40], ['gi', 2, 26], ['ca', 2, 14], ['co', 1, 9]];
export const ORD_MIN = 4; export const ORD_MAX = 24; export const ORD_DEF = 6;
export const ordRow = ([, per, ask], v) => { const cap = per * v; const ok = Math.min(cap, ask); return { cap, ok, wait: ask - ok, free: cap - ok }; };
export const ORD_ASK = ORD.reduce((a, r) => a + r[2], 0);
export const ordSum = (v) => { const ok = ORD.reduce((a, r) => a + ordRow(r, v).ok, 0); return { ok, wait: ORD_ASK - ok, free: ORD.reduce((a, r) => a + ordRow(r, v).free, 0) }; };
export const ORD_ALL = Math.max(...ORD.map(([, p, a]) => Math.ceil(a / p)));

// ── words ────────────────────────────────────────────────────────────────
const CUT = {
  fr: { ep: 'Épaules', gi: 'Gigots', ca: 'Carrés de côtes', co: 'Colliers' },
  en: { ep: 'Shoulders', gi: 'Legs', ca: 'Racks', co: 'Necks' },
  ar: { ep: 'الأكتاف', gi: 'الأفخاذ', ca: 'صفوف الضلوع', co: 'الرقاب' },
};
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

function balSay(lang, v) {
  const k = balState(v); const g = Math.abs(k.gap); const N = (x) => n(lang, x);
  if (lang === 'fr') {
    const h = `Os et gras pesés : ${v} kg. Retrouvés : ${BAL.cuts} + ${BAL.mince} + ${BAL.dry} + ${v} = ${k.found} kg, pour ${BAL.in} kg reçus.`;
    if (k.gap > BAL.tol) return `${h} Écart : ${g} kg, la séance reste ouverte : un bac n’est peut-être pas encore passé sur la balance. ${EX.fr}`;
    if (k.gap < -BAL.tol) return `${h} Il y a ${g} kg de trop, la séance reste ouverte : un bac a peut-être été pesé deux fois. ${EX.fr}`;
    return `${h} Écart : ${g} kg, dans le seuil de ${BAL.tol} kg choisi par la boutique : la séance peut être fermée. ${EX.fr}`;
  }
  if (lang === 'en') {
    const h = `Bones and fat weighed: ${v} kg. Found: ${BAL.cuts} + ${BAL.mince} + ${BAL.dry} + ${v} = ${k.found} kg, for ${BAL.in} kg received.`;
    if (k.gap > BAL.tol) return `${h} Gap: ${g} kg, the session stays open: a tray may not have been on the scale yet. ${EX.en}`;
    if (k.gap < -BAL.tol) return `${h} There are ${g} kg too many, the session stays open: a tray may have been weighed twice. ${EX.en}`;
    return `${h} Gap: ${g} kg, within the ${BAL.tol} kg threshold chosen by the shop: the session can be closed. ${EX.en}`;
  }
  const h = `العظم والدهن الموزونان: ${N(v)} كغ. ما وُجد: ${iso(`${BAL.cuts} + ${BAL.mince} + ${BAL.dry} + ${v} = ${k.found}`)} كغ، مقابل ${N(BAL.in)} كغ مستلَمة.`;
  if (k.gap > BAL.tol) return `${h} الفارق: ${N(g)} كغ، وتبقى الحصة مفتوحة: ربما لم تمرّ حاوية على الميزان بعد. ${EX.ar}`;
  if (k.gap < -BAL.tol) return `${h} الزيادة: ${N(g)} كغ، وتبقى الحصة مفتوحة: ربما وُزنت حاوية مرتين. ${EX.ar}`;
  return `${h} الفارق: ${N(g)} كغ، ضمن الحدّ الذي اختاره المحل (${N(BAL.tol)} كغ): يمكن إقفال الحصة. ${EX.ar}`;
}

function trSay(lang, v) {
  const S = TR_SUM; const N = (x) => n(lang, x); const a = TR.mince.from;
  if (lang === 'fr') {
    if (v === 'label') return `Un client appelle avec une étiquette de haché, lot H-0408. Le logiciel remonte : ${TR.mince.kg} kg faits le 08/04/2027 avec ${a['L-0405']} kg de la carcasse L-0405 (Fournisseur 2) et ${a['L-0404']} kg de la carcasse L-0404 (Fournisseur 1). Deux carcasses, deux fournisseurs. ${EX.fr}`;
    if (v === 'note') return `Restaurant A pose une question sur un bon de livraison. Le logiciel remonte : des morceaux de la séance du 08/04/2027, tous de la carcasse L-0405, reçue de Fournisseur 2. ${EX.fr}`;
    return `La question part de la carcasse L-0405. Le logiciel descend : ${TR.cuts.kg} kg de morceaux et tout le haché H-0408 (${TR.mince.kg} kg), qui en contient. Soit ${S.labels} étiquettes vendues au comptoir, ${S.notes} bons de livraison chez ${S.accounts} clients en compte, et ${S.stock} kg encore en stock. ${EX.fr}`;
  }
  if (lang === 'en') {
    if (v === 'label') return `A customer calls with a mince label, lot H-0408. The software goes back: ${TR.mince.kg} kg made on 08/04/2027 with ${a['L-0405']} kg from carcass L-0405 (Supplier 2) and ${a['L-0404']} kg from carcass L-0404 (Supplier 1). Two carcasses, two suppliers. ${EX.en}`;
    if (v === 'note') return `Restaurant A asks about a delivery note. The software goes back: cuts from the session of 08/04/2027, all from carcass L-0405, received from Supplier 2. ${EX.en}`;
    return `The question starts from carcass L-0405. The software goes forward: ${TR.cuts.kg} kg of cuts and the whole of mince H-0408 (${TR.mince.kg} kg), which contains some of it. That is ${S.labels} labels sold at the counter, ${S.notes} delivery notes for ${S.accounts} account customers, and ${S.stock} kg still in stock. ${EX.en}`;
  }
  if (v === 'label') return `يتّصل زبون ومعه ملصق لحم مفروم، الدفعة ${iso('H-0408')}. يصعد البرنامج إلى المصدر: ${N(TR.mince.kg)} كغ صُنعت يوم ${iso('08/04/2027')} من ${N(a['L-0405'])} كغ من الذبيحة ${iso('L-0405')} (المورّد ${iso(2)}) و${N(a['L-0404'])} كغ من الذبيحة ${iso('L-0404')} (المورّد ${iso(1)}). ذبيحتان، ومورّدان. ${EX.ar}`;
  if (v === 'note') return `يسأل المطعم أ عن وصل تسليم. يصعد البرنامج إلى المصدر: قطع من حصة التقطيع ليوم ${iso('08/04/2027')}، كلها من الذبيحة ${iso('L-0405')}، المستلَمة من المورّد ${iso(2)}. ${EX.ar}`;
  return `ينطلق السؤال من الذبيحة ${iso('L-0405')}. ينزل البرنامج إلى الوجهات: ${N(TR.cuts.kg)} كغ من القطع وكل المفروم ${iso('H-0408')} (${N(TR.mince.kg)} كغ) لأنه يحتوي على جزء منها. أي ${N(S.labels)} ملصقاً بيعت في المحل، و${N(S.notes)} وصولات تسليم لزبونين بالحساب، و${N(S.stock)} كغ ما زالت في المخزون. ${EX.ar}`;
}

function ordSay(lang, v) {
  const s = ordSum(v); const R = ORD.map((r) => [r, ordRow(r, v)]); const N = (x) => n(lang, x);
  const sep = L3(lang, ' ; ', '; ', '؛ ');
  if (lang === 'fr') {
    const w = s.wait ? ` ${s.wait} pièces passent en liste d’attente.` : ` Tout est promis, et ${s.free} pièces restent à vendre autrement.`;
    return `${v} agneaux attendus. ${R.map(([r, k]) => `${CUT.fr[r[0]]} : ${k.ok} promis sur ${r[2]}`).join(sep)}.${w} Pour toutes les épaules demandées, il faudrait ${ORD_ALL} agneaux. ${EX.fr}`.replace(/Épaules : (\d+) promis /, 'Épaules : $1 promises ');
  }
  if (lang === 'en') {
    const w = s.wait ? ` ${s.wait} pieces go to the waiting list.` : ` Everything is promised, and ${s.free} pieces are left to sell another way.`;
    return `${v} lambs expected. ${R.map(([r, k]) => `${CUT.en[r[0]]}: ${k.ok} promised out of ${r[2]}`).join(sep)}.${w} All the shoulders asked for would take ${ORD_ALL} lambs. ${EX.en}`;
  }
  const w = s.wait ? ` عدد القطع في قائمة الانتظار: ${N(s.wait)}.` : ` كل الطلبات موعود بها، وعدد القطع الباقية للبيع: ${N(s.free)}.`;
  return `عدد الخرفان المنتظرة: ${N(v)}. ${R.map(([r, k]) => `${CUT.ar[r[0]]}: الموعود به ${N(k.ok)} من ${N(r[2])}`).join(sep)}.${w} وتلبية كل الأكتاف المطلوبة تحتاج ${N(ORD_ALL)} خروفاً. ${EX.ar}`;
}

export const CONTROLS = {
  fr: {
    balance: { label: 'Os et gras pesés', format: (v) => `${v} kg`, say: (v) => balSay('fr', v) },
    trace: { label: 'La question part de', options: ['Une étiquette de haché', 'Un bon de Restaurant A', 'La carcasse L-0405'], say: (v) => trSay('fr', v) },
    commandes: { label: 'Agneaux attendus', format: (v) => String(v), say: (v) => ordSay('fr', v) },
  },
  en: {
    balance: { label: 'Bones and fat weighed', format: (v) => `${v} kg`, say: (v) => balSay('en', v) },
    trace: { label: 'The question starts from', options: ['A mince label', 'A delivery note of Restaurant A', 'Carcass L-0405'], say: (v) => trSay('en', v) },
    commandes: { label: 'Lambs expected', format: (v) => String(v), say: (v) => ordSay('en', v) },
  },
  ar: {
    balance: { label: 'العظم والدهن الموزونان', format: (v) => `${iso(v)} كغ`, say: (v) => balSay('ar', v) },
    trace: { label: 'ينطلق السؤال من', options: ['ملصق لحم مفروم', 'وصل تسليم للمطعم أ', `الذبيحة ${iso('L-0405')}`], say: (v) => trSay('ar', v) },
    commandes: { label: 'الخرفان المنتظرة', format: (v) => iso(v), say: (v) => ordSay('ar', v) },
  },
};

const F1 = bySup(1); const F2 = bySup(2);
const P1 = SESS[PAIR[0]]; const P2 = SESS[PAIR[1]];
const kg = (lang, x) => (lang === 'ar' ? `${iso(x)} كغ` : `${x} kg`);

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Boucherie · Algérie · 2027', title: ['Logiciel', 'boucherie'], titleSize: 84, subtitle: ['Une carcasse entre, des morceaux', 'sortent : chaque kilo retrouvé,', 'chaque étiquette reliée à son lot'], unit: 'kg reçus', rows: ['morceaux', 'haché, parures', 'os et gras', 'perte au froid'] },
    balance: {
      title: 'Une carcasse entre, tout doit ressortir',
      alt: `Une balance à deux bras, construite pour l’exemple. D’un côté, la demi-carcasse L-0405, ${BAL.in} kg reçus le 05/04/2027. De l’autre, ce qui a été pesé pendant la séance de découpe du 08/04/2027 : ${BAL.cuts} kg de morceaux, ${BAL.mince} kg de haché et de parures, ${BAL.dry} kg perdus en chambre froide, et les os et le gras. Faites varier le poids des os et du gras : à 0 kg, il manque ${BAL.bones} kg ; à ${BAL.def} kg, il en manque ${balState(BAL.def).gap} et la séance reste ouverte ; de ${BAL.bones - BAL.tol} à ${BAL.bones + BAL.tol} kg, l’écart est dans le seuil de ${BAL.tol} kg choisi par la boutique et la séance peut être fermée ; au-delà, il y a trop de poids, un bac a peut-être été pesé deux fois. Exemple construit.`,
      header: 'Faites varier les os et le gras · exemple construit', lead: 'Séance du 08/04/2027, lot L-0405, Fournisseur 2.',
      inn: 'reçu', gap: 'écart', rows: ['morceaux', 'haché, parures', 'perte au froid', 'os et gras'],
      got: `Reçu : ${BAL.in} kg`, found: (v) => `Retrouvé : ${balState(v).found} kg`, close: 'Fermer la séance',
      state: (v) => { const k = balState(v); return k.close ? `Écart de ${Math.abs(k.gap)} kg : la séance peut fermer` : k.gap > 0 ? `Il manque ${k.gap} kg : séance ouverte` : `${-k.gap} kg de trop : séance ouverte`; },
      why: (v) => { const k = balState(v); return k.close ? `dans le seuil choisi par la boutique : ${BAL.tol} kg` : k.gap > 0 ? 'un bac n’a peut-être pas été pesé' : 'un bac a peut-être été pesé deux fois'; },
      line1: 'Ce qui manque se cherche le jour même, bacs encore sur la table.', foot: 'Exemple construit : lot, poids, dates et seuil inventés.',
    },
    rendement: {
      title: 'Huit séances, deux fournisseurs',
      alt: `Huit séances de découpe construites pour l’exemple, accrochées à un rail ; plus l’étiquette est haute, plus il y a de kilos vendables pour 100 kg reçus. ${SESS.map((x) => `${x[0]}, Fournisseur ${x[1]} : ${x[2]} kg reçus, ${x[3]} kg vendables, soit ${per100(x)} pour 100`).join(' ; ')}. Fournisseur 1 : ${F1.count} séances, ${F1.r} kg reçus, ${F1.s} kg vendables, soit ${F1.y} pour 100 kg. Fournisseur 2 : ${F2.count} séances, ${F2.r} kg reçus, ${F2.s} kg vendables, soit ${F2.y} pour 100 kg. En bas, deux demi-carcasses de ${P1[2]} kg de la même semaine : ${P1[3]} kg vendables pour l’une, ${P2[3]} kg pour l’autre, ${PAIR_GAP} kg de différence. Exemple construit.`,
      header: 'Kilos vendables pour 100 kg reçus · exemple construit', lead: 'La boutique se compare à ses propres séances, pas à un chiffre du métier.',
      sup: (k) => `Fournisseur ${k}`, sum: (k) => { const b = bySup(k); return `${b.count} séances · ${b.r} kg reçus · ${b.s} kg vendables`; }, unit: 'pour 100 kg',
      pair: `Deux demi-carcasses de ${P1[2]} kg, la même semaine`, kg: (x) => kg('fr', x), diff: `${PAIR_GAP} kg de différence, au même poids d’arrivée`,
      line1: 'Le même poids reçu ne donne pas le même poids à vendre.', foot: 'Exemple construit : ces poids ne sont pas un repère du métier.',
    },
    etiquette: {
      title: 'De la balance à la caisse, sans rien retaper',
      alt: `Un morceau pesé, son étiquette et la ligne de caisse, construits pour l’exemple. La balance affiche 1,250 kg. L’étiquette de Boucherie A porte : Collier, 1,250 kg, lot ${LAB.lot}, emballé le ${LAB.date}, un code-barres à treize chiffres (${CODE}) et un second code pour le lot. La caisse lit le code et écrit la ligne : Collier, 1,250 kg, lot ${LAB.lot}, gardée même sans réseau. Le code se lit en quatre parties : ${LAB.prefix}, préfixe du magasin ; ${LAB.article}, l’article ; 01250, le poids en grammes ; ${CODE[12]}, la clé de contrôle. Le lot ne tient pas dans ces treize chiffres. En bas, trois façons de relier une balance : une liaison directe par un protocole documenté, la lecture du poids par un port série ou réseau, ou le code-barres seul. Exemple construit.`,
      header: 'Une étiquette et ses trois chemins · exemple construit', lead: 'Le poids est lu, l’article est choisi une fois, le lot suit.',
      scale: 'Balance', w: '1,250 kg', shop: 'Boucherie A', cut: 'Collier', lot: `Lot ${LAB.lot}`, packed: `Emballé le ${LAB.date}`, qr: 'lot',
      till: 'Caisse', tillRows: ['Collier', '1,250 kg', `lot ${LAB.lot}`], off: ['Sans réseau :', 'ligne gardée'],
      parts: ['préfixe', 'article', 'poids en grammes', 'clé'], note: 'Le lot ne tient pas dans ces treize chiffres : il a son propre code.',
      ways: [['Liaison directe', 'protocole documenté,', 'poids et lot envoyés'], ['Port série ou réseau', 'le logiciel lit le', 'poids et imprime'], ['Code-barres seul', 'la balance imprime,', 'la caisse lit']],
      line1: 'Le chemin dépend du modèle de balance : il s’essaie avant.', foot: 'Exemple construit : boutique, article, lot, poids et code inventés.',
    },
    trace: {
      title: 'Une étiquette, une carcasse : les deux sens',
      alt: `L’arbre des lots du 08/04/2027, construit pour l’exemple. Fournisseur 2 a livré la carcasse L-0405 (120 kg), Fournisseur 1 la carcasse L-0404 (120 kg). La carcasse L-0405 a donné ${TR.cuts.kg} kg de morceaux et ${TR.mince.from['L-0405']} kg pour le haché H-0408 ; la carcasse L-0404 a donné ${TR.mince.from['L-0404']} kg à ce même haché, qui pèse ${TR.mince.kg} kg. Les morceaux : ${TR.cuts.counter[0]} étiquettes au comptoir (${TR.cuts.counter[1]} kg), ${TR.cuts.account[0]} bons pour Restaurant A (${TR.cuts.account[1]} kg), ${TR.cuts.stock} kg en stock. Le haché : ${TR.mince.counter[0]} étiquettes au comptoir (${TR.mince.counter[1]} kg), ${TR.mince.account[0]} bon pour Restaurant B (${TR.mince.account[1]} kg), ${TR.mince.stock} kg en stock. Choisissez d’où part la question. D’une étiquette de haché : deux carcasses et deux fournisseurs. D’un bon de Restaurant A : une carcasse et un fournisseur. De la carcasse L-0405 : ${TR_SUM.labels} étiquettes, ${TR_SUM.notes} bons, ${TR_SUM.accounts} clients en compte et ${TR_SUM.stock} kg en stock. Exemple construit.`,
      header: 'Choisissez d’où part la question · exemple construit', lead: 'Les lots du 08/04/2027 : ce qui est entré, ce qui en est sorti.',
      cols: ['fournisseur', 'carcasse', 'produit', 'où c’est parti'],
      nodes: {
        s1: ['Fournisseur 1'], s2: ['Fournisseur 2'], l04: ['L-0404', '120 kg'], l05: ['L-0405', '120 kg'], cuts: ['Morceaux', 'le 08/04', '68 kg'], mince: ['Haché H-0408', 'le 08/04', '24 kg'],
        c1: ['41 étiquettes', '52 kg, comptoir'], c2: ['Restaurant A', '2 bons, 10 kg'], c3: ['En stock', '6 kg'], m1: ['30 étiquettes', '15 kg, comptoir'], m2: ['Restaurant B', '1 bon, 6 kg'], m3: ['En stock', '3 kg'],
      },
      kg: (x) => kg('fr', x),
      ask: { label: '« Ce haché, il vient d’où ? »', note: '« Et les morceaux de ce bon ? »', carc: '« La carcasse L-0405, où est-elle allée ? »' },
      counts: { label: ['étiquette', 'haché', 'carcasses', 'fournisseurs'], note: ['bon', 'séance', 'carcasse', 'fournisseur'], carc: ['étiquettes', 'bons', 'clients en compte', 'kg en stock'] },
      line1: 'La réponse se lit en une minute, dans un sens comme dans l’autre.', foot: 'Exemple construit : lots, poids, clients et comptes inventés.',
    },
    commandes: {
      title: 'Promettre ce que les agneaux ont vraiment',
      alt: `Les commandes d’une semaine chargée, construites pour l’exemple : 40 épaules, 26 gigots, 14 carrés de côtes et 9 colliers demandés. La fiche de découpe de la boutique compte, par agneau, 2 épaules, 2 gigots, 2 carrés et 1 collier. Faites varier le nombre d’agneaux attendus de ${ORD_MIN} à ${ORD_MAX}. Avec 6 agneaux : 12 épaules promises et 28 en liste d’attente ; 12 gigots et 14 en attente ; 12 carrés et 2 en attente ; 6 colliers et 3 en attente. Il faut ${ORD_ALL} agneaux pour les 40 épaules, et il reste alors 14 gigots, 26 carrés et 11 colliers à vendre autrement. Exemple construit.`,
      header: 'Faites varier les agneaux attendus · exemple construit', lead: 'La fiche de découpe dit combien de pièces chaque agneau peut donner.',
      lambs: 'Agneaux attendus', cut: CUT.fr, asked: (x, k) => `${x} ${k === 'ep' ? 'demandées' : 'demandés'}`, per: (x) => `${x} par agneau`,
      got: (a, b, k) => `${a} ${k === 'ep' ? 'promises' : 'promis'} · ${b} en attente`, free: (x) => `encore libres : ${x}`,
      counts: ['pièces demandées', 'promises', 'en liste d’attente'],
      state: (v) => { const s = ordSum(v); return s.wait ? `Pour toutes les épaules demandées : ${ORD_ALL} agneaux` : `Tout est promis ; ${s.free} pièces restent à vendre`; },
      line1: 'Le refus se dit le jour de la commande, pas le jour du retrait.', foot: 'Exemple construit : commandes et fiche de découpe inventées.',
    },
  },
  en: {
    cover: { eyebrow: 'Butcher’s shops · Algeria · 2027', title: ['Butcher shop', 'software'], titleSize: 80, subtitle: ['One carcass in, many cuts out:', 'every kilo received accounted for,', 'every label tied to its carcass'], unit: 'kg received', rows: ['cuts', 'mince, trimmings', 'bones and fat', 'drying loss'] },
    balance: {
      title: 'One carcass goes in, everything must come out',
      alt: `A two-armed balance, constructed for the example. On one side, half-carcass L-0405, ${BAL.in} kg received on 05/04/2027. On the other, what was weighed during the cutting session of 08/04/2027: ${BAL.cuts} kg of cuts, ${BAL.mince} kg of mince and trimmings, ${BAL.dry} kg lost in the cold room, and the bones and fat. Change the weight of the bones and fat: at 0 kg, ${BAL.bones} kg are missing; at ${BAL.def} kg, ${balState(BAL.def).gap} are missing and the session stays open; from ${BAL.bones - BAL.tol} to ${BAL.bones + BAL.tol} kg, the gap is within the ${BAL.tol} kg threshold chosen by the shop and the session can be closed; beyond that, there is too much weight, a tray may have been weighed twice. Constructed example.`,
      header: 'Change the bones and fat · constructed example', lead: 'Session of 08/04/2027, lot L-0405, Supplier 2.',
      inn: 'received', gap: 'gap', rows: ['cuts', 'mince, trimmings', 'drying loss', 'bones and fat'],
      got: `Received: ${BAL.in} kg`, found: (v) => `Found: ${balState(v).found} kg`, close: 'Close the session',
      state: (v) => { const k = balState(v); return k.close ? `Gap of ${Math.abs(k.gap)} kg: the session can close` : k.gap > 0 ? `${k.gap} kg missing: session open` : `${-k.gap} kg too many: session open`; },
      why: (v) => { const k = balState(v); return k.close ? `within the threshold chosen by the shop: ${BAL.tol} kg` : k.gap > 0 ? 'a tray may not have been weighed' : 'a tray may have been weighed twice'; },
      line1: 'What is missing is looked for that day, trays still on the table.', foot: 'Constructed example: lot, weights, dates and threshold invented.',
    },
    rendement: {
      title: 'Eight sessions, two suppliers',
      alt: `Eight cutting sessions constructed for the example, hanging from a rail; the higher the tag, the more saleable kilos per 100 kg received. ${SESS.map((x) => `${x[0]}, Supplier ${x[1]}: ${x[2]} kg received, ${x[3]} kg saleable, that is ${per100(x)} per 100`).join('; ')}. Supplier 1: ${F1.count} sessions, ${F1.r} kg received, ${F1.s} kg saleable, that is ${F1.y} per 100 kg. Supplier 2: ${F2.count} sessions, ${F2.r} kg received, ${F2.s} kg saleable, that is ${F2.y} per 100 kg. Below, two half-carcasses of ${P1[2]} kg in the same week: ${P1[3]} kg saleable from one, ${P2[3]} kg from the other, a ${PAIR_GAP} kg difference. Constructed example.`,
      header: 'Saleable kilos per 100 kg received · constructed example', lead: 'The shop compares itself with its own sessions, not with a trade figure.',
      sup: (k) => `Supplier ${k}`, sum: (k) => { const b = bySup(k); return `${b.count} sessions · ${b.r} kg received · ${b.s} kg saleable`; }, unit: 'per 100 kg',
      pair: `Two half-carcasses of ${P1[2]} kg, the same week`, kg: (x) => kg('en', x), diff: `a ${PAIR_GAP} kg difference, for the same weight on arrival`,
      line1: 'The same weight received does not give the same weight to sell.', foot: 'Constructed example: these weights are not a trade benchmark.',
    },
    etiquette: {
      title: 'From the scale to the till, nothing typed again',
      alt: `A weighed piece, its label and the till line, constructed for the example. The scale shows 1.250 kg. The label of Butcher A carries: Neck, 1.250 kg, lot ${LAB.lot}, packed on ${LAB.date}, a thirteen-digit barcode (${CODE}) and a second code for the lot. The till reads the code and writes the line: Neck, 1.250 kg, lot ${LAB.lot}, kept even with no network. The code reads in four parts: ${LAB.prefix}, the shop prefix; ${LAB.article}, the article; 01250, the weight in grams; ${CODE[12]}, the check digit. The lot does not fit in these thirteen digits. Below, three ways to connect a scale: a direct link through a documented protocol, reading the weight through a serial or network port, or the barcode alone. Constructed example.`,
      header: 'One label and its three routes · constructed example', lead: 'The weight is read, the article is chosen once, the lot follows.',
      scale: 'Scale', w: '1.250 kg', shop: 'Butcher A', cut: 'Neck', lot: `Lot ${LAB.lot}`, packed: `Packed ${LAB.date}`, qr: 'lot',
      till: 'Till', tillRows: ['Neck', '1.250 kg', `lot ${LAB.lot}`], off: ['No network:', 'line kept'],
      parts: ['prefix', 'article', 'weight in grams', 'check'], note: 'The lot does not fit in these thirteen digits: it has its own code.',
      ways: [['Direct link', 'documented protocol,', 'weight and lot sent'], ['Serial or network', 'the software reads', 'the weight and prints'], ['Barcode only', 'the scale prints,', 'the till reads']],
      line1: 'The possible route depends on the scale model: it is tried first.', foot: 'Constructed example: shop, article, lot, weight and code invented.',
    },
    trace: {
      title: 'One label, one carcass: both directions',
      alt: `The tree of lots of 08/04/2027, constructed for the example. Supplier 2 delivered carcass L-0405 (120 kg), Supplier 1 carcass L-0404 (120 kg). Carcass L-0405 gave ${TR.cuts.kg} kg of cuts and ${TR.mince.from['L-0405']} kg for mince H-0408; carcass L-0404 gave ${TR.mince.from['L-0404']} kg to the same mince, which weighs ${TR.mince.kg} kg. The cuts: ${TR.cuts.counter[0]} labels at the counter (${TR.cuts.counter[1]} kg), ${TR.cuts.account[0]} delivery notes for Restaurant A (${TR.cuts.account[1]} kg), ${TR.cuts.stock} kg in stock. The mince: ${TR.mince.counter[0]} labels at the counter (${TR.mince.counter[1]} kg), ${TR.mince.account[0]} delivery note for Restaurant B (${TR.mince.account[1]} kg), ${TR.mince.stock} kg in stock. Choose where the question starts. From a mince label: two carcasses and two suppliers. From a delivery note of Restaurant A: one carcass and one supplier. From carcass L-0405: ${TR_SUM.labels} labels, ${TR_SUM.notes} delivery notes, ${TR_SUM.accounts} account customers and ${TR_SUM.stock} kg in stock. Constructed example.`,
      header: 'Choose where the question starts · constructed example', lead: 'The lots of 08/04/2027: what came in, what went out of it.',
      cols: ['supplier', 'carcass', 'product', 'where it went'],
      nodes: {
        s1: ['Supplier 1'], s2: ['Supplier 2'], l04: ['L-0404', '120 kg'], l05: ['L-0405', '120 kg'], cuts: ['Cuts', 'on 08/04', '68 kg'], mince: ['Mince H-0408', 'on 08/04', '24 kg'],
        c1: ['41 labels', '52 kg, counter'], c2: ['Restaurant A', '2 notes, 10 kg'], c3: ['In stock', '6 kg'], m1: ['30 labels', '15 kg, counter'], m2: ['Restaurant B', '1 note, 6 kg'], m3: ['In stock', '3 kg'],
      },
      kg: (x) => kg('en', x),
      ask: { label: '“This mince, where does it come from?”', note: '“And the cuts on this delivery note?”', carc: '“Carcass L-0405, where did it go?”' },
      counts: { label: ['label', 'mince lot', 'carcasses', 'suppliers'], note: ['delivery note', 'session', 'carcass', 'supplier'], carc: ['labels', 'delivery notes', 'account customers', 'kg in stock'] },
      line1: 'The answer is read in one minute, in either direction.', foot: 'Constructed example: lots, weights, customers and counts invented.',
    },
    commandes: {
      title: 'Promising what the lambs really have',
      alt: `The orders of a busy week, constructed for the example: 40 shoulders, 26 legs, 14 racks and 9 necks asked for. The shop’s cutting sheet counts, per lamb, 2 shoulders, 2 legs, 2 racks and 1 neck. Change the number of lambs expected from ${ORD_MIN} to ${ORD_MAX}. With 6 lambs: 12 shoulders promised and 28 on the waiting list; 12 legs and 14 waiting; 12 racks and 2 waiting; 6 necks and 3 waiting. It takes ${ORD_ALL} lambs for the 40 shoulders, and then 14 legs, 26 racks and 11 necks are left to sell another way. Constructed example.`,
      header: 'Change the lambs expected · constructed example', lead: 'The cutting sheet says how many pieces each lamb can give.',
      lambs: 'Lambs expected', cut: CUT.en, asked: (x) => `${x} asked for`, per: (x) => `${x} per lamb`,
      got: (a, b) => `${a} promised · ${b} waiting`, free: (x) => `still free: ${x}`,
      counts: ['pieces asked for', 'promised', 'on the waiting list'],
      state: (v) => { const s = ordSum(v); return s.wait ? `For all the shoulders asked for: ${ORD_ALL} lambs` : `Everything is promised; ${s.free} pieces left to sell`; },
      line1: 'The “no” is said on the day of the order, not at pick-up.', foot: 'Constructed example: orders and cutting sheet invented.',
    },
  },
  ar: {
    cover: { eyebrow: `الجزارة · الجزائر · ${iso(2027)}`, title: ['برنامج', 'محل الجزارة'], titleSize: 76, subtitle: ['ذبيحة تدخل، وقطع تخرج:', 'كل كيلوغرام مستلَم له أثر،', 'وكل ملصق مربوط بذبيحته'], unit: 'كغ مستلَمة', rows: ['قطع', 'مفروم وقصاصات', 'عظم ودهن', 'نقص التبريد'] },
    balance: {
      title: 'ذبيحة تدخل، وكل وزنها يجب أن يظهر',
      alt: `ميزان بذراعين، مركّب للمثال. في جهة، نصف الذبيحة ${iso('L-0405')}، ${iso(BAL.in)} كغ مستلَمة يوم ${iso('05/04/2027')}. وفي الجهة الأخرى، ما وُزن أثناء حصة التقطيع ليوم ${iso('08/04/2027')}: ${iso(BAL.cuts)} كغ من القطع، و${iso(BAL.mince)} كغ من المفروم والقصاصات، و${iso(BAL.dry)} كغ نقصت في غرفة التبريد، ثم العظم والدهن. غيّروا وزن العظم والدهن: عند ${iso(0)} كغ، ينقص ${iso(BAL.bones)} كغ؛ وعند ${iso(BAL.def)} كغ، ينقص ${iso(balState(BAL.def).gap)} كغ وتبقى الحصة مفتوحة؛ ومن ${iso(BAL.bones - BAL.tol)} إلى ${iso(BAL.bones + BAL.tol)} كغ، يكون الفارق ضمن الحدّ الذي اختاره المحل (${iso(BAL.tol)} كغ) ويمكن إقفال الحصة؛ وفوق ذلك يصير الوزن زائداً، وربما وُزنت حاوية مرتين. مثال مركّب.`,
      header: 'غيّروا وزن العظم والدهن · مثال مركّب', lead: `حصة ${iso('08/04/2027')}، الدفعة ${iso('L-0405')}، المورّد ${iso(2)}.`,
      inn: 'المستلَم', gap: 'الفارق', rows: ['قطع', 'مفروم وقصاصات', 'نقص التبريد', 'عظم ودهن'],
      got: `المستلَم: ${iso(BAL.in)} كغ`, found: (v) => `ما وُجد: ${iso(balState(v).found)} كغ`, close: 'إقفال الحصة',
      state: (v) => { const k = balState(v); return k.close ? `الفارق ${iso(Math.abs(k.gap))} كغ: يمكن إقفال الحصة` : k.gap > 0 ? `ينقص ${iso(k.gap)} كغ: الحصة مفتوحة` : `زيادة ${iso(-k.gap)} كغ: الحصة مفتوحة`; },
      why: (v) => { const k = balState(v); return k.close ? `ضمن الحدّ الذي اختاره المحل: ${iso(BAL.tol)} كغ` : k.gap > 0 ? 'ربما لم تُوزن إحدى الحاويات' : 'ربما وُزنت إحدى الحاويات مرتين'; },
      line1: 'ما ينقص يُبحث عنه في اليوم نفسه، والحاويات ما زالت على الطاولة.', foot: 'مثال مركّب: الدفعة والأوزان والتواريخ والحدّ مخترَعة.',
    },
    rendement: {
      title: 'ثماني حصص تقطيع، ومورّدان',
      alt: `ثماني حصص تقطيع مركّبة للمثال، معلّقة على سكّة؛ وكلما علت البطاقة، زادت الكيلوغرامات القابلة للبيع من كل ${iso(100)} كغ مستلَمة. ${SESS.map((x) => `${iso(x[0])}، المورّد ${iso(x[1])}: ${iso(x[2])} كغ مستلَمة، و${iso(x[3])} كغ قابلة للبيع، أي ${iso(per100(x))} من كل ${iso(100)}`).join('؛ ')}. المورّد ${iso(1)}: ${iso(F1.count)} حصص، و${iso(F1.r)} كغ مستلَمة، و${iso(F1.s)} كغ قابلة للبيع، أي ${iso(F1.y)} من كل ${iso(100)} كغ. المورّد ${iso(2)}: ${iso(F2.count)} حصص، و${iso(F2.r)} كغ مستلَمة، و${iso(F2.s)} كغ قابلة للبيع، أي ${iso(F2.y)} من كل ${iso(100)} كغ. وفي الأسفل، نصفا ذبيحة بوزن ${iso(P1[2])} كغ في الأسبوع نفسه: ${iso(P1[3])} كغ قابلة للبيع من الأول، و${iso(P2[3])} كغ من الثاني، والفارق ${iso(PAIR_GAP)} كغ. مثال مركّب.`,
      header: `الكيلوغرامات القابلة للبيع من كل ${iso(100)} كغ مستلَمة · مثال مركّب`, lead: 'يقارن المحل نفسه بحصصه السابقة، لا برقم عام للمهنة.',
      sup: (k) => `المورّد ${iso(k)}`, sum: (k) => { const b = bySup(k); return `${iso(b.count)} حصص · ${iso(b.r)} كغ مستلَمة · ${iso(b.s)} كغ قابلة للبيع`; }, unit: `من ${iso(100)} كغ`,
      pair: `نصفا ذبيحة بوزن ${iso(P1[2])} كغ، في الأسبوع نفسه`, kg: (x) => kg('ar', x), diff: `الفارق ${iso(PAIR_GAP)} كغ، بالوزن نفسه عند الوصول`,
      line1: 'الوزن نفسه عند الاستلام لا يعطي الوزن نفسه للبيع.', foot: 'مثال مركّب: هذه الأوزان ليست مرجعاً للمهنة.',
    },
    etiquette: {
      title: 'من الميزان إلى الصندوق، دون إعادة كتابة',
      alt: `قطعة موزونة وملصقها وسطرها في الصندوق، مركّبة للمثال. يعرض الميزان ${iso('1.250')} كغ. ويحمل ملصق الجزارة أ: الرقبة، ${iso('1.250')} كغ، الدفعة ${iso(LAB.lot)}، التغليف يوم ${iso(LAB.date)}، ورمزاً شريطياً من ثلاثة عشر رقماً (${iso(CODE)})، ورمزاً ثانياً للدفعة. يقرأ الصندوق الرمز ويكتب السطر: الرقبة، ${iso('1.250')} كغ، الدفعة ${iso(LAB.lot)}، ويُحفظ حتى دون شبكة. ويُقرأ الرمز في أربعة أجزاء: ${iso(LAB.prefix)}، بادئة المحل؛ و${iso(LAB.article)}، الصنف؛ و${iso('01250')}، الوزن بالغرام؛ و${iso(CODE[12])}، رقم التحقّق. ولا تتّسع هذه الأرقام الثلاثة عشر للدفعة. وفي الأسفل، ثلاث طرق لربط ميزان: ربط مباشر ببروتوكول موثَّق، أو قراءة الوزن عبر منفذ تسلسلي أو شبكي، أو الرمز الشريطي وحده. مثال مركّب.`,
      header: 'ملصق واحد وثلاث طرق · مثال مركّب', lead: 'يُقرأ الوزن، ويُختار الصنف مرة واحدة، وتتبعه الدفعة.',
      scale: 'الميزان', w: `${iso('1.250')} كغ`, shop: 'الجزارة أ', cut: 'الرقبة', lot: `الدفعة ${iso(LAB.lot)}`, packed: `التغليف ${iso(LAB.date)}`, qr: 'الدفعة',
      till: 'الصندوق', tillRows: ['الرقبة', `${iso('1.250')} كغ`, `الدفعة ${iso(LAB.lot)}`], off: ['دون شبكة:', 'السطر محفوظ'],
      parts: ['البادئة', 'الصنف', 'الوزن بالغرام', 'التحقّق'], note: 'لا تتّسع هذه الأرقام الثلاثة عشر للدفعة: لها رمزها الخاص.',
      ways: [['ربط مباشر', 'بروتوكول موثَّق،', 'يُرسَل الوزن والدفعة'], ['منفذ تسلسلي أو شبكي', 'يقرأ البرنامج الوزن', 'ويطبع الملصق'], ['الرمز الشريطي وحده', 'الميزان يطبع،', 'والصندوق يقرأ']],
      line1: 'الطريقة الممكنة تتوقّف على طراز الميزان: تُجرَّب قبل البدء.', foot: 'مثال مركّب: المحل والصنف والدفعة والوزن والرمز مخترَعة.',
    },
    trace: {
      title: 'ملصق واحد، ذبيحة واحدة: في الاتجاهين',
      alt: `شجرة الدفعات ليوم ${iso('08/04/2027')}، مركّبة للمثال. سلّم المورّد ${iso(2)} الذبيحة ${iso('L-0405')} (${iso(120)} كغ)، والمورّد ${iso(1)} الذبيحة ${iso('L-0404')} (${iso(120)} كغ). أعطت الذبيحة ${iso('L-0405')} ${iso(TR.cuts.kg)} كغ من القطع و${iso(TR.mince.from['L-0405'])} كغ للمفروم ${iso('H-0408')}؛ وأعطت الذبيحة ${iso('L-0404')} ${iso(TR.mince.from['L-0404'])} كغ للمفروم نفسه، ووزنه ${iso(TR.mince.kg)} كغ. القطع: ${iso(TR.cuts.counter[0])} ملصقاً في المحل (${iso(TR.cuts.counter[1])} كغ)، ووصلان للمطعم أ (${iso(TR.cuts.account[1])} كغ)، و${iso(TR.cuts.stock)} كغ في المخزون. المفروم: ${iso(TR.mince.counter[0])} ملصقاً في المحل (${iso(TR.mince.counter[1])} كغ)، ووصل واحد للمطعم ب (${iso(TR.mince.account[1])} كغ)، و${iso(TR.mince.stock)} كغ في المخزون. اختاروا من أين ينطلق السؤال. من ملصق مفروم: ذبيحتان ومورّدان. من وصل للمطعم أ: ذبيحة واحدة ومورّد واحد. من الذبيحة ${iso('L-0405')}: ${iso(TR_SUM.labels)} ملصقاً، و${iso(TR_SUM.notes)} وصولات، وزبونان بالحساب، و${iso(TR_SUM.stock)} كغ في المخزون. مثال مركّب.`,
      header: 'اختاروا من أين ينطلق السؤال · مثال مركّب', lead: `دفعات يوم ${iso('08/04/2027')}: ما دخل، وما خرج منه.`,
      cols: ['المورّد', 'الذبيحة', 'المنتَج', 'إلى أين ذهب'],
      nodes: {
        s1: [`المورّد ${iso(1)}`], s2: [`المورّد ${iso(2)}`], l04: [iso('L-0404'), `${iso(120)} كغ`], l05: [iso('L-0405'), `${iso(120)} كغ`], cuts: ['القطع', `يوم ${iso('08/04')}`, `${iso(68)} كغ`], mince: [`مفروم ${iso('H-0408')}`, `يوم ${iso('08/04')}`, `${iso(24)} كغ`],
        c1: [`${iso(41)} ملصقاً`, `${iso(52)} كغ، المحل`], c2: ['المطعم أ', `وصلان، ${iso(10)} كغ`], c3: ['في المخزون', `${iso(6)} كغ`], m1: [`${iso(30)} ملصقاً`, `${iso(15)} كغ، المحل`], m2: ['المطعم ب', `وصل واحد، ${iso(6)} كغ`], m3: ['في المخزون', `${iso(3)} كغ`],
      },
      kg: (x) => kg('ar', x),
      ask: { label: '«هذا المفروم، من أين جاء؟»', note: '«وقطع هذا الوصل، من أين؟»', carc: `«الذبيحة ${iso('L-0405')}، إلى أين ذهبت؟»` },
      counts: { label: ['ملصق', 'دفعة مفروم', 'ذبيحتان', 'مورّدان'], note: ['وصل', 'حصة', 'ذبيحة', 'مورّد'], carc: ['ملصقاً', 'وصولات', 'زبونان بالحساب', 'كغ في المخزون'] },
      line1: 'يُقرأ الجواب في دقيقة، في هذا الاتجاه أو في ذاك.', foot: 'مثال مركّب: الدفعات والأوزان والزبائن والأعداد مخترَعة.',
    },
    commandes: {
      title: 'الوعد بما في الخرفان فعلاً',
      alt: `طلبات أسبوع مزدحم، مركّبة للمثال: ${iso(40)} كتفاً، و${iso(26)} فخذاً، و${iso(14)} صفّ ضلوع، و${iso(9)} رقاب. ويعدّ جدول التقطيع الخاص بالمحل لكل خروف كتفين، وفخذين، وصفّي ضلوع، ورقبة واحدة. غيّروا عدد الخرفان المنتظرة من ${iso(ORD_MIN)} إلى ${iso(ORD_MAX)}. مع ${iso(6)} خرفان: ${iso(12)} كتفاً موعوداً بها و${iso(28)} في قائمة الانتظار؛ و${iso(12)} فخذاً و${iso(14)} في الانتظار؛ و${iso(12)} صفّ ضلوع و${iso(2)} في الانتظار؛ و${iso(6)} رقاب و${iso(3)} في الانتظار. ويلزم ${iso(ORD_ALL)} خروفاً لتلبية ${iso(40)} كتفاً، فيبقى حينها ${iso(14)} فخذاً و${iso(26)} صفّ ضلوع و${iso(11)} رقبة للبيع بطريقة أخرى. مثال مركّب.`,
      header: 'غيّروا عدد الخرفان المنتظرة · مثال مركّب', lead: 'يقول جدول التقطيع كم قطعة يمكن أن يعطيها كل خروف.',
      lambs: 'الخرفان المنتظرة', cut: CUT.ar, asked: (x) => `المطلوب ${iso(x)}`, per: (x) => `لكل خروف: ${iso(x)}`,
      got: (a, b) => `موعود ${iso(a)} · انتظار ${iso(b)}`, free: (x) => `ما زال متاحاً: ${iso(x)}`,
      counts: ['القطع المطلوبة', 'الموعود بها', 'في قائمة الانتظار'],
      state: (v) => { const s = ordSum(v); return s.wait ? `لتلبية كل الأكتاف المطلوبة: ${iso(ORD_ALL)} خروفاً` : `كل الطلبات موعود بها؛ وبقي للبيع ${iso(s.free)} قطعة`; },
      line1: 'الرفض يُقال يوم الطلب، لا يوم الاستلام.', foot: 'مثال مركّب: الطلبات وجدول التقطيع مخترَعة.',
    },
  },
};
