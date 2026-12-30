// Data, arithmetic and words of the figures of kesria.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. The workshop, the six circuits, the four nights and the pieces made are constructed examples; everything else
// is arithmetic on them. The figures, the sentences under them, the captions and the check script all use the functions below: a
// number can only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; const f = nf('ar', n); return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${f} ${few}` : r >= 11 ? `${f} ${many}` : `${f} ${sg}`; };
// numbers: 22 560 and 26,6 in French, 22,560 and 26.6 in English and Arabic
export const nf = (l, v) => { const [a, b] = String(v).split('.'); const g = a.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'fr' ? '\u00a0' : ','); return b ? `${g}${l === 'fr' ? ',' : '.'}${b}` : g; };
export const pc = (l, v) => `${nf(l, v)}${l === 'fr' ? '\u00a0' : ''}%`;
const r1 = (v) => Math.round((v + 1e-9) * 10) / 10;
const sep = (l) => (l === 'ar' ? '، ' : ', ');
const N = '\u00a0';

// ── 1. what runs when nobody is there ─────────────────────────────────────
// a workshop open 10 h a day, 6 days a week, 52 weeks, 20 kW on average while open; the control is the power left on while closed
export const KW = [0.5, 1, 2, 3, 4, 6, 8]; export const NU = { min: 0, max: KW.length - 1, step: 1, def: 4 };
export const YEAR = 8760; export const OPEN_H = 10 * 6 * 52; export const SHUT_H = YEAR - OPEN_H; export const P_OPEN = 20; export const OPEN_E = P_OPEN * OPEN_H;
export const nuit = (i) => { const kw = KW[i]; const shut = kw * SHUT_H; const total = shut + OPEN_E; return { kw, shut, total, pct: r1((shut / total) * 100) }; };
const nuSay = (l) => (i) => { const q = nuit(i); const f = (v) => nf(l, v);
  if (l === 'fr') return `${f(q.kw)}${N}kW ${s2(l, q.kw, 'reste allumé', 'restent allumés')} quand l’atelier est fermé : ${f(q.kw)} × ${f(SHUT_H)}${N}h = ${f(q.shut)}${N}kWh par an. C’est ${pc(l, q.pct)} de toute la consommation de l’année, qui est de ${f(q.total)}${N}kWh. Hypothèse : ${P_OPEN}${N}kW en moyenne pendant les ${f(OPEN_H)}${N}h d’ouverture. ${EX.fr}`;
  if (l === 'en') return `Power left on while the workshop is closed: ${f(q.kw)}${N}kW. ${f(q.kw)} × ${f(SHUT_H)}${N}h = ${f(q.shut)}${N}kWh a year. That is ${pc(l, q.pct)} of the whole year’s consumption, which is ${f(q.total)}${N}kWh. Assumption: ${P_OPEN}${N}kW on average during the ${f(OPEN_H)} opening hours. ${EX.en}`;
  return `القدرة التي تبقى مشتغلة والورشة مغلقة: ${f(q.kw)}${N}kW. نضربها في ${f(SHUT_H)} ساعة، فنجد ${f(q.shut)}${N}kWh في السنة، أي ${pc(l, q.pct)} من استهلاك السنة كلها، وهو ${f(q.total)}${N}kWh. الفرضية: ${P_OPEN}${N}kW في المتوسط خلال ساعات العمل، وعددها ${f(OPEN_H)}. ${EX.ar}`; };

// ── 2. the comb: which departures get a sub-meter ─────────────────────────
export const DEP = { froid: 34, air: 22, clim: 18, fours: 12, lumiere: 8, bureaux: 6 }; export const DK = Object.keys(DEP); export const LET = Object.fromEntries(DK.map((k, i) => [k, 'ABCDEF'[i]]));
export const PE_OPT = DK.slice(0, 5); export const PE_DEF = { froid: true, air: false, clim: false, fours: false, lumiere: false };
export const named = (s) => PE_OPT.reduce((a, k) => a + (s[k] ? DEP[k] : 0), 0);
export const DN = {
  fr: { froid: 'Chambres froides', air: 'Air comprimé', clim: 'Climatisation', fours: 'Fours', lumiere: 'Éclairage', bureaux: 'Bureaux et informatique' },
  en: { froid: 'Cold rooms', air: 'Compressed air', clim: 'Air conditioning', fours: 'Ovens', lumiere: 'Lighting', bureaux: 'Offices and IT' },
  ar: { froid: 'غرف التبريد', air: 'الهواء المضغوط', clim: 'التكييف', fours: 'الأفران', lumiere: 'الإنارة', bureaux: 'المكاتب والمعلوماتية' },
};
const peSay = (l) => (s) => { const on = PE_OPT.filter((k) => s[k]); const n = on.length; const a = named(s); const b = 100 - a; const list = on.map((k) => (l === 'ar' ? `${DN.ar[k]} ${DEP[k]}` : `${DN[l][k].toLowerCase()} ${DEP[k]}`)).join(sep(l)); const p = n ? ` (${list})` : '';
  if (l === 'fr') return `${n} ${s2(l, n, 'sous-compteur posé', 'sous-compteurs posés')}${p}. Part qui porte un nom : ${pc(l, a)}. Part sans nom : 100 − ${a} = ${pc(l, b)}. ${n === 5 ? 'Ce reste est connu par soustraction : ce sont les bureaux et l’informatique. ' : ''}${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'sub-meter', 'sub-meters')} placed${p}. Share with a name: ${pc(l, a)}. Share without a name: 100 − ${a} = ${pc(l, b)}. ${n === 5 ? 'That remainder is known by subtraction: it is the offices and the IT. ' : ''}${EX.en}`;
  return `عدد العدادات الفرعية: ${n}${p}. الحصة التي لها اسم: ${pc(l, a)}. الحصة بلا اسم: ${pc(l, b)}، وهي 100 ناقص ${a}. ${n === 5 ? 'وهذا الباقي معروف بالطرح: إنه المكاتب والمعلوماتية. ' : ''}${EX.ar}`; };

// ── 3. how often to measure ───────────────────────────────────────────────
// a whole day, minute by minute: 4 kW all the time; a 24 kW oven that heats 20 minutes, three times; an 11 kW compressor that runs 6
// minutes once in each of the ten opening hours. Only 10:00 to 12:00 is drawn, the figures are those of the whole day
export const BASE = 4; export const OVEN = 24; export const COMP = 11; export const OVEN_AT = [500, 620, 860]; export const COMP_AT = span(8, 17).map((h) => h * 60 + (h === 10 ? 33 : 12));
export const load = (m) => BASE + (OVEN_AT.some((a) => m >= a && m < a + 20) ? OVEN : 0) + (COMP_AT.some((a) => m >= a && m < a + 6) ? COMP : 0);
export const GR_OPT = ['jour', 'heure', 'dix', 'minute']; export const GR_DEF = 'heure'; export const LENG = { jour: 1440, heure: 60, dix: 10, minute: 1 }; export const WIN = [600, 720];
const mean = (a, n) => span(a, a + n - 1).reduce((s, m) => s + load(m), 0) / n;
export const slots = (k) => span(0, 1439, LENG[k]).map((a) => ({ from: a, to: a + LENG[k], kw: mean(a, LENG[k]) }));
export const DAY_E = r1(span(0, 1439).reduce((s, m) => s + load(m), 0) / 60);
export const pas = (k) => { const S = slots(k); const top = S.reduce((a, b) => (b.kw > a.kw + 1e-9 ? b : a)); return { n: S.length, top: r1(top.kw), at: top, sum: r1(S.reduce((s, q) => s + (q.kw * LENG[k]) / 60, 0)) }; };
const GW = {
  fr: { jour: 'Une valeur par jour', heure: 'Une valeur par heure', dix: 'Une valeur toutes les 10 minutes', minute: 'Une valeur par minute' },
  en: { jour: 'One value a day', heure: 'One value an hour', dix: 'One value every 10 minutes', minute: 'One value a minute' },
  ar: { jour: 'قيمة واحدة في اليوم', heure: 'قيمة كل ساعة', dix: 'قيمة كل 10 دقائق', minute: 'قيمة كل دقيقة' },
};
export const SEE = {
  fr: { jour: 'le total du jour, à comparer avec hier', heure: 'les trois heures les plus lourdes', dix: 'le four, et une petite bosse par compresseur', minute: 'chaque départ, sa durée, et les deux ensemble' },
  en: { jour: 'the day’s total, to compare with yesterday', heure: 'the three heaviest hours', dix: 'the oven, and a small bump per compressor run', minute: 'each start, its length, and both together' },
  ar: { jour: 'مجموع اليوم، لمقارنته بالأمس', heure: 'الساعات الثلاث الأثقل', dix: 'الفرن، ونتوء صغير كلما اشتغل الضاغط', minute: 'كل تشغيل ومدته، واشتغال الاثنين معاً' },
};
export const HID = {
  fr: { jour: 'l’heure de tout ce qui se passe', heure: 'le four et le compresseur, mélangés', dix: 'la vraie hauteur du compresseur', minute: 'ce qui dure moins d’une minute' },
  en: { jour: 'the time at which anything happens', heure: 'the oven and the compressor, mixed together', dix: 'the true height of the compressor', minute: 'whatever lasts less than a minute' },
  ar: { jour: 'ساعة حدوث أي شيء', heure: 'الفرن والضاغط، مختلطين', dix: 'الارتفاع الحقيقي للضاغط', minute: 'كل ما يدوم أقل من دقيقة' },
};
const grSay = (l) => (k) => { const q = pas(k); const f = (v) => nf(l, v); const G = GW[l][k];
  if (l === 'fr') return `${G} : ${f(q.n)} ${s2(l, q.n, 'valeur', 'valeurs')} par jour. Plus haute moyenne vue : ${f(q.top)}${N}kW. On voit ${SEE.fr[k]}. Reste caché : ${HID.fr[k]}. Le total du jour ne change pas : ${f(q.sum)}${N}kWh. ${EX.fr}`;
  if (l === 'en') return `${G}: ${f(q.n)} ${s2(l, q.n, 'value', 'values')} a day. Highest average seen: ${f(q.top)}${N}kW. Visible: ${SEE.en[k]}. Still hidden: ${HID.en[k]}. The total of the day does not change: ${f(q.sum)}${N}kWh. ${EX.en}`;
  return `${G}: ${q.n === 1 ? 'قيمة واحدة' : arN(q.n, 'قيمة', 'قيمة واحدة', 'قيمتان', 'قيم', 'قيمة')} في اليوم كله. أعلى متوسط نراه: ${f(q.top)}${N}kW. يظهر: ${SEE.ar[k]}. ويبقى مخفياً: ${HID.ar[k]}. ومجموع اليوم لا يتغير: ${f(q.sum)}${N}kWh. ${EX.ar}`; };

// ── 4. four nights of the same site, 20:00 to 8:00 ────────────────────────
// 3 kW of base in all four; [first minute, last minute, extra kW], minutes counted from 20:00
export const NB = 3; export const NL = 720; export const VE_OPT = ['a', 'b', 'c', 'd']; export const VE_DEF = 'b';
export const RUN = { a: [], b: span(0, 23).map((i) => [10 + i * 30, 16 + i * 30, 10]), c: [...span(0, 8).map((i) => [20 + i * 40, 35 + i * 40, 4]), [360, 720, 4]], d: [[600, 720, 7]] };
export const veille = (k) => { const R = RUN[k]; const min = R.reduce((s, [a, b]) => s + b - a, 0); const e = R.reduce((s, [a, b, p]) => s + ((b - a) * p) / 60, 0); return { starts: R.length, min, kwh: r1(NB * (NL / 60) + e) }; };
export const VW = {
  fr: { a: { nom: 'Nuit calme', voit: 'une base plate de 3 kW', pas: 'que cette base est normale', va: 'la personne qui ferme, avec la liste de ce qui doit rester allumé' }, b: { nom: 'Air comprimé', voit: 'un départ toutes les 30 minutes, sans aucune machine au travail', pas: 'qu’il y a une fuite', va: 'la maintenance, le long du réseau d’air, pendant le silence' }, c: { nom: 'Chambre froide', voit: 'un groupe froid qui ne s’arrête plus à partir de 2 h', pas: 'que le matériel est en panne', va: 'la personne de garde, devant la porte, le givre et le quai de livraison' }, d: { nom: 'Climatisation', voit: 'un démarrage à 6 h, un jour fermé', pas: 'que personne n’était là', va: 'la personne qui tient le calendrier, devant la programmation' } },
  en: { a: { nom: 'Quiet night', voit: 'a flat base of 3 kW', pas: 'that this base is normal', va: 'the person who closes, with the list of what must stay on' }, b: { nom: 'Compressed air', voit: 'a start every 30 minutes, with no machine at work', pas: 'that there is a leak', va: 'maintenance, along the air pipes, while it is silent' }, c: { nom: 'Cold room', voit: 'a cooling unit that no longer stops from 2:00 on', pas: 'that the equipment is broken', va: 'the person on duty, at the door, the ice and the delivery bay' }, d: { nom: 'Air conditioning', voit: 'a start at 6:00 on a closed day', pas: 'that nobody was there', va: 'the person who keeps the calendar, at the time settings' } },
  ar: { a: { nom: 'ليلة هادئة', voit: 'قاعدة مستوية قدرها 3 kW', pas: 'أن هذه القاعدة طبيعية', va: 'من يغلق المكان، ومعه قائمة ما يجب أن يبقى مشتغلاً' }, b: { nom: 'الهواء المضغوط', voit: 'تشغيل كل 30 دقيقة، ولا آلة تعمل', pas: 'أن هناك تسرباً', va: 'الصيانة، على طول أنابيب الهواء، وقت الصمت' }, c: { nom: 'غرفة التبريد', voit: 'وحدة تبريد لا تتوقف ابتداءً من 2:00', pas: 'أن الجهاز معطّل', va: 'المناوب، عند الباب والجليد ورصيف التسليم' }, d: { nom: 'التكييف', voit: 'تشغيل عند 6:00 في يوم عطلة', pas: 'أن المكان كان خالياً', va: 'من يمسك الرزنامة، أمام ضبط المواقيت' } },
};
const veSay = (l) => (k) => { const q = veille(k); const w = VW[l][k]; const f = (v) => nf(l, v); const A = LET2[k];
  if (l === 'fr') return `Nuit ${A}, ${w.nom.toLowerCase().replace('nuit ', '')} : ${q.starts} ${s2(l, q.starts, 'départ', 'départs')}, ${f(q.min)} ${s2(l, q.min, 'minute', 'minutes')} de marche en plus de la base, ${f(q.kwh)}${N}kWh de 20 h à 8 h. On voit ${w.voit}. Cela ne prouve pas ${w.pas}. Qui va voir : ${w.va}. ${EX.fr}`;
  if (l === 'en') return `Night ${A}, ${w.nom.toLowerCase().replace(' night', '')}: ${q.starts} ${s2(l, q.starts, 'start', 'starts')}, ${f(q.min)} ${s2(l, q.min, 'minute', 'minutes')} of running on top of the base, ${f(q.kwh)}${N}kWh from 20:00 to 8:00. Visible: ${w.voit}. It does not prove ${w.pas}. Who goes to look: ${w.va}. ${EX.en}`;
  return `الليلة ${A}، ${w.nom.replace('ليلة ', '')}: عدد مرات التشغيل ${q.starts}، ودقائق الاشتغال فوق القاعدة ${f(q.min)}، والاستهلاك من 20:00 إلى 8:00 هو ${f(q.kwh)}${N}kWh. يظهر: ${w.voit}. وهذا لا يثبت ${w.pas}. من يذهب ليرى: ${w.va}. ${EX.ar}`; };
export const LET2 = { a: 'A', b: 'B', c: 'C', d: 'D' };

// ── 5. did we really save? ────────────────────────────────────────────────
// expected = fixed part + 1.1 kWh per piece, a rule drawn from the months before the change; the meter says 27 000 kWh whatever the month
export const PCS = [8000, 10000, 11000, 12000, 13000, 14000, 16000]; export const NI = { min: 0, max: PCS.length - 1, step: 1, def: 5 }; export const FIX = 14000; export const PER = 1.1; export const METER = 27000; export const TIE = 2;
export const niveau = (i) => { const n = PCS[i]; const vari = Math.round(n * PER); const exp = FIX + vari; const gap = METER - exp; const pct = Math.round((Math.abs(gap) / exp) * 1000) / 10; return { n, vari, exp, gap, abs: Math.abs(gap), pct, tie: pct < TIE, each: (Math.round((METER / n) * 100) / 100).toFixed(2) }; };
export const VERD = { fr: { less: 'moins que prévu', more: 'plus que prévu', tie: 'trop proche pour conclure' }, en: { less: 'less than expected', more: 'more than expected', tie: 'too close to tell' }, ar: { less: 'أقل من المتوقع', more: 'أكثر من المتوقع', tie: 'فارق أصغر من أن نحكم' } };
export const verdict = (q) => (q.tie ? 'tie' : q.gap < 0 ? 'less' : 'more');
const niSay = (l) => (i) => { const q = niveau(i); const f = (v) => nf(l, v); const w = VERD[l][q.gap < 0 ? 'less' : 'more'];
  if (l === 'fr') return `${f(q.n)} pièces : attendu ${f(FIX)} + ${f(PER)} × ${f(q.n)} = ${f(q.exp)}${N}kWh. Le compteur dit ${f(METER)}${N}kWh, soit ${f(q.abs)}${N}kWh de ${w} (${pc(l, q.pct)}), et ${f(q.each)}${N}kWh par pièce. ${q.tie ? `L’écart est sous ${TIE}${N}% : plus petit que l’incertitude de la règle, on ne conclut pas. ` : ''}${EX.fr}`;
  if (l === 'en') return `${f(q.n)} pieces: expected ${f(FIX)} + ${f(PER)} × ${f(q.n)} = ${f(q.exp)}${N}kWh. The meter says ${f(METER)}${N}kWh, so ${f(q.abs)}${N}kWh ${w} (${pc(l, q.pct)}), and ${f(q.each)}${N}kWh per piece. ${q.tie ? `The gap is under ${TIE}%: smaller than the uncertainty of the rule, so we do not conclude. ` : ''}${EX.en}`;
  return `عدد القطع ${f(q.n)}: المتوقع ${f(q.exp)}${N}kWh، أي ${f(FIX)} زائد ${f(PER)} مضروبة في عدد القطع. يقول العداد ${f(METER)}${N}kWh، أي ${w} بمقدار ${f(q.abs)}${N}kWh (${pc(l, q.pct)}). ولكل قطعة ${f(q.each)}${N}kWh. ${q.tie ? `الفرق دون ${TIE}%، أي أصغر من هامش الشك في القاعدة، فلا نستنتج شيئاً. ` : ''}${EX.ar}`; };

export const CONTROLS = {
  fr: {
    nuit: { label: 'Reste allumé, atelier fermé', format: (v) => `${nf('fr', KW[v])} kW`, say: nuSay('fr') },
    peigne: { label: 'Sous-compteur sur', options: DN.fr, say: peSay('fr') },
    grilles: { label: 'Une valeur par', options: { jour: 'Jour', heure: 'Heure', dix: '10 minutes', minute: 'Minute' }, say: grSay('fr') },
    veille: { label: 'La nuit', options: { a: 'A · calme', b: 'B · air comprimé', c: 'C · chambre froide', d: 'D · climatisation' }, say: veSay('fr') },
    niveaux: { label: 'Pièces faites ce mois-là', format: (v) => nf('fr', PCS[v]), say: niSay('fr') },
  },
  en: {
    nuit: { label: 'Left on while closed', format: (v) => `${nf('en', KW[v])} kW`, say: nuSay('en') },
    peigne: { label: 'Sub-meter on', options: DN.en, say: peSay('en') },
    grilles: { label: 'One value per', options: { jour: 'Day', heure: 'Hour', dix: '10 minutes', minute: 'Minute' }, say: grSay('en') },
    veille: { label: 'The night', options: { a: 'A · quiet', b: 'B · compressed air', c: 'C · cold room', d: 'D · air conditioning' }, say: veSay('en') },
    niveaux: { label: 'Pieces made that month', format: (v) => nf('en', PCS[v]), say: niSay('en') },
  },
  ar: {
    nuit: { label: 'يبقى مشتغلاً والورشة مغلقة', format: (v) => `${nf('ar', KW[v])} kW`, say: nuSay('ar') },
    peigne: { label: 'عداد فرعي على', options: DN.ar, say: peSay('ar') },
    grilles: { label: 'قيمة واحدة لكل', options: { jour: 'يوم', heure: 'ساعة', dix: '10 دقائق', minute: 'دقيقة' }, say: grSay('ar') },
    veille: { label: 'الليلة', options: { a: 'A · هادئة', b: 'B · هواء مضغوط', c: 'C · غرفة تبريد', d: 'D · تكييف' }, say: veSay('ar') },
    niveaux: { label: 'القطع المصنوعة في الشهر', format: (v) => nf('ar', PCS[v]), say: niSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
const semi = (l) => (l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; '); const col = (l) => (l === 'fr' ? ' :' : ':');
const nights = (l) => span(NU.min, NU.max).map((i) => `${nf(l, KW[i])} kW${col(l)} ${pc(l, nuit(i).pct)}`).join(semi(l));
const comb = (l) => DK.map((k) => `${DN[l][k]} ${DEP[k]}${l === 'fr' ? ' ' : ''}%`).join(sep(l));
const grids = (l) => GR_OPT.map((k) => `${GW[l][k]}${col(l)} ${nf(l, pas(k).top)} kW`).join(semi(l));
const four = (l) => VE_OPT.map((k) => `${LET2[k]}${sep(l)}${VW[l][k].nom}${col(l)} ${nf(l, veille(k).kwh)} kWh`).join(semi(l));
const lev = (l) => PCS.map((n, i) => `${nf(l, n)}${col(l)} ${nf(l, niveau(i).exp)} kWh`).join(semi(l));
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Usine, froid, magasins, bureaux · 2027', title: ['Suivi', 'consommation', 'électrique'], titleSize: 94, subtitle: ['Un total ne se surveille pas.', 'Une part, si.'] },
    nuit: { l: 'fr', title: 'Ce qui coule sans personne', header: 'L’eau est l’électricité. Même échelle partout.', alt: `Un mur de terre d’où l’eau sort par deux ouvertures : une large pendant l’ouverture de l’atelier, une étroite pendant la fermeture, qui remplit une jarre. Part de l’année consommée à la fermeture, selon la puissance restée allumée : ${nights('fr')}. Exemple construit.`, open: 'Atelier ouvert', shut: 'Atelier fermé', hours: 'h par an', year: 'part de l’année consommée sans personne', bar: ['ouvert', 'fermé'], foot: 'Exemple construit. L’eau représente les kWh.' },
    peigne: { l: 'fr', title: 'Le peigne : une part, un nom', header: 'Largeur d’un canal = sa part de l’électricité', alt: `Un peigne répartiteur vu d’en haut, avec six canaux dont la largeur suit la part de chaque départ : ${comb('fr')}. Les départs mesurés portent un nom, les autres un point d’interrogation. Exemple construit.`, main: 'Compteur général : 100 %', yes: 'mesuré', no: 'sans nom', rest: 'reste, par soustraction', count: ['sous-compteur', 'sous-compteurs'], a: 'porte un nom', b: 'sans nom', foot: 'Exemple construit. Vos parts seront autres.' },
    grilles: { l: 'fr', title: 'La même eau, quatre grilles', header: 'De 10 h à 12 h. Largeur du canal = puissance en kW', alt: `Un canal vu d’en haut à travers quatre grilles aux barreaux de plus en plus serrés. Plus haute moyenne vue : ${grids('fr')}. Le total du jour reste ${nf('fr', DAY_E)} kWh. Exemple construit.`, real: 'pointillé : ce qui se passe vraiment', n: ['valeur par jour', 'valeurs par jour'], top: 'plus haute moyenne vue', see: 'On voit', hid: 'Caché', sum: 'Total du jour, toujours le même', opt: { jour: 'Jour', heure: 'Heure', dix: '10 min', minute: 'Minute' }, foot: 'Exemple construit. L’eau représente la puissance.' },
    veille: { l: 'fr', title: 'Quatre nuits, quatre questions', header: 'Hauteur de l’eau = puissance en kW, de 20 h à 8 h', alt: `Quatre nuits du même site, dessinées comme de l’eau dans un canal. ${four('fr')}. Chaque courbe pose une question, aucune ne donne un diagnostic. Exemple construit.`, starts: ['départ', 'départs'], min: ['minute de marche', 'minutes de marche'], kwh: 'sur la nuit', see: 'On voit', not: 'Ne prouve pas', go: 'Qui va voir', foot: 'Exemple construit. L’eau représente la puissance.' },
    niveaux: { l: 'fr', title: 'Même compteur, verdict opposé', header: 'Hauteur de l’eau = kWh du mois', alt: `Un bassin en coupe, deux niveaux : à gauche l’eau attendue pour l’activité du mois, à droite l’eau mesurée, toujours ${nf('fr', METER)} kWh. Attendu selon les pièces faites : ${lev('fr')}. Exemple construit.`, exp: 'Attendu', met: 'Mesuré', fix: 'part fixe', vari: 'fabriquer :', pcs: 'pièces faites', crate: 'une corbeille = 1 000 pièces', each: 'par pièce', foot: 'Exemple construit. L’eau représente les kWh.' },
  },
  en: {
    cover: { eyebrow: 'Factory, cold, shops, offices · 2027', title: ['Electricity', 'consumption', 'tracking'], titleSize: 104, subtitle: ['Nobody can manage a total.', 'A share, yes.'] },
    nuit: { l: 'en', title: 'What flows when nobody is there', header: 'The water is the electricity. Same scale everywhere.', alt: `An earth wall from which water runs through two openings: a wide one while the workshop is open, a narrow one while it is closed, which fills a jar. Share of the year used while closed, by power left on: ${nights('en')}. Constructed example.`, open: 'Workshop open', shut: 'Workshop closed', hours: 'h a year', year: 'share of the year used with nobody there', bar: ['open', 'closed'], foot: 'Constructed example. The water stands for kWh.' },
    peigne: { l: 'en', title: 'The comb: one share, one name', header: 'Width of a channel = its share of the electricity', alt: `A distribution comb seen from above, with six channels whose width follows the share of each circuit: ${comb('en')}. The measured circuits carry a name, the others a question mark. Constructed example.`, main: 'Main meter: 100%', yes: 'measured', no: 'no name', rest: 'remainder, by subtraction', count: ['sub-meter', 'sub-meters'], a: 'has a name', b: 'has no name', foot: 'Constructed example. Your shares will differ.' },
    grilles: { l: 'en', title: 'The same water, four gratings', header: 'From 10:00 to 12:00. Width of the channel = power in kW', alt: `A channel seen from above through four gratings with closer and closer bars. Highest average seen: ${grids('en')}. The total of the day stays ${nf('en', DAY_E)} kWh. Constructed example.`, real: 'dotted: what really happens', n: ['value a day', 'values a day'], top: 'highest average seen', see: 'Visible', hid: 'Hidden', sum: 'Total of the day, always the same', opt: { jour: 'Day', heure: 'Hour', dix: '10 min', minute: 'Minute' }, foot: 'Constructed example. The water stands for power.' },
    veille: { l: 'en', title: 'Four nights, four questions', header: 'Height of the water = power in kW, 20:00 to 8:00', alt: `Four nights of the same site, drawn as water in a channel. ${four('en')}. Each curve asks a question, none gives a diagnosis. Constructed example.`, starts: ['start', 'starts'], min: ['minute running', 'minutes running'], kwh: 'over the night', see: 'Visible', not: 'Does not prove', go: 'Who goes to look', foot: 'Constructed example. The water stands for power.' },
    niveaux: { l: 'en', title: 'The same meter, opposite verdicts', header: 'Height of the water = kWh of the month', alt: `A basin in section, two levels: on the left the water expected for the activity of the month, on the right the water measured, always ${nf('en', METER)} kWh. Expected by pieces made: ${lev('en')}. Constructed example.`, exp: 'Expected', met: 'Measured', fix: 'fixed part', vari: 'making:', pcs: 'pieces made', crate: 'one basket = 1,000 pieces', each: 'per piece', foot: 'Constructed example. The water stands for kWh.' },
  },
  ar: {
    cover: { eyebrow: 'مصنع وتبريد ومحلات ومكاتب · 2027', title: ['حساب', 'استهلاك', 'الكهرباء'], titleSize: 116, subtitle: ['المجموع لا يراقبه أحد.', 'أما الحصة فنعم.'] },
    nuit: { l: 'ar', title: 'ما يجري حين لا يوجد أحد', header: 'الماء هو الكهرباء، والمقياس واحد في كل الرسم', alt: `جدار من التراب يخرج منه الماء من فتحتين: واسعة وقت العمل، وضيقة وقت الإغلاق تملأ جرّة. حصة السنة المستهلكة وقت الإغلاق بحسب القدرة الباقية: ${nights('ar')}. مثال مركّب.`, open: 'الورشة مفتوحة', shut: 'الورشة مغلقة', hours: 'ساعة في السنة', year: 'من استهلاك السنة، ولا أحد في المكان', bar: ['مفتوحة', 'مغلقة'], foot: 'مثال مركّب. الماء يمثل kWh.' },
    peigne: { l: 'ar', title: 'المشط: لكل حصة اسم', header: 'عرض الساقية هو حصتها من الكهرباء', alt: `مشط توزيع المياه من الأعلى، بست سواقٍ يتبع عرضها حصة كل خط: ${comb('ar')}. الخطوط المقيسة لها اسم، والأخرى عليها علامة استفهام. مثال مركّب.`, main: 'العداد العام: 100%', yes: 'مقيس', no: 'بلا اسم', rest: 'الباقي، بالطرح', count: ['عداد فرعي', 'عدادات فرعية'], a: 'لها اسم', b: 'بلا اسم', foot: 'مثال مركّب. حصصكم ستكون مختلفة.' },
    grilles: { l: 'ar', title: 'الماء نفسه وأربع شبكات', header: 'من 10:00 إلى 12:00. عرض الساقية هو القدرة بـ kW', alt: `ساقية من الأعلى نراها عبر أربع شبكات تتقارب قضبانها. أعلى متوسط نراه: ${grids('ar')}. ومجموع اليوم يبقى ${nf('ar', DAY_E)} kWh. مثال مركّب.`, real: 'الخط المنقط: ما يحدث فعلاً', n: ['قيمة في اليوم', 'قيمة في اليوم'], top: 'أعلى متوسط نراه', see: 'يظهر', hid: 'مخفي', sum: 'مجموع اليوم، وهو نفسه دائماً', opt: { jour: 'يوم', heure: 'ساعة', dix: '10 دقائق', minute: 'دقيقة' }, foot: 'مثال مركّب. الماء يمثل القدرة.' },
    veille: { l: 'ar', title: 'أربع ليالٍ وأربعة أسئلة', header: 'ارتفاع الماء هو القدرة بـ kW، من 20:00 إلى 8:00', alt: `أربع ليالٍ للموقع نفسه، مرسومة كماء في ساقية. ${four('ar')}. كل منحنى يطرح سؤالاً، ولا يعطي أيٌّ منها تشخيصاً. مثال مركّب.`, starts: ['مرات التشغيل', 'مرات التشغيل'], min: ['دقائق الاشتغال', 'دقائق الاشتغال'], kwh: 'طوال الليلة', see: 'يظهر', not: 'لا يثبت', go: 'من يذهب ليرى', foot: 'مثال مركّب. الماء يمثل القدرة.' },
    niveaux: { l: 'ar', title: 'العداد نفسه والحكم معكوس', header: 'ارتفاع الماء هو kWh في الشهر', alt: `حوض مقطوع بمستويين: الماء المتوقع بحسب نشاط الشهر، والماء المقيس، وهو دائماً ${nf('ar', METER)} kWh. المتوقع بحسب عدد القطع: ${lev('ar')}. مثال مركّب.`, exp: 'المتوقع', met: 'المقيس', fix: 'الجزء الثابت', vari: 'التصنيع:', pcs: 'عدد القطع المصنوعة', crate: 'كل سلة 1,000 قطعة', each: 'لكل قطعة', foot: 'مثال مركّب. الماء يمثل kWh.' },
  },
};
