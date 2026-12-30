// Data, arithmetic and words of the figures of plateau-gateaux.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: a hall of 300 seats where three registered people out of four came
// before, a list of 24 invented registrations searched in four ways, 612 registered people and four changes at 10.40, the doors of a
// one-day exhibition counted hour by hour, a badge of 120 by 72 millimetres. The figures, the sentences under them and the check script
// all use the functions below: a number can only be wrong in one place.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
export const s2 = (l, n, one, many) => ((l === 'fr' ? Math.abs(n) < 2 : n === 1) ? one : many);
// Arabic: a counted noun after a number (0, one, two, 3 to 10, 11 to 99, hundreds)
export const arN = (n, sg, one, two, few, many) => { const r = n % 100; return n === 0 ? `0 ${sg}` : n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? `${n} ${few}` : r >= 11 ? `${n} ${many}` : `${n} ${sg}`; };
const manAr = (n) => arN(n, 'شخص', 'شخص واحد', 'شخصان', 'أشخاص', 'شخصاً');
const manArG = (n) => arN(n, 'شخص', 'شخص واحد', 'شخصين', 'أشخاص', 'شخصاً');
const regAr = (n) => arN(n, 'تسجيل', 'تسجيل واحد', 'تسجيلان', 'تسجيلات', 'تسجيلاً');
const lineAr = (n) => arN(n, 'سطر', 'سطر واحد', 'سطران', 'أسطر', 'سطراً');
export const dec = (l, v) => (l === 'fr' ? String(v).replace('.', ',') : String(v));
export const pct = (l, v) => `${dec(l, v)}${l === 'fr' ? '\u00a0%' : '%'}`;
const tenth = (v) => Math.round(v * 10) / 10;

// ── 1. how many registrations for 300 seats ───────────────────────────────
export const PL = { min: 300, max: 420, step: 20, def: 380 }; export const SEATS = 300; export const COME = 3 / 4; export const PIECE = 5;
// logarithms of factorials, so that nothing overflows; X follows a binomial law (n, 3/4)
const LOGF = [0]; for (let i = 1; i <= PL.max; i += 1) LOGF.push(LOGF[i - 1] + Math.log(i));
const chanceOf = (n, k) => Math.exp(LOGF[n] - LOGF[k] - LOGF[n - k] + k * Math.log(COME) + (n - k) * Math.log(1 - COME));
export const hall = (n) => { const xs = span(0, n); const empty = xs.reduce((a, k) => a + Math.max(0, SEATS - k) * chanceOf(n, k), 0); const over = xs.reduce((a, k) => a + (k > SEATS ? chanceOf(n, k) : 0), 0) * 100; const here = n * COME; return { n, here, absent: n - here, empty, over, emptyR: tenth(empty), seated: Math.min(SEATS, here), extra: Math.max(0, here - SEATS) }; };
export const overText = (l, n) => { const p = hall(n).over; if (n <= SEATS) return pct(l, 0); if (p < 0.001) return `< ${pct(l, 0.001)}`; return pct(l, p < 0.1 ? Math.round(p * 1000) / 1000 : tenth(p)); };
const overWords = (l, n) => overText(l, n).replace('< ', { fr: 'moins de ', en: 'less than ', ar: 'أقل من ' }[l]);
export const zone = (n) => (n <= 340 ? 'vide' : n <= 380 ? 'juste' : 'deborde');
const PLW = {
  fr: { vide: 'des sièges restent vides pendant que l’on refuse du monde', juste: 'la salle est presque pleine, avec un petit risque à prévoir', deborde: 'il faut une deuxième salle avec un écran' },
  en: { vide: 'seats stay empty while people are being refused', juste: 'the hall is almost full, with a small risk to plan for', deborde: 'a second room with a screen is needed' },
  ar: { vide: 'تبقى مقاعد فارغة ونحن نرفض أشخاصاً', juste: 'القاعة ممتلئة تقريباً، مع خطر صغير نستعد له', deborde: 'نحتاج إلى قاعة ثانية فيها شاشة' },
};
const plSay = (l) => (n) => { const q = hall(n); const e = dec(l, q.emptyR); const w = PLW[l][zone(n)];
  if (l === 'fr') return `${n} inscriptions acceptées pour ${SEATS} sièges : ${q.here} personnes attendues, ${e} ${s2(l, q.emptyR, 'siège vide', 'sièges vides')} en moyenne, risque de dépasser ${SEATS} : ${overWords(l, n)}. Ici, ${w}. ${EX.fr}`;
  if (l === 'en') return `${n} registrations accepted for ${SEATS} seats: ${q.here} people expected, ${e} empty seats on average, risk of going over ${SEATS}: ${overWords(l, n)}. Here, ${w}. ${EX.en}`;
  return `قبلنا ${regAr(n)} في قاعة من ${SEATS} مقعد. الحضور المتوقع: ${q.here}. المقاعد الفارغة في المتوسط: ${e}. خطر تجاوز ${SEATS}: ${overWords(l, n)}. هنا ${w}. ${EX.ar}`; };

// ── 2. one name, twenty-four lines, four ways of searching ────────────────
export const BO_OPT = ['exact', 'simple', 'proche', 'code']; export const BO_DEF = 'exact';
// invented people: [surname, first name, company, reference drawn at random], in the order of registration
export const LIST = [
  ['Meziane', 'Karim', 'D', 'R2X9TB'], ['Belhadj', 'Amina', 'A', 'H8W3KC'], ['Ben Ali', 'Yacine', 'F', 'P4N7ZD'],
  ['حداد', 'سمير', 'D', 'T6J2VQ'], ['Khelifi', 'Nadia', 'B', 'M9C5XR'], ['Toumi', 'Selma', 'F', 'B3Y8HW'],
  ['BENALI', 'Yassine', 'C', 'K7Q4MD'], ['Saïdi', 'Inès', 'H', 'W5D2NG'], ['براهيمي', 'هدى', 'E', 'C8R6JP'],
  ['Mansouri', 'Lydia', 'G', 'X2V9TK'], ['Benali', 'Yasmine', 'B', 'N6H4QS'], ['Amrani', 'Kamel', 'H', 'J3Z7FM'],
  ['سعيدي', 'أمين', 'B', 'D9K5WC'], ['Ziani', 'Farid', 'F', 'V4T8PX'], ['Rahmani', 'Sami', 'C', 'G7B2RN'],
  ['بن علي', 'ياسين', 'H', 'Q5M9CJ'], ['Haddad', 'Samira', 'A', 'F8X3DV'], ['Bouzid', 'Walid', 'E', 'Z2P6KT'],
  ['Cherif', 'Leïla', 'D', 'S9N4BH'], ['منصوري', 'رياض', 'A', 'Y6G7MW'], ['Benalia', 'Yacine', 'E', 'L3C8VR'],
  ['Brahimi', 'Omar', 'G', 'K5J2XZ'], ['خليفي', 'نادية', 'G', 'T8D6QF'], ['Ouali', 'Mourad', 'A', 'W3H9NP'],
].map(([last, first, firm, ref]) => ({ last, first, firm, ref }));
export const GUEST = { last: 'Ben Ali', first: 'Yacine', firm: 'C', ref: 'K7Q4MD' }; export const RIGHT = LIST.findIndex((p) => p.ref === GUEST.ref);
// (a) what the guest says, compared with the line as it is written: surname first
const said = (p) => `${p.first} ${p.last}`; const written = (p) => `${p.last} ${p.first}`;
// (b) no capitals, accents, spaces or hyphens; first name and surname in either order
export const flat = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').toLowerCase().replace(/[^a-z0-9\u0621-\u064a]/g, '');
const pair = (p, f) => [f(p.first), f(p.last)].sort().join('·');
// (c) the sound: Arabic letters to Latin ones, one letter for close sounds, double letters once, no vowels except a first one
const LAT = { ا: 'a', أ: 'a', إ: 'a', آ: 'a', ب: 'b', ت: 't', ث: 't', ج: 'j', ح: 'h', خ: 'kh', د: 'd', ذ: 'd', ر: 'r', ز: 'z', س: 's', ش: 'ch', ص: 's', ض: 'd', ط: 't', ظ: 'd', ع: 'a', غ: 'gh', ف: 'f', ق: 'k', ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h', ة: 'a', و: 'ou', ي: 'y', ى: 'a', ئ: 'y', ء: '' };
export const sound = (s) => { const t = [...flat(s)].map((c) => LAT[c] ?? c).join('').replace(/c(?=[eiy])/g, 's').replace(/ch/g, 'S').replace(/c|q/g, 'k').replace(/ph/g, 'f'); const u = t[0] + t.slice(1).replace(/[aeiouy]/g, ''); return u.replace(/(.)\1+/g, '$1'); };
export const typed = { exact: said(GUEST), simple: flat(said(GUEST)), proche: `${sound(GUEST.first)} + ${sound(GUEST.last)}`, code: GUEST.ref };
const TEST = { exact: (p) => written(p) === said(GUEST), simple: (p) => pair(p, flat) === pair(GUEST, flat), proche: (p) => pair(p, sound) === pair(GUEST, sound), code: (p) => p.ref === GUEST.ref };
export const search = (k) => { const hit = LIST.map((p, i) => (TEST[k](p) ? i : -1)).filter((i) => i >= 0); return { hit, n: hit.length, right: hit.includes(RIGHT) }; };
const FIRM = { A: 'أ', B: 'ب', C: 'ج', D: 'د', E: 'هـ', F: 'و', G: 'ز', H: 'ح' };
export const firm = (l, f) => ({ fr: `Société ${f}`, en: `Company ${f}`, ar: `شركة ${FIRM[f]}` }[l]);
const names = (l, k) => search(k).hit.map((i) => `${LIST[i].last} ${LIST[i].first} (${firm(l, LIST[i].firm)})`).join(l === 'ar' ? '، ' : ', ');
const BOW = {
  fr: { exact: 'La bonne personne est renvoyée à tort', simple: 'C’est quelqu’un d’autre : demander la société avant de tendre un badge', proche: 'Demander la société, sans lire la liste à voix haute', code: 'C’est la bonne : le badge est remis' },
  en: { exact: 'The right person is wrongly turned away', simple: 'It is somebody else: ask for the company before handing over a badge', proche: 'Ask for the company, without reading the list aloud', code: 'It is the right one: hand over the badge' },
  ar: { exact: 'يُردّ الشخص الصحيح خطأً', simple: 'إنه شخص آخر: نسأل عن الشركة قبل تسليم أي بطاقة', proche: 'نسأل عن الشركة، ولا نقرأ القائمة بصوت عالٍ', code: 'إنه السطر الصحيح: تُسلَّم البطاقة' },
};
const BOH = {
  fr: { exact: 'Orthographe exacte', simple: 'Sans tenir compte des majuscules, accents, espaces, tirets ni de l’ordre', proche: 'Orthographes voisines, en lettres latines et arabes', code: 'Code de l’invitation' },
  en: { exact: 'Exact spelling', simple: 'Ignoring capitals, accents, spaces, hyphens and order', proche: 'Close spellings, in Latin and Arabic letters', code: 'Code of the invitation' },
  ar: { exact: 'الكتابة نفسها تماماً', simple: 'بصرف النظر عن الأحرف الكبيرة والحركات والمسافات والشرطات والترتيب', proche: 'الكتابات المتقاربة، بالحروف اللاتينية والعربية', code: 'رمز الدعوة' },
};
const boSay = (l) => (k) => { const n = search(k).n; const w = names(l, k);
  if (l === 'fr') return `${BOH.fr[k]} : ${n} ${s2(l, n, 'ligne trouvée', 'lignes trouvées')} sur ${LIST.length}${w ? `, ${w}` : ''}. ${BOW.fr[k]}. ${EX.fr}`;
  if (l === 'en') return `${BOH.en[k]}: ${n} ${s2(l, n, 'line found', 'lines found')} out of ${LIST.length}${w ? `, ${w}` : ''}. ${BOW.en[k]}. ${EX.en}`;
  return `${BOH.ar[k]}. النتيجة: ${lineAr(n)} من ${LIST.length}${w ? `، ${w}` : ''}. ${BOW.ar[k]}. ${EX.ar}`; };

// ── 3. 10.40, something changes ───────────────────────────────────────────
export const CH_OPT = ['salle', 'retard', 'annule', 'journee']; export const CH_DEF = 'salle';
export const ALL = 612; export const SHOP = 84; export const BOTH = 23; export const FREE = { B: 19, C: 12 }; export const LOT = 12;
// workshops: room, start in minutes after 11.00, length, people registered, places
export const SHOPS = { A: { room: 1, at: 0, long: 60, reg: SHOP }, B: { room: 2, at: 0, long: 60, reg: 41 }, C: { room: 3, at: 0, long: 60, reg: 28 }, D: { room: 2, at: 75, long: 60, reg: 48 } };
export const LATE = 40; export const DAY = 60;
export const change = (k) => { const tell = k === 'journee' ? ALL : SHOP; const free = FREE.B + FREE.C; return { tell, idle: ALL - tell, both: k === 'retard' ? BOTH : 0, free, none: k === 'annule' ? SHOP - free : 0 }; };
export const clock = (l, m) => { const t = 660 + m; const h = Math.floor(t / 60); const r = String(t % 60).padStart(2, '0'); return l === 'fr' ? `${h}\u00a0h\u00a0${r}` : `${h}:${r}`; };
const CHW = {
  fr: { salle: 'L’atelier de 11 heures change de salle', retard: `L’atelier de 11 heures commence ${LATE} minutes plus tard`, annule: 'L’atelier de 11 heures est annulé', journee: 'Toute la journée commence une heure plus tard' },
  en: { salle: 'The 11 o’clock workshop moves to another room', retard: `The 11 o’clock workshop starts ${LATE} minutes late`, annule: 'The 11 o’clock workshop is cancelled', journee: 'The whole day starts one hour later' },
  ar: { salle: 'ورشة الساعة 11 تنتقل إلى قاعة أخرى', retard: `ورشة الساعة 11 تتأخر ${LATE} دقيقة`, annule: 'أُلغيت ورشة الساعة 11', journee: 'اليوم كله يبدأ بعد ساعة من موعده' },
};
const chSay = (l) => (k) => { const q = change(k); const eq = `${ALL} − ${q.tell} = ${q.idle}`;
  if (l === 'fr') return `${CHW.fr[k]} : ${q.tell} personnes à prévenir. Un message à tout le monde en dérange ${eq} pour rien. ${k === 'retard' ? `${q.both} personnes ont aussi l’atelier de ${clock(l, 75)} : elles doivent choisir. ` : k === 'annule' ? `Il reste ${q.free} places ailleurs à la même heure : ${SHOP} − ${q.free} = ${q.none} personnes sans place. ` : ''}${EX.fr}`;
  if (l === 'en') return `${CHW.en[k]}: ${q.tell} people to tell. A message to everybody disturbs ${eq} for nothing. ${k === 'retard' ? `${q.both} people also have the ${clock(l, 75)} workshop: they must choose. ` : k === 'annule' ? `${q.free} places are left elsewhere at the same hour: ${SHOP} − ${q.free} = ${q.none} people without a place. ` : ''}${EX.en}`;
  return `${CHW.ar[k]}. عدد من يجب إخبارهم: ${q.tell}. ومن تزعجهم رسالة إلى الجميع بلا سبب: ${eq}. ${k === 'retard' ? `ولدى ${manArG(q.both)} ورشة ${clock(l, 75)} أيضاً، وعليهم الاختيار. ` : k === 'annule' ? `الأماكن الباقية في الورشات الأخرى في الساعة نفسها: ${q.free}. ومن بقوا بلا مكان: ${SHOP} − ${q.free} = ${q.none}. ` : ''}${EX.ar}`; };

// ── 4. how many inside? ───────────────────────────────────────────────────
export const PO = { min: 10, max: 17, step: 1, def: 12 };
// one value per hour, from 9-10 to 16-17
export const IN = [180, 140, 70, 30, 64, 46, 18, 4]; export const OUT = [0, 12, 38, 96, 41, 52, 88, 225]; export const AGAIN = [0, 0, 0, 12, 50, 0, 0, 0];
const upTo = (T, h) => T.slice(0, h - 9).reduce((a, x) => a + x, 0);
export const doors = (h) => ({ in: IN[h - 10], out: OUT[h - 10], passed: upTo(IN, h), people: upTo(IN, h) - upTo(AGAIN, h), inside: upTo(IN, h) - upTo(OUT, h) });
export const hour = (l, h) => (l === 'fr' ? `${h}\u00a0h` : `${h}:00`);
const poSay = (l) => (h) => { const q = doors(h);
  if (l === 'fr') return `À ${hour(l, h)} : ${q.passed} passages à l’entrée, ${q.people} personnes différentes, ${q.inside} ${s2(l, q.inside, 'personne', 'personnes')} à l’intérieur (${q.passed} − ${q.passed - q.inside} = ${q.inside}). ${EX.fr}`;
  if (l === 'en') return `At ${hour(l, h)}: ${q.passed} passages in, ${q.people} different people, ${q.inside} ${s2(l, q.inside, 'person', 'people')} inside (${q.passed} − ${q.passed - q.inside} = ${q.inside}). ${EX.en}`;
  return `الساعة ${hour(l, h)}. مرات الدخول: ${q.passed}. الأشخاص المختلفون: ${q.people}. الموجودون في الداخل الآن: ${q.passed} − ${q.passed - q.inside} = ${q.inside}. ${EX.ar}`; };

// ── 5. the badge ──────────────────────────────────────────────────────────
export const BA_OPT = ['societe', 'role', 'code', 'ateliers', 'tel']; export const BA_DEF = { societe: true, role: true, code: true, ateliers: false, tel: false };
// layout rule of the example: a badge of 120 by 72 mm, 8 mm of margin above and below, 56 mm to share. Each printed line takes a fixed
// height; the name keeps the rest, on two lines, each line being 1.6 times as high as its letters. Under 7 mm the name is too small.
export const BADGE = { w: 120, h: 72, margin: 8, use: 56, two: 3.2, enough: 7 }; export const TAKES = { role: 8, societe: 7, ateliers: 9, code: 18, tel: 6 };
export const badge = (s) => { const on = BA_OPT.filter((k) => s[k]); const taken = on.reduce((a, k) => a + TAKES[k], 0); const rest = BADGE.use - taken; const mm = rest / BADGE.two; return { on, taken, rest, mm, mmR: tenth(mm), ok: mm >= BADGE.enough }; };
const BAN = {
  fr: { societe: 'société', role: 'rôle', code: 'code QR', ateliers: 'ateliers', tel: 'téléphone' },
  en: { societe: 'company', role: 'role', code: 'QR code', ateliers: 'workshops', tel: 'phone' },
  ar: { societe: 'الشركة', role: 'الصفة', code: 'رمز QR', ateliers: 'الورشات', tel: 'الهاتف' },
};
const BAG = {
  fr: { societe: 'engager la conversation', role: 'savoir à qui l’on parle', code: 'entrer et laisser son contact d’un scan', ateliers: 'retrouver sa salle' },
  en: { societe: 'starting a conversation', role: 'knowing who one is talking to', code: 'getting in and leaving a contact with one scan', ateliers: 'finding the right room' },
  ar: { societe: 'بدء الحديث', role: 'معرفة صفة المتحدث إلينا', code: 'الدخول وترك بيانات الاتصال بمسح واحد', ateliers: 'إيجاد القاعة' },
};
const baSay = (l) => (s) => { const q = badge(s); const n = q.on.length; const sep = l === 'ar' ? '، ' : ', '; const p = n ? ` (${q.on.map((k) => BAN[l][k]).join(sep)})` : ''; const g = q.on.filter((k) => k !== 'tel').map((k) => BAG[l][k]).join(sep); const mm = dec(l, q.mmR);
  if (l === 'fr') return `${n} ${s2(l, n, 'élément ajouté', 'éléments ajoutés')} sur ${BA_OPT.length}${p}. Lettres du nom : ${mm} mm, ${q.ok ? 'assez grandes' : `sous les ${BADGE.enough} mm de notre règle, trop petites`}. ${g ? `Le badge permet : ${g}. ` : 'Le badge ne dit que le nom. '}${s.tel ? 'Attention : n’importe qui peut lire ou photographier le numéro de téléphone ; mettez-le derrière le code. ' : ''}${EX.fr}`;
  if (l === 'en') return `${n} ${s2(l, n, 'item', 'items')} added out of ${BA_OPT.length}${p}. Letters of the name: ${mm} mm, ${q.ok ? 'large enough' : `under the ${BADGE.enough} mm of our rule, too small`}. ${g ? `The badge allows: ${g}. ` : 'The badge only gives the name. '}${s.tel ? 'Warning: anyone can read or photograph the phone number; put it behind the code. ' : ''}${EX.en}`;
  return `المضاف: ${n} من ${BA_OPT.length}${p}. ارتفاع حروف الاسم: ${mm} مم، ${q.ok ? 'وهو كافٍ' : `أي أقل من ${BADGE.enough} مم في قاعدتنا، وهو صغير جداً`}. ${g ? `ما تتيحه البطاقة: ${g}. ` : 'البطاقة لا تقول إلا الاسم. '}${s.tel ? 'تنبيه: يستطيع أي شخص قراءة رقم الهاتف أو تصويره، فضعوه خلف الرمز. ' : ''}${EX.ar}`; };

export const CONTROLS = {
  fr: {
    plateau: { label: 'Inscriptions acceptées', format: (v) => `${v}`, say: plSay('fr') },
    boites: { label: 'Chercher par', options: { exact: 'Orthographe exacte', simple: 'Sans accents ni espaces', proche: 'Orthographes voisines', code: 'Code ou téléphone' }, say: boSay('fr') },
    comptoir: { label: 'À 10 h 40', options: { salle: 'Autre salle', retard: '40 minutes de retard', annule: 'Annulé', journee: 'Toute la journée décalée' }, say: chSay('fr') },
    portes: { label: 'Heure', format: (v) => hour('fr', v), say: poSay('fr') },
    etiquette: { label: 'Imprimé avec le nom', options: { societe: 'Société', role: 'Rôle', code: 'Code QR', ateliers: 'Ateliers du jour', tel: 'Téléphone' }, say: baSay('fr') },
  },
  en: {
    plateau: { label: 'Registrations accepted', format: (v) => `${v}`, say: plSay('en') },
    boites: { label: 'Search by', options: { exact: 'Exact spelling', simple: 'No accents or spaces', proche: 'Close spellings', code: 'Code or phone' }, say: boSay('en') },
    comptoir: { label: 'At 10:40', options: { salle: 'Another room', retard: '40 minutes late', annule: 'Cancelled', journee: 'Whole day moved' }, say: chSay('en') },
    portes: { label: 'Time', format: (v) => hour('en', v), say: poSay('en') },
    etiquette: { label: 'Printed with the name', options: { societe: 'Company', role: 'Role', code: 'QR code', ateliers: 'Workshops of the day', tel: 'Phone' }, say: baSay('en') },
  },
  ar: {
    plateau: { label: 'التسجيلات المقبولة', format: (v) => `${v}`, say: plSay('ar') },
    boites: { label: 'البحث حسب', options: { exact: 'الكتابة نفسها', simple: 'بلا حركات ولا مسافات', proche: 'الكتابات المتقاربة', code: 'الرمز أو الهاتف' }, say: boSay('ar') },
    comptoir: { label: 'الساعة 10:40', options: { salle: 'قاعة أخرى', retard: 'تأخر 40 دقيقة', annule: 'إلغاء', journee: 'تأخير اليوم كله' }, say: chSay('ar') },
    portes: { label: 'الساعة', format: (v) => hour('ar', v), say: poSay('ar') },
    etiquette: { label: 'المطبوع مع الاسم', options: { societe: 'الشركة', role: 'الصفة', code: 'رمز QR', ateliers: 'ورشات اليوم', tel: 'الهاتف' }, say: baSay('ar') },
  },
};

// ── what is drawn ─────────────────────────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Congrès, salons, conférences · 2027', title: ['Logiciel', 'de gestion', 'd’événement'], titleSize: 98, subtitle: ['Inscrit ne veut pas dire présent.', 'Comptez les gâteaux, pas les caissettes.'] },
    plateau: { l: 'fr', title: '300 sièges, combien d’inscrits ?', header: 'Trois inscrits sur quatre viennent, dans cet exemple', alt: 'Un grand plateau rond vu de dessus. Au centre, 60 caissettes pour 300 sièges ; autour, les inscriptions acceptées en plus. Une caissette pleine : cinq personnes venues. Une caissette vide : cinq absentes. Avec 300 inscriptions, 225 personnes attendues et 75 sièges vides. Avec 380, 285 attendues, 15,1 sièges vides en moyenne et 3,1 % de risque de dépasser 300. Avec 420, 315 attendues, 94,7 % de risque. Exemple construit.', reg: 'inscriptions acceptées', seats: 'sièges', here: ['personnes', 'attendues'], empty: [['siège vide', 'en moyenne'], ['sièges vides', 'en moyenne']], over: ['de risque', 'de dépasser 300'], dec: { vide: 'Des sièges vides, et des gens refusés.', juste: 'Salle presque pleine, petit risque.', deborde: 'Prévoyez une deuxième salle.' }, leg: ['5 présents', '5 absents', '5 sans siège'], foot: 'Exemple construit. Une pièce : 5 personnes.' },
    boites: { l: 'fr', title: '« Yacine Ben Ali, société C »', header: '24 inscriptions inventées, quatre façons de chercher', alt: 'Vingt-quatre boîtes blanches à ruban rose, une par inscription. Celles que la recherche trouve s’ouvrent. Orthographe exacte : 0 boîte. Sans majuscules, accents, espaces, tirets ni ordre : 1, mais une autre personne, Ben Ali Yacine de la société F. Orthographes voisines : 4, dont BENALI Yassine de la société C et بن علي ياسين. Code de l’invitation : 1, la bonne. Exemple construit.', way: { exact: 'Orthographe exacte', simple: 'Sans accents, espaces ni ordre', proche: 'Orthographes voisines', code: 'Code de l’invitation' }, key: 'comparé :', found: ['ligne trouvée', 'lignes trouvées'], next: { exact: ['Une personne renvoyée à tort.', 'Cherchez autrement avant de dire non.'], simple: ['Une autre personne.', 'Demandez la société.'], proche: ['Demandez la société.', 'Ne lisez pas la liste à voix haute.'], code: ['C’est la bonne ligne.', 'Remettez le badge.'] }, leg: ['la bonne personne', 'une autre personne'], foot: 'Exemple construit. Noms et sociétés inventés.' },
    comptoir: { l: 'fr', title: '10 h 40, le programme change', header: '612 inscrits, dont 84 à l’atelier de 11 heures', alt: 'Quatre salles sur un comptoir, les heures de 11 h à 14 h 30. Chaque atelier est un petit plateau, une pièce par personne. L’atelier A réunit 84 personnes. Autre salle : 84 à prévenir. 40 minutes de retard : 84, dont 23 ont aussi l’atelier D. Annulé : 84, 31 places ailleurs, 53 sans place. Toute la journée décalée : 612. Un message à tout le monde dérange 528 personnes pour rien dans les trois premiers cas, 0 dans le dernier. Exemple construit.', way: { salle: 'L’atelier A change de salle', retard: 'L’atelier A : 40 minutes de retard', annule: 'L’atelier A est annulé', journee: 'Tout commence une heure plus tard' }, room: 'Salle', shop: 'Atelier', free: 'libre', then: 'puis', tell: 'personnes à prévenir', idle: 'dérangées pour rien, avec un message à tous', spec: { salle: ['Même heure, autre porte.', 'L’écran de la salle 1 indique la salle 4.'], retard: ['ont aussi l’atelier D, à 12 h 15.', 'Ces personnes doivent choisir.'], annule: ['restent sans place : 84 − 31.', 'Prévenez-les en premier.'], journee: ['Tout le monde est concerné.', 'Ici, le message à tous est le bon.'] }, foot: 'Exemple construit. Une case en bas : 12 personnes.' },
    portes: { l: 'fr', title: 'Combien dedans, maintenant ?', header: 'Un salon d’un jour, compté aux portes de 9 h à 17 h', alt: 'Trois longs plateaux côte à côte, une pièce par personne ou par passage. À midi : 390 passages à l’entrée, 390 personnes différentes, 340 à l’intérieur. À 14 h : 484, 422 et 297. À 17 h : 552 passages, 490 personnes différentes et 0 à l’intérieur, le dernier plateau est vide. Exemple construit.', col: [['passages', 'à l’entrée'], ['personnes', 'différentes'], ['à l’intérieur', 'maintenant']], during: 'Dans l’heure :', ins: ['entrée', 'entrées'], outs: ['sortie', 'sorties'], foot: 'Exemple construit. Une pièce : un passage ou une personne.' },
    etiquette: { l: 'fr', title: 'Ce que l’on imprime, le nom le paie', header: 'Un badge de 120 × 72 mm, 56 mm à partager', alt: 'Une boîte blanche à ruban rose, et son étiquette : le badge de Yacine Ben Ali. Chaque ligne ajoutée prend sa hauteur au nom. Nom seul : lettres de 17,5 mm. Avec société, rôle et code QR : 7,2 mm. Avec les cinq éléments : 2,5 mm. Le numéro de téléphone imprimé porte un avertissement. Exemple construit.', first: 'Yacine', last: 'Ben Ali', val: { role: 'Intervenant', societe: 'Société C', ateliers: '11 h 00 Atelier A · 12 h 15 Atelier D', code: ['référence', 'K7Q4MD'], tel: 'Tél. 00 00 00 00 00' }, high: 'hauteur des lettres du nom', ok: 'Assez grand', no: 'Trop petit', rule: 'Notre règle : 7 mm au moins', give: { societe: 'Société : la conversation commence', role: 'Rôle : on sait à qui l’on parle', code: 'Code QR : un scan pour entrer', ateliers: 'Ateliers : on retrouve sa salle', tel: 'Téléphone : tout le monde peut le lire' }, foot: 'Exemple construit. Code dessiné, pas un vrai code.' },
  },
  en: {
    cover: { eyebrow: 'Congresses, exhibitions, conferences · 2027', title: ['Event', 'management', 'software'], titleSize: 98, subtitle: ['Registered does not mean present.', 'Count the sweets, not the paper cases.'] },
    plateau: { l: 'en', title: '300 seats, how many registered?', header: 'Three registered people in four come, in this example', alt: 'A large round tray seen from above. In the middle, 60 paper cases for 300 seats; around them, the extra registrations accepted. A full case: five people who came. An empty case: five absent. With 300 registrations, 225 people expected and 75 empty seats. With 380, 285 expected, 15.1 empty seats on average and a 3.1% risk of going over 300. With 420, 315 expected, a 94.7% risk. Constructed example.', reg: 'registrations accepted', seats: 'seats', here: ['people', 'expected'], empty: [['empty seat', 'on average'], ['empty seats', 'on average']], over: ['risk of going', 'over 300'], dec: { vide: 'Empty seats, and people refused.', juste: 'Hall almost full, small risk.', deborde: 'Plan a second room.' }, leg: ['5 came', '5 absent', '5 without a seat'], foot: 'Constructed example. One piece: 5 people.' },
    boites: { l: 'en', title: '“Yacine Ben Ali, company C”', header: '24 invented registrations, four ways of searching', alt: 'Twenty-four white boxes with a pink ribbon, one per registration. Those the search finds are opened. Exact spelling: 0 boxes. Ignoring capitals, accents, spaces, hyphens and order: 1, but another person, Ben Ali Yacine of company F. Close spellings: 4, among them BENALI Yassine of company C and بن علي ياسين. Code of the invitation: 1, the right one. Constructed example.', way: { exact: 'Exact spelling', simple: 'No accents, spaces or order', proche: 'Close spellings', code: 'Code of the invitation' }, key: 'compared:', found: ['line found', 'lines found'], next: { exact: ['Wrongly turned away.', 'Search another way before saying no.'], simple: ['It is somebody else.', 'Ask for the company.'], proche: ['Ask for the company.', 'Do not read the list aloud.'], code: ['It is the right line.', 'Hand over the badge.'] }, leg: ['the right person', 'another person'], foot: 'Constructed example. Invented names and companies.' },
    comptoir: { l: 'en', title: '10:40, the programme changes', header: '612 registered, 84 of them for the 11 o’clock workshop', alt: 'Four rooms on a counter, the hours from 11:00 to 14:30. Each workshop is a small tray, one piece per person. Workshop A has 84 people. Another room: 84 to tell. 40 minutes late: 84, of whom 23 also have workshop D. Cancelled: 84, 31 places elsewhere, 53 without a place. Whole day moved: 612. A message to everybody disturbs 528 people for nothing in the first three cases, 0 in the last. Constructed example.', way: { salle: 'Workshop A changes rooms', retard: 'Workshop A: 40 minutes late', annule: 'Workshop A is cancelled', journee: 'Everything starts one hour later' }, room: 'Room', shop: 'Workshop', free: 'free', then: 'then', tell: 'people to tell', idle: 'disturbed for nothing, with a message to all', spec: { salle: ['Same time, another door.', 'The screen at room 1 points to room 4.'], retard: ['also have workshop D, at 12:15.', 'These people must choose.'], annule: ['are left without a place: 84 − 31.', 'Tell them first.'], journee: ['Everybody is concerned.', 'Here, the message to all is right.'] }, foot: 'Constructed example. One square below: 12 people.' },
    portes: { l: 'en', title: 'How many inside, right now?', header: 'A one-day exhibition, counted at the doors from 9 to 17', alt: 'Three long trays side by side, one piece per person or per passage. At noon: 390 passages in, 390 different people, 340 inside. At 14:00: 484, 422 and 297. At 17:00: 552 passages, 490 different people and 0 inside, the last tray is empty. Constructed example.', col: [['passages', 'at the entrance'], ['different', 'people'], ['inside', 'right now']], during: 'This hour:', ins: ['entry', 'entries'], outs: ['exit', 'exits'], foot: 'Constructed example. One piece: a passage or a person.' },
    etiquette: { l: 'en', title: 'What is printed, the name pays for', header: 'A badge of 120 × 72 mm, 56 mm to share', alt: 'A white box with a pink ribbon, and its label: the badge of Yacine Ben Ali. Each added line takes its height from the name. Name alone: letters of 17.5 mm. With company, role and QR code: 7.2 mm. With all five items: 2.5 mm. The printed phone number carries a warning. Constructed example.', first: 'Yacine', last: 'Ben Ali', val: { role: 'Speaker', societe: 'Company C', ateliers: '11:00 Workshop A · 12:15 Workshop D', code: ['reference', 'K7Q4MD'], tel: 'Phone 00 00 00 00 00' }, high: 'height of the name’s letters', ok: 'Large enough', no: 'Too small', rule: 'Our rule: at least 7 mm', give: { societe: 'Company: a conversation starts', role: 'Role: we know who we are talking to', code: 'QR code: one scan to get in', ateliers: 'Workshops: the right room is found', tel: 'Phone: everybody can read it' }, foot: 'Constructed example. A drawn code, not a real one.' },
  },
  ar: {
    cover: { eyebrow: 'مؤتمرات ومعارض وندوات · 2027', title: ['برنامج', 'إدارة الفعاليات'], titleSize: 104, subtitle: ['من سجّل لم يحضر بعد.', 'عدّوا الحلوى، لا أوراقها.'] },
    plateau: { l: 'ar', title: '300 مقعد، فكم تسجيلاً نقبل؟', header: 'في هذا المثال يحضر ثلاثة من كل أربعة مسجّلين', alt: 'صينية مستديرة كبيرة تُرى من فوق. في الوسط 60 ورقة حلوى تمثل 300 مقعد، وحولها التسجيلات المقبولة زيادة. الورقة الممتلئة: خمسة حضروا. والورقة الفارغة: خمسة غابوا. مع 300 تسجيل: الحضور المتوقع 225 والمقاعد الفارغة 75. ومع 380: الحضور 285، والمقاعد الفارغة 15.1 في المتوسط، وخطر تجاوز 300 هو 3.1%. ومع 420: الحضور 315 والخطر 94.7%. مثال مركّب.', reg: 'عدد التسجيلات المقبولة', seats: 'مقعد', here: ['الحضور', 'المتوقع'], empty: [['مقاعد فارغة', 'في المتوسط'], ['مقاعد فارغة', 'في المتوسط']], over: ['خطر تجاوز', '300 شخص'], dec: { vide: 'مقاعد فارغة، وأشخاص رُفضوا.', juste: 'قاعة شبه ممتلئة، وخطر صغير.', deborde: 'جهّزوا قاعة ثانية.' }, leg: ['5 حضروا', '5 غابوا', '5 بلا مقعد'], foot: 'مثال مركّب. كل قطعة تمثل 5 أشخاص.' },
    boites: { l: 'ar', title: '«ياسين بن علي، من شركة ج»', header: '24 تسجيلاً من نسج الخيال، وأربع طرق للبحث', alt: 'أربع وعشرون علبة بيضاء بشريط وردي، علبة لكل تسجيل. تنفتح العلب التي يجدها البحث. الكتابة نفسها تماماً: 0. بصرف النظر عن الأحرف الكبيرة والحركات والمسافات والشرطات والترتيب: علبة واحدة، لكنها لشخص آخر من شركة و. الكتابات المتقاربة: 4 علب، منها BENALI Yassine من شركة ج و«بن علي ياسين». رمز الدعوة: علبة واحدة، وهي الصحيحة. مثال مركّب.', way: { exact: 'الكتابة نفسها تماماً', simple: 'بلا حركات ولا مسافات ولا ترتيب', proche: 'الكتابات المتقاربة', code: 'رمز الدعوة' }, key: 'ما يُقارَن:', found: ['سطر وُجد', 'أسطر وُجدت'], next: { exact: ['رُدّ الضيف خطأً.', 'ابحثوا بطريقة أخرى قبل الرفض.'], simple: ['إنه شخص آخر.', 'اسألوا عن الشركة.'], proche: ['اسألوا عن الشركة.', 'لا تقرؤوا القائمة بصوت عالٍ.'], code: ['هذا هو السطر الصحيح.', 'سلّموا البطاقة.'] }, leg: ['الشخص الصحيح', 'شخص آخر'], foot: 'مثال مركّب. الأسماء والشركات من نسج الخيال.' },
    comptoir: { l: 'ar', title: 'الساعة 10:40، البرنامج يتغير', header: '612 مسجّلاً، منهم 84 في ورشة الساعة 11', alt: 'أربع قاعات على طاولة عرض، والساعات من 11:00 إلى 14:30 من اليمين إلى اليسار. كل ورشة صينية صغيرة، وفيها قطعة لكل شخص. في الورشة أ 84 شخصاً. قاعة أخرى: نخبر 84. تأخر 40 دقيقة: نخبر 84، منهم 23 لديهم الورشة د أيضاً. إلغاء: نخبر 84، وتبقى 31 مكاناً في الورشات الأخرى، و53 بلا مكان. تأخير اليوم كله: نخبر 612. رسالة إلى الجميع تزعج 528 شخصاً بلا سبب في الحالات الثلاث الأولى، و0 في الأخيرة. مثال مركّب.', way: { salle: 'الورشة أ تنتقل إلى قاعة أخرى', retard: 'الورشة أ تتأخر 40 دقيقة', annule: 'أُلغيت الورشة أ', journee: 'كل شيء يبدأ بعد ساعة من موعده' }, room: 'القاعة', shop: 'الورشة', free: 'فارغة', then: 'ثم', tell: 'عدد من يجب إخبارهم', idle: 'تزعجهم بلا سبب رسالة إلى الجميع', spec: { salle: ['الساعة نفسها، والباب تغيّر.', 'شاشة القاعة 1 تدلّ على القاعة 4.'], retard: ['لديهم الورشة د أيضاً، الساعة 12:15.', 'على هؤلاء أن يختاروا.'], annule: ['بقوا بلا مكان: 84 ناقص 31.', 'أخبروهم قبل غيرهم.'], journee: ['الأمر يعني الجميع.', 'هنا تصلح الرسالة إلى الجميع.'] }, foot: 'مثال مركّب. كل مربع في الأسفل: 12 شخصاً.' },
    portes: { l: 'ar', title: 'كم شخصاً في الداخل الآن؟', header: 'معرض من يوم واحد، والعدّ عند الأبواب من 9 إلى 17', alt: 'ثلاث صوانٍ طويلة جنباً إلى جنب، قطعة لكل شخص أو لكل مرور. عند الساعة 12:00: مرات الدخول 390، والأشخاص المختلفون 390، والموجودون في الداخل 340. وعند 14:00: 484 ثم 422 ثم 297. وعند 17:00: مرات الدخول 552، والأشخاص المختلفون 490، ولا أحد في الداخل، والصينية الأخيرة فارغة. مثال مركّب.', col: [['مرات', 'الدخول'], ['أشخاص', 'مختلفون'], ['في الداخل', 'الآن']], during: 'خلال الساعة:', ins: ['دخول', 'دخول'], outs: ['خروج', 'خروج'], foot: 'مثال مركّب. كل قطعة: مرور واحد أو شخص واحد.' },
    etiquette: { l: 'ar', title: 'كل ما نطبعه يأخذ من الاسم', header: 'بطاقة من 120 × 72 مم، وفيها 56 مم نتقاسمها', alt: 'علبة بيضاء بشريط وردي وعليها ملصق: بطاقة ياسين بن علي. كل سطر نضيفه يأخذ ارتفاعه من الاسم. الاسم وحده: حروف بارتفاع 17.5 مم. مع الشركة والصفة ورمز QR: 7.2 مم. ومع العناصر الخمسة: 2.5 مم. ورقم الهاتف المطبوع يصحبه تنبيه. مثال مركّب.', first: 'ياسين', last: 'بن علي', val: { role: 'متحدث', societe: 'شركة ج', ateliers: '11:00 الورشة أ · 12:15 الورشة د', code: ['المرجع', 'K7Q4MD'], tel: 'الهاتف 0000000000' }, high: 'ارتفاع حروف الاسم', ok: 'كبير بما يكفي', no: 'صغير جداً', rule: 'قاعدتنا: 7 مم على الأقل', give: { societe: 'الشركة: يبدأ الحديث', role: 'الصفة: نعرف مع من نتحدث', code: 'رمز QR: مسح واحد للدخول', ateliers: 'الورشات: نجد القاعة', tel: 'الهاتف: يقرؤه الجميع' }, foot: 'مثال مركّب. الرمز مرسوم وليس رمزاً حقيقياً.' },
  },
};
