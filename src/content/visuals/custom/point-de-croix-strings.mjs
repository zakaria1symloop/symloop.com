// Data, arithmetic and words of the figures of point-de-croix.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Two figures are computations on stated assumptions (the loop, the pitch of a panel); the café, the 24
// screens and the announcement are constructed examples. The figures, the sentences under them, the captions and the check script all
// use the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${n} ${few}` : r >= 11 ? `${n} ${many}` : `${n} ${sg}`; };
export const dec = (l, v) => (l === 'fr' ? String(v).replace('.', ',') : String(v));
const sep = (l) => (l === 'ar' ? '، ' : ', ');
const r1 = (v) => Math.round((v + 1e-9) * 10) / 10;

// ── 1. the loop (computation) ─────────────────────────────────────────────
// n messages of 8 seconds, one after another; a person passes at any moment and has the screen in view for 20 seconds. The share who
// see ONE given message from its first to its last second is (20 - 8) / length of the loop, never above 100 %
export const LO = { min: 1, max: 12, step: 1, def: 6 }; export const MSG = 8; export const VIEW = 20;
export const loop = (n) => { const len = n * MSG; return { n, len, pct: r1(Math.min(1, (VIEW - MSG) / len) * 100) }; };
export const back = (sec, n) => Math.round((sec / loop(n).len) * 100) / 100; // how many times the loop comes back in a waiting room
const msgAr = (n) => arN(n, 'رسالة', 'رسالة واحدة', 'رسالتان', 'رسائل', 'رسالة'); const secAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
const loSay = (l) => (n) => { const q = loop(n); const p = dec(l, q.pct); const cap = n === 1;
  if (l === 'fr') return `${n} ${s2(l, n, 'message', 'messages')} de ${MSG} s : la boucle dure ${q.len} s. Une personne a l’écran en vue pendant ${VIEW} s. En moyenne, ${p} personnes sur 100 voient votre message du début à la fin. Calcul : (${VIEW} − ${MSG}) ÷ ${q.len}${cap ? ', plafonné à 100 %' : ''}.`;
  if (l === 'en') return `${n} ${s2(l, n, 'message', 'messages')} of ${MSG} s: the loop lasts ${q.len} s. A person has the screen in view for ${VIEW} s. On average, ${p} people out of 100 see your message from beginning to end. Computation: (${VIEW} − ${MSG}) ÷ ${q.len}${cap ? ', capped at 100%' : ''}.`;
  return `${msgAr(n)}، ${n === 1 ? 'مدتها' : n === 2 ? 'مدة كل واحدة' : 'مدة كل رسالة'} ${secAr(MSG)}: مدة الحلقة ${secAr(q.len)}. يبقى المارّ أمام الشاشة ${secAr(VIEW)}. من بين 100 مارّ، يرى رسالتكم من أولها إلى آخرها ${p} في المتوسط. حساب: (${VIEW} − ${MSG}) ÷ ${q.len}${cap ? '، والحد الأقصى 100%' : ''}.`; };

// ── 2. the pitch of an LED panel (computation) ────────────────────────────
// two neighbouring points melt together when the angle between them is about one minute of arc: distance = pitch / tan(1/60 degree)
export const PI_OPT = ['2.5', '4', '6', '10']; export const PI_DEF = '6'; export const WIDE = 3; export const CELL = 12; export const PIECE = 120; // panel 3 m wide, 12 points a character, a piece of 120 mm
export const pitch = (k) => { const p = Number(k); const pts = Math.round((WIDE * 1000) / p); return { p, m: r1(p / 1000 / Math.tan(Math.PI / 180 / 60)).toFixed(1), pts, chars: Math.floor(pts / CELL), n: PIECE / p }; };
const piSay = (l) => (k) => { const q = pitch(k); const p = dec(l, k); const m = dec(l, q.m);
  if (l === 'fr') return `Pas de ${p} mm : les points se fondent à partir d’environ ${m} m. Sur un panneau de ${WIDE} m de large, ${q.pts} points, donc ${q.chars} caractères sur une ligne, si un caractère prend ${CELL} points de large. Calcul : pas ÷ tan(1 minute d’arc). C’est une approximation, la vue varie.`;
  if (l === 'en') return `A pitch of ${p} mm: the points melt together from about ${m} m. Across a panel ${WIDE} m wide, ${q.pts} points, so ${q.chars} characters on a line, if one character takes ${CELL} points across. Computation: pitch ÷ tan(1 minute of arc). It is an approximation, eyesight varies.`;
  return `تباعد النقاط ${p} مم: تذوب النقاط في العين ابتداءً من نحو ${m} م. على لوحة عرضها ${WIDE} أمتار، عدد النقاط ${q.pts}، فيتسع السطر لعدد من الحروف قدره ${q.chars}، إن أخذ الحرف ${CELL} نقطة عرضاً. حساب: التباعد مقسوم على ظل دقيقة قوسية واحدة. وهو تقريب، فالبصر يختلف من شخص إلى آخر.`; };

// ── 3. one screen in a café, five rules ───────────────────────────────────
// urgent first, then the time slot, then the base loop; every message has a start and an end (minutes since midnight, end excluded)
export const RULES = { urgent: { rank: 1, from: 810, to: 1320 }, matin: { rank: 2, from: 420, to: 660 }, midi: { rank: 2, from: 690, to: 900 }, soir: { rank: 2, from: 1290, to: 1380 }, base: { rank: 3, from: 390, to: 1380 } };
export const HOURS = [405, 480, 675, 750, 840, 960, 1305, 1335]; export const HO = { min: 0, max: HOURS.length - 1, step: 1, def: 4 };
export const active = (t) => Object.keys(RULES).filter((k) => t >= RULES[k].from && t < RULES[k].to).sort((a, b) => RULES[a].rank - RULES[b].rank);
export const onAir = (t) => active(t)[0];
export const nextStart = (t) => Math.min(...Object.values(RULES).map((q) => q.from).filter((x) => x > t)); // the loop gives way to the next slot
export const clock = (l, t) => { const h = Math.floor(t / 60); const m = t % 60; return l === 'fr' ? `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}` : `${h}:${String(m).padStart(2, '0')}`; };
export const RN = {
  fr: { base: 'la boucle de base', matin: 'le menu du petit-déjeuner', midi: 'le menu du déjeuner', urgent: '« plat du jour terminé »', soir: 'le message de fermeture' },
  en: { base: 'the base loop', matin: 'the breakfast menu', midi: 'the lunch menu', urgent: '“dish of the day finished”', soir: 'the closing message' },
  ar: { base: 'الحلقة الأساسية', matin: 'قائمة الفطور', midi: 'قائمة الغداء', urgent: '«نفد طبق اليوم»', soir: 'رسالة الإغلاق' },
};
const KIND = { fr: { 1: 'la règle « urgent »', 2: 'la règle « créneau horaire »', 3: 'la règle « boucle de base »' }, en: { 1: 'the “urgent” rule', 2: 'the “time slot” rule', 3: 'the “base loop” rule' }, ar: { 1: 'قاعدة «عاجل»', 2: 'قاعدة «الفترة الزمنية»', 3: 'قاعدة «الحلقة الأساسية»' } };
const hoSay = (l) => (i) => { const t = HOURS[i]; const a = active(t); const w = a[0]; const lost = a.slice(1); const h = clock(l, t); const N = RN[l]; const end = clock(l, w === 'base' ? nextStart(t) : RULES[w].to); const list = lost.map((k) => N[k]);
  if (l === 'fr') return `${h} : à l’écran, ${N[w]}. ${KIND.fr[RULES[w].rank][0].toUpperCase()}${KIND.fr[RULES[w].rank].slice(1)} l’emporte. ${lost.length ? `${list.join(' et ')} ${lost.length > 1 ? 'attendent' : 'attend'} : ${lost.length > 1 ? 'leur rang est plus bas' : 'son rang est plus bas'}.` : 'Aucun créneau n’est ouvert et rien n’est urgent : la boucle remplit le trou, l’écran n’est pas noir.'} Fin prévue à ${end}. ${EX.fr}`.replace(/\. (la|le) /g, (m, x) => `. ${x === 'la' ? 'La' : 'Le'} `);
  if (l === 'en') return `${h}: on the screen, ${N[w]}. ${KIND.en[RULES[w].rank][0].toUpperCase()}${KIND.en[RULES[w].rank].slice(1)} wins. ${lost.length ? `${list.join(' and ')} ${lost.length > 1 ? 'wait' : 'waits'}: ${lost.length > 1 ? 'their rank is lower' : 'its rank is lower'}.` : 'No time slot is open and nothing is urgent: the loop fills the gap, the screen is not black.'} It ends at ${end}. ${EX.en}`.replace(/\. the /g, '. The ');
  return `الساعة ${h}: على الشاشة ${N[w]}. تفوز ${KIND.ar[RULES[w].rank]}. ${lost.length ? `وتنتظر ${list.join(' و')}، لأن رتبتها أدنى.` : 'لا فترة مفتوحة ولا شيء عاجل: تملأ الحلقة الفراغ، فلا تكون الشاشة سوداء.'} النهاية المقررة الساعة ${end}. ${EX.ar}`; };

// ── 4. sixteen incidents, four safeguards ─────────────────────────────────
// each incident names ALL the safeguards it needs to be hidden from the public or cut short; two need something no software has
export const SA_OPT = ['copie', 'reprise', 'fin', 'alerte']; export const SA_DEF = { copie: true, reprise: false, fin: false, alerte: false };
export const INC = [['reseau', 'copie'], ['reseau', 'copie'], ['courant', 'reprise'], ['promo', 'fin'], ['fichier', 'copie'], ['fige', 'alerte'], ['reseau', 'copie'], ['debranche', '-'], ['courant', 'reprise'], ['heure', 'reprise'], ['reseau', 'copie'], ['promo', 'fin'], ['courant', 'copie+reprise'], ['fichier', 'copie'], ['dalle', '-'], ['fige', 'alerte']].map(([kind, need]) => ({ kind, need: need.split('+') }));
export const seenBy = (s) => INC.map((q, i) => i).filter((i) => !INC[i].need.every((k) => s[k]));
export const IK = ['reseau', 'courant', 'fige', 'fichier', 'promo', 'heure', 'debranche', 'dalle'];
export const kindsOf = (s) => IK.map((k) => [k, seenBy(s).filter((i) => INC[i].kind === k).length]).filter((q) => q[1]);
export const INCW = {
  fr: { reseau: 'réseau coupé', courant: 'courant coupé', fige: 'lecteur figé', fichier: 'fichier absent', promo: 'promo finie', heure: 'heure fausse', debranche: 'débranché', dalle: 'dalle cassée' },
  en: { reseau: 'network cut', courant: 'power cut', fige: 'player frozen', fichier: 'file missing', promo: 'offer expired', heure: 'wrong clock', debranche: 'unplugged', dalle: 'broken panel' },
  ar: { reseau: 'انقطاع الشبكة', courant: 'انقطاع الكهرباء', fige: 'مشغّل متجمّد', fichier: 'ملف غائب', promo: 'عرض منتهٍ', heure: 'ساعة خاطئة', debranche: 'فُصل باليد', dalle: 'لوحة مكسورة' },
};
const SAW = { fr: { copie: 'messages gardés sur place', reprise: 'repart seul après une coupure', fin: 'date de fin obligatoire', alerte: 'alerte après 15 minutes' }, en: { copie: 'messages kept on the spot', reprise: 'restarts by itself after a cut', fin: 'compulsory end date', alerte: 'alert after 15 minutes' }, ar: { copie: 'الرسائل محفوظة في المكان', reprise: 'استئناف تلقائي بعد الانقطاع', fin: 'تاريخ نهاية إلزامي', alerte: 'تنبيه بعد 15 دقيقة' } };
const saSay = (l) => (s) => { const on = SA_OPT.filter((k) => s[k]); const n = on.length; const v = seenBy(s).length; const p = n ? ` (${on.map((k) => SAW[l][k]).join(sep(l))})` : ''; const w = kindsOf(s).map(([k, c]) => `${INCW[l][k]} ${c}`).join(sep(l)); const T = INC.length;
  if (l === 'fr') return `${n} ${s2(l, n, 'garde-fou coché', 'garde-fous cochés')} sur ${SA_OPT.length}${p}. Le public a vu ${v} ${s2(l, v, 'incident', 'incidents')} sur ${T}. Il reste : ${w}. ${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'safeguard', 'safeguards')} ticked out of ${SA_OPT.length}${p}. The public saw ${v} ${s2(l, v, 'incident', 'incidents')} out of ${T}. Left: ${w}. ${EX.en}`;
  return `الضمانات المختارة: ${n} من ${SA_OPT.length}${p}. الحوادث التي رآها الجمهور: ${v} من ${T}. الباقي: ${w}. ${EX.ar}`; };

// ── 5. one announcement, three lengths ────────────────────────────────────
// our working rule, to be tested on the spot: two words a second, and time to read it twice. An hour ("17 h", "5 pm") counts as one word
export const PL_OPT = ['voiture', 'trottoir', 'comptoir', 'attente']; export const PL_DEF = 'trottoir'; export const SECS = { voiture: 4, trottoir: 8, comptoir: 30, attente: 180 }; export const RATE = 2; export const TWICE = 2;
export const TXT = {
  fr: ['Chers clients, nous avons le plaisir de vous informer que, tous les jours sauf le vendredi, du pain bien chaud sort de notre four à 17 h.', 'Du pain chaud tous les jours à 17 h, sauf le vendredi.', 'Pain chaud à 17 h'],
  en: ['Dear customers, we are pleased to inform you that, every day of the week except Friday, fresh hot bread comes out of our oven at 5 pm.', 'Fresh hot bread here every day at 5 pm, except on Friday.', 'Hot bread at 5 pm'],
  ar: ['زبائننا الكرام، يسعدنا أن نعلمكم أن الخبز الساخن يخرج من الفرن كل يوم في الساعة الخامسة مساءً، ما عدا يوم الجمعة، فأهلاً بكم في محلنا دائماً.', 'خبز ساخن كل يوم في الساعة الخامسة مساءً، ما عدا الجمعة.', 'خبز ساخن الساعة الخامسة'],
};
export const wordsOf = (str) => str.replace(/(\d+) (h|pm)\b/g, '$1\u00a0$2').split(' ');
export const LEN = Object.fromEntries(Object.entries(TXT).map(([l, A]) => [l, A.map((x) => wordsOf(x).length)]));
export const room4 = (k) => (SECS[k] * RATE) / TWICE;
export const passes = (l, k) => LEN[l].map((n) => n <= room4(k));
const PLW = { fr: { voiture: 'Voiture au carrefour, 4 s', trottoir: 'Trottoir, 8 s', comptoir: 'Comptoir, 30 s', attente: 'Salle d’attente, 3 min' }, en: { voiture: 'Car at a crossroads, 4 s', trottoir: 'Pavement, 8 s', comptoir: 'Counter, 30 s', attente: 'Waiting room, 3 min' }, ar: { voiture: 'سيارة عند المفترق، 4 ثوانٍ', trottoir: 'الرصيف، 8 ثوانٍ', comptoir: 'الكونتوار، 30 ثانية', attente: 'قاعة الانتظار، 3 دقائق' } };
const wAr = (n) => arN(n, 'كلمة', 'كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة');
const plSay = (l) => (k) => { const n = room4(k); const P = passes(l, k); const y = LEN[l].filter((q, i) => P[i]); const no = LEN[l].filter((q, i) => !P[i]); const w = l === 'ar' ? ' و' : l === 'fr' ? ' et ' : ' and ';
  if (l === 'fr') return `${PLW.fr[k]} : ${n} ${s2(l, n, 'mot', 'mots')} au plus. ${y.length === 1 ? `Seule la version de ${y[0]} mots passe` : `Les ${y.length} versions passent (${y.join(', ')} mots)`}. ${no.length ? `Trop longues : celles de ${no.join(w)} mots.` : 'Aucune n’est trop longue.'} Notre règle, à essayer sur place : ${RATE} mots par seconde, lus ${TWICE} fois. ${EX.fr}`;
  if (l === 'en') return `${PLW.en[k]}: ${n} ${s2(l, n, 'word', 'words')} at most. ${y.length === 1 ? `Only the ${y[0]}-word version fits` : `All ${y.length} versions fit (${y.join(', ')} words)`}. ${no.length ? `Too long: those of ${no.join(w)} words.` : 'None is too long.'} Our rule, to be tried on the spot: ${RATE} words a second, read twice. ${EX.en}`;
  return `${PLW.ar[k]}: ${wAr(n)} على الأكثر. ${y.length === 1 ? `لا تصلح إلا نسخة ${wAr(y[0])}` : `تصلح النسخ الثلاث (${y.join('، ')})`}. ${no.length ? `والأطول من اللازم نسختا ${no.join(w)} كلمة.` : 'ولا واحدة أطول من اللازم.'} قاعدتنا، وتُجرَّب في المكان: كلمتان في الثانية، وقراءة مرتين. ${EX.ar}`; };

export const CONTROLS = {
  fr: {
    boucle: { label: 'Messages dans la boucle', format: (v) => `${v}`, say: loSay('fr') },
    pas: { label: 'Pas du panneau', options: { 2.5: '2,5 mm', 4: '4 mm', 6: '6 mm', 10: '10 mm' }, say: piSay('fr') },
    antenne: { label: 'Il est', format: (v) => clock('fr', HOURS[v]), say: hoSay('fr') },
    incidents: { label: 'Garde-fous', options: { copie: 'Copie sur place', reprise: 'Repart seul', fin: 'Date de fin', alerte: 'Alerte à 15 min' }, say: saSay('fr') },
    mots: { label: 'Qui lit', options: PLW.fr, say: plSay('fr') },
  },
  en: {
    boucle: { label: 'Messages in the loop', format: (v) => `${v}`, say: loSay('en') },
    pas: { label: 'Pitch of the panel', options: { 2.5: '2.5 mm', 4: '4 mm', 6: '6 mm', 10: '10 mm' }, say: piSay('en') },
    antenne: { label: 'The time is', format: (v) => clock('en', HOURS[v]), say: hoSay('en') },
    incidents: { label: 'Safeguards', options: { copie: 'Copy on the spot', reprise: 'Restarts alone', fin: 'End date', alerte: 'Alert at 15 min' }, say: saSay('en') },
    mots: { label: 'Who reads', options: PLW.en, say: plSay('en') },
  },
  ar: {
    boucle: { label: 'عدد الرسائل في الحلقة', format: (v) => `${v}`, say: loSay('ar') },
    pas: { label: 'تباعد نقاط اللوحة', options: { 2.5: '2.5 مم', 4: '4 مم', 6: '6 مم', 10: '10 مم' }, say: piSay('ar') },
    antenne: { label: 'الساعة', format: (v) => clock('ar', HOURS[v]), say: hoSay('ar') },
    incidents: { label: 'الضمانات', options: { copie: 'نسخة في المكان', reprise: 'استئناف تلقائي', fin: 'تاريخ نهاية', alerte: 'تنبيه بعد 15 دقيقة' }, say: saSay('ar') },
    mots: { label: 'من يقرأ', options: PLW.ar, say: plSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
const colon = (l) => (l === 'fr' ? ' :' : ':');
const loops = (l) => [1, 2, 3, 6, 12].map((n) => `${n}${colon(l)} ${dec(l, loop(n).pct)}`).join(sep(l) === ', ' ? ' ; ' : '، ').replace(/ ;/g, l === 'fr' ? ' ;' : ';');
const pits = (l) => PI_OPT.map((k) => `${dec(l, k)} ${l === 'ar' ? 'مم' : 'mm'}${colon(l)} ${dec(l, pitch(k).m)} ${l === 'ar' ? 'م' : 'm'}`).join(l === 'ar' ? '، ' : l === 'fr' ? ' ; ' : '; ');
const day = (l) => HOURS.map((t) => `${clock(l, t)}${l === 'ar' ? '، ' : ', '}${RN[l][onAir(t)]}`).join(l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ');
const none = seenBy({}).length; const every = seenBy({ copie: 1, reprise: 1, fin: 1, alerte: 1 }).length;
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Vitrines, menus, ateliers · 2027', title: ['Logiciel', 'affichage', 'dynamique'], titleSize: 116, subtitle: ['Écrit pour la personne qui passe,', 'pas pour celle qui l’a commandé.'] },
    boucle: { l: 'fr', title: 'Le douzième message', header: 'Des messages de 8 s à la suite, et 20 s pour les voir', alt: `Une longue bande de lin brodée, un motif par message. Sur 100 personnes, combien voient un message en entier, selon le nombre de messages dans la boucle : ${loops('fr')}. Calcul.`, view: 'ce qu’une personne a sous les yeux : 20 s', yours: 'le vôtre', beads: 'Une perle : une personne. Pleine : message vu en entier.', big: 'sur 100, en moyenne', len: 'durée de la boucle', foot: 'Calcul, avec les durées indiquées.' },
    pas: { l: 'fr', title: 'Le même pain, quatre broderies', header: 'Un carré de 12 cm, pris sur quatre panneaux LED', alt: `Le même motif de pain brodé avec des points de plus en plus gros. Distance à partir de laquelle les points se fondent, environ, ${pits('fr')}. Calcul.`, piece: '12 cm du panneau', across: 'points dans la largeur de ce carré', far: 'les points se fondent à partir de', about: 'environ', pts: ['points sur', '3 m de large'], chars: ['caractères', 'sur une ligne'], line: 'Une ligne du panneau de 3 m, un carré par caractère', foot: 'Calcul. Approximation : la vue varie.' },
    antenne: { l: 'fr', title: 'Que montre l’écran à cette heure ?', header: 'Un café inventé, un écran, cinq règles', alt: `Un tambour à broder, gradué en 24 heures, avec trois anneaux : urgent, créneau horaire, boucle de base. ${day('fr')}. Exemple construit.`, air: 'à l’écran', rows: ['Urgent', 'Créneau', 'Boucle'], st: { win: 'à l’écran', wait: 'attend', off: 'pas maintenant' }, name: { base: 'Boucle de base', matin: 'Petit-déjeuner', midi: 'Menu du déjeuner', urgent: 'Plat terminé', soir: 'On ferme à 22 h' }, foot: 'Exemple construit. L’anneau intérieur gagne.' },
    incidents: { l: 'fr', title: 'Un mois, 24 écrans, 16 incidents', header: 'Cochez un garde-fou : la broderie se referme', alt: `Seize petits carrés de lin épinglés sur une grille en papier, un par incident. Sans garde-fou, le public voit les ${none}. Avec les quatre, il en voit encore ${every} : une télévision débranchée à la main et une dalle cassée. Exemple construit.`, sg: { copie: 'Copie sur place', reprise: 'Repart seul, à l’heure', fin: 'Date de fin', alerte: 'Alerte après 15 min' }, seen: ['incident vu', 'incidents vus'], by: 'par le public, sur 16', on: ['garde-fou coché', 'garde-fous cochés'], leg: ['caché ou raccourci', 'vu par le public'], foot: 'Exemple construit. Faites votre propre liste.' },
    mots: { l: 'fr', title: 'La même annonce, trois longueurs', header: 'Deux mots par seconde, et le temps de lire deux fois', alt: `Trois broderies avec la même annonce, en ${LEN.fr.join(', ')} mots. En voiture ou sur le trottoir, seule la plus courte passe ; au comptoir et en salle d’attente, les trois passent. Exemple construit.`, who: PLW.fr, max: ['mot au plus', 'mots au plus'], words: ['mot', 'mots'], yes: 'le temps suffit', no: 'trop long', foot: 'Règle de travail, à essayer sur place.' },
  },
  en: {
    cover: { eyebrow: 'Windows, menus, workshops · 2027', title: ['Digital', 'signage', 'software'], titleSize: 122, subtitle: ['Written for the person who passes,', 'not for the one who ordered it.'] },
    boucle: { l: 'en', title: 'The twelfth message', header: 'Messages of 8 s in a row, and 20 s to see them', alt: `A long embroidered band of linen, one motif per message. Out of 100 people, how many see one message whole, by number of messages in the loop: ${loops('en')}. Computation.`, view: 'what one person has in view: 20 s', yours: 'yours', beads: 'One bead: one person. Full: message seen whole.', big: 'out of 100, on average', len: 'length of the loop', foot: 'Computation, with the durations shown.' },
    pas: { l: 'en', title: 'The same bread, four embroideries', header: 'A square of 12 cm, taken from four LED panels', alt: `The same loaf stitched with larger and larger points. Distance from which the points melt together, about, ${pits('en')}. Computation.`, piece: '12 cm of the panel', across: 'points across this square', far: 'the points melt together from', about: 'about', pts: ['points across', '3 m of panel'], chars: ['characters', 'on one line'], line: 'One line of the 3 m panel, one square per character', foot: 'Computation. Approximation: eyesight varies.' },
    antenne: { l: 'en', title: 'What does the screen show now?', header: 'An invented café, one screen, five rules', alt: `An embroidery hoop graduated in 24 hours, with three rings: urgent, time slot, base loop. ${day('en')}. Constructed example.`, air: 'on the screen', rows: ['Urgent', 'Time slot', 'Loop'], st: { win: 'on the screen', wait: 'waits', off: 'not now' }, name: { base: 'Base loop', matin: 'Breakfast menu', midi: 'Lunch menu', urgent: 'Dish finished', soir: 'We close at 22:00' }, foot: 'Constructed example. The inner ring wins.' },
    incidents: { l: 'en', title: 'One month, 24 screens, 16 incidents', header: 'Tick a safeguard: the embroidery closes up', alt: `Sixteen small squares of linen pinned on a paper grid, one per incident. Without a safeguard the public sees all ${none}. With all four they still see ${every}: a television unplugged by hand and a broken panel. Constructed example.`, sg: { copie: 'Copy on the spot', reprise: 'Restarts alone, on time', fin: 'End date', alerte: 'Alert after 15 min' }, seen: ['incident seen', 'incidents seen'], by: 'by the public, out of 16', on: ['safeguard ticked', 'safeguards ticked'], leg: ['hidden or cut short', 'seen by the public'], foot: 'Constructed example. Make your own list.' },
    mots: { l: 'en', title: 'One announcement, three lengths', header: 'Two words a second, and time to read it twice', alt: `Three embroideries with the same announcement, in ${LEN.en.join(', ')} words. From a car or on the pavement only the shortest one fits; at the counter and in the waiting room all three fit. Constructed example.`, who: PLW.en, max: ['word at most', 'words at most'], words: ['word', 'words'], yes: 'enough time', no: 'too long', foot: 'A working rule, to be tried on the spot.' },
  },
  ar: {
    cover: { eyebrow: 'واجهات وقوائم وورشات · 2027', title: ['برنامج', 'الشاشات', 'الإعلانية'], titleSize: 112, subtitle: ['تُكتب الشاشة لمن يمرّ أمامها،', 'لا لمن طلبها.'] },
    boucle: { l: 'ar', title: 'الرسالة الثانية عشرة', header: 'رسائل من 8 ثوانٍ، واحدة بعد الأخرى، و20 ثانية لرؤيتها', alt: `شريط طويل من الكتان المطرّز، زخرفة لكل رسالة. من بين 100 شخص، كم يرى رسالة واحدة كاملة بحسب عدد الرسائل في الحلقة، ${loops('ar')}. حساب.`, view: 'ما يراه المارّ: 20 ثانية', yours: 'رسالتكم', beads: 'كل خرزة شخص. الممتلئة: رأى الرسالة كاملة.', big: 'من 100، في المتوسط', len: 'مدة الحلقة', foot: 'حساب بالمدد المذكورة.' },
    pas: { l: 'ar', title: 'الخبز نفسه بأربع غرز', header: 'مربع من 12 سم، مأخوذ من أربع لوحات LED', alt: `زخرفة الخبز نفسها مطرّزة بغرز تكبر شيئاً فشيئاً. المسافة التي تذوب ابتداءً منها النقاط، تقريباً، ${pits('ar')}. حساب.`, piece: '12 سم من اللوحة', across: 'عدد النقاط في عرض المربع', far: 'تذوب النقاط ابتداءً من', about: 'نحو', pts: ['عدد النقاط', 'في عرض 3 أمتار'], chars: ['عدد الحروف', 'في سطر واحد'], line: 'سطر من لوحة عرضها 3 أمتار، مربع لكل حرف', foot: 'حساب تقريبي: البصر يختلف.' },
    antenne: { l: 'ar', title: 'ماذا تعرض الشاشة الآن؟', header: 'مقهى متخيَّل، وشاشة واحدة، وخمس قواعد', alt: `طارة تطريز مدرّجة على 24 ساعة، فيها ثلاث حلقات: عاجل، وفترة زمنية، وحلقة أساسية. ${day('ar')}. مثال مركّب.`, air: 'على الشاشة', rows: ['عاجل', 'فترة زمنية', 'حلقة أساسية'], st: { win: 'على الشاشة', wait: 'تنتظر', off: 'ليس الآن' }, name: { base: 'الحلقة الأساسية', matin: 'قائمة الفطور', midi: 'قائمة الغداء', urgent: 'نفد طبق اليوم', soir: 'نغلق الساعة 22:00' }, foot: 'مثال مركّب. الحلقة الداخلية هي التي تفوز.' },
    incidents: { l: 'ar', title: 'شهر واحد، 24 شاشة، 16 حادثاً', header: 'اختاروا ضماناً: يلتئم التطريز', alt: `ستة عشر مربعاً صغيراً من الكتان مثبتة على ورقة مربعات، مربع لكل حادث. بلا ضمانات يرى الجمهور الحوادث كلها، وعددها ${none}. ومع الضمانات الأربعة يبقى حادثان: تلفاز فُصل باليد ولوحة مكسورة. مثال مركّب.`, sg: { copie: 'نسخة في المكان', reprise: 'استئناف في الوقت', fin: 'تاريخ نهاية', alerte: 'تنبيه بعد 15 دقيقة' }, seen: ['رآها الجمهور', 'رآها الجمهور'], by: 'من أصل 16 حادثاً', on: ['الضمانات المختارة', 'الضمانات المختارة'], leg: ['مخفي أو مختصر', 'رآه الجمهور'], foot: 'مثال مركّب. اكتبوا قائمتكم الخاصة.' },
    mots: { l: 'ar', title: 'إعلان واحد بثلاثة أطوال', header: 'كلمتان في الثانية، ووقت يكفي لقراءته مرتين', alt: `ثلاث قطع مطرّزة تحمل الإعلان نفسه، بعدد كلمات ${LEN.ar.join('، ')}. من السيارة أو على الرصيف لا تصلح إلا الأقصر، وعند الكونتوار وفي قاعة الانتظار تصلح الثلاث. مثال مركّب.`, who: PLW.ar, max: ['كلمات على الأكثر', 'كلمة على الأكثر'], words: ['كلمات', 'كلمة'], yes: 'الوقت كافٍ', no: 'أطول من اللازم', foot: 'قاعدة عمل، تُجرَّب في المكان.' },
  },
};
