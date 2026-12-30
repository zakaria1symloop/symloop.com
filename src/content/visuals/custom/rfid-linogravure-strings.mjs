// Data and words of the figures of rfid-linogravure.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything is a constructed example: the laundry, its hotels, its bag of 24 pieces, the stream of
// reads at its gate and the pieces missed around the antenna are invented to explain what an RFID software does. The counts
// around the antenna are not a measure of any tag or reader. No amount of money, no building time, no statistic.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. the question first, then the label ─────────────────────────────────
export const QU_OPT = ['caisse', 'sacs', 'bien', 'palette', 'visiteur'];
export const QU_DEF = 'sacs';
export const ANSWER = { caisse: 0, sacs: 3, bien: 1, palette: 3, visiteur: 2 }; // 0 barcode, 1 QR, 2 NFC, 3 UHF

// ── 2. what surrounds 24 tags ─────────────────────────────────────────────
export const AU_OPT = ['sec', 'mouille', 'metal', 'pile', 'fort'];
export const AU_DEF = 'mouille';
export const TAGS = 24;
export const LOST = { sec: [], mouille: [8, 11, 14, 15, 17, 18, 20, 21, 23], metal: [3, 9, 10, 12, 16, 19, 20], pile: [1, 4, 7, 8, 11, 12, 15, 16, 19, 20, 22], fort: [] };
export const NEXTROOM = { sec: 0, mouille: 0, metal: 0, pile: 0, fort: 6 };
export const seen = (k) => TAGS - LOST[k].length;

// ── 3. raw reads become passages ──────────────────────────────────────────
// seconds at which the gate read some linen, written down for four trolleys: the true answer is known by construction
export const STREAM = [[0, 1, 3, 4, 8], [20, 21, 24, 26, 31], [40, 42, 43, 46], [60, 61, 63]];
export const TROLLEYS = STREAM.length;
export const READS = STREAM.flat();
export const FE = { min: 1, max: 15, step: 1, def: 3 };
// a silence longer than the window closes the passage
export const passages = (w) => READS.reduce((out, t) => { const last = out.at(-1); if (last && t - last.at(-1) <= w) last.push(t); else out.push([t]); return out; }, []);
export const verdict = (w) => Math.sign(passages(w).length - TROLLEYS); // 1 too many, 0 right, -1 merged

// ── 4. the bag comes back: 12 sheets, 8 towels, 4 tablecloths ─────────────
export const SA_OPT = ['complet', 'deux', 'intrus', 'muet', 'echange'];
export const SA_DEF = 'echange';
export const KINDS = [12, 8, 4];
export const EXPECTED = KINDS.reduce((a, x) => a + x, 0);
export const kindOf = (i) => (i < 12 ? 0 : i < 20 ? 1 : 2);
export const BAG = { complet: { gone: [], mute: [], extra: 0 }, deux: { gone: [4, 15], mute: [], extra: 0 }, intrus: { gone: [], mute: [], extra: 1 }, muet: { gone: [], mute: [7], extra: 0 }, echange: { gone: [4, 15], mute: [], extra: 2 } };
export const absent = (k) => [...BAG[k].gone, ...BAG[k].mute];
export const present = (k) => EXPECTED - absent(k).length;
export const readCount = (k) => present(k) + BAG[k].extra;
const byKind = (k, list) => KINDS.map((n, i) => (list === 'here' ? n : 0) + absent(k).filter((x) => kindOf(x) === i).length * (list === 'here' ? -1 : 1));

// ── 5. the life of one sheet: five reading points, seven questions ────────
export const VI_OPT = ['sortie', 'hotel', 'ramassage', 'entree', 'table'];
export const VI_DEF = { sortie: true, hotel: false, ramassage: false, entree: true, table: false };
export const ASK = [(s) => s.sortie, (s) => s.hotel, (s) => s.ramassage, (s) => s.entree, (s) => s.entree, (s) => s.table, (s) => s.sortie && s.hotel && s.ramassage && s.entree];
export const known = (s) => ASK.filter((f) => f(s)).length;

// ── the sentences under the controls ──────────────────────────────────────
const QU_SAY = {
  fr: { caisse: 'Prix à la caisse : le code-barres. Un article à la fois, dans la main, déjà tourné vers le lecteur : le RFID n’y ajoute rien.', sacs: '300 pièces en sacs fermés : l’UHF. Un par un, il faudrait ouvrir les sacs et faire 300 gestes ; ici, on passe le sac et l’on compare la liste.', bien: 'Un matériel contrôlé au téléphone : le QR. L’appareil photo suffit, vous l’imprimez vous-même. Prenez le NFC si l’étiquette se salit ou s’arrache.', palette: 'Une palette à la porte : l’UHF, si personne ne descend du chariot pour viser. Avec 3 palettes par jour, un code-barres suffit.', visiteur: 'Le badge d’un visiteur : le NFC. On veut un geste volontaire, tout près du lecteur, et surtout pas une lecture de loin.' },
  en: { caisse: 'Price at the till: the barcode. One item at a time, in the hand, already facing the reader: RFID adds nothing here.', sacs: '300 pieces in closed bags: UHF. One by one, you would open the bags and make 300 gestures; here, the bag goes past and the list is compared.', bien: 'One asset checked on a phone: the QR code. The camera is enough and you print it yourself. Take NFC if the label gets dirty or torn off.', palette: 'A pallet at the gate: UHF, if nobody gets off the forklift to aim. With 3 pallets a day, a barcode is enough.', visiteur: 'A visitor’s badge: NFC. You want a deliberate gesture, close to the reader, and certainly not a reading from afar.' },
  ar: { caisse: 'السعر عند الصندوق: الرمز الشريطي. سلعة واحدة في كل مرة، في اليد وموجّهة نحو القارئ: لا تضيف تقنية RFID شيئاً هنا.', sacs: '300 قطعة في أكياس مغلقة: UHF. واحدة واحدة، يجب فتح الأكياس والقيام بـ 300 حركة؛ أما هنا فيمرّ الكيس وتُقارَن القائمة.', bien: 'جهاز واحد يُفحص بالهاتف: رمز QR. تكفي الكاميرا وتطبعونه بأنفسكم. واختاروا NFC إذا كان الملصق يتّسخ أو يُنزع.', palette: 'منصة عند البوابة: UHF، إذا لم يكن أحد ينزل من الرافعة ليصوّب. ومع 3 منصات في اليوم يكفي رمز شريطي.', visiteur: 'شارة زائر: NFC. المطلوب حركة مقصودة قرب القارئ، لا قراءة من بعيد.' },
};
const quSay = (l) => (k) => `${QU_SAY[l][k]} ${EX[l]}`;

const AU_HINT = {
  fr: { sec: 'Le cas facile. Refaites-le trois fois : la liste doit être la même.', mouille: 'L’eau absorbe l’onde. Lisez après l’essorage, ou plus près, sac retourné.', metal: 'Le métal renvoie l’onde ailleurs. Changez l’angle, éloignez le linge des barres, ou prenez une étiquette faite pour le métal.', pile: 'Serrées l’une contre l’autre, les étiquettes se cachent. Décalez la pile et repassez de l’autre côté.', fort: 'Tout est lu, et le voisin aussi. Baissez la puissance jusqu’à perdre ses pièces, puis recomptez les 24.' },
  en: { sec: 'The easy case. Do it three times: the list must be the same.', mouille: 'Water absorbs the wave. Read after spinning, or closer, with the bag turned over.', metal: 'Metal sends the wave elsewhere. Change the angle, move the linen away from the bars, or take a tag made for metal.', pile: 'Pressed against each other, the tags hide. Shift the pile and pass again from the other side.', fort: 'Everything is read, and so is the neighbour. Lower the power until its pieces vanish, then count the 24 again.' },
  ar: { sec: 'الحالة السهلة. أعيدوها ثلاث مرات: يجب أن تكون القائمة نفسها.', mouille: 'الماء يمتصّ الموجة. اقرؤوا بعد العصر، أو من مسافة أقرب مع قلب الكيس.', metal: 'المعدن يعكس الموجة إلى جهة أخرى. غيّروا الزاوية، أو أبعدوا البياضات عن القضبان، أو اختاروا بطاقة مصنوعة للمعدن.', pile: 'حين تلتصق البطاقات يخفي بعضها بعضاً. حرّكوا الكومة ومرّوا ثانية من الجهة الأخرى.', fort: 'قُرئ كل شيء، ومعه قطع الجيران. اخفضوا القدرة حتى تختفي قطعهم، ثم أعيدوا عدّ الـ 24.' },
};
const auSay = (l) => (k) => {
  const a = seen(k); const b = LOST[k].length; const n = NEXTROOM[k];
  if (l === 'fr') return `Lues : ${a} sur ${TAGS}. Ratées : ${TAGS} − ${a} = ${b}. En trop, dans la pièce voisine : ${n}${n ? `, donc ${a} + ${n} = ${a + n} numéros à l’écran` : ''}. ${AU_HINT.fr[k]} ${EX.fr}`;
  if (l === 'en') return `Read: ${a} of ${TAGS}. Missed: ${TAGS} − ${a} = ${b}. Extra, in the next room: ${n}${n ? `, so ${a} + ${n} = ${a + n} numbers on the screen` : ''}. ${AU_HINT.en[k]} ${EX.en}`;
  return `المقروءة: ${a} من ${TAGS}. الفائتة: ${TAGS} − ${a} = ${b}. الزائدة، في الغرفة المجاورة: ${n}${n ? `، أي ${a} + ${n} = ${a + n} رقماً على الشاشة` : ''}. ${AU_HINT.ar[k]} ${EX.ar}`;
};

const feSay = (l) => (w) => {
  const n = passages(w).length; const v = verdict(w); const d = Math.abs(n - TROLLEYS);
  if (l === 'fr') return `Fenêtre de silence : ${w} s. Le logiciel transforme ${READS.length} lectures en ${n} passage${n > 1 ? 's' : ''}, pour ${TROLLEYS} chariots réels. ${v > 0 ? `Trop court : ${n} − ${TROLLEYS} = ${d} passage${d > 1 ? 's' : ''} de trop, un chariot est coupé en morceaux.` : v < 0 ? `Trop long : ${TROLLEYS} − ${n} = ${d} chariot${d > 1 ? 's' : ''} avalé${d > 1 ? 's' : ''} par le précédent.` : 'C’est juste : un passage par chariot.'} ${EX.fr}`;
  if (l === 'en') return `Silence window: ${w} s. The software turns ${READS.length} reads into ${n} passage${n > 1 ? 's' : ''}, for ${TROLLEYS} real trolleys. ${v > 0 ? `Too short: ${n} − ${TROLLEYS} = ${d} passage${d > 1 ? 's' : ''} too many, a trolley is cut into pieces.` : v < 0 ? `Too long: ${TROLLEYS} − ${n} = ${d} trolley${d > 1 ? 's' : ''} swallowed by the one before.` : 'This is right: one passage per trolley.'} ${EX.en}`;
  return `نافذة الصمت: ${w} ث. يحوّل البرنامج القراءات (${READS.length}) إلى عدد من المرورات: ${n}، والعربات الحقيقية: ${TROLLEYS}. ${v > 0 ? `قصيرة جداً: المرورات الزائدة ${n} − ${TROLLEYS} = ${d}، فالعربة الواحدة قُطّعت أجزاء.` : v < 0 ? `طويلة جداً: العربات التي ابتلعتها سابقتها ${TROLLEYS} − ${n} = ${d}.` : 'هذا صحيح: مرور واحد لكل عربة.'} ${EX.ar}`;
};

const SA_HINT = {
  fr: { complet: 'Signez le bon et rangez le sac.', deux: 'Videz d’abord le sac sur la table, puis cherchez où ces 2 pièces ont été vues en dernier.', intrus: 'Mettez-la dans le bac « autre hôtel » : ailleurs, quelqu’un la cherche.', muet: 'Comptez à la main : 24 pièces sur la table. Rien n’est perdu, une étiquette est morte. Remplacez-la et reliez la nouvelle au même drap.', echange: 'Un simple compteur dirait « 24, tout va bien ». Sortez d’abord les 2 pièces étrangères, puis cherchez les 2 absentes.' },
  en: { complet: 'Sign the slip and put the bag away.', deux: 'Empty the bag on the table first, then look for the place where these 2 pieces were last seen.', intrus: 'Put it in the “other hotel” bin: somewhere, somebody is looking for it.', muet: 'Count by hand: 24 pieces on the table. Nothing is lost, one tag is dead. Replace it and link the new one to the same sheet.', echange: 'A simple counter would say “24, all is well”. Take the 2 foreign pieces out first, then look for the 2 that are missing.' },
  ar: { complet: 'وقّعوا الوصل وضعوا الكيس في مكانه.', deux: 'أفرغوا الكيس على الطاولة أولاً، ثم ابحثوا عن آخر مكان شوهدت فيه القطعتان.', intrus: 'ضعوها في صندوق «فندق آخر»: هناك من يبحث عنها.', muet: 'عدّوا باليد: 24 قطعة على الطاولة. لم يضع شيء، بل ماتت بطاقة. استبدلوها واربطوا الجديدة بالشرشف نفسه.', echange: 'العدّاد وحده يقول «24، كل شيء بخير». أخرجوا القطعتين الغريبتين أولاً، ثم ابحثوا عن الغائبتين.' },
};
const saSay = (l) => (k) => {
  const p = present(k); const m = absent(k).length; const x = BAG[k].extra; const r = readCount(k);
  if (l === 'fr') return `Lues : ${p} + ${x} = ${r}. Attendues : ${EXPECTED}. Présentes : ${p}. Manquantes : ${EXPECTED} − ${p} = ${m}. Non attendues : ${x}. ${SA_HINT.fr[k]} ${EX.fr}`;
  if (l === 'en') return `Read: ${p} + ${x} = ${r}. Expected: ${EXPECTED}. Present: ${p}. Missing: ${EXPECTED} − ${p} = ${m}. Not expected: ${x}. ${SA_HINT.en[k]} ${EX.en}`;
  return `المقروءة: ${p} + ${x} = ${r}. المنتظرة: ${EXPECTED}. الموجودة: ${p}. الناقصة: ${EXPECTED} − ${p} = ${m}. غير المنتظرة: ${x}. ${SA_HINT.ar[k]} ${EX.ar}`;
};

const POINT = {
  fr: ['sortie du propre', 'arrivée à l’hôtel', 'ramassage du sale', 'entrée à la blanchisserie', 'table de couture'],
  en: ['clean exit', 'arrival at the hotel', 'dirty pick-up', 'entry at the laundry', 'mending table'],
  ar: ['خروج النظيف', 'الوصول إلى الفندق', 'جمع المتّسخ', 'الدخول إلى المغسلة', 'طاولة الخياطة'],
};
const viSay = (l) => (s) => {
  const on = VI_OPT.map((k, i) => (s[k] ? POINT[l][i] : '')).filter(Boolean); const n = known(s); const q = ASK.length; const c = on.length; const all = ASK[6](s);
  if (l === 'fr') return `${c ? `Points de lecture, ${c} sur 5 : ${on.join(', ')}.` : 'Aucun point de lecture, 0 sur 5.'} Questions qui ont une réponse : ${n} sur ${q}. Sans réponse : ${q} − ${n} = ${q - n}. ${all ? 'Une perte a maintenant une adresse : l’hôtel, ou la route.' : 'Une perte n’a pas d’adresse : on sait que le drap manque, pas entre quelles mains.'} ${EX.fr}`;
  if (l === 'en') return `${c ? `Reading points, ${c} of 5: ${on.join(', ')}.` : 'No reading point, 0 of 5.'} Questions with an answer: ${n} of ${q}. Without an answer: ${q} − ${n} = ${q - n}. ${all ? 'A loss now has an address: the hotel, or the road.' : 'A loss has no address: you know the sheet is missing, not in whose hands.'} ${EX.en}`;
  return `${c ? `نقاط القراءة ${c} من 5: ${on.join('، ')}.` : 'لا توجد أي نقطة قراءة، 0 من 5.'} الأسئلة التي لها جواب: ${n} من ${q}. دون جواب: ${q} − ${n} = ${q - n}. ${all ? 'صار للضياع عنوان: الفندق أو الطريق.' : 'الضياع بلا عنوان: نعرف أن الشرشف ناقص، ولا نعرف بين أي أيدٍ.'} ${EX.ar}`;
};

export const CONTROLS = {
  fr: {
    question: { label: 'La question', options: ['Un prix à la caisse', '300 pièces en sacs', 'Un matériel, au téléphone', 'Une palette à la porte', 'Le badge d’un visiteur'], say: quSay('fr') },
    autour: { label: 'Autour de l’étiquette', options: ['Linge sec', 'Linge mouillé', 'Chariot en métal', 'Étiquettes serrées', 'Puissance trop forte'], say: auSay('fr') },
    fenetre: { label: 'Silence avant de fermer un passage', format: (v) => `${v} s`, say: feSay('fr') },
    sac: { label: 'Le sac revient', options: ['Tout est là', 'Deux pièces manquent', 'Une pièce d’un autre hôtel', 'Une étiquette muette', 'Deux manquent, deux en trop'], say: saSay('fr') },
    vie: { label: 'On lit ici', options: ['Sortie du propre', 'Arrivée à l’hôtel', 'Ramassage du sale', 'Entrée à la blanchisserie', 'Table de couture'], say: viSay('fr') },
  },
  en: {
    question: { label: 'The question', options: ['A price at the till', '300 pieces in bags', 'One asset, on a phone', 'A pallet at the gate', 'A visitor’s badge'], say: quSay('en') },
    autour: { label: 'Around the tag', options: ['Dry linen', 'Wet linen', 'Metal trolley', 'Tags pressed together', 'Power too high'], say: auSay('en') },
    fenetre: { label: 'Silence before a passage is closed', format: (v) => `${v} s`, say: feSay('en') },
    sac: { label: 'The bag comes back', options: ['Everything is there', 'Two pieces missing', 'A piece of another hotel', 'A silent tag', 'Two missing, two extra'], say: saSay('en') },
    vie: { label: 'We read here', options: ['Clean exit', 'Arrival at the hotel', 'Dirty pick-up', 'Entry at the laundry', 'Mending table'], say: viSay('en') },
  },
  ar: {
    question: { label: 'السؤال', options: ['سعر عند الصندوق', '300 قطعة في أكياس', 'جهاز واحد بالهاتف', 'منصة عند البوابة', 'شارة زائر'], say: quSay('ar') },
    autour: { label: 'ما يحيط بالبطاقة', options: ['بياضات جافة', 'بياضات مبلّلة', 'عربة معدنية', 'بطاقات متلاصقة', 'قدرة عالية جداً'], say: auSay('ar') },
    fenetre: { label: 'الصمت قبل إغلاق المرور', format: (v) => `${v} ث`, say: feSay('ar') },
    sac: { label: 'الكيس يعود', options: ['كل شيء موجود', 'قطعتان ناقصتان', 'قطعة من فندق آخر', 'بطاقة صامتة', 'اثنتان ناقصتان واثنتان زائدتان'], say: saSay('ar') },
    vie: { label: 'نقرأ هنا', options: ['خروج النظيف', 'الوصول إلى الفندق', 'جمع المتّسخ', 'الدخول إلى المغسلة', 'طاولة الخياطة'], say: viSay('ar') },
  },
};

// ── the words drawn inside the figures ────────────────────────────────────
// the pieces of a list, by kind: "11 draps, 7 serviettes, 4 nappes"
const NOUN = { fr: [['drap', 'draps'], ['serviette', 'serviettes'], ['nappe', 'nappes']], en: [['sheet', 'sheets'], ['towel', 'towels'], ['tablecloth', 'tablecloths']], ar: [['الشراشف', 'الشراشف'], ['المناشف', 'المناشف'], ['أغطية الطاولات', 'أغطية الطاولات']] };
const names = (l) => (k, list) => { const n = byKind(k, list); if (!n.some(Boolean)) return { fr: 'aucune', en: 'none', ar: 'لا شيء' }[l]; return n.map((v, i) => (v ? (l === 'ar' ? `${NOUN.ar[i][0]} ${v}` : `${v} ${NOUN[l][i][v > 1 ? 1 : 0]}`) : '')).filter(Boolean).join(l === 'ar' ? '، ' : ', '); };

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'LOGICIEL · ALGÉRIE · 2027', title: ['Logiciel', 'RFID'], titleSize: 142, subtitle: ['Le lecteur voit des numéros,', 'le logiciel voit des draps.'] },
    question: {
      l: 'fr', title: 'D’abord la question, ensuite l’étiquette', header: 'Choisissez une question · exemple construit',
      alt: 'Quatre blocs gravés : code-barres, QR, NFC, UHF. Un prix à la caisse : code-barres, un article à la fois. 300 pièces en sacs fermés : UHF, on lit sans voir. Un matériel contrôlé au téléphone : QR, l’appareil photo suffit. Une palette à la porte : UHF, sans descendre du chariot. Le badge d’un visiteur : NFC, un geste volontaire et tout près. Exemple construit.',
      card: ['Code-barres', 'QR', 'NFC', 'UHF'], trait: ['à voir, un par un', 'à voir, avec un téléphone', 'presque à toucher', 'sans voir, beaucoup à la fois'],
      ask: { caisse: 'Quel est le prix de cet article ?', sacs: 'Qu’y a-t-il dans ces sacs fermés ?', bien: 'Où en est ce matériel ?', palette: 'Quelle palette vient de passer ?', visiteur: 'Qui se présente à la porte ?' },
      why: { caisse: ['Il est déjà dans la main, face au lecteur.', 'Le RFID n’y ajoute rien.'], sacs: ['300 pièces, et aucun sac à ouvrir.', 'On compare ensuite avec la liste.'], bien: ['L’appareil photo du téléphone suffit.', 'Vous imprimez l’étiquette vous-même.'], palette: ['Personne ne descend du chariot pour viser.', 'Pour 3 palettes par jour : un code-barres.'], visiteur: ['On veut un geste volontaire, tout près.', 'Pas une lecture de loin.'] },
      line1: 'Le RFID n’est pas « mieux », il répond à autre chose.', foot: 'Exemple construit : cinq questions, quatre étiquettes.',
    },
    autour: {
      l: 'fr', title: 'Les mêmes 24 étiquettes, cinq situations', header: 'Changez ce qui les entoure · exemple construit',
      alt: 'Une antenne et 24 étiquettes en trois arcs. Linge sec : 24 lues, 0 ratée. Linge mouillé : 15 lues, 9 ratées. Chariot en métal : 17 lues, 7 ratées. Étiquettes serrées : 13 lues, 11 ratées. Puissance trop forte : 24 lues, et 6 de la pièce voisine en trop, soit 30 numéros. Nombres inventés pour l’exemple : les vôtres se mesurent chez vous. Exemple construit.',
      next: 'la pièce voisine', read: 'Lues', miss: 'Ratées', extra: 'En trop',
      fix: { sec: 'Le geste : trois passages, trois fois la même liste.', mouille: 'Le geste : lire après l’essorage, ou de plus près.', metal: 'Le geste : changer l’angle, écarter des barres.', pile: 'Le geste : décaler la pile, repasser en face.', fort: 'Le geste : baisser, puis recompter les 24.' },
      line1: 'Le vrai nombre est celui que vous mesurez chez vous.', foot: 'Exemple construit : nombres inventés, pas une mesure.',
    },
    fenetre: {
      l: 'fr', title: 'Combien de chariots sont passés ?', header: 'Réglez le silence toléré · exemple construit',
      alt: 'Dix-sept instants où le portique a lu du linge, en secondes. Chariot 1 : 0, 1, 3, 4, 8. Chariot 2 : 20, 21, 24, 26, 31. Chariot 3 : 40, 42, 43, 46. Chariot 4 : 60, 61, 63. Fenêtre de 1 s : 12 passages. 2 s : 8. 3 s : 6. 4 s : 5. De 5 à 8 s : 4 passages, c’est juste. De 9 à 11 s : 3. De 12 à 13 s : 2. À partir de 14 s : 1. Exemple construit.',
      sec: 'secondes où le portique a lu du linge', count: 'Ce que le logiciel compte', win: 'Silence toléré', unit: 's', passages: 'passages comptés', real: 'chariots réels : 4', v: ['Trop court : un chariot devient plusieurs.', 'Juste : un passage par chariot.', 'Trop long : des chariots se confondent.'],
      line1: 'Le lecteur crie. Le logiciel ponctue.', foot: 'Exemple construit : 17 lectures, 4 chariots.',
    },
    sac: {
      l: 'fr', title: 'Le sac revient : trois listes, pas un total', header: 'Choisissez ce qui est arrivé · exemple construit',
      alt: 'Un sac de linge et un lecteur à main. On attend 24 pièces : 12 draps, 8 serviettes, 4 nappes. Tout est là : 24 présentes. Deux pièces manquent : 22 présentes, 2 manquantes, un drap et une serviette. Une pièce d’un autre hôtel : 24 présentes, 1 non attendue, 25 lues. Une étiquette muette : 23 présentes, 1 manquante, alors que le drap est dans le sac. Deux manquent et deux sont en trop : 22 présentes, 2 manquantes, 2 non attendues, et 24 lues, comme prévu. Exemple construit.',
      read: 'lues', expected: 'attendues', here: 'Présentes', gone: 'Manquantes', alien: 'Non attendues', names: names('fr'), other: 'd’un autre hôtel', none: 'aucune',
      say: { complet: 'Le compte est juste, et le sac aussi.', deux: 'Deux trous, et chacun a un nom.', intrus: 'Ailleurs, quelqu’un cherche cette pièce.', muet: 'Le drap est là. Son étiquette se tait.', echange: 'Le compte est juste. Le sac est faux.' },
      line1: 'Un total rassure. Une liste répond.', foot: 'Exemple construit : un sac inventé.',
    },
    vie: {
      l: 'fr', title: 'La vie d’un drap, et ce qu’on en sait', header: 'Cochez vos points de lecture · exemple construit',
      alt: 'Un anneau de cinq points de lecture autour du drap D-0417 : sortie du propre, arrivée à l’hôtel, ramassage du sale, entrée à la blanchisserie, table de couture. Sept questions : parti propre, reçu par l’hôtel, rendu par l’hôtel, revenu à la blanchisserie, nombre de lavages, réparé ou en fin de vie, perdu à l’hôtel ou sur la route. Avec la sortie et l’entrée seulement : 3 réponses sur 7. Avec les cinq points : 7 sur 7. Exemple construit.',
      point: [['Sortie', 'du propre'], ['Arrivée', 'à l’hôtel'], ['Ramassage', 'du sale'], ['Entrée', 'du sale'], ['Table', 'de couture']],
      ask: ['Est-il parti propre ?', 'L’hôtel l’a-t-il reçu ?', 'L’hôtel l’a-t-il rendu ?', 'Est-il revenu à la blanchisserie ?', 'Combien de lavages ?', 'Réparé, ou en fin de vie ?', 'Perdu à l’hôtel, ou sur la route ?'], yes: 'écrit', no: 'inconnu', count: 'questions sur 7 ont une réponse',
      line1: 'Entre deux points, le drap n’a pas d’histoire.', foot: 'Exemple construit : cinq points, sept questions.',
    },
  },
  en: {
    cover: { eyebrow: 'SOFTWARE · ALGERIA · 2027', title: ['RFID', 'software'], titleSize: 142, subtitle: ['The reader sees numbers,', 'the software sees sheets.'] },
    question: {
      l: 'en', title: 'The question first, then the label', header: 'Choose a question · constructed example',
      alt: 'Four carved blocks: barcode, QR, NFC, UHF. A price at the till: barcode, one item at a time. 300 pieces in closed bags: UHF, read without seeing. One asset checked on a phone: QR, the camera is enough. A pallet at the gate: UHF, without getting off the forklift. A visitor’s badge: NFC, a deliberate gesture close to the reader. Constructed example.',
      card: ['Barcode', 'QR', 'NFC', 'UHF'], trait: ['must be seen, one by one', 'must be seen, with a phone', 'almost touching', 'unseen, many at once'],
      ask: { caisse: 'What is the price of this item?', sacs: 'What is inside these closed bags?', bien: 'What is the state of this asset?', palette: 'Which pallet has just gone past?', visiteur: 'Who is at the door?' },
      why: { caisse: ['It is already in the hand, facing the reader.', 'RFID adds nothing here.'], sacs: ['300 pieces, and no bag to open.', 'Then we compare with the list.'], bien: ['The phone camera is enough.', 'You print the label yourself.'], palette: ['Nobody gets off the forklift to aim.', 'For 3 pallets a day: a barcode.'], visiteur: ['We want a deliberate gesture, close by.', 'Not a reading from afar.'] },
      line1: 'RFID is not “better”, it answers something else.', foot: 'Constructed example: five questions, four labels.',
    },
    autour: {
      l: 'en', title: 'The same 24 tags, five situations', header: 'Change what surrounds them · constructed example',
      alt: 'An antenna and 24 tags in three arcs. Dry linen: 24 read, 0 missed. Wet linen: 15 read, 9 missed. Metal trolley: 17 read, 7 missed. Tags pressed together: 13 read, 11 missed. Power too high: 24 read, and 6 extra from the next room, that is 30 numbers. Numbers invented for the example: yours are measured on your site. Constructed example.',
      next: 'the next room', read: 'Read', miss: 'Missed', extra: 'Extra',
      fix: { sec: 'The gesture: three passes, three times the same list.', mouille: 'The gesture: read after spinning, or from closer.', metal: 'The gesture: change the angle, clear the bars.', pile: 'The gesture: shift the pile, pass on the other side.', fort: 'The gesture: lower it, then count the 24 again.' },
      line1: 'The real number is the one you measure on your site.', foot: 'Constructed example: invented numbers, not a measure.',
    },
    fenetre: {
      l: 'en', title: 'How many trolleys went past?', header: 'Set the silence allowed · constructed example',
      alt: 'Seventeen moments when the gate read some linen, in seconds. Trolley 1: 0, 1, 3, 4, 8. Trolley 2: 20, 21, 24, 26, 31. Trolley 3: 40, 42, 43, 46. Trolley 4: 60, 61, 63. Window of 1 s: 12 passages. 2 s: 8. 3 s: 6. 4 s: 5. From 5 to 8 s: 4 passages, this is right. From 9 to 11 s: 3. From 12 to 13 s: 2. From 14 s: 1. Constructed example.',
      sec: 'seconds when the gate read some linen', count: 'What the software counts', win: 'Silence allowed', unit: 's', passages: 'passages counted', real: 'real trolleys: 4', v: ['Too short: one trolley becomes several.', 'Right: one passage per trolley.', 'Too long: trolleys melt into one.'],
      line1: 'The reader shouts. The software adds the full stops.', foot: 'Constructed example: 17 reads, 4 trolleys.',
    },
    sac: {
      l: 'en', title: 'The bag comes back: three lists, not a total', header: 'Choose what happened · constructed example',
      alt: 'A laundry bag and a handheld reader. We expect 24 pieces: 12 sheets, 8 towels, 4 tablecloths. Everything is there: 24 present. Two pieces missing: 22 present, 2 missing, one sheet and one towel. A piece of another hotel: 24 present, 1 not expected, 25 read. A silent tag: 23 present, 1 missing, although the sheet is in the bag. Two missing and two extra: 22 present, 2 missing, 2 not expected, and 24 read, as planned. Constructed example.',
      read: 'read', expected: 'expected', here: 'Present', gone: 'Missing', alien: 'Not expected', names: names('en'), other: 'of another hotel', none: 'none',
      say: { complet: 'The count is right, and so is the bag.', deux: 'Two gaps, and each has a name.', intrus: 'Somewhere, somebody is looking for it.', muet: 'The sheet is here. Its tag is silent.', echange: 'The count is right. The bag is wrong.' },
      line1: 'A total reassures. A list answers.', foot: 'Constructed example: an invented bag.',
    },
    vie: {
      l: 'en', title: 'The life of a sheet, and what we know of it', header: 'Tick your reading points · constructed example',
      alt: 'A ring of five reading points around the sheet D-0417: clean exit, arrival at the hotel, dirty pick-up, entry at the laundry, mending table. Seven questions: left clean, received by the hotel, given back by the hotel, back at the laundry, number of washes, mended or at the end of its life, lost at the hotel or on the road. With the exit and the entry only: 3 answers out of 7. With the five points: 7 out of 7. Constructed example.',
      point: [['Clean', 'exit'], ['Arrival', 'at hotel'], ['Dirty', 'pick-up'], ['Dirty', 'entry'], ['Mending', 'table']],
      ask: ['Did it leave clean?', 'Did the hotel receive it?', 'Did the hotel give it back?', 'Is it back at the laundry?', 'How many washes?', 'Mended, or at the end of its life?', 'Lost at the hotel, or on the road?'], yes: 'written', no: 'unknown', count: 'questions out of 7 have an answer',
      line1: 'Between two points, the sheet has no history.', foot: 'Constructed example: five points, seven questions.',
    },
  },
  ar: {
    cover: { eyebrow: 'برمجيات · الجزائر · 2027', title: ['برنامج', 'RFID'], titleSize: 142, subtitle: ['القارئ يرى أرقاماً،', 'والبرنامج يرى شراشف.'] },
    question: {
      l: 'ar', title: 'السؤال أولاً، ثم البطاقة', header: 'اختاروا سؤالاً · مثال مركّب',
      alt: 'أربع كتل محفورة: رمز شريطي وQR وNFC وUHF. سعر عند الصندوق: رمز شريطي، سلعة واحدة في كل مرة. 300 قطعة في أكياس مغلقة: UHF، نقرأ دون أن نرى. جهاز واحد يُفحص بالهاتف: QR، تكفي الكاميرا. منصة عند البوابة: UHF، دون النزول من الرافعة. شارة زائر: NFC، حركة مقصودة وقريبة. مثال مركّب.',
      card: ['رمز شريطي', 'QR', 'NFC', 'UHF'], trait: ['يجب أن نراه، واحداً واحداً', 'يجب أن نراه، بالهاتف', 'يكاد يلمس القارئ', 'دون أن نراه، والكثير معاً'],
      ask: { caisse: 'ما سعر هذه السلعة؟', sacs: 'ماذا يوجد في هذه الأكياس المغلقة؟', bien: 'ما حالة هذا الجهاز؟', palette: 'أي منصة مرّت الآن؟', visiteur: 'من يقف عند الباب؟' },
      why: { caisse: ['السلعة في اليد وموجّهة نحو القارئ.', 'لا تضيف تقنية RFID شيئاً هنا.'], sacs: ['300 قطعة، ولا كيس يُفتح.', 'ثم نقارن مع القائمة.'], bien: ['كاميرا الهاتف تكفي.', 'وتطبعون الملصق بأنفسكم.'], palette: ['لا أحد ينزل من الرافعة ليصوّب.', 'مع 3 منصات في اليوم: رمز شريطي.'], visiteur: ['نريد حركة مقصودة وقريبة.', 'لا قراءة من بعيد.'] },
      line1: 'تقنية RFID ليست «أفضل»، بل تجيب عن سؤال آخر.', foot: 'مثال مركّب: خمسة أسئلة وأربع بطاقات.',
    },
    autour: {
      l: 'ar', title: 'البطاقات الـ 24 نفسها، في خمس حالات', header: 'غيّروا ما يحيط بها · مثال مركّب',
      alt: 'هوائي و24 بطاقة في ثلاثة أقواس. بياضات جافة: المقروءة 24 والفائتة 0. بياضات مبلّلة: المقروءة 15 والفائتة 9. عربة معدنية: المقروءة 17 والفائتة 7. بطاقات متلاصقة: المقروءة 13 والفائتة 11. قدرة عالية جداً: المقروءة 24، ومعها 6 زائدة من الغرفة المجاورة، أي 30 رقماً. أرقام من الخيال للمثال: أرقامكم تُقاس عندكم. مثال مركّب.',
      next: 'الغرفة المجاورة', read: 'المقروءة', miss: 'الفائتة', extra: 'الزائدة',
      fix: { sec: 'الحركة: ثلاثة مرورات والقائمة نفسها ثلاث مرات.', mouille: 'الحركة: القراءة بعد العصر، أو من مسافة أقرب.', metal: 'الحركة: تغيير الزاوية والابتعاد عن القضبان.', pile: 'الحركة: تحريك الكومة والمرور من الجهة الأخرى.', fort: 'الحركة: خفض القدرة ثم إعادة عدّ القطع.' },
      line1: 'الرقم الحقيقي هو الذي تقيسونه عندكم.', foot: 'مثال مركّب: أرقام من الخيال، لا قياس.',
    },
    fenetre: {
      l: 'ar', title: 'كم عربة مرّت؟', header: 'اضبطوا الصمت المسموح به · مثال مركّب',
      alt: 'سبع عشرة لحظة قرأت فيها البوابة بياضات، بالثواني. العربة 1: 0، 1، 3، 4، 8. العربة 2: 20، 21، 24، 26، 31. العربة 3: 40، 42، 43، 46. العربة 4: 60، 61، 63. مع نافذة من 1 ث: المرورات 12. ومع 2 ث: 8. ومع 3 ث: 6. ومع 4 ث: 5. ومن 5 إلى 8 ث: 4، وهذا صحيح. ومن 9 إلى 11 ث: 3. ومن 12 إلى 13 ث: 2. وابتداءً من 14 ث: 1. مثال مركّب.',
      sec: 'الثواني التي قرأت فيها البوابة بياضات', count: 'ما يعدّه البرنامج', win: 'الصمت المسموح به', unit: 'ث', passages: 'المرورات المعدودة', real: 'العربات الحقيقية: 4', v: ['قصيرة جداً: العربة الواحدة تصير عدة عربات.', 'صحيح: مرور واحد لكل عربة.', 'طويلة جداً: العربات تختلط.'],
      line1: 'القارئ يصرخ، والبرنامج يضع النقاط.', foot: 'مثال مركّب: 17 قراءة و4 عربات.',
    },
    sac: {
      l: 'ar', title: 'الكيس يعود: ثلاث قوائم، لا مجموع', header: 'اختاروا ما حدث · مثال مركّب',
      alt: 'كيس بياضات وقارئ يدوي. ننتظر 24 قطعة: 12 شرشفاً و8 مناشف و4 أغطية طاولات. كل شيء موجود: الموجودة 24. قطعتان ناقصتان: الموجودة 22 والناقصة 2، شرشف ومنشفة. قطعة من فندق آخر: الموجودة 24 وغير المنتظرة 1 والمقروءة 25. بطاقة صامتة: الموجودة 23 والناقصة 1، مع أن الشرشف في الكيس. اثنتان ناقصتان واثنتان زائدتان: الموجودة 22 والناقصة 2 وغير المنتظرة 2، والمقروءة 24 كما كان منتظراً. مثال مركّب.',
      read: 'مقروءة', expected: 'منتظرة', here: 'الموجودة', gone: 'الناقصة', alien: 'غير المنتظرة', names: names('ar'), other: 'من فندق آخر', none: 'لا شيء',
      say: { complet: 'العدد صحيح، والكيس كذلك.', deux: 'فراغان، ولكل واحد منهما اسم.', intrus: 'هناك من يبحث عن هذه القطعة.', muet: 'الشرشف هنا، وبطاقته صامتة.', echange: 'العدد صحيح، والكيس خاطئ.' },
      line1: 'المجموع يطمئن، والقائمة تجيب.', foot: 'مثال مركّب: كيس من الخيال.',
    },
    vie: {
      l: 'ar', title: 'حياة شرشف، وما نعرفه عنها', header: 'حدّدوا نقاط القراءة · مثال مركّب',
      alt: 'حلقة من خمس نقاط قراءة حول الشرشف D-0417: خروج النظيف، الوصول إلى الفندق، جمع المتّسخ، الدخول إلى المغسلة، طاولة الخياطة. سبعة أسئلة: هل خرج نظيفاً، هل استلمه الفندق، هل أعاده الفندق، هل عاد إلى المغسلة، كم مرة غُسل، هل أُصلح أو انتهى عمره، هل ضاع في الفندق أو في الطريق. مع الخروج والدخول فقط: الأجوبة 3 من 7. ومع النقاط الخمس: 7 من 7. مثال مركّب.',
      point: [['خروج', 'النظيف'], ['الوصول', 'إلى الفندق'], ['جمع', 'المتّسخ'], ['دخول', 'المتّسخ'], ['طاولة', 'الخياطة']],
      ask: ['هل خرج نظيفاً؟', 'هل استلمه الفندق؟', 'هل أعاده الفندق؟', 'هل عاد إلى المغسلة؟', 'كم مرة غُسل؟', 'هل أُصلح أو انتهى عمره؟', 'هل ضاع في الفندق أو في الطريق؟'], yes: 'مكتوب', no: 'مجهول', count: 'عدد الأسئلة التي لها جواب، من 7',
      line1: 'بين نقطتين، لا تاريخ للشرشف.', foot: 'مثال مركّب: خمس نقاط وسبعة أسئلة.',
    },
  },
};
