// Data, simulation and words of the figures of encheres-theatre.mjs (DRAWN) and of the reader controls shown above them
// (CONTROLS), in French, English and Arabic. Everything is a constructed example: the company that sells twelve lots of used
// equipment, the four bidders and their paddles, the amounts (in thousands of dinars, invented for the arithmetic, not market
// prices), the times and the disputes. The figures, the sentences under them and the check script all use the functions below.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit, montants inventés pour le calcul.', en: 'Constructed example, amounts invented for the arithmetic.', ar: 'مثال مركّب، والمبالغ مخترعة من أجل الحساب.' };
export const nf = (l, n) => { const s = String(n); return s.length < 4 || l === 'ar' ? s : s.replace(/(\d)(?=(\d{3})+$)/g, l === 'en' ? '$1,' : '$1\u00a0'); };
// seconds are counted from the announced end, 20:00:00
export const at = (sec, l = 'en') => { const t = 72000 + sec; const w = Math.floor(t + 1e-6); const d = Math.round((t - w) * 10); const p = (n) => String(n).padStart(2, '0'); return `${p(Math.floor(w / 3600))}:${p(Math.floor(w / 60) % 60)}:${p(w % 60)}${d ? `${l === 'fr' ? ',' : '.'}${d}` : ''}`; };
export const WHO = { fr: ['Nadia', 'Karim', 'Lina', 'Sofiane'], en: ['Nadia', 'Karim', 'Lina', 'Sofiane'], ar: ['نادية', 'كريم', 'لينا', 'سفيان'] };
export const STEP = 10; export const MINUTE = 60;

// ── 1. the forklift: six messages, three ways to hold the sale ────────────
export const SC_OPT = ['groupe', 'telephone', 'serveur']; export const SC_DEF = 'groupe';
export const OPENING = 640;
export const MSGS = [
  { who: 0, v: 640, sent: -50, got: -49 }, { who: 1, v: 650, sent: -29, got: -28 }, { who: 3, v: 0, sent: -20, got: -19 },
  { who: 2, v: 660, sent: -8, got: -7.4 }, { who: 0, v: 660, sent: -8, got: -7.1 }, { who: 1, v: 670, sent: -2, got: 6 },
];
export const SAID = 660; export const SAID_AT = 120;
// what happens to each message, who wins, at what bid, how many people believe they won
export const hold = (k) => {
  if (k === 'groupe') { const same = MSGS.filter((m) => m.v === SAID).map((m) => m.who); return { marks: MSGS.map((m) => (!m.v ? 'flou' : m.v === SAID ? 'double' : m.got > 0 ? 'tard' : 'lu')), win: -1, price: SAID, believe: [...new Set(same)], end: SAID_AT }; }
  if (k === 'telephone') {
    // every phone decides alone: its own clock, its own idea of the price
    const seen = Math.max(...MSGS.filter((m) => m.got < 0).map((m) => m.v)); const ok = MSGS.filter((m) => m.v && m.sent < 0);
    const top = ok.reduce((a, m) => (m.v > a.v ? m : a), { v: 0 });
    return { marks: MSGS.map((m) => (m.v ? 'note' : 'vide')), win: top.who, price: top.v, believe: [...new Set(ok.filter((m) => m.v >= seen).map((m) => m.who))], end: 0 };
  }
  // one queue, one clock, an end that moves
  let price = OPENING - STEP; let end = 0; let win = -1; const min = [];
  const marks = [...MSGS].map((m) => { if (!m.v) return 'vide'; if (m.got >= end) return 'fini'; if (m.v < price + STEP) { min.push(price + STEP); return 'refus'; } price = m.v; win = m.who; if (end - m.got <= MINUTE) end = m.got + MINUTE; return 'ok'; });
  return { marks, win, price, believe: [win], end, need: min[0] };
};

// ── 2. the generator: a last bid, three answers, an end that moves or not ─
export const CO = { min: 2, max: 90, step: 4, def: 10 };
export const LAST = { who: 2, v: 310 };
export const REP = [{ who: 0, v: 320, t: 20 }, { who: 1, v: 330, t: 55 }, { who: 3, v: 340, t: 125 }];
export const finish = (s, extend) => {
  let end = 0; const touch = (t) => { if (extend && end - t <= MINUTE) end = t + MINUTE; }; let lead = LAST; touch(-s); const first = end; const taken = [];
  REP.forEach((r) => { const t = r.t - s; if (t < end) { taken.push(r); lead = r; touch(t); } });
  return { first, end, taken, lead };
};

// ── 3. the van: a maximum entered in advance, then three offers ───────────
export const SO = { min: 650, max: 750, step: 10, def: 750 };
export const FLOOR = 600;
export const OFFERS = [{ who: 1, v: 640 }, { who: 2, v: 690 }, { who: 1, v: 720 }];
export const proxy = (max) => {
  let lead = { who: 0, max }; let price = FLOOR; const steps = [{ who: 0, v: max, lead: 0, price }];
  OFFERS.forEach((o) => { if (o.v > lead.max) { price = Math.min(o.v, lead.max + STEP); lead = { who: o.who, max: o.v }; } else price = Math.min(lead.max, o.v + STEP); steps.push({ who: o.who, v: o.v, lead: lead.who, price }); });
  return { steps, price, win: lead.who, spare: lead.who === 0 ? max - price : 0 };
};

// ── 4. the shelving: one bid of 160 and four accidents of the network ─────
export const GU_OPT = ['perdue', 'double', 'avance', 'coupure']; export const GU_DEF = 'perdue';
export const TICKET = 41; export const BEFORE = 150; export const MINE = 160; export const RIVAL = 170; export const FAST = 8; export const CUT = 20;
const SENT = { perdue: [-12, -9], double: [-12, -11.7], avance: [-3], coupure: [] };
export const counter = (k) => { const book = []; const ans = SENT[k].map((t) => { const old = book.find((b) => b.id === TICKET); if (old) return 'same'; book.push({ id: TICKET, v: MINE, t }); return 'ok'; }); return { asked: SENT[k].length, book, ans, price: k === 'coupure' ? RIVAL : MINE, next: (k === 'coupure' ? RIVAL : MINE) + STEP }; };

// ── 5. eight disputes and the rules that close them ───────────────────────
export const SA_OPT = ['acces', 'prolonge', 'reserve', 'saut', 'journal'];
export const SA_DEF = { acces: true, prolonge: true, reserve: false, saut: false, journal: true };
export const DISPUTES = [['prolonge'], ['saut'], ['acces'], ['reserve'], ['journal'], ['reserve', 'journal'], ['acces', 'journal'], null];
export const closedBy = (i, s) => !!DISPUTES[i] && DISPUTES[i].every((r) => s[r]);
export const closed = (s) => span(0, DISPUTES.length - 1).filter((i) => closedBy(i, s));
export const opened = (s) => span(0, DISPUTES.length - 1).filter((i) => !closedBy(i, s));

// ── the sentences under the controls ──────────────────────────────────────
const and = { fr: ' et ', en: ' and ', ar: ' و' };
const names = (l, a) => { const n = a.map((i) => WHO[l][i]); return n.length < 2 ? n.join('') : (l === 'fr' || l === 'en' ? `${n.slice(0, -1).join(', ')}${and[l]}${n.at(-1)}` : n.join(' و')); };
const scSay = (l) => (k) => {
  const h = hold(k); const n = h.believe.length; const w = names(l, h.believe); const late = MSGS.at(-1);
  if (l === 'fr') return `${{ groupe: `Groupe de discussion : à ${at(SAID_AT)}, le vendeur écrit « ${SAID}, vendu ». Qui a gagné ? On ne sait pas. Se croient gagnantes : ${n} personnes (${w}). Et Karim montre son ${late.v}, envoyé à ${at(late.sent)}.`, telephone: `Site avec la montre du téléphone : ${h.price} pour Karim dans la base. Mais chaque téléphone a fini tout seul. Se croient gagnantes : ${n} personnes (${w}). Le bon nom, et aucune preuve.`, serveur: `Plateforme avec une seule horloge et une seule file : ${h.price} pour Karim, fin à ${at(h.end)}. Le second ${SAID} a reçu tout de suite « il faut ${h.need} ». Se croit gagnante : ${n} personne, et le journal le montre.` }[k]} ${EX.fr}`;
  if (l === 'en') return `${{ groupe: `Chat group: at ${at(SAID_AT)} the seller writes “${SAID}, sold”. Who won? Nobody can say. People who believe they won: ${n} (${w}). And Karim shows his ${late.v}, sent at ${at(late.sent)}.`, telephone: `Website with the phone’s own clock: ${h.price} for Karim in the database. But every phone finished on its own. People who believe they won: ${n} (${w}). The right name, and no proof.`, serveur: `Platform with one clock and one queue: ${h.price} for Karim, end at ${at(h.end)}. The second ${SAID} got “${h.need} needed” at once. People who believe they won: ${n}, and the journal shows it.` }[k]} ${EX.en}`;
  return `${{ groupe: `مجموعة محادثة: عند الساعة ${at(SAID_AT)} يكتب البائع «${SAID}، تم البيع». من فاز؟ لا أحد يعرف. عدد من يظنون أنهم فازوا: ${n} (${w}). وكريم يُظهر عرضه ${late.v} الذي أرسله عند الساعة ${at(late.sent)}.`, telephone: `موقع يعتمد ساعة الهاتف: في قاعدة البيانات فاز كريم بمبلغ ${h.price}. لكن كل هاتف أنهى البيع وحده. عدد من يظنون أنهم فازوا: ${n} (${w}). الاسم صحيح، ولا دليل عليه.`, serveur: `منصة بساعة واحدة وطابور واحد: فاز كريم بمبلغ ${h.price}، والنهاية عند الساعة ${at(h.end)}. وصاحبة العرض الثاني بمبلغ ${SAID} رأت فوراً «المطلوب ${h.need}». عدد من يظنون أنهم فازوا: ${n}، والسجل يبيّن ذلك.` }[k]} ${EX.ar}`;
};
const hoSay = (l) => (s) => {
  const a = finish(s, true); const b = finish(s, false); const m = a.first > 0; const N = WHO[l]; const v = a.taken.map((r) => r.v);
  if (l === 'fr') return `Dernière mise de Lina, ${LAST.v}, à ${at(-s)}, soit ${s} s avant la fin. ${m ? `La fin passe à ${at(a.first)}` : `Il reste plus d’une minute : la fin reste à ${at(0)} pour l’instant`}. Réponses acceptées ensuite : ${v.length} (${v.join(' et ')}). Fin réelle : ${at(a.end)}, après une minute de silence, et ${N[a.lead.who]} gagne à ${a.lead.v}. Sans prolongation : ${b.taken.length} réponse${b.taken.length > 1 ? 's' : ''}, et ${N[b.lead.who]} gagne à ${b.lead.v}. ${EX.fr}`;
  if (l === 'en') return `Lina’s last bid, ${LAST.v}, arrives at ${at(-s)}, ${s} s before the end. ${m ? `The end moves to ${at(a.first)}` : `More than a minute is left: the end stays at ${at(0)} for now`}. Answers accepted afterwards: ${v.length} (${v.join(' and ')}). Real end: ${at(a.end)}, after one minute of silence, and ${N[a.lead.who]} wins at ${a.lead.v}. Without extension: ${b.taken.length} answer${b.taken.length === 1 ? '' : 's'}, and ${N[b.lead.who]} wins at ${b.lead.v}. ${EX.en}`;
  return `آخر عرض من لينا، ${LAST.v}، يصل عند الساعة ${at(-s)}، والثواني الباقية ${s}. ${m ? `تنتقل النهاية إلى الساعة ${at(a.first)}` : `بقي أكثر من دقيقة: تبقى النهاية عند الساعة ${at(0)} في هذه اللحظة`}. الردود المقبولة بعده: ${v.length} (${v.join(' و')}). النهاية الفعلية: ${at(a.end)}، بعد دقيقة من الصمت، والفائز ${N[a.lead.who]} بمبلغ ${a.lead.v}. ومن دون تمديد: عدد الردود ${b.taken.length}، والفوز لصالح ${N[b.lead.who]} بمبلغ ${b.lead.v}. ${EX.ar}`;
};
const soSay = (l) => (m) => {
  const r = proxy(m); const p = r.steps.map((x) => x.price); const chain = l === 'ar' ? p.join('، ثم ') : l === 'en' ? p.join(', then ') : p.join(', puis '); const tie = OFFERS.some((o) => o.v === m) && r.win === 0; const mine = r.win === 0;
  if (l === 'fr') return `Maximum de Nadia : ${m}. Prix affiché après chaque étape : ${chain}. ${mine ? `Nadia gagne à ${r.price}${tie ? ' : à égalité, le maximum entré en premier passe devant' : ''}. Marge jamais montrée : ${m} − ${r.price} = ${r.spare}.` : `Son maximum est dépassé, elle est prévenue. Karim gagne à ${r.price}.`} ${EX.fr}`;
  if (l === 'en') return `Nadia’s maximum: ${m}. Price shown after each step: ${chain}. ${mine ? `Nadia wins at ${r.price}${tie ? ': on a tie, the maximum entered first goes ahead' : ''}. Margin never shown: ${m} − ${r.price} = ${r.spare}.` : `Her maximum is passed and she is told. Karim wins at ${r.price}.`} ${EX.en}`;
  return `الحدّ الأقصى لنادية: ${m}. السعر الظاهر بعد كل خطوة: ${chain}. ${mine ? `تفوز نادية بمبلغ ${r.price}${tie ? '، فعند التساوي يتقدّم الحدّ الذي سُجّل أولاً' : ''}. الهامش الذي لم يظهر لأحد: ${m} − ${r.price} = ${r.spare}.` : `تجاوز الآخرون حدّها الأقصى، وقد أُخبرت بذلك. يفوز كريم بمبلغ ${r.price}.`} ${EX.ar}`;
};
const guSay = (l) => (k) => {
  const c = counter(k); const n = c.book.length;
  if (l === 'fr') return `${{ perdue: `La réponse s’est perdue. Le téléphone redemande avec le même numéro, ${TICKET}, et lit : acceptée à ${MINE}.`, double: `Deux appuis, un seul numéro, ${TICKET}. Le serveur reconnaît le second et répète sa réponse : acceptée à ${MINE}.`, avance: `La montre du téléphone dit ${at(-3 + FAST)}, le serveur dit ${at(-3)}. L’écran suit le serveur : il reste 3 s, et ${MINE} est acceptée.`, coupure: `Coupure de ${CUT} s : rien n’est parti, et le téléphone le dit. Au retour, le prix est à ${RIVAL}. Il propose ${c.next}, il ne l’envoie pas tout seul.` }[k]} Demandes reçues : ${c.asked}. Mises écrites : ${n}. ${EX.fr}`;
  if (l === 'en') return `${{ perdue: `The answer got lost. The phone asks again with the same number, ${TICKET}, and reads: accepted at ${MINE}.`, double: `Two taps, one number, ${TICKET}. The server recognises the second and repeats its answer: accepted at ${MINE}.`, avance: `The phone’s clock says ${at(-3 + FAST)}, the server says ${at(-3)}. The screen follows the server: 3 s are left, and ${MINE} is accepted.`, coupure: `A cut of ${CUT} s: nothing left the phone, and it says so. On return the price is ${RIVAL}. It offers ${c.next}, it does not send it by itself.` }[k]} Requests received: ${c.asked}. Bids written: ${n}. ${EX.en}`;
  return `${{ perdue: `ضاع الجواب في الطريق. يسأل الهاتف من جديد بالرقم نفسه، ${TICKET}، فيقرأ: قُبل العرض ${MINE}.`, double: `ضغطتان ورقم واحد، ${TICKET}. يتعرّف الخادم على الثانية ويكرّر جوابه: قُبل العرض ${MINE}.`, avance: `ساعة الهاتف تقول ${at(-3 + FAST)}، والخادم يقول ${at(-3)}. تتبع الشاشة الخادم: بقيت 3 ثوانٍ، والعرض ${MINE} مقبول.`, coupure: `انقطاع مدته بالثواني ${CUT}: لم يخرج شيء من الهاتف، وهو يقول ذلك. وعند العودة صار السعر ${RIVAL}. يقترح الهاتف ${c.next} ولا يرسله وحده.` }[k]} الطلبات المستلمة: ${c.asked}. العروض المكتوبة: ${n}. ${EX.ar}`;
};
const RNAME = {
  fr: ['accès vérifié', 'prolongation', 'réserve écrite', 'grand saut confirmé', 'journal'],
  en: ['checked access', 'extension', 'written reserve', 'large jump confirmed', 'journal'],
  ar: ['دخول متحقَّق منه', 'التمديد', 'سعر أدنى مكتوب', 'تأكيد القفزة الكبيرة', 'السجل'],
};
const saSay = (l) => (s) => {
  const on = SA_OPT.map((k, i) => (s[k] ? RNAME[l][i] : '')).filter(Boolean); const a = closed(s).map((i) => i + 1); const b = opened(s).map((i) => i + 1); const T = DISPUTES.length; const J = l === 'ar' ? '، ' : ', ';
  if (l === 'fr') return `${on.length ? `Règles allumées, ${on.length} sur 5 : ${on.join(J)}.` : 'Aucune règle allumée, 0 sur 5.'} Litiges réglés : ${a.length} sur ${T}${a.length ? ` (n° ${a.join(J)})` : ''}. Encore ouverts : ${b.length} (n° ${b.join(J)}).${b.length === 1 ? ' Le dernier ne se règle pas avec une règle : il faut dire le défaut sur la page du lot.' : ''} ${EX.fr}`;
  if (l === 'en') return `${on.length ? `Rules on, ${on.length} of 5: ${on.join(J)}.` : 'No rule on, 0 of 5.'} Disputes closed: ${a.length} of ${T}${a.length ? ` (no. ${a.join(J)})` : ''}. Still open: ${b.length} (no. ${b.join(J)}).${b.length === 1 ? ' The last one is not closed by a rule: the fault must be written on the lot page.' : ''} ${EX.en}`;
  return `${on.length ? `القواعد المفعّلة، ${on.length} من 5: ${on.join(J)}.` : 'لا قاعدة مفعّلة، 0 من 5.'} النزاعات المحلولة: ${a.length} من ${T}${a.length ? ` (رقم ${a.join(J)})` : ''}. الباقية مفتوحة: ${b.length} (رقم ${b.join(J)}).${b.length === 1 ? ' الأخير لا تحلّه قاعدة: يجب ذكر العيب في صفحة القطعة.' : ''} ${EX.ar}`;
};

export const CONTROLS = {
  fr: {
    scene: { label: 'La vente se tient', options: ['Dans un groupe de discussion', 'Sur un site, montre du téléphone', 'Sur une plateforme, horloge du serveur'], say: scSay('fr') },
    horloge: { label: 'La dernière mise arrive, avant la fin', format: (v) => `${v} s`, say: hoSay('fr') },
    souffleur: { label: 'Maximum de Nadia', format: (v) => String(v), say: soSay('fr') },
    guichet: { label: 'Ce qui arrive', options: ['Réponse perdue', 'Bouton pressé deux fois', 'Téléphone en avance de 8 s', 'Réseau coupé 20 s'], say: guSay('fr') },
    salle: { label: 'Règles', options: ['Accès vérifié', 'Prolongation', 'Réserve écrite', 'Grand saut confirmé', 'Journal'], say: saSay('fr') },
  },
  en: {
    scene: { label: 'The sale is held', options: ['In a chat group', 'On a website, phone clock', 'On a platform, server clock'], say: scSay('en') },
    horloge: { label: 'The last bid arrives, before the end', format: (v) => `${v} s`, say: hoSay('en') },
    souffleur: { label: 'Nadia’s maximum', format: (v) => String(v), say: soSay('en') },
    guichet: { label: 'What happens', options: ['Answer lost', 'Button pressed twice', 'Phone 8 s ahead', 'Network cut for 20 s'], say: guSay('en') },
    salle: { label: 'Rules', options: ['Checked access', 'Extension', 'Written reserve', 'Large jump confirmed', 'Journal'], say: saSay('en') },
  },
  ar: {
    scene: { label: 'أين يجري المزاد', options: ['في مجموعة محادثة', 'في موقع، بساعة الهاتف', 'في منصة، بساعة الخادم'], say: scSay('ar') },
    horloge: { label: 'وصول آخر عرض قبل النهاية، بالثواني', format: (v) => String(v), say: hoSay('ar') },
    souffleur: { label: 'الحدّ الأقصى لنادية', format: (v) => String(v), say: soSay('ar') },
    guichet: { label: 'ما الذي يحدث', options: ['ضاع الجواب', 'ضغطتان على الزر', 'ساعة الهاتف متقدمة', 'انقطعت الشبكة'], say: guSay('ar') },
    salle: { label: 'القواعد', options: ['دخول متحقَّق منه', 'التمديد', 'سعر أدنى مكتوب', 'تأكيد القفزة الكبيرة', 'السجل'], say: saSay('ar') },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Lots, mises, preuves · 2027', title: ['Site', 'd’enchères'], titleSize: 132, subtitle: ['Les dix dernières secondes,', 'et un seul gagnant'] },
    scene: {
      l: 'fr', title: 'Un chariot, six messages, trois ventes', header: 'Montants inventés, en milliers de dinars. Fin : 20:00:00.',
      alt: 'Une scène de théâtre avec un chariot élévateur en contreplaqué et quatre enchérisseurs. Six messages identiques. Dans un groupe de discussion : pas de gagnant sûr, 2 personnes se croient gagnantes. Sur un site qui suit la montre du téléphone : Karim à 670, et 3 personnes se croient gagnantes. Sur une plateforme avec une seule horloge et une seule file : Karim à 670, 1 seule personne.',
      cols: ['Qui', 'Dit', 'Envoyé', 'Reçu', 'Résultat'], me: '« moi »', marks: { lu: 'lu', flou: 'combien ?', double: 'lequel ?', tard: 'trop tard ?', note: 'notée', vide: 'sans montant', ok: 'acceptée', refus: 'il faut 670' },
      sign: { groupe: ['Fin : quand le', 'vendeur a pu'], telephone: ['Fin : la montre', 'du téléphone'], serveur: ['Fin : l’horloge', 'du serveur'] },
      win: 'Gagnant', nobody: 'on ne sait pas', at: 'Mise', believe: 'Se croient gagnants', line1: { groupe: 'Deux « 660 » dans la même seconde.', telephone: 'Le bon nom, mais aucune preuve.', serveur: 'Un seul gagnant, et un journal pour le montrer.' }, foot: 'Exemple construit. Ce ne sont pas des prix de marché.',
    },
    horloge: {
      l: 'fr', title: 'Le rideau attend une minute de silence', header: 'Le groupe électrogène. Une dernière mise, trois réponses prêtes.',
      alt: 'Les coulisses : une horloge, une corde, un contrepoids. Quand la dernière mise arrive à 10 secondes de la fin, la fin passe à 20:00:50, deux réponses sont acceptées et la vente finit à 20:01:45, gagnée par Karim à 330. Sans prolongation, aucune réponse, et Lina gagne à 310.',
      left: 'secondes', moves: 'La fin passe à', stays: 'La fin reste à', without: 'Sans prolongation', withx: 'Avec prolongation', end: 'Fin réelle', ans: ['réponse', 'réponses'], line1: 'Avec la règle, le résultat ne dépend plus du doigt.', foot: 'Montants inventés, en milliers. ✓ acceptée · ✗ arrivée trop tard',
    },
    souffleur: {
      l: 'fr', title: 'Le carnet du souffleur', header: 'La fourgonnette. Nadia n’est pas devant l’écran.',
      alt: 'Un livre ouvert dans le trou du souffleur. Nadia a écrit un maximum de 750. Prix affichés : 600, puis 650, puis 700, puis 730. Nadia gagne à 730, et sa marge de 20 n’est jamais montrée. Avec un maximum de 700, Karim gagne à 710.',
      chair: 'Chaise de Nadia', left: 'Ce qui arrive', right: 'Ce que la salle voit', secret: 'Nadia : maximum', offer: 'propose', leads: 'en tête', price: 'Prix final', win: ['Gagnante', 'Gagnant', 'Gagnante'], spare: 'Marge cachée', passed: 'Nadia dépassée', max: 'maximum', line1: 'Pas de mise : 10. À égalité, le premier maximum gagne.', foot: 'Montants inventés pour le calcul, en milliers de dinars.',
    },
    guichet: {
      l: 'fr', title: 'Un guichet, une file, un carnet', header: 'Vous misez 160 sur les rayonnages. Le réseau fait des siennes.',
      alt: 'Une main tient un téléphone devant un guichet de théâtre. Réponse perdue : 2 demandes reçues, 1 mise écrite. Bouton pressé deux fois : 2 demandes, 1 mise. Téléphone en avance de 8 secondes : 1 demande, 1 mise. Réseau coupé 20 secondes : 0 demande, 0 mise, et le téléphone le dit.',
      booth: 'Guichet', book: 'Carnet du serveur', none: 'rien d’écrit', other: 'autre mise', no: 'n°', same: 'même n°', phone: { perdue: ['Envoyée', 'Sans réponse', 'On redemande', 'Acceptée'], double: ['Appui 1', 'Appui 2', 'Même numéro', 'Acceptée'], avance: ['Ma montre', '20:00:05', 'Reste 3 s', 'Acceptée'], coupure: ['Pas de réseau', 'Rien n’est parti', 'Retour : 170', 'Miser 180 ?'] },
      asked: 'Demandes reçues', wrote: 'Mises écrites', verdict: { perdue: 'Redemander n’est pas miser une seconde fois.', double: 'Deux appuis, un numéro, une mise.', avance: 'L’écran montre l’heure du serveur.', coupure: 'Ce qui n’est pas parti est dit, clairement.' }, foot: 'Exemple construit, montants inventés pour le calcul.',
    },
    salle: {
      l: 'fr', title: 'La salle, vue du balcon', header: 'Huit réclamations. Une raquette levée = un litige ouvert.',
      alt: 'Une salle de théâtre vue du balcon, avec huit personnes numérotées. Avec l’accès vérifié, la prolongation et le journal : 4 litiges réglés sur 8, 4 encore ouverts. Avec les cinq règles : 7 réglés, 1 ouvert, la fissure qui n’était pas dite.',
      rules: ['Accès', 'Prolonger', 'Réserve', 'Grand saut', 'Journal'], done: 'Litiges réglés', open: 'Encore ouverts', st: ['ouvert', 'réglé'],
      items: ['Battu à 2 secondes de la fin', '6 600 tapé au lieu de 660', 'Personne ne connaît le gagnant', 'Parti trop bas, le vendeur refuse', '« Ma mise a disparu »', 'Réserve changée pendant la vente', 'Deux comptes qui se répondent', 'La fissure n’était pas dite'],
      line1: 'Le n° 8 se règle avec une photo, pas une règle.', foot: 'Exemple construit, montants inventés. ✓ réglé · ! ouvert',
    },
  },
  en: {
    cover: { eyebrow: 'Lots, bids, proof · 2027', title: ['Auction', 'website'], titleSize: 140, subtitle: ['The last ten seconds,', 'and one single winner'] },
    scene: {
      l: 'en', title: 'One forklift, six messages, three sales', header: 'Invented amounts, in thousands of dinars. End: 20:00:00.',
      alt: 'A theatre stage with a plywood forklift and four bidders. The same six messages. In a chat group: no certain winner, 2 people believe they won. On a website that follows the phone’s clock: Karim at 670, and 3 people believe they won. On a platform with one clock and one queue: Karim at 670, 1 person only.',
      cols: ['Who', 'Says', 'Sent', 'Received', 'Result'], me: '“me”', marks: { lu: 'read', flou: 'how much?', double: 'which one?', tard: 'too late?', note: 'recorded', vide: 'no amount', ok: 'accepted', refus: '670 needed' },
      sign: { groupe: ['End: when the', 'seller could'], telephone: ['End: by each', 'phone’s clock'], serveur: ['End: by the', 'server’s clock'] },
      win: 'Winner', nobody: 'nobody can say', at: 'Bid', believe: 'Believe they won', line1: { groupe: 'Two bids of 660 in the same second.', telephone: 'The right name, but no proof.', serveur: 'One winner, and a journal to show it.' }, foot: 'Constructed example. These are not market prices.',
    },
    horloge: {
      l: 'en', title: 'The curtain waits for a minute of silence', header: 'The generator. One last bid, three answers ready.',
      alt: 'Backstage: a clock, a rope, a counterweight. When the last bid arrives 10 seconds before the end, the end moves to 20:00:50, two answers are accepted and the sale ends at 20:01:45, won by Karim at 330. Without extension, no answer, and Lina wins at 310.',
      left: 'seconds', moves: 'The end moves to', stays: 'The end stays at', without: 'Without extension', withx: 'With extension', end: 'Real end', ans: ['answer', 'answers'], line1: 'With the rule, the result no longer depends on a finger.', foot: 'Invented amounts, in thousands. ✓ accepted · ✗ arrived too late',
    },
    souffleur: {
      l: 'en', title: 'The prompter’s book', header: 'The van. Nadia is not in front of the screen.',
      alt: 'An open book in the prompter’s box. Nadia wrote a maximum of 750. Prices shown: 600, then 650, then 700, then 730. Nadia wins at 730, and her margin of 20 is never shown. With a maximum of 700, Karim wins at 710.',
      chair: 'Nadia’s chair', left: 'What happens', right: 'What the room sees', secret: 'Nadia: maximum', offer: 'offers', leads: 'leads', price: 'Final price', win: ['Winner', 'Winner', 'Winner'], spare: 'Hidden margin', passed: 'Nadia outbid', max: 'maximum', line1: 'Bid step: 10. On a tie, the first maximum wins.', foot: 'Amounts invented for the arithmetic, in thousands of dinars.',
    },
    guichet: {
      l: 'en', title: 'One window, one queue, one book', header: 'You bid 160 on the shelving. The network misbehaves.',
      alt: 'A hand holds a phone in front of a theatre ticket window. Answer lost: 2 requests received, 1 bid written. Button pressed twice: 2 requests, 1 bid. Phone 8 seconds ahead: 1 request, 1 bid. Network cut for 20 seconds: 0 requests, 0 bids, and the phone says so.',
      booth: 'Tickets', book: 'Server’s book', none: 'nothing written', other: 'other bid', no: 'no.', same: 'same no.', phone: { perdue: ['Sent', 'No answer', 'Asking again', 'Accepted'], double: ['Tap 1', 'Tap 2', 'Same number', 'Accepted'], avance: ['My clock', '20:00:05', '3 s left', 'Accepted'], coupure: ['No network', 'Nothing sent', 'Back: 170', 'Bid 180?'] },
      asked: 'Requests received', wrote: 'Bids written', verdict: { perdue: 'Asking again is not bidding twice.', double: 'Two taps, one number, one bid.', avance: 'The screen shows the server’s time.', coupure: 'What did not leave is said, clearly.' }, foot: 'Constructed example, amounts invented for the arithmetic.',
    },
    salle: {
      l: 'en', title: 'The house, seen from the balcony', header: 'Eight complaints. A raised paddle = an open dispute.',
      alt: 'A theatre seen from the balcony, with eight numbered people. With checked access, extension and the journal: 4 disputes of 8 closed, 4 still open. With all five rules: 7 closed, 1 open, the crack that was not mentioned.',
      rules: ['Access', 'Extension', 'Reserve', 'Large jump', 'Journal'], done: 'Disputes closed', open: 'Still open', st: ['open', 'closed'],
      items: ['Outbid 2 seconds before the end', '6,600 typed instead of 660', 'Nobody knows the winner', 'Went too low, the seller refuses', '“My bid has disappeared”', 'Reserve changed during the sale', 'Two accounts answering each other', 'The crack was not mentioned'],
      line1: 'No. 8 is not closed by a rule, but by a photo.', foot: 'Constructed example, invented amounts. ✓ closed · ! open',
    },
  },
  ar: {
    cover: { eyebrow: 'قطع وعروض وأدلة · 2027', title: ['موقع', 'مزادات'], titleSize: 118, subtitle: ['الثواني العشر الأخيرة،', 'وفائز واحد لا أكثر'] },
    scene: {
      l: 'ar', title: 'رافعة واحدة، ست رسائل، ثلاث طرق للبيع', header: 'مبالغ مخترعة، بآلاف الدنانير. النهاية المعلنة: 20:00:00.',
      alt: 'خشبة مسرح عليها رافعة شوكية من الخشب وأربعة مزايدين. الرسائل الست نفسها. في مجموعة محادثة: لا فائز مؤكداً، و2 يظنان أنهما فازا. وفي موقع يتبع ساعة الهاتف: كريم بمبلغ 670، و3 يظنون أنهم فازوا. وفي منصة بساعة واحدة وطابور واحد: كريم بمبلغ 670، وشخص 1 فقط.',
      cols: ['من', 'يقول', 'أُرسل', 'وصل', 'النتيجة'], me: '«أنا»', marks: { lu: 'قُرئ', flou: 'كم؟', double: 'أيّهما؟', tard: 'متأخر؟', note: 'سُجّل', vide: 'بلا مبلغ', ok: 'مقبول', refus: 'المطلوب 670' },
      sign: { groupe: ['النهاية: حين', 'استطاع البائع'], telephone: ['النهاية: ساعة', 'كل هاتف'], serveur: ['النهاية: ساعة', 'الخادم'] },
      win: 'الفائز', nobody: 'لا أحد يعرف', at: 'العرض', believe: 'يظنون أنهم فازوا', line1: { groupe: 'عرضان بمبلغ 660 في الثانية نفسها.', telephone: 'الاسم صحيح، لكن لا دليل عليه.', serveur: 'فائز واحد، وسجل يبيّن ذلك.' }, foot: 'مثال مركّب. هذه ليست أسعار السوق.',
    },
    horloge: {
      l: 'ar', title: 'الستار ينتظر دقيقة من الصمت', header: 'المولّد الكهربائي. عرض أخير وثلاثة ردود جاهزة.',
      alt: 'كواليس المسرح: ساعة وحبل وثقل موازن. حين يصل آخر عرض قبل النهاية بعدد من الثواني هو 10، تنتقل النهاية إلى 20:00:50، ويُقبل ردّان، وينتهي البيع عند 20:01:45 بفوز كريم بمبلغ 330. ومن دون تمديد لا يصل أي ردّ، وتفوز لينا بمبلغ 310.',
      left: 'الثواني الباقية', moves: 'النهاية تنتقل إلى', stays: 'النهاية تبقى عند', without: 'من دون تمديد', withx: 'مع التمديد', end: 'النهاية الفعلية', ans: ['الردود:', 'الردود:'], line1: 'مع القاعدة، لا تتوقف النتيجة على سرعة الإصبع.', foot: 'مبالغ مخترعة، بالآلاف. ✓ مقبول · ✗ وصل متأخراً',
    },
    souffleur: {
      l: 'ar', title: 'دفتر الملقّن', header: 'الشاحنة الصغيرة. نادية ليست أمام الشاشة.',
      alt: 'كتاب مفتوح عند الملقّن. كتبت نادية حدّاً أقصى هو 750. الأسعار الظاهرة: 600، ثم 650، ثم 700، ثم 730. تفوز نادية بمبلغ 730، وهامشها 20 لا يظهر لأحد. ومع حدّ أقصى 700 يفوز كريم بمبلغ 710.',
      chair: 'كرسي نادية', left: 'ما يحدث', right: 'ما تراه القاعة', secret: 'نادية: الحدّ', offer: 'يعرض', offerF: 'تعرض', leads: 'في المقدمة', price: 'السعر النهائي', win: ['الفائزة', 'الفائز', 'الفائزة'], spare: 'هامش مخفي', passed: 'تم تجاوز نادية', max: 'الحدّ', line1: 'خطوة المزايدة: 10. وعند التساوي يفوز الحدّ الأول.', foot: 'مبالغ مخترعة من أجل الحساب، بآلاف الدنانير.',
    },
    guichet: {
      l: 'ar', title: 'شبّاك واحد، طابور واحد، دفتر واحد', header: 'تعرضون 160 على الرفوف المعدنية. والشبكة تتعثّر.',
      alt: 'يد تمسك هاتفاً أمام شبّاك تذاكر في مسرح. ضاع الجواب: الطلبات المستلمة 2 والعروض المكتوبة 1. ضغطتان على الزر: 2 ثم 1. ساعة الهاتف متقدمة، والثواني 8: طلب 1 وعرض 1. انقطاع الشبكة، والثواني 20: الطلبات 0 والعروض 0، والهاتف يقول ذلك.',
      booth: 'الشبّاك', book: 'دفتر الخادم', none: 'لا شيء مكتوب', other: 'عرض آخر', no: 'رقم', same: 'الرقم نفسه', phone: { perdue: ['أُرسل العرض', 'لا جواب', 'نسأل من جديد', 'مقبول'], double: ['الضغطة 1', 'الضغطة 2', 'الرقم نفسه', 'مقبول'], avance: ['ساعة هاتفي', '20:00:05', 'بقيت 3 ثوانٍ', 'مقبول'], coupure: ['لا شبكة', 'لم يخرج شيء', 'العودة: 170', 'تعرضون 180؟'] },
      asked: 'الطلبات المستلمة', wrote: 'العروض المكتوبة', verdict: { perdue: 'السؤال من جديد ليس مزايدة ثانية.', double: 'ضغطتان، ورقم واحد، وعرض واحد.', avance: 'الشاشة تُظهر ساعة الخادم.', coupure: 'ما لم يُرسَل يُقال بوضوح.' }, foot: 'مثال مركّب، والمبالغ مخترعة من أجل الحساب.',
    },
    salle: {
      l: 'ar', title: 'القاعة كما تُرى من الشرفة', header: 'ثماني شكاوى. كل لوحة مرفوعة = نزاع مفتوح.',
      alt: 'قاعة مسرح تُرى من الشرفة وفيها ثمانية أشخاص مرقّمين. مع الدخول المتحقَّق منه والتمديد والسجل: النزاعات المحلولة 4 من 8، والمفتوحة 4. ومع القواعد الخمس: 7 محلولة و1 مفتوح، وهو الشقّ الذي لم يُذكر.',
      rules: ['الدخول', 'التمديد', 'سعر أدنى', 'القفزة', 'السجل'], done: 'النزاعات المحلولة', open: 'الباقية مفتوحة', st: ['مفتوح', 'محلول'],
      items: ['عرض أعلى قبل النهاية بثانيتين', 'كتابة 6600 بدل 660', 'لا أحد يعرف الفائز', 'سعر منخفض، والبائع يرفض', '«اختفى عرضي»', 'تغيّر السعر الأدنى أثناء البيع', 'حسابان يردّ أحدهما على الآخر', 'لم يُذكر الشقّ'],
      line1: 'النزاع رقم 8 لا تحلّه قاعدة، بل صورة.', foot: 'مثال مركّب، ومبالغ مخترعة. ✓ محلول · ! مفتوح',
    },
  },
};
