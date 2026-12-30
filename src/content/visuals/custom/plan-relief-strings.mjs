// Data, arithmetic and words of the figures of plan-relief.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Two figures are plain geometry (rounding a coordinate, the flat web map); the 300 points, the 8 districts
// and the 12 premises are constructed examples. The figures, the sentences under them, the article and the check script all use the
// functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${n} ${few}` : r >= 11 ? `${n} ${many}` : `${n} ${sg}`; };
export const dec = (l, v) => (l === 'fr' ? String(v).replace('.', ',') : String(v));
const sep = (l) => (l === 'ar' ? '، ' : ', ');
const rad = (d) => (d * Math.PI) / 180;

// ── 1. how many decimals (geometry) ───────────────────────────────────────
// largest rounding error: half a unit of the last decimal; one degree of latitude is about 111 km, one degree of longitude about
// 111 km times the cosine of the latitude; two significant figures
export const DE = { min: 0, max: 5, step: 1, def: 2 }; export const KM = 111; export const PT = { lat: 36.75318, lon: 3.05946 };
const two = (v) => Number((v * (1 + 1e-9)).toPrecision(2)); // half a unit goes up: 5.55 is 5.6
export const rounding = (d) => { const ns = (0.5 * KM * 1000) / 10 ** d; return { lat: PT.lat.toFixed(d), lon: PT.lon.toFixed(d), ns: two(ns), ew: two(ns * Math.cos(rad(PT.lat))) }; };
export const dist = (l, m) => (m >= 1000 ? `${dec(l, m / 1000)} ${l === 'ar' ? 'كم' : 'km'}` : `${dec(l, m)} ${l === 'ar' ? 'م' : 'm'}`);
export const FOR = {
  fr: ['une région', 'une ville', 'un quartier', 'un pâté de maisons', 'un bâtiment', 'un regard d’égout'],
  en: ['a region', 'a town', 'a district', 'a block of houses', 'a building', 'a manhole cover'],
  ar: ['منطقة', 'مدينة', 'حي', 'مجموعة منازل', 'مبنى', 'غطاء بالوعة'],
};
export const decimals = (l, d) => (l === 'ar' ? arN(d, 'منزلة عشرية', 'منزلة عشرية واحدة', 'منزلتان عشريتان', 'منازل عشرية', 'منزلة عشرية') : `${d} ${l === 'fr' ? s2(l, d, 'décimale', 'décimales') : s2(l, d, 'decimal', 'decimals')}`);
const deSay = (l) => (d) => { const q = rounding(d); const a = dec(l, q.lat); const o = dec(l, q.lon); const n = dist(l, q.ns); const e = dist(l, q.ew);
  if (l === 'fr') return `${decimals(l, d)} : ${a} nord et ${o} est. L’arrondi déplace le point, au plus, d’environ ${n} du nord au sud et ${e} d’est en ouest. Assez pour ${FOR.fr[d]}. Calcul : une demi-unité de la dernière décimale, un degré de latitude valant environ ${KM} km.`;
  if (l === 'en') return `${decimals(l, d)}: ${a} north and ${o} east. Rounding moves the point, at most, by about ${n} north to south and ${e} east to west. Enough for ${FOR.en[d]}. Computation: half a unit of the last decimal, one degree of latitude being about ${KM} km.`;
  return `${decimals(l, d)}: ${a} شمالاً و${o} شرقاً. يزيح التقريب النقطة، على الأكثر، نحو ${n} بين الشمال والجنوب، ونحو ${e} بين الشرق والغرب. يكفي لتعيين ${FOR.ar[d]}. حساب: نصف وحدة من آخر منزلة عشرية، ودرجة العرض الواحدة نحو ${KM} كم.`; };

// ── 2. three hundred points ───────────────────────────────────────────────
// a square territory 1000 units wide; a seeded generator, always the same list: 120 points around the main town, 70 and 50 around two
// others, 60 anywhere
export const ZO = { min: 1, max: 5, step: 1, def: 1 }; export const TOWN = [480, 430]; export const NEAR = 0.08; export const SIDE = 1000;
const rng = (seed) => { let s = seed; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const seeded = rng;
export const LAKE = [660, 640, 150, 90]; const wet = ([x, y]) => Math.hypot((x - LAKE[0]) / (LAKE[2] * 1.3), (y - LAKE[1]) / (LAKE[3] * 1.35)) < 1; // nothing stands in the water
export const PINS = (() => { const r = rng(11); const g = () => r() + r() + r() + r() - 2; const T = [[TOWN[0], TOWN[1], 120, 80], [800, 240, 70, 50], [230, 760, 50, 45]]; const P = [];
  while (P.length < 300) { const u = r() * 300; let t = null; let a = 0; for (const q of T) { a += q[2]; if (u < a) { t = q; break; } } const p = (t ? [t[0] + g() * t[3], t[1] + g() * t[3]] : [40 + r() * 920, 40 + r() * 920]).map((v) => Math.round(v * 10) / 10); if (p.every((v) => v > 20 && v < 980) && !wet(p)) P.push(p); }
  return P; })();
// one distance: 8 % of the width of the frame, the width of a large peg. Points are taken in the order of the list: a point closer than
// that to a mark already set joins it, otherwise it sets a new mark. Without grouping, a pin is covered, in whole or in part, when a pin
// set after it stands closer than the same distance
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const frame = (z) => { const w = SIDE / 2 ** (z - 1); const [x, y] = TOWN.map((v) => Math.min(SIDE - w, Math.max(0, v - w / 2))); return { x, y, w, part: 2 ** (z - 1) }; };
export const zoomed = (z) => { const f = frame(z); const d = f.w * NEAR; const I = PINS.filter(([x, y]) => x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.w); const marks = [];
  I.forEach((p) => { const m = marks.find((q) => gap(q.p, p) < d); if (m) m.n += 1; else marks.push({ p, n: 1 }); });
  return { f, n: I.length, marks, groups: marks.filter((m) => m.n > 1).length, big: Math.max(...marks.map((m) => m.n)), hid: I.filter((p, i) => I.some((q, j) => j > i && gap(q, p) < d)).length }; };
const wide = (l, k) => (k === 1 ? { fr: 'tout le territoire', en: 'the whole territory', ar: 'المنطقة كلها' }[l] : { fr: `1/${k} de la largeur`, en: `1/${k} of the width`, ar: `1/${k} من العرض` }[l]);
const ptAr = (n) => arN(n, 'نقطة', 'نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة'); const mkAr = (n) => arN(n, 'علامة', 'علامة واحدة', 'علامتان', 'علامات', 'علامة');
const pegAr = (n) => arN(n, 'وتد', 'وتد واحد', 'وتدان', 'أوتاد', 'وتداً');
const zoSay = (l) => (z) => { const q = zoomed(z); const w = wide(l, q.f.part);
  if (l === 'fr') return `Niveau ${z} sur ${ZO.max}, cadre : ${w}. ${q.n} ${s2(l, q.n, 'point', 'points')} dans le cadre, ${q.marks.length} ${s2(l, q.marks.length, 'marque dessinée', 'marques dessinées')}. Sans regroupement, ${q.hid} ${s2(l, q.hid, 'piquet serait caché', 'piquets seraient cachés')}, en tout ou en partie, sous un autre. ${EX.fr}`;
  if (l === 'en') return `Level ${z} of ${ZO.max}, frame: ${w}. ${q.n} ${s2(l, q.n, 'point', 'points')} in the frame, ${q.marks.length} ${s2(l, q.marks.length, 'mark drawn', 'marks drawn')}. Without grouping, ${q.hid} ${s2(l, q.hid, 'pin', 'pins')} would be hidden, wholly or partly, under another one. ${EX.en}`;
  return `المستوى ${z} من ${ZO.max}، والإطار: ${w}. في الإطار ${ptAr(q.n)}، والمرسوم ${mkAr(q.marks.length)}. ومن دون تجميع يختفي ${pegAr(q.hid)}، كلياً أو جزئياً، تحت وتد آخر. ${EX.ar}`; };

// ── 3. the darkest district ───────────────────────────────────────────────
export const CO_OPT = ['nombre', 'habitants', 'surface']; export const CO_DEF = 'nombre';
export const TOWNS = { A: [64, 8000, 2], B: [45, 15000, 3], C: [120, 12000, 6], D: [72, 18000, 4], E: [36, 6000, 3], F: [54, 6000, 6], G: [30, 1500, 10], H: [20, 4000, 4] };
export const REPORTS = Object.values(TOWNS).reduce((a, q) => a + q[0], 0);
export const measure = (k, d) => { const [n, p, s] = TOWNS[d]; return k === 'nombre' ? n : k === 'habitants' ? (n * 1000) / p : n / s; };
export const ranked = (k) => Object.keys(TOWNS).map((d) => ({ d, v: measure(k, d) })).sort((a, b) => b.v - a.v);
export const leader = (k) => ranked(k)[0]; export const rankOf = (k, d) => ranked(k).findIndex((q) => q.d === d) + 1;
// four classes of equal width, from zero to the largest value
export const CLASSES = 4; export const classOf = (k, d) => Math.ceil((measure(k, d) / leader(k).v) * CLASSES); export const bounds = (k) => span(1, CLASSES).map((i) => (leader(k).v / CLASSES) * i);
const nth = (l, n) => (l === 'fr' ? `${n}${n === 1 ? 'er' : 'e'}` : l === 'en' ? `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n] || 'th'}` : `${n}`);
const COW = { fr: { nombre: 'le nombre de signalements', habitants: 'les signalements pour 1 000 habitants', surface: 'les signalements par km²' }, en: { nombre: 'the number of reports', habitants: 'reports per 1,000 residents', surface: 'reports per km²' }, ar: { nombre: 'عدد البلاغات', habitants: 'البلاغات لكل 1000 ساكن', surface: 'البلاغات لكل كم²' } };
export const DECIDE = { fr: { nombre: 'où envoyer le plus d’équipes', habitants: 'où les habitants en souffrent le plus', surface: 'où la tournée sera la plus courte' }, en: { nombre: 'where to send the most teams', habitants: 'where residents suffer the most', surface: 'where the round will be shortest' }, ar: { nombre: 'أين نرسل أكبر عدد من الفرق', habitants: 'أين يعاني السكان أكثر', surface: 'أين تكون الجولة أقصر' } };
const coSay = (l) => (k) => { const q = leader(k); const o = CO_OPT.filter((x) => x !== k).map((x) => leader(x).d).sort(); const r = o.map((d) => [d, nth(l, rankOf(k, d))]);
  if (l === 'fr') return `La couleur montre ${COW.fr[k]}. Le plus foncé : le quartier ${q.d}, ${q.v}. Ici, ${r.map(([d, n]) => `${d} est ${n}`).join(' et ')} sur 8. Cette couleur aide à décider ${DECIDE.fr[k]}. ${EX.fr}`;
  if (l === 'en') return `The colour shows ${COW.en[k]}. The darkest: district ${q.d}, ${q.v}. Here, ${r.map(([d, n]) => `${d} is ${n}`).join(' and ')} of 8. This colour helps decide ${DECIDE.en[k]}. ${EX.en}`;
  return `اللون يبيّن ${COW.ar[k]}. الأغمق: الحي ${q.d}، والقيمة ${q.v}. وهنا ${r.map(([d, n]) => `الحي ${d} في المرتبة ${n}`).join(' و')} من 8. يساعد هذا اللون على أن نقرر ${DECIDE.ar[k]}. ${EX.ar}`; };

// ── 4. twelve premises, four conditions ───────────────────────────────────
export const LO_OPT = ['clients', 'loin', 'camion', 'libre']; export const LO_DEF = { clients: true, loin: true, camion: false, libre: false };
export const SHOPS = Object.fromEntries('A1110 B1111 C1011 D0111 E1101 F1011 G1111 H1010 I0110 J1100 K0111 L1001'.split(' ').map((w) => [w[0], Object.fromEntries(LO_OPT.map((k, i) => [k, w[i + 1] === '1']))]));
export const holding = (s) => Object.keys(SHOPS).filter((d) => LO_OPT.every((k) => !s[k] || SHOPS[d][k]));
const LOW = { fr: { clients: 'plus de 400 clients à moins de 1 km', loin: '2 km au moins de nos magasins', camion: 'le camion peut s’arrêter', libre: 'libre avant mars 2027' }, en: { clients: 'more than 400 customers within 1 km', loin: 'at least 2 km from our own shops', camion: 'the delivery lorry can stop', libre: 'free before March 2027' }, ar: { clients: 'أكثر من 400 زبون في أقل من 1 كم', loin: '2 كم على الأقل من محلاتنا', camion: 'شاحنة التسليم تستطيع التوقف', libre: 'شاغر قبل مارس 2027' } };
const loSay = (l) => (s) => { const h = holding(s); const on = LO_OPT.filter((k) => s[k]); const n = on.length; const p = n ? ` (${on.map((k) => LOW[l][k]).join(sep(l))})` : ''; const w = h.join(sep(l)); const T = Object.keys(SHOPS).length;
  if (l === 'fr') return `${n} ${s2(l, n, 'condition cochée', 'conditions cochées')} sur ${LO_OPT.length}${p}. ${h.length} ${s2(l, h.length, 'local tient', 'locaux tiennent')} sur ${T} : ${w}. ${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'condition', 'conditions')} ticked out of ${LO_OPT.length}${p}. ${h.length} ${s2(l, h.length, 'place holds', 'places hold')} out of ${T}: ${w}. ${EX.en}`;
  return `الشروط المختارة: ${n} من ${LO_OPT.length}${p}. المحلات الباقية: ${h.length} من ${T}، وهي ${w}. ${EX.ar}`; };

// ── 5. the flat map stretches the north (geometry) ────────────────────────
// simple spherical formula: an area measured with a ruler on the web map is multiplied by 1 / cos²(latitude)
export const FL_OPT = ['annaba', 'alger', 'ghardaia', 'insalah', 'tamanrasset']; export const FL_DEF = 'alger'; export const TRUE_HA = 10;
export const LAT = { annaba: 36.9, alger: 36.75, ghardaia: 32.48, insalah: 27.2, tamanrasset: 22.79 };
export const flat = (k) => { const f = 1 / Math.cos(rad(LAT[k])) ** 2; return { lat: LAT[k].toFixed(2), side: Math.sqrt(f), ha: (TRUE_HA * f).toFixed(2), pct: ((f - 1) * 100).toFixed(1) }; };
export const CITY = { fr: { annaba: 'Annaba', alger: 'Alger', ghardaia: 'Ghardaïa', insalah: 'In Salah', tamanrasset: 'Tamanrasset' }, en: { annaba: 'Annaba', alger: 'Algiers', ghardaia: 'Ghardaïa', insalah: 'In Salah', tamanrasset: 'Tamanrasset' }, ar: { annaba: 'عنابة', alger: 'الجزائر العاصمة', ghardaia: 'غرداية', insalah: 'عين صالح', tamanrasset: 'تمنراست' } };
const flSay = (l) => (k) => { const q = flat(k); const c = CITY[l][k];
  if (l === 'fr') return `${c}, latitude ${dec(l, q.lat)}° : le terrain mesure ${TRUE_HA} ha, la carte plate en affiche ${dec(l, q.ha)}, soit ${dec(l, q.pct)} % de trop. Calcul, formule sphérique simple : ${TRUE_HA} ÷ cos²(latitude).`;
  if (l === 'en') return `${c}, latitude ${q.lat}°: the field measures ${TRUE_HA} ha, the flat map shows ${q.ha}, which is ${q.pct}% too much. Computation, simple spherical formula: ${TRUE_HA} ÷ cos²(latitude).`;
  return `${c}، خط العرض ${q.lat} درجة: مساحة الأرض ${TRUE_HA} هكتارات، والخريطة المسطحة تُظهر ${q.ha}، أي بزيادة ${q.pct}%. حساب بالصيغة الكروية البسيطة: ${TRUE_HA} مقسومة على مربع جيب تمام خط العرض.`; };

export const CONTROLS = {
  fr: {
    decimales: { label: 'Nombre de décimales', format: (v) => `${v}`, say: deSay('fr') },
    piquets: { label: 'Niveau de zoom', format: (v) => `${v}`, say: zoSay('fr') },
    quartiers: { label: 'La couleur montre', options: { nombre: 'Le nombre', habitants: 'Pour 1 000 habitants', surface: 'Par km²' }, say: coSay('fr') },
    locaux: { label: 'Il faut', options: { clients: 'Assez de clients', loin: 'Loin de nos magasins', camion: 'Arrêt du camion', libre: 'Libre à temps' }, say: loSay('fr') },
    plate: { label: 'Le terrain est à', options: CITY.fr, say: flSay('fr') },
  },
  en: {
    decimales: { label: 'Number of decimals', format: (v) => `${v}`, say: deSay('en') },
    piquets: { label: 'Zoom level', format: (v) => `${v}`, say: zoSay('en') },
    quartiers: { label: 'The colour shows', options: { nombre: 'The number', habitants: 'Per 1,000 residents', surface: 'Per km²' }, say: coSay('en') },
    locaux: { label: 'It needs', options: { clients: 'Enough customers', loin: 'Far from our shops', camion: 'Room for the lorry', libre: 'Free in time' }, say: loSay('en') },
    plate: { label: 'The field is in', options: CITY.en, say: flSay('en') },
  },
  ar: {
    decimales: { label: 'عدد المنازل العشرية', format: (v) => `${v}`, say: deSay('ar') },
    piquets: { label: 'مستوى التكبير', format: (v) => `${v}`, say: zoSay('ar') },
    quartiers: { label: 'اللون يبيّن', options: { nombre: 'العدد', habitants: 'لكل 1000 ساكن', surface: 'لكل كم²' }, say: coSay('ar') },
    locaux: { label: 'يلزم', options: { clients: 'زبائن كافون', loin: 'بعيد عن محلاتنا', camion: 'وقوف الشاحنة', libre: 'شاغر في الوقت' }, say: loSay('ar') },
    plate: { label: 'الأرض في', options: CITY.ar, say: flSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
const errs = (l) => span(DE.min, DE.max).map((d) => `${decimals(l, d)}${l === 'fr' ? ' :' : ':'} ${dist(l, rounding(d).ns)}`).join(sep(l));
const zooms = (f) => span(ZO.min, ZO.max).map((z) => f(z, zoomed(z))).join(' ');
const leads = (l) => CO_OPT.map((k) => `${COW[l][k]}${l === 'fr' ? ' :' : ':'} ${leader(k).d} (${leader(k).v})`).join(sep(l));
const flats = (l) => FL_OPT.map((k) => `${CITY[l][k]} ${dec(l, flat(k).ha)}`).join(sep(l));
const ALL4 = holding({ clients: 1, loin: 1, camion: 1, libre: 1 });
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Réseaux, terrains, services · 2027', title: ['Créer', 'une carte', 'interactive'], titleSize: 108, subtitle: ['Avant la carte, écrivez la question', 'à laquelle elle répond.'] },
    decimales: { l: 'fr', title: 'Combien de décimales ?', header: 'Un point du centre d’Alger, arrondi de 0 à 5 décimales', alt: `Six plateaux de bois ronds, empilés autour d’un piquet. Chaque plateau est une décimale de plus, dessiné sans échelle. Plus grande erreur d’arrondi du nord au sud, ${errs('fr')}. Calcul.`, north: 'nord', east: 'est', ns: 'du nord au sud', ew: 'd’est en ouest', at: 'erreur d’arrondi, au plus, environ', enough: 'Assez pour', foot: 'Calcul. Les plateaux ne sont pas à l’échelle.' },
    piquets: { l: 'fr', title: 'Les 300 piquets', header: 'Un territoire inventé, trois villes, cinq niveaux de zoom', alt: `Une maquette en bois et 300 points inventés. ${zooms((z, q) => `Niveau ${z} : ${q.n} points, ${q.marks.length} marques, ${q.hid} piquets cachés sans regroupement.`)} Exemple construit.`, level: 'Niveau', frame: 'largeur du cadre', part: (k) => (k === 1 ? 'tout le territoire' : `1/${k} du territoire`), cards: ['points dans le cadre', 'marques dessinées', 'cachés, sans regroupement'], leg: ['un seul point', 'plusieurs points, avec leur nombre'], foot: 'Exemple construit. Points inventés.' },
    quartiers: { l: 'fr', title: 'Quel quartier est le plus foncé ?', header: `${REPORTS} pannes d’éclairage signalées, 8 quartiers inventés`, alt: `Huit plaques de bois, plus hautes et plus foncées quand la valeur monte. Le quartier en tête change selon ce que montre la couleur : ${leads('fr')}. Exemple construit.`, what: { nombre: 'Nombre de signalements', habitants: 'Signalements pour 1 000 habitants', surface: 'Signalements par km²' }, upto: 'jusqu’à', first: 'Quartier', help: 'Cela aide à décider', decide: DECIDE.fr, river: 'oued', foot: 'Exemple construit. Quartiers et nombres inventés.' },
    locaux: { l: 'fr', title: 'Où ouvrir le prochain magasin ?', header: '12 locaux inventés, quatre conditions', alt: `Douze piquets, un par local, sur une maquette vue en coupe. Un piquet qui ne tient pas une condition cochée se couche. Avec les quatre conditions, il reste ${ALL4.length} locaux : ${ALL4.join(', ')}. Exemple construit.`, cond: LOW.fr, held: ['local tient', 'locaux tiennent'], of: 'sur 12', on: ['condition cochée', 'conditions cochées'], off: 'Rangé sur l’établi : cela ne change pas la réponse', layers: ['limites', 'toutes les routes', 'concurrents'], foot: 'Exemple construit. Trou rempli : oui. Trou vide : non.' },
    plate: { l: 'fr', title: 'Le même terrain, cinq villes', header: 'Un carré de 10 hectares, lu sur la carte plate du web', alt: `Une règle de laiton avec cinq villes, du nord au sud, et un carré de 10 hectares entouré du carré que l’on lit sur la carte plate. Surfaces lues, en hectares : ${flats('fr')}. Calcul, formule sphérique simple.`, north: 'nord', south: 'sud', real: 'le vrai terrain', read: 'lu sur la carte plate', cards: ['ha, lus', 'ha, en vrai', 'de trop'], foot: 'Calcul. Formule sphérique simple.' },
  },
  en: {
    cover: { eyebrow: 'Networks, land, services · 2027', title: ['Create an', 'interactive', 'map'], titleSize: 108, subtitle: ['Before the map, write the question', 'it has to answer.'] },
    decimales: { l: 'en', title: 'How many decimals?', header: 'One point in central Algiers, with 0 to 5 decimals', alt: `Six round wooden plates stacked around a peg. Each plate is one more decimal, not drawn to scale. Largest rounding error north to south, ${errs('en')}. Computation.`, north: 'north', east: 'east', ns: 'north to south', ew: 'east to west', at: 'rounding error, at most, about', enough: 'Enough for', foot: 'Computation. The plates are not to scale.' },
    piquets: { l: 'en', title: 'The 300 pins', header: 'An invented territory, three towns, five zoom levels', alt: `A wooden model and 300 invented points. ${zooms((z, q) => `Level ${z}: ${q.n} points, ${q.marks.length} marks, ${q.hid} pins hidden without grouping.`)} Constructed example.`, level: 'Level', frame: 'width of the frame', part: (k) => (k === 1 ? 'the whole territory' : `1/${k} of the territory`), cards: ['points in the frame', 'marks drawn', 'hidden, without grouping'], leg: ['a single point', 'several points, with their number'], foot: 'Constructed example. Invented points.' },
    quartiers: { l: 'en', title: 'Which district is the darkest?', header: `${REPORTS} street-light faults reported, 8 invented districts`, alt: `Eight wooden plates, higher and darker as the value rises. The leading district changes with what the colour shows: ${leads('en')}. Constructed example.`, what: { nombre: 'Number of reports', habitants: 'Reports per 1,000 residents', surface: 'Reports per km²' }, upto: 'up to', first: 'District', help: 'It helps decide', decide: DECIDE.en, river: 'river', foot: 'Constructed example. Invented districts and numbers.' },
    locaux: { l: 'en', title: 'Where to open the next shop?', header: '12 invented premises, four conditions', alt: `Twelve pegs, one per place, on a model seen in cross-section. A peg that fails a ticked condition lies down. With all four conditions, ${ALL4.length} places are left: ${ALL4.join(', ')}. Constructed example.`, cond: LOW.en, held: ['place holds', 'places hold'], of: 'out of 12', on: ['condition ticked', 'conditions ticked'], off: 'Left on the bench: it does not change the answer', layers: ['limits', 'all the roads', 'competitors'], foot: 'Constructed example. Filled hole: yes. Empty hole: no.' },
    plate: { l: 'en', title: 'The same field, five towns', header: 'A square of 10 hectares, read on the flat web map', alt: `A brass rule with five towns, from north to south, and a square of 10 hectares surrounded by the square read on the flat map. Areas read, in hectares: ${flats('en')}. Computation, simple spherical formula.`, north: 'north', south: 'south', real: 'the real field', read: 'read on the flat map', cards: ['ha, read', 'ha, real', 'too much'], foot: 'Computation. Simple spherical formula.' },
  },
  ar: {
    cover: { eyebrow: 'شبكات وأراضٍ وخدمات · 2027', title: ['إنشاء', 'خريطة', 'تفاعلية'], titleSize: 106, subtitle: ['قبل الخريطة، اكتبوا السؤال', 'الذي تجيب عنه.'] },
    decimales: { l: 'ar', title: 'كم منزلة عشرية نكتب؟', header: 'نقطة في وسط الجزائر العاصمة، من 0 إلى 5 منازل عشرية', alt: `ستة أقراص خشبية متراكمة حول وتد. كل قرص منزلة عشرية إضافية، والرسم بلا مقياس. أكبر خطأ تقريب بين الشمال والجنوب، ${errs('ar')}. حساب.`, north: 'شمالاً', east: 'شرقاً', ns: 'شمال – جنوب', ew: 'شرق – غرب', at: 'خطأ التقريب، على الأكثر، نحو', enough: 'يكفي لتعيين', foot: 'حساب. الأقراص مرسومة بلا مقياس.' },
    piquets: { l: 'ar', title: 'الأوتاد الـ300', header: 'منطقة متخيَّلة وثلاث مدن وخمسة مستويات تكبير', alt: `مجسّم خشبي و300 نقطة متخيَّلة. ${zooms((z, q) => `المستوى ${z}: ${ptAr(q.n)}، و${mkAr(q.marks.length)}، و${pegAr(q.hid)} تحت غيرها من دون تجميع.`)} مثال مركّب.`, level: 'المستوى', frame: 'عرض الإطار', part: (k) => (k === 1 ? 'المنطقة كلها' : `1/${k} من المنطقة`), cards: ['نقطة في الإطار', 'علامة مرسومة', 'مخفية بلا تجميع'], leg: ['نقطة واحدة', 'عدة نقاط، وعليها عددها'], foot: 'مثال مركّب. النقاط متخيَّلة.' },
    quartiers: { l: 'ar', title: 'أي حي هو الأغمق؟', header: `${REPORTS} بلاغاً عن أعطال الإنارة، و8 أحياء متخيَّلة`, alt: `ثماني لوحات خشبية، تعلو ويغمق لونها كلما ارتفعت القيمة. يتغيّر الحي الأول بحسب ما يبيّنه اللون، ${leads('ar')}. مثال مركّب.`, what: { nombre: 'عدد البلاغات', habitants: 'البلاغات لكل 1000 ساكن', surface: 'البلاغات لكل كم²' }, upto: 'حتى', first: 'الحي', help: 'يساعد على أن نقرر', decide: DECIDE.ar, river: 'وادٍ', foot: 'مثال مركّب. الأحياء والأعداد متخيَّلة.' },
    locaux: { l: 'ar', title: 'أين نفتح المحل القادم؟', header: '12 محلاً متخيَّلاً وأربعة شروط', alt: `اثنا عشر وتداً، وتد لكل محل، على مجسّم مرسوم من الجانب. الوتد الذي لا يحقق شرطاً مختاراً يستلقي. ومع الشروط الأربعة يبقى محلان: ${ALL4.join(' و')}. مثال مركّب.`, cond: LOW.ar, held: ['المحلات الباقية', 'المحلات الباقية'], of: 'من 12', on: ['الشروط المختارة', 'الشروط المختارة'], off: 'موضوع جانباً: لا يغيّر الجواب', layers: ['الحدود', 'كل الطرق', 'المنافسون'], foot: 'مثال مركّب. ثقب ممتلئ: نعم. ثقب فارغ: لا.' },
    plate: { l: 'ar', title: 'الأرض نفسها في خمس مدن', header: 'مربع من 10 هكتارات كما يُقرأ على خريطة الويب المسطحة', alt: `مسطرة نحاسية عليها خمس مدن من الشمال إلى الجنوب، ومربع من 10 هكتارات يحيط به المربع الذي نقرؤه على الخريطة المسطحة. المساحات المقروءة بالهكتار: ${flats('ar')}. حساب بالصيغة الكروية البسيطة.`, north: 'شمال', south: 'جنوب', real: 'الأرض الحقيقية', read: 'كما تُقرأ على الخريطة', cards: ['هكتار، مقروء', 'هكتارات، حقيقية', 'زيادة'], foot: 'حساب بالصيغة الكروية البسيطة.' },
  },
};
