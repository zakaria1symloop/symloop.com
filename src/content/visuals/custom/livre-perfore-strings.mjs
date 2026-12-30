// Data, arithmetic and words of the figures of livre-perfore.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: one spoken instruction of twelve words and four transcripts with one
// wrong word each, a voice at 60 dB and a room at 45 dB, a 60-minute meeting with 42 sensitive passages, four lines of draft minutes,
// three things kept or deleted over a year. The supplier's name is invented. The figures, the sentences under them and the check script
// all use the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (one, two, 3 to 10, 11 to 99, hundreds)
const arN = (n, sg, one, two, few, many) => { const r = n % 100; return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${n} ${few}` : r >= 11 ? `${n} ${many}` : `${n} ${sg}`; };
const secAr = (n) => arN(n, 'ثانية', 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية');
const minAr = (n) => arN(n, 'دقيقة', 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة');
const passAr = (n) => arN(n, 'مقطع', 'مقطع واحد', 'مقطعان', 'مقاطع', 'مقطعاً');
const dec = (l, v) => (l === 'fr' ? String(v).replace('.', ',') : String(v));

// ── 1. twelve words, one of them wrong ────────────────────────────────────
export const MO_OPT = ['banal', 'quantite', 'negation', 'fournisseur']; export const MO_DEF = 'quantite';
export const SAID = {
  fr: ['Alors', 'on', 'commande', 'quinze', 'palettes', 'chez', 'Zelvane', 'mais', 'pas', 'avant', 'jeudi', 'matin'],
  en: ['So', 'we', 'order', 'fifteen', 'pallets', 'from', 'Zelvane', 'but', 'not', 'before', 'Thursday', 'morning'],
  ar: ['إيه', 'نطلبو', 'خمسطاش', 'باليطة', 'من', 'عند', 'زلفان', 'بصح', 'ماشي', 'قبل', 'صباح', 'الخميس'],
};
// [position, what the software wrote there]; null: the word is missing
export const WRONG = {
  fr: { banal: [0, null], quantite: [3, 'cinquante'], negation: [8, null], fournisseur: [6, 'Selvane'] },
  en: { banal: [0, null], quantite: [3, 'fifty'], negation: [8, null], fournisseur: [6, 'Selvane'] },
  ar: { banal: [0, null], quantite: [2, 'خمسين'], negation: [8, null], fournisseur: [6, 'سلفان'] },
};
export const written = (l, k) => { const [i, w] = WRONG[l][k]; return SAID[l].flatMap((x, j) => (j !== i ? [x] : w === null ? [] : [w])); };
// word error rate: substitutions + deletions + insertions (edit distance on words), over the words really said
export const distance = (a, b) => { let p = b.map((_, j) => j + 1); p.unshift(0); a.forEach((x, i) => { const q = [i + 1]; b.forEach((y, j) => q.push(Math.min(p[j] + (x === y ? 0 : 1), p[j + 1] + 1, q[j] + 1))); p = q; }); return p[b.length]; };
export const score = (l, k) => { const errors = distance(SAID[l], written(l, k)); const words = SAID[l].length; return { errors, words, rate: Math.round((errors / words) * 1000) / 10 }; };
export const ASKED = 15; export const MISHEARD = 50; export const EXTRA = MISHEARD - ASKED;
const MOW = {
  fr: { banal: 'rien ne change', quantite: `${MISHEARD} − ${ASKED} = ${EXTRA} palettes de trop arrivent au dépôt`, negation: 'on commande avant jeudi, l’ordre contraire', fournisseur: 'la commande ne part chez personne, ce nom n’est pas dans le fichier' },
  en: { banal: 'nothing changes', quantite: `${MISHEARD} − ${ASKED} = ${EXTRA} pallets too many reach the warehouse`, negation: 'the order is placed before Thursday, the opposite instruction', fournisseur: 'the order goes to nobody, that name is not in the supplier file' },
  ar: { banal: 'لا يتغيّر شيء', quantite: `${MISHEARD} − ${ASKED} = ${EXTRA} منصة زائدة تصل إلى المستودع`, negation: 'تُرسَل الطلبية قبل الخميس، أي عكس التعليمة', fournisseur: 'لا تصل الطلبية إلى أحد، فهذا الاسم غير موجود في ملف الموردين' },
};
const moSay = (l) => (k) => {
  const [i, w] = WRONG[l][k]; const x = SAID[l][i]; const q = score(l, k); const p = dec(l, q.rate);
  if (l === 'fr') return `${w ? `« ${x} » est devenu « ${w} »` : `Le mot « ${x.toLowerCase()} » a disparu`} : ${q.errors} mot faux sur ${q.words}, soit ${p} %. Dans l’entreprise : ${MOW.fr[k]}. ${EX.fr}`;
  if (l === 'en') return `${w ? `“${x}” became “${w}”` : `The word “${x.toLowerCase()}” is missing`}: ${q.errors} wrong word out of ${q.words}, or ${p}%. In the company: ${MOW.en[k]}. ${EX.en}`;
  return `${w ? `كلمة «${x}» أصبحت «${w}»` : `كلمة «${x}» اختفت`}. الكلمات الخاطئة: ${q.errors} من ${q.words}، أي ${p}%. النتيجة في الشركة: ${MOW.ar[k]}. ${EX.ar}`;
};

// ── 2. the distance from the mouth to the microphone ──────────────────────
export const DI = { min: 0.5, max: 4, step: 0.5, def: 2 }; export const VOICE = 60; export const NOISE = 45;
// open space: about 6 dB less each time the distance doubles (20 log10); whole decibels
export const level = (d) => { const voice = Math.round(VOICE - 20 * Math.log10(d)); return { voice, margin: voice - NOISE }; };
const diSay = (l) => (d) => { const q = level(d);
  if (l === 'fr') return `À ${dec(l, d)} m, la voix arrive à environ ${q.voice} dB et le bruit de la salle reste à ${NOISE} dB : marge ${q.voice} − ${NOISE} = ${q.margin} dB. Calcul en espace ouvert, sans écho. ${EX.fr}`;
  if (l === 'en') return `At ${d} m, the voice arrives at about ${q.voice} dB and the room noise stays at ${NOISE} dB: margin ${q.voice} − ${NOISE} = ${q.margin} dB. Calculated for open space, without echo. ${EX.en}`;
  return `على بعد ${d} م يصل الصوت بنحو ${q.voice} ديسيبل، ويبقى ضجيج القاعة عند ${NOISE} ديسيبل. الهامش بالديسيبل: ${q.voice} − ${NOISE} = ${q.margin}. حساب في فضاء مفتوح بلا صدى. ${EX.ar}`; };

// ── 3. what to listen to again ────────────────────────────────────────────
export const COUNT = { chiffres: 14, dates: 6, noms: 9, negations: 8, engagements: 5 }; export const RE_OPT = Object.keys(COUNT); export const RE_DEF = { chiffres: true, dates: false, noms: false, negations: true, engagements: false };
export const EACH = 10; export const MEETING = 60;
export const listen = (s) => { const on = RE_OPT.filter((k) => s[k]); const n = on.reduce((a, k) => a + COUNT[k], 0); const sec = n * EACH; return { on, n, sec, m: Math.floor(sec / 60), s: sec % 60 }; };
export const clock = (l, sec) => { const m = Math.floor(sec / 60); const s = sec % 60; if (l === 'ar') return m ? (s ? `${minAr(m)} و${secAr(s)}` : minAr(m)) : secAr(s); return m ? (s ? `${m} min ${s} s` : `${m} min`) : `${s} s`; };
const REN = {
  fr: { chiffres: 'chiffres', dates: 'dates', noms: 'noms', negations: 'négations', engagements: 'engagements' },
  en: { chiffres: 'figures', dates: 'dates', noms: 'names', negations: 'negations', engagements: 'commitments' },
  ar: { chiffres: 'الأرقام', dates: 'التواريخ', noms: 'الأسماء', negations: 'النفي', engagements: 'الالتزامات' },
};
const reSay = (l) => (s) => { const q = listen(s); const k = q.on.length; const p = k ? ` (${q.on.map((x) => REN[l][x]).join(l === 'ar' ? '، ' : ', ')})` : ''; const N = RE_OPT.length; const t = clock(l, q.sec);
  if (l === 'fr') return `${k} ${s2(l, k, 'famille cochée', 'familles cochées')} sur ${N}${p} : ${q.n} ${s2(l, q.n, 'passage', 'passages')}, ${q.n} × ${EACH} = ${q.sec} ${s2(l, q.sec, 'seconde', 'secondes')}, soit ${t} à réécouter au lieu de ${MEETING} min. ${EX.fr}`;
  if (l === 'en') return `${k} ${s2(l, k, 'family', 'families')} ticked out of ${N}${p}: ${q.n} ${s2(l, q.n, 'passage', 'passages')}, ${q.n} × ${EACH} = ${q.sec} ${s2(l, q.sec, 'second', 'seconds')}, or ${t} to hear again instead of ${MEETING} min. ${EX.en}`;
  return `الفئات المؤشَّرة: ${k} من ${N}${p}. عدد المقاطع: ${q.n}، والثواني: ${q.n} × ${EACH} = ${q.sec}. المدة المطلوب سماعها من جديد: ${t}، بدل ${minAr(MEETING)}. ${EX.ar}`; };

// ── 4. four lines of draft minutes, each with its second ──────────────────
export const SO_OPT = ['juste', 'chiffre', 'condition', 'inventee']; export const SO_DEF = 'chiffre';
export const STAMP = { juste: '12:40', chiffre: '23:15', condition: '38:20', inventee: null };
export const VERDICT = { juste: 'garder', chiffre: 'corriger', condition: 'completer', inventee: 'supprimer' };
export const minuteOf = (k) => { const [m, s] = STAMP[k].split(':').map(Number); return m + s / 60; };
export const SIGNABLE = SO_OPT.filter((k) => VERDICT[k] === 'garder').length; export const LEFT = SO_OPT.filter((k) => VERDICT[k] !== 'supprimer').length;
const SOW = {
  fr: { juste: ['Ligne 1, « Lina envoie la liste dimanche »', 'on entend Lina le dire', 'garder'], chiffre: ['Ligne 2, « Commander 50 palettes »', 'on entend « quinze »', 'corriger en 15'], condition: ['Ligne 3, « La production démarre lundi »', 'on entend « si l’échantillon est validé »', 'compléter la condition'], inventee: ['Ligne 4, « Un second site ouvrira en mars »', 'aucun passage ne le dit, l’IA l’a écrit seule', 'supprimer'] },
  en: { juste: ['Line 1, “Lina sends the list on Sunday”', 'Lina is heard saying it', 'keep'], chiffre: ['Line 2, “Order 50 pallets”', 'the recording says “fifteen”', 'correct to 15'], condition: ['Line 3, “Production starts on Monday”', 'the recording says “if the sample is approved”', 'complete with the condition'], inventee: ['Line 4, “A second site will open in March”', 'no passage says it, the AI wrote it by itself', 'delete'] },
  ar: { juste: ['السطر 1، «ترسل لينا القائمة يوم الأحد»', 'يُسمع صوت لينا تقول ذلك', 'يُحفظ'], chiffre: ['السطر 2، «طلب 50 منصة»', 'يُسمع «خمسطاش»، أي 15', 'يُصحَّح إلى 15'], condition: ['السطر 3، «يبدأ الإنتاج يوم الاثنين»', 'يُسمع «إذا قُبلت العيّنة»', 'يُكمَّل بالشرط'], inventee: ['السطر 4، «يُفتح موقع ثانٍ في مارس»', 'لا مقطع يقول ذلك، كتبه الذكاء الاصطناعي من عنده', 'يُحذف'] },
};
const soSay = (l) => (k) => { const [a, b, c] = SOW[l][k]; const t = STAMP[k]; const N = SO_OPT.length;
  if (l === 'fr') return `${a} : ${t ? `à ${t}, ` : ''}${b}. Décision : ${c}. ${SIGNABLE} ligne sur ${N} peut être signée telle quelle. ${EX.fr}`;
  if (l === 'en') return `${a}: ${t ? `at ${t}, ` : ''}${b}. Decision: ${c}. ${SIGNABLE} line out of ${N} can be signed as it stands. ${EX.en}`;
  return `${a}. ${t ? `عند ${t} ` : ''}${b}. القرار: ${c}. الأسطر التي يمكن توقيعها كما هي: ${SIGNABLE} من ${N}. ${EX.ar}`; };

// ── 5. what still exists, day after day ───────────────────────────────────
export const JO = { min: 0, max: 365, step: 5, def: 60 }; export const DEL_AUDIO = 30; export const DEL_TEXT = 180; export const THINGS = ['audio', 'texte', 'compte'];
export const kept = (v) => { const ok = { audio: v < DEL_AUDIO, texte: v < DEL_TEXT, compte: true }; return { ok, n: THINGS.filter((k) => ok[k]).length }; };
const JOW = { fr: { audio: 'l’enregistrement', texte: 'le texte complet', compte: 'le compte rendu approuvé' }, en: { audio: 'the recording', texte: 'the full text', compte: 'the approved minutes' }, ar: { audio: 'التسجيل', texte: 'النص الكامل', compte: 'المحضر المعتمد' } };
const joSay = (l) => (v) => { const q = kept(v); const a = THINGS.filter((k) => q.ok[k]).map((k) => JOW[l][k]); const b = THINGS.filter((k) => !q.ok[k]).map((k) => JOW[l][k]); const N = THINGS.length;
  if (l === 'fr') return `Jour ${v} : ${q.n} ${s2(l, q.n, 'objet existe', 'objets existent')} encore sur ${N} (${a.join(', ')}). Supprimé : ${b.length ? b.join(', ') : 'rien'}. Durées à décider par l’entreprise, avec son avocat. ${EX.fr}`;
  if (l === 'en') return `Day ${v}: ${q.n} ${s2(l, q.n, 'thing', 'things')} out of ${N} still ${s2(l, q.n, 'exists', 'exist')} (${a.join(', ')}). Deleted: ${b.length ? b.join(', ') : 'nothing'}. The company sets these durations with its lawyer. ${EX.en}`;
  return `اليوم ${v}. ما زال موجوداً: ${q.n} من ${N} (${a.join('، ')}). المحذوف: ${b.length ? b.join('، ') : 'لا شيء'}. تحدّد الشركة هذه المدد مع محاميها. ${EX.ar}`; };

export const CONTROLS = {
  fr: {
    mot: { label: 'Le mot faux', options: { banal: 'Un mot sans importance', quantite: 'La quantité', negation: 'Le « pas »', fournisseur: 'Le fournisseur' }, say: moSay('fr') },
    distance: { label: 'De la bouche au micro', format: (v) => `${dec('fr', v)} m`, say: diSay('fr') },
    reecoute: { label: 'Réécouter', options: { chiffres: 'Les chiffres', dates: 'Les dates', noms: 'Les noms', negations: 'Les négations', engagements: 'Les engagements' }, say: reSay('fr') },
    source: { label: 'La ligne du projet', options: { juste: 'Lina envoie la liste', chiffre: '50 palettes', condition: 'Production lundi', inventee: 'Un second site' }, say: soSay('fr') },
    jours: { label: 'Après la réunion', format: (v) => `jour ${v}`, say: joSay('fr') },
  },
  en: {
    mot: { label: 'The wrong word', options: { banal: 'A harmless word', quantite: 'The quantity', negation: 'The “not”', fournisseur: 'The supplier' }, say: moSay('en') },
    distance: { label: 'From mouth to microphone', format: (v) => `${v} m`, say: diSay('en') },
    reecoute: { label: 'Listen again to', options: { chiffres: 'Figures', dates: 'Dates', noms: 'Names', negations: 'Negations', engagements: 'Commitments' }, say: reSay('en') },
    source: { label: 'The line of the draft', options: { juste: 'Lina sends the list', chiffre: '50 pallets', condition: 'Production on Monday', inventee: 'A second site' }, say: soSay('en') },
    jours: { label: 'After the meeting', format: (v) => `day ${v}`, say: joSay('en') },
  },
  ar: {
    mot: { label: 'الكلمة الخاطئة', options: { banal: 'كلمة بلا أثر', quantite: 'الكمية', negation: 'كلمة النفي', fournisseur: 'المورّد' }, say: moSay('ar') },
    distance: { label: 'من الفم إلى الميكروفون', format: (v) => `${v} م`, say: diSay('ar') },
    reecoute: { label: 'نسمع من جديد', options: { chiffres: 'الأرقام', dates: 'التواريخ', noms: 'الأسماء', negations: 'النفي', engagements: 'الالتزامات' }, say: reSay('ar') },
    source: { label: 'سطر المسودة', options: { juste: 'لينا ترسل القائمة', chiffre: '50 منصة', condition: 'الإنتاج يوم الاثنين', inventee: 'موقع ثانٍ' }, say: soSay('ar') },
    jours: { label: 'بعد الاجتماع', format: (v) => `اليوم ${v}`, say: joSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Réunions et comptes rendus · 2027', title: ['Transcription', 'audio en texte'], titleSize: 86, subtitle: ['Un mot faux sur douze.', 'Tout dépend lequel.'] },
    mot: { l: 'fr', title: 'Un mot faux, mais lequel ?', header: 'Une phrase de douze mots, dite puis écrite', alt: 'Deux bandes de carton perforé. En haut, la phrase dite : « Alors on commande quinze palettes chez Zelvane mais pas avant jeudi matin ». En bas, la phrase écrite par le logiciel, avec un seul mot faux ou perdu, marqué d’une croix. La note reste 1 mot sur 12, soit 8,3 %, dans les quatre cas. La conséquence change : rien, 35 palettes de trop, l’ordre contraire, ou une commande envoyée à personne. Exemple construit.', said: 'Ce qui a été dit', wrote: 'Ce que le logiciel a écrit', score: ['mot faux', 'sur 12'], rate: '8,3 %', same: 'La même note', cases: 'dans les quatre cas', what: { banal: '« alors » a disparu', quantite: '« quinze » devenu « cinquante »', negation: '« pas » a disparu', fournisseur: '« Zelvane » devenu « Selvane »' }, end: { banal: 'Rien ne change.', quantite: '35 palettes de trop.', negation: 'L’ordre contraire.', fournisseur: 'La commande ne part chez personne.' }, day: 'jeudi matin', dit: 'dit : après', ecrit: 'écrit : avant', order: 'commande', nobody: 'inconnu', foot: 'Exemple construit. Fournisseur inventé.' },
    distance: { l: 'fr', title: 'La voix s’enfonce dans le bruit', header: 'De la bouche au micro, en espace ouvert', alt: 'Une bande perforée sert de règle, de 0 à 4 mètres, et un cadre de laiton marque la place du micro. Dessous, un grand tuyau d’orgue donne le niveau de la voix, de petits tuyaux celui du bruit de la salle, 45 dB. La voix passe de 66 dB à 0,5 m à 60 dB à 1 m, 54 dB à 2 m et 48 dB à 4 m : la marge tombe de 21 à 3 dB. Exemple construit.', mouth: 'la bouche', mic: 'le micro', unit: 'm', voice: 'la voix', noise: 'le bruit de la salle', axis: 'Échelle à partir de 40 dB', margin: 'dB de marge', above: 'au-dessus du bruit', rule: 'Distance doublée : environ 6 dB de moins', foot: 'Exemple construit. Une salle avec écho s’écarte du calcul.' },
    reecoute: { l: 'fr', title: 'Sept minutes, pas soixante', header: 'Une réunion pliée, 42 passages à vérifier', alt: 'Un livre de carton perforé, plié en accordéon, représente une réunion de 60 minutes. Cinq pistes : 14 chiffres, 6 dates, 9 noms, 8 négations, 5 engagements, soit 42 passages de 10 secondes. Les familles cochées s’allument à leur place. Toutes ensemble : 420 secondes, 7 minutes. Exemple construit.', k: { chiffres: 'Chiffres', dates: 'Dates', noms: 'Noms', negations: 'Négations', engagements: 'Engagements' }, sec: 's', min: 'min', none: 'pas réécoutés', out: 'à réécouter', of: 'au lieu de 60 min', pass: ['passage', 'passages'], foot: 'Exemple construit. Fente pleine : passage à réécouter.' },
    source: { l: 'fr', title: 'D’où vient cette ligne ?', header: 'Quatre lignes de compte rendu, une réunion', alt: 'À gauche, quatre lignes d’un projet de compte rendu. À droite, le livre perforé de la réunion, de 0 à 60 minutes. Un fil relie la ligne choisie à la seconde où elle a été dite : 12:40, 23:15 ou 38:20. La quatrième ligne n’est reliée à rien : l’IA l’a écrite seule. Une ligne sur quatre peut être signée telle quelle. Exemple construit.', line: { juste: ['Lina envoie la liste', 'dimanche.'], chiffre: ['Commander 50 palettes', 'chez Zelvane.'], condition: ['La production démarre', 'lundi.'], inventee: ['Un second site', 'ouvrira en mars.'] }, heard: 'On entend, à', nothing: 'On n’entend rien', quote: { juste: ['« J’envoie la liste dimanche. »', 'C’est bien Lina qui parle.'], chiffre: ['« On commande quinze palettes… »', 'Quinze, pas cinquante.'], condition: ['« On démarre lundi,', 'si l’échantillon est validé. »'], inventee: ['Aucun passage ne dit cela.', 'L’IA a écrit cette ligne seule.'] }, dec: { juste: 'Garder', chiffre: 'Corriger', condition: 'Compléter', inventee: 'Supprimer' }, count: ['ligne sur 4', 'à signer telle quelle'], min: 'min', foot: 'Exemple construit. Une ligne sans seconde ne passe pas.' },
    jours: { title: 'Que reste-t-il ?', header: 'Trois objets, un an après la réunion', alt: 'Trois niches d’une façade d’orgue : l’enregistrement, le texte complet, le compte rendu approuvé. L’enregistrement disparaît au jour 30, le texte complet au jour 180, le compte rendu reste. Le jour 0, trois objets existent ; le jour 60, deux ; le jour 200, un seul. Exemple construit.', name: { audio: 'Enregistrement', texte: 'Texte complet', compte: 'Compte rendu' }, yes: 'existe', no: 'supprimé', day: 'Jour', out: ['objet existe encore', 'objets existent encore'], of: 'sur 3', foot: 'Exemple construit. Durées à décider avec votre avocat.' },
  },
  en: {
    cover: { eyebrow: 'Meetings and minutes · 2027', title: ['Audio', 'transcription', 'software'], titleSize: 90, subtitle: ['One wrong word in twelve.', 'It all depends which one.'] },
    mot: { l: 'en', title: 'One wrong word, but which?', header: 'A sentence of twelve words, said then written', alt: 'Two strips of punched card. Above, the sentence as said: “So we order fifteen pallets from Zelvane but not before Thursday morning”. Below, the sentence written by the software, with a single wrong or missing word marked by a cross. The score stays at 1 word in 12, or 8.3%, in all four cases. The consequence changes: nothing, 35 pallets too many, the opposite order, or an order sent to nobody. Constructed example.', said: 'What was said', wrote: 'What the software wrote', score: ['wrong word', 'out of 12'], rate: '8.3%', same: 'The same score', cases: 'in all four cases', what: { banal: '“so” is missing', quantite: '“fifteen” became “fifty”', negation: '“not” is missing', fournisseur: '“Zelvane” became “Selvane”' }, end: { banal: 'Nothing changes.', quantite: '35 pallets too many.', negation: 'The opposite order.', fournisseur: 'The order goes to nobody.' }, day: 'Thursday morning', dit: 'said: after', ecrit: 'written: before', order: 'order', nobody: 'unknown', foot: 'Constructed example. Invented supplier.' },
    distance: { l: 'en', title: 'The voice sinks into the noise', header: 'From mouth to microphone, in open space', alt: 'A punched strip serves as a ruler from 0 to 4 metres, and a brass frame marks the place of the microphone. Below, one tall organ pipe gives the level of the voice, small pipes that of the room noise, 45 dB. The voice goes from 66 dB at 0.5 m to 60 dB at 1 m, 54 dB at 2 m and 48 dB at 4 m: the margin falls from 21 to 3 dB. Constructed example.', mouth: 'the mouth', mic: 'the microphone', unit: 'm', voice: 'the voice', noise: 'the room noise', axis: 'Scale starts at 40 dB', margin: 'dB of margin', above: 'above the noise', rule: 'Distance doubled: about 6 dB less', foot: 'Constructed example. An echoing room behaves differently.' },
    reecoute: { l: 'en', title: 'Seven minutes, not sixty', header: 'A folded meeting, 42 passages to check', alt: 'A book of punched card, folded in zigzag, stands for a 60-minute meeting. Five tracks: 14 figures, 6 dates, 9 names, 8 negations, 5 commitments, that is 42 passages of 10 seconds. The ticked families light up at their place. All together: 420 seconds, 7 minutes. Constructed example.', k: { chiffres: 'Figures', dates: 'Dates', noms: 'Names', negations: 'Negations', engagements: 'Commitments' }, sec: 's', min: 'min', none: 'not heard again', out: 'to hear again', of: 'instead of 60 min', pass: ['passage', 'passages'], foot: 'Constructed example. Solid slot: passage to hear again.' },
    source: { l: 'en', title: 'Where does this line come from?', header: 'Four lines of minutes, one meeting', alt: 'On the left, four lines of draft minutes. On the right, the punched book of the meeting, from 0 to 60 minutes. A thread ties the chosen line to the second when it was said: 12:40, 23:15 or 38:20. The fourth line is tied to nothing: the AI wrote it by itself. One line out of four can be signed as it stands. Constructed example.', line: { juste: ['Lina sends the list', 'on Sunday.'], chiffre: ['Order 50 pallets', 'from Zelvane.'], condition: ['Production starts', 'on Monday.'], inventee: ['A second site', 'will open in March.'] }, heard: 'Heard at', nothing: 'We hear nothing', quote: { juste: ['“I will send the list on Sunday.”', 'It is indeed Lina speaking.'], chiffre: ['“We order fifteen pallets…”', 'Fifteen, not fifty.'], condition: ['“We start on Monday,', 'if the sample is approved.”'], inventee: ['No passage says this.', 'The AI wrote this line by itself.'] }, dec: { juste: 'Keep', chiffre: 'Correct', condition: 'Complete', inventee: 'Delete' }, count: ['line out of 4', 'to sign as it stands'], min: 'min', foot: 'Constructed example. No second, no line.' },
    jours: { title: 'What is left?', header: 'Three things, one year after the meeting', alt: 'Three niches in an organ front: the recording, the full text, the approved minutes. The recording is deleted on day 30, the full text on day 180, the minutes stay. On day 0 three things exist; on day 60, two; on day 200, only one. Constructed example.', name: { audio: 'Recording', texte: 'Full text', compte: 'Minutes' }, yes: 'exists', no: 'deleted', day: 'Day', out: ['thing still exists', 'things still exist'], of: 'out of 3', foot: 'Constructed example. Set the durations with your lawyer.' },
  },
  ar: {
    cover: { eyebrow: 'الاجتماعات والمحاضر · 2027', title: ['تحويل الصوت', 'إلى نص'], titleSize: 100, subtitle: ['كلمة خاطئة من اثنتي عشرة.', 'والمهم: أي كلمة؟'] },
    mot: { l: 'ar', title: 'كلمة خاطئة واحدة، لكن أيّها؟', header: 'جملة بالدارجة من اثنتي عشرة كلمة، قيلت ثم كُتبت', alt: 'شريطان من الورق المقوّى المثقّب. في الأعلى الجملة كما قيلت: «إيه نطلبو خمسطاش باليطة من عند زلفان بصح ماشي قبل صباح الخميس». وفي الأسفل الجملة كما كتبها البرنامج، وفيها كلمة واحدة خاطئة أو ضائعة عليها علامة. تبقى الدرجة كلمة واحدة من 12، أي 8.3%، في الحالات الأربع. أما الأثر فيتغيّر: لا شيء، أو 35 منصة زائدة، أو عكس التعليمة، أو طلبية لا تصل إلى أحد. مثال مركّب.', said: 'ما قيل', wrote: 'ما كتبه البرنامج', score: ['كلمة خاطئة', 'من 12'], rate: '8.3%', same: 'الدرجة نفسها', cases: 'في الحالات الأربع', what: { banal: '«إيه» اختفت', quantite: '«خمسطاش» أصبحت «خمسين»', negation: '«ماشي» اختفت', fournisseur: '«زلفان» أصبحت «سلفان»' }, end: { banal: 'لا يتغيّر شيء.', quantite: '35 منصة زائدة.', negation: 'عكس التعليمة.', fournisseur: 'لا تصل الطلبية إلى أحد.' }, day: 'صباح الخميس', dit: 'قيل: بعده', ecrit: 'كُتب: قبله', order: 'الطلبية', nobody: 'مجهول', foot: 'مثال مركّب. اسم المورّد مختلَق.' },
    distance: { l: 'ar', title: 'الصوت يغرق في الضجيج', header: 'من الفم إلى الميكروفون، في فضاء مفتوح', alt: 'شريط مثقّب يؤدي دور المسطرة من 0 إلى 4 أمتار، وإطار نحاسي يحدّد مكان الميكروفون. وتحته أنبوب أرغن طويل يعطي مستوى الصوت، وأنابيب صغيرة تعطي مستوى ضجيج القاعة، 45 ديسيبل. ينزل الصوت من 66 ديسيبل على بعد 0.5 م إلى 60 على بعد 1 م، ثم 54 على بعد 2 م، ثم 48 على بعد 4 م، فينزل الهامش من 21 إلى 3. مثال مركّب.', mouth: 'الفم', mic: 'الميكروفون', unit: 'م', voice: 'الصوت', noise: 'ضجيج القاعة', axis: 'السلّم يبدأ من 40 ديسيبل', margin: 'ديسيبل من الهامش', above: 'فوق الضجيج', rule: 'ضعف المسافة: أقل بنحو 6 ديسيبل', foot: 'مثال مركّب. القاعة ذات الصدى تبتعد عن الحساب.' },
    reecoute: { l: 'ar', title: 'سبع دقائق، لا ستون', header: 'اجتماع مطويّ، و42 مقطعاً للتحقق', alt: 'كتاب من الورق المقوّى المثقّب مطويّ كالأكورديون يمثّل اجتماعاً من 60 دقيقة. خمسة مسارات: 14 رقماً، و6 تواريخ، و9 أسماء، و8 عبارات نفي، و5 التزامات، أي 42 مقطعاً من 10 ثوانٍ. تضيء الفئات المؤشَّرة في أماكنها. وكلها معاً: 420 ثانية، أي 7 دقائق. مثال مركّب.', k: { chiffres: 'الأرقام', dates: 'التواريخ', noms: 'الأسماء', negations: 'النفي', engagements: 'الالتزامات' }, sec: 'ث', min: 'د', none: 'لا تُسمع من جديد', out: 'نسمعها من جديد', of: 'بدل 60 دقيقة', pass: ['مقطع', 'مقاطع', 'مقطعاً'], foot: 'مثال مركّب. الثقب الممتلئ: مقطع نسمعه من جديد.' },
    source: { l: 'ar', title: 'من أين جاء هذا السطر؟', header: 'أربعة أسطر من المحضر، واجتماع واحد', alt: 'في اليمين أربعة أسطر من مسودة محضر، وفي اليسار الكتاب المثقّب للاجتماع من 0 إلى 60 دقيقة. يربط خيط السطر المختار بالثانية التي قيل فيها: 12:40 أو 23:15 أو 38:20. أما السطر الرابع فلا يربطه شيء: كتبه الذكاء الاصطناعي من عنده. سطر واحد من أربعة يمكن توقيعه كما هو. مثال مركّب.', line: { juste: ['ترسل لينا القائمة', 'يوم الأحد.'], chiffre: ['طلب 50 منصة', 'من عند زلفان.'], condition: ['يبدأ الإنتاج', 'يوم الاثنين.'], inventee: ['يُفتح موقع ثانٍ', 'في مارس.'] }, heard: 'نسمع عند', nothing: 'لا نسمع شيئاً', quote: { juste: ['«سأرسل القائمة يوم الأحد.»', 'والمتكلمة هي لينا فعلاً.'], chiffre: ['«نطلبو خمسطاش باليطة…»', 'خمس عشرة، لا خمسون.'], condition: ['«نبدأ يوم الاثنين،', 'إذا قُبلت العيّنة.»'], inventee: ['لا مقطع يقول ذلك.', 'كتبه الذكاء الاصطناعي من عنده.'] }, dec: { juste: 'يُحفظ', chiffre: 'يُصحَّح', condition: 'يُكمَّل', inventee: 'يُحذف' }, count: ['سطر من 4', 'يُوقَّع كما هو'], min: 'د', foot: 'مثال مركّب. سطر بلا ثانية لا يمرّ.' },
    jours: { title: 'ماذا يبقى؟', header: 'ثلاثة أشياء، بعد سنة من الاجتماع', alt: 'ثلاث كوى في واجهة أرغن: التسجيل، والنص الكامل، والمحضر المعتمد. يُحذف التسجيل في اليوم 30، والنص الكامل في اليوم 180، ويبقى المحضر. في اليوم 0 توجد الأشياء الثلاثة، وفي اليوم 60 اثنان، وفي اليوم 200 واحد فقط. مثال مركّب.', name: { audio: 'التسجيل', texte: 'النص الكامل', compte: 'المحضر' }, yes: 'موجود', no: 'محذوف', day: 'اليوم', out: ['ما زال موجوداً', 'ما زالت موجودة'], of: 'من 3', foot: 'مثال مركّب. حدّدوا المدد مع محاميكم.' },
  },
};
