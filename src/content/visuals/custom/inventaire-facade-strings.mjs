// Data and words of the figures of inventaire-facade.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the wholesaler of electrical supplies, its 24 bays, its 2,400
// pieces, the truck of 11:10, the errors placed in the bays and the school with its 20 objects are invented to explain what an
// inventory application does. No amount of money, no building time, no statistic.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const sum = (a) => a.reduce((x, y) => x + y, 0);
export const nf = (l, n) => { const s = String(Math.abs(n)); return s.length < 4 || l === 'ar' ? s : s.replace(/(\d)(?=(\d{3})+$)/g, l === 'en' ? '$1,' : '$1\u00a0'); };

// ── 1. the depot: four aisles of six bays, and four ways to share it ──────
export const AISLES = ['A', 'B', 'C', 'D'];
export const QTY = [60, 40, 80, 50, 70, 60, 120, 150, 130, 140, 120, 120, 130, 150, 100, 140, 120, 140, 100, 60, 90, 80, 70, 80];
export const BAYS = QTY.length;
export const TOTAL = sum(QTY);
export const bay = (i) => `${AISLES[Math.floor(i / 6)]}${(i % 6) + 1}`;
export const FA_OPT = ['porte', 'feuilles', 'onze', 'soir'];
export const FA_DEF = 'porte';
export const PATHS = {
  porte: { twice: span(0, 5), never: span(18, 23), busy: [], doubt: [] },
  feuilles: { twice: [7, 16], never: [2, 18, 20], busy: [], doubt: [] },
  onze: { twice: [], never: [...span(14, 17), ...span(20, 23)], busy: [12, 13, 18, 19], doubt: [10] },
  soir: { twice: [], never: [], busy: [], doubt: [] },
};
export const stateOf = (k, i) => { const p = PATHS[k]; return p.twice.includes(i) ? 'twice' : p.never.includes(i) ? 'never' : p.busy.includes(i) ? 'busy' : p.doubt.includes(i) ? 'doubt' : 'once'; };
export const twiceN = (k) => PATHS[k].twice.length;
export const neverN = (k) => PATHS[k].never.length + PATHS[k].busy.length;
export const onceN = (k) => BAYS - twiceN(k) - neverN(k);
export const addedQ = (k) => sum(PATHS[k].twice.map((i) => QTY[i]));
export const lostQ = (k) => sum([...PATHS[k].never, ...PATHS[k].busy].map((i) => QTY[i]));
export const foundQ = (k) => TOTAL + addedQ(k) - lostQ(k);

// ── 2. one reference (a breaker sold by cartons of 10) and a sheet that says 12 ──
export const DO_OPT = ['pieces', 'cartons', 'ouvert', 'melange'];
export const DO_DEF = 'cartons';
export const PACK = 10;
export const SHEET = 12;
export const SHELF = { pieces: { c: 0, p: 12 }, cartons: { c: 12, p: 0 }, ouvert: { c: 11, p: 4 }, melange: { c: 9, p: 3 } };
export const realOf = (k) => SHELF[k].c * PACK + SHELF[k].p;

// ── 3. one lamp, six movements with a written time, one bay counted at 16:00 ──
export const START = 108;
export const MOVES = [{ h: 6, m: 30, q: -30 }, { h: 7, m: 30, q: -18 }, { h: 9, m: 20, q: 20 }, { h: 11, m: 10, q: 96 }, { h: 12, m: 40, q: -12 }, { h: 14, m: 20, q: -8 }];
export const COUNT_AT = 16; export const TEAMS_AT = 8;
export const PH = { min: 6, max: 15, step: 1, def: 8 };
export const inPhoto = (t) => MOVES.filter((v) => v.h + v.m / 60 <= t);
export const basket = (t) => MOVES.filter((v) => v.h + v.m / 60 > t);
export const photoQ = (t) => START + sum(inPhoto(t).map((v) => v.q));
export const basketQ = (t) => sum(basket(t).map((v) => v.q));
export const SHELFQ = START + sum(MOVES.map((v) => v.q));

// ── 4. which bays go to a second count; the true errors are known by construction ──
export const RE_OPT = ['ecart', 'important', 'souvent', 'nouveau'];
export const RE_DEF = { ecart: true, important: true, souvent: false, nouveau: false };
export const RULE = { ecart: [2, 6, 13, 18, 22], important: [0, 6, 10, 23], souvent: [2, 19, 21], nouveau: [12, 13, 14, 15] };
export const ERRORS = [2, 6, 10, 13, 17, 21];
export const again = (s) => span(0, BAYS - 1).filter((i) => RE_OPT.some((k) => s[k] && RULE[k].includes(i)));
export const caught = (s) => again(s).filter((i) => ERRORS.includes(i));
export const escaped = (s) => ERRORS.filter((i) => !again(s).includes(i));

// ── 5. the equipment of a school: twenty objects on the list, four results ──
export const EQ_OPT = ['place', 'ailleurs', 'absent', 'inconnu'];
export const EQ_DEF = 'ailleurs';
// [room where it is drawn, kind of object, result]
export const OBJECTS = [
  [0, 'pc', 'place'], [0, 'chair', 'place'], [0, 'print', 'place'], [0, 'chair', 'absent'], [0, 'phone', 'place'],
  [1, 'pc', 'place'], [1, 'pc', 'place'], [1, 'beam', 'absent'], [1, 'chair', 'place'], [1, 'chair', 'place'], [1, 'drill', 'ailleurs'],
  [2, 'drill', 'place'], [2, 'drill', 'place'], [2, 'pc', 'ailleurs'], [2, 'drill', 'absent'], [2, 'chair', 'inconnu'],
  [3, 'print', 'place'], [3, 'pc', 'place'], [3, 'phone', 'place'], [3, 'beam', 'ailleurs'], [3, 'chair', 'place'], [3, 'pc', 'inconnu'],
];
export const howMany = (k) => OBJECTS.filter((o) => o[2] === k).length;
export const LISTED = howMany('place') + howMany('ailleurs') + howMany('absent');
export const SEEN = howMany('place') + howMany('ailleurs') + howMany('inconnu');

// ── the sentences under the controls ──────────────────────────────────────
const FA_END = {
  fr: { porte: (b, g) => `Total du soir : il manque ${g}, et ${b} rayons sont faux. Rien ne dit lesquels : ce total ne se corrige pas, il se refait.`, feuilles: (b) => `Le total tombe juste, et c’est le pire des cas : ${b} rayons sont faux et tout le monde rentre content.`, onze: () => 'Ce n’est pas un total, c’est une avancée, et l’écran le dit : 4 rayons en cours, 8 à faire, 1 à recompter.', soir: () => 'Chaque rayon a une équipe, une heure et un état fermé. Ce total peut être comparé.' },
  en: { porte: (b, g) => `Evening total: ${g} short, and ${b} bays are wrong. Nothing says which ones: this total cannot be corrected, only redone.`, feuilles: (b) => `The total is exactly right, and that is the worst case: ${b} bays are wrong and everybody goes home happy.`, onze: () => 'This is not a total, it is progress, and the screen says so: 4 bays being counted, 8 to do, 1 to recount.', soir: () => 'Every bay has a team, a time and a closed state. This total can be compared.' },
  ar: { porte: (b, g) => `مجموع المساء ينقصه ${g}، وعدد الرفوف الخاطئة ${b}. ولا شيء يقول أيها: هذا المجموع لا يُصحَّح، بل يُعاد من البداية.`, feuilles: (b) => `المجموع مطابق تماماً، وهذه أسوأ حالة: عدد الرفوف الخاطئة ${b}، والجميع يعود إلى بيته راضياً.`, onze: () => 'هذا ليس مجموعاً، بل تقدّم في العمل، والشاشة تقول ذلك: قيد العدّ 4، وللعدّ 8، ولإعادة العدّ 1.', soir: () => 'لكل رفّ فريق وساعة وحالة «مغلق». هذا المجموع يمكن مقارنته.' },
};
const faSay = (l) => (k) => {
  const a = onceN(k); const b = twiceN(k); const n = neverN(k); const f = (x) => nf(l, x); const g = Math.abs(foundQ(k) - TOTAL); const eq = `${f(TOTAL)}${addedQ(k) ? ` + ${addedQ(k)}` : ''}${lostQ(k) ? ` − ${f(lostQ(k))}` : ''}`; const calc = eq === f(TOTAL) ? eq : `${eq} = ${f(foundQ(k))}`; const end = FA_END[l][k](b + n, g);
  if (l === 'fr') return `Rayons comptés une fois : ${a}. Deux fois : ${b}. ${k === 'onze' ? 'Pas encore' : 'Jamais'} : ${n}. ${a} + ${b} + ${n} = ${BAYS}. Pièces : ${calc}. ${end} ${EX.fr}`;
  if (l === 'en') return `Bays counted once: ${a}. Twice: ${b}. ${k === 'onze' ? 'Not yet' : 'Never'}: ${n}. ${a} + ${b} + ${n} = ${BAYS}. Pieces: ${calc}. ${end} ${EX.en}`;
  return `الرفوف المعدودة مرة واحدة: ${a}. مرتين: ${b}. ${k === 'onze' ? 'لم تُعدّ بعد' : 'لم تُعدّ أبداً'}: ${n}. ${a} + ${b} + ${n} = ${BAYS}. القطع: ${calc}. ${end} ${EX.ar}`;
};

const DO_SAY = {
  fr: { pieces: 'Le carton est vide depuis longtemps, il reste des pièces en vrac.', cartons: 'Le compteur a compté des cartons fermés et n’a pas écrit « cartons ».', ouvert: 'Douze cartons sur l’étagère, mais l’un d’eux est ouvert et il y reste 4 pièces.', melange: 'Douze objets comptés ensemble : 9 cartons et 3 pièces en vrac.' },
  en: { pieces: 'The carton has been empty for a long time, loose pieces are left.', cartons: 'The counter counted closed cartons and did not write “cartons”.', ouvert: 'Twelve cartons on the shelf, but one of them is open and holds 4 pieces.', melange: 'Twelve objects counted together: 9 cartons and 3 loose pieces.' },
  ar: { pieces: 'الكرتون فارغ منذ زمن، وبقيت قطع مفردة.', cartons: 'عدّ العامل كراتين مغلقة ولم يكتب كلمة «كراتين».', ouvert: 'على الرفّ 12 كرتوناً، لكن أحدها مفتوح وبقيت فيه 4 قطع.', melange: 'أشياء مختلفة عُدّت معاً: 9 كراتين و3 قطع مفردة.' },
};
export const doCalc = (k) => { const { c, p } = SHELF[k]; return c && p ? `${c} × ${PACK} + ${p} = ${realOf(k)}` : c ? `${c} × ${PACK} = ${realOf(k)}` : `${p} × 1 = ${p}`; };
const doSay = (l) => (k) => {
  const r = realOf(k); const g = r - SHEET;
  if (l === 'fr') return `La feuille dit ${SHEET}. ${DO_SAY.fr[k]} En pièces : ${doCalc(k)}. ${g ? `Écart avec la feuille : ${r} − ${SHEET} = ${g} pièces.` : 'Écart avec la feuille : 0. Elle a raison, mais personne ne pouvait le savoir en la lisant.'} ${EX.fr}`;
  if (l === 'en') return `The sheet says ${SHEET}. ${DO_SAY.en[k]} In pieces: ${doCalc(k)}. ${g ? `Gap with the sheet: ${r} − ${SHEET} = ${g} pieces.` : 'Gap with the sheet: 0. It is right, but nobody could know that by reading it.'} ${EX.en}`;
  return `تقول الورقة ${SHEET}. ${DO_SAY.ar[k]} بالقطع: ${doCalc(k)}. ${g ? `الفارق مع الورقة بالقطع: ${r} − ${SHEET} = ${g}.` : 'الفارق مع الورقة: 0. إنها صحيحة، لكن لا أحد يستطيع معرفة ذلك بقراءتها.'} ${EX.ar}`;
};

export const clock = (l, h, m = 0) => (l === 'fr' ? `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}` : `${h}:${String(m).padStart(2, '0')}`);
const phSay = (l) => (t) => {
  const p = photoQ(t); const b = basketQ(t); const a = inPhoto(t).length; const n = basket(t).length; const w = Math.max(0, t - TEAMS_AT); const g = Math.abs(b); const calc = b >= 0 ? `${p} + ${g} = ${SHELFQ}` : `${p} − ${g} = ${SHELFQ}`; const T = clock(l, t); const C = clock(l, COUNT_AT); const Z = clock(l, TEAMS_AT);
  if (l === 'fr') return `Photo à ${T} : ${p} lampes attendues, ${a} mouvement${a > 1 ? 's' : ''} déjà dedans. Panier : ${n} mouvement${n > 1 ? 's' : ''} après la photo. Compté à ${C} : ${SHELFQ}. ${b ? `Sans coupure, un faux écart de ${g} ${b > 0 ? 'en trop' : 'en moins'}. Avec le panier : ${calc}, écart 0.` : 'Le panier est vide, écart 0.'}${w ? ` Mais les équipes, là depuis ${Z}, ont attendu ${w} h avant de compter.` : ''} ${EX.fr}`;
  if (l === 'en') return `Photo at ${T}: ${p} lamps expected, ${a} movement${a === 1 ? '' : 's'} already in it. Basket: ${n} movement${n === 1 ? '' : 's'} after the photo. Counted at ${C}: ${SHELFQ}. ${b ? `Without a cut-off, a false difference of ${g} ${b > 0 ? 'too many' : 'missing'}. With the basket: ${calc}, difference 0.` : 'The basket is empty, difference 0.'}${w ? ` But the teams, there since ${Z}, waited ${w} h before counting.` : ''} ${EX.en}`;
  return `الصورة عند الساعة ${T}: المنتظر ${p} مصباحاً، والحركات التي دخلتها ${a}. السلة: الحركات التي جاءت بعدها ${n}. العدّ عند الساعة ${C}: ${SHELFQ}. ${b ? `من دون توقيف يظهر فارق وهمي قدره ${g}، وهو ${b > 0 ? 'زيادة' : 'نقص'}. ومع السلة: ${calc}، والفارق 0.` : 'السلة فارغة، والفارق 0.'}${w ? ` لكن العمال الموجودين منذ الساعة ${Z} انتظروا قبل العدّ، وعدد ساعات الانتظار ${w}.` : ''} ${EX.ar}`;
};

const RNAME = {
  fr: ['grand écart', 'article important', 'article qui se trompe souvent', 'nouveau compteur'],
  en: ['large difference', 'important item', 'item that often errs', 'new counter'],
  ar: ['فارق كبير', 'سلعة مهمة', 'سلعة يكثر فيها الخطأ', 'عامل جديد'],
};
const reSay = (l) => (s) => {
  const on = RE_OPT.map((k, i) => (s[k] ? RNAME[l][i] : '')).filter(Boolean); const n = again(s).length; const f = caught(s); const m = escaped(s); const e = ERRORS.length; const c = on.length;
  if (l === 'fr') return `${c ? `Règles cochées, ${c} sur 4 : ${on.join(', ')}.` : 'Aucune règle cochée, 0 sur 4.'} Rayons recomptés : ${n} sur ${BAYS}. Vraies erreurs trouvées : ${f.length} sur ${e}${f.length ? ` (${f.map(bay).join(', ')})` : ''}. Manquées : ${e} − ${f.length} = ${m.length} (${m.map(bay).join(', ')}). ${EX.fr}`;
  if (l === 'en') return `${c ? `Rules ticked, ${c} of 4: ${on.join(', ')}.` : 'No rule ticked, 0 of 4.'} Bays recounted: ${n} of ${BAYS}. True errors found: ${f.length} of ${e}${f.length ? ` (${f.map(bay).join(', ')})` : ''}. Missed: ${e} − ${f.length} = ${m.length} (${m.map(bay).join(', ')}). ${EX.en}`;
  return `${c ? `القواعد المحدّدة، ${c} من 4: ${on.join('، ')}.` : 'لا قاعدة محدّدة، 0 من 4.'} الرفوف التي أُعيد عدّها: ${n} من ${BAYS}. الأخطاء الحقيقية المكتشفة: ${f.length} من ${e}${f.length ? ` (${f.map(bay).join('، ')})` : ''}. الفائتة: ${e} − ${f.length} = ${m.length} (${m.map(bay).join('، ')}). ${EX.ar}`;
};

const EQ_SAY = {
  fr: { place: (n) => `Trouvés à leur place : ${n} sur ${LISTED} attendus. On écrit la date, l’état et une photo si l’état a changé. Personne à interroger.`, ailleurs: (n) => `Trouvés ailleurs : ${n} sur ${LISTED}. Rien n’est perdu : on écrit le lieu réel, puis on demande au responsable de la pièce si l’objet reste ou rentre.`, absent: (n) => `Non trouvés : ${LISTED} − ${howMany('place')} − ${howMany('ailleurs')} = ${n}. On garde le dernier lieu et le dernier détenteur connus, et on leur demande d’abord. Une personne décide, à une date fixée.`, inconnu: (n) => `Trouvés mais inconnus de la liste : ${n}. On pose une étiquette, on prend une photo, et l’on cherche d’où vient l’objet avant de l’ajouter.` },
  en: { place: (n) => `Found in place: ${n} of ${LISTED} expected. The date, the condition and a photo if the condition changed are written. Nobody to question.`, ailleurs: (n) => `Found elsewhere: ${n} of ${LISTED}. Nothing is lost: the real place is written, then the person in charge of the room says whether the object stays or goes back.`, absent: (n) => `Not found: ${LISTED} − ${howMany('place')} − ${howMany('ailleurs')} = ${n}. The last known place and holder are kept, and they are asked first. A person decides, on a set date.`, inconnu: (n) => `Found but unknown to the list: ${n}. A label is stuck, a photo is taken, and the origin of the object is looked for before it is added.` },
  ar: { place: (n) => `وُجدت في مكانها: ${n} من ${LISTED} منتظرة. نكتب التاريخ والحالة، وصورة إذا تغيّرت الحالة. ولا أحد نسأله.`, ailleurs: (n) => `وُجدت في مكان آخر: ${n} من ${LISTED}. لم يضع شيء: نكتب المكان الحقيقي، ثم نسأل مسؤول القاعة هل يبقى الشيء أم يعود.`, absent: (n) => `لم توجد: ${LISTED} − ${howMany('place')} − ${howMany('ailleurs')} = ${n}. نحتفظ بآخر مكان وآخر حائز معروفين، ونسألهما أولاً. ويقرّر شخص في تاريخ محدّد.`, inconnu: (n) => `وُجدت وليست في القائمة: ${n}. نلصق بطاقة ونأخذ صورة، ونبحث من أين جاء الشيء قبل إضافته.` },
};
const eqSay = (l) => (k) => `${EQ_SAY[l][k](howMany(k))} ${EX[l]}`;

export const CONTROLS = {
  fr: {
    facade: { label: 'Le dépôt est partagé', options: ['Tout le monde part de la porte', 'Feuilles par étagère', 'Zones avec un état, à 11 h', 'Zones avec un état, le soir'], say: faSay('fr') },
    douze: { label: 'Sur la feuille, « 12 » veut dire', options: ['12 pièces', '12 cartons fermés', '12 cartons, dont 1 ouvert', '9 cartons et 3 pièces'], say: doSay('fr') },
    photo: { label: 'Heure de la photo du stock', format: (v) => clock('fr', v), say: phSay('fr') },
    second: { label: 'On recompte si', options: ['Grand écart', 'Article important', 'Se trompe souvent', 'Nouveau compteur'], say: reSay('fr') },
    materiel: { label: 'L’objet est', options: ['Trouvé à sa place', 'Trouvé ailleurs', 'Non trouvé', 'Trouvé mais inconnu'], say: eqSay('fr') },
  },
  en: {
    facade: { label: 'The depot is shared', options: ['Everyone starts at the door', 'Paper sheets by shelf', 'Zones with a state, at 11:00', 'Zones with a state, evening'], say: faSay('en') },
    douze: { label: 'On the sheet, “12” means', options: ['12 pieces', '12 closed cartons', '12 cartons, 1 of them open', '9 cartons and 3 pieces'], say: doSay('en') },
    photo: { label: 'Time of the stock photo', format: (v) => clock('en', v), say: phSay('en') },
    second: { label: 'Recount if', options: ['Large difference', 'Important item', 'Often errs', 'New counter'], say: reSay('en') },
    materiel: { label: 'The object is', options: ['Found in place', 'Found elsewhere', 'Not found', 'Found but unknown'], say: eqSay('en') },
  },
  ar: {
    facade: { label: 'كيف يُقسَّم المستودع', options: ['الجميع يبدأ من الباب', 'أوراق حسب الرفّ', 'مناطق لها حالة، الساعة 11', 'مناطق لها حالة، في المساء'], say: faSay('ar') },
    douze: { label: 'معنى «12» على الورقة', options: ['12 قطعة', '12 كرتوناً مغلقاً', '12 كرتوناً، أحدها مفتوح', '9 كراتين و3 قطع'], say: doSay('ar') },
    photo: { label: 'ساعة صورة المخزون', format: (v) => clock('ar', v), say: phSay('ar') },
    second: { label: 'نعيد العدّ إذا', options: ['فارق كبير', 'سلعة مهمة', 'يكثر فيها الخطأ', 'عامل جديد'], say: reSay('ar') },
    materiel: { label: 'الشيء', options: ['وُجد في مكانه', 'وُجد في مكان آخر', 'لم يوجد', 'وُجد وهو مجهول'], say: eqSay('ar') },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Stock, magasin, matériel · 2027', title: ['Logiciel', 'd’inventaire'], titleSize: 126, subtitle: ['Combien, compté par qui,', 'et peut-on le croire ?'] },
    facade: { title: 'Le dépôt, le soir de l’inventaire', header: 'Une fenêtre = un rayon. Quatre allées, 24 rayons.', aisle: 'Allée', alt: 'Façade de 24 fenêtres, une par rayon du dépôt. Tout le monde part de la porte : 6 rayons comptés deux fois, 12 une fois, 6 jamais. Feuilles par étagère : 2 deux fois, 19 une fois, 3 jamais, et un total juste par hasard. Zones avec un état : chaque rayon compté une fois.', once: 'une fois', twice: 'deux fois', never: { porte: 'jamais', feuilles: 'jamais', onze: 'pas encore', soir: 'jamais' }, sumL: 'Total compté', expL: 'Attendu', verdict: { porte: 'Personne ne sait où est l’erreur', feuilles: 'Juste par hasard, faux dans 5 rayons', onze: 'Une avancée, pas encore un total', soir: 'Chaque rayon a une équipe et une heure' }, line1: 'Un total ne dit jamais où il est faux.', foot: '✓ une fois · ×2 deux fois · 0 jamais · ? à recompter' },
    douze: { title: 'Une feuille, « 12 », quatre vérités', header: 'Un disjoncteur, vendu par cartons de 10. La fenêtre du rayon B1.', alt: 'Une fenêtre ouverte sur une étagère, et une feuille qui dit 12. Douze pièces font 12, douze cartons font 120, onze cartons et 4 pièces font 114, neuf cartons et 3 pièces font 93.', sheet: 'La feuille', real: 'En pièces', gap: 'Écart', ask: 'Ce que l’application demande', carton: 'Cartons de 10', piece: 'Pièces', line1: 'Le nombre sans son unité n’est pas un nombre.', foot: 'Deux cases au lieu d’une, et la question disparaît.' },
    photo: { title: 'La photo, puis le panier', header: 'Une lampe, six mouvements écrits, un rayon compté à 16 h.', alt: 'Une rue la nuit, le portail du dépôt et un camion. Les mouvements avant l’heure de la photo sont dans le stock théorique, les autres vont dans un panier à part. Photo à 8 h : 60 attendues, 156 comptées, 96 dans le panier.', photo: 'La photo', basket: 'Le panier', empty: 'vide', counted: 'compté', no: 'Sans coupure', yes: 'Avec le panier', false0: 'aucun écart', falseP: 'faux écart, en trop', falseM: 'faux écart, en moins', ok: 'écart zéro', truck: 'camion', line1: 'Une heure écrite vaut mieux qu’un portail fermé.', foot: 'Le camion de 11 h 10 entre, mais il entre à part.' },
    second: { title: 'Deux immeubles, deux équipes', header: 'À gauche, le premier comptage. À droite, le second.', alt: 'Deux façades de 24 fenêtres. À gauche les 24 rayons comptés une première fois, avec 6 erreurs connues par construction. À droite les rayons envoyés au second comptage. Grand écart et article important : 8 rayons recomptés, 4 erreurs trouvées sur 6.', first: 'Premier comptage', secondT: 'Second comptage', rules: ['Grand écart', 'Important', 'Se trompe souvent', 'Nouveau compteur'], again: 'recomptés', caught: 'trouvées', escaped: 'manquées', line1: 'Une erreur en C6 passe à travers les quatre règles.', foot: '✓ d’accord · ≠ erreur trouvée · ! erreur manquée' },
    materiel: { title: 'Le matériel : ici, ailleurs, absent, inconnu', header: 'Une école, quatre pièces, 20 objets sur la liste.', alt: 'Coupe de quatre pièces d’une école la nuit. 14 objets trouvés à leur place, 3 ailleurs, 3 non trouvés, 2 inconnus de la liste. 14 + 3 + 3 = 20 attendus, 14 + 3 + 2 = 19 vus.', rooms: ['Accueil', 'Classe', 'Atelier', 'Réserve'], names: ['à sa place', 'ailleurs', 'non trouvé', 'inconnu'], rows: ['On écrit', 'On demande', 'Ensuite'], cells: { place: ['date, état, photo si l’état change', 'à personne', 'rien, l’objet reste sur la liste'], ailleurs: ['le lieu réel, à côté du lieu prévu', 'au responsable de la pièce', 'il reste là, ou il rentre'], absent: ['le dernier lieu et le dernier détenteur', 'à ce détenteur, sans accuser', 'une personne décide, à une date'], inconnu: ['une étiquette, une photo, le lieu', 'qui l’a apporté, et quand', 'on l’ajoute, ou on le rend'] }, line1: '14 + 3 + 3 = 20 attendus. 14 + 3 + 2 = 19 vus.', foot: 'Quatre résultats, jamais un seul nombre.' },
  },
  en: {
    cover: { eyebrow: 'Stock, shop, equipment · 2027', title: ['Inventory', 'software'], titleSize: 138, subtitle: ['How many, counted by whom,', 'and can we believe it?'] },
    facade: { title: 'The depot, on the evening of the count', header: 'One window = one bay. Four aisles, 24 bays.', aisle: 'Aisle', alt: 'A façade of 24 windows, one per bay of the depot. Everyone starts at the door: 6 bays counted twice, 12 once, 6 never. Paper sheets by shelf: 2 twice, 19 once, 3 never, and a total that is right by luck. Zones with a state: every bay counted once.', once: 'once', twice: 'twice', never: { porte: 'never', feuilles: 'never', onze: 'not yet', soir: 'never' }, sumL: 'Total counted', expL: 'Expected', verdict: { porte: 'Nobody knows where the error is', feuilles: 'Right by luck, wrong in 5 bays', onze: 'Progress, not a total yet', soir: 'Every bay has a team and a time' }, line1: 'A total never says where it is wrong.', foot: '✓ once · ×2 twice · 0 never · ? to recount' },
    douze: { title: 'One sheet, “12”, four truths', header: 'A breaker, sold by cartons of 10. The window of bay B1.', alt: 'A window open on a shelf, and a sheet that says 12. Twelve pieces make 12, twelve cartons make 120, eleven cartons and 4 pieces make 114, nine cartons and 3 pieces make 93.', sheet: 'The sheet', real: 'In pieces', gap: 'Gap', ask: 'What the application asks', carton: 'Cartons of 10', piece: 'Pieces', line1: 'A number without its unit is not a number.', foot: 'Two boxes instead of one, and the question is gone.' },
    photo: { title: 'The photo, then the basket', header: 'One lamp, six written movements, one bay counted at 16:00.', alt: 'A street at night, the gate of the depot and a truck. The movements before the time of the photo are in the theoretical stock, the others go into a separate basket. Photo at 8:00: 60 expected, 156 counted, 96 in the basket.', photo: 'The photo', basket: 'The basket', empty: 'empty', counted: 'counted', no: 'Without a cut-off', yes: 'With the basket', false0: 'no difference', falseP: 'false difference, too many', falseM: 'false difference, missing', ok: 'zero difference', truck: 'truck', line1: 'A written time is better than a locked gate.', foot: 'The 11:10 truck comes in, but it comes in apart.' },
    second: { title: 'Two buildings, two teams', header: 'On the left, the first count. On the right, the second.', alt: 'Two façades of 24 windows. On the left the 24 bays counted a first time, with 6 errors known by construction. On the right the bays sent to the second count. Large difference and important item: 8 bays recounted, 4 errors found out of 6.', first: 'First count', secondT: 'Second count', rules: ['Large difference', 'Important', 'Often errs', 'New counter'], again: 'recounted', caught: 'found', escaped: 'missed', line1: 'One error, in C6, slips through all four rules.', foot: '✓ agreed · ≠ error found · ! error missed' },
    materiel: { title: 'Equipment: here, elsewhere, absent, unknown', header: 'A school, four rooms, 20 objects on the list.', alt: 'Cutaway of four rooms of a school at night. 14 objects found in place, 3 elsewhere, 3 not found, 2 unknown to the list. 14 + 3 + 3 = 20 expected, 14 + 3 + 2 = 19 seen.', rooms: ['Reception', 'Classroom', 'Workshop', 'Store room'], names: ['in place', 'elsewhere', 'not found', 'unknown'], rows: ['We write', 'We ask', 'Then'], cells: { place: ['date, condition, photo if it changed', 'nobody', 'nothing, it stays on the list'], ailleurs: ['the real place, next to the planned one', 'the person in charge of the room', 'it stays there, or it goes back'], absent: ['the last place and the last holder', 'that holder, without accusing', 'a person decides, on a date'], inconnu: ['a label, a photo, the place', 'who brought it, and when', 'it is added, or given back'] }, line1: '14 + 3 + 3 = 20 expected. 14 + 3 + 2 = 19 seen.', foot: 'Four results, never a single number.' },
  },
  ar: {
    cover: { eyebrow: 'المخزون والمحل والعتاد · 2027', title: ['برنامج', 'جرد المخزون'], titleSize: 118, subtitle: ['كم العدد، ومن عدّه،', 'وهل يمكن تصديقه؟'] },
    facade: { title: 'المستودع في مساء الجرد', header: 'كل نافذة رفّ واحد. أربعة ممرات، و24 رفّاً.', aisle: 'الممر', alt: 'واجهة من 24 نافذة، نافذة لكل رفّ في المستودع. الجميع يبدأ من الباب: 6 رفوف عُدّت مرتين، و12 مرة واحدة، و6 لم تُعدّ أبداً. أوراق حسب الرفّ: 2 مرتين، و19 مرة، و3 أبداً، ومجموع صحيح بالصدفة. مناطق لها حالة: كل رفّ عُدّ مرة واحدة.', once: 'مرة واحدة', twice: 'مرتين', never: { porte: 'أبداً', feuilles: 'أبداً', onze: 'ليس بعد', soir: 'أبداً' }, sumL: 'المجموع المعدود', expL: 'المنتظر', verdict: { porte: 'لا أحد يعرف أين الخطأ', feuilles: 'صحيح بالصدفة، وخاطئ في 5 رفوف', onze: 'تقدّم في العمل، وليس مجموعاً بعد', soir: 'لكل رفّ فريق وساعة' }, line1: 'المجموع لا يقول أبداً أين يقع الخطأ.', foot: '✓ مرة · ×2 مرتين · 0 أبداً · ? يُعاد عدّه' },
    douze: { title: 'ورقة واحدة، «12»، وأربع حقائق', header: 'قاطع كهربائي يباع بكراتين من 10. نافذة الرفّ B1.', alt: 'نافذة مفتوحة على رفّ، وورقة تقول 12. اثنتا عشرة قطعة تساوي 12، واثنا عشر كرتوناً تساوي 120، وأحد عشر كرتوناً و4 قطع تساوي 114، وتسعة كراتين و3 قطع تساوي 93.', sheet: 'الورقة', real: 'بالقطع', gap: 'الفارق', ask: 'ما يسأل عنه التطبيق', carton: 'كراتين من 10', piece: 'قطع', line1: 'العدد من دون وحدته ليس عدداً.', foot: 'خانتان بدل خانة واحدة، فيختفي السؤال.' },
    photo: { title: 'الصورة ثم السلة', header: 'مصباح واحد، وست حركات مكتوبة، ورفّ عُدّ عند الساعة 16:00.', alt: 'شارع في الليل، وبوابة المستودع، وشاحنة. الحركات التي سبقت ساعة الصورة داخلة في المخزون النظري، والأخرى توضع في سلة منفصلة. صورة عند الساعة 8:00: المنتظر 60، والمعدود 156، وفي السلة 96.', photo: 'الصورة', basket: 'السلة', empty: 'فارغة', counted: 'المعدود', no: 'من دون توقيف', yes: 'مع السلة', false0: 'لا فارق', falseP: 'فارق وهمي، زيادة', falseM: 'فارق وهمي، نقص', ok: 'الفارق صفر', truck: 'الشاحنة', line1: 'ساعة مكتوبة خير من بوابة مغلقة.', foot: 'شاحنة 11:10 تدخل، لكنها تدخل على حدة.' },
    second: { title: 'بنايتان وفريقان', header: 'في الجهة الأولى العدّ الأول، وفي الثانية إعادة العدّ.', alt: 'واجهتان من 24 نافذة. في الأولى الرفوف الـ 24 بعد العدّ الأول، وفيها 6 أخطاء معروفة لأننا وضعناها. وفي الثانية الرفوف المرسلة إلى إعادة العدّ. فارق كبير وسلعة مهمة: أُعيد عدّ 8 رفوف، واكتُشفت 4 أخطاء من 6.', first: 'العدّ الأول', secondT: 'إعادة العدّ', rules: ['فارق كبير', 'سلعة مهمة', 'يكثر الخطأ', 'عامل جديد'], again: 'أُعيد عدّها', caught: 'مكتشفة', escaped: 'فائتة', line1: 'خطأ واحد، في C6، يفلت من القواعد الأربع.', foot: '✓ اتفاق · ≠ خطأ مكتشف · ! خطأ فائت' },
    materiel: { title: 'العتاد: هنا، أو في مكان آخر، أو غائب، أو مجهول', header: 'مدرسة، وأربع قاعات، و20 شيئاً في القائمة.', alt: 'مقطع لأربع قاعات في مدرسة ليلاً. 14 شيئاً في مكانه، و3 في مكان آخر، و3 لم توجد، و2 ليسا في القائمة. 14 + 3 + 3 = 20 منتظرة، 14 + 3 + 2 = 19 مشاهدة.', rooms: ['الاستقبال', 'القسم', 'الورشة', 'المخزن'], names: ['في مكانه', 'مكان آخر', 'لم يوجد', 'مجهول'], rows: ['نكتب', 'نسأل', 'ثم'], cells: { place: ['التاريخ والحالة، وصورة إن تغيّرت', 'لا أحد', 'لا شيء، يبقى في القائمة'], ailleurs: ['المكان الحقيقي بجانب المكان المقرّر', 'مسؤول القاعة', 'يبقى هناك أو يعود'], absent: ['آخر مكان وآخر حائز', 'ذلك الحائز، دون اتهام', 'يقرّر شخص، في تاريخ محدّد'], inconnu: ['بطاقة وصورة ومكان', 'من أحضره ومتى', 'يُضاف إلى القائمة أو يُعاد'] }, line1: 'المنتظر 20، والمشاهَد 19.', foot: 'أربع نتائج، لا رقم واحد أبداً.' },
  },
};
