// Data and words of the figures of hse.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Everything is a constructed example: the workshop, the two rounds, the twenty actions, the six
// months, the scores and the equipment card are invented to explain how an HSE tool is built. None is an accident
// statistic, a market figure, a rule or a result obtained by anybody. No amount of money, no percentage.
const iso = (x) => '⁦' + x + '⁩';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const num = (lang) => (x) => (lang === 'ar' ? iso(x) : String(x));

// ── 1. near misses and open dangers, month after month ────────────────────
export const MO = { start: 30, got: [4, 9, 15, 20, 22, 24], done: [6, 10, 17, 24, 29, 30], min: 1, max: 6, def: 2 };
export const openAt = (m) => MO.got.slice(0, m).reduce((s, x, i) => s + x - MO.done[i], MO.start);
export const boardDays = (m) => 30 * m; // the sign on the wall, with months of thirty days

// ── 2. from the report to the action: what leaks at each joint, out of twenty ──
export const AC = { total: 20, running: 2, leak: { resp: 7, date: 5, preuve: 3, verif: 2 } };
export const AC_OPT = ['resp', 'date', 'preuve', 'verif'];
export const AC_DEF = { resp: true, date: true, preuve: false, verif: false };
export const AC_COMBOS = span(0, 15).map((b) => Object.fromEntries(AC_OPT.map((o, i) => [o, !!(b & (1 << i))])));
export const acKey = (s) => AC_OPT.map((o) => (s[o] ? 1 : 0)).join('');
export const closed = (s) => AC_OPT.reduce((n, o) => n - (s[o] ? 0 : AC.leak[o]), AC.total - AC.running);

// ── 3. the risk grid: probability × severity, one to five ─────────────────
export const RK_OPT = ['rien', 'panneau', 'garde', 'sol'];
export const RK_DEF = 'rien';
export const RK = { rien: { p: 4, g: 5 }, panneau: { p: 3, g: 5 }, garde: { p: 2, g: 5 }, sol: { p: 2, g: 2 } };
export const score = (k) => RK[k].p * RK[k].g;
export const LIMIT = { act: 15, reduce: 8 }; // set by the company
export const level = (n) => (n >= LIMIT.act ? 'act' : n >= LIMIT.reduce ? 'reduce' : 'watch');

// ── 4. the round: eight points, two rounds, one sheet filled in at the desk ──
export const RD = { points: 8, danger: 6, a: [0, 4, 9, 13, 18, 24, 29, 34], b: [0, 5, 9, 14, 20, 25, 29, 33], desk: 1 };
export const lasts = (r) => r[r.length - 1] - r[0];

// ── 5. one person's equipment card. st: ok, past (date passed), none (never handed over) ──
export const EQ = ['casque', 'lunettes', 'antibruit', 'masque', 'gilet', 'gants', 'harnais', 'chaussures'];
export const CARD = {
  casque: { size: '', given: '01/26', change: '01/28', st: 'ok' },
  lunettes: { size: '', given: '03/26', change: '03/27', st: 'ok' },
  antibruit: { size: '', given: '03/26', change: '03/27', st: 'ok' },
  masque: { size: '', given: '', change: '', st: 'none' },
  gilet: { size: 'L', given: '01/26', change: '01/27', st: 'ok' },
  gants: { size: '9', given: '11/26', change: '02/27', st: 'ok' },
  harnais: { size: 'L', given: '10/25', change: '10/26', st: 'past' },
  chaussures: { size: '43', given: '01/26', change: '01/27', st: 'ok' },
};
export const TASK_OPT = ['camion', 'hauteur', 'poncer'];
export const TASK_DEF = 'hauteur';
export const TASK = {
  camion: ['casque', 'gilet', 'gants', 'chaussures'],
  hauteur: ['casque', 'gants', 'harnais', 'chaussures'],
  poncer: ['lunettes', 'antibruit', 'masque', 'gants', 'chaussures'],
};
export const need = (k) => TASK[k].length;
export const good = (k) => TASK[k].filter((e) => CARD[e].st === 'ok').length;

// ── the sentences under the controls ──────────────────────────────────────
function moSay(lang, m) {
  const N = num(lang); const r = MO.got[m - 1]; const t = MO.done[m - 1]; const o = openAt(m); const p = openAt(m - 1); const d = boardDays(m);
  if (lang === 'fr') return `Mois ${m} : ${r} signalements reçus, ${t} dangers traités. ${p} + ${r} − ${t} = ${o} dangers encore ouverts. Le panneau de l’entrée affiche ${d} jours sans accident : il ne dit rien de ces ${o} dangers. ${EX.fr}`;
  if (lang === 'en') return `Month ${m}: ${r} reports received, ${t} dangers dealt with. ${p} + ${r} − ${t} = ${o} dangers still open. The sign at the entrance shows ${d} days without an accident: it says nothing about those ${o} dangers. ${EX.en}`;
  return `الشهر ${N(m)}: وصل ${N(r)} من البلاغات، وعولج ${N(t)} من الأخطار. ${iso(`${p} + ${r} − ${t} = ${o}`)}: هذا عدد الأخطار التي بقيت مفتوحة. ولوحة المدخل تعرض ${N(d)} يوماً دون حادث، ولا تقول شيئاً عن هذه الأخطار. ${EX.ar}`;
}

const LEAK = {
  fr: { resp: 'que personne ne prend', date: 'remises à plus tard', preuve: 'dites faites, sans trace', verif: 'faites, mais le danger est resté' },
  en: { resp: 'that nobody takes', date: 'put off until later', preuve: 'said to be done, no trace', verif: 'done, but the danger stayed' },
  ar: { resp: 'لا أحد يتولّاها', date: 'مؤجَّلة إلى وقت لاحق', preuve: 'قيل إنها أُنجزت، بلا أثر', verif: 'أُنجزت وبقي الخطر' },
};
function acSay(lang, s) {
  const N = num(lang); const n = closed(s); const off = AC_OPT.filter((o) => !s[o]);
  const sum = [AC.total, AC.running, ...off.map((o) => AC.leak[o])].join(' − ') + ` = ${n}`;
  const what = off.map((o) => (lang === 'ar' ? `${N(AC.leak[o])} ${LEAK.ar[o]}` : `${AC.leak[o]} ${LEAK[lang][o]}`));
  if (lang === 'fr') return `${n} action${n > 1 ? 's' : ''} vraiment réglée${n > 1 ? 's' : ''} sur ${AC.total}. ${off.length ? `Ce qui fuit : ${what.join(' ; ')}.` : 'Rien ne fuit.'} ${AC.running} sont encore en cours, avec un nom et une date visibles${off.includes('resp') || off.includes('date') ? ' quand ils existent' : ''}. ${sum}. ${EX.fr}`;
  if (lang === 'en') return `${n} action${n > 1 ? 's' : ''} really settled out of ${AC.total}. ${off.length ? `What leaks: ${what.join('; ')}.` : 'Nothing leaks.'} ${AC.running} are still under way, with a visible name and date${off.includes('resp') || off.includes('date') ? ' when they exist' : ''}. ${sum}. ${EX.en}`;
  return `الإجراءات التي سُوّيت فعلاً: ${N(n)} من ${N(AC.total)}. ${off.length ? `ما يتسرّب: ${what.join('؛ ')}.` : 'لا شيء يتسرّب.'} و${N(AC.running)} ما زالا قيد الإنجاز${off.includes('resp') || off.includes('date') ? '' : '، باسم وتاريخ ظاهرين'}. ${iso(sum)}. ${EX.ar}`;
}

const RK_SAY = {
  fr: {
    rien: 'Rien n’est changé : la personne charge des palettes au bord d’une mezzanine ouverte.',
    panneau: 'Un panneau rappelle le danger. Le bord est toujours ouvert : la case bouge d’une colonne et reste dans la zone « agir maintenant ».',
    garde: 'Un garde-corps ferme le bord. Une chute resterait aussi grave ; elle devient moins probable.',
    sol: 'La palette se prépare au sol : on ne travaille plus au bord. Il reste un autre risque, le passage du chariot, qui se note aussi.',
  },
  en: {
    rien: 'Nothing is changed: the person loads pallets at the edge of an open mezzanine.',
    panneau: 'A sign recalls the danger. The edge is still open: the square moves by one column and stays in the “act now” area.',
    garde: 'A guard rail closes the edge. A fall would be just as serious; it becomes less likely.',
    sol: 'The pallet is prepared on the ground: nobody works at the edge any more. Another risk remains, the passing forklift, and it is scored too.',
  },
  ar: {
    rien: 'لم يتغيّر شيء: شخص يحمّل المنصّات الخشبية عند حافة طابق نصفي مفتوحة.',
    panneau: 'لافتة تذكّر بالخطر. والحافة ما زالت مفتوحة: تتحرّك الخانة عموداً واحداً وتبقى في منطقة «تصرّف الآن».',
    garde: 'حاجز واقٍ يغلق الحافة. السقوط يبقى بالخطورة نفسها، لكنه يصير أقلّ احتمالاً.',
    sol: 'تُحضَّر المنصّة على الأرض: لم يعد أحد يعمل عند الحافة. ويبقى خطر آخر هو مرور الرافعة الشوكية، وهو يُقيَّم أيضاً.',
  },
};
const LV = {
  fr: { act: 'agir maintenant', reduce: 'réduire, avec une date', watch: 'surveiller' },
  en: { act: 'act now', reduce: 'reduce, with a date', watch: 'keep watching' },
  ar: { act: 'تصرّف الآن', reduce: 'خفّض، بتاريخ', watch: 'راقب' },
};
function rkSay(lang, k) {
  const { p, g } = RK[k]; const n = score(k); const w = LV[lang][level(n)];
  if (lang === 'fr') return `${RK_SAY.fr[k]} Probabilité ${p} × gravité ${g} = ${n} : ${w}. ${EX.fr}`;
  if (lang === 'en') return `${RK_SAY.en[k]} Probability ${p} × severity ${g} = ${n}: ${w}. ${EX.en}`;
  return `${RK_SAY.ar[k]} الاحتمال ${iso(p)} والخطورة ${iso(g)}: ${iso(`${p} × ${g} = ${n}`)}، أي «${w}». ${EX.ar}`;
}

function eqSay(lang, k) {
  const N = num(lang); const a = need(k); const b = good(k);
  const T = {
    fr: { camion: `Décharger un camion demande ${a} équipements : casque, gilet, gants, chaussures. La carte en montre ${b} valables : rien ne manque de ce côté.`, hauteur: `Travailler en hauteur demande ${a} équipements : casque, gants, harnais, chaussures. La carte en montre ${b} valables : le harnais a passé la date fixée par l’entreprise. Le responsable HSE est prévenu et décide.`, poncer: `Poncer demande ${a} équipements : lunettes, antibruit, masque, gants, chaussures. La carte en montre ${b} valables : le masque n’a jamais été remis. Il se demande depuis cet écran.` },
    en: { camion: `Unloading a truck calls for ${a} items: helmet, vest, gloves, shoes. The card shows ${b} valid ones: nothing is missing on that side.`, hauteur: `Working at height calls for ${a} items: helmet, gloves, harness, shoes. The card shows ${b} valid ones: the harness is past the date set by the company. The HSE officer is told and decides.`, poncer: `Sanding calls for ${a} items: glasses, ear defenders, mask, gloves, shoes. The card shows ${b} valid ones: the mask was never handed over. It is requested from this screen.` },
    ar: { camion: `تفريغ شاحنة يتطلّب ${N(a)} معدّات: خوذة وسترة وقفازات وحذاء. والبطاقة تُظهر ${N(b)} صالحة: لا ينقص شيء من هذه الجهة.`, hauteur: `العمل في الارتفاع يتطلّب ${N(a)} معدّات: خوذة وقفازات وحزام أمان وحذاء. والبطاقة تُظهر ${N(b)} صالحة: تجاوز الحزام التاريخ الذي حدّدته المؤسسة. يُبلَّغ مسؤول السلامة وهو من يقرّر.`, poncer: `الصنفرة تتطلّب ${N(a)} معدّات: نظارات وواقي أذن وكمامة وقفازات وحذاء. والبطاقة تُظهر ${N(b)} صالحة: الكمامة لم تُسلَّم قط. وتُطلب من هذه الشاشة.` },
  };
  return `${T[lang][k]} ${EX[lang]}`;
}

export const CONTROLS = {
  fr: {
    mois: { label: 'Mois', format: (v) => `${v}`, say: (v) => moSay('fr', v) },
    actions: { label: 'Chaque action a', options: ['un responsable', 'une date', 'une preuve', 'une vérification'], say: (s) => acSay('fr', s) },
    risque: { label: 'La mesure', options: ['Ne rien changer', 'Un panneau', 'Un garde-corps', 'Faire la tâche au sol'], say: (k) => rkSay('fr', k) },
    carte: { label: 'Le travail prévu', options: ['Décharger un camion', 'Travailler en hauteur', 'Poncer'], say: (k) => eqSay('fr', k) },
  },
  en: {
    mois: { label: 'Month', format: (v) => `${v}`, say: (v) => moSay('en', v) },
    actions: { label: 'Every action has', options: ['an owner', 'a date', 'a proof', 'a check'], say: (s) => acSay('en', s) },
    risque: { label: 'The measure', options: ['Change nothing', 'A sign', 'A guard rail', 'Do the task on the ground'], say: (k) => rkSay('en', k) },
    carte: { label: 'The planned work', options: ['Unload a truck', 'Work at height', 'Sanding'], say: (k) => eqSay('en', k) },
  },
  ar: {
    mois: { label: 'الشهر', format: (v) => iso(v), say: (v) => moSay('ar', v) },
    actions: { label: 'لكل إجراء', options: ['مسؤول', 'تاريخ', 'دليل', 'تحقّق'], say: (s) => acSay('ar', s) },
    risque: { label: 'الإجراء الوقائي', options: ['لا تغيير', 'لافتة', 'حاجز واقٍ', 'إنجاز المهمة على الأرض'], say: (k) => rkSay('ar', k) },
    carte: { label: 'العمل المقرّر', options: ['تفريغ شاحنة', 'العمل في الارتفاع', 'الصنفرة'], say: (k) => eqSay('ar', k) },
  },
};

const G = MO.got; const O = span(1, 6).map(openAt); const S = (k) => score(k);
const none = closed({}); const all = closed({ resp: true, date: true, preuve: true, verif: true });

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'HSE et QHSE · Algérie · 2027', title: ['Logiciel', 'HSE'], titleSize: 104, subtitle: ['Un danger vu, une photo,', 'un responsable, une date,', 'et quelqu’un qui vérifie', 'que le danger a disparu'], screen: 'Signaler', steps: ['Photo', 'Lieu', 'Envoyer'], seen: 'vu', fixed: 'vérifié' },
    mois: {
      title: 'On signale plus, il reste moins de dangers',
      alt: `Six mois construits pour l’exemple. Signalements reçus chaque mois : ${G.join(', ')}. Dangers encore ouverts à la fin de chaque mois : ${O.join(', ')}, pour ${MO.start} au départ. Le panneau « jours sans accident » affiche de ${boardDays(1)} à ${boardDays(6)} et ne dit rien des dangers ouverts. Exemple construit.`,
      header: 'Faites avancer les mois · exemple construit', lead: 'Les signalements montent : les gens parlent enfin.',
      got: 'signalements reçus', left: 'dangers encore ouverts', month: (i) => `mois ${i}`, box: 'La boîte du mois', floor: 'Encore ouverts', sign: 'jours sans accident', signNote: ['Le panneau compte les jours.', 'Il ne compte pas les dangers.'],
      line1: 'Un mois sans signalement est d’abord un mois de silence.', foot: 'Exemple construit : six mois et nombres inventés.',
    },
    actions: {
      title: 'Vingt actions décidées, combien de réglées ?',
      alt: `Un tuyau porte ${AC.total} actions décidées à travers quatre joints. Sans responsable, ${AC.leak.resp} fuient ; sans date, ${AC.leak.date} ; sans preuve, ${AC.leak.preuve} ; sans vérification, ${AC.leak.verif}. ${AC.running} sont encore en cours. Avec les quatre joints, ${all} actions sont vraiment réglées ; sans aucun, ${none}. Exemple construit.`,
      header: 'Serrez ou desserrez chaque joint · exemple construit', lead: 'Chaque joint oublié laisse fuir des actions sans bruit.',
      decided: `${AC.total} décidées`, joint: { resp: 'responsable', date: 'date', preuve: 'preuve', verif: 'vérification' },
      list: LEAK.fr, ok: (j) => `${j} : tient`, done: 'vraiment réglées', on: `sur ${AC.total}`, running: `et ${AC.running} encore en cours`,
      line1: 'Une action dite faite n’est pas une action vérifiée.', foot: 'Exemple construit : actions et pertes inventées.',
    },
    risque: {
      title: 'La même tâche, quatre réponses',
      alt: `Une grille de cinq sur cinq : probabilité en largeur, gravité en hauteur. Une personne charge des palettes au bord d’une mezzanine ouverte. Ne rien changer : 4 × 5 = ${S('rien')}. Un panneau : 3 × 5 = ${S('panneau')}. Un garde-corps : 2 × 5 = ${S('garde')}. Faire la tâche au sol : 2 × 2 = ${S('sol')}. À partir de ${LIMIT.act}, agir maintenant ; de ${LIMIT.reduce} à ${LIMIT.act - 1}, réduire avec une date ; en dessous, surveiller. Exemple construit.`,
      header: 'Choisissez une mesure · exemple construit', lead: 'Charger des palettes au bord d’une mezzanine.',
      p: 'probabilité', g: 'gravité', before: 'avant', now: { rien: 'bord ouvert', panneau: 'un panneau', garde: 'un garde-corps', sol: 'au sol' }, lv: LV.fr, sum: (k) => `${RK[k].p} × ${RK[k].g} = ${S(k)}`,
      line1: 'Un panneau prévient. Il ne ferme pas le bord.', foot: 'Exemple construit : grille, seuils et notes inventés.',
    },
    ronde: {
      title: 'La ronde passe, le même danger revient',
      alt: `Plan d’un atelier construit pour l’exemple, avec ${RD.points} points de ronde : quai, stock, produits, armoire électrique, issue, compresseur, machines, allée. Au point ${RD.danger}, le compresseur, de l’huile est vue au sol le lundi, puis de nouveau le jeudi. La ronde du lundi dure ${lasts(RD.a)} minutes, celle du jeudi ${lasts(RD.b)} minutes. Une feuille remplie au bureau donne ${RD.points} réponses en ${RD.desk} minute. Exemple construit.`,
      header: `${RD.points} points, deux rondes · exemple construit`, lead: 'De l’huile au point 6, le lundi. Et encore le jeudi.',
      zone: ['Quai', 'Stock', 'Produits', 'Armoire', 'Issue', 'Compresseur', 'Machines', 'Allée'],
      when: 'À quelle minute chaque point a été lu', mon: 'lundi', thu: 'jeudi', desk: 'au bureau', min: (x) => `${x} min`, twice: 'même point, même danger : on rouvre l’action',
      line1: 'Le rythme des lectures suffit. Personne n’est suivi.', foot: 'Exemple construit : plan, rondes et minutes inventés.',
    },
    carte: {
      title: 'La carte d’équipement, avant le travail',
      alt: `La carte d’équipement d’une personne, construite pour l’exemple, en décembre 2026 : casque, lunettes, antibruit, gilet, gants et chaussures valables ; harnais dont la date est passée ; masque jamais remis. Décharger un camion demande ${need('camion')} équipements, ${good('camion')} sont valables. Travailler en hauteur en demande ${need('hauteur')}, ${good('hauteur')} sont valables. Poncer en demande ${need('poncer')}, ${good('poncer')} sont valables. Exemple construit.`,
      header: 'Choisissez le travail prévu · exemple construit', lead: 'L’écran compare ce qu’il faut et ce que la personne a.',
      who: 'Agent 014 · décembre 2026', col: ['équipement', 'taille', 'remis', 'à changer'],
      eq: { casque: 'casque', lunettes: 'lunettes', antibruit: 'antibruit', masque: 'masque', gilet: 'gilet', gants: 'gants', harnais: 'harnais', chaussures: 'chaussures' },
      never: 'jamais remis', signed: 'reçu et signé', res: (k) => `${good(k)} valables sur ${need(k)} demandés`, st: { camion: 'Rien ne manque de ce côté', hauteur: 'Harnais : date passée', poncer: 'Masque : jamais remis' },
      line1: 'L’entreprise fixe la liste et les dates, pas le logiciel.', foot: 'Exemple construit : personne, dates et listes inventées.',
    },
  },
  en: {
    cover: { eyebrow: 'HSE and QHSE · Algeria · 2027', title: ['HSE', 'software'], titleSize: 104, subtitle: ['A danger seen, a photo,', 'an owner, a date,', 'and somebody who checks', 'that the danger is gone'], screen: 'Report', steps: ['Photo', 'Place', 'Send'], seen: 'seen', fixed: 'checked' },
    mois: {
      title: 'More reports, fewer dangers left open',
      alt: `Six months constructed for the example. Reports received each month: ${G.join(', ')}. Dangers still open at the end of each month: ${O.join(', ')}, from ${MO.start} at the start. The “days without an accident” sign goes from ${boardDays(1)} to ${boardDays(6)} and says nothing about open dangers. Constructed example.`,
      header: 'Move the months forward · constructed example', lead: 'Reports go up: people are finally speaking.',
      got: 'reports received', left: 'dangers still open', month: (i) => `month ${i}`, box: 'This month’s box', floor: 'Still open', sign: 'accident-free days', signNote: ['The sign counts days.', 'It does not count dangers.'],
      line1: 'A month with no report is first of all a month of silence.', foot: 'Constructed example: six months, invented numbers.',
    },
    actions: {
      title: 'Twenty actions decided, how many settled?',
      alt: `A pipe carries ${AC.total} decided actions through four joints. Without an owner, ${AC.leak.resp} leak; without a date, ${AC.leak.date}; without a proof, ${AC.leak.preuve}; without a check, ${AC.leak.verif}. ${AC.running} are still under way. With all four joints, ${all} actions are really settled; with none, ${none}. Constructed example.`,
      header: 'Tighten or loosen each joint · constructed example', lead: 'Every joint forgotten lets actions leak without a sound.',
      decided: `${AC.total} decided`, joint: { resp: 'owner', date: 'date', preuve: 'proof', verif: 'check' },
      list: LEAK.en, ok: (j) => `${j}: holds`, done: 'really settled', on: `out of ${AC.total}`, running: `and ${AC.running} still under way`,
      line1: 'An action said to be done is not an action checked.', foot: 'Constructed example: actions and losses invented.',
    },
    risque: {
      title: 'The same task, four answers',
      alt: `A five by five grid: probability across, severity upwards. A person loads pallets at the edge of an open mezzanine. Change nothing: 4 × 5 = ${S('rien')}. A sign: 3 × 5 = ${S('panneau')}. A guard rail: 2 × 5 = ${S('garde')}. Do the task on the ground: 2 × 2 = ${S('sol')}. From ${LIMIT.act} up, act now; from ${LIMIT.reduce} to ${LIMIT.act - 1}, reduce with a date; below that, keep watching. Constructed example.`,
      header: 'Choose a measure · constructed example', lead: 'Loading pallets at the edge of a mezzanine.',
      p: 'probability', g: 'severity', before: 'before', now: { rien: 'open edge', panneau: 'a sign', garde: 'a guard rail', sol: 'on the ground' }, lv: LV.en, sum: (k) => `${RK[k].p} × ${RK[k].g} = ${S(k)}`,
      line1: 'A sign warns. It does not close the edge.', foot: 'Constructed example: grid, thresholds and scores invented.',
    },
    ronde: {
      title: 'The round goes by, the same danger is back',
      alt: `Plan of a workshop constructed for the example, with ${RD.points} round points: dock, store, chemicals, electrical cabinet, exit, compressor, machines, aisle. At point ${RD.danger}, the compressor, oil is seen on the floor on Monday, then again on Thursday. Monday’s round takes ${lasts(RD.a)} minutes, Thursday’s ${lasts(RD.b)} minutes. A sheet filled in at the desk gives ${RD.points} answers in ${RD.desk} minute. Constructed example.`,
      header: `${RD.points} points, two rounds · constructed example`, lead: 'Oil at point 6 on Monday. And again on Thursday.',
      zone: ['Dock', 'Store', 'Chemicals', 'Cabinet', 'Exit', 'Compressor', 'Machines', 'Aisle'],
      when: 'At which minute each point was read', mon: 'Monday', thu: 'Thursday', desk: 'at the desk', min: (x) => `${x} min`, twice: 'same point, same danger: the action is reopened',
      line1: 'The rhythm of the readings is enough. Nobody is tracked.', foot: 'Constructed example: plan, rounds and minutes invented.',
    },
    carte: {
      title: 'The equipment card, before the work',
      alt: `One person’s equipment card, constructed for the example, in December 2026: helmet, glasses, ear defenders, vest, gloves and shoes valid; harness past its date; mask never handed over. Unloading a truck calls for ${need('camion')} items, ${good('camion')} are valid. Working at height calls for ${need('hauteur')}, ${good('hauteur')} are valid. Sanding calls for ${need('poncer')}, ${good('poncer')} are valid. Constructed example.`,
      header: 'Choose the planned work · constructed example', lead: 'The screen compares what is needed with what the person has.',
      who: 'Worker 014 · December 2026', col: ['item', 'size', 'given', 'replace'],
      eq: { casque: 'helmet', lunettes: 'glasses', antibruit: 'ear defender', masque: 'mask', gilet: 'vest', gants: 'gloves', harnais: 'harness', chaussures: 'shoes' },
      never: 'never handed over', signed: 'received, signed', res: (k) => `${good(k)} valid out of ${need(k)} needed`, st: { camion: 'Nothing missing on that side', hauteur: 'Harness: date passed', poncer: 'Mask: never handed over' },
      line1: 'The company sets the list and the dates, not the software.', foot: 'Constructed example: person, dates and lists invented.',
    },
  },
  ar: {
    cover: { eyebrow: `الصحة والسلامة والبيئة · الجزائر · ${iso(2027)}`, title: ['برنامج', iso('HSE')], titleSize: 104, subtitle: ['خطر شوهد، وصورة،', 'ومسؤول، وتاريخ،', 'وشخص يتحقّق', 'من أن الخطر زال'], screen: 'بلّغ', steps: ['صورة', 'مكان', 'إرسال'], seen: 'شوهد', fixed: 'تمّ التحقّق' },
    mois: {
      title: 'بلاغات أكثر، وأخطار مفتوحة أقلّ',
      alt: `ستة أشهر مركّبة للمثال. البلاغات الواصلة كل شهر: ${G.map((x) => iso(x)).join('، ')}. والأخطار التي بقيت مفتوحة في نهاية كل شهر: ${O.map((x) => iso(x)).join('، ')}، بعد أن كانت ${iso(MO.start)} في البداية. ولوحة «أيام دون حادث» تنتقل من ${iso(boardDays(1))} إلى ${iso(boardDays(6))} ولا تقول شيئاً عن الأخطار المفتوحة. مثال مركّب.`,
      header: 'قدّموا الأشهر · مثال مركّب', lead: 'البلاغات ترتفع: لقد بدأ الناس يتكلّمون.',
      got: 'البلاغات الواصلة', left: 'الأخطار المفتوحة', month: (i) => `الشهر ${iso(i)}`, box: 'صندوق الشهر', floor: 'ما زالت مفتوحة', sign: 'يوماً دون حادث', signNote: ['اللوحة تعدّ الأيام.', 'ولا تعدّ الأخطار.'],
      line1: 'شهر بلا بلاغات هو قبل كل شيء شهر من الصمت.', foot: 'مثال مركّب: الأشهر والأعداد من الخيال.',
    },
    actions: {
      title: 'عشرون إجراءً مقرّراً، فكم سُوّي منها؟',
      alt: `أنبوب يحمل ${iso(AC.total)} إجراءً مقرّراً عبر أربع وصلات. دون مسؤول يتسرّب ${iso(AC.leak.resp)}، ودون تاريخ ${iso(AC.leak.date)}، ودون دليل ${iso(AC.leak.preuve)}، ودون تحقّق ${iso(AC.leak.verif)}. و${iso(AC.running)} ما زالا قيد الإنجاز. بالوصلات الأربع يُسوّى فعلاً ${iso(all)}، ودون أي وصلة ${iso(none)}. مثال مركّب.`,
      header: 'شدّوا كل وصلة أو أرخوها · مثال مركّب', lead: 'كل وصلة منسيّة تُسرّب إجراءات دون صوت.',
      decided: `${iso(AC.total)} مقرّرة`, joint: { resp: 'مسؤول', date: 'تاريخ', preuve: 'دليل', verif: 'تحقّق' },
      list: LEAK.ar, ok: (j) => `${j}: وصلة محكمة`, done: 'سُوّيت فعلاً', on: `من ${iso(AC.total)}`, running: `و${iso(AC.running)} قيد الإنجاز`,
      line1: 'إجراء قيل إنه أُنجز ليس إجراءً جرى التحقّق منه.', foot: 'مثال مركّب: الإجراءات والتسرّبات من الخيال.',
    },
    risque: {
      title: 'المهمة نفسها، وأربع حالات',
      alt: `شبكة من خمس خانات في خمس: الاحتمال أفقياً والخطورة عمودياً. شخص يحمّل المنصّات الخشبية عند حافة طابق نصفي مفتوحة. دون تغيير: ${iso(`4 × 5 = ${S('rien')}`)}. لافتة: ${iso(`3 × 5 = ${S('panneau')}`)}. حاجز واقٍ: ${iso(`2 × 5 = ${S('garde')}`)}. إنجاز المهمة على الأرض: ${iso(`2 × 2 = ${S('sol')}`)}. ابتداءً من ${iso(LIMIT.act)} تصرّف الآن؛ ومن ${iso(LIMIT.reduce)} إلى ${iso(LIMIT.act - 1)} خفّض بتاريخ؛ وما دون ذلك راقب. مثال مركّب.`,
      header: 'اختاروا الإجراء · مثال مركّب', lead: 'تحميل منصّات خشبية عند حافة طابق نصفي.',
      p: 'الاحتمال', g: 'الخطورة', before: 'قبل', now: { rien: 'حافة مفتوحة', panneau: 'لافتة', garde: 'حاجز واقٍ', sol: 'على الأرض' }, lv: LV.ar, sum: (k) => iso(`${RK[k].p} × ${RK[k].g} = ${S(k)}`),
      line1: 'اللافتة تُنبّه. لكنها لا تغلق الحافة.', foot: 'مثال مركّب: الشبكة والحدود والدرجات من الخيال.',
    },
    ronde: {
      title: 'تمرّ الجولة، ويعود الخطر نفسه',
      alt: `مخطّط ورشة مركّب للمثال، فيه ${iso(RD.points)} نقاط للجولة: الرصيف، والمخزن، والمواد، والخزانة الكهربائية، والمخرج، والضاغط، والآلات، والممرّ. عند النقطة ${iso(RD.danger)}، أي الضاغط، شوهد زيت على الأرض يوم الاثنين، ثم من جديد يوم الخميس. دامت جولة الاثنين ${iso(lasts(RD.a))} دقيقة، وجولة الخميس ${iso(lasts(RD.b))} دقيقة. أما ورقة مُلئت في المكتب فتعطي ${iso(RD.points)} أجوبة في دقيقة واحدة. مثال مركّب.`,
      header: `${iso(RD.points)} نقاط وجولتان · مثال مركّب`, lead: `زيت عند النقطة ${iso(6)} يوم الاثنين، ثم يوم الخميس أيضاً.`,
      zone: ['الرصيف', 'المخزن', 'المواد', 'الكهرباء', 'المخرج', 'الضاغط', 'الآلات', 'الممرّ'],
      when: 'في أي دقيقة قُرئت كل نقطة', mon: 'الاثنين', thu: 'الخميس', desk: 'في المكتب', min: (x) => `${iso(x)} د`, twice: 'النقطة نفسها والخطر نفسه: يُعاد فتح الإجراء',
      line1: 'إيقاع القراءات يكفي. ولا أحد يُتتبَّع.', foot: 'مثال مركّب: المخطّط والجولتان والدقائق من الخيال.',
    },
    carte: {
      title: 'بطاقة المعدّات، قبل العمل',
      alt: `بطاقة معدّات شخص واحد، مركّبة للمثال، في ديسمبر ${iso(2026)}: الخوذة والنظارات وواقي الأذن والسترة والقفازات والحذاء صالحة؛ وحزام الأمان تجاوز تاريخه؛ والكمامة لم تُسلَّم قط. تفريغ شاحنة يتطلّب ${iso(need('camion'))} معدّات، منها ${iso(good('camion'))} صالحة. والعمل في الارتفاع يتطلّب ${iso(need('hauteur'))}، منها ${iso(good('hauteur'))} صالحة. والصنفرة تتطلّب ${iso(need('poncer'))}، منها ${iso(good('poncer'))} صالحة. مثال مركّب.`,
      header: 'اختاروا العمل المقرّر · مثال مركّب', lead: 'الشاشة تقارن ما يلزم بما يملكه الشخص.',
      who: `العامل ${iso('014')} · ديسمبر ${iso(2026)}`, col: ['المعدّة', 'المقاس', 'التسليم', 'التغيير'],
      eq: { casque: 'خوذة', lunettes: 'نظارات', antibruit: 'واقي أذن', masque: 'كمامة', gilet: 'سترة', gants: 'قفازات', harnais: 'حزام أمان', chaussures: 'حذاء' },
      never: 'لم تُسلَّم قط', signed: 'استلم ووقّع', res: (k) => `${iso(good(k))} صالحة من ${iso(need(k))} مطلوبة`, st: { camion: 'لا ينقص شيء من هذه الجهة', hauteur: 'حزام الأمان: تجاوز التاريخ', poncer: 'الكمامة: لم تُسلَّم قط' },
      line1: 'المؤسسة تحدّد القائمة والتواريخ، لا البرنامج.', foot: 'مثال مركّب: الشخص والتواريخ والقوائم من الخيال.',
    },
  },
};
