// Data, arithmetic and words of the figures of vitrail.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The flat, its eight points, the niche, the wardrobe, the weights, the connection, the twenty-four
// people and all counts are constructed examples. The figures, the sentences under them, the captions and the check script all use
// the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return !Number.isInteger(n) || n === 0 ? `${f} ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
const N = '\u00a0'; const rd = (v, d = 1) => Math.round(v * 10 ** d + 1e-9) / 10 ** d;
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? `${N}; ` : '; '); const col = (l) => (l === 'fr' ? `${N}:` : ':'); const sep = (l) => (l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// ── 1. eight points and the links between them ────────────────────────────
export const VU = ['sa', 'co', 'cu', 'c1', 'c2', 'sb', 'ba']; export const ALLV = ['en', ...VU]; export const NV = ALLV.length;
export const LINKS = [['en', 'sa'], ['en', 'co'], ['sa', 'ba'], ['co', 'cu'], ['co', 'c1'], ['co', 'c2'], ['c2', 'sb']];
export const VU_DEF = { sa: true, co: false, cu: true, c1: false, c2: false, sb: false, ba: true };
export const plan = (s) => {
  const has = (k) => k === 'en' || !!s[k]; const seen = new Set(['en']); const todo = ['en'];
  while (todo.length) { const at = todo.shift(); for (const [a, b] of LINKS) { const to = a === at ? b : b === at ? a : null; if (to && has(to) && !seen.has(to)) { seen.add(to); todo.push(to); } } }
  const taken = ALLV.filter(has); return { taken, reach: taken.filter((k) => seen.has(k)), lost: taken.filter((k) => !seen.has(k)), miss: ALLV.filter((k) => !has(k)) };
};
export const RN = {
  fr: { en: 'Entrée', sa: 'Séjour', co: 'Couloir', cu: 'Cuisine', c1: 'Chambre 1', c2: 'Chambre 2', sb: 'Bain', ba: 'Balcon' },
  en: { en: 'Entrance', sa: 'Living room', co: 'Corridor', cu: 'Kitchen', c1: 'Bedroom 1', c2: 'Bedroom 2', sb: 'Bathroom', ba: 'Balcony' },
  ar: { en: 'المدخل', sa: 'الصالون', co: 'الرواق', cu: 'المطبخ', c1: 'الغرفة 1', c2: 'الغرفة 2', sb: 'الحمّام', ba: 'الشرفة' },
};
export const THE = {
  fr: { sa: 'le séjour', co: 'le couloir', cu: 'la cuisine', c1: 'la chambre 1', c2: 'la chambre 2', sb: 'la salle de bain', ba: 'le balcon' },
  en: { sa: 'the living room', co: 'the corridor', cu: 'the kitchen', c1: 'bedroom 1', c2: 'bedroom 2', sb: 'the bathroom', ba: 'the balcony' },
  ar: RN.ar,
};
const vuSay = (l) => (s) => { const q = plan(s); const t = q.taken.length; const r = q.reach.length; const u = q.lost.length; const x = u ? THE[l][q.lost[0]] : '';
  if (l === 'fr') return `${t} ${s2(l, t, 'vue prise', 'vues prises')} sur ${NV}, l’entrée comprise. Le visiteur en atteint ${r}. ${u ? `${s2(l, u, 'Prise mais hors d’atteinte', 'Prises mais hors d’atteinte')} : ${u}, ${u > 1 ? 'dont ' : ''}${x}.` : 'Hors d’atteinte : 0.'} Pas encore photographiées : ${q.miss.length}. ${EX.fr}`;
  if (l === 'en') return `${t} ${s2(l, t, 'view', 'views')} taken out of ${NV}, the entrance included. The visitor can reach ${r}. ${u ? `Taken but out of reach: ${u}, ${u > 1 ? 'among them ' : ''}${x}.` : 'Out of reach: 0.'} Not photographed yet: ${q.miss.length}. ${EX.en}`;
  return `المشاهد المصوّرة: ${t} من ${NV}، ومنها المدخل. يصل الزائر إلى: ${r}. ${u ? `مصوّرة ولا طريق إليها: ${u}، ${u > 1 ? 'ومنها ' : 'وهي '}${x}.` : 'مصوّرة ولا طريق إليها: 0.'} لم تُصوَّر بعد: ${q.miss.length}. ${EX.ar}`; };
export const NOCO = plan({ sa: 1, cu: 1, c1: 1, c2: 1, sb: 1, ba: 1 }); export const VDEF = plan(VU_DEF); export const VALL = plan(Object.fromEntries(VU.map((k) => [k, 1])));

// ── 2. a length read on the floor ─────────────────────────────────────────
// distance to a point of the floor = height of the camera / tan(angle below the horizon): every length is proportional to the height
export const TRUEH = 155; export const NICHE = 225; export const ARM = 220; export const ARM2 = 230; export const HA = { min: 140, max: 170, step: 5, def: 150 };
export const verre = (h) => { const angle = Math.atan(TRUEH / NICHE); const read = rd(h / Math.tan(angle)); return { read, err: rd(read - NICHE), fits: read >= ARM, gap: rd(read - ARM), left: NICHE - ARM, fits2: read >= ARM2, true2: NICHE >= ARM2 }; };
const cmAr = (v) => `${nf('ar', v)} سم`; export const sg = (l, v) => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(l, Math.abs(v));
const haSay = (l) => (h) => { const q = verre(h); const f = (v) => nf(l, Math.abs(v)); const ok = q.err === 0;
  if (l === 'fr') return `Hauteur écrite : ${h} cm, hauteur vraie : ${TRUEH} cm. Le logiciel lit ${f(q.read)} cm pour une niche de ${NICHE} cm : ${ok ? 'erreur de 0 cm' : `${f(q.err)} cm de ${q.err > 0 ? 'trop' : 'moins'}`}. Pour une armoire de ${ARM} cm, il dit ${q.fits ? `qu’elle entre, avec ${f(q.gap)} cm de reste` : `qu’elle n’entre pas : il manque ${f(q.gap)} cm`}. En vrai, elle entre, avec ${q.left} cm de reste. ${EX.fr}`;
  if (l === 'en') return `Height typed: ${h} cm, true height: ${TRUEH} cm. The software reads ${f(q.read)} cm for a niche of ${NICHE} cm: ${ok ? 'an error of 0 cm' : `${f(q.err)} cm too ${q.err > 0 ? 'much' : 'little'}`}. For a wardrobe of ${ARM} cm, it says that it ${q.fits ? `fits, with ${f(q.gap)} cm to spare` : `does not fit: ${f(q.gap)} cm missing`}. In truth it fits, with ${q.left} cm to spare. ${EX.en}`;
  return `الارتفاع المكتوب: ${cmAr(h)}، والارتفاع الحقيقي: ${cmAr(TRUEH)}. يقرأ البرنامج ${cmAr(q.read)} لتجويف عرضه ${cmAr(NICHE)}: ${ok ? 'الخطأ 0 سم' : `${q.err > 0 ? 'الزيادة' : 'النقص'} ${cmAr(Math.abs(q.err))}`}. ولخزانة عرضها ${cmAr(ARM)} يقول إنها ${q.fits ? `تدخل، والباقي ${cmAr(q.gap)}` : `لا تدخل، والناقص ${cmAr(Math.abs(q.gap))}`}. وفي الحقيقة تدخل، والباقي ${cmAr(q.left)}. ${EX.ar}`; };

// ── 3. sharp or quick ─────────────────────────────────────────────────────
export const FI_OPT = ['4096', '8192', '12288']; export const FI_DEF = '4096'; export const FOV = 75; export const SCREEN = 1080; export const NET = 4; export const SMALL = 2048; export const BPP = 2;
export const mb = (w) => (w * (w / 2) * BPP) / 8 / 1e6; export const secs = (w) => (mb(w) * 8) / NET;
export const finesse = (k) => { const w = Number(k); return { w, h: w / 2, px: Math.round((w * FOV) / 360), ratio: rd((w * FOV) / 360 / SCREEN, 2), mp: rd((w * (w / 2)) / 1e6), mb: rd(mb(w)), s: rd(secs(w)), ram: Math.round((w * (w / 2) * 4) / 1e6) }; };
export const FIRST = { ...finesse(SMALL) }; export const CELL = 12; export const cells = (k) => CELL * (Number(k) / 4096); export const PIECE = Math.round(finesse('4096').px / CELL);
const seAr = (v) => arN(v, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
const VERD = { fr: ['moins de pixels que l’écran : l’image est molle', 'plus de pixels que l’écran : l’image est nette', 'bien plus que l’écran n’en montre : utile seulement pour agrandir'], en: ['fewer pixels than the screen: the picture is soft', 'more pixels than the screen: the picture is sharp', 'far more than the screen shows: useful only for zooming in'], ar: ['بكسلات أقل من الشاشة: الصورة باهتة التفاصيل', 'بكسلات أكثر من الشاشة: الصورة واضحة', 'أكثر بكثير مما تعرضه الشاشة: يفيد عند التكبير فقط'] };
export const grade = (r) => (r < 1 ? 0 : r < 2 ? 1 : 2);
const fiSay = (l) => (k) => { const q = finesse(k); const f = (v) => nf(l, v); const v = VERD[l][grade(q.ratio)];
  if (l === 'fr') return `Image de ${f(q.w)} × ${f(q.h)} pixels, soit ${f(q.mp)} millions. Dans la fenêtre du visiteur : ${f(q.px)} pixels pour un écran de ${f(SCREEN)}, donc ${f(q.ratio)} pour 1, ${v}. Poids supposé : ${f(q.mb)} Mo. À ${NET} Mbit/s : ${f(q.s)} s si la vue part d’un bloc, ${f(FIRST.s)} s pour une première petite vue entière. ${EX.fr}`;
  if (l === 'en') return `A picture of ${f(q.w)} × ${f(q.h)} pixels, that is ${f(q.mp)} million. In the visitor’s window: ${f(q.px)} pixels for a screen of ${f(SCREEN)}, so ${f(q.ratio)} to 1, ${v}. Assumed weight: ${f(q.mb)} MB. At ${NET} Mbit/s: ${f(q.s)} s if the view leaves in one block, ${f(FIRST.s)} s for a first small complete view. ${EX.en}`;
  return `صورة من ${f(q.w)} في ${f(q.h)} بكسل، أي ${f(q.mp)} مليون بكسل. في نافذة الزائر: ${f(q.px)} بكسل لشاشة من ${f(SCREEN)}، أي ${f(q.ratio)} لكل 1، ${v}. الوزن المفترض: ${f(q.mb)} ميغابايت. وبسرعة ${NET} ميغابت في الثانية: ${seAr(q.s)} إن أُرسل المشهد كتلة واحدة، و${seAr(FIRST.s)} لمشهد أول صغير وكامل. ${EX.ar}`; };

// ── 4. five kinds of tour, seven questions ────────────────────────────────
export const KI_OPT = ['ph', 'fi', 'pa', 'sc', 'mo']; export const KI_DEF = 'pa'; export const QS = ['tete', 'aller', 'avant', 'vrai', 'long', 'fini', 'vite']; export const NQ = QS.length;
export const TABLE = { ph: ['vrai', 'vite'], fi: ['vrai'], pa: ['tete', 'aller', 'vrai'], sc: ['tete', 'aller', 'vrai', 'long'], mo: ['tete', 'aller', 'avant', 'long', 'fini'] };
export const sorte = (k) => ({ yes: QS.filter((q) => TABLE[k].includes(q)), no: QS.filter((q) => !TABLE[k].includes(q)) });
export const PAIRS = KI_OPT.flatMap((a, i) => KI_OPT.slice(i + 1).map((b) => ({ a, b, n: new Set([...TABLE[a], ...TABLE[b]]).size }))).sort((x, y) => y.n - x.n);
export const KN = {
  fr: { ph: 'Photographies en ordre', fi: 'Film', pa: 'Vues 360 reliées', sc: 'Modèle 3D scanné', mo: 'Modèle 3D d’après plans' },
  en: { ph: 'Photographs in order', fi: 'Film', pa: 'Linked 360 views', sc: 'Scanned 3D model', mo: '3D model from the plans' },
  ar: { ph: 'صور مرتّبة', fi: 'فيلم', pa: 'مشاهد 360 موصولة', sc: 'نموذج 3D ممسوح', mo: 'نموذج 3D من المخططات' },
};
export const QN = {
  fr: { tete: 'tourner la tête', aller: 'aller où l’on veut', avant: 'voir avant la construction', vrai: 'voir le lieu tel qu’il est', long: 'lire une longueur', fini: 'changer une finition', vite: 'ouvrir vite sur un téléphone modeste' },
  en: { tete: 'turn one’s head', aller: 'go where one wants', avant: 'see it before it is built', vrai: 'see the place as it is', long: 'read a length', fini: 'change a finish', vite: 'open quickly on a modest phone' },
  ar: { tete: 'إدارة الرأس', aller: 'الذهاب حيث نريد', avant: 'الرؤية قبل البناء', vrai: 'رؤية المكان كما هو', long: 'قراءة طول', fini: 'تغيير مادة أو لون', vite: 'فتح سريع على هاتف متواضع' },
};
const kiSay = (l) => (k) => { const q = sorte(k); const n = q.yes.length; const L = q.no.map((x) => QN[l][x]).join(sep(l));
  if (l === 'fr') return `${KN.fr[k]} : ${n} ${s2(l, n, 'question reçoit un oui', 'questions reçoivent un oui')} sur ${NQ}. Sans oui franc : ${L}. Réponses de notre tableau, expliquées dans le texte. ${EX.fr}`;
  if (l === 'en') return `${KN.en[k]}: ${n} ${s2(l, n, 'question gets a yes', 'questions get a yes')} out of ${NQ}. Without a clear yes: ${L}. Answers from our own table, explained in the text. ${EX.en}`;
  return `${KN.ar[k]}: الأسئلة التي جوابها نعم ${n} من ${NQ}. ومن غير نعم صريحة: ${L}. الأجوبة من جدولنا، وشرحها في النص. ${EX.ar}`; };

// ── 5. twenty-four people and the road ────────────────────────────────────
export const PEOPLE = 24; export const VISMIN = 90; export const DAYH = 6; export const GI = { min: 0, max: 18, step: 1, def: 8 };
export const essais = (x) => { const left = PEOPLE - x; const min = left * VISMIN; return { left, min, days: rd(min / 60 / DAYH, 2), saved: x * VISMIN }; };
export const hAr = (n) => arN(n, 'ساعة', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'); const mAr = (n) => arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة');
export const dur = (l, min) => { const h = Math.floor(min / 60); const m = min % 60; if (l === 'ar') return h && m ? `${hAr(h)} و${mAr(m)}` : h || !m ? hAr(h) : mAr(m); if (!h && m) return `${m} min`; return m ? (l === 'fr' ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h ${m} min`) : `${h} h`; };
const giSay = (l) => (x) => { const q = essais(x); const d = nf(l, q.days);
  if (l === 'fr') return `Votre hypothèse : ${x} ${s2(l, x, 'personne renonce', 'personnes renoncent')} après la visite virtuelle, sur ${PEOPLE}. Restent ${q.left} visites sur place, soit ${dur(l, q.min)} de travail, ou ${d} ${s2(l, q.days, 'journée', 'journées')} de ${DAYH} h. ${x ? `Heures rendues à l’agent : ${dur(l, q.saved)}.` : 'Heures rendues à l’agent : 0 h.'} C’est un calcul, pas un résultat promis. ${EX.fr}`;
  if (l === 'en') return `Your assumption: ${x} ${s2(l, x, 'person gives up', 'people give up')} after the virtual tour, out of ${PEOPLE}. ${q.left} visits on the spot remain, that is ${dur(l, q.min)} of work, or ${d} ${s2(l, q.days, 'day', 'days')} of ${DAYH} h. Hours given back to the agent: ${dur(l, q.saved)}. This is a computation, not a promised result. ${EX.en}`;
  return `افتراضك: عدد من يتخلّون عن الزيارة بعد الجولة الافتراضية ${x} من ${PEOPLE}. الزيارات الباقية في المكان: ${q.left}، ومدة العمل ${dur(l, q.min)}، وعدد الأيام من ${DAYH} ساعات: ${d}. الوقت الذي يعود إلى الوكيل: ${dur(l, q.saved)}. هذا حساب، لا نتيجة موعودة. ${EX.ar}`; };

const CONTROLS0 = {
  fr: {
    plan: { label: 'Vues prises, avec l’entrée', options: { ...RN.fr, sb: 'Salle de bain' }, say: vuSay('fr') },
    verre: { label: 'Hauteur écrite', format: (v) => `${v} cm`, say: haSay('fr') },
    finesse: { label: 'Largeur de l’image', options: Object.fromEntries(FI_OPT.map((k) => [k, `${nf('fr', Number(k))} px`])), say: fiSay('fr') },
    sorte: { label: 'La sorte de visite', options: KN.fr, say: kiSay('fr') },
    essais: { label: 'Votre hypothèse : elles renoncent', format: (v) => String(v), say: giSay('fr') },
  },
  en: {
    plan: { label: 'Views taken, with the entrance', options: RN.en, say: vuSay('en') },
    verre: { label: 'Height typed', format: (v) => `${v} cm`, say: haSay('en') },
    finesse: { label: 'Width of the picture', options: Object.fromEntries(FI_OPT.map((k) => [k, `${nf('en', Number(k))} px`])), say: fiSay('en') },
    sorte: { label: 'The kind of tour', options: KN.en, say: kiSay('en') },
    essais: { label: 'Your assumption: they give up', format: (v) => String(v), say: giSay('en') },
  },
  ar: {
    plan: { label: 'المشاهد المصوّرة مع المدخل', options: RN.ar, say: vuSay('ar') },
    verre: { label: 'الارتفاع المكتوب', format: (v) => `${v} سم`, say: haSay('ar') },
    finesse: { label: 'عرض الصورة', options: Object.fromEntries(FI_OPT.map((k) => [k, `${nf('ar', Number(k))} بكسل`])), say: fiSay('ar') },
    sorte: { label: 'نوع الجولة', options: KN.ar, say: kiSay('ar') },
    essais: { label: 'افتراضك: عدد من يتخلّون', format: (v) => String(v), say: giSay('ar') },
  },
};
export const CONTROLS = { ...CONTROLS0, fr: typo(CONTROLS0.fr) };

// ── lists used by the captions and the descriptions ───────────────────────
const tri = (q) => `${q.taken.length} / ${q.reach.length} / ${q.lost.length}`;
export const listPlan = (l) => ({
  fr: `au départ ${tri(VDEF)} ; tout sauf le couloir ${tri(NOCO)} ; tout ${tri(VALL)}`,
  en: `at the start ${tri(VDEF)}; everything except the corridor ${tri(NOCO)}; everything ${tri(VALL)}`,
  ar: `في البداية ${tri(VDEF)}؛ الكل ما عدا الرواق ${tri(NOCO)}؛ الكل ${tri(VALL)}`,
}[l]);
export const listVerre = (l) => span(HA.min, HA.max, HA.step).map((h) => `${h}${col(l)} ${nf(l, verre(h).read)}`).join(semi(l));
export const listFinesse = (l) => FI_OPT.map((k) => { const q = finesse(k); return `${nf(l, q.w)}${col(l)} ${nf(l, q.px)} / ${nf(l, q.ratio)} / ${nf(l, q.mb)} / ${nf(l, q.s)}`; }).join(semi(l));
export const listSorte = (l) => KI_OPT.map((k) => `${l === 'ar' ? KN[l][k] : low(KN[l][k])}${col(l)} ${sorte(k).yes.length}`).join(semi(l));
export const listEssais = (l) => [0, GI.def, GI.max].map((x) => { const q = essais(x); return `${x}${col(l)} ${q.left} / ${l === 'ar' ? q.min / 60 : dur(l, q.min)} / ${nf(l, q.days)}`; }).join(semi(l));

// ── what is drawn ─────────────────────────────────────────────────────────
const D0 = {
  fr: {
    cover: { eyebrow: 'Logements, hôtels, musées, usines · 2027', title: ['Créer', 'une visite', 'virtuelle'], titleSize: 122, subtitle: ['Une photo choisit pour vous.', 'Ici, on tourne la tête.'] },
    plan: { l: 'fr', title: 'Le plomb avant le verre', header: 'Un morceau = une vue. Un point d’étain = un lien.', alt: `Le plan d’un appartement monté comme un vitrail, une pièce par morceau de verre. Les vues atteintes sont en place, les vues prises mais non reliées attendent dessous avec un point d’interrogation. Vues prises / atteintes / hors d’atteinte : ${listPlan('fr')}. Exemple construit.`, name: RN.fr, key: ['atteinte', 'à côté', 'pas prise'], wait: 'Prises, mais aucun lien n’y mène', none: 'Aucun morceau n’attend à côté', cnt: [['vue prise', 'vues prises'], ['vue atteinte', 'vues atteintes'], ['hors d’atteinte', 'hors d’atteinte']], of: `sur ${NV}`, foot: 'Appartement construit pour l’exemple.' },
    verre: { l: 'fr', title: 'La hauteur que l’on écrit', header: 'Le même angle, une autre hauteur, une autre longueur', alt: `Deux triangles de verre. Même angle, hauteur vraie de ${TRUEH} cm et hauteur écrite dans le logiciel. Dessous, trois bandes à la même échelle : la niche de ${NICHE} cm, l’armoire de ${ARM} cm et la largeur lue. Hauteur écrite, puis largeur lue en cm : ${listVerre('fr')}. Exemple construit.`, th: 'hauteur vraie', wh: 'hauteur écrite', real: 'la niche, en vrai', arm: 'l’armoire', read: 'la niche, lue', cm: 'cm', err: 'd’erreur', soft: 'Le logiciel dit', truth: 'Sur place', yes: 'Elle entre', no: 'Elle n’entre pas', left: 'de reste', miss: 'manquent', foot: 'Une indication, jamais un relevé. Exemple construit.' },
    finesse: { l: 'fr', title: 'Net, ou rapide ?', header: `Une fenêtre de ${FOV} degrés, un écran de ${nf('fr', SCREEN)} pixels`, alt: `Le même citron dans une fenêtre, en morceaux de verre de plus en plus fins ; un morceau vaut environ ${PIECE} pixels de large. Largeur de l’image, puis pixels dans la fenêtre / rapport à l’écran / Mo / secondes à ${NET} Mbit/s : ${listFinesse('fr')}. Première petite vue : ${nf('fr', FIRST.mb)} Mo, ${nf('fr', FIRST.s)} s. Exemple construit.`, img: 'L’image entière', win: 'pixels dans la fenêtre', one: 'pour 1 pixel d’écran', verdict: ['trop peu', 'assez', 'plus que l’écran'], mp: 'millions de pixels', mb: 'Mo', full: 'La vue entière, d’un bloc', first: 'Une petite vue d’abord', piece: `un morceau = ${PIECE} pixels`, foot: `À ${NET} Mbit/s, 2 bits par pixel : hypothèses.` },
    sorte: { l: 'fr', title: 'Sept questions, cinq sortes', header: 'Le verre qui répond laisse passer la lumière', alt: `Une colonne de sept carreaux. Un carreau clair avec une coche = oui, un carreau sombre avec une croix = non, ou cela dépend. Nombre de oui sur ${NQ} : ${listSorte('fr')}. Tableau construit et expliqué dans le texte.`, q: { ...QN.fr, vite: 'ouvrir vite, téléphone modeste' }, of: `oui sur ${NQ}`, foot: '« Cela dépend » compte pour un non. Notre tableau.' },
    essais: { l: 'fr', title: 'Les trajets que l’on garde', header: `${PEOPLE} personnes intéressées, une pastille de verre chacune`, alt: `${PEOPLE} pastilles de verre. Celles qui restent viennent sur place, les autres sont posées dans un plateau. Dessous, une bande d’heures en journées de ${DAYH} h, ${dur('fr', VISMIN)} par visite. Personnes qui renoncent, puis visites / heures / journées : ${listEssais('fr')}. Hypothèse du lecteur, exemple construit.`, stay: 'Viennent sur place', out: 'Ont renoncé', visits: ['visite', 'visites'], days: ['journée', 'journées'], day: 'jour', unit: 'une visite', foot: 'Votre hypothèse, pas un résultat. Exemple construit.' },
  },
  en: {
    cover: { eyebrow: 'Homes, hotels, museums, plants · 2027', title: ['Create', 'a virtual', 'tour'], titleSize: 126, subtitle: ['A photograph chooses for you.', 'Here, you turn your head.'] },
    plan: { l: 'en', title: 'The lead before the glass', header: 'One piece = one view. One dot of solder = one link.', alt: `The plan of a flat put together like a stained-glass panel, one piece of glass per room. The views that can be reached are in place, the views taken but not linked wait below with a question mark. Views taken / reached / out of reach: ${listPlan('en')}. Constructed example.`, name: { ...RN.en, sa: 'Living room' }, key: ['reached', 'aside', 'not taken'], wait: 'Taken, but no link leads there', none: 'No piece is waiting aside', cnt: [['view taken', 'views taken'], ['view reached', 'views reached'], ['out of reach', 'out of reach']], of: `out of ${NV}`, foot: 'Flat constructed for the example.' },
    verre: { l: 'en', title: 'The height that you type', header: 'The same angle, another height, another length', alt: `Two triangles of glass. Same angle, a true height of ${TRUEH} cm and the height typed in the software. Below, three strips on the same scale: the niche of ${NICHE} cm, the wardrobe of ${ARM} cm and the width read. Height typed, then width read in cm: ${listVerre('en')}. Constructed example.`, th: 'true height', wh: 'height typed', real: 'the niche, in truth', arm: 'the wardrobe', read: 'the niche, as read', cm: 'cm', err: 'of error', soft: 'The software says', truth: 'On the spot', yes: 'It fits', no: 'It does not fit', left: 'to spare', miss: 'missing', foot: 'An indication, never a survey. Constructed example.' },
    finesse: { l: 'en', title: 'Sharp, or quick?', header: `A window of ${FOV} degrees, a screen of ${nf('en', SCREEN)} pixels`, alt: `The same lemon in a window, in finer and finer pieces of glass; one piece stands for about ${PIECE} pixels across. Width of the picture, then pixels in the window / ratio to the screen / MB / seconds at ${NET} Mbit/s: ${listFinesse('en')}. First small view: ${nf('en', FIRST.mb)} MB, ${nf('en', FIRST.s)} s. Constructed example.`, img: 'The whole picture', win: 'pixels in the window', one: 'for 1 screen pixel', verdict: ['too few', 'enough', 'above the screen'], mp: 'million pixels', mb: 'MB', full: 'The whole view, in one block', first: 'A small view first', piece: `one piece = ${PIECE} pixels`, foot: `At ${NET} Mbit/s, 2 bits per pixel: assumptions.` },
    sorte: { l: 'en', title: 'Seven questions, five kinds', header: 'The glass that answers lets the light through', alt: `A column of seven panes. A clear pane with a tick = yes, a dark pane with a cross = no, or it depends. Number of yes out of ${NQ}: ${listSorte('en')}. Table constructed and explained in the text.`, q: { ...QN.en, vite: 'open quickly, modest phone' }, of: `yes out of ${NQ}`, foot: '“It depends” counts as a no. Our own table.' },
    essais: { l: 'en', title: 'The trips that remain', header: `${PEOPLE} interested people, one round of glass each`, alt: `${PEOPLE} flat rounds of glass. Those that stay come to the place, the others are put in a tray. Below, a band of hours in days of ${DAYH} h, ${dur('en', VISMIN)} per visit. People who give up, then visits / hours / days: ${listEssais('en')}. The reader’s assumption, constructed example.`, stay: 'Come to the place', out: 'Gave up', visits: ['visit', 'visits'], days: ['day', 'days'], day: 'day', unit: 'one visit', foot: 'Your assumption, not a result. Constructed example.' },
  },
  ar: {
    cover: { eyebrow: 'مساكن وفنادق ومتاحف ومصانع · 2027', title: ['إنشاء', 'جولة افتراضية'], titleSize: 112, subtitle: ['الصورة تختار بدلاً منك.', 'وهنا تدير رأسك بنفسك.'] },
    plan: { l: 'ar', title: 'الرصاص قبل الزجاج', header: 'القطعة مشهد، ونقطة اللحام وصلة', alt: `مخطط شقة مركّب مثل لوحة زجاج معشّق، قطعة لكل غرفة. المشاهد التي نصل إليها في مكانها، والمشاهد المصوّرة غير الموصولة تنتظر في الأسفل وعليها علامة استفهام. المصوّرة / ما نصل إليه / ما لا طريق إليه: ${listPlan('ar')}. مثال مركّب.`, name: RN.ar, key: ['نصل إليه', 'جانباً', 'لم يُصوَّر'], wait: 'مصوّرة، ولا وصلة تؤدي إليها', none: 'لا قطعة تنتظر جانباً', cnt: ['مشاهد مصوّرة', 'يصل إليها الزائر', 'لا طريق إليها'].map((w) => [w, w]), of: `من ${NV}`, foot: 'الشقة مركّبة للمثال.' },
    verre: { l: 'ar', title: 'الارتفاع الذي نكتبه', header: 'الزاوية نفسها، وارتفاع آخر، وطول آخر', alt: `مثلثان من الزجاج. الزاوية نفسها، وارتفاع حقيقي ${cmAr(TRUEH)}، وارتفاع مكتوب في البرنامج. وفي الأسفل ثلاثة أشرطة بالمقياس نفسه: تجويف من ${cmAr(NICHE)}، وخزانة من ${cmAr(ARM)}، والعرض المقروء. الارتفاع المكتوب، ثم العرض المقروء بالسنتيمتر: ${listVerre('ar')}. مثال مركّب.`, th: 'الارتفاع الحقيقي', wh: 'الارتفاع المكتوب', real: 'التجويف في الحقيقة', arm: 'الخزانة', read: 'التجويف كما قُرئ', cm: 'سم', err: 'مقدار الخطأ', soft: 'يقول البرنامج', truth: 'في المكان', yes: 'تدخل', no: 'لا تدخل', left: 'باقية', miss: 'ناقصة', foot: 'دلالة تقريبية، لا قياس رسمي. مثال مركّب.' },
    finesse: { l: 'ar', title: 'واضحة أم سريعة؟', header: `نافذة من ${FOV} درجة، وشاشة من ${nf('ar', SCREEN)} بكسل`, alt: `الليمونة نفسها في نافذة، بقطع زجاج أدق فأدق؛ والقطعة نحو ${PIECE} بكسل عرضاً. عرض الصورة، ثم البكسلات في النافذة / النسبة إلى الشاشة / الميغابايت / الثواني بسرعة ${NET} ميغابت في الثانية: ${listFinesse('ar')}. المشهد الأول الصغير: ${nf('ar', FIRST.mb)} ميغابايت، ${seAr(FIRST.s)}. مثال مركّب.`, img: 'الصورة كاملة', win: 'بكسل في النافذة', one: 'لكل بكسل من الشاشة', verdict: ['قليل', 'يكفي', 'أكثر من الشاشة'], mp: 'مليون بكسل', mb: 'ميغابايت', full: 'المشهد كله كتلة واحدة', first: 'مشهد صغير أولاً', piece: `القطعة ${PIECE} بكسل`, foot: `${NET} ميغابت في الثانية، وبتّان لكل بكسل: افتراضان.` },
    sorte: { l: 'ar', title: 'سبعة أسئلة وخمسة أنواع', header: 'الزجاج الذي يجيب يدع الضوء يمر', alt: `عمود من سبعة ألواح. اللوح المضيء بعلامة صح يعني نعم، واللوح المعتم بعلامة خطأ يعني لا، أو حسب الحالة. عدد نعم من ${NQ}: ${listSorte('ar')}. جدول مركّب ومشروح في النص.`, q: QN.ar, of: `نعم من ${NQ}`, foot: '«حسب الحالة» تُحسب لا. جدولنا نحن.' },
    essais: { l: 'ar', title: 'الزيارات التي تبقى', header: `${PEOPLE} شخصاً مهتماً، ولكل واحد قرص زجاج`, alt: `${PEOPLE} قرصاً مسطحاً من الزجاج. ما يبقى يأتي إلى المكان، والباقي يوضع في صينية. وفي الأسفل شريط ساعات بأيام من ${DAYH} ساعات، و${dur('ar', VISMIN)} لكل زيارة. عدد من يتخلّون عن الزيارة، ثم الزيارات / الساعات / الأيام: ${listEssais('ar')}. افتراض القارئ، مثال مركّب.`, stay: 'يأتون إلى المكان', out: 'تخلّوا عن الزيارة', day: 'يوم', unit: 'الزيارة', foot: 'افتراضك أنت، لا نتيجة. مثال مركّب.' },
  },
};
export const DRAWN = { ...D0, fr: typo(D0.fr) };
export const words = { hAr, seAr, viAr: (n) => arN(n, 'زيارة', 'زيارة واحدة', 'زيارتان', 'زيارات', 'زيارة'), dyAr: (n) => arN(n, 'يوم', 'يوم واحد', 'يومان', 'أيام', 'يوماً') };
