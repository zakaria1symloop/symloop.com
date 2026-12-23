// Words drawn inside the figures of salon-beaute.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one beauty salon: "Cliente A" to
// "Cliente H", "Employée 1" to "Employée 3", "Cabine 1" and "Cabine 2", "Invitée 1" to "Invitée 3", the ticket "T-0412",
// the products and every date, time, duration and count are invented placeholders. The buffer (15 min), the renewal
// point of a package (2 sessions left), the trial date (28 days before the wedding) and the guest list deadline (14 days
// before) are settings invented for the example: each salon sets its own.
// No amount of money and no percentage anywhere. No beauty, hair or skin advice: services are names and durations only.
const iso = (x) => '⁦' + x + '⁩';
export const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);
const durFr = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}`);
const durEn = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
const durAr = (m) => {
  if (m < 60) return `${iso(m)} دقيقة`;
  const h = Math.floor(m / 60); const r = m % 60;
  const base = h === 1 ? 'ساعة' : h === 2 ? 'ساعتان' : `${iso(h)} ساعات`;
  return r === 30 ? `${base} ونصف` : r ? `${base} و${iso(r)} دقيقة` : base;
};
// dates, written day/month/year
const D = (s) => new Date(`${s}T00:00:00Z`);
export const addDays = (s, n) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const daysBetween = (a, b) => Math.round((D(b) - D(a)) / 86400000);
export const dmy = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;
export const dm = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
export const weekday = (s) => D(s).getUTCDay(); // 0 = Sunday … 6 = Saturday

// ── 1. one Saturday: three employees and one cabin (constructed) ──
export const DAY0 = 540; // 09:00
export const DAY1 = 930; // 15:30
export const BUF = 15; // buffer after every service, a setting of the example
export const COLS = ['e1', 'e2', 'e3', 'c1'];
export const SKILLS = { e1: ['couleur', 'coupe'], e2: ['brushing', 'soin'], e3: ['maquillage', 'soin'], c1: [] };
// [id, columns held, start (minutes from midnight), duration (min), service, client, source]
export const BOOK = [
  ['b1', ['e1'], 540, 150, 'couleur', 'B', 'msg'],
  ['b2', ['e1'], 705, 45, 'coupe', 'C', 'tel'],
  ['b3', ['e2'], 540, 45, 'brushing', 'D', 'place'],
  ['b4', ['e2'], 660, 60, 'soinbrush', 'F', 'lien'],
  ['b5', ['e2'], 810, 45, 'brushing', 'H', 'tel'],
  ['b6', ['e3', 'c1'], 540, 60, 'maquillage', 'E', 'msg'],
  ['b7', ['e3', 'c1'], 780, 60, 'soinvisage', 'G', 'tel'],
];
export const A_OPT = ['court', 'couleur', 'essai'];
export const A_DEF = 'couleur';
// three requests for Cliente A on the same Saturday; `need` = any employee with that skill, `cols` = asked by name
export const REQ = {
  court: { svc: 'brushing', dur: 45, src: 'tel', at: 600, need: 'brushing' },
  couleur: { svc: 'couleur', dur: 150, src: 'msg', at: 600, cols: ['e1'] },
  essai: { svc: 'essai', dur: 120, src: 'lien', at: 630, cols: ['e3', 'c1'] },
};
export const busy = (b) => [b[2], b[2] + b[3] + BUF];
export const hits = (cols, s, e) => BOOK.filter((b) => b[1].some((k) => cols.includes(k)) && s < busy(b)[1] && busy(b)[0] < e);
export function place(opt) {
  const r = REQ[opt];
  const cands = r.cols ? [r.cols] : COLS.filter((k) => SKILLS[k].includes(r.need)).map((k) => [k]);
  for (const cols of cands) {
    if (!hits(cols, r.at, r.at + r.dur + BUF).length) {
      const next = BOOK.filter((b) => b[1].some((k) => cols.includes(k)) && b[2] >= r.at + r.dur + BUF).sort((a, b) => a[2] - b[2])[0] || null;
      return { ok: true, cols, start: r.at, end: r.at + r.dur, free: r.at + r.dur + BUF, clash: [], next };
    }
  }
  const cols = cands[0]; const clash = hits(cols, r.at, r.at + r.dur + BUF);
  const until = Math.max(...clash.map((b) => busy(b)[1]));
  for (let s = r.at + 15; s + r.dur + BUF <= DAY1; s += 15) {
    if (!hits(cols, s, s + r.dur + BUF).length) return { ok: false, cols, start: r.at, end: r.at + r.dur, clash, until, prop: { start: s, end: s + r.dur, free: s + r.dur + BUF } };
  }
  return { ok: false, cols, start: r.at, end: r.at + r.dur, clash, until, prop: null };
}
export const SOURCES = [...new Set(BOOK.map((b) => b[6]))];

// ── 2. a package of ten sessions (constructed) ──
export const PK_N = 10;
export const PK_RENEW = 2; // sessions left at which the software proposes a renewal: a setting of the example
export const PK_BOUGHT = '2027-01-02';
export const PK_UNTIL = '2027-06-30';
export const PK_DATES = Array.from({ length: PK_N }, (_, i) => addDays('2027-01-09', 7 * i));
export const PK_DEF = 8;
export const pkState = (v) => (v === 0 ? 'zero' : v === PK_N ? 'done' : PK_N - v <= PK_RENEW ? 'renew' : 'run');

// ── 3. the ticket of one visit (constructed) ──
export const TK_ID = 'T-0412';
export const TK_DATE = PK_DATES[1]; // the visit of 16/01/2027, the package's second session
export const T_KEYS = ['coupe', 'couleur', 'produit', 'seance'];
export const T_ON = ['coupe', 'couleur', 'produit'];
// what each line does: pay = to be settled at the counter, pkg = taken from the package, move = one stock movement
export const T_LINE = {
  coupe: { pay: 1, pkg: 0, move: 0 },
  couleur: { pay: 1, pkg: 0, move: 1, stock: ['cabine', 12, 11] },
  produit: { pay: 1, pkg: 0, move: 1, stock: ['comptoir', 6, 5] },
  seance: { pay: 0, pkg: 1, move: 0, left: [PK_N - 1, PK_N - 2] },
};
export const tCount = (on) => ({ lines: on.length, pay: on.reduce((a, k) => a + T_LINE[k].pay, 0), pkg: on.reduce((a, k) => a + T_LINE[k].pkg, 0), move: on.reduce((a, k) => a + T_LINE[k].move, 0) });

// ── 4. the client file (constructed) ──
export const F_FIRST = '2024-03-09';
export const F_HIST = [['2026-11-14', 'couleur', 'e1'], ['2026-12-12', 'brushing', 'e2'], [TK_DATE, 'coupecouleur', 'e1']];
export const F_NOTE = '2026-11-14';
// which role sees which field: [gérante, employée, réception]
export const F_ROWS = ['tel', 'pref', 'formule', 'note', 'consent', 'forfait'];
export const F_SEE = { tel: [1, 0, 1], pref: [1, 1, 1], formule: [1, 1, 0], note: [1, 1, 0], consent: [1, 1, 1], forfait: [1, 1, 1] };

// ── 5. the bridal package (constructed) ──
export const M_BOOK = '2027-03-10';
export const M_DAY = '2027-06-12';
export const M_TRIAL_BEFORE = 28;
export const M_GUESTS_BEFORE = 14;
export const M_TRIAL = addDays(M_DAY, -M_TRIAL_BEFORE);
export const M_GUESTS = addDays(M_DAY, -M_GUESTS_BEFORE);
export const M_EVE = addDays(M_DAY, -1);
export const M_T0 = 420; // 07:00
export const M_T1 = 660; // 11:00
// [row, start, duration, label key, index]; rows: 0 Employée 2, 1 Employée 3, 2 Employée 1, 3 Cabine 2
export const M_PLAN = [[0, 420, 40, 'guest', 1], [0, 460, 40, 'guest', 2], [0, 500, 40, 'guest', 3], [1, 480, 90, 'makeup', 0], [2, 570, 90, 'hair', 0], [3, 480, 180, 'bride', 0]];

// ── words ────────────────────────────────────────────────────────────────
const SVC = {
  fr: { couleur: 'Couleur', coupe: 'Coupe', brushing: 'Brushing', soinbrush: 'Soin + brushing', maquillage: 'Maquillage', soinvisage: 'Soin visage', essai: 'Essai mariée', coupecouleur: 'Coupe + couleur' },
  en: { couleur: 'Colour', coupe: 'Haircut', brushing: 'Blow-dry', soinbrush: 'Care + blow-dry', maquillage: 'Make-up', soinvisage: 'Facial', essai: 'Bridal trial', coupecouleur: 'Haircut + colour' },
  ar: { couleur: 'الصبغة', coupe: 'قصّ الشعر', brushing: 'التصفيف', soinbrush: 'عناية وتصفيف', maquillage: 'المكياج', soinvisage: 'عناية بالوجه', essai: 'تجربة العروس', coupecouleur: 'قصّ وصبغة' },
};
const SRC = {
  fr: { tel: 'téléphone', msg: 'message', place: 'sur place', lien: 'lien en ligne' },
  en: { tel: 'phone', msg: 'message', place: 'walk-in', lien: 'online link' },
  ar: { tel: 'الهاتف', msg: 'رسالة', place: 'حضور مباشر', lien: 'رابط الحجز' },
};
const COLN = {
  fr: { e1: 'Employée 1', e2: 'Employée 2', e3: 'Employée 3', c1: 'Cabine 1' },
  en: { e1: 'Employee 1', e2: 'Employee 2', e3: 'Employee 3', c1: 'Room 1' },
  ar: { e1: `الموظفة ${iso(1)}`, e2: `الموظفة ${iso(2)}`, e3: `الموظفة ${iso(3)}`, c1: `الغرفة ${iso(1)}` },
};
const CLI = { fr: (k) => `Cliente ${k}`, en: (k) => `Client ${k}`, ar: (k) => `الزبونة ${({ A: 'أ', B: 'ب', C: 'ج', D: 'د', E: 'هـ', F: 'ز', G: 'ح', H: 'ط' })[k]}` };
export const WORDS = { SVC, SRC, COLN, CLI };

const t = (lang) => (lang === 'ar' ? (m) => iso(hm(m)) : hm);

// readouts and drawn answers of figure 1, built from the data so that words and drawing always agree
function agendaSay(lang, v) {
  const p = place(v); const r = REQ[v]; const T = t(lang); const S = SVC[lang]; const N = COLN[lang]; const C = CLI[lang];
  const cols = p.cols.map((k) => N[k]);
  if (lang === 'fr') {
    const ask = r.cols ? `avec ${listFr(cols)}` : 'avec toute employée qui fait le brushing';
    const head = `Demande par ${SRC.fr[r.src]} : ${S[r.svc]} de ${durFr(r.dur)} pour Cliente A, samedi à ${T(r.at)}, ${ask}.`;
    if (p.ok) return `${head} Le verrou accepte : ${listFr(cols)}, de ${T(p.start)} à ${T(p.end)}, puis un battement de ${BUF} min jusqu’à ${T(p.free)}${p.next ? ` ; ${C(p.next[5])} arrive à ${T(p.next[2])}` : ''}.${p.cols.length > 1 ? ' L’employée et la cabine sont bloquées ensemble.' : ''} Une deuxième demande sur ce créneau reçoit un refus. Exemple construit.`;
    const who = p.clash.map((b) => `${C(b[5])} (${S[b[4]]}, ${T(b[2])})`);
    return `${head} Le verrou refuse : de ${T(p.start)} à ${T(p.end + BUF)}, battement compris, ${listFr(cols)} a déjà ${listFr(who)}, et reste occupée jusqu’à ${T(p.until)}. Il propose ${listFr(cols)} de ${T(p.prop.start)} à ${T(p.prop.end)}, battement jusqu’à ${T(p.prop.free)} ; une personne confirme avec la cliente. Exemple construit.`;
  }
  if (lang === 'en') {
    const ask = r.cols ? `with ${listEn(cols)}` : 'with any employee who does blow-dries';
    const head = `Request by ${SRC.en[r.src]}: ${S[r.svc]} of ${durEn(r.dur)} for Client A, Saturday at ${T(r.at)}, ${ask}.`;
    if (p.ok) return `${head} The lock accepts: ${listEn(cols)}, from ${T(p.start)} to ${T(p.end)}, then a ${BUF}-minute buffer until ${T(p.free)}${p.next ? `; ${C(p.next[5])} arrives at ${T(p.next[2])}` : ''}.${p.cols.length > 1 ? ' The employee and the room are held together.' : ''} A second request for this slot is refused. Constructed example.`;
    const who = p.clash.map((b) => `${C(b[5])} (${S[b[4]]}, ${T(b[2])})`);
    return `${head} The lock refuses: from ${T(p.start)} to ${T(p.end + BUF)}, buffer included, ${listEn(cols)} already has ${listEn(who)}, and is busy until ${T(p.until)}. It offers ${listEn(cols)} from ${T(p.prop.start)} to ${T(p.prop.end)}, buffer until ${T(p.prop.free)}; a person confirms with the client. Constructed example.`;
  }
  const ask = r.cols ? `مع ${listAr(cols)}` : 'مع أي موظفة تقوم بالتصفيف';
  const head = `طلب عبر ${SRC.ar[r.src]}: ${S[r.svc]} ${['brushing', 'coupe', 'maquillage'].includes(r.svc) ? 'مدّته' : 'مدّتها'} ${durAr(r.dur)} للزبونة أ، يوم السبت على ${T(r.at)}، ${ask}.`;
  if (p.ok) return `${head} القفل يقبل: ${listAr(cols)}، من ${T(p.start)} إلى ${T(p.end)}، ثم وقت فاصل مدّته ${iso(BUF)} دقيقة إلى ${T(p.free)}${p.next ? `؛ وتصل ${C(p.next[5])} على ${T(p.next[2])}` : ''}.${p.cols.length > 1 ? ' والموظفة والغرفة محجوزتان معاً.' : ''} وأي طلب ثانٍ على هذا الوقت يُرفض. مثال مركّب.`;
  const who = p.clash.map((b) => `${C(b[5])} (${S[b[4]]}، ${T(b[2])})`);
  return `${head} القفل يرفض: من ${T(p.start)} إلى ${T(p.end + BUF)}، مع الوقت الفاصل، ${listAr(cols)} محجوزة من قبل: ${listAr(who)}، وهي مشغولة إلى ${T(p.until)}. ويقترح ${listAr(cols)} من ${T(p.prop.start)} إلى ${T(p.prop.end)}، والوقت الفاصل إلى ${T(p.prop.free)}؛ وشخص من الصالون يؤكّد مع الزبونة. مثال مركّب.`;
}
// the four lines of the answer panel of figure 1
function agendaPanel(lang, v) {
  const p = place(v); const r = REQ[v]; const T = t(lang); const S = SVC[lang]; const N = COLN[lang]; const C = CLI[lang];
  const cols = p.cols.map((k) => N[k]);
  if (lang === 'fr') {
    const l1 = `Demande : ${S[r.svc]} · ${durFr(r.dur)} · Cliente A · par ${SRC.fr[r.src]}`;
    const l2 = `Souhaitée : samedi ${T(r.at)}, ${r.cols ? `avec ${listFr(cols)}` : 'toute employée qui fait le brushing'}`;
    if (p.ok) return [l1, l2, `Verrou : accepté, ${listFr(cols)}, ${T(p.start)} → ${T(p.end)}`, `Battement jusqu’à ${T(p.free)}${p.next ? `, puis ${C(p.next[5])} à ${T(p.next[2])}` : ''}`];
    return [l1, l2, `Verrou : refusé, ${listFr(cols)} occupée jusqu’à ${T(p.until)}`, `Proposé : ${listFr(cols)}, ${T(p.prop.start)} → ${T(p.prop.end)}, battement jusqu’à ${T(p.prop.free)}`];
  }
  if (lang === 'en') {
    const l1 = `Request: ${S[r.svc]} · ${durEn(r.dur)} · Client A · by ${SRC.en[r.src]}`;
    const l2 = `Asked for: Saturday ${T(r.at)}, ${r.cols ? `with ${listEn(cols)}` : 'any employee who does blow-dries'}`;
    if (p.ok) return [l1, l2, `Lock: accepted, ${listEn(cols)}, ${T(p.start)} → ${T(p.end)}`, `Buffer until ${T(p.free)}${p.next ? `, then ${C(p.next[5])} at ${T(p.next[2])}` : ''}`];
    return [l1, l2, `Lock: refused, ${listEn(cols)} busy until ${T(p.until)}`, `Offered: ${listEn(cols)}, ${T(p.prop.start)} → ${T(p.prop.end)}, buffer until ${T(p.prop.free)}`];
  }
  const l1 = `الطلب: ${S[r.svc]} · ${durAr(r.dur)} · الزبونة أ · عبر ${SRC.ar[r.src]}`;
  const l2 = `الوقت المطلوب: السبت ${T(r.at)}، ${r.cols ? `مع ${listAr(cols)}` : 'أي موظفة تقوم بالتصفيف'}`;
  if (p.ok) return [l1, l2, `القفل: مقبول، ${listAr(cols)}، ${T(p.start)} ← ${T(p.end)}`, `الوقت الفاصل إلى ${T(p.free)}${p.next ? `، ثم ${C(p.next[5])} على ${T(p.next[2])}` : ''}`];
  return [l1, l2, `القفل: مرفوض، ${listAr(cols)} مشغولة إلى ${T(p.until)}`, `المقترح: ${listAr(cols)}، ${T(p.prop.start)} ← ${T(p.prop.end)}، والوقت الفاصل إلى ${T(p.prop.free)}`];
}
export { agendaPanel };

function forfaitSay(lang, v) {
  const left = PK_N - v; const st = pkState(v); const last = v ? PK_DATES[v - 1] : null; const next = v < PK_N ? PK_DATES[v] : null;
  if (lang === 'fr') {
    const s = { zero: 'Le forfait n’a pas encore servi.', run: 'Le forfait est en cours.', renew: `Il reste ${left} séance${left > 1 ? 's' : ''} : le logiciel propose le renouvellement à la réception, qui en parle à la cliente.`, done: 'Le forfait est terminé : le logiciel propose le renouvellement, et aucune séance de plus ne peut y être prise.' }[st];
    return `Forfait de ${PK_N} séances, Soin visage, Cliente A, acheté le ${dmy(PK_BOUGHT)} et valable jusqu’au ${dmy(PK_UNTIL)} : ${v} utilisée${v > 1 ? 's' : ''}, ${left} restante${left > 1 ? 's' : ''}.${last ? ` Dernière séance : ${dmy(last)}.` : ''}${next ? ` Prochaine séance prévue : ${dmy(next)}.` : ''} ${s} Le point de renouvellement (${PK_RENEW} séances restantes) est un réglage de l’exemple. Exemple construit.`;
  }
  if (lang === 'en') {
    const s = { zero: 'The package has not been used yet.', run: 'The package is in progress.', renew: `${left} session${left > 1 ? 's' : ''} left: the software proposes a renewal to the front desk, who raises it with the client.`, done: 'The package is finished: the software proposes a renewal, and no further session can be taken from it.' }[st];
    return `Package of ${PK_N} sessions, Facial, Client A, bought on ${dmy(PK_BOUGHT)} and valid until ${dmy(PK_UNTIL)}: ${v} used, ${left} left.${last ? ` Last session: ${dmy(last)}.` : ''}${next ? ` Next session planned: ${dmy(next)}.` : ''} ${s} The renewal point (${PK_RENEW} sessions left) is a setting for the example. Constructed example.`;
  }
  const s = { zero: 'لم تُستعمل الباقة بعد.', run: 'الباقة قيد الاستعمال.', renew: `${left === 1 ? 'بقيت حصة واحدة' : 'بقيت حصتان'}: يقترح البرنامج التجديد على الاستقبال، الذي يتحدّث فيه مع الزبونة.`, done: 'انتهت الباقة: يقترح البرنامج التجديد، ولا يمكن أخذ أي حصة أخرى منها.' }[st];
  return `باقة من ${iso(PK_N)} حصص، عناية بالوجه، للزبونة أ، اشتُريت يوم ${iso(dmy(PK_BOUGHT))} وصالحة إلى ${iso(dmy(PK_UNTIL))}: المستعملة ${iso(v)}، والمتبقية ${iso(left)}.${last ? ` آخر حصة: ${iso(dmy(last))}.` : ''}${next ? ` الحصة المقبلة المبرمجة: ${iso(dmy(next))}.` : ''} ${s} ونقطة التجديد (حين تبقى حصتان) إعداد للمثال. مثال مركّب.`;
}

const TNAME = {
  fr: { coupe: 'Coupe', couleur: 'Couleur', produit: 'Masque', seance: 'Séance de forfait' },
  en: { coupe: 'Haircut', couleur: 'Colour', produit: 'Hair mask', seance: 'Package session' },
  ar: { coupe: 'قصّ الشعر', couleur: 'الصبغة', produit: 'قناع الشعر', seance: 'حصة من الباقة' },
};
function ticketSay(lang, st) {
  const on = T_KEYS.filter((k) => st[k]); const n = tCount(on); const nm = TNAME[lang];
  if (lang === 'fr') {
    if (!on.length) return `Ticket ${TK_ID} de Cliente A, ${dmy(TK_DATE)} : aucune ligne. Ajoutez une prestation, un produit ou une séance de forfait. Exemple construit.`;
    const mv = [st.produit ? 'Masque au comptoir 6 → 5, par une vente' : null, st.couleur ? 'Tube de couleur en cabine 12 → 11, par un usage' : null].filter(Boolean);
    return `Ticket ${TK_ID} de Cliente A, ${dmy(TK_DATE)} : ${n.lines} ligne${n.lines > 1 ? 's' : ''} (${listFr(on.map((k) => nm[k]))}). À régler au comptoir : ${n.pay} ligne${n.pay > 1 ? 's' : ''} ; prise sur le forfait : ${n.pkg}${st.seance ? `, il reste ${T_LINE.seance.left[1]} séances sur ${PK_N}` : ''}. Mouvements de stock : ${n.move}${mv.length ? ` (${listFr(mv)})` : ''}. Le paiement se note par son état (ouvert, payé) et sa méthode ; cette page ne montre aucun montant. Exemple construit.`;
  }
  if (lang === 'en') {
    if (!on.length) return `Ticket ${TK_ID} of Client A, ${dmy(TK_DATE)}: no line. Add a service, a product or a package session. Constructed example.`;
    const mv = [st.produit ? 'Hair mask at the counter 6 → 5, by a sale' : null, st.couleur ? 'Colour tube in the room 12 → 11, by a use' : null].filter(Boolean);
    return `Ticket ${TK_ID} of Client A, ${dmy(TK_DATE)}: ${n.lines} line${n.lines > 1 ? 's' : ''} (${listEn(on.map((k) => nm[k]))}). To settle at the counter: ${n.pay} line${n.pay === 1 ? '' : 's'}; taken from the package: ${n.pkg}${st.seance ? `, ${T_LINE.seance.left[1]} sessions of ${PK_N} left` : ''}. Stock movements: ${n.move}${mv.length ? ` (${listEn(mv)})` : ''}. Payment is recorded by its state (open, paid) and its method; this page shows no amount. Constructed example.`;
  }
  if (!on.length) return `الوصل ${iso(TK_ID)} للزبونة أ، ${iso(dmy(TK_DATE))}: لا سطر فيه. أضيفوا خدمة أو منتَجاً أو حصة من الباقة. مثال مركّب.`;
  const mv = [st.produit ? `قناع الشعر في مخزون البيع ${iso('6 → 5')} ببيع` : null, st.couleur ? `أنبوب صبغة في مخزون الغرفة ${iso('12 → 11')} باستعمال` : null].filter(Boolean);
  return `الوصل ${iso(TK_ID)} للزبونة أ، ${iso(dmy(TK_DATE))}: عدد الأسطر ${iso(n.lines)} (${listAr(on.map((k) => nm[k]))}). للدفع في الصندوق: ${iso(n.pay)}؛ ومن الباقة: ${iso(n.pkg)}${st.seance ? `، وتبقى ${iso(T_LINE.seance.left[1])} حصص من ${iso(PK_N)}` : ''}. حركات المخزون: ${iso(n.move)}${mv.length ? ` (${listAr(mv)})` : ''}. ويُسجَّل الدفع بحالته (مفتوح، مدفوع) وطريقته؛ ولا تعرض هذه الصفحة أي مبلغ. مثال مركّب.`;
}

export const CONTROLS = {
  fr: {
    agenda: { label: 'Samedi · demande de Cliente A', options: ['Brushing 45 min', 'Couleur 2 h 30', 'Essai mariée 2 h'], say: (v) => agendaSay('fr', v) },
    forfait: { label: 'Séances utilisées', format: (v) => `${v} / ${PK_N}`, say: (v) => forfaitSay('fr', v) },
    ticket: { label: `Ticket ${TK_ID} · lignes`, options: ['Coupe', 'Couleur', 'Masque (produit)', 'Séance de forfait'], say: (st) => ticketSay('fr', st) },
  },
  en: {
    agenda: { label: 'Saturday · Client A’s request', options: ['Blow-dry 45 min', 'Colour 2 h 30', 'Bridal trial 2 h'], say: (v) => agendaSay('en', v) },
    forfait: { label: 'Sessions used', format: (v) => `${v} / ${PK_N}`, say: (v) => forfaitSay('en', v) },
    ticket: { label: `Ticket ${TK_ID} · lines`, options: ['Haircut', 'Colour', 'Hair mask (product)', 'Package session'], say: (st) => ticketSay('en', st) },
  },
  ar: {
    agenda: { label: 'السبت · طلب الزبونة أ', options: [`تصفيف ${iso(45)} دقيقة`, 'صبغة ساعتان ونصف', 'تجربة العروس ساعتان'], say: (v) => agendaSay('ar', v) },
    forfait: { label: 'الحصص المستعملة', format: (v) => iso(`${v} / ${PK_N}`), say: (v) => forfaitSay('ar', v) },
    ticket: { label: `الوصل ${iso(TK_ID)} · الأسطر`, options: ['قصّ الشعر', 'الصبغة', 'قناع الشعر (منتَج)', 'حصة من الباقة'], say: (st) => ticketSay('ar', st) },
  },
};

// ── alt texts, built from the data ───────────────────────────────────────
function agendaAlt(lang) {
  const T = t(lang); const S = SVC[lang]; const N = COLN[lang]; const C = CLI[lang];
  const rows = BOOK.map((b) => {
    const cols = b[1].map((k) => N[k]);
    if (lang === 'fr') return `${S[b[4]]} de ${C(b[5])}, ${T(b[2])} à ${T(b[2] + b[3])}, ${listFr(cols)}, pris par ${SRC.fr[b[6]]}`;
    if (lang === 'en') return `${S[b[4]]} for ${C(b[5])}, ${T(b[2])} to ${T(b[2] + b[3])}, ${listEn(cols)}, taken by ${SRC.en[b[6]]}`;
    return `${S[b[4]]} ${C(b[5]).replace(/^ال/, 'لل')}، من ${T(b[2])} إلى ${T(b[2] + b[3])}، ${listAr(cols)}، عبر ${SRC.ar[b[6]]}`;
  });
  const ans = A_OPT.map((v) => agendaPanel(lang, v).slice(2).join(lang === 'ar' ? '، ' : ', '));
  if (lang === 'fr') return `L’agenda d’un samedi construit pour l’exemple, de ${T(DAY0)} à ${T(DAY1)}, en quatre colonnes : Employée 1 (couleur, coupe), Employée 2 (brushing, soin), Employée 3 (maquillage, soin) et la Cabine 1. Chaque rendez-vous est suivi d’un battement de ${BUF} min. Rendez-vous déjà pris : ${rows.join(' ; ')}. Trois demandes de Cliente A à choisir : un brushing de 45 min par téléphone à 10:00 (${ans[0]}) ; une couleur de 2 h 30 par message à 10:00 avec Employée 1 (${ans[1]}) ; un essai mariée de 2 h par le lien en ligne à 10:30 avec Employée 3 et la Cabine 1 (${ans[2]}). Exemple construit : clientes, employées, durées et heures inventées.`;
  if (lang === 'en') return `The agenda of a Saturday constructed for the example, from ${T(DAY0)} to ${T(DAY1)}, in four columns: Employee 1 (colour, haircut), Employee 2 (blow-dry, care), Employee 3 (make-up, care) and Room 1. Each appointment is followed by a ${BUF}-minute buffer. Appointments already taken: ${rows.join('; ')}. Three requests from Client A to choose from: a 45-minute blow-dry by phone at 10:00 (${ans[0]}); a 2 h 30 min colour by message at 10:00 with Employee 1 (${ans[1]}); a 2-hour bridal trial through the online link at 10:30 with Employee 3 and Room 1 (${ans[2]}). Constructed example: clients, employees, durations and times invented.`;
  return `مواعيد يوم سبت مركّب للمثال، من ${T(DAY0)} إلى ${T(DAY1)}، في أربعة أعمدة: الموظفة ${iso(1)} (الصبغة، والقصّ)، والموظفة ${iso(2)} (التصفيف، والعناية)، والموظفة ${iso(3)} (المكياج، والعناية)، والغرفة ${iso(1)}. ويلي كل موعد وقت فاصل مدّته ${iso(BUF)} دقيقة. المواعيد المحجوزة: ${rows.join('؛ ')}. وثلاثة طلبات من الزبونة أ للاختيار: تصفيف مدّته ${iso(45)} دقيقة عبر الهاتف على ${T(600)} (${ans[0]})؛ وصبغة مدّتها ساعتان ونصف عبر رسالة على ${T(600)} مع الموظفة ${iso(1)} (${ans[1]})؛ وتجربة العروس مدّتها ساعتان عبر رابط الحجز على ${T(630)} مع الموظفة ${iso(3)} والغرفة ${iso(1)} (${ans[2]}). مثال مركّب: الزبونات والموظفات والمدد والساعات مخترَعة.`;
}
function forfaitAlt(lang) {
  const ds = PK_DATES.map(dm);
  if (lang === 'fr') return `La carte d’un forfait de ${PK_N} séances construit pour l’exemple (Soin visage, Cliente A, acheté le ${dmy(PK_BOUGHT)}, valable jusqu’au ${dmy(PK_UNTIL)}) : dix cases, une par séance, prévues chaque samedi du ${dmy(PK_DATES[0])} au ${dmy(PK_DATES[PK_N - 1])} (${ds.join(', ')}). Faites varier le nombre de séances utilisées de 0 à ${PK_N} : les cases utilisées se cochent avec leur date, les compteurs « utilisées » et « restantes » changent, et l’état passe de « en cours » à « renouvellement proposé » quand il reste ${PK_RENEW} séances ou moins, puis à « terminé ». Au départ, ${PK_DEF} séances utilisées et ${PK_N - PK_DEF} restantes : renouvellement proposé. Exemple construit.`;
  if (lang === 'en') return `The card of a ${PK_N}-session package constructed for the example (Facial, Client A, bought on ${dmy(PK_BOUGHT)}, valid until ${dmy(PK_UNTIL)}): ten boxes, one per session, planned every Saturday from ${dmy(PK_DATES[0])} to ${dmy(PK_DATES[PK_N - 1])} (${ds.join(', ')}). Change the number of sessions used from 0 to ${PK_N}: the boxes used are ticked with their date, the “used” and “left” counters change, and the state goes from “in progress” to “renewal proposed” when ${PK_RENEW} sessions or fewer are left, then to “finished”. At the start, ${PK_DEF} sessions used and ${PK_N - PK_DEF} left: renewal proposed. Constructed example.`;
  return `بطاقة باقة من ${iso(PK_N)} حصص مركّبة للمثال (عناية بالوجه، الزبونة أ، اشتُريت يوم ${iso(dmy(PK_BOUGHT))}، وصالحة إلى ${iso(dmy(PK_UNTIL))}): عشر خانات، واحدة لكل حصة، مبرمجة كل يوم سبت من ${iso(dmy(PK_DATES[0]))} إلى ${iso(dmy(PK_DATES[PK_N - 1]))} (${ds.map(iso).join('، ')}). غيّروا عدد الحصص المستعملة من ${iso(0)} إلى ${iso(PK_N)}: تُؤشَّر الخانات المستعملة بتاريخها، ويتغيّر عدّادا «المستعملة» و«المتبقية»، وتنتقل الحالة من «قيد الاستعمال» إلى «التجديد مقترح» حين تبقى حصتان أو أقل، ثم إلى «منتهية». في البداية، ${iso(PK_DEF)} حصص مستعملة وحصتان متبقيتان: التجديد مقترح. مثال مركّب.`;
}
function ticketAlt(lang) {
  if (lang === 'fr') return `Le ticket ${TK_ID} d’une visite construite pour l’exemple, Cliente A, le ${dmy(TK_DATE)}, avec quatre lignes possibles à cocher : Coupe (Employée 1, à régler), Couleur (Employée 1, à régler, et un tube de couleur sorti du stock de la cabine, 12 → 11), Masque, un produit vendu au comptoir (à régler, stock du comptoir 6 → 5), et une séance de forfait (Employée 3, prise sur le forfait de Cliente A, ${T_LINE.seance.left[0]} → ${T_LINE.seance.left[1]} séances restantes sur ${PK_N}). À droite, les mouvements de stock et le forfait ; en bas, les comptes : lignes, lignes à régler, séances prises sur le forfait, mouvements de stock. Le paiement est un état (ouvert, payé) et une méthode (espèces, carte, virement), sans aucun montant. Au départ, trois lignes : Coupe, Couleur et Masque ; 3 à régler, 0 par forfait, 2 mouvements de stock. Exemple construit.`;
  if (lang === 'en') return `Ticket ${TK_ID} of a visit constructed for the example, Client A, on ${dmy(TK_DATE)}, with four possible lines to tick: Haircut (Employee 1, to settle), Colour (Employee 1, to settle, and one colour tube taken out of the room’s stock, 12 → 11), Hair mask, a product sold at the counter (to settle, counter stock 6 → 5), and a package session (Employee 3, taken from Client A’s package, ${T_LINE.seance.left[0]} → ${T_LINE.seance.left[1]} sessions left of ${PK_N}). On the right, the stock movements and the package; at the bottom, the counts: lines, lines to settle, sessions taken from the package, stock movements. Payment is a state (open, paid) and a method (cash, card, transfer), with no amount. At the start, three lines: Haircut, Colour and Hair mask; 3 to settle, 0 from the package, 2 stock movements. Constructed example.`;
  return `الوصل ${iso(TK_ID)} لزيارة مركّبة للمثال، الزبونة أ، يوم ${iso(dmy(TK_DATE))}، بأربعة أسطر ممكنة للتأشير: قصّ الشعر (الموظفة ${iso(1)}، للدفع)، والصبغة (الموظفة ${iso(1)}، للدفع، مع أنبوب صبغة يخرج من مخزون الغرفة ${iso('12 → 11')})، وقناع الشعر، منتَج يُباع عند الصندوق (للدفع، ومخزون البيع ${iso('6 → 5')})، وحصة من الباقة (الموظفة ${iso(3)}، تؤخذ من باقة الزبونة أ، ${iso(`${T_LINE.seance.left[0]} → ${T_LINE.seance.left[1]}`)} حصص متبقية من ${iso(PK_N)}). وعلى الجانب، حركات المخزون والباقة؛ وفي الأسفل، الأعداد: الأسطر، والأسطر للدفع، والحصص المأخوذة من الباقة، وحركات المخزون. والدفع حالة (مفتوح، مدفوع) وطريقة (نقداً، بالبطاقة، بالتحويل)، دون أي مبلغ. في البداية، ثلاثة أسطر: قصّ الشعر، والصبغة، وقناع الشعر؛ ثلاثة للدفع، ولا شيء من الباقة، وحركتا مخزون. مثال مركّب.`;
}

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Salon de beauté · institut · coiffure · Algérie · 2027', title: ['Logiciel salon', 'de beauté'], titleSize: 60, subtitle: ['L’agenda par employée et par cabine, le comptoir,', 'les fiches clientes et les forfaits, au même endroit'], agendaTitle: 'Samedi · 09:00 → 15:30', cols: ['Employée 1', 'Employée 2', 'Employée 3'], counts: [[String(BOOK.length), 'rendez-vous, un agenda'], [String(SOURCES.length), 'canaux, une seule liste'], ['0', 'double réservation']], countsTitle: 'Ce que montre l’agenda' },
    agenda: {
      title: 'Un samedi, trois employées, une cabine', ts: 44,
      alt: agendaAlt('fr'),
      header: 'Choisissez une demande · exemple construit',
      lead: 'Chaque prestation a sa vraie durée, suivie d’un battement de 15 min.',
      cols: [['Employée 1', 'couleur, coupe'], ['Employée 2', 'brushing, soin'], ['Employée 3', 'maquillage, soin'], ['Cabine 1', 'soins']],
      svc: SVC.fr, cli: CLI.fr, emp: (k) => COLN.fr[k],
      legend: [`battement ${BUF} min`, 'demandé', 'placé'],
      panel: (v) => agendaPanel('fr', v),
      line1: 'Le verrou répond au moment de la demande.', note: 'Exemple construit : clientes, employées, durées et heures inventées.',
    },
    fiche: {
      title: 'Une cliente, une fiche, des droits', ts: 44,
      alt: `La fiche de Cliente A, construite pour l’exemple : première visite le ${dmy(F_FIRST)} ; téléphone (vu par la gérante et la réception, masqué pour les employées) ; préférence, samedi matin avec Employée 1 (vue par tous) ; formule de couleur, Nuance 1 + Nuance 2, pose de 35 min, notée le ${dmy(TK_DATE)} par Employée 1 (vue par la gérante et les employées, pas par la réception) ; note de la cliente, réaction signalée le ${dmy(F_NOTE)} (vue par la gérante et les employées) ; consentement donné le ${dmy(F_FIRST)} (vu par tous) ; forfait Soin visage, 2 séances utilisées sur 10 (vu par tous). En dessous, les trois dernières visites : ${dmy(F_HIST[0][0])}, Couleur, Employée 1 ; ${dmy(F_HIST[1][0])}, Brushing, Employée 2 ; ${dmy(F_HIST[2][0])}, Coupe + couleur, Employée 1. La fiche s’affiche tour à tour pour la gérante, pour Employée 1 et pour la réception, avec les champs masqués selon le rôle. « La même couleur que la dernière fois ? » : la formule du ${dmy(TK_DATE)} est sur la fiche. La cliente peut demander ce qui est gardé : la fiche s’exporte. Exemple construit : cliente, employées, nuances et dates inventées.`,
      header: 'La fiche selon le rôle · exemple construit',
      lead: 'Chaque champ dit qui peut le lire ; le reste est masqué.',
      cardTitle: 'Fiche · Cliente A', since: `Première visite : ${dmy(F_FIRST)}`,
      seeTitle: 'Vu par',
      rows: [['Téléphone', '0X XX XX XX XX', 'gérante, réception'], ['Préférence', 'samedi matin, Employée 1', 'tous'], ['Formule couleur', 'Nuance 1 + Nuance 2 · pose 35 min', 'gérante, employée'], ['Note de la cliente', `réaction signalée le ${dmy(F_NOTE)}`, 'gérante, employée'], ['Consentement', `donné le ${dmy(F_FIRST)}`, 'tous'], ['Forfait', 'Soin visage · 2 / 10', 'tous']],
      views: ['Vue : gérante', 'Vue : Employée 1', 'Vue : réception'], hidden: 'masqué',
      histTitle: 'Trois dernières visites · vu par tous',
      hist: F_HIST.map(([d, s, e]) => `${dmy(d)} · ${SVC.fr[s]} · ${COLN.fr[e]}`),
      ask: '« La même couleur que la dernière fois ? »', answer: `→ la formule du ${dmy(TK_DATE)} est sur la fiche`,
      export: 'La cliente demande ce qui est gardé : la fiche s’exporte',
      line1: 'Une note utile, lue seulement par qui en a besoin.', note: 'Exemple construit : cliente, nuances et dates inventées.',
    },
    ticket: {
      title: 'Une visite, un ticket', ts: 44,
      alt: ticketAlt('fr'),
      header: 'Cochez les lignes · exemple construit',
      lead: 'Le ticket se fait depuis ce qui a été fait, pas de mémoire.',
      head: [`Ticket ${TK_ID}`, `Cliente A · ${dmy(TK_DATE)}`],
      lines: { coupe: ['Coupe · Employée 1', 'à régler'], couleur: ['Couleur · Employée 1', 'à régler'], produit: ['Masque · 1 pot', 'à régler'], seance: [`Séance ${2} / ${PK_N} · Employée 3`, 'forfait'] },
      empty: 'ligne possible',
      stateTitle: 'Paiement', states: ['ouvert', 'payé'], methods: 'espèces · carte · virement', noAmount: 'aucun montant sur cette page',
      moveTitle: 'Stock et forfait',
      moves: { produit: ['Comptoir · Masque', '6 → 5', 'vente'], couleur: ['Cabine · Tube couleur', '12 → 11', 'usage'], seance: ['Forfait · Cliente A', `${T_LINE.seance.left[0]} → ${T_LINE.seance.left[1]}`, 'restantes'] },
      still: { produit: ['Comptoir · Masque', '6'], couleur: ['Cabine · Tube couleur', '12'], seance: ['Forfait · Cliente A', `${T_LINE.seance.left[0]}`] },
      noMove: 'sans mouvement',
      counts: ['lignes', 'à régler', 'par forfait', 'mouvements'],
      line1: 'Chaque ligne du ticket dit d’où elle vient.', note: 'Exemple construit : ticket, produits et stocks inventés.',
    },
    forfait: {
      title: 'Dix séances, combien en reste-t-il ?', ts: 44,
      alt: forfaitAlt('fr'),
      header: 'Faites varier les séances utilisées · exemple construit',
      lead: 'Le forfait est un compte : séances utilisées, séances restantes.',
      cardTitle: `Forfait ${PK_N} séances · Soin visage · Cliente A`,
      cardSub: `Acheté le ${dmy(PK_BOUGHT)} · valable jusqu’au ${dmy(PK_UNTIL)}`,
      date: (s) => dm(s), planned: 'prévue',
      used: 'utilisées', left: 'restantes',
      state: { zero: 'Pas encore utilisé', run: 'En cours', renew: 'Renouvellement proposé', done: 'Terminé · à renouveler' },
      next: (s) => `Prochaine séance : ${dmy(s)}`, last: (s) => `Dernière séance : ${dmy(s)}`, none: 'Aucune séance prévue', noneUsed: 'Aucune séance utilisée',
      rule: `Réglage de l’exemple : proposer à ${PK_RENEW} séances restantes`,
      line1: 'Plus personne ne compte les séances sur un carnet.', note: 'Exemple construit : forfait, cliente et dates inventés.',
    },
    mariee: {
      title: 'Un forfait mariée, comme un petit projet', ts: 44,
      alt: `Un forfait mariée construit pour l’exemple, pour Cliente A, réservé le ${dmy(M_BOOK)} pour le samedi ${dmy(M_DAY)}, soit ${daysBetween(M_BOOK, M_DAY)} jours avant. À la réservation, le logiciel crée les étapes avec les délais réglés par le salon : l’essai coiffure et maquillage le ${dmy(M_TRIAL)} (J − ${M_TRIAL_BEFORE}), la liste des invitées confirmée au plus tard le ${dmy(M_GUESTS)} (J − ${M_GUESTS_BEFORE}), un rappel la veille, le ${dmy(M_EVE)}, et les créneaux du jour J. Le jour J, de 07:00 à 11:00 : Employée 2 pour Invitée 1, 2 et 3, 40 min chacune, de 07:00 à 09:00 ; Employée 3 pour le maquillage de la mariée, de 08:00 à 09:30 ; Employée 1 pour la coiffure de la mariée, de 09:30 à 11:00 ; la Cabine 2 réservée à la mariée de 08:00 à 11:00. Ces créneaux sont bloqués dans l’agenda : aucune réservation ordinaire ne peut les prendre. Exemple construit : cliente, invitées, employées, dates et heures inventées.`,
      header: 'Réservé en mars, préparé jusqu’au jour J · exemple construit',
      lead: 'À la réservation, l’essai et le planning du jour sont déjà dans l’agenda.',
      tlTitle: `Forfait mariée · Cliente A · jour J ${dmy(M_DAY)}`,
      steps: [[dmy(M_BOOK), 'Réservation', `J − ${daysBetween(M_BOOK, M_DAY)}`], [dmy(M_TRIAL), 'Essai', `J − ${M_TRIAL_BEFORE}`], [dmy(M_GUESTS), 'Liste des invitées', `J − ${M_GUESTS_BEFORE}`], [dmy(M_DAY), 'Jour J', 'samedi']],
      created: `Créés à la réservation : essai, date des invitées, rappel du ${dm(M_EVE)}`,
      dayTitle: `Jour J · samedi ${dmy(M_DAY)} · 07:00 → 11:00`,
      rows: ['Employée 2', 'Employée 3', 'Employée 1', 'Cabine 2'],
      labels: { guest: (i) => `Invitée ${i}`, makeup: 'Maquillage', hair: 'Coiffure', bride: 'Mariée · Cliente A' },
      blocked: 'Créneaux bloqués : aucune réservation ordinaire ne peut les prendre',
      line1: 'Un essai prévu dès le premier jour, pas la veille.', note: 'Exemple construit : cliente, invitées, dates et heures inventées.',
    },
  },
  en: {
    cover: { eyebrow: 'Beauty salon · institute · hair salon · Algeria · 2027', title: ['Beauty salon', 'software'], titleSize: 60, subtitle: ['The agenda by employee and by room, the counter,', 'client files and packages, in one place'], agendaTitle: 'Saturday · 09:00 → 15:30', cols: ['Employee 1', 'Employee 2', 'Employee 3'], counts: [[String(BOOK.length), 'appointments, one agenda'], [String(SOURCES.length), 'channels, one list'], ['0', 'double bookings']], countsTitle: 'What the agenda shows' },
    agenda: {
      title: 'One Saturday, three employees, one room', ts: 44,
      alt: agendaAlt('en'),
      header: 'Choose a request · constructed example',
      lead: 'Each service has its real duration, followed by a 15-minute buffer.',
      cols: [['Employee 1', 'colour, haircut'], ['Employee 2', 'blow-dry, care'], ['Employee 3', 'make-up, care'], ['Room 1', 'treatments']],
      svc: SVC.en, cli: CLI.en, emp: (k) => COLN.en[k],
      legend: [`buffer ${BUF} min`, 'asked for', 'placed'],
      panel: (v) => agendaPanel('en', v),
      line1: 'The lock answers when the request is made.', note: 'Constructed example: clients, employees, durations and times invented.',
    },
    fiche: {
      title: 'One client, one file, access rights', ts: 44,
      alt: `The file of Client A, constructed for the example: first visit on ${dmy(F_FIRST)}; phone number (seen by the manager and the reception, hidden from employees); preference, Saturday morning with Employee 1 (seen by all); colour formula, Shade 1 + Shade 2, 35 minutes’ processing, noted on ${dmy(TK_DATE)} by Employee 1 (seen by the manager and the employees, not by the reception); client’s note, a reaction reported on ${dmy(F_NOTE)} (seen by the manager and the employees); consent given on ${dmy(F_FIRST)} (seen by all); Facial package, 2 sessions used of 10 (seen by all). Below, the last three visits: ${dmy(F_HIST[0][0])}, Colour, Employee 1; ${dmy(F_HIST[1][0])}, Blow-dry, Employee 2; ${dmy(F_HIST[2][0])}, Haircut + colour, Employee 1. The file is shown in turn to the manager, to Employee 1 and to the reception, with fields hidden according to the role. “The same colour as last time?”: the formula of ${dmy(TK_DATE)} is on the file. The client can ask what is kept: the file can be exported. Constructed example: client, employees, shades and dates invented.`,
      header: 'The file by role · constructed example',
      lead: 'Each field says who can read it; the rest is hidden.',
      cardTitle: 'File · Client A', since: `First visit: ${dmy(F_FIRST)}`,
      seeTitle: 'Seen by',
      rows: [['Phone', '0X XX XX XX XX', 'manager, reception'], ['Preference', 'Saturday am, Employee 1', 'all'], ['Colour formula', 'Shade 1 + Shade 2 · 35 min', 'manager, employee'], ['Client’s note', `reaction reported ${dmy(F_NOTE)}`, 'manager, employee'], ['Consent', `given on ${dmy(F_FIRST)}`, 'all'], ['Package', 'Facial · 2 / 10', 'all']],
      views: ['View: manager', 'View: Employee 1', 'View: reception'], hidden: 'hidden',
      histTitle: 'Last three visits · seen by all',
      hist: F_HIST.map(([d, s, e]) => `${dmy(d)} · ${SVC.en[s]} · ${COLN.en[e]}`),
      ask: '“The same colour as last time?”', answer: `→ the formula of ${dmy(TK_DATE)} is on the file`,
      export: 'The client asks what is kept: the file can be exported',
      line1: 'A useful note, read only by whoever needs it.', note: 'Constructed example: client, shades and dates invented.',
    },
    ticket: {
      title: 'One visit, one ticket', ts: 44,
      alt: ticketAlt('en'),
      header: 'Tick the lines · constructed example',
      lead: 'The ticket is made from what was done, not from memory.',
      head: [`Ticket ${TK_ID}`, `Client A · ${dmy(TK_DATE)}`],
      lines: { coupe: ['Haircut · Employee 1', 'to settle'], couleur: ['Colour · Employee 1', 'to settle'], produit: ['Hair mask · 1 jar', 'to settle'], seance: [`Session 2 / ${PK_N} · Employee 3`, 'package'] },
      empty: 'possible line',
      stateTitle: 'Payment', states: ['open', 'paid'], methods: 'cash · card · transfer', noAmount: 'no amount on this page',
      moveTitle: 'Stock and package',
      moves: { produit: ['Counter · Hair mask', '6 → 5', 'sale'], couleur: ['Room · Colour tube', '12 → 11', 'use'], seance: ['Package · Client A', `${T_LINE.seance.left[0]} → ${T_LINE.seance.left[1]}`, 'left'] },
      still: { produit: ['Counter · Hair mask', '6'], couleur: ['Room · Colour tube', '12'], seance: ['Package · Client A', `${T_LINE.seance.left[0]}`] },
      noMove: 'no movement',
      counts: ['lines', 'to settle', 'package', 'movements'],
      line1: 'Each line of the ticket says where it comes from.', note: 'Constructed example: ticket, products and stock invented.',
    },
    forfait: {
      title: 'Ten sessions: how many are left?', ts: 44,
      alt: forfaitAlt('en'),
      header: 'Change the sessions used · constructed example',
      lead: 'A package is a count: sessions used, sessions left.',
      cardTitle: `Package of ${PK_N} sessions · Facial · Client A`,
      cardSub: `Bought on ${dmy(PK_BOUGHT)} · valid until ${dmy(PK_UNTIL)}`,
      date: (s) => dm(s), planned: 'planned',
      used: 'used', left: 'left',
      state: { zero: 'Not used yet', run: 'In progress', renew: 'Renewal proposed', done: 'Finished · to renew' },
      next: (s) => `Next session: ${dmy(s)}`, last: (s) => `Last session: ${dmy(s)}`, none: 'No session planned', noneUsed: 'No session used yet',
      rule: `Example setting: propose at ${PK_RENEW} sessions left`,
      line1: 'Nobody counts sessions in a notebook any more.', note: 'Constructed example: package, client and dates invented.',
    },
    mariee: {
      title: 'A bridal package, as a small project', ts: 44,
      alt: `A bridal package constructed for the example, for Client A, booked on ${dmy(M_BOOK)} for Saturday ${dmy(M_DAY)}, ${daysBetween(M_BOOK, M_DAY)} days ahead. At booking, the software creates the steps with the lead times set by the salon: the hair and make-up trial on ${dmy(M_TRIAL)} (D − ${M_TRIAL_BEFORE}), the guest list confirmed by ${dmy(M_GUESTS)} at the latest (D − ${M_GUESTS_BEFORE}), a reminder the day before, on ${dmy(M_EVE)}, and the slots of the wedding day. On the day, from 07:00 to 11:00: Employee 2 for Guest 1, 2 and 3, 40 minutes each, from 07:00 to 09:00; Employee 3 for the bride’s make-up, from 08:00 to 09:30; Employee 1 for the bride’s hair, from 09:30 to 11:00; Room 2 reserved for the bride from 08:00 to 11:00. These slots are blocked in the agenda: no ordinary booking can take them. Constructed example: client, guests, employees, dates and times invented.`,
      header: 'Booked in March, prepared up to the day · constructed example',
      lead: 'At booking, the trial and the day’s schedule are already in the agenda.',
      tlTitle: `Bridal package · Client A · wedding day ${dmy(M_DAY)}`,
      steps: [[dmy(M_BOOK), 'Booking', `D − ${daysBetween(M_BOOK, M_DAY)}`], [dmy(M_TRIAL), 'Trial', `D − ${M_TRIAL_BEFORE}`], [dmy(M_GUESTS), 'Guests confirmed', `D − ${M_GUESTS_BEFORE}`], [dmy(M_DAY), 'Wedding day', 'Saturday']],
      created: `Created at booking: the trial, the guest deadline, the reminder on ${dm(M_EVE)}`,
      dayTitle: `Wedding day · Saturday ${dmy(M_DAY)} · 07:00 → 11:00`,
      rows: ['Employee 2', 'Employee 3', 'Employee 1', 'Room 2'],
      labels: { guest: (i) => `Guest ${i}`, makeup: 'Make-up', hair: 'Hair', bride: 'Bride · Client A' },
      blocked: 'Blocked slots: no ordinary booking can take them',
      line1: 'A trial planned from the first day, not the day before.', note: 'Constructed example: client, guests, dates and times invented.',
    },
  },
  ar: {
    cover: { eyebrow: `صالون التجميل · معهد التجميل · الحلاقة · الجزائر · ${iso(2027)}`, title: ['برنامج', 'صالون التجميل'], titleSize: 60, subtitle: ['المواعيد حسب الموظفة والغرفة، والصندوق،', 'وبطاقات الزبونات، والباقات، في مكان واحد'], agendaTitle: `السبت · ${iso('09:00 → 15:30')}`, cols: [`الموظفة ${iso(1)}`, `الموظفة ${iso(2)}`, `الموظفة ${iso(3)}`], counts: [[iso(BOOK.length), 'مواعيد في جدول واحد'], [iso(SOURCES.length), 'قنوات، وقائمة واحدة'], [iso(0), 'حجز مزدوج']], countsTitle: 'ما يُظهره جدول المواعيد' },
    agenda: {
      title: 'يوم سبت، ثلاث موظفات، وغرفة واحدة', ts: 44,
      alt: agendaAlt('ar'),
      header: 'اختاروا طلباً · مثال مركّب',
      lead: `لكل خدمة مدّتها الحقيقية، ويليها وقت فاصل مدّته ${iso(15)} دقيقة.`,
      cols: [[`الموظفة ${iso(1)}`, 'الصبغة، القصّ'], [`الموظفة ${iso(2)}`, 'التصفيف، العناية'], [`الموظفة ${iso(3)}`, 'المكياج، العناية'], [`الغرفة ${iso(1)}`, 'العناية']],
      svc: SVC.ar, cli: CLI.ar, emp: (k) => COLN.ar[k],
      legend: [`وقت فاصل ${iso(BUF)} دقيقة`, 'مطلوب', 'محجوز'],
      panel: (v) => agendaPanel('ar', v),
      line1: 'القفل يجيب لحظة الطلب.', note: 'مثال مركّب: الزبونات والموظفات والمدد والساعات مخترَعة.',
    },
    fiche: {
      title: 'زبونة واحدة، بطاقة واحدة، وصلاحيات', ts: 44,
      alt: `بطاقة الزبونة أ، مركّبة للمثال: أول زيارة يوم ${iso(dmy(F_FIRST))}؛ رقم الهاتف (تراه المسيّرة والاستقبال، ومخفيّ عن الموظفات)؛ التفضيل، صباح السبت مع الموظفة ${iso(1)} (يراه الجميع)؛ تركيبة الصبغة، الدرجة ${iso(1)} + الدرجة ${iso(2)}، ومدّة ترك ${iso(35)} دقيقة، سجّلتها الموظفة ${iso(1)} يوم ${iso(dmy(TK_DATE))} (تراها المسيّرة والموظفات، لا الاستقبال)؛ ملاحظة الزبونة، ردّ فعل أبلغت عنه يوم ${iso(dmy(F_NOTE))} (تراها المسيّرة والموظفات)؛ الموافقة، أُعطيت يوم ${iso(dmy(F_FIRST))} (يراها الجميع)؛ باقة العناية بالوجه، ${iso('2 / 10')} حصص مستعملة (يراها الجميع). وتحتها آخر ثلاث زيارات: ${iso(dmy(F_HIST[0][0]))}، الصبغة، الموظفة ${iso(1)}؛ و${iso(dmy(F_HIST[1][0]))}، التصفيف، الموظفة ${iso(2)}؛ و${iso(dmy(F_HIST[2][0]))}، قصّ وصبغة، الموظفة ${iso(1)}. وتُعرض البطاقة تباعاً للمسيّرة، ثم للموظفة ${iso(1)}، ثم للاستقبال، مع إخفاء الحقول حسب الدور. «الصبغة نفسها التي وضعتموها المرة الماضية؟»: تركيبة ${iso(dmy(TK_DATE))} موجودة في البطاقة. ويمكن للزبونة أن تسأل عمّا يُحفظ عنها: البطاقة قابلة للتصدير. مثال مركّب: الزبونة والموظفات والدرجات والتواريخ مخترَعة.`,
      header: 'البطاقة حسب الدور · مثال مركّب',
      lead: 'كل حقل يقول من يستطيع قراءته؛ والباقي مخفيّ.',
      cardTitle: 'بطاقة · الزبونة أ', since: `أول زيارة: ${iso(dmy(F_FIRST))}`,
      seeTitle: 'يراه',
      rows: [['الهاتف', iso('0X XX XX XX XX'), 'المسيّرة، الاستقبال'], ['التفضيل', `صباح السبت، الموظفة ${iso(1)}`, 'الجميع'], ['تركيبة الصبغة', `الدرجة ${iso(1)} + الدرجة ${iso(2)} · ترك ${iso(35)} دقيقة`, 'المسيّرة، الموظفة'], ['ملاحظة الزبونة', `ردّ فعل أُبلغ عنه ${iso(dmy(F_NOTE))}`, 'المسيّرة، الموظفة'], ['الموافقة', `أُعطيت يوم ${iso(dmy(F_FIRST))}`, 'الجميع'], ['الباقة', `عناية بالوجه · ${iso('2 / 10')}`, 'الجميع']],
      views: ['العرض: المسيّرة', `العرض: الموظفة ${iso(1)}`, 'العرض: الاستقبال'], hidden: 'مخفيّ',
      histTitle: 'آخر ثلاث زيارات · يراها الجميع',
      hist: F_HIST.map(([d, s, e]) => `${iso(dmy(d))} · ${SVC.ar[s]} · ${COLN.ar[e]}`),
      ask: '«الصبغة نفسها التي وضعتموها المرة الماضية؟»', answer: `← تركيبة ${iso(dmy(TK_DATE))} موجودة في البطاقة`,
      export: 'تسأل الزبونة عمّا يُحفظ عنها: البطاقة قابلة للتصدير',
      line1: 'ملاحظة مفيدة، لا يقرؤها إلا من يحتاجها.', note: 'مثال مركّب: الزبونة والدرجات والتواريخ مخترَعة.',
    },
    ticket: {
      title: 'زيارة واحدة، وصل واحد', ts: 44,
      alt: ticketAlt('ar'),
      header: 'أشّروا الأسطر · مثال مركّب',
      lead: 'يُعدّ الوصل ممّا أُنجز فعلاً، لا من الذاكرة.',
      head: [`الوصل ${iso(TK_ID)}`, `الزبونة أ · ${iso(dmy(TK_DATE))}`],
      lines: { coupe: [`قصّ الشعر · الموظفة ${iso(1)}`, 'للدفع'], couleur: [`الصبغة · الموظفة ${iso(1)}`, 'للدفع'], produit: ['قناع الشعر · علبة واحدة', 'للدفع'], seance: [`الحصة ${iso(`2 / ${PK_N}`)} · الموظفة ${iso(3)}`, 'من الباقة'] },
      empty: 'سطر ممكن',
      stateTitle: 'الدفع', states: ['مفتوح', 'مدفوع'], methods: 'نقداً · بالبطاقة · بالتحويل', noAmount: 'لا مبلغ في هذه الصفحة',
      moveTitle: 'المخزون والباقة',
      moves: { produit: ['البيع · قناع الشعر', iso('6 → 5'), 'بيع'], couleur: ['الغرفة · أنبوب صبغة', iso('12 → 11'), 'استعمال'], seance: ['الباقة · الزبونة أ', iso(`${T_LINE.seance.left[0]} → ${T_LINE.seance.left[1]}`), 'متبقية'] },
      still: { produit: ['البيع · قناع الشعر', iso(6)], couleur: ['الغرفة · أنبوب صبغة', iso(12)], seance: ['الباقة · الزبونة أ', iso(T_LINE.seance.left[0])] },
      noMove: 'دون حركة',
      counts: ['الأسطر', 'للدفع', 'من الباقة', 'الحركات'],
      line1: 'كل سطر في الوصل يقول من أين جاء.', note: 'مثال مركّب: الوصل والمنتجات والمخزون مخترَعة.',
    },
    forfait: {
      title: 'عشر حصص، كم بقي منها؟', ts: 44,
      alt: forfaitAlt('ar'),
      header: 'غيّروا عدد الحصص المستعملة · مثال مركّب',
      lead: 'الباقة عدد: حصص مستعملة، وحصص متبقية.',
      cardTitle: `باقة ${iso(PK_N)} حصص · عناية بالوجه · الزبونة أ`,
      cardSub: `اشتُريت يوم ${iso(dmy(PK_BOUGHT))} · صالحة إلى ${iso(dmy(PK_UNTIL))}`,
      date: (s) => iso(dm(s)), planned: 'مبرمجة',
      used: 'مستعملة', left: 'متبقية',
      state: { zero: 'لم تُستعمل بعد', run: 'قيد الاستعمال', renew: 'التجديد مقترح', done: 'منتهية · للتجديد' },
      next: (s) => `الحصة المقبلة: ${iso(dmy(s))}`, last: (s) => `آخر حصة: ${iso(dmy(s))}`, none: 'لا حصة مبرمجة', noneUsed: 'لم تُستعمل أي حصة',
      rule: 'إعداد المثال: الاقتراح حين تبقى حصتان',
      line1: 'لم يعد أحد يعدّ الحصص في دفتر.', note: 'مثال مركّب: الباقة والزبونة والتواريخ مخترَعة.',
    },
    mariee: {
      title: 'باقة العروس، كمشروع صغير', ts: 44,
      alt: `باقة عروس مركّبة للمثال، للزبونة أ، حُجزت يوم ${iso(dmy(M_BOOK))} ليوم السبت ${iso(dmy(M_DAY))}، أي قبل ${iso(daysBetween(M_BOOK, M_DAY))} يوماً. عند الحجز، ينشئ البرنامج المراحل بالآجال التي يضبطها الصالون: تجربة التسريحة والمكياج يوم ${iso(dmy(M_TRIAL))} (قبل العرس بـ${iso(M_TRIAL_BEFORE)} يوماً)، وتأكيد قائمة المرافقات في أجل أقصاه ${iso(dmy(M_GUESTS))} (قبل العرس بـ${iso(M_GUESTS_BEFORE)} يوماً)، وتذكير عشية الموعد يوم ${iso(dmy(M_EVE))}، وأوقات يوم العرس. ويوم العرس، من ${iso('07:00')} إلى ${iso('11:00')}: الموظفة ${iso(2)} للمرافقات ${iso(1)} و${iso(2)} و${iso(3)}، ${iso(40)} دقيقة لكل واحدة، من ${iso('07:00')} إلى ${iso('09:00')}؛ والموظفة ${iso(3)} لمكياج العروس، من ${iso('08:00')} إلى ${iso('09:30')}؛ والموظفة ${iso(1)} لتسريحة العروس، من ${iso('09:30')} إلى ${iso('11:00')}؛ والغرفة ${iso(2)} محجوزة للعروس من ${iso('08:00')} إلى ${iso('11:00')}. وهذه الأوقات مغلقة في جدول المواعيد: لا يمكن لأي حجز عادي أن يأخذها. مثال مركّب: الزبونة والمرافقات والموظفات والتواريخ والساعات مخترَعة.`,
      header: 'حُجزت في مارس، وتُحضَّر إلى يوم العرس · مثال مركّب',
      lead: 'عند الحجز، تكون التجربة وبرنامج اليوم في جدول المواعيد.',
      tlTitle: `باقة العروس · الزبونة أ · يوم العرس ${iso(dmy(M_DAY))}`,
      steps: [[iso(dmy(M_BOOK)), 'الحجز', `قبل ${iso(daysBetween(M_BOOK, M_DAY))} يوماً`], [iso(dmy(M_TRIAL)), 'التجربة', `قبل ${iso(M_TRIAL_BEFORE)} يوماً`], [iso(dmy(M_GUESTS)), 'تأكيد المرافقات', `قبل ${iso(M_GUESTS_BEFORE)} يوماً`], [iso(dmy(M_DAY)), 'يوم العرس', 'السبت']],
      created: `أُنشئت عند الحجز: التجربة، وأجل المرافقات، وتذكير ${iso(dm(M_EVE))}`,
      dayTitle: `يوم العرس · السبت ${iso(dmy(M_DAY))} · ${iso('07:00 → 11:00')}`,
      rows: [`الموظفة ${iso(2)}`, `الموظفة ${iso(3)}`, `الموظفة ${iso(1)}`, `الغرفة ${iso(2)}`],
      labels: { guest: (i) => `مرافقة ${iso(i)}`, makeup: 'المكياج', hair: 'التسريحة', bride: 'العروس · الزبونة أ' },
      blocked: 'أوقات مغلقة: لا يمكن لأي حجز عادي أن يأخذها',
      line1: 'تجربة مبرمجة من اليوم الأول، لا عشية العرس.', note: 'مثال مركّب: الزبونة والمرافقات والتواريخ والساعات مخترَعة.',
    },
  },
};
