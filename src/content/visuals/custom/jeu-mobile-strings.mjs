// Data and words of the figures of jeu-mobile.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the jump, the ten levels, the hundred players, the
// eight testers and the four scores are invented to explain how a mobile game is built. None is a benchmark, a market
// figure or a result obtained by anybody. No amount of money, no percentage, no store figure.
const iso = (x) => '⁦' + x + '⁩';
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const NB = '\u00A0';
const big = (lang, x) => { const p = String(x).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : NB); return lang === 'ar' ? iso(p) : p; };

// ── 1. from grey shapes to the dressed game: three versions of the prototype, eight people each time ──
export const TEST = { people: 8, again: [2, 3, 6] };

// ── 2. the touch and the jump. Distances in pixels of the game, time in milliseconds ──
export const JUMP = { speed: 300, length: 180, height: 100, obW: 30, obH: 50, before: 90, min: 0, max: 300, step: 20, def: 80 };
export const arc = (u) => (u <= 0 || u >= JUMP.length ? 0 : (4 * JUMP.height * u * (JUMP.length - u)) / JUMP.length ** 2);
export const jumpState = (d) => {
  const run = (JUMP.speed * d) / 1000; // what the character runs before leaving the ground
  const u = JUMP.before - JUMP.obW / 2 - run; // distance flown when the obstacle is reached
  const feet = Math.round(arc(u));
  return { run, u, feet, ok: feet >= JUMP.obH, gap: Math.abs(feet - JUMP.obH) };
};
export const JUMP_VS = span(JUMP.min, JUMP.max, JUMP.step);
export const JUMP_LAST = Math.max(...JUMP_VS.filter((v) => jumpState(v).ok)); // last delay that still clears
export const JUMP_FIRST = JUMP_LAST + JUMP.step; // first delay that hits

// ── 3. the kind of game and what it is built with: 2 needed, 1 optional, 0 not needed ──
export const KIND_OPT = ['action', 'plateau', 'quiz', 'duel'];
export const KIND_DEF = 'action';
export const PARTS = ['engine', 'app', 'web', 'content', 'server', 'live'];
export const KIND = {
  action: { engine: 2, app: 0, web: 0, content: 2, server: 1, live: 0 },
  plateau: { engine: 1, app: 2, web: 0, content: 2, server: 2, live: 0 },
  quiz: { engine: 0, app: 1, web: 2, content: 2, server: 2, live: 0 },
  duel: { engine: 2, app: 0, web: 0, content: 2, server: 2, live: 2 },
};

// ── 4. ten levels, one hundred players: how hard each level is (1 to 10), how many still play after it ──
export const LV_START = 100;
export const LV_OPT = ['mur', 'plat', 'regle'];
export const LV_DEF = 'mur';
export const LV = {
  mur: { hard: [1, 2, 2, 9, 8, 9, 8, 9, 9, 10], still: [94, 88, 82, 31, 27, 24, 22, 20, 19, 18] },
  plat: { hard: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2], still: [96, 90, 81, 70, 59, 48, 38, 30, 23, 17] },
  regle: { hard: [1, 2, 3, 2, 4, 5, 3, 5, 7, 5], still: [95, 91, 87, 82, 78, 75, 70, 67, 64, 60] },
};
export const lost = (k) => LV[k].still.map((x, i) => (i ? LV[k].still[i - 1] : LV_START) - x);
export const worst = (k) => { const l = lost(k); const m = Math.max(...l); return { level: l.indexOf(m) + 1, n: m }; };
export const endOf = (k) => LV[k].still[9];

// ── 5. who decides the score: four players, three checks on the server ──
export const CH_OPT = ['unique', 'rejeu', 'rythme'];
export const SC = { p1: 1240, p2: 980, times: 3, p3: 999999, p3real: 310, p4: 4600 };
export const CH_COMBOS = span(0, 7).map((b) => ({ unique: !!(b & 1), rejeu: !!(b & 2), rythme: !!(b & 4) }));
export const chKey = (s) => CH_OPT.map((o) => (s[o] ? 1 : 0)).join('');
export const board = (s) => {
  const v = [SC.p1, s.unique ? SC.p2 : SC.p2 * SC.times, s.rejeu ? null : SC.p3, s.rythme ? null : SC.p4];
  const order = v.map((x, i) => [x, i]).filter(([x]) => x !== null).sort((a, b) => b[0] - a[0]);
  return v.map((x, i) => ({ score: x, rank: x === null ? 0 : order.findIndex(([, j]) => j === i) + 1 }));
};

// ── words ────────────────────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

function jumpSay(lang, d) {
  const k = jumpState(d); const N = (x) => (lang === 'ar' ? iso(x) : String(x));
  if (lang === 'fr') {
    const h = `Délai : ${d} ms. Le personnage court encore ${k.run} px avant de quitter le sol.`;
    if (k.ok) return `${h} En arrivant à l’obstacle, ses pieds sont à ${k.feet} px, pour un obstacle de ${JUMP.obH} px : il passe, avec ${k.gap} px de marge. ${EX.fr}`;
    if (!k.feet) return `${h} Il est encore au sol en arrivant à l’obstacle : il le heurte. Le joueur a pourtant touché l’écran au bon moment. ${EX.fr}`;
    return `${h} En arrivant à l’obstacle, ses pieds ne sont qu’à ${k.feet} px, pour un obstacle de ${JUMP.obH} px : il le heurte, il manque ${k.gap} px. Le joueur a pourtant touché l’écran au bon moment. ${EX.fr}`;
  }
  if (lang === 'en') {
    const h = `Delay: ${d} ms. The character runs another ${k.run} px before leaving the ground.`;
    if (k.ok) return `${h} When it reaches the obstacle, its feet are at ${k.feet} px and the obstacle is ${JUMP.obH} px high: it clears it, with ${k.gap} px to spare. ${EX.en}`;
    if (!k.feet) return `${h} It is still on the ground when it reaches the obstacle: it hits it. Yet the player touched the screen at the right moment. ${EX.en}`;
    return `${h} When it reaches the obstacle, its feet are only at ${k.feet} px and the obstacle is ${JUMP.obH} px high: it hits it, ${k.gap} px short. Yet the player touched the screen at the right moment. ${EX.en}`;
  }
  const h = `التأخّر: ${N(d)} ملّي ثانية. تجري الشخصية ${N(k.run)} بكسل أخرى قبل أن تترك الأرض.`;
  if (k.ok) return `${h} عند وصولها إلى الحاجز تكون قدماها على ارتفاع ${N(k.feet)} بكسل، وارتفاع الحاجز ${N(JUMP.obH)}: تمرّ، بهامش ${N(k.gap)} بكسل. ${EX.ar}`;
  if (!k.feet) return `${h} تصل إلى الحاجز وهي ما زالت على الأرض فتصطدم به. ومع ذلك لمس اللاعب الشاشة في الوقت الصحيح. ${EX.ar}`;
  return `${h} عند وصولها إلى الحاجز لا يتجاوز ارتفاع قدميها ${N(k.feet)} بكسل، وارتفاع الحاجز ${N(JUMP.obH)}: تصطدم به، وينقصها ${N(k.gap)} بكسل. ومع ذلك لمس اللاعب الشاشة في الوقت الصحيح. ${EX.ar}`;
}

const KIND_SAY = {
  fr: {
    action: 'Course, saut, action : un moteur de jeu tient le mouvement et l’animation, et les niveaux sont des fichiers. Un serveur devient nécessaire le jour où il y a un classement ou une sauvegarde en ligne.',
    plateau: 'Cartes, plateau ou mots, chacun son tour : une application iOS et Android ordinaire suffit souvent ; un moteur de jeu reste une option si l’animation compte. Un serveur garde la partie entre les deux joueurs.',
    quiz: 'Quiz ou concours d’une marque : une page web s’ouvre depuis un lien ou un code QR ; l’application est une option si le jeu doit rester sur le téléphone. Les questions, les bonnes réponses et les participations restent sur le serveur.',
    duel: 'Duel en direct : un moteur de jeu, des contenus, un serveur, et une pièce de plus, la partie en temps réel. C’est cette pièce qui change la nature du projet.',
  },
  en: {
    action: 'Running, jumping, action: a game engine handles movement and animation, and levels are files. A server becomes necessary the day there is a leaderboard or an online save.',
    plateau: 'Cards, boards or words, one turn each: an ordinary iOS and Android app is often enough; a game engine remains an option if animation matters. A server keeps the game between the two players.',
    quiz: 'A brand’s quiz or contest: a web page opens from a link or a QR code; the app is an option if the game must stay on the phone. The questions, the right answers and the entries stay on the server.',
    duel: 'A live duel: a game engine, content, a server, and one more part, the real-time match. That part is what changes the nature of the project.',
  },
  ar: {
    action: 'ألعاب الجري والقفز والحركة: محرّك الألعاب يتولّى الحركة والرسوم المتحركة، والمستويات ملفات. ويصير الخادم ضرورياً يوم تكون هناك لوحة ترتيب أو حفظ على الإنترنت.',
    plateau: 'ألعاب الورق أو الرقعة أو الكلمات، بالتناوب: كثيراً ما يكفي تطبيق عادي على iOS وAndroid؛ ويبقى محرّك الألعاب خياراً إذا كانت الحركة مهمّة. والخادم يحفظ المباراة بين اللاعبَين.',
    quiz: 'لعبة أسئلة أو مسابقة لعلامة تجارية: صفحة ويب تُفتح من رابط أو من رمز QR؛ والتطبيق خيار إذا كان يجب أن تبقى اللعبة على الهاتف. وتبقى الأسئلة والأجوبة الصحيحة والمشاركات على الخادم.',
    duel: 'مبارزة مباشرة: محرّك ألعاب، ومحتوى، وخادم، وقطعة إضافية هي المباراة في الزمن الحقيقي. وهذه القطعة هي التي تغيّر طبيعة المشروع.',
  },
};

function lvSay(lang, k) {
  const w = worst(k); const e = endOf(k); const N = (x) => (lang === 'ar' ? iso(x) : String(x));
  const after = LV[k].still[w.level - 1]; const pre = w.level > 1 ? LV[k].still[w.level - 2] : LV_START;
  if (lang === 'fr') {
    if (k === 'mur') return `Le mur : le niveau ${w.level} est bien plus dur que le ${w.level - 1}. Sur ${LV_START} joueurs, ${pre} y arrivent et ${after} en sortent : ${w.n} s’arrêtent là. À la fin du niveau 10, il en reste ${e}. ${EX.fr}`;
    if (k === 'plat') return `Toujours pareil : aucun niveau n’est dur, aucun n’apporte du nouveau. Personne ne bute, mais les joueurs partent un peu à chaque niveau. À la fin du niveau 10, il en reste ${e} sur ${LV_START}, un de moins qu’avec le mur. ${EX.fr}`;
    return `Monter, puis souffler : un niveau plus dur est suivi d’un niveau plus calme. Aucun niveau ne perd plus de ${w.n} joueurs. À la fin du niveau 10, il en reste ${e} sur ${LV_START}. ${EX.fr}`;
  }
  if (lang === 'en') {
    if (k === 'mur') return `The wall: level ${w.level} is far harder than level ${w.level - 1}. Out of ${LV_START} players, ${pre} reach it and ${after} get past it: ${w.n} stop there. At the end of level 10, ${e} are left. ${EX.en}`;
    if (k === 'plat') return `Always the same: no level is hard, none brings anything new. Nobody gets stuck, but players drift away a little at each level. At the end of level 10, ${e} out of ${LV_START} are left, one fewer than with the wall. ${EX.en}`;
    return `Climb, then breathe: a harder level is followed by a calmer one. No level loses more than ${w.n} players. At the end of level 10, ${e} out of ${LV_START} are left. ${EX.en}`;
  }
  if (k === 'mur') return `الجدار: المستوى ${N(w.level)} أصعب بكثير من المستوى ${N(w.level - 1)}. من ${N(LV_START)} لاعب، يصل إليه ${N(pre)} ويتجاوزه ${N(after)}: يتوقّف هناك ${N(w.n)}. وفي نهاية المستوى ${N(10)} يبقى ${N(e)}. ${EX.ar}`;
  if (k === 'plat') return `دائماً الشيء نفسه: لا مستوى صعب، ولا مستوى يأتي بجديد. لا أحد يتعثّر، لكن اللاعبين يغادرون شيئاً فشيئاً عند كل مستوى. وفي نهاية المستوى ${N(10)} يبقى ${N(e)} من ${N(LV_START)}، أي أقلّ بواحد من حالة الجدار. ${EX.ar}`;
  return `صعود ثم استراحة: بعد المستوى الأصعب يأتي مستوى أهدأ. لا يخسر أي مستوى أكثر من ${N(w.n)} لاعبين. وفي نهاية المستوى ${N(10)} يبقى ${N(e)} من ${N(LV_START)}. ${EX.ar}`;
}

function chSay(lang, s) {
  const b = board(s); const first = b.findIndex((x) => x.rank === 1); const N = (x) => big(lang, x); const p1 = b[0].rank;
  const out = [];
  if (lang === 'fr') {
    out.push(`Premier du classement : Joueur ${first + 1}, avec ${N(b[first].score)} points. Joueur 1, qui a joué normalement, est ${p1 === 1 ? 'premier' : `${p1}e`}.`);
    out.push(s.rejeu ? `Le faux score est refusé : les coups rejoués donnent ${SC.p3real}, pas ${N(SC.p3)}.` : `Le téléphone de Joueur 3 annonce ${N(SC.p3)} et le serveur le croit.`);
    out.push(s.unique ? 'La même partie envoyée trois fois compte une fois.' : `La même partie envoyée trois fois compte trois fois : 3 × ${SC.p2} = ${N(SC.p2 * SC.times)}.`);
    out.push(s.rythme ? 'Le robot est mis à part, une personne regarde.' : 'Le robot joue des coups valables, à un rythme qu’aucun doigt ne tient.');
  } else if (lang === 'en') {
    const ord = ['', '1st', '2nd', '3rd', '4th'];
    out.push(`Top of the leaderboard: Player ${first + 1}, with ${N(b[first].score)} points. Player 1, who played normally, is ${ord[p1]}.`);
    out.push(s.rejeu ? `The fake score is refused: the replayed moves give ${SC.p3real}, not ${N(SC.p3)}.` : `Player 3’s phone announces ${N(SC.p3)} and the server believes it.`);
    out.push(s.unique ? 'The same game sent three times counts once.' : `The same game sent three times counts three times: 3 × ${SC.p2} = ${N(SC.p2 * SC.times)}.`);
    out.push(s.rythme ? 'The bot is set aside and a person looks at it.' : 'The bot plays valid moves, at a pace no finger can keep.');
  } else {
    const ord = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع'];
    out.push(`أول لوحة الترتيب: اللاعب ${iso(first + 1)}، بـ${N(b[first].score)} نقطة. واللاعب ${iso(1)}، الذي لعب بشكل عادي، هو ${ord[p1]}.`);
    out.push(s.rejeu ? `النتيجة المزيّفة مرفوضة: إعادة لعب الحركات تعطي ${iso(SC.p3real)}، لا ${N(SC.p3)}.` : `هاتف اللاعب ${iso(3)} يعلن ${N(SC.p3)} والخادم يصدّقه.`);
    out.push(s.unique ? 'المباراة نفسها المرسلة ثلاث مرات تُحسب مرة واحدة.' : `المباراة نفسها المرسلة ثلاث مرات تُحسب ثلاث مرات: ${iso(`3 × ${SC.p2} = ${big('fr', SC.p2 * SC.times)}`)}.`);
    out.push(s.rythme ? 'الروبوت موضوع جانباً، وينظر فيه شخص.' : 'الروبوت يلعب حركات صحيحة، بإيقاع لا يقدر عليه أي إصبع.');
  }
  return [...out, EX[lang]].join(' ');
}

export const CONTROLS = {
  fr: {
    saut: { label: 'Délai entre le doigt et le saut', format: (v) => `${v} ms`, say: (v) => jumpSay('fr', v) },
    moteur: { label: 'Votre jeu', options: ['Course, saut, action', 'Cartes, plateau, mots', 'Quiz ou concours', 'Duel en direct'], say: (k) => KIND_SAY.fr[k] },
    niveaux: { label: 'La difficulté', options: ['Un mur au niveau 4', 'Toujours pareil', 'Monter, puis souffler'], say: (k) => lvSay('fr', k) },
    triche: { label: 'Le serveur', options: ['compte une partie une seule fois', 'rejoue les coups', 'regarde le rythme'], say: (s) => chSay('fr', s) },
  },
  en: {
    saut: { label: 'Delay between finger and jump', format: (v) => `${v} ms`, say: (v) => jumpSay('en', v) },
    moteur: { label: 'Your game', options: ['Running, jumping, action', 'Cards, boards, words', 'Quiz or contest', 'Live duel'], say: (k) => KIND_SAY.en[k] },
    niveaux: { label: 'Difficulty', options: ['A wall at level 4', 'Always the same', 'Climb, then breathe'], say: (k) => lvSay('en', k) },
    triche: { label: 'The server', options: ['counts a game only once', 'replays the moves', 'looks at the pace'], say: (s) => chSay('en', s) },
  },
  ar: {
    saut: { label: 'التأخّر بين الإصبع والقفزة', format: (v) => `${iso(v)} ملّي ثانية`, say: (v) => jumpSay('ar', v) },
    moteur: { label: 'لعبتكم', options: ['جري وقفز وحركة', 'ورق أو رقعة أو كلمات', 'أسئلة أو مسابقة', 'مبارزة مباشرة'], say: (k) => KIND_SAY.ar[k] },
    niveaux: { label: 'الصعوبة', options: [`جدار في المستوى ${iso(4)}`, 'دائماً الشيء نفسه', 'صعود ثم استراحة'], say: (k) => lvSay('ar', k) },
    triche: { label: 'الخادم', options: ['يحسب المباراة مرة واحدة', 'يعيد لعب الحركات', 'ينظر إلى الإيقاع'], say: (s) => chSay('ar', s) },
  },
};

const J0 = jumpState(0); const JL = jumpState(JUMP_LAST); const JF = jumpState(JUMP_FIRST);

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Jeu mobile · Algérie · 2027', title: ['Créer un', 'jeu mobile'], titleSize: 88, subtitle: ['D’abord des formes grises', 'que l’on a envie de rejouer,', 'ensuite les dessins, les niveaux,', 'les scores et les stores'], left: 'prototype', right: 'jeu' },
    habillage: {
      title: 'Le même jeu, avant et après les dessins',
      alt: `Deux fois la même scène, construite pour l’exemple : un personnage saute de terrasse en terrasse et ramasse trois objets. En haut, le prototype : des rectangles gris, un carré, trois ronds. En bas, le jeu habillé : une ville la nuit, un chat, des étoiles, du linge et des fenêtres allumées. Les positions et les sauts sont exactement les mêmes. Dessous, trois versions du prototype essayées par ${TEST.people} personnes chacune : ${TEST.again[0]} relancent une partie d’elles-mêmes avec la version 1, ${TEST.again[1]} avec la version 2, ${TEST.again[2]} avec la version 3. Les dessins ne commencent qu’après. Exemple construit.`,
      header: 'Mêmes sauts, mêmes distances · exemple construit', lead: 'Le plaisir se règle en haut. Le bas ne le crée pas, il l’habille.',
      up: 'Prototype : des formes grises', down: 'Le même jeu, habillé',
      ask: `Qui relance une partie sans qu’on le lui demande ?`, ver: (i) => `Version ${i}`, res: (x) => `${x} sur ${TEST.people}`, what: ['saut trop lent', 'saut plus vif', 'terrasses plus proches'], go: 'on dessine',
      line1: 'On paie des dessins pour un jeu que l’on rejoue déjà en gris.', foot: 'Exemple construit : scène, versions et testeurs inventés.',
    },
    saut: {
      title: 'Le doigt était à l’heure, pas le jeu',
      alt: `Un personnage court à ${JUMP.speed} pixels par seconde vers un obstacle de ${JUMP.obH} pixels de haut. Le joueur touche l’écran au bon moment. Faites varier le délai entre le doigt et le saut, de ${JUMP.min} à ${JUMP.max} millisecondes. Sans délai, les pieds sont à ${J0.feet} pixels en arrivant à l’obstacle : il passe. À ${JUMP_LAST} millisecondes, ils sont à ${JL.feet} pixels : il passe de justesse. À ${JUMP_FIRST} millisecondes, ils sont à ${JF.feet} pixels : il heurte l’obstacle. Exemple construit.`,
      header: 'Faites varier le délai · exemple construit', lead: 'Le joueur touche toujours au même endroit, au bon moment.',
      touch: 'le doigt', leave: 'le départ du saut', scale: 'Temps entre le doigt et le saut', pass: 'il passe', hit: 'il heurte',
      feet: 'Pieds, en arrivant à l’obstacle', ob: 'Hauteur de l’obstacle', px: (x) => `${x} px`,
      state: (d) => { const k = jumpState(d); return k.ok ? `Il passe, avec ${k.gap} px de marge` : k.feet ? `Il heurte l’obstacle : ${k.gap} px manquent` : 'Il heurte l’obstacle, encore au sol'; },
      run: (d) => `couru avant le saut : ${jumpState(d).run} px`,
      line1: 'Le joueur ne dit pas « c’est lent ». Il dit « c’est injuste ».', foot: 'Exemple construit : vitesse, saut et obstacle inventés.',
    },
    moteur: {
      title: 'Le type de jeu choisit l’outil',
      alt: 'Quatre types de jeux et six pièces possibles : moteur de jeu, application iOS et Android ordinaire, page web, contenus modifiables, serveur, partie en temps réel. Course, saut, action : moteur et contenus nécessaires, serveur en option. Cartes, plateau ou mots, chacun son tour : application, contenus et serveur nécessaires, moteur en option. Quiz ou concours : page web, contenus et serveur nécessaires, application en option. Duel en direct : moteur, contenus, serveur et temps réel nécessaires. Exemple construit.',
      header: 'Choisissez un type de jeu · exemple construit', lead: 'Six pièces. Aucun jeu n’a besoin des six.',
      parts: { engine: ['Moteur de jeu', 'mouvement, chocs'], app: ['Application', 'écrans ordinaires'], web: ['Page web', 'un lien suffit'], content: ['Contenus', 'niveaux, questions'], server: ['Serveur', 'scores, comptes'], live: ['Temps réel', 'partie en direct'] },
      st: ['inutile ici', 'en option', 'nécessaire'],
      sum: { action: 'Un moteur de jeu et des niveaux en fichiers', plateau: 'Une application ordinaire et un serveur', quiz: 'Une page web, et les réponses sur le serveur', duel: 'Le même moteur, plus un serveur en direct' },
      line1: 'Chaque pièce ajoutée se construit, se teste et s’entretient.', foot: 'Exemple construit : cas courants, à revoir pour chaque jeu.',
    },
    niveaux: {
      title: 'Dix niveaux, cent joueurs',
      alt: `Trois façons de régler dix niveaux, et cent joueurs construits pour l’exemple. ${LV_OPT.map((k) => `${{ mur: 'Un mur au niveau 4', plat: 'Toujours pareil', regle: 'Monter, puis souffler' }[k]} : joueurs encore là après chaque niveau, ${LV[k].still.join(', ')}`).join('. ')}. Exemple construit.`,
      header: 'Choisissez une difficulté · exemple construit', lead: 'En haut, la difficulté. Dessous, ceux qui s’arrêtent à ce niveau.',
      hard: 'difficulté', stop: 'arrêts', lv: 'niveau', left: 'encore là après le niveau 10', on: `sur ${LV_START} au départ`,
      state: { mur: `Le niveau 4 perd ${worst('mur').n} joueurs à lui seul`, plat: 'Personne ne bute, tout le monde s’ennuie', regle: `Aucun niveau ne perd plus de ${worst('regle').n} joueurs` },
      line1: 'Une marche trop haute se corrige dans un fichier, pas dans le code.', foot: 'Exemple construit : niveaux, difficulté et joueurs inventés.',
    },
    triche: {
      title: 'Qui décide du score ?',
      alt: `Quatre joueurs construits pour l’exemple envoient un résultat. Joueur 1 joue une partie : ${big('fr', SC.p1)} points. Joueur 2 envoie trois fois la même partie de ${SC.p2} points. Joueur 3 envoie un faux score de ${big('fr', SC.p3)} ; ses coups valent ${SC.p3real}. Joueur 4 est un robot : ${big('fr', SC.p4)} points. Sans contrôle, le faux score est premier et Joueur 1 dernier. Avec les trois contrôles du serveur (compter une partie une seule fois, rejouer les coups, regarder le rythme), Joueur 1 est premier, Joueur 2 deuxième avec ${SC.p2} points, le faux score est refusé et le robot mis à part. Exemple construit.`,
      header: 'Allumez les contrôles du serveur · exemple construit', lead: 'Le téléphone envoie un résultat. Le serveur le croit, ou vérifie.',
      who: (i) => `Joueur ${i}`, sent: [['une partie', big('fr', SC.p1)], ['la même, 3 fois', `3 × ${SC.p2}`], ['un faux score', big('fr', SC.p3)], ['un robot', big('fr', SC.p4)]],
      gate: { unique: 'Une partie compte une seule fois', rejeu: 'Le serveur rejoue les coups', rythme: 'Le serveur regarde le rythme' }, off: 'éteint', on: 'allumé',
      n: (x) => big('fr', x), no: ['', '', 'refusé', 'mis à part'], rank: ['', '1er', '2e', '3e', '4e'], podium: 'Classement',
      line1: 'Un score envoyé est une déclaration. Des coups rejoués sont une preuve.', foot: 'Exemple construit : joueurs, scores et parties inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Mobile game · Algeria · 2027', title: ['Create a', 'mobile game'], titleSize: 74, subtitle: ['First, grey shapes that people', 'want to play again;', 'then the art, the levels,', 'the scores and the stores'], left: 'prototype', right: 'game' },
    habillage: {
      title: 'The same game, before and after the art',
      alt: `The same scene twice, constructed for the example: a character jumps from rooftop to rooftop and collects three objects. Above, the prototype: grey rectangles, a square, three circles. Below, the dressed game: a city at night, a cat, stars, washing lines and lit windows. Positions and jumps are exactly the same. Underneath, three versions of the prototype tried by ${TEST.people} people each: ${TEST.again[0]} start another game on their own with version 1, ${TEST.again[1]} with version 2, ${TEST.again[2]} with version 3. The art only starts after that. Constructed example.`,
      header: 'Same jumps, same distances · constructed example', lead: 'The fun is tuned above. Below does not create it, it dresses it.',
      up: 'Prototype: grey shapes', down: 'The same game, dressed',
      ask: 'Who starts another game without being asked?', ver: (i) => `Version ${i}`, res: (x) => `${x} out of ${TEST.people}`, what: ['jump too slow', 'snappier jump', 'closer rooftops'], go: 'art starts',
      line1: 'Pay for art once people replay the game in grey.', foot: 'Constructed example: scene, versions and testers invented.',
    },
    saut: {
      title: 'The finger was on time, the game was not',
      alt: `A character runs at ${JUMP.speed} pixels per second towards an obstacle ${JUMP.obH} pixels high. The player touches the screen at the right moment. Change the delay between the finger and the jump, from ${JUMP.min} to ${JUMP.max} milliseconds. With no delay, the feet are at ${J0.feet} pixels on reaching the obstacle: it clears it. At ${JUMP_LAST} milliseconds, they are at ${JL.feet} pixels: it only just clears it. At ${JUMP_FIRST} milliseconds, they are at ${JF.feet} pixels: it hits the obstacle. Constructed example.`,
      header: 'Change the delay · constructed example', lead: 'The player always touches at the same place, at the right moment.',
      touch: 'the finger', leave: 'the jump starts', scale: 'Time between finger and jump', pass: 'cleared', hit: 'hit',
      feet: 'Feet, on reaching the obstacle', ob: 'Height of the obstacle', px: (x) => `${x} px`,
      state: (d) => { const k = jumpState(d); return k.ok ? `It clears it, with ${k.gap} px to spare` : k.feet ? `It hits the obstacle, ${k.gap} px short` : 'It hits the obstacle, still on the ground'; },
      run: (d) => `run before the jump: ${jumpState(d).run} px`,
      line1: 'Players do not say “it is slow”. They say “it is unfair”.', foot: 'Constructed example: speed, jump and obstacle invented.',
    },
    moteur: {
      title: 'The kind of game picks the tool',
      alt: 'Four kinds of games and six possible parts: game engine, ordinary iOS and Android app, web page, editable content, server, real-time match. Running, jumping, action: engine and content needed, server optional. Cards, boards or words, one turn each: app, content and server needed, engine optional. Quiz or contest: web page, content and server needed, app optional. Live duel: engine, content, server and real time needed. Constructed example.',
      header: 'Choose a kind of game · constructed example', lead: 'Six parts. No game needs all six.',
      parts: { engine: ['Game engine', 'movement, hits'], app: ['App', 'ordinary screens'], web: ['Web page', 'a link is enough'], content: ['Content', 'levels, questions'], server: ['Server', 'scores, accounts'], live: ['Real time', 'live match'] },
      st: ['not needed here', 'optional', 'needed'],
      sum: { action: 'A game engine, and levels kept in files', plateau: 'An ordinary app and a server', quiz: 'A web page, with the answers on the server', duel: 'The same engine, plus a live server' },
      line1: 'Every part you add is built, tested and maintained.', foot: 'Constructed example: common cases, to review for each game.',
    },
    niveaux: {
      title: 'Ten levels, one hundred players',
      alt: `Three ways of tuning ten levels, and one hundred players constructed for the example. ${LV_OPT.map((k) => `${{ mur: 'A wall at level 4', plat: 'Always the same', regle: 'Climb, then breathe' }[k]}: players still there after each level, ${LV[k].still.join(', ')}`).join('. ')}. Constructed example.`,
      header: 'Choose a difficulty · constructed example', lead: 'Above, the difficulty. Below, those who stop at that level.',
      hard: 'difficulty', stop: 'stops', lv: 'level', left: 'still there after level 10', on: `out of ${LV_START} at the start`,
      state: { mur: `Level 4 alone loses ${worst('mur').n} players`, plat: 'Nobody gets stuck, everybody gets bored', regle: `No level loses more than ${worst('regle').n} players` },
      line1: 'A step that is too high is fixed in a file, not in the code.', foot: 'Constructed example: levels, difficulty and players invented.',
    },
    triche: {
      title: 'Who decides the score?',
      alt: `Four players constructed for the example send a result. Player 1 plays one game: ${big('en', SC.p1)} points. Player 2 sends the same ${SC.p2}-point game three times. Player 3 sends a fake score of ${big('en', SC.p3)}; the moves are worth ${SC.p3real}. Player 4 is a bot: ${big('en', SC.p4)} points. With no check, the fake score comes first and Player 1 last. With the server’s three checks (count a game only once, replay the moves, look at the pace), Player 1 is first, Player 2 second with ${SC.p2} points, the fake score is refused and the bot set aside. Constructed example.`,
      header: 'Turn the server’s checks on · constructed example', lead: 'The phone sends a result. The server believes it, or checks.',
      who: (i) => `Player ${i}`, sent: [['one game', big('en', SC.p1)], ['the same, 3 times', `3 × ${SC.p2}`], ['a fake score', big('en', SC.p3)], ['a bot', big('en', SC.p4)]],
      gate: { unique: 'A game counts only once', rejeu: 'The server replays the moves', rythme: 'The server looks at the pace' }, off: 'off', on: 'on',
      n: (x) => big('en', x), no: ['', '', 'refused', 'set aside'], rank: ['', '1st', '2nd', '3rd', '4th'], podium: 'Leaderboard',
      line1: 'A score that is sent is a claim. Moves that are replayed are proof.', foot: 'Constructed example: players, scores and games invented.',
    },
  },
  ar: {
    cover: { eyebrow: `لعبة للهاتف · الجزائر · ${iso(2027)}`, title: ['إنشاء لعبة', 'للهاتف'], titleSize: 84, subtitle: ['أولاً أشكال رمادية', 'يرغب الناس في لعبها من جديد،', 'ثم الرسوم والمستويات', 'والنقاط والمتاجر'], left: 'نموذج أولي', right: 'لعبة' },
    habillage: {
      title: 'اللعبة نفسها، قبل الرسوم وبعدها',
      alt: `المشهد نفسه مرتين، مركّب للمثال: شخصية تقفز من سطح إلى سطح وتجمع ثلاثة أشياء. في الأعلى النموذج الأولي: مستطيلات رمادية ومربّع وثلاث دوائر. وفي الأسفل اللعبة بعد الرسوم: مدينة في الليل، وقطّ، ونجوم، وغسيل منشور ونوافذ مضاءة. المواقع والقفزات هي نفسها تماماً. وتحت ذلك ثلاث نسخ من النموذج جرّب كل واحدة منها ${iso(TEST.people)} أشخاص: يعيد اللعب من تلقاء نفسه ${iso(TEST.again[0])} مع النسخة ${iso(1)}، و${iso(TEST.again[1])} مع النسخة ${iso(2)}، و${iso(TEST.again[2])} مع النسخة ${iso(3)}. ولا تبدأ الرسوم إلا بعد ذلك. مثال مركّب.`,
      header: 'القفزات نفسها والمسافات نفسها · مثال مركّب', lead: 'المتعة تُضبط في الأعلى. والأسفل لا يصنعها، بل يكسوها.',
      up: 'النموذج الأولي: أشكال رمادية', down: 'اللعبة نفسها بعد الرسوم',
      ask: 'من يعيد اللعب دون أن يطلب منه أحد؟', ver: (i) => `النسخة ${iso(i)}`, res: (x) => `${iso(x)} من ${iso(TEST.people)}`, what: ['قفزة بطيئة', 'قفزة أسرع', 'أسطح أقرب'], go: 'تبدأ الرسوم',
      line1: 'لا تبدأ الرسوم إلا حين يعيد الناس اللعبة وهي رمادية.', foot: 'مثال مركّب: المشهد والنسخ والمجرّبون من الخيال.',
    },
    saut: {
      title: 'الإصبع كان في الموعد، واللعبة لا',
      alt: `شخصية تجري بسرعة ${iso(JUMP.speed)} بكسل في الثانية نحو حاجز ارتفاعه ${iso(JUMP.obH)} بكسل. يلمس اللاعب الشاشة في الوقت الصحيح. غيّروا التأخّر بين الإصبع والقفزة، من ${iso(JUMP.min)} إلى ${iso(JUMP.max)} ملّي ثانية. دون تأخّر تكون القدمان على ارتفاع ${iso(J0.feet)} بكسل عند الوصول إلى الحاجز: تمرّ. وعند ${iso(JUMP_LAST)} ملّي ثانية تكونان على ${iso(JL.feet)} بكسل: تمرّ بصعوبة. وعند ${iso(JUMP_FIRST)} ملّي ثانية تكونان على ${iso(JF.feet)} بكسل: تصطدم بالحاجز. مثال مركّب.`,
      header: 'غيّروا التأخّر · مثال مركّب', lead: 'يلمس اللاعب دائماً في المكان نفسه وفي الوقت الصحيح.',
      touch: 'الإصبع', leave: 'انطلاق القفزة', scale: 'الوقت بين الإصبع والقفزة', pass: 'تمرّ', hit: 'تصطدم',
      feet: 'ارتفاع القدمين عند الحاجز', ob: 'ارتفاع الحاجز', px: (x) => `${iso(x)} بكسل`,
      state: (d) => { const k = jumpState(d); return k.ok ? `تمرّ، بهامش ${iso(k.gap)} بكسل` : k.feet ? `تصطدم بالحاجز، ينقصها ${iso(k.gap)} بكسل` : 'تصطدم بالحاجز وهي على الأرض'; },
      run: (d) => `ما جرته قبل القفز: ${iso(jumpState(d).run)} بكسل`,
      line1: 'اللاعب لا يقول «اللعبة بطيئة»، بل يقول «هذا ظلم».', foot: 'مثال مركّب: السرعة والقفزة والحاجز من الخيال.',
    },
    moteur: {
      title: 'نوع اللعبة هو الذي يختار الأداة',
      alt: `أربعة أنواع من الألعاب وست قطع ممكنة: محرّك ألعاب، وتطبيق ${iso('iOS')} و${iso('Android')} عادي، وصفحة ويب، ومحتوى قابل للتعديل، وخادم، ومباراة في الزمن الحقيقي. الجري والقفز والحركة: المحرّك والمحتوى ضروريان، والخادم اختياري. الورق أو الرقعة أو الكلمات بالتناوب: التطبيق والمحتوى والخادم ضرورية، والمحرّك اختياري. الأسئلة أو المسابقة: صفحة الويب والمحتوى والخادم ضرورية، والتطبيق اختياري. المبارزة المباشرة: المحرّك والمحتوى والخادم والزمن الحقيقي ضرورية. مثال مركّب.`,
      header: 'اختاروا نوع اللعبة · مثال مركّب', lead: 'ست قطع. ولا لعبة تحتاج إلى الست كلها.',
      parts: { engine: ['محرّك ألعاب', 'الحركة والاصطدام'], app: ['تطبيق', 'شاشات عادية'], web: ['صفحة ويب', 'يكفي رابط'], content: ['المحتوى', 'مستويات وأسئلة'], server: ['خادم', 'نقاط وحسابات'], live: ['زمن حقيقي', 'مباراة مباشرة'] },
      st: ['غير لازم هنا', 'اختياري', 'ضروري'],
      sum: { action: 'محرّك ألعاب، ومستويات محفوظة في ملفات', plateau: 'تطبيق عادي وخادم', quiz: 'صفحة ويب، والأجوبة على الخادم', duel: 'المحرّك نفسه، ومعه خادم مباشر' },
      line1: 'كل قطعة تُضاف تُبنى وتُختبر وتُصان.', foot: 'مثال مركّب: حالات شائعة، تُراجَع لكل لعبة.',
    },
    niveaux: {
      title: 'عشرة مستويات ومئة لاعب',
      alt: `ثلاث طرق لضبط عشرة مستويات، ومئة لاعب مركّبون للمثال. ${LV_OPT.map((k) => `${{ mur: `جدار في المستوى ${iso(4)}`, plat: 'دائماً الشيء نفسه', regle: 'صعود ثم استراحة' }[k]}: عدد الباقين بعد كل مستوى ${LV[k].still.map((x) => iso(x)).join('، ')}`).join('. ')}. مثال مركّب.`,
      header: 'اختاروا الصعوبة · مثال مركّب', lead: 'في الأعلى الصعوبة، وتحتها من يتوقّفون عند هذا المستوى.',
      hard: 'الصعوبة', stop: 'المتوقّفون', lv: 'المستوى', left: `الباقون بعد المستوى ${iso(10)}`, on: `من ${iso(LV_START)} في البداية`,
      state: { mur: `المستوى ${iso(4)} وحده يخسر ${iso(worst('mur').n)} لاعباً`, plat: 'لا أحد يتعثّر، والجميع يملّ', regle: `لا مستوى يخسر أكثر من ${iso(worst('regle').n)} لاعبين` },
      line1: 'الدرجة العالية جداً تُصلَح في ملف، لا في الكود.', foot: 'مثال مركّب: المستويات والصعوبة واللاعبون من الخيال.',
    },
    triche: {
      title: 'من يقرّر النتيجة؟',
      alt: `أربعة لاعبين مركّبين للمثال يرسلون نتيجة. اللاعب ${iso(1)} يلعب مباراة واحدة: ${big('ar', SC.p1)} نقطة. اللاعب ${iso(2)} يرسل المباراة نفسها ثلاث مرات، وفيها ${iso(SC.p2)} نقطة. اللاعب ${iso(3)} يرسل نتيجة مزيّفة: ${big('ar', SC.p3)}، وحركاته تساوي ${iso(SC.p3real)}. اللاعب ${iso(4)} روبوت: ${big('ar', SC.p4)} نقطة. دون تحقّق، تأتي النتيجة المزيّفة أولاً واللاعب ${iso(1)} أخيراً. ومع عمليات التحقّق الثلاث على الخادم (حساب المباراة مرة واحدة، وإعادة لعب الحركات، والنظر إلى الإيقاع)، يكون اللاعب ${iso(1)} الأول، واللاعب ${iso(2)} الثاني بـ${iso(SC.p2)} نقطة، وتُرفض النتيجة المزيّفة ويوضع الروبوت جانباً. مثال مركّب.`,
      header: 'شغّلوا عمليات التحقّق على الخادم · مثال مركّب', lead: 'الهاتف يرسل نتيجة. والخادم يصدّقها أو يتحقّق منها.',
      who: (i) => `اللاعب ${iso(i)}`, sent: [['مباراة واحدة', big('ar', SC.p1)], [`نفسها ${iso(3)} مرات`, iso(`3 × ${SC.p2}`)], ['نتيجة مزيّفة', big('ar', SC.p3)], ['روبوت', big('ar', SC.p4)]],
      gate: { unique: 'المباراة تُحسب مرة واحدة', rejeu: 'الخادم يعيد لعب الحركات', rythme: 'الخادم ينظر إلى الإيقاع' }, off: 'مطفأ', on: 'مشغَّل',
      n: (x) => big('ar', x), no: ['', '', 'مرفوضة', 'جانباً'], rank: ['', iso(1), iso(2), iso(3), iso(4)], podium: 'الترتيب',
      line1: 'النتيجة المرسلة ادّعاء. والحركات المُعادة دليل.', foot: 'مثال مركّب: اللاعبون والنقاط والمباريات من الخيال.',
    },
  },
};
