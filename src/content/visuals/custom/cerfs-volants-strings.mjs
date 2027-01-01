// Data, arithmetic and words of the figures of cerfs-volants.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. Everything here is constructed: the Wednesday, the 60 job days, the 20 stoppages, the 24 jobs, the 50 phones and the 12 sites.
// The figures, the sentences under them, the captions, the page and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const count = (L, f) => L.filter(f).length; const sum = (L) => L.reduce((a, b) => a + b, 0);

// ── 1. one Wednesday, four screens ────────────────────────────────────────
// HEURES: chance of rain for each hour of the Wednesday, as published on the Tuesday evening. One possible shower, so the whole day also says 30 %.
export const HEURES = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 30, 30, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
export const DEBUT = 9.5; export const FIN = 15; export const PLUIE = [11, 12]; export const LIMITE = 30;
export const CRENEAU = span(0, 23).filter((h) => h + 1 > DEBUT && h < FIN); export const RISQUE = CRENEAU.filter((h) => HEURES[h] >= LIMITE); export const JOUR = Math.max(...HEURES);
export const VUES = ['jour', 'moments', 'heures', 'fenetre']; export const VUE_DEF = 'jour';
export const PARTIES = [[6, 12], [12, 18], [18, 24]].map(([a, b]) => ({ a, b, p: Math.max(...HEURES.slice(a, b)) }));
// cases = boxes to read; nommees = hours at risk, inside the window, that have a box of their own; chercher = hours among which the risk is hidden
export const vue = (k) => ({
  jour: { cases: 1, nommees: 0, chercher: HEURES.length },
  moments: { cases: PARTIES.length, nommees: 0, chercher: sum(PARTIES.filter((x) => x.p >= LIMITE).map((x) => x.b - x.a)) },
  heures: { cases: HEURES.length, nommees: RISQUE.length, chercher: count(HEURES, (p) => p >= LIMITE) },
  fenetre: { cases: CRENEAU.length, nommees: RISQUE.length, chercher: RISQUE.length },
}[k]);

// ── 2. from what chance of rain do we move the job? 60 job days ───────────
// [chance of rain announced, days, days on which it rained]: among the days announced at p %, about p % had rain
export const PALIERS = [[0, 5, 0], [10, 10, 1], [20, 10, 2], [30, 10, 3], [40, 5, 2], [50, 6, 3], [60, 5, 3], [70, 4, 3], [80, 5, 4]];
export const SE = { min: 10, max: 80, step: 10, def: 50 };
export const JOURS = PALIERS.flatMap(([p, n, r]) => span(1, n).map((j) => ({ p, j, pluie: j <= r })));
export const etatJour = (d, T) => (d.p >= T ? (d.pluie ? 'evite' : 'rien') : d.pluie ? 'pris' : 'sec');
export const seuil = (T) => { const E = JOURS.map((d) => etatJour(d, T)); return Object.fromEntries(['rien', 'pris', 'sec', 'evite'].map((z) => [z, count(E, (e) => e === z)])); };
// a day caught by rain counts as k days moved for nothing: the best threshold(s)
export const meilleur = (k) => { const L = span(SE.min, SE.max, SE.step).map((T) => [T, seuil(T).rien + k * seuil(T).pris]); const m = Math.min(...L.map((x) => x[1])); return L.filter((x) => x[1] === m).map((x) => x[0]); };

// ── 3. what does the application watch? 20 stoppages in a season ──────────
export const CONDITIONS = ['pluie', 'rafale', 'chaleur', 'froid', 'sable']; export const CON_DEF = { pluie: true };
export const TRAVAUX = ['etancheite', 'peinture', 'levage', 'serre', 'livraison'];
const [pl, ra, ch, fr, sa] = CONDITIONS;
// the days of the season on which each condition was forecast, and the jobs each condition concerns
export const JOURSC = { pluie: 9, rafale: 8, chaleur: 6, froid: 5, sable: 4 };
export const CONCERNE = { etancheite: [pl], peinture: [pl, ch, fr], levage: [ra], serre: [fr, ra], livraison: [sa] };
export const ARRETS = [['etancheite', [pl]], ['etancheite', [pl]], ['etancheite', [pl]], ['etancheite', [pl]], ['etancheite', [pl]], ['peinture', [pl]], ['peinture', [pl]], ['peinture', [pl, fr]], ['peinture', [ch]], ['peinture', [ch]], ['peinture', [fr]], ['levage', [ra]], ['levage', [ra]], ['levage', [ra]], ['levage', [ra]], ['serre', [fr]], ['serre', [ra, fr]], ['livraison', [sa]], ['livraison', [sa]], ['livraison', [sa]]].map(([t, causes], i) => ({ i, t, causes }));
export const annonce = (a, st) => a.causes.some((x) => st[x]);
export const conditions = (st) => { const L = CONDITIONS.filter((x) => st[x]); return { n: L.length, L, arrets: count(ARRETS, (a) => annonce(a, st)), tous: sum(L.map((x) => JOURSC[x] * TRAVAUX.length)), cibles: sum(L.map((x) => JOURSC[x] * count(TRAVAUX, (t) => CONCERNE[t].includes(x)))) }; };
export const ETATS3 = span(0, 31).map((z) => Object.fromEntries(CONDITIONS.map((g, i) => [g, !!((z >> i) & 1)]))); export const TOUT = ETATS3[31];

// ── 4. how early does the alert leave? 24 jobs at risk ────────────────────
// BESOIN: how much notice the team needs to do something else; TENUE: how early the forecast was already right (x = never). Both are ranks in AVANCES.
export const AVANCES = [1, 3, 6, 12, 24, 48]; export const AV = { min: 1, max: 6, step: 1, def: 3 }; export const avance = (v) => AVANCES[v - 1];
const BESOIN = '405342312134202341352133'; const TENUE = '435x13202334555415455554';
export const TRAVAUX4 = [...BESOIN].map((b, i) => ({ i, b: Number(b), t: TENUE[i] === 'x' ? -1 : Number(TENUE[i]) }));
export const aTemps = (q, v) => q.b <= v - 1; export const juste = (q, v) => q.t >= v - 1;
export const etatAlerte = (q, v) => (!juste(q, v) ? 'contredite' : aTemps(q, v) ? 'utile' : 'tard');
export const preavis = (v) => ({ temps: count(TRAVAUX4, (q) => aTemps(q, v)), contredites: count(TRAVAUX4, (q) => !juste(q, v)), utiles: count(TRAVAUX4, (q) => etatAlerte(q, v) === 'utile'), tard: count(TRAVAUX4, (q) => etatAlerte(q, v) === 'tard') });
// two messages: the first 24 hours before gives the notice, the second 6 hours before says whether it still holds
export const deuxMessages = () => count(TRAVAUX4, (q) => aTemps(q, AVANCES.indexOf(24) + 1) && juste(q, AVANCES.indexOf(6) + 1));

// ── 5. who asks the weather service? 50 phones, 12 sites ──────────────────
export const TEL = 50; export const SITES = 12; export const OUVERTURES = 12; export const PERIODE = 6; export const PANNE = [14, 20];
export const PLANS = ['ouvrir', 'heure', 'serveur', 'perime']; export const PLA_DEF = 'ouvrir';
// requests for each hour of the day
const OUV = [0, 0, 0, 0, 0, 10, 50, 95, 60, 40, 35, 30, 55, 40, 30, 30, 45, 35, 20, 15, 10, 0, 0, 0];
export const parHeure = (k) => span(0, 23).map((h) => (k === 'ouvrir' ? OUV[h] : k === 'heure' ? TEL : k === 'serveur' ? SITES : h % PERIODE ? 0 : SITES));
// seconde = the most that can fall in the same second; vue = the hour of the last forecast on the screen when the service is silent at 14:20
export const demandes = (k) => ({ jour: sum(parHeure(k)), seconde: k === 'ouvrir' || k === 'heure' ? TEL : 1, vue: k === 'serveur' ? PANNE[0] : k === 'perime' ? Math.floor(PANNE[0] / PERIODE) * PERIODE : null });

// ── words: shared tools ───────────────────────────────────────────────────
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the form of the noun that follows the last two digits
const cnt = (n, none, one, two, few, many, hund, w) => { const r = n % 100; return n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${r >= 3 && r <= 10 ? few : r >= 11 ? many : hund}`; };
export const yawmAr = (n) => cnt(n, 'لا شيء', 'يوم واحد', 'يومان', 'أيام', 'يوماً', 'يوم', arM);
export const tanbihAr = (n) => cnt(n, 'لا شيء', 'تنبيه واحد', 'تنبيهان', 'تنبيهات', 'تنبيهاً', 'تنبيه', arM);
export const tawaqqufAr = (n) => cnt(n, 'لا شيء', 'توقّف واحد', 'توقّفان', 'توقّفات', 'توقّفاً', 'توقّف', arM);
export const risalaAr = (n) => cnt(n, 'لا شيء', 'رسالة واحدة', 'رسالتان', 'رسائل', 'رسالة', 'رسالة', arF);
export const saaAr = (n) => cnt(n, 'لا شيء', 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة', 'ساعة', arF);
export const khanaAr = (n) => cnt(n, 'لا شيء', 'خانة واحدة', 'خانتان', 'خانات', 'خانة', 'خانة', arF);
export const shartAr = (n) => cnt(n, 'لا شيء', 'شرط واحد', 'شرطان', 'شروط', 'شرطاً', 'شرط', arM);
export const talabAr = (n) => cnt(n, 'لا شيء', 'طلب واحد', 'طلبان', 'طلبات', 'طلباً', 'طلب', arM);
const s = (n) => (n > 1 ? 's' : ''); const es = (n) => (n === 1 ? '' : 's');
// French: a non-breaking space before : ; ? ! % and h, and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h\b/g, `$1${N}h`).replace(/h (\d\d)\b/g, `h${N}$1`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([q, v]) => [q, typo(v)])) : o);

// ── words: reader controls ────────────────────────────────────────────────
export const VN = {
  fr: { jour: 'Une icône pour la journée', moments: 'Matin, après-midi, soir', heures: 'Heure par heure', fenetre: 'Le créneau du travail et sa limite' },
  en: { jour: 'One icon for the day', moments: 'Morning, afternoon, evening', heures: 'Hour by hour', fenetre: 'The job’s window and its limit' },
  ar: { jour: 'أيقونة واحدة لليوم', moments: 'صباح وبعد الظهر ومساء', heures: 'ساعة بساعة', fenetre: 'نافذة العمل وحدّها' },
};
const VL = {
  fr: { jour: 'un soleil, un petit nuage, 24 degrés, 30 %', moments: '30 % le matin, 30 % l’après-midi, 0 % le soir', heures: '24 heures, dont deux à 30 %', fenetre: 'les 6 heures du travail, dont deux à la limite de 30 %' },
  en: { jour: 'a sun, a small cloud, 24 degrees, 30%', moments: '30% in the morning, 30% in the afternoon, 0% in the evening', heures: '24 hours, two of them at 30%', fenetre: 'the 6 hours of the job, two of them at the limit of 30%' },
  ar: { jour: 'شمس وسحابة صغيرة و24 درجة و30%', moments: '30% صباحاً و30% بعد الظهر و0% مساءً', heures: '24 ساعة، منها ساعتان عند 30%', fenetre: 'ساعات العمل الست، منها ساعتان عند حدّ 30%' },
};
export const VD = {
  fr: { jour: 'On part : le dessin montre un soleil', moments: 'On hésite : le matin ou l’après-midi ?', heures: 'On peut décider, si on connaît le créneau', fenetre: 'Ce toit ne s’ouvre pas mercredi' },
  en: { jour: 'We go: the drawing shows a sun', moments: 'We hesitate: morning or afternoon?', heures: 'We can decide, if we know the window', fenetre: 'This roof stays closed on Wednesday' },
  ar: { jour: 'ننطلق: الرسم يُظهر شمساً', moments: 'نتردد: في الصباح أم بعد الظهر؟', heures: 'يمكن أن نقرر إذا عرفنا نافذة العمل', fenetre: 'لا يُفتح هذا السطح يوم الأربعاء' },
};
const vuSay = (g) => (z) => { const q = vue(z);
  if (g === 'fr') return `${VN.fr[z]}. À lire : ${VL.fr[z]}. Cases à lire : ${q.cases}. Heures à risque nommées dans le créneau : ${q.nommees} sur ${RISQUE.length}. Décision que l’écran permet : « ${VD.fr[z]} ». ${EX.fr}`;
  if (g === 'en') return `${VN.en[z]}. What is read: ${VL.en[z]}. Boxes to read: ${q.cases}. Hours at risk named inside the window: ${q.nommees} out of ${RISQUE.length}. Decision the screen allows: “${VD.en[z]}”. ${EX.en}`;
  return `${VN.ar[z]}. ما يُقرأ: ${VL.ar[z]}. الخانات التي تُقرأ: ${khanaAr(q.cases)}. ساعات الخطر المذكورة داخل نافذة العمل، من أصل ساعتين: ${saaAr(q.nommees)}. القرار الذي تسمح به الشاشة: «${VD.ar[z]}». ${EX.ar}`; };
export const PC = { fr: (T) => `${T} %`, en: (T) => `${T}%`, ar: (T) => `${T}%` };
export const SN = { fr: (T) => `On déplace à partir de ${T} %`, en: (T) => `We move the job at ${T}% or more`, ar: (T) => `نؤجل العمل ابتداءً من ${T}%` };
const seSay = (g) => (T) => { const q = seuil(T);
  if (g === 'fr') return `${SN.fr(T)}. Sur 60 jours de travail : ${q.rien} déplacé${s(q.rien)} pour rien, ${q.pris || 'aucun'} surpris par la pluie, ${q.sec} travaillé${s(q.sec)} au sec, ${q.evite} jour${s(q.evite)} de pluie évité${s(q.evite)}. ${EX.fr}`;
  if (g === 'en') return `${SN.en(T)}. Out of 60 job days: ${q.rien} moved for nothing, ${q.pris || 'none'} caught by rain, ${q.sec} worked in the dry, ${q.evite} rainy day${es(q.evite)} avoided. ${EX.en}`;
  return `${SN.ar(T)}. من أصل 60 يوم عمل، ما أُجّل بلا سبب: ${yawmAr(q.rien)}. ما فاجأه المطر: ${yawmAr(q.pris)}. ما أُنجز في الجفاف: ${yawmAr(q.sec)}. ما تفادى المطر: ${yawmAr(q.evite)}. ${EX.ar}`; };
export const CN = {
  fr: { pluie: 'Pluie', rafale: 'Rafales', chaleur: 'Chaleur', froid: 'Froid', sable: 'Sable' },
  en: { pluie: 'Rain', rafale: 'Gusts', chaleur: 'Heat', froid: 'Cold', sable: 'Dust' },
  ar: { pluie: 'المطر', rafale: 'هبّات الريح', chaleur: 'الحر', froid: 'البرد', sable: 'الغبار' },
};
const coSay = (g) => (st) => { const q = conditions(st); const L = q.L.map((x) => (g === 'ar' ? CN.ar[x] : CN[g][x].toLowerCase()));
  if (g === 'fr') return `${q.n ? `Conditions cochées (${q.n} sur 5) : ${L.join(', ')}.` : 'Aucune condition cochée (0 sur 5).'} Arrêts annoncés : ${q.arrets} sur 20. Messages envoyés dans la saison, tous à tout le monde : ${q.tous}. ${q.n ? `${q.n === 5 ? 'Avec les conditions rattachées à chaque travail, les mêmes 20 arrêts et ' : 'Aux seules équipes concernées : '}${q.cibles} messages. ` : ''}${EX.fr}`;
  if (g === 'en') return `${q.n ? `Conditions ticked (${q.n} of 5): ${L.join(', ')}.` : 'No condition ticked (0 of 5).'} Stoppages announced: ${q.arrets} out of 20. Messages sent over the season, everything to everyone: ${q.tous}. ${q.n ? `${q.n === 5 ? 'With the conditions attached to each kind of job, the same 20 stoppages and ' : 'Only to the crews concerned: '}${q.cibles} messages. ` : ''}${EX.en}`;
  return `${q.n ? `الشروط المختارة: ${L.join('، ')}. عددها من أصل خمسة: ${shartAr(q.n)}.` : 'لا شرط مختار من الشروط الخمسة.'} التوقّفات المعلنة من أصل 20: ${tawaqqufAr(q.arrets)}. الرسائل المرسلة خلال الموسم إذا وصل كل شيء إلى الجميع: ${risalaAr(q.tous)}. ${q.n ? `${q.n === 5 ? 'إذا رُبطت الشروط بنوع العمل، تُعلن التوقّفات العشرون نفسها، وعدد الرسائل: ' : 'إذا وصلت إلى الفرق المعنية فقط: '}${risalaAr(q.cibles)}. ` : ''}${EX.ar}`; };
export const HN = { fr: (v) => `${avance(v)} h`, en: (v) => `${avance(v)} h`, ar: (v) => (avance(v) === 1 ? 'ساعة' : avance(v) === 48 ? '48 ساعة' : saaAr(avance(v))) };
export const AN = {
  fr: (v) => `Alerte envoyée ${avance(v)} heure${s(avance(v))} avant`, en: (v) => `Alert sent ${avance(v)} hour${es(avance(v))} before`,
  ar: (v) => `يُرسل التنبيه قبل ${HN.ar(v)}`,
};
const prSay = (g) => (v) => { const q = preavis(v);
  if (g === 'fr') return `${AN.fr(v)}. Sur 24 travaux à risque : ${q.temps} alertes arrivent à temps pour occuper l’équipe autrement, ${q.contredites} ${q.contredites > 1 ? 'sont contredites' : 'est contredite'} par le temps qu’il fait, ${q.utiles} sont utiles, à temps et justes. ${EX.fr}`;
  if (g === 'en') return `${AN.en(v)}. Out of 24 jobs at risk: ${q.temps} alerts arrive in time to give the crew other work, ${q.contredites} ${q.contredites > 1 ? 'are' : 'is'} contradicted by the weather, ${q.utiles} are useful, in time and right. ${EX.en}`;
  return `${AN.ar(v)}. من أصل 24 عملاً معرّضاً للخطر، ما يصل في وقت يسمح بتكليف الفريق بعمل آخر: ${tanbihAr(q.temps)}. ما كذّبه الطقس: ${tanbihAr(q.contredites)}. المفيد، أي في وقته وصحيح: ${tanbihAr(q.utiles)}. ${EX.ar}`; };
export const PN = {
  fr: { ouvrir: 'Chaque téléphone, à l’ouverture', heure: 'Chaque téléphone, à l’heure pile', serveur: 'Le serveur, chaque heure', perime: 'Le serveur, à l’expiration' },
  en: { ouvrir: 'Each phone, at every opening', heure: 'Each phone, every hour on the hour', serveur: 'The server, every hour', perime: 'The server, once the forecast expires' },
  ar: { ouvrir: 'كل هاتف عند كل فتح', heure: 'كل هاتف عند رأس كل ساعة', serveur: 'الخادم كل ساعة', perime: 'الخادم عند انتهاء الصلاحية' },
};
const PQ = {
  fr: { ouvrir: 'jusqu’à 50 dans la même seconde si tout le monde ouvre ensemble', heure: '50 dans la même seconde, à chaque heure pile', serveur: 'une seule à la fois, site après site', perime: 'une seule à la fois, toutes les 6 heures' },
  en: { ouvrir: 'up to 50 in the same second if everyone opens it together', heure: '50 in the same second, every hour on the hour', serveur: 'one at a time, site after site', perime: 'one at a time, every 6 hours' },
  ar: { ouvrir: 'قد تبلغ 50 في الثانية نفسها إذا فتح الجميع معاً', heure: '50 في الثانية نفسها عند رأس كل ساعة', serveur: 'واحد بعد الآخر، موقعاً بعد موقع', perime: 'واحد بعد الآخر، كل ست ساعات' },
};
const deSay = (g) => (z) => { const q = demandes(z);
  if (g === 'fr') return `${PN.fr[z]} : ${q.jour} demandes par jour, ${PQ.fr[z]}. Si le service est muet à 14 h 20, l’équipe voit ${q.vue === null ? 'un écran vide' : `la prévision de ${q.vue} h, avec son âge`}. ${EX.fr}`;
  if (g === 'en') return `${PN.en[z]}: ${q.jour} requests a day, ${PQ.en[z]}. If the service is silent at 14:20, the crew sees ${q.vue === null ? 'an empty screen' : `the ${q.vue}:00 forecast, with its age`}. ${EX.en}`;
  return `${PN.ar[z]}. عدد الطلبات في اليوم: ${talabAr(q.jour)}، ${PQ.ar[z]}. إذا سكتت الخدمة عند 14:20، يرى الفريق ${q.vue === null ? 'شاشة فارغة' : `توقعات الساعة ${q.vue}:00 مع عمرها`}. ${EX.ar}`; };
const C = {
  fr: { fenetre: { label: 'L’écran montre', options: VN.fr, say: vuSay('fr') }, seuil: { label: 'On déplace à partir de', format: PC.fr, say: seSay('fr') }, conditions: { label: 'L’application surveille', options: CN.fr, say: coSay('fr') }, preavis: { label: 'L’alerte part avant', format: HN.fr, say: prSay('fr') }, demandes: { label: 'Qui demande la prévision', options: PN.fr, say: deSay('fr') } },
  en: { fenetre: { label: 'The screen shows', options: VN.en, say: vuSay('en') }, seuil: { label: 'We move the job at', format: PC.en, say: seSay('en') }, conditions: { label: 'The app watches', options: CN.en, say: coSay('en') }, preavis: { label: 'The alert leaves before', format: HN.en, say: prSay('en') }, demandes: { label: 'Who asks for the forecast', options: PN.en, say: deSay('en') } },
  ar: { fenetre: { label: 'تعرض الشاشة', options: VN.ar, say: vuSay('ar') }, seuil: { label: 'نؤجل ابتداءً من', format: PC.ar, say: seSay('ar') }, conditions: { label: 'يراقب التطبيق', options: CN.ar, say: coSay('ar') }, preavis: { label: 'يُرسل التنبيه قبل', format: HN.ar, say: prSay('ar') }, demandes: { label: 'من يطلب التوقعات', options: PN.ar, say: deSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const S2 = seuil; const P4 = (h) => preavis(AVANCES.indexOf(h) + 1); const T3 = conditions(TOUT); const U3 = conditions(CON_DEF); const D5 = demandes;
const TN = { fr: { etancheite: 'Étanchéité', peinture: 'Peinture', levage: 'Levage', serre: 'Serre', livraison: 'Livraison' }, en: { etancheite: 'Waterproofing', peinture: 'Painting', levage: 'Lifting', serre: 'Greenhouse', livraison: 'Delivery' }, ar: { etancheite: 'عزل الأسطح', peinture: 'الدهان', levage: 'الرفع', serre: 'البيت البلاستيكي', livraison: 'التوصيل' } };
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Application', 'météo'], titleSize: 92, subtitle: ['L’icône disait soleil.', 'Il a plu une heure.'] },
    fenetre: { l: 'fr', title: 'Le même mercredi, quatre écrans', header: 'Prévision du mardi soir pour un toit à ouvrir de 9 h 30 à 15 h · exemple construit',
      alt: `Exemple construit, dessiné avec des cerfs-volants de papier au-dessus d’une colline. Quatre façons de montrer le même mercredi. Une icône pour la journée : un soleil, un petit nuage, 24 degrés et 30 %, aucune heure à risque nommée. Trois parties de journée : 30 %, 30 % et 0 %, et 12 heures où chercher le risque. Heure par heure : 24 cases, dont 11 h et 12 h à 30 %. Le créneau du travail : 6 cases, dont 2 à la limite de 30 %, et la réponse : ce toit ne s’ouvre pas mercredi. En bas, ce qui s’est passé : une heure de pluie, de 11 h à 12 h, sur un toit ouvert entre deux piquets, à 9 h 30 et à 15 h.`,
      nom: VN.fr, dit: VD.fr, jour: ['Mercredi', '24 degrés', '30 %'], parties: ['Matin', 'Après-midi', 'Soir'], hl: 'Heure de la journée', pl: 'Probabilité de pluie, en %', limite: 'Limite de ce toit : 30 % dans une heure', h: (x) => (x === 9 ? '9 h 30' : `${x} h`), fait: 'Ce mercredi-là : pluie de 11 h à 12 h', peg: ['9 h 30', '15 h'], box: [['Heures à risque', 'nommées'], ['Cases', 'à lire'], ['Heures où chercher', 'le risque']], sur: ' / ', key: ['pas de pluie annoncée', 'limite atteinte', 'toit ouvert'], foot: 'Les deux piquets : le début et la fin du travail.' },
    seuil: { l: 'fr', title: 'À partir de quel pourcentage déplacer ?', header: '60 jours de travail, rangés selon la pluie annoncée · exemple construit',
      alt: `Exemple construit. Soixante cerfs-volants en neuf colonnes, une par probabilité de pluie, de 0 à 80 %. Un mât de bambou marque le seuil : au-delà, le travail est déplacé. Un cerf-volant haut, queue déployée : travail fait au sec. Une voile déchirée sous un nuage : surpris par la pluie. Un cerf-volant à plat dans l’herbe sous le soleil : déplacé pour rien. Un cerf-volant plié sous un abri : pluie évitée. À 10 % : ${S2(10).rien} déplacés pour rien et aucun surpris. À 30 % : ${S2(30).rien} et ${S2(30).pris}. À 50 % : ${S2(50).rien} et ${S2(50).pris}. À 80 % : ${S2(80).rien} et ${S2(80).pris}.`,
      nom: SN.fr, axe: 'Pluie annoncée, en %', box: [['Déplacés', 'pour rien'], ['Surpris par', 'la pluie'], ['Travaillés', 'au sec'], ['Pluies', 'évitées']], key: ['travaillé au sec', 'surpris par la pluie', 'déplacé pour rien', 'pluie évitée'], foot: 'À droite du mât : le travail est déplacé.' },
    conditions: { l: 'fr', title: 'Que surveille l’application ?', header: '20 arrêts de travail dans une saison, cinq équipes · exemple construit',
      alt: `Exemple construit. Cinq cerfs-volants, un par condition : pluie, rafales, chaleur, froid, sable. Coché, il vole au bout de son fil ; décoché, il reste dans l’herbe. Dessous, 20 piquets rangés par travail : étanchéité 5, peinture 6, levage 4, serre 2, livraison 3. Un piquet avec une étiquette : arrêt annoncé ; un piquet couché, sans étiquette : arrêt que personne n’a vu venir. Pluie seule : ${U3.arrets} arrêts annoncés et ${U3.tous} messages. Les cinq conditions pour tout le monde : ${T3.arrets} arrêts et ${T3.tous} messages. Les conditions rattachées à chaque travail : ${T3.arrets} arrêts et ${T3.cibles} messages.`,
      nom: CN.fr, travaux: TN.fr, cible: (n) => `Aux seules équipes concernées : ${n} message${s(n)}`, box: [['Conditions', 'cochées'], ['Arrêts', 'annoncés'], ['Messages, tout', 'à tout le monde']], sur: ' / ', key: ['arrêt annoncé', 'arrêt non annoncé'], foot: 'Le petit dessin au-dessus du piquet : la cause de l’arrêt.' },
    preavis: { l: 'fr', title: 'Combien d’heures avant ?', header: '24 travaux à risque, une alerte pour chacun · exemple construit',
      alt: `Exemple construit. Vingt-quatre fils de cerf-volant. L’étiquette est le message qui monte. En haut du fil, près du cerf-volant : alerte utile, à temps et juste. Arrêtée en chemin, voile déchirée : alerte trop tardive. Tombée dans l’herbe sous le soleil : alerte contredite par le temps. Une heure avant : ${P4(1).utiles} utiles. 3 heures : ${P4(3).utiles}. 6 heures : ${P4(6).utiles}. 12 heures : ${P4(12).utiles}, le meilleur résultat. 24 heures : ${P4(24).utiles}. 48 heures : ${P4(48).utiles}, avec ${P4(48).contredites} alertes contredites. Avec deux messages, 24 heures puis 6 heures avant : ${deuxMessages()}.`,
      nom: AN.fr, pas: (h) => `${h} h`, travail: 'Travail', box: [['Arrivent', 'à temps'], ['Contredites', 'par le temps'], ['Utiles : à temps', 'et justes']], key: ['utile', 'trop tard', 'contredite'], foot: `Deux messages, 24 h puis 6 h avant : ${deuxMessages()} utiles sur 24.` },
    demandes: { l: 'fr', title: 'Qui interroge le service météo ?', header: '50 téléphones, 12 sites, une journée · exemple construit',
      alt: `Exemple construit. En haut, le nuage du service météo. En bas, 50 bobines, une par téléphone, et 12 petits cerfs-volants, un par site. Chaque téléphone à l’ouverture : ${D5('ouvrir').jour} demandes par jour, des fils partent de partout. Chaque téléphone à l’heure pile : ${D5('heure').jour} demandes, dont 50 dans la même seconde. Le serveur de l’entreprise chaque heure : ${D5('serveur').jour}, 12 fils depuis un seul poteau. Le serveur quand la prévision a expiré, toutes les 6 heures : ${D5('perime').jour}. Si le service est muet à 14 h 20, les deux premiers écrans sont vides ; les deux autres montrent la prévision de 14 h ou celle de 12 h, avec son âge. Un graphique montre les demandes de chaque heure.`,
      nom: PN.fr, service: 'Service météo', tel: '50 téléphones', sites: '12 sites', serveur: 'Serveur', bande: 'Demandes, heure par heure', vide: 'aucune', vue: (h) => `celle de ${h} h`, box: [['Demandes', 'par jour'], ['Au plus, dans la', 'même seconde'], ['Prévision à l’écran,', 'panne à 14 h 20']], foot: 'Une étiquette sur un fil : une demande.' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Weather', 'app'], titleSize: 104, subtitle: ['The icon said sun.', 'It rained for one hour.'] },
    fenetre: { l: 'en', title: 'The same Wednesday, four screens', header: 'Tuesday evening’s forecast for a roof open from 9:30 to 15:00 · constructed example',
      alt: `Constructed example, drawn with paper kites over a hill. Four ways to show the same Wednesday. One icon for the day: a sun, a small cloud, 24 degrees and 30%, no hour at risk named. Three parts of the day: 30%, 30% and 0%, and 12 hours in which to look for the risk. Hour by hour: 24 boxes, with 11:00 and 12:00 at 30%. The job’s window: 6 boxes, 2 of them at the limit of 30%, and the answer: this roof stays closed on Wednesday. Below, what happened: one hour of rain, from 11:00 to 12:00, on a roof open between two pegs, at 9:30 and at 15:00.`,
      nom: VN.en, dit: VD.en, jour: ['Wednesday', '24 degrees', '30%'], parties: ['Morning', 'Afternoon', 'Evening'], hl: 'Hour of the day', pl: 'Chance of rain, in %', limite: 'Limit for this roof: 30% in any hour', h: (x) => (x === 9 ? '9:30' : `${x}:00`), fait: 'That Wednesday: rain from 11:00 to 12:00', peg: ['9:30', '15:00'], box: [['Hours at risk', 'named'], ['Boxes', 'to read'], ['Hours in which to', 'look for the risk']], sur: ' / ', key: ['no rain forecast', 'limit reached', 'open roof'], foot: 'The two pegs: the start and the end of the job.' },
    seuil: { l: 'en', title: 'At what percentage do we move?', header: '60 job days, sorted by the rain forecast · constructed example',
      alt: `Constructed example. Sixty kites in nine columns, one for each chance of rain, from 0 to 80%. A bamboo pole marks the threshold: beyond it, the job is moved. A kite high up with its tail spread: job done in the dry. A torn sail under a cloud: caught by rain. A kite flat on the grass under the sun: moved for nothing. A folded kite under a shelter: rain avoided. At 10%: ${S2(10).rien} moved for nothing and none caught. At 30%: ${S2(30).rien} and ${S2(30).pris}. At 50%: ${S2(50).rien} and ${S2(50).pris}. At 80%: ${S2(80).rien} and ${S2(80).pris}.`,
      nom: SN.en, axe: 'Chance of rain, in %', box: [['Moved for', 'nothing'], ['Caught', 'by rain'], ['Worked in', 'the dry'], ['Rainy days', 'avoided']], key: ['worked in the dry', 'caught by rain', 'moved for nothing', 'rain avoided'], foot: 'To the right of the pole: the job is moved.' },
    conditions: { l: 'en', title: 'What does the app watch?', header: '20 work stoppages in one season, five crews · constructed example',
      alt: `Constructed example. Five kites, one for each condition: rain, gusts, heat, cold, dust. Ticked, it flies at the end of its string; unticked, it stays on the grass. Below, 20 pegs sorted by kind of job: waterproofing 5, painting 6, lifting 4, greenhouse 2, delivery 3. A peg with a tag: stoppage announced; a peg lying down with no tag: a stoppage nobody saw coming. Rain only: ${U3.arrets} stoppages announced and ${U3.tous} messages. All five conditions for everyone: ${T3.arrets} stoppages and ${T3.tous} messages. Conditions attached to each kind of job: ${T3.arrets} stoppages and ${T3.cibles} messages.`,
      nom: CN.en, travaux: TN.en, cible: (n) => `Only to the crews concerned: ${n} message${es(n)}`, box: [['Conditions', 'ticked'], ['Stoppages', 'announced'], ['Messages, all', 'to everyone']], sur: ' / ', key: ['stoppage announced', 'not announced'], foot: 'The small drawing above the peg: what caused the stoppage.' },
    preavis: { l: 'en', title: 'How many hours before?', header: '24 jobs at risk, one alert for each · constructed example',
      alt: `Constructed example. Twenty-four kite strings. The tag is the message climbing the string. At the top, next to the kite: a useful alert, in time and right. Stopped on the way, with a torn sail: an alert that came too late. Fallen on the grass under the sun: an alert contradicted by the weather. One hour before: ${P4(1).utiles} useful. 3 hours: ${P4(3).utiles}. 6 hours: ${P4(6).utiles}. 12 hours: ${P4(12).utiles}, the best result. 24 hours: ${P4(24).utiles}. 48 hours: ${P4(48).utiles}, with ${P4(48).contredites} alerts contradicted. With two messages, 24 hours and then 6 hours before: ${deuxMessages()}.`,
      nom: AN.en, pas: (h) => `${h} h`, travail: 'Job', box: [['Arrive', 'in time'], ['Contradicted', 'by the weather'], ['Useful: in time', 'and right']], key: ['useful', 'too late', 'contradicted'], foot: `Two messages, 24 h then 6 h before: ${deuxMessages()} useful out of 24.` },
    demandes: { l: 'en', title: 'Who asks the weather service?', header: '50 phones, 12 sites, one day · constructed example',
      alt: `Constructed example. At the top, the cloud of the weather service. At the bottom, 50 reels, one for each phone, and 12 small kites, one for each site. Each phone at every opening: ${D5('ouvrir').jour} requests a day, with strings leaving from everywhere. Each phone every hour on the hour: ${D5('heure').jour} requests, 50 of them in the same second. The company’s server every hour: ${D5('serveur').jour}, 12 strings from a single post. The server once the forecast has expired, every 6 hours: ${D5('perime').jour}. If the service is silent at 14:20, the first two screens are empty; the other two show the 14:00 forecast or the 12:00 one, with its age. A chart shows the requests of each hour.`,
      nom: PN.en, service: 'Weather service', tel: '50 phones', sites: '12 sites', serveur: 'Server', bande: 'Requests, hour by hour', vide: 'none', vue: (h) => `the ${h}:00 one`, box: [['Requests', 'a day'], ['At most, in the', 'same second'], ['Forecast on screen,', 'outage at 14:20']], foot: 'A tag on a string: one request.' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['تطبيق', 'الطقس'], titleSize: 108, subtitle: ['قالت الأيقونة: شمس.', 'ونزل المطر ساعة واحدة.'] },
    fenetre: { l: 'ar', title: 'يوم الأربعاء نفسه في أربع شاشات', header: 'توقعات مساء الثلاثاء لسطح يُفتح من 9:30 إلى 15:00 · مثال مركّب',
      alt: `مثال مركّب مرسوم بطائرات ورقية فوق تلة. أربع طرق لعرض يوم الأربعاء نفسه. أيقونة واحدة لليوم: شمس وسحابة صغيرة و24 درجة و30%، ولا ساعة خطر مذكورة. ثلاثة أجزاء من اليوم: 30% ثم 30% ثم 0%، و12 ساعة يُبحث فيها عن الخطر. ساعة بساعة: 24 خانة، منها الساعة 11:00 والساعة 12:00 عند 30%. نافذة العمل: ست خانات، منها خانتان عند حدّ 30%، والجواب: لا يُفتح هذا السطح يوم الأربعاء. وفي الأسفل ما حدث فعلاً: ساعة مطر واحدة من 11:00 إلى 12:00 على سطح مفتوح بين وتدين عند 9:30 و15:00.`,
      nom: VN.ar, dit: VD.ar, jour: ['الأربعاء', '24 درجة', '30%'], parties: ['الصباح', 'بعد الظهر', 'المساء'], hl: 'ساعات اليوم', pl: 'احتمال المطر بالمئة', limite: 'حدّ هذا السطح: 30% في أي ساعة', h: (x) => (x === 9 ? '9:30' : `${x}:00`), fait: 'ذلك الأربعاء: مطر من 11:00 إلى 12:00', peg: ['9:30', '15:00'], box: [['ساعات الخطر', 'المذكورة'], ['الخانات', 'التي تُقرأ'], ['ساعات يُبحث فيها', 'عن الخطر']], sur: ' / ', key: ['لا مطر متوقع', 'بلغ الحدّ', 'سطح مفتوح'], foot: 'الوتدان: بداية العمل ونهايته.' },
    seuil: { l: 'ar', title: 'ابتداءً من أي نسبة نؤجل؟', header: '60 يوم عمل مرتبة حسب المطر المتوقع · مثال مركّب',
      alt: `مثال مركّب. ستون طائرة ورقية في تسعة أعمدة، عمود لكل احتمال مطر من 0 إلى 80%. صارية من الخيزران تبيّن العتبة: وراءها يؤجَّل العمل. طائرة مرتفعة ذيلها مفرود: عمل أُنجز في الجفاف. شراع ممزق تحت سحابة: عمل فاجأه المطر. طائرة ممددة على العشب تحت الشمس: عمل أُجّل بلا سبب. طائرة مطوية تحت مظلة خشبية: مطر تفاديناه. عند 10%: ${yawmAr(S2(10).rien)} أُجّلت بلا سبب ولم يفاجئ المطر أي يوم. عند 30%: ${S2(30).rien} و${S2(30).pris}. عند 50%: ${S2(50).rien} و${S2(50).pris}. عند 80%: ${S2(80).rien} و${S2(80).pris}.`,
      nom: SN.ar, axe: 'احتمال المطر بالمئة', box: [['أُجّل', 'بلا سبب'], ['فاجأه', 'المطر'], ['أُنجز في', 'الجفاف'], ['مطر', 'تفاديناه']], key: ['أُنجز في الجفاف', 'فاجأه المطر', 'أُجّل بلا سبب', 'مطر تفاديناه'], foot: 'على يسار الصارية: العمل مؤجل.' },
    conditions: { l: 'ar', title: 'ماذا يراقب التطبيق؟', header: '20 توقّفاً عن العمل في موسم واحد، خمس فرق · مثال مركّب',
      alt: `مثال مركّب. خمس طائرات ورقية، واحدة لكل شرط: المطر وهبّات الريح والحر والبرد والغبار. إذا اختير الشرط حلّقت الطائرة في طرف خيطها، وإلا بقيت على العشب. وتحتها 20 وتداً مرتبة حسب العمل: عزل الأسطح خمسة، والدهان ستة، والرفع أربعة، والبيت البلاستيكي اثنان، والتوصيل ثلاثة. وتد عليه بطاقة: توقّف معلن؛ ووتد ممدد بلا بطاقة: توقّف لم يره أحد قادماً. المطر وحده: ${tawaqqufAr(U3.arrets)} معلنة و${risalaAr(U3.tous)}. الشروط الخمسة للجميع: ${tawaqqufAr(T3.arrets)} و${risalaAr(T3.tous)}. الشروط مربوطة بنوع العمل: ${tawaqqufAr(T3.arrets)} و${risalaAr(T3.cibles)}.`,
      nom: CN.ar, travaux: TN.ar, cible: (n) => `إلى الفرق المعنية فقط: ${n ? risalaAr(n) : 'لا رسالة'}`, box: [['الشروط', 'المختارة'], ['التوقّفات', 'المعلنة'], ['الرسائل إذا وصل', 'كل شيء للجميع']], sur: ' / ', key: ['توقّف معلن', 'توقّف غير معلن'], foot: 'الرسم الصغير فوق الوتد: سبب التوقّف.' },
    preavis: { l: 'ar', title: 'قبل كم ساعة؟', header: '24 عملاً معرّضاً للخطر، وتنبيه لكل واحد · مثال مركّب',
      alt: `مثال مركّب. 24 خيطاً لطائرات ورقية. البطاقة هي الرسالة التي تصعد على الخيط. في أعلى الخيط قرب الطائرة: تنبيه مفيد، في وقته وصحيح. متوقفة في الطريق مع شراع ممزق: تنبيه متأخر. ساقطة على العشب تحت الشمس: تنبيه كذّبه الطقس. قبل ساعة: ${tanbihAr(P4(1).utiles)}. قبل ثلاث ساعات: ${tanbihAr(P4(3).utiles)}. قبل ست ساعات: ${tanbihAr(P4(6).utiles)}. قبل 12 ساعة: ${tanbihAr(P4(12).utiles)}، وهي أفضل نتيجة. قبل 24 ساعة: ${tanbihAr(P4(24).utiles)}. قبل 48 ساعة: ${tanbihAr(P4(48).utiles)}، مع ${tanbihAr(P4(48).contredites)} كذّبها الطقس. وبرسالتين، قبل 24 ساعة ثم قبل ست ساعات: ${tanbihAr(deuxMessages())}.`,
      nom: AN.ar, pas: (h) => `${h}`, travail: 'العمل', box: [['تصل', 'في وقتها'], ['كذّبها', 'الطقس'], ['مفيدة: في وقتها', 'وصحيحة']], key: ['مفيد', 'متأخر', 'كذّبه الطقس'], foot: `رسالتان، قبل 24 ساعة ثم قبل ست ساعات: ${deuxMessages()} مفيدة.` },
    demandes: { l: 'ar', title: 'من يسأل خدمة الطقس؟', header: '50 هاتفاً و12 موقعاً في يوم واحد · مثال مركّب',
      alt: `مثال مركّب. في الأعلى سحابة خدمة الطقس. وفي الأسفل 50 بكرة خيط، واحدة لكل هاتف، و12 طائرة صغيرة، واحدة لكل موقع. كل هاتف عند كل فتح: ${talabAr(D5('ouvrir').jour)} في اليوم، وخيوط تنطلق من كل مكان. كل هاتف عند رأس كل ساعة: ${talabAr(D5('heure').jour)}، منها 50 في الثانية نفسها. خادم الشركة كل ساعة: ${talabAr(D5('serveur').jour)}، بـ12 خيطاً من عمود واحد. الخادم عند انتهاء صلاحية التوقعات، كل ست ساعات: ${talabAr(D5('perime').jour)}. إذا سكتت الخدمة عند 14:20 تبقى الشاشتان الأوليان فارغتين، وتعرض الأخريان توقعات الساعة 14:00 أو 12:00 مع عمرها. ورسم بياني يبيّن طلبات كل ساعة.`,
      nom: PN.ar, service: 'خدمة الطقس', tel: '50 هاتفاً', sites: '12 موقعاً', serveur: 'الخادم', bande: 'الطلبات ساعة بساعة', vide: 'لا شيء', vue: (h) => `الساعة ${h}:00`, box: [['الطلبات', 'في اليوم'], ['الأقصى في', 'الثانية نفسها'], ['التوقعات المعروضة', 'إذا سكتت عند 14:20']], foot: 'بطاقة على خيط: طلب واحد.' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };

// ── numbers listed in the captions ────────────────────────────────────────
const join = (L) => L.join(' · ');
export const listFenetre = (g) => join(VUES.map((k) => `${VN[g][k]}: ${vue(k).nommees}/${vue(k).cases}/${vue(k).chercher}`)).replace(/: (?=\d)/g, g === 'fr' ? ' : ' : ': ');
export const listSeuil = (g) => join(span(SE.min, SE.max, SE.step).map((T) => { const q = seuil(T); return `${PC[g](T)}${g === 'fr' ? ' :' : ':'} ${q.rien}/${q.pris}/${q.sec}/${q.evite}`; }));
export const listConditions = (g) => join(CONDITIONS.map((k) => { const q = conditions({ [k]: true }); return `${CN[g][k]}${g === 'fr' ? ' :' : ':'} ${q.arrets}/${q.tous}/${q.cibles}`; }));
export const listPreavis = (g) => join(span(AV.min, AV.max).map((v) => { const q = preavis(v); return `${g === 'ar' ? HN.ar(v) : HN[g](v)}${g === 'fr' ? ' :' : ':'} ${q.temps}/${q.contredites}/${q.utiles}`; }));
export const listDemandes = (g) => join(PLANS.map((k) => { const q = demandes(k); return `${PN[g][k]}${g === 'fr' ? ' :' : ':'} ${q.jour}/${q.seconde}`; }));
