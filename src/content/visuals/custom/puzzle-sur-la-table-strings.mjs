// Data, arithmetic and words of the figures of puzzle-sur-la-table.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Figure 1 is real tile arithmetic (Web Mercator, 256-pixel tiles) on a constructed rectangle, with a constructed weight per tile.
// The region, the route, the detour, the 12.0 km path, its errors, the wrong turn, the five items and the ten questions are constructed examples:
// they show a mechanism, they describe no real place, no real circuit and no product.
// The figures, the sentences under them, the captions and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));

// ── geometry shared by the examples ───────────────────────────────────────
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const hyp = (a, b) => Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2);
// a smooth curve through the given points (Catmull-Rom), n steps between two points
const curve = (P, n = 24) => { const out = []; for (let i = 0; i < P.length - 1; i += 1) { const q = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]]; for (let k = 0; k < n; k += 1) { const t = k / n; out.push([0, 1].map((j) => 0.5 * (2 * q[1][j] + (q[2][j] - q[0][j]) * t + (2 * q[0][j] - 5 * q[1][j] + 4 * q[2][j] - q[3][j]) * t * t + (3 * q[1][j] - q[0][j] - 3 * q[2][j] + q[3][j]) * t * t * t))); } } out.push(P[P.length - 1]); return out; };
export const longueur = (L) => { let s = 0; for (let i = 1; i < L.length; i += 1) s += hyp(L[i - 1], L[i]); return s; };
// the same curve enlarged or reduced around its first point until it has exactly the length asked for
const etire = (L, long) => { const k = long / longueur(L); const [a, b] = L[0]; return L.map(([x, y]) => [a + (x - a) * k, b + (y - b) * k]); };
// points at equal distances along a line
const semer = (L, pas) => { const out = [L[0]]; let reste = pas; for (let i = 1; i < L.length; i += 1) { let a = L[i - 1]; let d = hyp(a, L[i]); while (d >= reste - 1e-9) { const t = reste / d; a = [a[0] + (L[i][0] - a[0]) * t, a[1] + (L[i][1] - a[1]) * t]; out.push(a); d = hyp(a, L[i]); reste = pas; } reste -= d; } return out; };

// ── 1. how much map: real tile arithmetic on a constructed rectangle ──────
// Web Mercator, tiles of 256 pixels; circumference and formula as on the OpenStreetMap wiki page « Zoom levels »
export const RECT = { lat: 24.5, lon: 8, large: 60, haut: 40 }; export const ZO = { bas: 6, min: 10, max: 16, step: 1, def: 14 }; export const KO = 15;
const TOUR = 40075016.686; const RAD = Math.PI / 180;
const colonne = (lon, z) => Math.floor(((lon + 180) / 360) * 2 ** z);
const rangee = (lat, z) => Math.floor(((1 - Math.log(Math.tan(lat * RAD) + 1 / Math.cos(lat * RAD)) / Math.PI) / 2) * 2 ** z);
const morceaux = (z) => { const dy = (RECT.haut * 500) / (TOUR / 360); const dx = (RECT.large * 500) / ((TOUR / 360) * Math.cos(RECT.lat * RAD)); return (colonne(RECT.lon + dx, z) - colonne(RECT.lon - dx, z) + 1) * (rangee(RECT.lat - dy, z) - rangee(RECT.lat + dy, z) + 1); };
export const niveau = (z) => { const n = morceaux(z); const total = span(ZO.bas, z).reduce((a, q) => a + morceaux(q), 0); return { z, n, total, metre: (TOUR * Math.cos(RECT.lat * RAD)) / 2 ** (z + 8), mo: (total * KO) / 1000, dans: 4 ** (z - ZO.min) }; };

// ── 2. which shape: a constructed region of 60 km by 40 km, cut into 150 pieces of 4 km ──
export const CASE = 4; export const NX = 15; export const NY = 10; export const ROUTE_KM = 48; export const DETOUR_KM = 9; export const GROS = 6;
export const HOTEL = [6.2, 31];
export const ROUTE = etire(curve([HOTEL, [10, 27], [15.5, 27.5], [19, 23.5], [23, 20], [28.5, 20.5], [32.5, 16.5], [37, 13], [42, 13.5], [46, 10]]), ROUTE_KM);
const PAS2 = semer(ROUTE, 0.05);
const A2 = PAS2[Math.round(38 / 0.05)]; const B2 = PAS2[Math.round(42 / 0.05)];
// a closed passage between kilometres 38 and 42: the detour bulges to the north until it measures exactly 9 km
export const DETOUR = (() => { const nx = B2[1] - A2[1]; const ny = A2[0] - B2[0]; const h = Math.sqrt(nx * nx + ny * ny); const at = (t, b) => [A2[0] + (B2[0] - A2[0]) * t + (nx / h) * b, A2[1] + (B2[1] - A2[1]) * t + (ny / h) * b]; const essai = (b) => curve([A2, at(0.1, b * 0.8), at(0.6, b * 1.05), B2]); let lo = 0; let hi = 9; for (let i = 0; i < 50; i += 1) { const m = (lo + hi) / 2; if (longueur(essai(m)) < DETOUR_KM) lo = m; else hi = m; } return essai(lo); })();
export const FERME = PAS2[Math.round(40 / 0.05)];
export const SORTIES = [curve([PAS2[Math.round(14 / 0.05)], [14.5, 20.5], [13, 15], [8.5, 11], [6.5, 5], [2.5, 0]]), curve([PAS2[Math.round(33 / 0.05)], [35, 20.5], [39.5, 24], [41, 30], [46.5, 34], [48, 40]])];
const cle = ([x, y]) => `${Math.min(NX - 1, Math.max(0, Math.floor(x / CASE)))},${Math.min(NY - 1, Math.max(0, Math.floor(y / CASE)))}`;
// the pieces touched by a strip of 600 m on each side of a line
const bande = (L) => { const S = new Set(); const P = semer(L, 0.2); span(0, NX - 1).forEach((i) => span(0, NY - 1).forEach((j) => { if (P.some(([x, y]) => { const dx = Math.max(i * CASE - x, 0, x - (i + 1) * CASE); const dy = Math.max(j * CASE - y, 0, y - (j + 1) * CASE); return dx * dx + dy * dy <= 0.36; })) S.add(`${i},${j}`); })); return S; };
const bloc = (a, b, c, d) => new Set(span(a, b).flatMap((i) => span(c, d).map((j) => `${i},${j}`)));
export const FORMES = ['rien', 'rectangle', 'couloir', 'complet']; export const FORMES_DEF = 'couloir';
const COULOIR = bande(ROUTE);
export const PIECES = { rien: bloc(1, 2, 7, 7), rectangle: bloc(0, 4, 5, 8), couloir: COULOIR, complet: new Set([...COULOIR, ...bande(SORTIES[0]), ...bande(SORTIES[1])]) };
const couvert = (L, S) => { const P = semer(L, 0.05); return Math.round(P.slice(1).filter((p) => S.has(cle(p))).length * 0.5) / 10; };
export const forme = (k) => { const S = PIECES[k]; const large = k === 'complet'; return { k, route: couvert(ROUTE, S), detour: large ? DETOUR_KM : couvert(DETOUR, S), fines: S.size, larges: large ? GROS : 0, pieces: S.size + (large ? GROS : 0) }; };

// ── 3. one point every how many seconds: 12.0 km walked in 3 h 20 ─────────
export const MARCHE = 12000; export const DUREE = 12000;
const MEANDRE = curve([[0.35, 3.05], [0.9, 2.45], [0.75, 1.75], [1.25, 1.3], [1.75, 1.75], [1.7, 2.5], [2.25, 2.95], [2.85, 2.6], [2.75, 1.9], [2.3, 1.35], [2.6, 0.7], [3.3, 0.6], [3.65, 1.15], [3.45, 1.8], [3.8, 2.4], [4.45, 2.5], [4.8, 1.95], [4.5, 1.3], [4.75, 0.7]].map(([x, y]) => [x * 1000, y * 1000]), 60);
// small bends on both sides of the large ones
const ONDE = (() => { const P = semer(MEANDRE, 10); return P.map((p, i) => { const a = P[Math.max(0, i - 1)]; const b = P[Math.min(P.length - 1, i + 1)]; const h = hyp(a, b) || 1; const e = 14 * Math.sin((i * 20 * Math.PI) / 160); return [p[0] - ((b[1] - a[1]) / h) * e, p[1] + ((b[0] - a[0]) / h) * e]; }); })();
export const SENTIER = semer(etire(semer(etire(ONDE, MARCHE), 1), MARCHE), 1); // one point per metre, 12.0 km
// the error slides slowly from one second to the next, about 3 m on each axis
const erreurs = (sigma, tau, seed) => { const q = rnd(seed); const g = () => { let s = -6; for (let i = 0; i < 12; i += 1) s += q(); return s; }; const r = 1 - 1 / tau; const k = sigma * Math.sqrt(1 - r * r); let x = sigma * g(); let y = sigma * g(); return () => { x = x * r + k * g(); y = y * r + k * g(); return [x, y]; }; };
export const MESURE = (() => { const e = erreurs(3, 60, 2027); return SENTIER.map(([x, y]) => { const [a, b] = e(); return [x + a, y + b]; }); })();
export const PAS3 = [1, 5, 15, 60, 300, 900]; export const PT = { min: 1, max: 6, step: 1, def: 3 };
export const releve = (s) => { const L = MESURE.filter((_, i) => i % s === 0); if ((SENTIER.length - 1) % s) L.push(MESURE[MESURE.length - 1]); return L; };
const dix = (m) => Math.round(m / 100) / 10;
export const points = (v) => { const s = PAS3[v - 1]; const L = releve(s); const km = dix(longueur(L)); return { v, s, n: L.length, km, ecart: Math.round((km - MARCHE / 1000) * 10) / 10 }; };
// one point a second, but a point closer than 15 m to the last one kept is dropped
export const FILTRE = 15; export const filtre = (() => { const L = [MESURE[0]]; MESURE.forEach((p) => { if (hyp(p, L[L.length - 1]) >= FILTRE) L.push(p); }); return { n: L.length, km: dix(longueur(L)) }; })();

// ── 4. when to warn: the same path, two cliffs, a few jumps, one wrong turn ─
export const PAS4 = 10; export const FOURCHE = 7300; const FALAISES = [[2400, 2760, 7], [8900, 9200, 6]];
const SAUTS = { 1200: [48, 40], 3600: [70, 20], 5400: [-60, 75], 6800: [150, -190], 10100: [62, -55] };
const rayon = (s) => { const f = FALAISES.find(([a, b]) => s >= a && s <= b); return SAUTS[s] ? 90 : 4.5 * (f ? f[2] : 1); };
const loin = (p, i) => { let m = Infinity; for (let j = Math.max(0, i - 900); j <= Math.min(SENTIER.length - 1, i + 900); j += 1) { const d = hyp(p, SENTIER[j]); if (d < m) m = d; } return m; };
export const MARCHE4 = (() => { const e = erreurs(3, 45, 77); const out = []; SENTIER.forEach(([x, y], s) => { const [a, b] = e(); if (s % PAS4) return; const f = FALAISES.find((q) => s >= q[0] && s <= q[1]); const k = f ? f[2] : 1; const j = SAUTS[s] || [0, 0]; const p = [x + a * k + j[0], y + b * k + j[1]]; out.push({ s, p, d: loin(p, s), r: rayon(s) }); }); return out; })();
export const CAP = (() => { const a = SENTIER[FOURCHE - 10]; const b = SENTIER[FOURCHE]; const h = hyp(a, b); const [x, y] = [(b[0] - a[0]) / h, (b[1] - a[1]) / h]; const q = Math.SQRT1_2; return [x * q - y * q, x * q + y * q]; })(); // 45 degrees off the path
export const EGARE = (() => { const e = erreurs(3, 60, 82); return span(0, 260).map((m) => { const [a, b] = e(); const p = [SENTIER[FOURCHE][0] + CAP[0] * m + a, SENTIER[FOURCHE][1] + CAP[1] * m + b]; return { m, p, d: m % PAS4 ? 0 : loin(p, FOURCHE), r: 4.5 }; }).filter((q) => q.m % PAS4 === 0); })();
export const REGLES = ['r10', 'r50', 'r150', 'trois']; export const REGLES_DEF = 'trois'; export const SEUIL = { r10: 10, r50: 50, r150: 150, trois: 40, cercle: 40 };
const dehors = (k, L, i) => { const hors = (q) => q.d > SEUIL[k] + (k === 'cercle' ? q.r : 0); return k === 'trois' || k === 'cercle' ? i > 1 && hors(L[i]) && hors(L[i - 1]) && hors(L[i - 2]) : hors(L[i]); };
// a false alert is counted once, until the walker is seen back inside
export const regle = (k) => { let n = 0; let avant = false; MARCHE4.forEach((_, i) => { const d = dehors(k, MARCHE4, i); if (d && !avant) n += 1; avant = d; }); const i = EGARE.findIndex((_, j) => dehors(k, EGARE, j)); return { k, fausses: n, metres: EGARE[i].m }; };

// ── 5. what goes in the bag ───────────────────────────────────────────────
export const SAC = ['carte', 'relief', 'eau', 'itineraire', 'fiche']; export const SAC_DEF = { carte: true };
// the corridor weighs its share of the rectangle of figure 1 at level 16; relief: one height of 2 bytes every 30 m; the three others are constructed
export const POIDS = { carte: Math.round((niveau(16).mo * PIECES.couloir.size * 10) / (NX * NY)) / 10, relief: Math.round((((RECT.large * 1000) / 30) * ((RECT.haut * 1000) / 30) * 2) / 1e5) / 10, eau: 0.2, itineraire: 0.3, fiche: 0.1 };
export const DEMANDES = [['carte'], ['carte', 'itineraire'], ['eau'], ['eau'], ['itineraire'], ['relief'], ['relief', 'itineraire'], ['carte', 'eau'], ['fiche'], ['fiche']];
export const repond = (st, i) => DEMANDES[i].every((k) => st[k]);
export const sac = (st) => ({ n: SAC.filter((k) => st[k]).length, ok: DEMANDES.filter((_, i) => repond(st, i)).length, mo: Math.round(SAC.reduce((a, k) => a + (st[k] ? POIDS[k] * 10 : 0), 0)) / 10 });
export const ETATS5 = span(0, 31).map((b) => Object.fromEntries(SAC.map((k, i) => [k, !!((b >> i) & 1)])));

// ── text only: two distances, and one point read in the wrong format ──────
export const RAVIN = { droite: 1.4, trace: 3.1 };
// decimal degrees read as degrees and minutes: 24.4530 becomes 24 degrees 45.30 minutes
export const FORMAT = (() => { const lu = (v) => { const e = Math.floor(v); return e + ((v - e) * 100) / 60; }; const la = 24.453; const lo = 8.214; const dy = ((lu(la) - la) * TOUR) / 360000; const dx = ((lu(lo) - lo) * TOUR * Math.cos(la * RAD)) / 360000; return { la, lo, nord: Math.round(dy * 10) / 10, est: Math.round(dx * 10) / 10, total: Math.round(Math.sqrt(dx * dx + dy * dy)) }; })();

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const murabbaAr = (n) => cnt(n, 'لا شيء', 'مربع واحد', 'مربعان', 'مربعات', 'مربعاً', 'مربع', arM);
export const qitaaAr = (n) => cnt(n, 'لا شيء', 'قطعة واحدة', 'قطعتان', 'قطع', 'قطعة', 'قطعة', arF);
export const nuqtaAr = (n) => cnt(n, 'لا شيء', 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة', arF);
export const tanbihAr = (n) => cnt(n, 'لا شيء', 'تنبيه واحد', 'تنبيهان', 'تنبيهات', 'تنبيهاً', 'تنبيه', arM);
export const mitrAr = (n) => cnt(n, 'لا شيء', 'متر واحد', 'متران', 'أمتار', 'متراً', 'متر', arM);
export const sualAr = (n) => cnt(n, 'لا شيء', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', 'سؤال', arM);
export const kmAr = (n) => (Number.isInteger(n) ? cnt(n, 'لا شيء', 'كيلومتر واحد', 'كيلومتران', 'كيلومترات', 'كيلومتراً', 'كيلومتر', arM) : `${n.toFixed(1)} كيلومتر`);
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
// one decimal, a comma in French, no separator of thousands
export const dec = (l, n, d = 1) => { const t = (Math.round(n * 10 ** d + 1e-7) / 10 ** d).toFixed(d); return l === 'fr' ? t.replace('.', ',') : t; };
// whole numbers of kilometres are written without a decimal
export const km = (l, n) => (Number.isInteger(n) ? String(n) : dec(l, n));
export const moins = (l, n) => `${n < 0 ? '−' : '+'}${dec(l, Math.abs(n))}`;
const met = (l, z) => { const m = niveau(z).metre; return m >= 100 ? String(Math.round(m)) : dec(l, m); };
export const metres = met; const metAr = (z) => { const m = niveau(z).metre; return m >= 100 ? mitrAr(Math.round(m)) : `${dec('ar', m)} متر`; };
export const poids = (l, z) => dec(l, niveau(z).mo);
export const fois = (l, z) => dec(l, niveau(z).n / niveau(z - 1).n);

// ── words: reader controls ────────────────────────────────────────────────
const niSay = (l) => (z) => { const q = niveau(z); const m = met(l, z); const p = poids(l, z); const f = fois(l, z);
  if (l === 'fr') return `Jusqu’au niveau ${z} : ${q.n} morceaux à ce niveau, ${f} fois le niveau ${z - 1} ; ${q.total} morceaux depuis le niveau ${ZO.bas} ; ${m} m par pixel ; ${p} Mo si un morceau pèse ${KO} ko. Calcul réel sur une région et un poids construits.`;
  if (l === 'en') return `Down to level ${z}: ${q.n} tiles at this level, ${f} times level ${z - 1}; ${q.total} tiles since level ${ZO.bas}; ${m} m per pixel; ${p} MB if one tile weighs ${KO} kB. Real arithmetic on a constructed region and weight.`;
  return `حتى المستوى ${z}. في هذا المستوى: ${murabbaAr(q.n)}، أي ${f} مرة عدد المستوى ${z === 10 ? 'التاسع' : z - 1}. المجموع منذ المستوى السادس: ${murabbaAr(q.total)}. كل بكسل يغطي ${metAr(z)}. الحجم ${p} ميغابايت إذا كان وزن المربع ${KO} كيلوبايت. حساب حقيقي على منطقة ووزن من مثال مركّب.`; };
export const FN = {
  fr: { rien: 'Seulement ce qu’on a regardé', rectangle: 'Un rectangle autour de l’hôtel', couloir: 'Un couloir le long de l’itinéraire', complet: 'Le couloir, la vue d’ensemble, deux sorties' },
  en: { rien: 'Only what we looked at', rectangle: 'A rectangle around the hotel', couloir: 'A corridor along the route', complet: 'The corridor, the overview, two exits' },
  ar: { rien: 'ما نظرنا إليه فقط', rectangle: 'مستطيل حول الفندق', couloir: 'شريط على طول المسار', complet: 'الشريط والخريطة العامة ومخرجان' },
};
const foSay = (l) => (k) => { const q = forme(k); const a = km(l, q.route); const b = km(l, q.detour);
  if (l === 'fr') return `${FN.fr[k]} : ${a} km d’itinéraire sur ${ROUTE_KM} avec une carte détaillée, ${b} km de détour sur ${DETOUR_KM} avec au moins une vue d’ensemble, ${q.pieces} pièces enregistrées. ${EX.fr}`;
  if (l === 'en') return `${FN.en[k]}: ${a} km of the ${ROUTE_KM} km route with a detailed map, ${b} km of the ${DETOUR_KM} km detour with at least an overview map, ${q.pieces} pieces saved. ${EX.en}`;
  return `${FN.ar[k]}. المسار المخطط (${ROUTE_KM} كيلومتراً): الجزء الذي له خريطة مفصّلة ${kmAr(q.route)}. الطريق البديل (تسعة كيلومترات): الجزء الذي له خريطة ولو عامة ${kmAr(q.detour)}. القطع المحفوظة: ${qitaaAr(q.pieces)}. ${EX.ar}`; };
export const PN = { fr: ['1 s', '5 s', '15 s', '60 s', '5 min', '15 min'], en: ['1 s', '5 s', '15 s', '60 s', '5 min', '15 min'], ar: ['ثانية', 'خمس ثوانٍ', '15 ثانية', '60 ثانية', 'خمس دقائق', '15 دقيقة'] };
const poSay = (l) => (v) => { const q = points(v); const t = PN[l][v - 1]; const k = dec(l, q.km); const e = dec(l, Math.abs(q.ecart)); const V = dec(l, MARCHE / 1000);
  if (l === 'fr') return `Un point ${v === 1 ? 'chaque seconde' : v < 5 ? `toutes les ${q.s} secondes` : `toutes les ${q.s / 60} minutes`} : ${q.n} points, ${k} km annoncés, soit ${e} km de ${q.ecart > 0 ? 'trop' : 'moins'} pour un chemin de ${V} km. ${EX.fr}`;
  if (l === 'en') return `One point every ${v === 1 ? 'second' : v < 5 ? `${q.s} seconds` : `${q.s / 60} minutes`}: ${q.n} points, ${k} km shown, ${e} km too ${q.ecart > 0 ? 'long' : 'short'} for a path of ${V} km. ${EX.en}`;
  return `نقطة كل ${t}. النقاط المسجّلة: ${nuqtaAr(q.n)}. الطول المعروض ${k} كيلومتر، أي ${q.ecart > 0 ? 'بزيادة' : 'بنقص'} ${e} كيلومتر عن مسار طوله ${V} كيلومتر. ${EX.ar}`; };
export const RN = {
  fr: { r10: 'À 10 m', r50: 'À 50 m', r150: 'À 150 m', trois: 'À 40 m, trois points de suite' },
  en: { r10: 'At 10 m', r50: 'At 50 m', r150: 'At 150 m', trois: 'At 40 m, three points in a row' },
  ar: { r10: 'بعد عشرة أمتار', r50: 'بعد 50 متراً', r150: 'بعد 150 متراً', trois: 'بعد 40 متراً وثلاث نقاط متتالية' },
};
const alSay = (l) => (k) => { const q = regle(k);
  if (l === 'fr') return `${RN.fr[k]} : ${q.fausses || 'aucune'} ${s2(l, q.fausses, 'fausse alerte', 'fausses alertes')} sur le bon chemin, et la vraie alerte après ${q.metres} m dans la mauvaise direction. ${EX.fr}`;
  if (l === 'en') return `${RN.en[k]}: ${q.fausses || 'no'} ${s2(l, q.fausses, 'false alert', 'false alerts')} on the right path, and the real alert after ${q.metres} m in the wrong direction. ${EX.en}`;
  return `${RN.ar[k]}. التنبيهات الخاطئة على المسار الصحيح: ${tanbihAr(q.fausses)}. التنبيه الصحيح بعد ${mitrAr(q.metres)} في الاتجاه الخطأ. ${EX.ar}`; };
export const SN = {
  fr: { carte: 'Carte du couloir', relief: 'Relief', eau: 'Points d’eau et abris', itineraire: 'Itinéraire et sorties', fiche: 'Fiche d’urgence' },
  en: { carte: 'Corridor map', relief: 'Relief', eau: 'Water points and shelters', itineraire: 'Route and exits', fiche: 'Emergency sheet' },
  ar: { carte: 'خريطة الشريط', relief: 'التضاريس', eau: 'نقاط الماء والملاجئ', itineraire: 'المسار والمخارج', fiche: 'ورقة الطوارئ' },
};
const saSay = (l) => (st) => { const q = sac(st); const L = SAC.filter((k) => st[k]).map((k) => (l === 'ar' ? SN.ar[k] : SN[l][k][0].toLowerCase() + SN[l][k].slice(1))); const p = q.mo ? dec(l, q.mo) : '0';
  if (l === 'fr') return `${q.n ? `Dans le sac (${q.n} sur ${SAC.length}) : ${L.join(', ')}.` : 'Le sac est vide.'} Sans réseau, ${q.ok || 'aucune'} ${s2(l, q.ok, 'question', 'questions')} sur ${DEMANDES.length} ${q.ok ? '' : 'ne '}${s2(l, q.ok, 'trouve', 'trouvent')} une réponse. Taille : ${p} Mo. ${EX.fr}`;
  if (l === 'en') return `${q.n ? `In the bag (${q.n} of ${SAC.length}): ${L.join(', ')}.` : 'The bag is empty.'} Offline, ${q.ok || 'none'} of the ${DEMANDES.length} questions ${q.ok === 1 ? 'finds' : 'find'} an answer. Size: ${p} MB. ${EX.en}`;
  return `${q.n ? `في الحقيبة: ${L.join('، ')}.` : 'الحقيبة فارغة.'} أسئلة وجدت جواباً بدون شبكة، من أصل عشرة: ${sualAr(q.ok)}. الحجم: ${p} ميغابايت. ${EX.ar}`; };
const C = {
  fr: { niveaux: { label: 'Niveau le plus fin', format: (v) => `Niveau ${v}`, say: niSay('fr') }, formes: { label: 'On enregistre', options: FN.fr, say: foSay('fr') }, points: { label: 'Un point toutes les', format: (v) => PN.fr[v - 1], say: poSay('fr') }, alertes: { label: 'Prévenir', options: RN.fr, say: alSay('fr') }, sac: { label: 'Dans le sac', options: SN.fr, say: saSay('fr') } },
  en: { niveaux: { label: 'Finest level', format: (v) => `Level ${v}`, say: niSay('en') }, formes: { label: 'We save', options: FN.en, say: foSay('en') }, points: { label: 'One point every', format: (v) => PN.en[v - 1], say: poSay('en') }, alertes: { label: 'Warn', options: RN.en, say: alSay('en') }, sac: { label: 'In the bag', options: SN.en, say: saSay('en') } },
  ar: { niveaux: { label: 'أدق مستوى', format: (v) => `المستوى ${v}`, say: niSay('ar') }, formes: { label: 'نحفظ', options: FN.ar, say: foSay('ar') }, points: { label: 'نقطة كل', format: (v) => PN.ar[v - 1], say: poSay('ar') }, alertes: { label: 'التنبيه', options: RN.ar, say: alSay('ar') }, sac: { label: 'في الحقيبة', options: SN.ar, say: saSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const Z = niveau; const F = forme; const P = points; const R = regle; const TOUT = Object.fromEntries(SAC.map((k) => [k, true]));
const Q1 = Z(ZO.min); const Q4 = Z(14); const Q6 = Z(ZO.max);
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application GPS', 'hors ligne'], titleSize: 72, subtitle: ['Le point bleu est là.', 'La carte a disparu.'] },
    niveaux: { l: 'fr', title: 'Chaque niveau recoupe la carte', header: 'Un rectangle de 60 km sur 40 km, niveaux 10 à 16 · calcul réel, région construite',
      alt: `Calcul réel sur une région construite, dessiné comme un puzzle en carton posé sur une table. Un grand carré illustré, avec des dunes, un plateau et une palmeraie, est recoupé en morceaux de plus en plus petits quand le niveau augmente. À côté, une grande pièce montre le même endroit avec de plus en plus de détails dessinés. Pour un rectangle de 60 km sur 40 km autour de 24,5° nord : au niveau 10, ${Q1.n} morceaux et ${met('fr', 10)} m par pixel ; au niveau 14, ${Q4.n} morceaux, ${Q4.total} depuis le niveau 6, ${met('fr', 14)} m par pixel et ${poids('fr', 14)} Mo ; au niveau 16, ${Q6.n} morceaux, ${Q6.total} en tout, ${met('fr', 16)} m par pixel et ${poids('fr', 16)} Mo si un morceau pèse 15 ko.`,
      un: 'Un morceau du niveau 10', coupe: 'coupé en', entier: 'laissé entier', pres: 'Le même endroit', dessin: 'dessin d’illustration', niv: 'Niveau', box: [['Morceaux', 'à ce niveau'], ['Total depuis', 'le niveau 6'], ['Mètres', 'par pixel'], ['Poids, à', '15 ko l’un']], mo: 'Mo', foot: ['Un niveau de plus : chaque morceau est coupé en quatre.', 'Le poids de 15 ko est une hypothèse, à mesurer.'] },
    formes: { l: 'fr', title: 'Quelle forme enregistrer ?', header: 'Région de 60 km sur 40, 48 km d’itinéraire, 9 km de détour · exemple construit',
      alt: `Exemple construit, dessiné comme un puzzle de paysage sur une table : 150 petites pièces de 4 km de côté. Une pièce posée est une zone enregistrée ; un trou où l’on voit la table est une zone absente ; de grandes pièces grises, posées à l’envers, sont une vue d’ensemble, sans détail. Un fil rouge montre l’itinéraire de ${ROUTE_KM} km depuis l’hôtel, un fil de perles le détour de ${DETOUR_KM} km autour d’un passage fermé. Seulement ce qu’on a regardé : ${km('fr', F('rien').route)} km d’itinéraire couverts, ${F('rien').pieces} pièces. Un rectangle autour de l’hôtel : ${km('fr', F('rectangle').route)} km, ${F('rectangle').pieces} pièces. Un couloir : ${km('fr', F('couloir').route)} km, et ${km('fr', F('couloir').detour)} km du détour, ${F('couloir').pieces} pièces. Le couloir, la vue d’ensemble et deux sorties : ${km('fr', F('complet').route)} km et ${km('fr', F('complet').detour)} km du détour, ${F('complet').pieces} pièces.`,
      nom: FN.fr, box: [['Itinéraire avec', 'carte détaillée'], ['Détour avec', 'une carte'], ['Pièces', 'enregistrées']], sur: ' / ', km: 'km', key: ['enregistrée', 'absente', 'vue d’ensemble', 'hôtel', 'passage fermé', 'itinéraire', 'détour', 'sortie'] },
    points: { l: 'fr', title: 'Un point toutes les…', header: 'Un chemin de 12,0 km, parcouru en 3 h 20 · exemple construit',
      alt: `Exemple construit. Un chemin sinueux de 12,0 km est imprimé sur un puzzle de paysage ; un fil rouge tendu entre des épingles montre ce que l’application a enregistré. Dessous, 200 m du chemin vus de près. Un point par seconde : ${P(1).n} points, le fil tremble et l’application annonce ${dec('fr', P(1).km)} km. Toutes les 15 secondes : ${P(3).n} points, ${dec('fr', P(3).km)} km. Toutes les 60 secondes : ${P(4).n} points, ${dec('fr', P(4).km)} km. Toutes les 5 minutes : ${P(5).n} points, ${dec('fr', P(5).km)} km. Toutes les 15 minutes : ${P(6).n} points, le fil coupe les virages et l’application annonce ${dec('fr', P(6).km)} km.`,
      pres: '200 m du chemin, vus de près', box: [['Points', 'enregistrés'], ['Longueur', 'annoncée'], ['Écart avec', '12,0 km']], km: 'km', key: ['le vrai chemin', 'le fil enregistré', 'un point'], foot: 'Erreur construite : quelques mètres, qui glissent lentement.' },
    alertes: { l: 'fr', title: 'Quand prévenir ?', header: 'Le même chemin, un mauvais embranchement au km 7,3 · exemple construit',
      alt: `Exemple construit. Un pion de bois suit le chemin imprimé sur un puzzle, puis prend un mauvais embranchement. Une bande claire autour du chemin montre la distance permise ; le pion s’arrête là où l’alerte sonne enfin. Une rangée de clochettes compte les fausses alertes de la marche. À 10 m : ${R('r10').fausses} fausses alertes, vraie alerte après ${R('r10').metres} m. À 50 m : ${R('r50').fausses} fausses alertes, ${R('r50').metres} m. À 150 m : aucune fausse alerte, mais ${R('r150').metres} m dans la mauvaise direction. À 40 m avec trois points de suite : ${R('trois').fausses} fausse alerte, ${R('trois').metres} m.`,
      nom: RN.fr, rang: 'Fausses alertes pendant la marche', zero: 'aucune', box: [['Fausses alertes', 'sur 12,0 km'], ['Mètres parcourus', 'avant la vraie alerte']], m: 'm', key: ['distance permise', 'point enregistré', 'l’alerte sonne', 'mauvais chemin'], foot: 'Une fausse alerte compte une fois, jusqu’au retour.' },
    sac: { l: 'fr', title: 'Ce qui part dans le sac', header: 'Cinq choses à enregistrer, dix questions de la journée · exemple construit',
      alt: `Exemple construit. Le couvercle d’une boîte de puzzle, vu du dessus, peut recevoir cinq grandes pièces qui s’emboîtent : la carte du couloir, le relief, les points d’eau et abris, l’itinéraire avec les sorties, la fiche d’urgence. Une pièce absente laisse un contour en pointillé. Dessous, dix questions qu’un guide pose dans la journée ; une coche marque celles qui trouvent une réponse sans réseau. Avec la carte seule : ${sac(SAC_DEF).ok} question sur 10, ${dec('fr', sac(SAC_DEF).mo)} Mo. Avec les cinq : ${sac(TOUT).ok} questions sur 10, ${dec('fr', sac(TOUT).mo)} Mo.`,
      noms: [['Carte', 'du couloir'], ['Relief', '30 m'], ['Eau', 'et abris'], ['Itinéraire', 'et sorties'], ['Fiche', 'd’urgence']], mo: 'Mo', tq: 'Ce que le guide demande, sans réseau',
      questions: ['Qu’y a-t-il autour ?', 'Gauche ou droite ici ?', 'Prochaine eau vérifiée ?', 'Vérifiée à quelle date ?', 'La sortie, à combien ?', 'Cette pente, raide ?', 'Combien de montée ?', 'L’abri, de quel côté ?', 'Qui appeler au retour ?', 'Qui a notre plan ?'], court: 'Mo', box: [['Choses', 'dans le sac'], ['Questions', 'avec réponse'], ['Taille', 'du sac']], sur: ' / ', key: ['réponse trouvée', 'pas de réponse'], foot: 'La fiche dit qui appeler. Sans réseau, elle n’appelle pas.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Offline', 'GPS app'], titleSize: 104, subtitle: ['The blue dot is there.', 'The map is gone.'] },
    niveaux: { l: 'en', title: 'Each level cuts the map again', header: 'A rectangle of 60 km by 40 km, levels 10 to 16 · real arithmetic, constructed region',
      alt: `Real arithmetic on a constructed region, drawn as a cardboard jigsaw puzzle on a table. A large illustrated square, with dunes, a plateau and a palm grove, is cut into smaller and smaller pieces as the level goes up. Next to it, one big piece shows the same place with more and more drawn details. For a rectangle of 60 km by 40 km around 24.5° north: at level 10, ${Q1.n} tiles and ${met('en', 10)} m per pixel; at level 14, ${Q4.n} tiles, ${Q4.total} since level 6, ${met('en', 14)} m per pixel and ${poids('en', 14)} MB; at level 16, ${Q6.n} tiles, ${Q6.total} in all, ${met('en', 16)} m per pixel and ${poids('en', 16)} MB if one tile weighs 15 kB.`,
      un: 'One tile of level 10', coupe: 'cut into', entier: 'left whole', pres: 'The same place', dessin: 'illustration only', niv: 'Level', box: [['Tiles at', 'this level'], ['Tiles since', 'level 6'], ['Metres', 'per pixel'], ['Weight, at', '15 kB each']], mo: 'MB', foot: ['One more level: every tile is cut into four.', 'The weight of 15 kB is an assumption, to be measured.'] },
    formes: { l: 'en', title: 'Which shape do we save?', header: 'A region of 60 km by 40 km, a 48 km route, a 9 km detour · constructed example',
      alt: `Constructed example, drawn as a landscape jigsaw puzzle on a table: 150 small pieces, 4 km on each side. A piece in place is an area that was saved; a hole through which the table shows is an area that is missing; large grey pieces, face down, are an overview map without detail. A red thread shows the ${ROUTE_KM} km route from the hotel, a beaded thread shows the ${DETOUR_KM} km detour around a closed passage. Only what we looked at: ${km('en', F('rien').route)} km of the route covered, ${F('rien').pieces} pieces. A rectangle around the hotel: ${km('en', F('rectangle').route)} km, ${F('rectangle').pieces} pieces. A corridor: ${km('en', F('couloir').route)} km, and ${km('en', F('couloir').detour)} km of the detour, ${F('couloir').pieces} pieces. The corridor, the overview and two exits: ${km('en', F('complet').route)} km and ${km('en', F('complet').detour)} km of the detour, ${F('complet').pieces} pieces.`,
      nom: FN.en, box: [['Route with a', 'detailed map'], ['Detour with', 'a map'], ['Pieces', 'saved']], sur: ' / ', km: 'km', key: ['saved', 'missing', 'overview', 'hotel', 'closed passage', 'route', 'detour', 'exit'] },
    points: { l: 'en', title: 'One point every…', header: 'A path of 12.0 km, walked in 3 h 20 · constructed example',
      alt: `Constructed example. A winding path of 12.0 km is printed on a landscape puzzle; a red thread stretched between pins shows what the app recorded. Below, 200 m of the path seen close up. One point a second: ${P(1).n} points, the thread trembles and the app shows ${dec('en', P(1).km)} km. Every 15 seconds: ${P(3).n} points, ${dec('en', P(3).km)} km. Every 60 seconds: ${P(4).n} points, ${dec('en', P(4).km)} km. Every 5 minutes: ${P(5).n} points, ${dec('en', P(5).km)} km. Every 15 minutes: ${P(6).n} points, the thread cuts the bends and the app shows ${dec('en', P(6).km)} km.`,
      pres: '200 m of the path, seen close up', box: [['Points', 'recorded'], ['Length', 'shown'], ['Difference', 'from 12.0 km']], km: 'km', key: ['the real path', 'the recorded thread', 'one point'], foot: 'Constructed error: a few metres, drifting slowly.' },
    alertes: { l: 'en', title: 'When should it warn?', header: 'The same path, one wrong turn at km 7.3 · constructed example',
      alt: `Constructed example. A wooden pawn follows the path printed on a puzzle, then takes a wrong turn. A pale band around the path shows the distance allowed; the pawn stops where the alert finally rings. A row of small bells counts the false alerts of the walk. At 10 m: ${R('r10').fausses} false alerts, real alert after ${R('r10').metres} m. At 50 m: ${R('r50').fausses} false alerts, ${R('r50').metres} m. At 150 m: no false alert, but ${R('r150').metres} m in the wrong direction. At 40 m with three points in a row: ${R('trois').fausses} false alert, ${R('trois').metres} m.`,
      nom: RN.en, rang: 'False alerts during the walk', zero: 'none', box: [['False alerts', 'over 12.0 km'], ['Metres walked', 'before the real alert']], m: 'm', key: ['distance allowed', 'recorded point', 'the alert rings', 'wrong path'], foot: 'A false alert counts once, until the walker is back.' },
    sac: { l: 'en', title: 'What goes in the bag', header: 'Five things to save, ten questions of the day · constructed example',
      alt: `Constructed example. The lid of a puzzle box, seen from above, can hold five large interlocking pieces: the corridor map, the relief, the water points and shelters, the route with its exits, the emergency sheet. A missing piece leaves a dashed outline. Below, ten questions that a guide asks during the day; a tick marks the ones that find an answer offline. With the map alone: ${sac(SAC_DEF).ok} question out of 10, ${dec('en', sac(SAC_DEF).mo)} MB. With all five: ${sac(TOUT).ok} questions out of 10, ${dec('en', sac(TOUT).mo)} MB.`,
      noms: [['Corridor', 'map'], ['Relief', '30 m'], ['Water,', 'shelters'], ['Route', 'and exits'], ['Emergency', 'sheet']], mo: 'MB', tq: 'What the guide asks, offline',
      questions: ['What is around us?', 'Left or right here?', 'Next checked water?', 'Checked on what date?', 'How far is the exit?', 'Is this slope steep?', 'How much climbing left?', 'Shelter, on which side?', 'Whom to call later?', 'Who has our plan?'], court: 'MB', box: [['Things', 'in the bag'], ['Questions', 'with an answer'], ['Size', 'of the bag']], sur: ' / ', key: ['answer found', 'no answer'], foot: 'The sheet says whom to call. Offline, it calls nobody.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق خرائط', 'بدون إنترنت'], titleSize: 84, subtitle: ['النقطة الزرقاء ظاهرة.', 'والخريطة اختفت.'] },
    niveaux: { l: 'ar', title: 'كل مستوى يقطّع الخريطة من جديد', header: 'مستطيل من 60 كيلومتراً على 40، من المستوى 10 إلى 16 · حساب حقيقي، منطقة مركّبة',
      alt: `حساب حقيقي على منطقة من مثال مركّب، مرسوم كأحجية من الكرتون فوق طاولة. لوحة كبيرة فيها كثبان وهضبة وواحة نخيل، تُقطّع إلى مربعات أصغر فأصغر كلما ارتفع المستوى. وبجانبها قطعة كبيرة تُظهر المكان نفسه بتفاصيل مرسومة أكثر فأكثر. لمستطيل من 60 كيلومتراً على 40 حول خط العرض 24.5 شمالاً: في المستوى 10 ${murabbaAr(Q1.n)}، وكل بكسل يغطي ${metAr(10)}؛ وفي المستوى 14 ${murabbaAr(Q4.n)}، والمجموع ${Q4.total} منذ المستوى السادس، وكل بكسل يغطي ${metAr(14)}، والحجم ${poids('ar', 14)} ميغابايت؛ وفي المستوى 16 ${murabbaAr(Q6.n)}، والمجموع ${Q6.total}، وكل بكسل يغطي ${metAr(16)}، والحجم ${poids('ar', 16)} ميغابايت إذا كان وزن المربع 15 كيلوبايت.`,
      un: 'مربع واحد من المستوى 10', coupe: 'مقطّع إلى', entier: 'بلا تقطيع', pres: 'المكان نفسه', dessin: 'رسم للتوضيح', niv: 'المستوى', box: [['المربعات في', 'هذا المستوى'], ['المربعات منذ', 'المستوى السادس'], ['متر لكل', 'بكسل'], ['الحجم', 'بالميغابايت']], mo: '', foot: ['مستوى إضافي: كل مربع يُقطّع إلى أربعة.', 'وزن 15 كيلوبايت فرضية يجب قياسها.'] },
    formes: { l: 'ar', title: 'أي شكل نحفظ؟', header: 'منطقة من 60 كيلومتراً على 40، ومسار من 48، وطريق بديل من تسعة · مثال مركّب',
      alt: `مثال مركّب، مرسوم كأحجية منظر طبيعي فوق طاولة: 150 قطعة صغيرة، ضلع كل منها أربعة كيلومترات. القطعة الموضوعة منطقة محفوظة، والفراغ الذي تظهر منه الطاولة منطقة غير محفوظة، والقطع الرمادية الكبيرة المقلوبة خريطة عامة بلا تفاصيل. خيط أحمر يُظهر المسار المخطط وطوله ${ROUTE_KM} كيلومتراً انطلاقاً من الفندق، وخيط من الخرز يُظهر الطريق البديل وطوله تسعة كيلومترات حول ممر مغلق. ما نظرنا إليه فقط: ${kmAr(F('rien').route)} من المسار و${qitaaAr(F('rien').pieces)}. مستطيل حول الفندق: ${kmAr(F('rectangle').route)} و${qitaaAr(F('rectangle').pieces)}. شريط على طول المسار: ${kmAr(F('couloir').route)}، و${kmAr(F('couloir').detour)} من الطريق البديل، و${qitaaAr(F('couloir').pieces)}. الشريط والخريطة العامة ومخرجان: ${kmAr(F('complet').route)}، و${kmAr(F('complet').detour)} من الطريق البديل، و${qitaaAr(F('complet').pieces)}.`,
      nom: FN.ar, box: [['من المسار', 'بخريطة مفصّلة'], ['من الطريق البديل', 'بخريطة ولو عامة'], ['القطع', 'المحفوظة']], sur: ' / ', km: 'كيلومتر', key: ['محفوظة', 'غير محفوظة', 'عامة بلا تفاصيل', 'الفندق', 'ممر مغلق', 'المسار', 'الطريق البديل', 'مخرج'] },
    points: { l: 'ar', title: 'نقطة كل كم ثانية؟', header: 'مسار طوله 12.0 كيلومتر في ثلاث ساعات و20 دقيقة · مثال مركّب',
      alt: `مثال مركّب. مسار متعرّج طوله 12.0 كيلومتر مطبوع على أحجية، وخيط أحمر مشدود بين دبابيس يُظهر ما سجّله التطبيق. وفي الأسفل 200 متر من المسار عن قرب. نقطة كل ثانية: ${nuqtaAr(P(1).n)}، يرتجف الخيط ويعرض التطبيق ${dec('ar', P(1).km)} كيلومتر. كل 15 ثانية: ${nuqtaAr(P(3).n)} و${dec('ar', P(3).km)} كيلومتر. كل 60 ثانية: ${nuqtaAr(P(4).n)} و${dec('ar', P(4).km)} كيلومتر. كل خمس دقائق: ${nuqtaAr(P(5).n)} و${dec('ar', P(5).km)} كيلومتر. كل 15 دقيقة: ${nuqtaAr(P(6).n)}، يقطع الخيط المنعطفات ويعرض التطبيق ${dec('ar', P(6).km)} كيلومتر.`,
      pres: '200 متر من المسار عن قرب', box: [['النقاط', 'المسجّلة'], ['الطول', 'المعروض'], ['الفرق عن', '12.0 كيلومتر']], km: 'كيلومتر', key: ['المسار الحقيقي', 'الأثر المسجَّل', 'نقطة'], foot: 'الخطأ مركّب: بضعة أمتار تنزلق ببطء.' },
    alertes: { l: 'ar', title: 'متى يجب التنبيه؟', header: 'المسار نفسه، ومنعطف خاطئ عند الكيلومتر 7.3 · مثال مركّب',
      alt: `مثال مركّب. بيدق خشبي يتبع المسار المطبوع على أحجية، ثم يأخذ منعطفاً خاطئاً. شريط فاتح حول المسار يُظهر المسافة المسموح بها، ويتوقف البيدق حيث يرنّ التنبيه أخيراً. وصف من الأجراس الصغيرة يعدّ التنبيهات الخاطئة أثناء المشي. بعد عشرة أمتار: ${tanbihAr(R('r10').fausses)} خاطئاً، والتنبيه الصحيح بعد ${mitrAr(R('r10').metres)}. بعد 50 متراً: ${tanbihAr(R('r50').fausses)} خاطئة، والتنبيه الصحيح بعد ${mitrAr(R('r50').metres)}. بعد 150 متراً: لا تنبيه خاطئ، لكن ${mitrAr(R('r150').metres)} في الاتجاه الخطأ. بعد 40 متراً وثلاث نقاط متتالية: ${tanbihAr(R('trois').fausses)} خاطئ، والتنبيه الصحيح بعد ${mitrAr(R('trois').metres)}.`,
      nom: RN.ar, rang: 'التنبيهات الخاطئة أثناء المشي', zero: 'لا شيء', box: [['التنبيهات الخاطئة', 'على 12.0 كيلومتر'], ['أمتار في الاتجاه', 'الخطأ قبل التنبيه']], m: 'متراً', key: ['المسافة المسموحة', 'نقطة مسجّلة', 'يرنّ التنبيه', 'طريق خاطئ'], foot: 'يُحسب التنبيه الخاطئ مرة واحدة إلى أن يعود الماشي.' },
    sac: { l: 'ar', title: 'ماذا نضع في الحقيبة؟', header: 'خمسة أشياء تُحفظ، وعشرة أسئلة في اليوم · مثال مركّب',
      alt: `مثال مركّب. غطاء علبة أحجية من الأعلى، يتسع لخمس قطع كبيرة متشابكة: خريطة الشريط، والتضاريس، ونقاط الماء والملاجئ، والمسار مع المخارج، وورقة الطوارئ. القطعة الغائبة تترك خطاً متقطعاً. وفي الأسفل عشرة أسئلة يطرحها المرشد خلال اليوم، وعلامة صح أمام كل سؤال يجد جواباً بدون شبكة. بالخريطة وحدها: ${sualAr(sac(SAC_DEF).ok)} من عشرة، والحجم ${dec('ar', sac(SAC_DEF).mo)} ميغابايت. وبالأشياء الخمسة: ${sualAr(sac(TOUT).ok)}، والحجم ${dec('ar', sac(TOUT).mo)} ميغابايت.`,
      noms: [['خريطة', 'الشريط'], ['التضاريس', 'كل 30 متراً'], ['الماء', 'والملاجئ'], ['المسار', 'والمخارج'], ['ورقة', 'الطوارئ']], mo: 'ميغابايت', tq: 'ما يسأل عنه المرشد بدون شبكة',
      questions: ['ماذا يوجد حولنا؟', 'يميناً أم يساراً هنا؟', 'أين أقرب ماء متحقَّق منه؟', 'متى جرى التحقق منه؟', 'كم يبعد المخرج؟', 'هل هذا المنحدر حاد؟', 'كم بقي من الصعود؟', 'في أي جهة الملجأ؟', 'بمن نتصل عند العودة؟', 'من لديه خطتنا؟'], court: 'ميغا', box: [['ما وُضع', 'في الحقيبة'], ['أسئلة', 'وجدت جواباً'], ['حجم', 'الحقيبة']], sur: ' / ', key: ['وُجد الجواب', 'لا جواب'], foot: 'تقول الورقة بمن نتصل، ولا تتصل بأحد بدون شبكة.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── lists for the captions ────────────────────────────────────────────────
const sep = (l) => (l === 'ar' ? '، ' : ', ');
const co = (l) => (l === 'fr' ? ' :' : ':');
export const listNiveaux = (l) => span(ZO.min, ZO.max).map((z) => `${z}${co(l)} ${niveau(z).n}/${niveau(z).total}/${met(l, z)}/${poids(l, z)}`).join(l === 'ar' ? '؛ ' : '; ');
export const listFormes = (l) => FORMES.map((k) => { const q = forme(k); return `${FN[l][k]}${co(l)} ${km(l, q.route)}/${km(l, q.detour)}/${q.pieces}`; }).join(l === 'ar' ? '؛ ' : '; ');
export const listPoints = (l) => span(PT.min, PT.max).map((v) => { const q = points(v); return `${PN[l][v - 1]}${co(l)} ${q.n}/${dec(l, q.km)}${l === 'ar' ? ` ${q.ecart > 0 ? 'بزيادة' : 'بنقص'} ${dec(l, Math.abs(q.ecart))}` : `/${moins(l, q.ecart)}`}`; }).join(l === 'ar' ? '؛ ' : '; ');
export const listAlertes = (l) => REGLES.map((k) => { const q = regle(k); return `${RN[l][k]}${co(l)} ${q.fausses}/${q.metres}`; }).join(l === 'ar' ? '؛ ' : '; ');
export const listSac = (l) => SAC.map((k) => `${SN[l][k]}${co(l)} ${sac({ [k]: true }).ok}/${dec(l, POIDS[k])}`).join(sep(l));
