// Words drawn inside the figures of menuiserie.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one aluminium and PVC joinery workshop:
// "Client A" to "Client E", "Chantier A" to "Chantier E", "Équipe 1" and "Équipe 2", the quote "D-112", the order
// "C-07", the openings "O1" to "O6" and the rack cells "R1-04" to "R1-06" are invented placeholders. The deductions
// (10, 30, 70, 110 and 150 mm), the bar length (6 000 mm), the saw-blade width (4 mm, counted at every cut) and the
// minimum length of an offcut worth keeping (500 mm) are settings invented for the example: every series has its own,
// and none of them is a technical norm or the value of a real series.
// No amount of money and no percentage anywhere.
const iso = (x) => '⁦' + x + '⁩';
export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);
const mFr = (mm) => (mm / 1000).toFixed(2).replace('.', ',');
const mEn = (mm) => (mm / 1000).toFixed(2);

// ── 2. the sliding window: width of the opening (range), height fixed (constructed) ──
export const W_MIN = 1000;
export const W_MAX = 2400;
export const W_STEP = 100;
export const W_DEF = 1600;
export const HT = 1200;
export const WV = Array.from({ length: (W_MAX - W_MIN) / W_STEP + 1 }, (_, i) => W_MIN + i * W_STEP);
// [key, quantity, base dimension, divided by the two sashes, deduction in mm]; the last two rows are the glass
export const RULES = [['dormH', 2, 'L', false, 10], ['dormV', 2, 'H', false, 10], ['ouvH', 4, 'L', true, 30], ['ouvV', 4, 'H', false, 70], ['vitL', 2, 'L', true, 110], ['vitH', 2, 'H', false, 150]];
export const pieceLen = ([, , dim, half, ded], L) => (dim === 'L' ? (half ? L / 2 : L) : HT) - ded;
export const lens = (L) => Object.fromEntries(RULES.map((r) => [r[0], pieceLen(r, L)]));
export const profileTotal = (L) => RULES.slice(0, 4).reduce((a, r) => a + r[1] * pieceLen(r, L), 0);
const ruleTxt = ([, , dim, half, ded]) => `${dim}${half ? ' ÷ 2' : ''} − ${ded}`;
export const RULE_TXT = RULES.map(ruleTxt);

// ── 3. the dormant cuts of four frames of order C-07, on bars of 6 000 mm (constructed) ──
export const BAR = 6000;
export const KERF = 4;
export const KEEP_MIN = 500;
// dormant pieces of frames 1 to 4: [width piece, height piece] (2 of each per frame)
export const FRAMES = [[1590, 1190], [1190, 1390], [790, 1190], [590, 590]];
export const CUTS = FRAMES.flatMap(([w, h], i) => [[i, w], [i, w], [i, h], [i, h]]);
export const D_OPT = ['chassis', 'commande'];
export const D_DEF = 'chassis';
export const BARS = {
  chassis: FRAMES.map((_, i) => CUTS.filter(([f]) => f === i)),
  commande: [
    [[0, 1590], [0, 1590], [1, 1390], [1, 1390]],
    [[0, 1190], [0, 1190], [1, 1190], [1, 1190], [2, 1190]],
    [[2, 1190], [2, 790], [2, 790], [3, 590], [3, 590], [3, 590], [3, 590]],
  ],
};
export const RACK = ['R1-04', 'R1-05', 'R1-06'];
export const usedOn = (bar) => bar.reduce((a, [, p]) => a + p + KERF, 0);
export const offcut = (bar) => BAR - usedOn(bar);
export function summary(opt) {
  const bars = BARS[opt]; const offs = bars.map(offcut);
  let r = 0; const cells = offs.map((o) => (o >= KEEP_MIN ? RACK[r++] : null));
  const kept = offs.filter((o) => o >= KEEP_MIN); const lost = offs.filter((o) => o < KEEP_MIN);
  return { bars: bars.length, cuts: bars.reduce((a, b) => a + b.length, 0), offs, cells, kept, lost, total: offs.reduce((a, b) => a + b, 0) };
}

// ── 4. the workshop stages of frame 3 of order C-07 ──
export const S_KEYS = ['coupe', 'usinage', 'assemblage', 'vitrage', 'controle', 'emballage'];
export const S_ON = ['coupe', 'usinage', 'assemblage'];
export const S_TIME = ['08:10', '09:25', '11:40', '14:05', '15:30', '16:00'];
const outOfOrder = (st) => { const k = S_KEYS.findIndex((x, i) => st[x] && S_KEYS.slice(0, i).some((y) => !st[y])); if (k < 0) return null; return [k, S_KEYS.findIndex((y) => !st[y])]; };

// ── 5. the fitting week: slots 0 to 9 are Sunday to Thursday, 08:00 and 13:00 (constructed) ──
// [team, site, first slot, last slot]; 'moved' is the block that the conflict check moves
export const PLAN = [[0, 'A', 0, 1], [0, 'B', 2, 4], [0, 'D', 6, 7], [0, 'B', 8, 8], [1, 'D', 0, 1], [1, 'A', 8, 9]];
export const CONFLICT = [1, 'B', 2, 2];
export const MOVED = [1, 'C', 2, 3];

export const CONTROLS = {
  fr: {
    coulissant: { label: 'Largeur du tableau', format: (v) => `${fmt(v)} mm`,
      say(v) {
        const l = lens(v);
        return `Tableau de ${fmt(v)} × ${fmt(HT)} mm, coulissant à deux vantaux. Dormant : 2 traverses de ${fmt(l.dormH)} mm (L − 10) et 2 montants de ${fmt(l.dormV)} mm (H − 10). Ouvrants : 4 traverses de ${fmt(l.ouvH)} mm (L ÷ 2 − 30) et 4 montants de ${fmt(l.ouvV)} mm (H − 70). Vitrage : 2 vitrages de ${fmt(l.vitL)} × ${fmt(l.vitH)} mm (L ÷ 2 − 110 et H − 150). En tout, ${mFr(profileTotal(v))} m de profilés. Ces déductions sont des réglages de l’exemple : chaque série a les siens, et l’atelier les saisit. Exemple construit.`;
      } },
    debit: { label: 'Commande C-07 · 16 coupes', options: ['Châssis par châssis', 'Toute la commande'],
      say(v) {
        const s = summary(v); const kept = s.kept.map((o) => `${fmt(o)} mm`); const lost = s.lost.map((o) => `${fmt(o)} mm`);
        const how = v === 'chassis' ? 'Châssis par châssis : chaque châssis est coupé dans sa propre barre.' : 'Toute la commande : les mêmes 16 coupes sont regroupées sur le moins de barres possible.';
        return `${how} ${s.bars} barres de ${fmt(BAR)} mm pour ${s.cuts} coupes. ${s.kept.length} chute${s.kept.length > 1 ? 's' : ''} gardée${s.kept.length > 1 ? 's' : ''} au rack (${listFr(kept)}) et ${s.lost.length} perdue${s.lost.length > 1 ? 's' : ''} (${listFr(lost)}), soit ${fmt(s.total)} mm de chutes en tout. Le trait de scie de ${KERF} mm est compté à chaque coupe ; une chute est gardée à partir de ${KEEP_MIN} mm. Barre, trait de scie et minimum sont des réglages de l’exemple. Exemple construit.`;
      } },
    etapes: { label: 'Châssis 3 · commande C-07', options: ['Coupé', 'Usiné', 'Assemblé', 'Vitré', 'Contrôlé', 'Emballé'],
      say(st) {
        const names = ['coupé', 'usiné', 'assemblé', 'vitré', 'contrôlé', 'emballé'];
        const n = S_KEYS.filter((k) => st[k]).length; const miss = S_KEYS.map((k, i) => (st[k] ? null : `« ${names[i]} »`)).filter(Boolean);
        const o = outOfOrder(st);
        const order = o ? ` L’étape « ${names[o[0]]} » est validée avant « ${names[o[1]]} » : le logiciel le signale au chef d’atelier.` : '';
        const head = n === 6 ? 'Châssis 3 de la commande C-07 : 6 étapes sur 6. Prêt à poser : oui. Le bureau le voit dans les châssis prêts et peut planifier sa pose.' : `Châssis 3 de la commande C-07 : ${n} étape${n > 1 ? 's' : ''} sur 6. Prêt à poser : non. Il reste ${listFr(miss)}.`;
        return `${head}${order} Les six étapes sont celles de l’exemple ; chaque atelier fixe les siennes. Exemple construit : châssis, commande et heures inventés.`;
      } },
  },
  en: {
    coulissant: { label: 'Width of the opening', format: (v) => `${fmt(v)} mm`,
      say(v) {
        const l = lens(v);
        return `Opening of ${fmt(v)} × ${fmt(HT)} mm, two-sash sliding window. Frame: 2 horizontal pieces of ${fmt(l.dormH)} mm (L − 10) and 2 vertical pieces of ${fmt(l.dormV)} mm (H − 10). Sashes: 4 horizontal pieces of ${fmt(l.ouvH)} mm (L ÷ 2 − 30) and 4 vertical pieces of ${fmt(l.ouvV)} mm (H − 70). Glass: 2 panes of ${fmt(l.vitL)} × ${fmt(l.vitH)} mm (L ÷ 2 − 110 and H − 150). In all, ${mEn(profileTotal(v))} m of profiles. These deductions are settings for the example: every series has its own, and the workshop enters them. Constructed example.`;
      } },
    debit: { label: 'Order C-07 · 16 cuts', options: ['Frame by frame', 'Whole order'],
      say(v) {
        const s = summary(v); const kept = s.kept.map((o) => `${fmt(o)} mm`); const lost = s.lost.map((o) => `${fmt(o)} mm`);
        const how = v === 'chassis' ? 'Frame by frame: each frame is cut from its own bar.' : 'Whole order: the same 16 cuts are grouped on as few bars as possible.';
        return `${how} ${s.bars} bars of ${fmt(BAR)} mm for ${s.cuts} cuts. ${s.kept.length} offcut${s.kept.length > 1 ? 's' : ''} kept in the rack (${listEn(kept)}) and ${s.lost.length} lost (${listEn(lost)}), that is ${fmt(s.total)} mm of offcuts in all. The ${KERF} mm saw blade is counted at every cut; an offcut is kept from ${KEEP_MIN} mm. Bar, blade and minimum are settings for the example. Constructed example.`;
      } },
    etapes: { label: 'Frame 3 · order C-07', options: ['Cut', 'Machined', 'Assembled', 'Glazed', 'Checked', 'Packed'],
      say(st) {
        const names = ['cut', 'machined', 'assembled', 'glazed', 'checked', 'packed'];
        const n = S_KEYS.filter((k) => st[k]).length; const miss = S_KEYS.map((k, i) => (st[k] ? null : `“${names[i]}”`)).filter(Boolean);
        const o = outOfOrder(st);
        const order = o ? ` The “${names[o[0]]}” stage is confirmed before “${names[o[1]]}”: the software flags it to the workshop manager.` : '';
        const head = n === 6 ? 'Frame 3 of order C-07: 6 stages of 6. Ready to fit: yes. The office sees it among the frames ready and can schedule its fitting.' : `Frame 3 of order C-07: ${n} stage${n === 1 ? '' : 's'} of 6. Ready to fit: no. Still to do: ${listEn(miss)}.`;
        return `${head}${order} The six stages are those of the example; each workshop sets its own. Constructed example: frame, order and times invented.`;
      } },
  },
  ar: {
    coulissant: { label: 'عرض الفتحة', format: (v) => `${iso(fmt(v))} مم`,
      say(v) {
        const l = lens(v); const n = (x) => iso(fmt(x));
        return `فتحة ${iso(`${fmt(v)} × ${fmt(HT)}`)} مم، نافذة منزلقة بدرفتين. الإطار الثابت: قطعتان أفقيتان طول كل منهما ${n(l.dormH)} مم (${iso('L − 10')})، وقطعتان عموديتان طول كل منهما ${n(l.dormV)} مم (${iso('H − 10')}). الدرفتان: أربع قطع أفقية طول كل منها ${n(l.ouvH)} مم (${iso('L ÷ 2 − 30')})، وأربع قطع عمودية طول كل منها ${n(l.ouvV)} مم (${iso('H − 70')}). الزجاج: لوحان مقاس كل منهما ${iso(`${fmt(l.vitL)} × ${fmt(l.vitH)}`)} مم (${iso('L ÷ 2 − 110')} و${iso('H − 150')}). المجموع ${iso(mEn(profileTotal(v)))} م من البروفيلات. هذه الخصومات إعدادات للمثال: لكل سلسلة إعداداتها، والورشة هي التي تُدخلها. مثال مركّب.`;
      } },
    debit: { label: `الطلبية ${iso('C-07')} · ${iso(16)} قطعة`, options: ['إطاراً بإطار', 'الطلبية كاملة'],
      say(v) {
        const s = summary(v); const kept = s.kept.map((o) => `${iso(fmt(o))} مم`); const lost = s.lost.map((o) => `${iso(fmt(o))} مم`);
        const how = v === 'chassis' ? 'إطاراً بإطار: كل إطار يُقطَع من قضيب خاص به.' : `الطلبية كاملة: القطع الـ${iso(16)} نفسها تُجمَع على أقل عدد ممكن من القضبان.`;
        return `${how} القضبان المستعملة ${iso(s.bars)}، طول كل منها ${iso(fmt(BAR))} مم، لـ${iso(s.cuts)} قطعة. البقايا المحفوظة في الرفّ ${iso(s.kept.length)} (${listAr(kept)})، والبقايا الضائعة ${iso(s.lost.length)} (${listAr(lost)})، أي ${iso(fmt(s.total))} مم من البقايا في المجموع. سُمك شفرة المنشار ${iso(KERF)} مم محسوب عند كل قطع؛ وتُحفظ البقية ابتداءً من ${iso(KEEP_MIN)} مم. طول القضيب وسُمك الشفرة والحدّ الأدنى إعدادات للمثال. مثال مركّب.`;
      } },
    etapes: { label: `الإطار ${iso(3)} · الطلبية ${iso('C-07')}`, options: ['القطع', 'التشغيل', 'التجميع', 'التزجيج', 'المراقبة', 'التغليف'],
      say(st) {
        const names = ['القطع', 'التشغيل', 'التجميع', 'التزجيج', 'المراقبة', 'التغليف'];
        const n = S_KEYS.filter((k) => st[k]).length; const miss = S_KEYS.map((k, i) => (st[k] ? null : `«${names[i]}»`)).filter(Boolean);
        const o = outOfOrder(st);
        const order = o ? ` مرحلة «${names[o[0]]}» مؤكَّدة قبل مرحلة «${names[o[1]]}»: والبرنامج يُنبّه رئيس الورشة إلى ذلك.` : '';
        const head = n === 6 ? `الإطار ${iso(3)} من الطلبية ${iso('C-07')}: ${iso('6 / 6')} مراحل. جاهز للتركيب: نعم. يراه المكتب ضمن الإطارات الجاهزة ويمكنه برمجة تركيبه.` : `الإطار ${iso(3)} من الطلبية ${iso('C-07')}: المراحل المنجزة ${iso(`${n} / 6`)}. جاهز للتركيب: لا. يبقى: ${listAr(miss)}.`;
        return `${head}${order} المراحل الست هي مراحل المثال؛ ولكل ورشة مراحلها. مثال مركّب: الإطار والطلبية والساعات مخترَعة.`;
      } },
  },
};

// alt texts that carry numbers are built from the data, so the words always match the drawing
const coulAltFr = () => { const l = lens(W_DEF); return `Un coulissant à deux vantaux construit pour l’exemple, dessiné depuis la largeur du tableau L, réglable de ${fmt(W_MIN)} à ${fmt(W_MAX)} mm, avec une hauteur H fixe de ${fmt(HT)} mm : le dormant, les deux vantaux, leurs flèches de coulissement et les cotes. Dessous, la fiche de débit avec les règles de l’exemple : dormant, 2 traverses de L − 10 et 2 montants de H − 10 ; ouvrants, 4 traverses de L ÷ 2 − 30 et 4 montants de H − 70 ; 2 vitrages de L ÷ 2 − 110 par H − 150. Pour un tableau de ${fmt(W_DEF)} mm : traverses de dormant ${fmt(l.dormH)} mm, montants de dormant ${fmt(l.dormV)} mm, traverses d’ouvrant ${fmt(l.ouvH)} mm, montants d’ouvrant ${fmt(l.ouvV)} mm, vitrages ${fmt(l.vitL)} × ${fmt(l.vitH)} mm, ${mFr(profileTotal(W_DEF))} m de profilés. Réglages de l’exemple : chaque série a les siens.`; };
const coulAltEn = () => { const l = lens(W_DEF); return `A two-sash sliding window constructed for the example, drawn from the width of the opening L, adjustable from ${fmt(W_MIN)} to ${fmt(W_MAX)} mm, with a fixed height H of ${fmt(HT)} mm: the frame, the two sashes, their sliding arrows and the dimensions. Below, the cutting sheet with the example’s rules: frame, 2 horizontal pieces of L − 10 and 2 vertical pieces of H − 10; sashes, 4 horizontal pieces of L ÷ 2 − 30 and 4 vertical pieces of H − 70; 2 glass panes of L ÷ 2 − 110 by H − 150. For an opening of ${fmt(W_DEF)} mm: frame horizontals ${fmt(l.dormH)} mm, frame verticals ${fmt(l.dormV)} mm, sash horizontals ${fmt(l.ouvH)} mm, sash verticals ${fmt(l.ouvV)} mm, glass ${fmt(l.vitL)} × ${fmt(l.vitH)} mm, ${mEn(profileTotal(W_DEF))} m of profiles. Settings for the example: every series has its own.`; };
const coulAltAr = () => { const l = lens(W_DEF); const n = (x) => iso(fmt(x)); return `نافذة منزلقة بدرفتين مركّبة للمثال، مرسومة انطلاقاً من عرض الفتحة ${iso('L')}، القابل للتعديل من ${n(W_MIN)} إلى ${n(W_MAX)} مم، بارتفاع ${iso('H')} ثابت قدره ${n(HT)} مم: الإطار الثابت، والدرفتان، وأسهم الانزلاق، والمقاسات. وتحتها ورقة التقطيع بقواعد المثال: الإطار الثابت، قطعتان أفقيتان ${iso('L − 10')} وقطعتان عموديتان ${iso('H − 10')}؛ والدرفتان، أربع قطع أفقية ${iso('L ÷ 2 − 30')} وأربع قطع عمودية ${iso('H − 70')}؛ ولوحا زجاج ${iso('L ÷ 2 − 110')} في ${iso('H − 150')}. لفتحة عرضها ${n(W_DEF)} مم: القطع الأفقية للإطار الثابت ${n(l.dormH)} مم، والعمودية ${n(l.dormV)} مم، والقطع الأفقية للدرفتين ${n(l.ouvH)} مم، والعمودية ${n(l.ouvV)} مم، والزجاج ${iso(`${fmt(l.vitL)} × ${fmt(l.vitH)}`)} مم، و${iso(mEn(profileTotal(W_DEF)))} م من البروفيلات. إعدادات للمثال: لكل سلسلة إعداداتها.`; };
const debAlt = (lang) => {
  const a = summary('chassis'); const b = summary('commande');
  if (lang === 'fr') return `Les seize coupes de dormant de quatre châssis de la commande C-07, construits pour l’exemple (châssis 1 : 1 590 × 1 190 mm, châssis 2 : 1 190 × 1 390, châssis 3 : 790 × 1 190, châssis 4 : 590 × 590, deux coupes de chaque cote), placées sur des barres de ${fmt(BAR)} mm, avec un trait de scie de ${KERF} mm compté à chaque coupe. Châssis par châssis : ${a.bars} barres, chutes de ${listFr(a.offs.map(fmt))} mm, dont ${a.kept.length} gardées au rack et ${a.lost.length} perdue, ${fmt(a.total)} mm de chutes. Toute la commande : ${b.bars} barres, chutes de ${listFr(b.offs.map(fmt))} mm, dont ${b.kept.length} gardée au rack (case R1-04) et ${b.lost.length} perdues, ${fmt(b.total)} mm de chutes. Une chute est gardée à partir de ${KEEP_MIN} mm. Réglages de l’exemple : barre, trait de scie et minimum ; exemple construit.`;
  if (lang === 'en') return `The sixteen frame cuts of four frames of order C-07, constructed for the example (frame 1: 1 590 × 1 190 mm, frame 2: 1 190 × 1 390, frame 3: 790 × 1 190, frame 4: 590 × 590, two cuts of each dimension), placed on bars of ${fmt(BAR)} mm, with a ${KERF} mm saw blade counted at every cut. Frame by frame: ${a.bars} bars, offcuts of ${listEn(a.offs.map(fmt))} mm, of which ${a.kept.length} kept in the rack and ${a.lost.length} lost, ${fmt(a.total)} mm of offcuts. Whole order: ${b.bars} bars, offcuts of ${listEn(b.offs.map(fmt))} mm, of which ${b.kept.length} kept in the rack (cell R1-04) and ${b.lost.length} lost, ${fmt(b.total)} mm of offcuts. An offcut is kept from ${KEEP_MIN} mm. Settings for the example: bar, blade and minimum; constructed example.`;
  const n = (x) => iso(fmt(x));
  return `القطع الست عشرة للإطارات الثابتة لأربعة إطارات من الطلبية ${iso('C-07')}، مركّبة للمثال (الإطار ${iso(1)}: ${iso('1 590 × 1 190')} مم، والإطار ${iso(2)}: ${iso('1 190 × 1 390')}، والإطار ${iso(3)}: ${iso('790 × 1 190')}، والإطار ${iso(4)}: ${iso('590 × 590')}، قطعتان لكل مقاس)، موزّعة على قضبان طولها ${n(BAR)} مم، مع احتساب سُمك شفرة المنشار ${n(KERF)} مم عند كل قطع. إطاراً بإطار: ${n(a.bars)} قضبان، والبقايا ${listAr(a.offs.map(n))} مم، منها ${n(a.kept.length)} محفوظة في الرفّ وواحدة ضائعة، أي ${n(a.total)} مم من البقايا. الطلبية كاملة: ${n(b.bars)} قضبان، والبقايا ${listAr(b.offs.map(n))} مم، منها واحدة محفوظة في الرفّ (الخانة ${iso('R1-04')}) واثنتان ضائعتان، أي ${n(b.total)} مم من البقايا. وتُحفظ البقية ابتداءً من ${n(KEEP_MIN)} مم. إعدادات للمثال: طول القضيب وسُمك الشفرة والحدّ الأدنى؛ مثال مركّب.`;
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Menuiserie aluminium et PVC · Algérie · 2027', title: ['Logiciel menuiserie', 'aluminium et PVC'], titleSize: 56, subtitle: ['Le relevé, le devis par châssis, le débit des barres,', 'le vitrage, l’atelier et la pose, au même endroit'], frameTitle: 'Ouverture O1', frameLines: ['Coulissant', '2 vantaux', '1 600 × 1 200'], barsTitle: 'Débit · commande C-07', barsLine: '3 barres · 16 coupes', keepLine: 'Chute gardée : 842 mm' },
    releve: {
      title: 'Du relevé au devis accepté', ts: 44,
      alt: 'À gauche, le téléphone du métreur : le relevé de l’ouverture O2 chez Client A, saisi sans réseau et gardé sur le téléphone, puis envoyé à 10:42. Type : un vantail avec imposte fixe ; largeur 800 mm ; hauteur 1 600 mm ; imposte fixe 400 mm ; ouverture à droite ; appui : oui ; deux photos. À droite, le devis D-112 construit ouverture par ouverture, chaque ligne avec son dessin : O1, coulissant 2 vantaux, 1 600 × 1 200 mm, moustiquaire et 2 poignées ; O2, un vantail et imposte fixe, 800 × 1 600 mm, appui, poignée et 3 paumelles ; O3, porte-fenêtre 2 vantaux, seuil et poignée à clé, 1 400 × 2 150 mm en version 1, puis 1 200 × 2 150 mm en version 2 après l’appel du client. La version 2 est acceptée par Client A le 06/03. Exemple construit : client, ouvertures, cotes et dates inventés.',
      header: 'Relevé, devis, versions · exemple construit',
      lead: 'Chaque ligne du devis est un châssis, tiré du relevé.',
      phoneTitle: 'Relevé · O2 · Client A',
      offline: 'Hors ligne : gardé', sent: 'Envoyé · 10:42',
      fields: [['Type', '1 vantail + imposte'], ['Largeur', '800 mm'], ['Hauteur', '1 600 mm'], ['Imposte fixe', '400 mm'], ['Ouverture', 'à droite'], ['Appui', 'oui'], ['Photos', '2 photos']],
      quoteTitle: 'Devis D-112 · Client A',
      tabs: ['V1 · 03/03', 'V2 · 05/03'],
      lines: [['O1 · Coulissant 2 vantaux', '1 600 × 1 200 mm', 'moustiquaire · 2 poignées'], ['O2 · 1 vantail + imposte', '800 × 1 600 mm', 'appui · poignée · 3 paumelles'], ['O3 · Porte-fenêtre 2 vantaux', '1 400 × 2 150 mm', 'seuil · poignée à clé']],
      changed: '1 200 × 2 150 mm', was: 'V1 : 1 400',
      accepted: 'V2 acceptée · Client A · 06/03',
      notes: ['De V1 à V2 : O3, largeur 1 400 → 1 200 mm', 'L’imposte et la poignée sont dans leur ligne', 'La commande part de la V2, et de nulle autre'],
      line1: 'Une cote saisie une fois, là où elle est prise.', note: 'Exemple construit : client, ouvertures, cotes et dates inventés.',
    },
    coulissant: {
      title: 'Une largeur, toutes les coupes', ts: 44,
      alt: coulAltFr(),
      header: 'Faites varier la largeur · exemple construit',
      lead: 'Chaque longueur est une cote moins une déduction réglée par l’atelier.',
      drawTitle: 'Coulissant 2 vantaux · H = 1 200 mm',
      tableau: (v) => `Tableau : L = ${fmt(v)} mm`, dorm: (v) => `${fmt(v)} mm`,
      boxTitle: 'Réglages de l’exemple', box: 'Déductions en mm, hauteur fixe ; chaque série a les siennes.',
      sheetTitle: (v) => `Fiche de débit · L = ${fmt(v)} mm`,
      cols: ['Pièce', 'Qté', 'Règle', 'Longueur'],
      pieces: ['Dormant · traverse', 'Dormant · montant', 'Ouvrant · traverse', 'Ouvrant · montant', 'Vitrage · largeur', 'Vitrage · hauteur'],
      rules: RULE_TXT, qty: (q) => `× ${q}`, mm: (x) => `${fmt(x)} mm`,
      total: (v) => `Profilés : ${mFr(profileTotal(v))} m`, glass: (v) => { const l = lens(v); return `Vitrage : 2 × ${fmt(l.vitL)} × ${fmt(l.vitH)} mm`; },
      line1: 'Le calcul est écrit à côté de chaque longueur.', note: 'Exemple construit : déductions inventées ; chaque série a les siennes.',
    },
    debit: {
      title: 'Les mêmes coupes, moins de barres', ts: 44,
      alt: debAlt('fr'),
      header: 'Choisissez une façon de couper · exemple construit',
      lead: { chassis: 'Châssis par châssis : une barre neuve pour chaque châssis.', commande: 'Toute la commande : les coupes de quatre châssis partagent les barres.' },
      boardTitle: '16 coupes de dormant · barres de 6 000 mm',
      legend: ['Châssis 1 · 1 590 × 1 190', 'Châssis 2 · 1 190 × 1 390', 'Châssis 3 · 790 × 1 190', 'Châssis 4 · 590 × 590'],
      bar: (k) => `Barre ${k}`, unused: 'barre non utilisée', num: (x) => fmt(x),
      kept: (o, cell) => `Chute ${fmt(o)} mm → rack ${cell}`, lost: (o) => `Chute ${fmt(o)} mm · perdue`,
      counts: ['barres', 'coupes', 'chutes au rack', 'mm de chutes'],
      same: 'Mêmes 16 coupes · trait de scie de 4 mm compté à chaque coupe',
      line1: 'Couper la commande ensemble : une barre de moins.', note: 'Réglages de l’exemple : barre, trait de scie, minimum de 500 mm.',
    },
    etapes: {
      title: 'Un châssis, six étapes', ts: 44,
      alt: 'Le châssis 3 de la commande C-07, une fenêtre d’un vantail de 800 × 1 200 mm construite pour l’exemple, suivi dans l’atelier par six étapes : coupé à 08:10, usiné à 09:25, assemblé à 11:40, vitré à 14:05, contrôlé à 15:30, emballé à 16:00. En haut, les six postes ; au milieu, le châssis qui se construit (les quatre pièces coupées, les usinages, l’assemblage, le vitrage, le contrôle, l’étiquette avec son QR) ; à droite, l’étiquette du châssis (châssis 3, commande C-07, Client E, 800 × 1 200 mm), le compte des étapes faites sur 6 et la réponse : prêt à poser seulement quand les six sont faites. Au départ, 3 étapes sur 6 : coupé, usiné, assemblé ; le châssis n’est pas prêt à poser. Exemple construit : châssis, commande et heures inventés.',
      header: 'Cochez les étapes faites · exemple construit',
      lead: 'Chaque poste scanne l’étiquette et valide son étape.',
      stages: ['Coupé', 'Usiné', 'Assemblé', 'Vitré', 'Contrôlé', 'Emballé'],
      todo: 'à faire', times: S_TIME,
      stock: 'Barres en stock', ok: 'OK',
      labelTitle: 'Étiquette', labelLines: ['Châssis 3', 'Commande C-07', 'Client E', '800 × 1 200 mm'],
      done: (n) => `${n} / 6`,
      go: 'Prêt à poser : oui', stop: 'Prêt à poser : non',
      line1: 'Un châssis prêt, c’est six étapes validées.', note: 'Exemple construit : les six étapes sont celles de l’exemple.',
    },
    pose: {
      title: 'Une semaine de pose, sans doublon', ts: 44,
      alt: 'Le planning de pose d’une semaine construite pour l’exemple, du dimanche au jeudi, à 08:00 et à 13:00, pour deux équipes et quatre chantiers : A (Client A, 3 châssis), B (Client B, 9 châssis et 3 moustiquaires), C (Client C, 4 châssis prêts depuis jeudi), D (Client D, 5 châssis). Lundi à 08:00, l’Équipe 1 et l’Équipe 2 étaient prévues toutes les deux au Chantier B, alors qu’une seule équipe y était demandée, et aucune pose n’était prévue pour le Chantier C. Le logiciel le signale au moment de la saisie et propose l’Équipe 2 au Chantier C le lundi ; le bureau accepte. En bas, le rapport de pose du Chantier B, mardi : 9 châssis posés sur 9, 0 moustiquaire sur 3, 6 photos, signature de Client B ; les trois moustiquaires deviennent trois réserves, planifiées jeudi à 08:00 pour l’Équipe 1, et le chantier n’est pas clôturé tant qu’elles sont ouvertes. Exemple construit : équipes, chantiers et jours inventés.',
      header: 'Deux équipes, quatre chantiers · exemple construit',
      lead: 'Le conflit se voit à la saisie, pas le lundi matin sur le chantier.',
      gridTitle: 'Planning de pose · dimanche → jeudi',
      days: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.'], hours: ['08:00', '13:00'],
      teams: ['Équipe 1', 'Équipe 2'],
      sites: [['A', 'Client A · 3 châssis'], ['B', 'Client B · 9 châssis'], ['C', 'Client C · 4 prêts'], ['D', 'Client D · 5 châssis']],
      alerts: ['Lun. 08:00 : 2 équipes au Chantier B, 1 demandée', 'Chantier C : 4 châssis prêts, aucune pose prévue'],
      propose: 'Proposé : Équipe 2 au Chantier C, lundi', fixed: 'Accepté : Équipe 2 au Chantier C, lundi',
      reportTitle: 'Rapport de pose · B · mardi',
      report: [['Châssis posés', '9 / 9'], ['Moustiquaires', '0 / 3'], ['Photos', '6'], ['Signature', 'Client B']],
      snagTitle: 'Réserves · Chantier B',
      snags: ['Moustiquaire · O4', 'Moustiquaire · O5', 'Moustiquaire · O6'],
      open: 'ouverte', planned: 'planifiée',
      snagWhen: 'Jeu. 08:00 · Équipe 1', snagClose: 'Chantier non clôturé : 3 ouvertes',
      line1: 'Ce qui reste à poser reste sur la liste.', note: 'Exemple construit : équipes, chantiers et jours inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Aluminium and PVC joinery · Algeria · 2027', title: ['Joinery software,', 'aluminium and PVC'], titleSize: 56, subtitle: ['The measurement, the quote per frame, bar cutting,', 'glass, the workshop and fitting, in one place'], frameTitle: 'Opening O1', frameLines: ['Sliding', '2 sashes', '1 600 × 1 200'], barsTitle: 'Cutting · order C-07', barsLine: '3 bars · 16 cuts', keepLine: 'Offcut kept: 842 mm' },
    releve: {
      title: 'From measurement to accepted quote', ts: 44,
      alt: 'On the left, the measurer’s phone: the measurement of opening O2 at Client A, entered with no network and kept on the phone, then sent at 10:42. Type: one sash with a fixed fanlight; width 800 mm; height 1 600 mm; fixed fanlight 400 mm; opening to the right; sill: yes; two photos. On the right, quote D-112 built opening by opening, each line with its drawing: O1, two-sash sliding window, 1 600 × 1 200 mm, mosquito screen and 2 handles; O2, one sash and fixed fanlight, 800 × 1 600 mm, sill, handle and 3 hinges; O3, two-leaf French window, threshold and key handle, 1 400 × 2 150 mm in version 1, then 1 200 × 2 150 mm in version 2 after the client’s call. Version 2 is accepted by Client A on 06/03. Constructed example: client, openings, dimensions and dates invented.',
      header: 'Measurement, quote, versions · constructed example',
      lead: 'Each line of the quote is a frame, taken from the measurement.',
      phoneTitle: 'Measure · O2 · Client A',
      offline: 'Offline: kept', sent: 'Sent · 10:42',
      fields: [['Type', '1 sash + fanlight'], ['Width', '800 mm'], ['Height', '1 600 mm'], ['Fixed fanlight', '400 mm'], ['Opening', 'to the right'], ['Sill', 'yes'], ['Photos', '2 photos']],
      quoteTitle: 'Quote D-112 · Client A',
      tabs: ['V1 · 03/03', 'V2 · 05/03'],
      lines: [['O1 · Sliding, 2 sashes', '1 600 × 1 200 mm', 'mosquito screen · 2 handles'], ['O2 · 1 sash + fanlight', '800 × 1 600 mm', 'sill · handle · 3 hinges'], ['O3 · French window, 2 leaves', '1 400 × 2 150 mm', 'threshold · key handle']],
      changed: '1 200 × 2 150 mm', was: 'V1: 1 400',
      accepted: 'V2 accepted · Client A · 06/03',
      notes: ['From V1 to V2: O3, width 1 400 → 1 200 mm', 'The fanlight and the handle are in their line', 'The order starts from V2, and from no other'],
      line1: 'A dimension entered once, where it is taken.', note: 'Constructed example: client, openings, dimensions and dates invented.',
    },
    coulissant: {
      title: 'One width, every cut', ts: 44,
      alt: coulAltEn(),
      header: 'Change the width · constructed example',
      lead: 'Each length is a dimension minus a deduction the workshop sets.',
      drawTitle: 'Sliding, 2 sashes · H = 1 200 mm',
      tableau: (v) => `Opening: L = ${fmt(v)} mm`, dorm: (v) => `${fmt(v)} mm`,
      boxTitle: 'Example settings', box: 'Deductions in mm, fixed height; every series has its own.',
      sheetTitle: (v) => `Cutting sheet · L = ${fmt(v)} mm`,
      cols: ['Piece', 'Qty', 'Rule', 'Length'],
      pieces: ['Frame · horizontal', 'Frame · vertical', 'Sash · horizontal', 'Sash · vertical', 'Glass · width', 'Glass · height'],
      rules: RULE_TXT, qty: (q) => `× ${q}`, mm: (x) => `${fmt(x)} mm`,
      total: (v) => `Profiles: ${mEn(profileTotal(v))} m`, glass: (v) => { const l = lens(v); return `Glass: 2 × ${fmt(l.vitL)} × ${fmt(l.vitH)} mm`; },
      line1: 'The calculation is written next to each length.', note: 'Constructed example: deductions invented; every series has its own.',
    },
    debit: {
      title: 'The same cuts, fewer bars', ts: 44,
      alt: debAlt('en'),
      header: 'Choose a way to cut · constructed example',
      lead: { chassis: 'Frame by frame: a new bar for each frame.', commande: 'Whole order: the cuts of four frames share the bars.' },
      boardTitle: '16 frame cuts · bars of 6 000 mm',
      legend: ['Frame 1 · 1 590 × 1 190', 'Frame 2 · 1 190 × 1 390', 'Frame 3 · 790 × 1 190', 'Frame 4 · 590 × 590'],
      bar: (k) => `Bar ${k}`, unused: 'bar not used', num: (x) => fmt(x),
      kept: (o, cell) => `Offcut ${fmt(o)} mm → rack ${cell}`, lost: (o) => `Offcut ${fmt(o)} mm · lost`,
      counts: ['bars', 'cuts', 'offcuts kept', 'mm of offcuts'],
      same: 'Same 16 cuts · 4 mm saw blade counted at every cut',
      line1: 'Cut the order together: one bar fewer.', note: 'Constructed example: bar, blade and 500 mm minimum set for the example.',
    },
    etapes: {
      title: 'One frame, six stages', ts: 44,
      alt: 'Frame 3 of order C-07, a one-sash window of 800 × 1 200 mm constructed for the example, followed through the workshop in six stages: cut at 08:10, machined at 09:25, assembled at 11:40, glazed at 14:05, checked at 15:30, packed at 16:00. At the top, the six stations; in the middle, the frame being built (the four cut pieces, the machining, the assembly, the glass, the check, the label with its QR code); on the right, the frame’s label (frame 3, order C-07, Client E, 800 × 1 200 mm), the count of stages done out of 6 and the answer: ready to fit only when all six are done. At the start, 3 stages of 6: cut, machined, assembled; the frame is not ready to fit. Constructed example: frame, order and times invented.',
      header: 'Tick the stages done · constructed example',
      lead: 'Each station scans the label and confirms its stage.',
      stages: ['Cut', 'Machined', 'Assembled', 'Glazed', 'Checked', 'Packed'],
      todo: 'to do', times: S_TIME,
      stock: 'Bars in stock', ok: 'OK',
      labelTitle: 'Label', labelLines: ['Frame 3', 'Order C-07', 'Client E', '800 × 1 200 mm'],
      done: (n) => `${n} / 6`,
      go: 'Ready to fit: yes', stop: 'Ready to fit: no',
      line1: 'A frame is ready when six stages are confirmed.', note: 'Constructed example: the six stages are those of the example.',
    },
    pose: {
      title: 'A fitting week, no double booking', ts: 44,
      alt: 'The fitting schedule of a week constructed for the example, Sunday to Thursday, at 08:00 and 13:00, for two teams and four sites: A (Client A, 3 frames), B (Client B, 9 frames and 3 mosquito screens), C (Client C, 4 frames ready since Thursday), D (Client D, 5 frames). On Monday at 08:00, Team 1 and Team 2 were both scheduled at Site B, while only one team was asked for there, and no fitting was scheduled for Site C. The software flags it when the schedule is entered and offers Team 2 at Site C on Monday; the office accepts. At the bottom, the fitting report of Site B, Tuesday: 9 frames fitted of 9, 0 mosquito screens of 3, 6 photos, Client B’s signature; the three mosquito screens become three snag items, scheduled on Thursday at 08:00 for Team 1, and the site is not closed while they are open. Constructed example: teams, sites and days invented.',
      header: 'Two teams, four sites · constructed example',
      lead: 'The conflict shows when it is entered, not on Monday morning on site.',
      gridTitle: 'Fitting schedule · Sunday → Thursday',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'], hours: ['08:00', '13:00'],
      teams: ['Team 1', 'Team 2'],
      sites: [['A', 'Client A · 3 frames'], ['B', 'Client B · 9 frames'], ['C', 'Client C · 4 ready'], ['D', 'Client D · 5 frames']],
      alerts: ['Mon 08:00: 2 teams at Site B, 1 asked for', 'Site C: 4 frames ready, no fitting scheduled'],
      propose: 'Offered: Team 2 at Site C, Monday', fixed: 'Accepted: Team 2 at Site C, Monday',
      reportTitle: 'Fitting report · B · Tuesday',
      report: [['Frames fitted', '9 / 9'], ['Mosquito screens', '0 / 3'], ['Photos', '6'], ['Signature', 'Client B']],
      snagTitle: 'Snag list · Site B',
      snags: ['Mosquito screen · O4', 'Mosquito screen · O5', 'Mosquito screen · O6'],
      open: 'open', planned: 'scheduled',
      snagWhen: 'Thu 08:00 · Team 1', snagClose: 'Site not closed: 3 open',
      line1: 'What is left to fit stays on the list.', note: 'Constructed example: teams, sites and days invented.',
    },
  },
  ar: {
    cover: { eyebrow: `ورشة الألمنيوم والـ ${iso('PVC')} · الجزائر · ${iso(2027)}`, title: ['برنامج ورشة الألمنيوم', `والـ ${iso('PVC')}`], titleSize: 56, subtitle: ['أخذ المقاسات، وعرض السعر لكل إطار، وتقطيع القضبان،', 'والزجاج، والورشة، والتركيب، في مكان واحد'], frameTitle: `الفتحة ${iso('O1')}`, frameLines: ['منزلقة', 'بدرفتين', iso('1 600 × 1 200')], barsTitle: `التقطيع · الطلبية ${iso('C-07')}`, barsLine: `القضبان: ${iso(3)} · القطع: ${iso(16)}`, keepLine: `بقية محفوظة: ${iso(842)} مم` },
    releve: {
      title: 'من أخذ المقاسات إلى عرض السعر المقبول', ts: 44,
      alt: `على اليمين، هاتف مسؤول أخذ المقاسات: مقاسات الفتحة ${iso('O2')} لدى الزبون أ، أُدخلت دون شبكة وحُفظت على الهاتف، ثم أُرسلت على ${iso('10:42')}. النوع: درفة واحدة مع جزء علوي ثابت؛ العرض ${iso(800)} مم؛ الارتفاع ${iso('1 600')} مم؛ الجزء العلوي الثابت ${iso(400)} مم؛ الفتح إلى اليمين؛ العتبة: نعم؛ صورتان. وعلى اليسار، عرض السعر ${iso('D-112')} مبنيّ فتحةً بفتحة، كل سطر برسمه: ${iso('O1')} نافذة منزلقة بدرفتين، ${iso('1 600 × 1 200')} مم، مع ناموسية ومقبضين؛ و${iso('O2')} درفة واحدة مع جزء علوي ثابت، ${iso('800 × 1 600')} مم، مع عتبة ومقبض وثلاث مفصّلات؛ و${iso('O3')} باب نافذة بدرفتين، مع عتبة ومقبض بقفل، ${iso('1 400 × 2 150')} مم في النسخة الأولى، ثم ${iso('1 200 × 2 150')} مم في النسخة الثانية بعد اتصال الزبون. وقبل الزبون أ النسخة الثانية يوم ${iso('06/03')}. مثال مركّب: الزبون والفتحات والمقاسات والتواريخ مخترَعة.`,
      header: 'المقاسات، وعرض السعر، والنسخ · مثال مركّب',
      lead: 'كل سطر في عرض السعر إطار، مأخوذ من المقاسات.',
      phoneTitle: `مقاسات ${iso('O2')} · الزبون أ`,
      offline: 'دون شبكة: محفوظ', sent: `أُرسل · ${iso('10:42')}`,
      fields: [['النوع', 'درفة + جزء علوي'], ['العرض', `${iso(800)} مم`], ['الارتفاع', `${iso('1 600')} مم`], ['الجزء العلوي الثابت', `${iso(400)} مم`], ['اتجاه الفتح', 'إلى اليمين'], ['العتبة', 'نعم'], ['الصور', 'صورتان']],
      quoteTitle: `عرض السعر ${iso('D-112')} · الزبون أ`,
      tabs: [`${iso('V1')} · ${iso('03/03')}`, `${iso('V2')} · ${iso('05/03')}`],
      lines: [[`${iso('O1')} · منزلقة بدرفتين`, `${iso('1 600 × 1 200')} مم`, 'ناموسية · مقبضان'], [`${iso('O2')} · درفة + جزء علوي ثابت`, `${iso('800 × 1 600')} مم`, 'عتبة · مقبض · ثلاث مفصّلات'], [`${iso('O3')} · باب نافذة بدرفتين`, `${iso('1 400 × 2 150')} مم`, 'عتبة · مقبض بقفل']],
      changed: `${iso('1 200 × 2 150')} مم`, was: `${iso('V1')}: ${iso('1 400')}`,
      accepted: `${iso('V2')} مقبولة · الزبون أ · ${iso('06/03')}`,
      notes: [`من ${iso('V1')} إلى ${iso('V2')}: ${iso('O3')}، العرض ${iso('1 400 → 1 200')} مم`, 'الجزء العلوي الثابت والمقبض في سطرهما', `الطلبية تنطلق من ${iso('V2')}، ولا من غيرها`],
      line1: 'مقاس يُدخَل مرة واحدة، حيث يؤخذ.', note: 'مثال مركّب: الزبون والفتحات والمقاسات والتواريخ مخترَعة.',
    },
    coulissant: {
      title: 'عرض واحد، وكل القطع', ts: 44,
      alt: coulAltAr(),
      header: 'غيّروا العرض · مثال مركّب',
      lead: 'كل طول مقاس ناقص خصم تضبطه الورشة.',
      drawTitle: `منزلقة بدرفتين · ${iso('H = 1 200')} مم`,
      tableau: (v) => `الفتحة: ${iso(`L = ${fmt(v)}`)} مم`, dorm: (v) => `${iso(fmt(v))} مم`,
      boxTitle: 'إعدادات المثال', box: 'الخصومات بالمليمتر، والارتفاع ثابت؛ ولكل سلسلة خصوماتها.',
      sheetTitle: (v) => `ورقة التقطيع · ${iso(`L = ${fmt(v)}`)} مم`,
      cols: ['القطعة', 'العدد', 'القاعدة', 'الطول'],
      pieces: ['الإطار الثابت · أفقية', 'الإطار الثابت · عمودية', 'الدرفة · أفقية', 'الدرفة · عمودية', 'الزجاج · العرض', 'الزجاج · الارتفاع'],
      rules: RULE_TXT.map(iso), qty: (q) => iso(`× ${q}`), mm: (x) => `${iso(fmt(x))} مم`,
      total: (v) => `البروفيلات: ${iso(mEn(profileTotal(v)))} م`, glass: (v) => { const l = lens(v); return `الزجاج: ${iso(`2 × ${fmt(l.vitL)} × ${fmt(l.vitH)}`)} مم`; },
      line1: 'الحساب مكتوب بجانب كل طول.', note: 'مثال مركّب: الخصومات مخترَعة؛ ولكل سلسلة خصوماتها.',
    },
    debit: {
      title: 'القطع نفسها، وقضبان أقل', ts: 44,
      alt: debAlt('ar'),
      header: 'اختاروا طريقة القطع · مثال مركّب',
      lead: { chassis: 'إطاراً بإطار: قضيب جديد لكل إطار.', commande: 'الطلبية كاملة: قطع أربعة إطارات تتقاسم القضبان.' },
      boardTitle: `${iso(16)} قطعة للإطار الثابت · قضبان ${iso('6 000')} مم`,
      legend: [`الإطار ${iso(1)} · ${iso('1 590 × 1 190')}`, `الإطار ${iso(2)} · ${iso('1 190 × 1 390')}`, `الإطار ${iso(3)} · ${iso('790 × 1 190')}`, `الإطار ${iso(4)} · ${iso('590 × 590')}`],
      bar: (k) => `القضيب ${iso(k)}`, unused: 'قضيب غير مستعمل', num: (x) => iso(fmt(x)),
      kept: (o, cell) => `بقية ${iso(fmt(o))} مم ← الرفّ ${iso(cell)}`, lost: (o) => `بقية ${iso(fmt(o))} مم · ضائعة`,
      counts: ['القضبان', 'القطع', 'بقايا في الرفّ', 'مم من البقايا'],
      same: `القطع الـ${iso(16)} نفسها · شفرة ${iso(4)} مم محسوبة عند كل قطع`,
      line1: 'قطع الطلبية معاً: قضيب أقل.', note: `مثال مركّب: القضيب والشفرة والحدّ الأدنى ${iso(500)} مم إعدادات للمثال.`,
    },
    etapes: {
      title: 'إطار واحد، وست مراحل', ts: 44,
      alt: `الإطار ${iso(3)} من الطلبية ${iso('C-07')}، نافذة بدرفة واحدة مقاسها ${iso('800 × 1 200')} مم مركّبة للمثال، تُتابَع في الورشة عبر ست مراحل: القطع على ${iso('08:10')}، والتشغيل على ${iso('09:25')}، والتجميع على ${iso('11:40')}، والتزجيج على ${iso('14:05')}، والمراقبة على ${iso('15:30')}، والتغليف على ${iso('16:00')}. في الأعلى، المراكز الستة؛ وفي الوسط، الإطار وهو يُبنى (القطع الأربع المقطوعة، والتشغيل، والتجميع، والزجاج، والمراقبة، والملصق برمزه ${iso('QR')})؛ وعلى اليسار، ملصق الإطار (الإطار ${iso(3)}، والطلبية ${iso('C-07')}، والزبون هـ، و${iso('800 × 1 200')} مم)، وعدد المراحل المنجزة من ${iso(6)}، والجواب: جاهز للتركيب فقط حين تُنجز المراحل الست. في البداية، ثلاث مراحل من ست: القطع، والتشغيل، والتجميع؛ والإطار غير جاهز للتركيب. مثال مركّب: الإطار والطلبية والساعات مخترَعة.`,
      header: 'أشّروا المراحل المنجزة · مثال مركّب',
      lead: 'كل مركز يمسح الملصق ويؤكّد مرحلته.',
      stages: ['القطع', 'التشغيل', 'التجميع', 'التزجيج', 'المراقبة', 'التغليف'],
      todo: 'لم تُنجز', times: S_TIME.map(iso),
      stock: 'قضبان في المخزن', ok: iso('OK'),
      labelTitle: 'الملصق', labelLines: [`الإطار ${iso(3)}`, `الطلبية ${iso('C-07')}`, 'الزبون هـ', `${iso('800 × 1 200')} مم`],
      done: (n) => iso(`${n} / 6`),
      go: 'جاهز للتركيب: نعم', stop: 'جاهز للتركيب: لا',
      line1: 'الإطار الجاهز هو ست مراحل مؤكَّدة.', note: 'مثال مركّب: المراحل الست هي مراحل المثال.',
    },
    pose: {
      title: 'أسبوع تركيب، دون ازدواج', ts: 44,
      alt: `برنامج التركيب لأسبوع مركّب للمثال، من الأحد إلى الخميس، على ${iso('08:00')} وعلى ${iso('13:00')}، لفريقين وأربعة مواقع: أ (الزبون أ، ثلاثة إطارات)، وب (الزبون ب، تسعة إطارات وثلاث ناموسيات)، وج (الزبون ج، أربعة إطارات جاهزة منذ الخميس)، ود (الزبون د، خمسة إطارات). يوم الإثنين على ${iso('08:00')}، كان الفريق ${iso(1)} والفريق ${iso(2)} مبرمَجين معاً في الموقع ب، بينما طُلب فيها فريق واحد، ولم يُبرمَج أي تركيب للموقع ج. ينبّه البرنامج إلى ذلك لحظة الإدخال ويقترح الفريق ${iso(2)} في الموقع ج يوم الإثنين؛ ويقبل المكتب. وفي الأسفل، تقرير التركيب للموقع ب، يوم الثلاثاء: تسعة إطارات مركَّبة من تسعة، ولا ناموسية من ثلاث، وست صور، وتوقيع الزبون ب؛ وتصير الناموسيات الثلاث ثلاثة نواقص، مبرمَجة يوم الخميس على ${iso('08:00')} للفريق ${iso(1)}، ولا يُغلَق الموقع ما دامت مفتوحة. مثال مركّب: الفرق والمواقع والأيام مخترَعة.`,
      header: 'فريقان، وأربعة مواقع · مثال مركّب',
      lead: 'التعارض يظهر لحظة الإدخال، لا صباح الإثنين في الموقع.',
      gridTitle: 'برنامج التركيب · الأحد ← الخميس',
      days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], hours: ['08:00', '13:00'].map(iso),
      teams: [`الفريق ${iso(1)}`, `الفريق ${iso(2)}`],
      sites: [['أ', 'الزبون أ · ثلاثة إطارات'], ['ب', 'الزبون ب · تسعة إطارات'], ['ج', 'الزبون ج · أربعة جاهزة'], ['د', 'الزبون د · خمسة إطارات']],
      alerts: [`الإثنين ${iso('08:00')}: فريقان في الموقع ب، والمطلوب واحد`, 'الموقع ج: أربعة إطارات جاهزة، ولا تركيب مبرمَج'],
      propose: `المقترح: الفريق ${iso(2)} في الموقع ج، الإثنين`, fixed: `مقبول: الفريق ${iso(2)} في الموقع ج، الإثنين`,
      reportTitle: 'تقرير التركيب · ب · الثلاثاء',
      report: [['إطارات مركَّبة', iso('9 / 9')], ['الناموسيات', iso('0 / 3')], ['الصور', iso(6)], ['التوقيع', 'الزبون ب']],
      snagTitle: 'النواقص · الموقع ب',
      snags: [`ناموسية · ${iso('O4')}`, `ناموسية · ${iso('O5')}`, `ناموسية · ${iso('O6')}`],
      open: 'مفتوحة', planned: 'مبرمَجة',
      snagWhen: `الخميس ${iso('08:00')} · الفريق ${iso(1)}`, snagClose: `الموقع غير مغلق: ${iso(3)} مفتوحة`,
      line1: 'ما بقي للتركيب يبقى في القائمة.', note: 'مثال مركّب: الفرق والمواقع والأيام مخترَعة.',
    },
  },
};
