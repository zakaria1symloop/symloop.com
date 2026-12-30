// Data, arithmetic and words of the figures of telepherique.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. The pump notice and its twelve sentences, the five sentences sent towards Arabic, the twenty-four sentences
// with their scores, the parcel at the counter and the four notices translated in a row are constructed examples: they show a mechanism,
// they measure no product, and the pump sentences are not instructions for a real machine.
// The figures, the sentences under them, the captions and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the right form of the noun
const cnt = (n, none, one, two, few, many, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${many}`);
export const joumlaAr = (n) => cnt(n, 'لا شيء', 'جملة واحدة', 'جملتان', 'جمل', 'جملة', arF);
export const waqtAr = (n) => cnt(n, 'لا شيء', 'نبضة واحدة', 'نبضتان', 'نبضات', 'نبضة', arF);
export const marraAr = (n) => cnt(n, 'لا مرة', 'مرة واحدة', 'مرتان', 'مرات', 'مرة', arF);
export const maanaAr = (n) => cnt(n, 'لا عنصر', 'عنصر واحد', 'عنصران', 'عناصر', 'عنصراً', arM);
const list = (l, L) => L.join(l === 'ar' ? '، ' : ', ');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);

// ── 1. twelve sentences, six safeguards ───────────────────────────────────
export const PROT = ['mots', 'nombres', 'negations', 'memoire', 'contexte', 'relecteur']; export const PROT_DEF = { nombres: true };
// def: what is false in the raw translation; nb / ng: the comparison of numbers / of negations stops the sentence; mem: approved in an earlier notice
export const PH = [
  { id: 'arret' }, { id: 'courant' }, { id: 'minutes', nb: 1, mem: 1 }, { id: 'vanne', def: 'negations', ng: 1 }, { id: 'joint', def: 'mots' }, { id: 'filtre' },
  { id: 'vis', def: 'nombres', nb: 1 }, { id: 'roulements', ng: 1 }, { id: 'fermee', def: 'contexte' }, { id: 'air', def: 'memoire', mem: 1 }, { id: 'pression' }, { id: 'fuite' },
];
export const etat = (p, s) => { const mem = p.mem && s.memoire; const ok = !p.def || mem || (p.def === 'mots' && s.mots) || (p.def === 'contexte' && s.contexte); const stop = !mem && ((p.nb && s.nombres) || (p.ng && s.negations)); return stop ? (s.relecteur ? 'lue' : 'attente') : ok ? 'juste' : 'fausse'; };
export const protections = (s) => { const E = PH.map((p) => etat(p, s)); const n = (...k) => E.filter((e) => k.includes(e)).length; return { on: PROT.filter((k) => s[k]), E, justes: n('juste', 'lue'), attente: n('attente'), fausses: n('fausse'), lues: n('lue') }; };
export const TOUT = Object.fromEntries(PROT.map((k) => [k, true]));
const PNOM = {
  fr: { mots: 'la liste de mots', nombres: 'les nombres et unités comparés', negations: 'les négations comparées', memoire: 'la mémoire des phrases approuvées', contexte: 'le contexte', relecteur: 'une personne qui relit' },
  en: { mots: 'the word list', nombres: 'numbers and units compared', negations: 'negations compared', memoire: 'the memory of approved sentences', contexte: 'the context', relecteur: 'a reviewer' },
  ar: { mots: 'قائمة المصطلحات', nombres: 'مقارنة الأعداد والوحدات', negations: 'مقارنة النفي', memoire: 'ذاكرة الجمل المعتمدة', contexte: 'السياق', relecteur: 'المراجع' },
};
const prSay = (l) => (s) => { const q = protections(s); const n = q.on.length; const W = list(l, q.on.map((k) => PNOM[l][k]));
  if (l === 'fr') return `${n ? `${n} ${s2(l, n, 'protection', 'protections')} sur 6 : ${W}` : 'Aucune protection sur 6'}. ${q.justes} phrases justes, ${q.attente || 'aucune'} en attente d’une personne, ${q.fausses || 'aucune'} ${s2(l, q.fausses, 'fausse et partie', 'fausses et parties')} sans un mot.${s.relecteur ? ` La personne lit ${q.lues ? `${q.lues} ${s2(l, q.lues, 'phrase', 'phrases')}` : 'zéro phrase : rien ne lui est signalé'}.` : ''} ${EX.fr}`;
  if (l === 'en') return `${n ? `${n} ${s2(l, n, 'safeguard', 'safeguards')} out of 6: ${W}` : 'No safeguard out of 6'}. ${q.justes} sentences right, ${q.attente || 'none'} waiting for a person, ${q.fausses || 'none'} wrong and sent without a word.${s.relecteur ? ` The reviewer reads ${q.lues ? `${q.lues} ${s2(l, q.lues, 'sentence', 'sentences')}` : 'nothing: no sentence is flagged'}.` : ''} ${EX.en}`;
  return `${n ? `الضوابط المفعّلة ${n} من 6: ${W}` : 'لا ضابط مفعّل من أصل ستة'}. الجمل الصحيحة: ${joumlaAr(q.justes)}. في انتظار المراجع: ${joumlaAr(q.attente)}. الجمل الخاطئة التي خرجت دون تنبيه: ${joumlaAr(q.fausses)}.${s.relecteur ? ` ما يقرؤه المراجع: ${q.lues ? joumlaAr(q.lues) : 'لا شيء، إذ لم تُوقَف أي جملة'}.` : ''} ${EX.ar}`; };

// ── 2. three routes towards Arabic ────────────────────────────────────────
// pieces: dit (what is said), non (negation), combien (one or several), genre (masculine or feminine), objet (what « il » points to)
export const CH = ['direct', 'anglais', 'contexte']; export const CH_DEF = 'anglais';
export const COURTES = [
  { id: 'prete', fr: 'Tu es prête ?', en: 'Are you ready?', ok: 'هل أنتِ جاهزة؟', ko: 'هل أنت جاهز؟', P: ['dit', 'combien', 'genre'], perd: ['combien', 'genre'] },
  { id: 'arrivees', fr: 'Vous êtes arrivées ?', en: 'Have you arrived?', ok: 'هل وصلتنّ؟', ko: 'هل وصلت؟', P: ['dit', 'combien', 'genre'], perd: ['combien', 'genre'] },
  { id: 'vide', fr: 'Il est vide.', en: 'It is empty.', ok: 'إنها فارغة.', ko: 'إنه فارغ.', P: ['dit', 'objet'], perd: ['objet'], seul: ['objet'] },
  { id: 'parties', fr: 'Elles sont parties.', en: 'They have left.', ok: 'لقد غادرن.', ko: 'لقد غادروا.', P: ['dit', 'combien', 'genre'], perd: ['genre'] },
  { id: 'inscrite', fr: 'Tu n’es pas inscrite.', en: 'You are not registered.', ok: 'لستِ مسجّلة.', ko: 'لست مسجّلاً.', P: ['dit', 'non', 'combien', 'genre'], perd: ['combien', 'genre'] },
];
export const perdu = (k, q) => (k === 'anglais' ? q.perd : k === 'direct' ? q.seul || [] : []);
export const chemin = (k) => { const parties = COURTES.reduce((a, q) => a + q.P.length, 0); const pertes = COURTES.reduce((a, q) => a + perdu(k, q).length, 0); return { k, parties, gardees: parties - pertes, pertes, justes: COURTES.filter((q) => !perdu(k, q).length).length }; };
export const CN = { fr: { direct: 'Direct', anglais: 'Par l’anglais', contexte: 'Par l’anglais, avec le contexte' }, en: { direct: 'Direct', anglais: 'Through English', contexte: 'Through English, with the context' }, ar: { direct: 'مباشرة', anglais: 'مروراً بالإنجليزية', contexte: 'مروراً بالإنجليزية مع السياق' } };
const chSay = (l) => (k) => { const q = chemin(k);
  if (l === 'fr') return `${CN.fr[k]} : ${q.gardees} morceaux de sens gardés sur ${q.parties}, ${q.justes} ${s2(l, q.justes, 'phrase arabe juste', 'phrases arabes justes')} sur ${COURTES.length}. ${EX.fr}`;
  if (l === 'en') return `${CN.en[k]}: ${q.gardees} pieces of meaning kept out of ${q.parties}, ${q.justes || 'no'} Arabic ${s2(l, q.justes, 'sentence', 'sentences')} right out of ${COURTES.length}. ${EX.en}`;
  return `${CN.ar[k]}: ما بقي من المعنى ${maanaAr(q.gardees)} من أصل ${q.parties}، والجمل العربية الصحيحة من أصل خمس: ${joumlaAr(q.justes)}. ${EX.ar}`; };

// ── 3. a score, and the moment when a person is called ────────────────────
export const NOTES = [[0, 1], [1, 1], [1, 0], [2, 0], [2, 1], [3, 1], [3, 0], [4, 0], [4, 0], [4, 0], [5, 0], [5, 1], [6, 0], [6, 0], [6, 0], [7, 0], [7, 0], [7, 0], [8, 0], [8, 0], [8, 0], [9, 0], [9, 1], [9, 0]]; // [score given by the tool, false?]
export const SE = { min: 0, max: 10, step: 1, def: 5 };
export const seuil = (d) => { const lu = NOTES.filter((x) => x[0] < d); const f = NOTES.filter((x) => x[1]).length; const a = lu.filter((x) => x[1]).length; return { d, lues: lu.length, arretees: a, parties: f - a }; };
export const FAUSSES = NOTES.filter((x) => x[1]).length;
const seSay = (l) => (d) => { const q = seuil(d);
  if (l === 'fr') return `Exigence ${d} sur 10 : une personne lit ${q.lues || 'zéro'} ${s2(l, q.lues, 'phrase', 'phrases')} sur ${NOTES.length}. Phrases fausses arrêtées : ${q.arretees} ; fausses et parties : ${q.parties}. ${EX.fr}`;
  if (l === 'en') return `Strictness ${d} out of 10: a person reads ${q.lues || 'no'} ${s2(l, q.lues, 'sentence', 'sentences')} out of ${NOTES.length}. Wrong sentences stopped: ${q.arretees}; wrong and sent: ${q.parties}. ${EX.en}`;
  return `مستوى الصرامة ${d} من 10. ما يقرؤه المراجع من أصل ${NOTES.length} جملة: ${joumlaAr(q.lues)}. الجمل الخاطئة التي أُوقفت: ${joumlaAr(q.arretees)}. الجمل الخاطئة التي خرجت: ${joumlaAr(q.parties)}. ${EX.ar}`; };

// ── 4. when may the voice start? ──────────────────────────────────────────
// one French word = one beat; what the voice says takes one beat for each piece, and starts on the beat after the word it was waiting for
export const DIT = ['Le', 'colis', 'quatre', 'vingt', 'dix', 'n’est', 'pas', 'là,', 'il', 'arrive', 'mercredi,', 'non,', 'jeudi.'];
export const VO = ['mot', 'groupe', 'phrase']; export const VO_DEF = 'groupe';
// for each way of starting: [number of French words heard, pieces said then]; a star = the voice replaces something it has already said
const PLAN = {
  mot: [[2, ['colis']], [3, ['n4']], [4, ['*n80']], [5, ['*n90']], [6, ['pas']], [8, ['ici']], [10, ['arrive']], [11, ['mer']], [12, ['non']], [13, ['*jeu']]],
  groupe: [[5, ['colis', 'no90']], [8, ['pas', 'ici']], [11, ['arrive', 'mer']], [13, ['*nonjeu']]],
  phrase: [[13, ['colis', 'no90', 'pas', 'ici', 'arrive', 'jeu']]],
};
export const AR4 = { colis: 'الطرد', n4: 'رقم أربعة', n80: 'لا، ثمانين', n90: 'لا، تسعين', no90: 'رقم تسعين', pas: 'ليس', ici: 'هنا', arrive: 'يصل', mer: 'يوم الأربعاء', non: 'لا', jeu: 'يوم الخميس', nonjeu: 'لا، الخميس' };
export const voix = (k) => { const R = []; PLAN[k].forEach(([h, L]) => { while (R.length < h) R.push({ t: 'silence' }); L.forEach((x) => R.push({ t: x[0] === '*' ? 'repris' : 'dit', x: x.replace('*', '') })); }); return { k, R, avant: R.findIndex((r) => r.t !== 'silence'), silence: R.filter((r) => r.t === 'silence').length, reprises: R.filter((r) => r.t === 'repris').length, apres: R.length - DIT.length }; };
export const TEMPS = Math.max(...VO.map((k) => voix(k).R.length));
export const VN = { fr: { mot: 'Après chaque mot', groupe: 'Après chaque groupe de mots', phrase: 'À la fin de la phrase' }, en: { mot: 'After each word', groupe: 'After each group of words', phrase: 'At the end of the sentence' }, ar: { mot: 'بعد كل كلمة', groupe: 'بعد كل مجموعة كلمات', phrase: 'في نهاية الجملة' } };
const voSay = (l) => (k) => { const q = voix(k);
  if (l === 'fr') return `${VN.fr[k]} : ${q.silence} temps de silence pour la personne qui écoute, ${q.reprises || 'aucune'} ${s2(l, q.reprises, 'reprise', 'reprises')}, et la voix finit ${q.apres} temps après la personne qui parle. La phrase est juste à la fin. ${EX.fr}`;
  if (l === 'en') return `${VN.en[k]}: ${q.silence} beats of silence for the listener, ${q.reprises || 'no'} ${s2(l, q.reprises, 'correction', 'corrections')} by the voice, which finishes ${q.apres} ${s2(l, q.apres, 'beat', 'beats')} after the speaker. The sentence is right at the end. ${EX.en}`;
  return `${VN.ar[k]}: الصمت عند المستمع ${waqtAr(q.silence)}. عدد مرات تراجع الصوت عمّا قاله: ${marraAr(q.reprises)}. التأخر في الختام عن المتكلم: ${waqtAr(q.apres)}. والجملة صحيحة في النهاية. ${EX.ar}`; };

// ── 5. four notices in a row ──────────────────────────────────────────────
// n = a new sentence, i = identical to a sentence already approved, v = the same sentence with another number
export const NOTICES = ['nnnnnnnnnnnn', 'iivinivinivi', 'iiiviniviiin', 'vinivivinivi'];
export const ME = ['tout', 'pareilles', 'nombre']; export const ME_DEF = 'pareilles';
export const sort = (k, c) => (c === 'n' || k === 'tout' || (c === 'v' && k === 'pareilles') ? 'traduite' : c === 'v' ? 'faux' : 'reprise');
const count = (g) => NOTICES.join('').split('').filter(g).length;
export const memoire = (k) => ({ k, total: count(() => true), traduites: count((c) => sort(k, c) === 'traduite'), refaites: count((c) => c === 'i' && sort(k, c) === 'traduite'), faux: count((c) => sort(k, c) === 'faux') });
export const NEUVES = count((c) => c === 'n'); export const PAREILLES = count((c) => c === 'i'); export const VARIANTES = count((c) => c === 'v');
export const MN = { fr: { tout: 'Tout retraduire', pareilles: 'Reprendre les phrases identiques', nombre: 'Reprendre aussi celles où un nombre change' }, en: { tout: 'Translate everything again', pareilles: 'Reuse identical sentences', nombre: 'Also reuse those where a number changes' }, ar: { tout: 'ترجمة كل شيء من جديد', pareilles: 'إعادة استعمال الجمل المتطابقة', nombre: 'إعادة استعمال الجمل التي تغيّر فيها عدد أيضاً' } };
const meSay = (l) => (k) => { const q = memoire(k);
  if (l === 'fr') return `${MN.fr[k]} : ${q.traduites} phrases sur ${q.total} à traduire et à relire, dont ${q.refaites || 'aucune'} déjà ${s2(l, q.refaites, 'approuvée', 'approuvées')}. ${q.faux || 'Aucun'} ${s2(l, q.faux, 'nombre faux envoyé', 'nombres faux envoyés')}. ${EX.fr}`;
  if (l === 'en') return `${MN.en[k]}: ${q.traduites} sentences out of ${q.total} to translate and review, ${q.refaites || 'none'} of them already approved. ${q.faux || 'No'} wrong ${s2(l, q.faux, 'number', 'numbers')} sent. ${EX.en}`;
  return `${MN.ar[k]}: ما يُترجم ويُراجَع ${joumlaAr(q.traduites)} من أصل ${q.total}. ما سبق اعتماده منها: ${joumlaAr(q.refaites)}. الجمل التي خرجت بعدد خاطئ: ${joumlaAr(q.faux)}. ${EX.ar}`; };

// short lists for the captions
const co = (l) => (l === 'fr' ? ' :' : ':');
export const listProt = (l) => { const W = { fr: ['aucune protection', 'les nombres seuls', 'les six sauf la personne', 'les six sauf la mémoire', 'les six'], en: ['no safeguard', 'numbers alone', 'all six except the reviewer', 'all six except the memory', 'all six'], ar: ['دون أي ضابط', 'الأعداد وحدها', 'الستة دون المراجع', 'الستة دون الذاكرة', 'الستة كلها'] }[l]; return [{}, PROT_DEF, { ...TOUT, relecteur: false }, { ...TOUT, memoire: false }, TOUT].map((s, i) => { const q = protections(s); return `${W[i]}${co(l)} ${q.justes}/${q.attente}/${q.fausses}`; }).join(' · '); };
export const listChemin = (l) => CH.map((k) => { const q = chemin(k); return `${CN[l][k]}${co(l)} ${q.gardees}/${q.parties}`; }).join(' · ');
export const listSeuil = (l) => span(SE.min, SE.max).map((d) => { const q = seuil(d); return `${d}${co(l)} ${q.lues}/${q.arretees}/${q.parties}`; }).join(' · ');
export const listVoix = (l) => VO.map((k) => { const q = voix(k); return `${VN[l][k]}${co(l)} ${q.silence}/${q.reprises}/${q.apres}`; }).join(' · ');
export const listMemoire = (l) => ME.map((k) => { const q = memoire(k); return `${MN[l][k]}${co(l)} ${q.traduites}/${q.refaites}/${q.faux}`; }).join(' · ');

// ── words above the figures ───────────────────────────────────────────────
const C = {
  fr: {
    protections: { label: 'Protections', options: { mots: 'liste de mots', nombres: 'nombres et unités', negations: 'négations', memoire: 'phrases approuvées', contexte: 'contexte', relecteur: 'une personne' }, say: prSay('fr') },
    chemin: { label: 'Le chemin', options: CN.fr, say: chSay('fr') },
    seuil: { label: 'Exigence', format: (v) => `${v} / 10`, say: seSay('fr') },
    voix: { label: 'La voix commence', options: VN.fr, say: voSay('fr') },
    memoire: { label: 'Règle', options: MN.fr, say: meSay('fr') },
  },
  en: {
    protections: { label: 'Safeguards', options: { mots: 'word list', nombres: 'numbers and units', negations: 'negations', memoire: 'approved sentences', contexte: 'context', relecteur: 'a reviewer' }, say: prSay('en') },
    chemin: { label: 'The route', options: CN.en, say: chSay('en') },
    seuil: { label: 'Strictness', format: (v) => `${v} / 10`, say: seSay('en') },
    voix: { label: 'The voice starts', options: VN.en, say: voSay('en') },
    memoire: { label: 'Rule', options: MN.en, say: meSay('en') },
  },
  ar: {
    protections: { label: 'الضوابط', options: { mots: 'قائمة المصطلحات', nombres: 'الأعداد والوحدات', negations: 'النفي', memoire: 'الجمل المعتمدة', contexte: 'السياق', relecteur: 'المراجع' }, say: prSay('ar') },
    chemin: { label: 'الطريق', options: CN.ar, say: chSay('ar') },
    seuil: { label: 'مستوى الصرامة', format: (v) => `${v} / 10`, say: seSay('ar') },
    voix: { label: 'يبدأ الصوت', options: VN.ar, say: voSay('ar') },
    memoire: { label: 'القاعدة', options: MN.ar, say: meSay('ar') },
  },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'de traduction'], titleSize: 84, subtitle: ['La phrase est belle.', 'Est-elle juste ?'], gares: ['Français', 'العربية'] },
    protections: { l: 'fr', title: 'Douze phrases traversent', header: 'Une notice de pompe, du français vers l’arabe · exemple construit',
      alt: `Exemple construit. Un téléphérique relie la gare du français à la gare de l’arabe, au-dessus d’une gorge. Douze cabines, une par phrase d’une notice de pompe ; les formes aux fenêtres sont les morceaux du sens. Cabine arrivée avec toutes ses fenêtres remplies : phrase juste. Cabine arrivée avec une fenêtre vide ou une étoile à la place d’une forme : phrase fausse, partie sans un mot. Cabine arrêtée sur la plateforme du pylône : phrase qui attend une personne. Étiquette de papier : phrase lue par une personne. Sans protection, 7 phrases justes et 5 fausses. Avec la seule comparaison des nombres, 6 justes, 2 en attente et 4 fausses. Avec les six protections, 12 justes, dont 3 lues par une personne.`,
      prot: { mots: 'Liste de mots', nombres: 'Nombres, unités', negations: 'Négations', memoire: 'Déjà approuvées', contexte: 'Contexte', relecteur: 'Une personne' },
      ph: { arret: 'Arrêter', courant: 'Courant', minutes: 'Dix minutes', vanne: 'Ne pas ouvrir', joint: 'Joint', filtre: 'Filtre', vis: '40 N·m', roulements: 'Ne… que', fermee: 'Elle, fermée', air: 'Avant', pression: 'Pression', fuite: 'Fuite' },
      zones: ['Français', 'Contrôle', 'Arabe'], box: ['Justes', 'En attente', 'Fausses parties'], key: ['juste', 'fausse', 'relue'], foot: 'Une cabine = une phrase ; arrêtée au pylône = en attente' },
    chemin: { l: 'fr', title: 'Ce qui se perd en route', header: 'Cinq phrases courtes, du français vers l’arabe · exemple construit',
      alt: `Exemple construit, écrit pour montrer un mécanisme et non pour tester un produit. Cinq phrases françaises partent vers l’arabe, chacune dans une cabine dont les passagers sont des morceaux de sens : ce qui est dit, la négation, une ou plusieurs personnes, le masculin ou le féminin, ce que « il » désigne. En tout, 15 morceaux. Par le chemin direct, 14 arrivent : il manque ce que « il » désigne. Par l’anglais, la cabine s’arrête sur un îlot de rocher dans la brume ; « Tu es prête ? » y devient « Are you ready? », et 7 morceaux sur 15 arrivent, les fenêtres vides restant en simple contour. Par l’anglais avec le contexte, les 15 arrivent.`,
      key: { dit: 'ce qui est dit', non: 'la négation', combien: 'une ou plusieurs', genre: 'masculin, féminin', objet: 'ce que « il » désigne' }, relais: 'par l’anglais', direct: 'direct', vide: 'perdu', de: 'le camion', box: ['Morceaux gardés', 'Phrases arabes justes'], sur: 'sur', foot: 'Valise = le contexte ; phrases écrites pour l’exemple' },
    seuil: { l: 'fr', title: 'Quand appeler quelqu’un ?', header: 'Vingt-quatre phrases, notées de 0 à 9 par l’outil lui-même · exemple construit',
      alt: `Exemple construit. Vingt-quatre cabines sont rangées sur dix câbles, selon la note de confiance que l’outil se donne, 0 en bas, 9 en haut. Une étoile à la fenêtre marque une phrase fausse : il y en a 6, dont une notée 9. Les cabines dont la note est inférieure au niveau d’exigence sont amenées sur la plateforme et lues par une personne : elles portent une étiquette de papier, avec un trait quand la phrase a été corrigée. Au niveau 5, 10 phrases lues, 4 fausses arrêtées, 2 parties. Au niveau 6, 12 lues, 5 arrêtées, 1 partie. Du niveau 6 au niveau 9, la lecture passe de 12 à 21 phrases et la même phrase fausse part toujours. Elle n’est arrêtée qu’au niveau 10, quand tout est lu.`,
      note: 'Note', zones: ['Lues par une personne', 'Parties sans lecture'], box: ['Phrases lues', 'Fausses arrêtées', 'Fausses parties'], key: ['juste', 'fausse', 'lue', 'lue, corrigée'], foot: 'Une cabine = une phrase ; la note est celle de l’outil' },
    voix: { l: 'fr', title: 'Quand la voix peut-elle partir ?', header: 'Une phrase au guichet, un mot par temps · exemple construit',
      alt: `Exemple construit. Deux câbles descendent côte à côte, un temps par ligne. À gauche, treize mots français, un par temps : « Le colis quatre-vingt-dix n’est pas là, il arrive mercredi, non, jeudi. » À droite, ce que dit la voix en arabe. Pointillés : silence. Cabine pleine : morceau dit. Cabine avec une flèche qui revient : la voix reprend ce qu’elle a dit. Après chaque mot : 4 temps de silence, 3 reprises, le numéro devenant 4, puis 80, puis 90, et 1 temps de retard à la fin. Après chaque groupe de mots : 7 temps de silence, 1 reprise, 1 temps de retard. À la fin de la phrase : 13 temps de silence, aucune reprise, 6 temps de retard.`,
      cols: ['On dit', 'La voix dit'], gf: {}, ga: { colis: 'le colis', n4: 'numéro 4', n80: 'non, 80', n90: 'non, 90', no90: 'numéro 90', pas: 'n’est pas', ici: 'ici', arrive: 'il arrive', mer: 'mercredi', non: 'non', jeu: 'jeudi', nonjeu: 'non, jeudi' }, sil: 'silence', box: ['Silence', 'Reprises', 'Retard à la fin'], key: ['silence', 'dit', 'repris'], foot: 'Une ligne = un temps, sans durée réelle' },
    memoire: { l: 'fr', title: 'Quatre notices à la suite', header: 'Une phrase déjà approuvée se retraduit-elle ? · exemple construit',
      alt: `Exemple construit. Quatre notices de douze phrases, une rangée de cabines pour chacune, 48 en tout : 18 phrases nouvelles, 21 identiques à une phrase déjà approuvée, 9 où seul un nombre a changé. Étiquette de papier : phrase traduite et relue. Cabine à bande claire, sans étiquette : phrase reprise de la mémoire. Étoile à la fenêtre : l’ancien nombre est resté. Tout retraduire : 48 phrases à traduire et à relire, dont 21 déjà approuvées. Reprendre les phrases identiques : 27, et aucun nombre faux. Reprendre aussi celles où un nombre change : 18, et 9 nombres faux envoyés.`,
      rang: ['Première notice', 'Deuxième notice', 'Troisième notice', 'Quatrième notice'], box: ['À traduire, relire', 'Refaites à tort', 'Nombres faux'], key: ['traduite, relue', 'reprise', 'ancien nombre'], foot: 'Une cabine = une phrase, 48 en tout' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Translation', 'app'], titleSize: 94, subtitle: ['The sentence reads well.', 'Is it right?'], gares: ['Français', 'العربية'] },
    protections: { l: 'en', title: 'Twelve sentences cross over', header: 'A pump manual, from French to Arabic · constructed example',
      alt: `Constructed example. A cable car links the French station to the Arabic station, above a gorge. Twelve cabins, one for each sentence of a pump manual; the shapes at the windows are the pieces of meaning. Cabin arrived with all its windows filled: right sentence. Cabin arrived with an empty window, or a star in place of a shape: false sentence, sent without a word. Cabin stopped on the platform of the pylon: sentence waiting for a person. Paper label: sentence read by a person. With no safeguard, 7 sentences right and 5 wrong. With the comparison of numbers alone, 6 right, 2 waiting and 4 wrong. With all six safeguards, 12 right, 3 of them read by a person.`,
      prot: { mots: 'Word list', nombres: 'Numbers, units', negations: 'Negations', memoire: 'Approved before', contexte: 'Context', relecteur: 'A reviewer' },
      ph: { arret: 'Stop', courant: 'Power', minutes: 'Ten minutes', vanne: 'Do not open', joint: 'Gasket', filtre: 'Filter', vis: '40 N·m', roulements: 'Only', fermee: 'It, closed', air: 'Before', pression: 'Pressure', fuite: 'Leak' },
      zones: ['French', 'Checking', 'Arabic'], box: ['Right', 'Waiting', 'Wrong and sent'], key: ['right', 'wrong', 'reviewed'], foot: 'One cabin = one sentence; stopped at the pylon = waiting' },
    chemin: { l: 'en', title: 'What is lost on the way', header: 'Five short sentences, from French to Arabic · constructed example',
      alt: `Constructed example, written to show a mechanism and not to test a product. Five French sentences leave for Arabic, each in a cabin whose passengers are pieces of meaning: what is said, the negation, one or several people, masculine or feminine, what “il” points to. In all, 15 pieces. By the direct route, 14 arrive: what “il” points to is missing. Through English, the cabin stops at a rocky islet in the mist; “Tu es prête ?” becomes “Are you ready?” there, and 7 pieces out of 15 arrive, the empty windows being only an outline. Through English with the context, all 15 arrive.`,
      key: { dit: 'what is said', non: 'negation', combien: 'one or several', genre: 'masculine, feminine', objet: 'what “il” points to' }, relais: 'through English', direct: 'direct', vide: 'lost', de: 'the lorry', box: ['Pieces kept', 'Arabic sentences right'], sur: 'of', foot: 'Suitcase = the context; sentences written for the example' },
    seuil: { l: 'en', title: 'When to call a person?', header: 'Twenty-four sentences, scored 0 to 9 by the tool itself · constructed example',
      alt: `Constructed example. Twenty-four cabins are placed on ten cables, by the confidence score the tool gives itself, 0 at the bottom, 9 at the top. A star at the window marks a wrong sentence: there are 6, one of them scored 9. Cabins whose score is below the strictness level are brought to the platform and read by a person: they carry a paper label, with a line on it when the sentence was corrected. At level 5, 10 sentences read, 4 wrong ones stopped, 2 sent. At level 6, 12 read, 5 stopped, 1 sent. From level 6 to level 9, reading goes from 12 to 21 sentences and the same wrong sentence still goes out. It is stopped only at level 10, when everything is read.`,
      note: 'Score', zones: ['Read by a person', 'Sent without review'], box: ['Sentences read', 'Wrong, stopped', 'Wrong, sent'], key: ['right', 'wrong', 'read', 'read, corrected'], foot: 'One cabin = one sentence; the score is the tool’s own' },
    voix: { l: 'en', title: 'When may the voice start?', header: 'A sentence at a counter, one word per beat · constructed example',
      alt: `Constructed example. Two cables run down side by side, one beat per line. On the left, thirteen French words, one per beat: “Le colis quatre-vingt-dix n’est pas là, il arrive mercredi, non, jeudi.” (Parcel ninety is not here, it arrives on Wednesday, no, Thursday.) On the right, what the voice says in Arabic. Dashes: silence. Full cabin: a piece is spoken. Cabin with an arrow turning back: the voice corrects what it said. After each word: 4 beats of silence, 3 corrections, the number becoming 4, then 80, then 90, and 1 beat late at the end. After each group of words: 7 beats of silence, 1 correction, 1 beat late. At the end of the sentence: 13 beats of silence, no correction, 6 beats late.`,
      cols: ['Spoken', 'The voice says'], gf: ['the', 'parcel', 'four', 'twenty', 'ten', 'is not', '(not)', 'here', 'it', 'arrives', 'Wednesday', 'no', 'Thursday'], ga: { colis: 'the parcel', n4: 'number 4', n80: 'no, 80', n90: 'no, 90', no90: 'number 90', pas: 'is not', ici: 'here', arrive: 'it arrives', mer: 'Wednesday', non: 'no', jeu: 'Thursday', nonjeu: 'no, Thursday' }, sil: 'silence', box: ['Silence', 'Corrections', 'Late at the end'], key: ['silence', 'spoken', 'corrected'], foot: 'One line = one beat, not a real duration' },
    memoire: { l: 'en', title: 'Four manuals in a row', header: 'Is an approved sentence translated again? · constructed example',
      alt: `Constructed example. Four manuals of twelve sentences, one row of cabins for each, 48 in all: 18 new sentences, 21 identical to a sentence already approved, 9 where only a number has changed. Paper label: sentence translated and reviewed. Cabin with a pale band and no label: sentence reused from the memory. Star at the window: the old number stayed. Translating everything again: 48 sentences to translate and review, 21 of them already approved. Reusing identical sentences: 27, and no wrong number. Also reusing those where a number changes: 18, and 9 wrong numbers sent.`,
      rang: ['First manual', 'Second manual', 'Third manual', 'Fourth manual'], box: ['Translate, review', 'Approved, redone', 'Wrong numbers'], key: ['translated, reviewed', 'reused', 'old number'], foot: 'One cabin = one sentence, 48 in all' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'ترجمة'], titleSize: 116, subtitle: ['الجملة جميلة.', 'فهل هي صحيحة؟'], gares: ['Français', 'العربية'] },
    protections: { l: 'ar', title: 'اثنتا عشرة جملة تعبر', header: 'دليل مضخة، من الفرنسية إلى العربية · مثال مركّب',
      alt: `مثال مركّب. تلفريك يربط محطة الفرنسية بمحطة العربية فوق وادٍ عميق. اثنتا عشرة عربة، عربة لكل جملة من دليل مضخة، والأشكال في النوافذ هي عناصر المعنى. عربة وصلت ونوافذها كلها مملوءة: جملة صحيحة. عربة وصلت وفيها نافذة فارغة أو نجمة مكان شكل آخر: جملة خاطئة خرجت دون تنبيه. عربة متوقفة على منصة العمود: جملة تنتظر المراجع. بطاقة ورقية: جملة قرأها المراجع. دون أي ضابط: سبع جمل صحيحة وخمس خاطئة. ومع مقارنة الأعداد وحدها: ست صحيحة وجملتان في الانتظار وأربع خاطئة. ومع الضوابط الستة: 12 جملة صحيحة، قرأ المراجع ثلاثاً منها.`,
      prot: { mots: 'المصطلحات', nombres: 'الأعداد والوحدات', negations: 'النفي', memoire: 'معتمدة من قبل', contexte: 'السياق', relecteur: 'المراجع' },
      ph: { arret: 'الإيقاف', courant: 'الكهرباء', minutes: 'عشر دقائق', vanne: 'لا تفتح', joint: 'الحشية', filtre: 'المرشّح', vis: 'نيوتن متر', roulements: 'فقط', fermee: 'يبقى مغلقاً', air: 'قبل', pression: 'الضغط', fuite: 'التسرّب' },
      zones: ['الفرنسية', 'المراقبة', 'العربية'], box: ['صحيحة', 'في الانتظار', 'خاطئة خرجت'], key: ['صحيحة', 'خاطئة', 'قرأها المراجع'], foot: 'العربة = جملة، والمتوقفة عند العمود تنتظر المراجع' },
    chemin: { l: 'ar', title: 'ما يضيع في الطريق', header: 'خمس جمل قصيرة، من الفرنسية إلى العربية · مثال مركّب',
      alt: `مثال مركّب، كُتب لإظهار الآلية وليس لاختبار منتج. تنطلق خمس جمل فرنسية نحو العربية، كل جملة في عربة ركّابها عناصر المعنى: ما يقال، والنفي، وشخص أو أكثر، والمذكر أو المؤنث، وما يشير إليه الضمير. المجموع 15 عنصراً. في الطريق المباشر يصل 14 عنصراً، وينقص ما يشير إليه الضمير. ومروراً بالإنجليزية تتوقف العربة عند جزيرة صخرية وسط الضباب، فتصبح الجملة الأولى «Are you ready?»، ويصل سبعة عناصر من أصل 15، وتبقى النوافذ الفارغة مجرد إطار. ومروراً بالإنجليزية مع السياق تصل العناصر كلها.`,
      key: { dit: 'ما يقال', non: 'النفي', combien: 'شخص أو أكثر', genre: 'مذكر أو مؤنث', objet: 'ما يشير إليه الضمير' }, relais: 'عبر الإنجليزية', direct: 'مباشرة', vide: 'ضاع', de: 'الشاحنة', box: ['العناصر الباقية', 'جمل عربية صحيحة'], sur: 'من', foot: 'الحقيبة = السياق، والجمل كُتبت للمثال' },
    seuil: { l: 'ar', title: 'متى نستدعي المراجع؟', header: 'أربع وعشرون جملة، والأداة هي من يضع علاماتها · مثال مركّب',
      alt: `مثال مركّب. أربع وعشرون عربة على عشرة كابلات، حسب علامة الثقة التي تمنحها الأداة لنفسها، من 0 في الأسفل إلى 9 في الأعلى. النجمة في النافذة تدل على جملة خاطئة، وعددها ست، إحداها نالت العلامة 9. العربات التي تقل علامتها عن مستوى الصرامة تُنقل إلى المنصة ويقرؤها المراجع: تحمل بطاقة ورقية، وعليها خط حين صُحّحت الجملة. عند المستوى 5: عشر جمل مقروءة، وأربع خاطئة أُوقفت، وجملتان خرجتا. وعند المستوى 6: 12 جملة مقروءة، وخمس أُوقفت، وواحدة خرجت. ومن المستوى 6 إلى المستوى 9 ترتفع القراءة من 12 إلى 21 جملة، وتخرج الجملة الخاطئة نفسها دائماً. ولا تتوقف إلا عند المستوى 10 حين يُقرأ كل شيء.`,
      note: 'العلامة', zones: ['قرأها المراجع', 'خرجت دون قراءة'], box: ['جمل مقروءة', 'خاطئة أُوقفت', 'خاطئة خرجت'], key: ['صحيحة', 'خاطئة', 'مقروءة', 'مقروءة ومصحّحة'], foot: 'العربة = جملة، والعلامة تضعها الأداة نفسها' },
    voix: { l: 'ar', title: 'متى يبدأ الصوت؟', header: 'جملة عند الشباك، كلمة في كل نبضة · مثال مركّب',
      alt: `مثال مركّب. كابلان ينزلان جنباً إلى جنب، وكل سطر نبضة. في اليمين ثلاث عشرة كلمة فرنسية، كلمة في كل نبضة، ومعناها: الطرد رقم تسعين ليس هنا، يصل يوم الأربعاء، لا، يوم الخميس. وفي اليسار ما يقوله الصوت بالعربية. الخط المتقطع صمت. والعربة المملوءة جزء قيل. والعربة التي عليها سهم راجع تعني أن الصوت يتراجع عمّا قاله. بعد كل كلمة: أربع نبضات من الصمت، وثلاثة تراجعات، إذ يصبح الرقم أربعة ثم ثمانين ثم تسعين، وتأخر بنبضة واحدة في الختام. وبعد كل مجموعة كلمات: سبع نبضات من الصمت، وتراجع واحد، وتأخر بنبضة واحدة. وفي نهاية الجملة: 13 نبضة من الصمت، ولا تراجع، وتأخر بست نبضات.`,
      cols: ['ما يقال', 'ما يقوله الصوت'], gf: ['أداة التعريف', 'طرد', 'أربعة', 'عشرون', 'عشرة', 'ليس', '(نفي)', 'هنا', 'هو', 'يصل', 'الأربعاء', 'لا', 'الخميس'], ga: {}, sil: 'صمت', box: ['الصمت', 'التراجعات', 'التأخر في الختام'], key: ['صمت', 'قيل', 'تراجع'], foot: 'السطر = نبضة واحدة، وليست مدة حقيقية' },
    memoire: { l: 'ar', title: 'أربعة أدلة متتالية', header: 'هل تُترجم الجملة المعتمدة من جديد؟ · مثال مركّب',
      alt: `مثال مركّب. أربعة أدلة، في كل منها اثنتا عشرة جملة، وصف من العربات لكل دليل، والمجموع 48 جملة: 18 جديدة، و21 مطابقة لجملة سبق اعتمادها، وتسع لم يتغيّر فيها إلا عدد واحد. البطاقة الورقية: جملة تُرجمت وروجعت. العربة ذات الشريط الفاتح دون بطاقة: جملة أُعيد استعمالها من الذاكرة. النجمة في النافذة: بقي العدد القديم. ترجمة كل شيء من جديد: 48 جملة تُترجم وتُراجَع، منها 21 سبق اعتمادها. إعادة استعمال الجمل المتطابقة: 27 جملة، ولا عدد خاطئ. وإعادة استعمال الجمل التي تغيّر فيها عدد أيضاً: 18 جملة، وتسعة أعداد خاطئة خرجت.`,
      rang: ['الدليل الأول', 'الدليل الثاني', 'الدليل الثالث', 'الدليل الرابع'], box: ['تُترجم وتُراجَع', 'معتمدة أُعيدت', 'أعداد خاطئة'], key: ['تُرجمت وروجعت', 'أُعيد استعمالها', 'عدد قديم'], foot: 'العربة = جملة، والمجموع 48 جملة' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };
