// Data, arithmetic and words of the figures of piscine-vue-du-ciel.mjs (DRAWN) and of the reader controls shown above them (CONTROLS), in French,
// English and Arabic. The company, the five people, their week, the 45 slots, the eight questions, the six private details and the twelve changes
// are constructed examples: they show a mechanism, they measure nobody and no product. Figure 2 is the real calendar of 2027: Tuesdays, Algeria at
// UTC+1 all year, clocks of the European Union changed on the last Sunday of March and of October, rules as read on 30 December 2026.
// The figures, the sentences under them, the captions and the check script all use the functions below.

export const span = (a, b, s = 1) => (b < a ? [] : Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s));
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };
const N = '\u00a0';
const s2 = (l, n, one, many) => ((l === 'fr' ? n < 2 : n === 1) ? one : many);
const arM = (n) => ['', '', '', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'][n];
const arF = (n) => ['', '', '', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'][n];
// Arabic: small counts in words, then the right form of the noun
const cnt = (n, none, one, two, few, many, w) => (n === 0 ? none : n === 1 ? one : n === 2 ? two : n <= 10 ? `${w(n)} ${few}` : `${n} ${many}`);
export const fatraAr = (n) => cnt(n, 'لا شيء', 'فترة واحدة', 'فترتان', 'فترات', 'فترة', arF);
export const thulathaAr = (n) => cnt(n, 'لا شيء', 'يوم ثلاثاء واحد', 'يوما ثلاثاء', 'أيام ثلاثاء', 'يوم ثلاثاء', arM);
export const sualAr = (n) => cnt(n, 'لا شيء', 'سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً', arM);
export const malumaAr = (n) => cnt(n, 'لا شيء', 'معلومة واحدة', 'معلومتان', 'معلومات', 'معلومة', arF);
export const taghyirAr = (n) => cnt(n, 'لا شيء', 'تغيير واحد', 'تغييران', 'تغييرات', 'تغييراً', arM);
export const hajzAr = (n) => cnt(n, 'لا شيء', 'حجز واحد', 'حجزان', 'حجوزات', 'حجزاً', arM);
const co = (l) => (l === 'fr' ? ' :' : ':');
// French: a non-breaking space before : ; ? ! and inside « », everywhere in an object of words
const typo = (o) => (typeof o === 'string' ? o.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`) : typeof o === 'function' ? (...a) => typo(o(...a)) : Array.isArray(o) ? o.map(typo) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typo(v)])) : o);
export const hh = (h) => `${h < 10 ? '0' : ''}${h}:00`;
export const JOURS = { fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'] };

// ── 1. five people, four days, 32 slots of one hour ───────────────────────
export const GENS = { fr: ['Nadia', 'Lina', 'Karim', 'Yacine', 'Paul'], en: ['Nadia', 'Lina', 'Karim', 'Yacine', 'Paul'], ar: ['نادية', 'لينا', 'كريم', 'ياسين', 'بول'] };
export const H1 = span(9, 16); export const J1 = [1, 2, 3, 4]; // Monday to Thursday, hours of Algiers
// what each hour really holds. B: noted in the company agenda; P: noted only in the person's phone agenda; T: on the road between two places;
// H: outside this person's working hours; R: protected hour; S: held, not confirmed; N: noted nowhere; . free
const SEM = {
  1: ['B..R....', 'BPB...B.', '..B.B.B.', '..B.B...', '.......H'],
  2: ['..BR...B', 'B...B...', 'BTB.BT.B', '.P......', '..B....H'],
  3: ['...R..B.', 'B.BB....', '......B.', '..B.B.B.', 'B......H'],
  4: ['.B.R.B..', 'N.....SB', '.B...B.B', '...B....', '....P..H'],
};
export const WAYS = ['message', 'cases', 'serveur', 'complet']; export const WAYS_DEF = 'cases';
const VOIT = { message: '', cases: 'B', serveur: 'BP', complet: 'BPTHRS' };
export const etat = (d, p, h) => SEM[d][p][h - 9];
export const voit = (k, e) => VOIT[k].includes(e);
export const SLOTS1 = J1.flatMap((d) => H1.map((h) => ({ d, h, tous: GENS.fr.map((_, p) => etat(d, p, h)) })));
export const libre = (s) => s.tous.every((e) => e === '.');
// by message, the first hour that receives « ça me va » is taken: Tuesday 10:00
export const propose = (k, s) => (k === 'message' ? s.d === 2 && s.h === 10 : s.tous.every((e) => !voit(k, e)));
export const creneaux = (k) => { const L = SLOTS1.filter((s) => propose(k, s)); const bons = L.filter(libre).length; return { k, proposes: L.length, bons, faux: L.length - bons }; };
export const VRAIS = SLOTS1.filter(libre).length;
export const WN = { fr: { message: 'Demander par message', cases: 'Chercher une case vide', serveur: 'Lire tous les agendas', complet: 'Lire aussi les règles' }, en: { message: 'Ask by message', cases: 'Look for an empty box', serveur: 'Read every calendar', complet: 'Read the rules too' }, ar: { message: 'السؤال برسالة', cases: 'البحث عن خانة فارغة', serveur: 'قراءة كل التقاويم', complet: 'قراءة القواعد أيضاً' } };
const crSay = (l) => (k) => { const q = creneaux(k); const last = k === 'complet';
  if (l === 'fr') return `${WN.fr[k]} : ${q.proposes} ${s2(l, q.proposes, 'créneau proposé', 'créneaux proposés')}, ${q.bons || 'aucun'} où les cinq personnes sont vraiment libres, ${q.faux} ${s2(l, q.faux, 'proposé', 'proposés')} par erreur.${last ? ' L’erreur qui reste est un rendez-vous que personne n’a noté.' : ''} ${EX.fr}`;
  if (l === 'en') return `${WN.en[k]}: ${q.proposes} ${s2(l, q.proposes, 'slot', 'slots')} proposed, ${q.bons || 'none'} where all five people are really free, ${q.faux} proposed by mistake.${last ? ' The mistake that remains is an appointment that nobody noted.' : ''} ${EX.en}`;
  return `${WN.ar[k]}. الفترات المقترحة: ${fatraAr(q.proposes)}. الأشخاص الخمسة متاحون فيها فعلاً: ${fatraAr(q.bons)}. مقترحة خطأً: ${fatraAr(q.faux)}.${last ? ' والخطأ الباقي موعد لم يسجّله أحد.' : ''} ${EX.ar}`; };

// ── 2. two clocks, the real calendar of 2027 ──────────────────────────────
export const AN = 2027; export const MO = { min: 1, max: 12, step: 1, def: 3 };
export const MOIS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};
export const dernierDimanche = (m) => { const d = new Date(Date.UTC(AN, m, 0)); return d.getUTCDate() - d.getUTCDay(); };
const ordre = (m, d) => m * 100 + d;
export const ETE = [ordre(3, dernierDimanche(3)), ordre(10, dernierDimanche(10))];
export const decale = (m, d) => ordre(m, d) >= ETE[0] && ordre(m, d) < ETE[1];
export const MARDIS = span(1, 12).flatMap((m) => span(1, new Date(Date.UTC(AN, m, 0)).getUTCDate()).filter((d) => new Date(Date.UTC(AN, m - 1, d)).getUTCDay() === 2).map((d) => ({ m, d, alger: decale(m, d) ? 9 : 10 })));
export const mois = (v) => { const L = MARDIS.filter((x) => x.m === v); return { v, n: L.length, dix: L.filter((x) => x.alger === 10).length, neuf: L.filter((x) => x.alger === 9).length, total: MARDIS.filter((x) => x.m <= v && x.alger === 9).length }; };
export const DECALES = MARDIS.filter((x) => x.alger === 9).length;
const moSay = (l) => (v) => { const q = mois(v); const M = MOIS[l][v - 1];
  if (l === 'fr') { const h = q.neuf === 0 ? `10:00 à Alger, les ${q.n} fois` : q.dix === 0 ? `09:00 à Alger, les ${q.n} fois` : `10:00 à Alger pour ${q.dix} mardis, puis 09:00 pour ${q.neuf}`; return `${M[0].toUpperCase()}${M.slice(1)} ${AN}, ${q.n} mardis. La réunion de 10:00 à Lyon tombe à ${h}. Mardis où les deux horloges diffèrent depuis janvier : ${q.total}. Calendrier réel de ${AN}.`; }
  if (l === 'en') { const h = q.neuf === 0 ? `10:00 in Algiers, all ${q.n} times` : q.dix === 0 ? `09:00 in Algiers, all ${q.n} times` : `10:00 in Algiers on ${q.dix} Tuesdays, then at 09:00 on ${q.neuf}`; return `${M} ${AN}, ${q.n} Tuesdays. The 10:00 meeting in Lyon falls at ${h}. Tuesdays on which the two clocks differ since January: ${q.total}. Real calendar of ${AN}.`; }
  const h = q.neuf === 0 ? 'على الساعة 10:00 في الجزائر العاصمة في كل مرة' : q.dix === 0 ? 'على الساعة 09:00 في الجزائر العاصمة في كل مرة' : `على الساعة 10:00 في الجزائر العاصمة (${thulathaAr(q.dix)})، ثم على الساعة 09:00 (${thulathaAr(q.neuf)})`;
  return `${M} ${AN}: ${thulathaAr(q.n)}. اجتماع الساعة 10:00 في ليون يقع ${h}. ما اختلفت فيه الساعتان منذ جانفي: ${thulathaAr(q.total)}. التقويم الحقيقي لسنة ${AN}.`; };

// ── 3. one booking, five needs, 45 slots ──────────────────────────────────
export const H3 = span(8, 16); export const BES = ['technicien', 'salle', 'voiture', 'projecteur', 'client'];
const PRIS = {
  organisateur: '..BBB.BB. ...BB..B. ...BB..BB ...BBB... .........',
  technicien: 'BB....... .B.BBB... ....BB... ...BB.... .....BB..',
  salle: '...B.BB.. BB....BB. .B...BBB. BB..BBB.B BB..B....',
  voiture: 'BBB..BBBB ..BB..BBB ....BB.BB .BBBB.BBB .........',
  projecteur: '...BB.... B........ B.....BB. ......BB. .........',
  client: '..B..BBBB BBBB..... .BBB...BB BBB..BBBB ......BBB',
};
const plat = Object.fromEntries(Object.entries(PRIS).map(([k, v]) => [k, v.replace(/ /g, '')]));
export const S3 = span(0, 44).map((i) => ({ i, j: Math.floor(i / 9), h: H3[i % 9] }));
export const pris = (k, i) => plat[k][i] === 'B';
export const gene = (i) => BES.filter((k) => pris(k, i)); // the needs that are taken at this hour
export const reste = (st) => S3.filter((s) => !pris('organisateur', s.i) && !gene(s.i).some((k) => st[k]));
export const ETATS3 = span(0, 31).map((b) => Object.fromEntries(BES.map((k, j) => [k, !!((b >> j) & 1)])));
export const quand = (l, s) => `${JOURS[l][s.j]} ${hh(s.h)}`;
export const BN = { fr: { technicien: 'Le technicien', salle: 'La grande salle', voiture: 'La voiture', projecteur: 'Le projecteur', client: 'L’heure du client' }, en: { technicien: 'The technician', salle: 'The big room', voiture: 'The car', projecteur: 'The projector', client: 'The client’s hours' }, ar: { technicien: 'التقني', salle: 'القاعة الكبيرة', voiture: 'السيارة', projecteur: 'جهاز العرض', client: 'ساعات الزبون' } };
const beSay = (l) => (st) => { const L = BES.filter((k) => st[k]); const R = reste(st); const w = L.map((k) => BN[l][k]);
  if (l === 'fr') return `${L.length ? `Coché (${L.length} sur 5) : ${w.map((x) => x[0].toLowerCase() + x.slice(1)).join(', ')}` : 'Rien de coché (0 sur 5) : l’organisatrice seule'}. ${R.length} ${s2(l, R.length, 'créneau possible', 'créneaux possibles')} sur ${S3.length}. Le premier : ${quand(l, R[0])}. ${EX.fr}`;
  if (l === 'en') return `${L.length ? `Ticked (${L.length} of 5): ${w.map((x) => x[0].toLowerCase() + x.slice(1)).join(', ')}` : 'Nothing ticked (0 of 5): the organiser alone'}. ${R.length} ${s2(l, R.length, 'slot', 'slots')} possible out of ${S3.length}. The first: ${quand(l, R[0])}. ${EX.en}`;
  return `${L.length ? `المطلوب: ${w.join('، ')}. عدد ما اخترته من أصل خمسة: ${['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة'][L.length]}` : 'لم تختر شيئاً: منظّمة الموعد وحدها'}. الفترات الممكنة من أصل ${S3.length}: ${fatraAr(R.length)}. أولها: ${quand(l, R[0])}. ${EX.ar}`; };

// ── 4. what a colleague sees ──────────────────────────────────────────────
export const NIV = ['rien', 'occupe', 'titre', 'tout']; export const NIV_DEF = 'occupe';
// the levels at which each question has an answer; « lieu » is « occupé » plus a kind of place (on site, on the road, remote), used in the text
const REPOND = { proposer: ['occupe', 'lieu', 'titre', 'tout'], fin: ['occupe', 'lieu', 'titre', 'tout'], matin: ['occupe', 'lieu', 'titre', 'tout'], site: ['lieu', 'tout'], route: ['lieu', 'tout'], video: ['lieu', 'tout'], dossier: ['titre', 'tout'], qui: ['tout'] };
export const QUEST = Object.keys(REPOND); export const repond = (k, q) => REPOND[q].includes(k);
export const PRIVE = ['medecin', 'candidat', 'client', 'banque', 'adresse', 'prix'];
const EXPOSE = { medecin: ['titre', 'tout'], candidat: ['titre', 'tout'], client: ['titre', 'tout'], banque: ['titre', 'tout'], adresse: ['tout'], prix: ['tout'] };
export const expose = (k, d) => EXPOSE[d].includes(k);
export const niveau = (k) => ({ k, reponses: QUEST.filter((q) => repond(k, q)).length, exposes: PRIVE.filter((d) => expose(k, d)).length });
export const NN = { fr: { rien: 'Rien', occupe: 'Seulement « occupé »', titre: 'Le titre aussi', tout: 'Tout' }, en: { rien: 'Nothing', occupe: 'Only “busy”', titre: 'The title too', tout: 'Everything' }, ar: { rien: 'لا شيء', occupe: '«مشغول» فقط', titre: 'العنوان أيضاً', tout: 'كل شيء' } };
const niSay = (l) => (k) => { const q = niveau(k);
  if (l === 'fr') return `${NN.fr[k]} : ${q.reponses || 'aucune'} ${s2(l, q.reponses, 'question', 'questions')} sur ${QUEST.length} ${s2(l, q.reponses, 'trouve', 'trouvent')} une réponse, ${q.exposes || 'aucun'} ${s2(l, q.exposes, 'détail privé exposé', 'détails privés exposés')} sur ${PRIVE.length}. ${EX.fr}`;
  if (l === 'en') return `${NN.en[k]}: ${q.reponses === QUEST.length ? 'all' : `${q.reponses || 'none'} of the`} ${QUEST.length} questions ${s2(l, q.reponses || 1, 'finds', 'find')} an answer, ${q.exposes === PRIVE.length ? 'all' : `${q.exposes || 'none'} of the`} ${PRIVE.length} private details ${s2(l, q.exposes || 1, 'is', 'are')} exposed. ${EX.en}`;
  return `${NN.ar[k]}. ما وجد جواباً من الأسئلة الثمانية: ${sualAr(q.reponses)}. ما انكشف من المعلومات الخاصة الست: ${malumaAr(q.exposes)}. ${EX.ar}`; };

// ── 5. two agendas, twelve changes in one morning ─────────────────────────
// t: minutes after midnight; a: added, d: moved, s: cancelled; vise: the colleague books that very hour at 11:45; perdu: the message never arrives
const T = (h, m) => h * 60 + m;
export const CHG = [[T(8, 5), 'a'], [T(8, 20), 'd', 1], [T(8, 40), 'a'], [T(8, 55), 's'], [T(9, 10), 'a', 1], [T(9, 25), 'a'], [T(9, 45), 'd'], [T(10, 5), 'a', 1, 1], [T(10, 30), 's'], [T(10, 50), 'a'], [T(11, 10), 'd', 1], [T(11, 30), 'a']].map(([t, type, vise, perdu]) => ({ t, type, vise: !!vise, perdu: !!perdu }));
export const LIENS = ['fichier', 'adresse', 'notif', 'complet']; export const LIENS_DEF = 'adresse';
export const LU = T(9, 0); export const RESA = T(11, 45); // last reading of the address (every three hours in the example), hour of the booking
export const hm = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
export const connu = (k, c) => (k === 'fichier' ? false : k === 'adresse' ? c.t <= LU : k === 'notif' ? !c.perdu : true);
export const lien = (k) => { const L = CHG.filter((c) => connu(k, c)); return { k, connus: L.length, inconnus: CHG.length - L.length, doubles: CHG.filter((c) => c.vise && !connu(k, c)).length }; };
export const LN = { fr: { fichier: 'Un fichier importé une fois', adresse: 'Une adresse suivie', notif: 'Des notifications', complet: 'Notifications, relecture, contrôle' }, en: { fichier: 'A file imported once', adresse: 'A subscribed address', notif: 'Notifications', complet: 'Notifications, re-reading, check' }, ar: { fichier: 'ملف يُستورد مرة واحدة', adresse: 'رابط اشتراك', notif: 'إشعارات', complet: 'إشعارات وإعادة قراءة وتحقق' } };
const liSay = (l) => (k) => { const q = lien(k); const last = k === 'complet';
  if (l === 'fr') return `${LN.fr[k]} : à ${hm(RESA)}, ${q.connus || 'aucun'} ${s2(l, q.connus, 'changement connu', 'changements connus')} sur ${CHG.length}, ${q.inconnus || 'aucun'} ${s2(l, q.inconnus, 'inconnu', 'inconnus')}, ${q.doubles || 'aucune'} ${s2(l, q.doubles, 'double réservation', 'doubles réservations')}.${last ? ' Reste inconnu ce que personne n’a noté.' : ''} ${EX.fr}`;
  if (l === 'en') return `${LN.en[k]}: at ${hm(RESA)}, ${q.connus === CHG.length ? 'all' : `${q.connus || 'none'} of the`} ${CHG.length} changes known, ${q.inconnus || 'none'} unknown, ${q.doubles || 'no'} double ${s2(l, q.doubles, 'booking', 'bookings')}.${last ? ' What nobody noted stays unknown.' : ''} ${EX.en}`;
  return `${LN.ar[k]}. على الساعة ${hm(RESA)}، المعروف من أصل ${CHG.length}: ${taghyirAr(q.connus)}. غير المعروف: ${taghyirAr(q.inconnus)}. الحجوزات المزدوجة: ${hajzAr(q.doubles)}.${last ? ' ويبقى مجهولاً ما لم يسجّله أحد.' : ''} ${EX.ar}`; };

// ── text only: three small constructed calculations ───────────────────────
// eight one-hour bookings of a room; three are empty, two start late (7 and 12 minutes); minutes given back for a release delay
export const SALLE = { vides: 3, retards: [7, 12], duree: 60 };
export const rendu = (d) => ({ d, minutes: SALLE.vides * (SALLE.duree - d), perdent: SALLE.retards.filter((r) => r > d).length });
// four appointments and the three journeys between them, in minutes
export const RDV = [[T(9, 0), T(10, 0)], [T(10, 30), T(11, 30)], [T(13, 0), T(14, 0)], [T(14, 30), T(15, 30)]]; export const TRAJETS = [45, 50, 25]; export const MARGE = 10;
export const trajets = () => TRAJETS.map((t, i) => { const trou = RDV[i + 1][0] - RDV[i][1]; return { trou, t, solde: trou - t, tient: trou >= t, tientAvecMarge: trou >= t + MARGE }; });
// a weekly meeting of one hour with six people
export const SERIE = { gens: 6, heures: 1, sansFin: 52, avecFin: 12 }; export const heuresSerie = (n) => SERIE.gens * SERIE.heures * n;

// short lists for the captions
export const listCreneaux = (l) => WAYS.map((k) => { const q = creneaux(k); return `${WN[l][k]}${co(l)} ${q.proposes}/${q.bons}/${q.faux}`; }).join(' · ');
export const listMois = (l) => span(1, 12).map((v) => { const q = mois(v); return `${MOIS[l][v - 1]}${co(l)} ${q.n}/${q.neuf}/${q.total}`; }).join(' · ');
export const listBesoins = (l) => [[{}, { fr: 'Rien de coché', en: 'Nothing ticked', ar: 'بلا اختيار' }[l]], ...BES.map((k) => [{ [k]: true }, BN[l][k]]), [Object.fromEntries(BES.map((k) => [k, true])), { fr: 'Les cinq', en: 'All five', ar: 'الخمسة معاً' }[l]]].map(([st, w]) => `${w}${co(l)} ${reste(st).length}`).join(' · ');
export const listNiveaux = (l) => NIV.map((k) => { const q = niveau(k); return `${NN[l][k]}${co(l)} ${q.reponses}/${q.exposes}`; }).join(' · ');
export const listLiens = (l) => LIENS.map((k) => { const q = lien(k); return `${LN[l][k]}${co(l)} ${q.connus}/${q.inconnus}/${q.doubles}`; }).join(' · ');

// ── words above the figures ───────────────────────────────────────────────
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const C = {
  fr: { creneaux: { label: 'Chercher l’heure', options: WN.fr, say: crSay('fr') }, horloges: { label: 'Mois de 2027', format: (v) => cap(MOIS.fr[v - 1]), say: moSay('fr') }, besoins: { label: 'La réunion a besoin de', options: BN.fr, say: beSay('fr') }, niveaux: { label: 'Le collègue voit', options: NN.fr, say: niSay('fr') }, liens: { label: 'Le lien entre les deux agendas', options: LN.fr, say: liSay('fr') } },
  en: { creneaux: { label: 'Find the hour', options: WN.en, say: crSay('en') }, horloges: { label: 'Month of 2027', format: (v) => MOIS.en[v - 1], say: moSay('en') }, besoins: { label: 'The meeting needs', options: BN.en, say: beSay('en') }, niveaux: { label: 'A colleague sees', options: NN.en, say: niSay('en') }, liens: { label: 'The link between the two calendars', options: LN.en, say: liSay('en') } },
  ar: { creneaux: { label: 'البحث عن الساعة', options: WN.ar, say: crSay('ar') }, horloges: { label: 'الشهر من سنة 2027', format: (v) => MOIS.ar[v - 1], say: moSay('ar') }, besoins: { label: 'يحتاج الاجتماع إلى', options: BN.ar, say: beSay('ar') }, niveaux: { label: 'يرى الزميل', options: NN.ar, say: niSay('ar') }, liens: { label: 'الربط بين التقويمين', options: LN.ar, say: liSay('ar') } },
};
export const CONTROLS = { fr: typo(C.fr), en: C.en, ar: C.ar };

// ── words drawn in the figures ────────────────────────────────────────────
const W = creneaux; const V = niveau; const K = lien; const TOUS = Object.fromEntries(BES.map((k) => [k, true]));
const D = {
  fr: {
    cover: { eyebrow: 'Guide 2027 · Algérie', title: ['Agenda', 'partagé'], titleSize: 104, subtitle: ['La case est vide.', 'La personne est-elle libre ?'] },
    creneaux: { l: 'fr', title: 'Une case vide, cinq personnes', header: 'Quatre jours, 32 heures, cinq couloirs de piscine · exemple construit',
      alt: `Exemple construit, dessiné comme des bassins de piscine vus du ciel. Quatre bassins pour quatre jours, du lundi au jeudi ; cinq couloirs pour cinq personnes, Nadia, Lina, Karim, Yacine et Paul ; huit heures par jour, de 09:00 à 16:00. Un nageur : l’heure est prise et cette façon de chercher le voit. Une silhouette sous l’eau : l’heure est prise, mais cette façon ne le voit pas. Une bouée au bord : créneau proposé, les cinq sont libres. Un fanion : créneau proposé par erreur. Demander par message : ${W('message').proposes} proposé, ${W('message').faux} erreur, le mardi à 10:00. Chercher une case vide : ${W('cases').proposes} proposés, ${W('cases').faux} erreurs. Lire tous les agendas, même privés : ${W('serveur').proposes} proposés, ${W('serveur').faux} erreurs. Lire aussi les trajets, les horaires, les heures protégées et les réserves : ${W('complet').proposes} proposés, ${W('complet').faux} erreur. Les cinq sont vraiment libres ${VRAIS} fois.`,
      jours: ['', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi'], box: [['Créneaux', 'proposés'], ['Les cinq', 'sont libres'], ['Proposés', 'par erreur']], key: ['pris, et vu', 'pris, mais pas vu', 'proposé, bon', 'proposé par erreur'], foot: 'Heures d’Alger. Sous l’eau : la case semble vide.' },
    horloges: { l: 'fr', title: 'Mardi à 10:00, heure de Lyon', header: 'Les mardis de 2027, à Lyon et à Alger · calendrier réel',
      alt: `Calendrier réel de 2027. Deux horloges au bord du bassin : Lyon marque 10:00, l’heure de la réunion ; Alger marque 10:00 ou 09:00 selon le mois. Dessous, un couloir par mardi du mois : le nageur au bonnet blanc est à l’heure de Lyon, le nageur au bonnet rayé est à l’heure d’Alger ; ils sont côte à côte quand les deux horloges disent la même chose, décalés d’une heure quand elles diffèrent. Janvier et février : même heure. Mars : ${mois(3).dix} mardis à 10:00, puis ${mois(3).neuf} à 09:00, le 30 mars. D’avril à octobre : 09:00 à Alger. Novembre et décembre : même heure. En tout, ${DECALES} mardis sur ${MARDIS.length} sont décalés, du 30 mars au 26 octobre.`,
      lyon: 'Lyon', alger: 'Alger', puis: 'puis', jour: 'mardi', ferme: 'pas de cinquième mardi', annee: `Les ${MARDIS.length} mardis de l’année`, box: [['Mardis', 'du mois'], ['À 10:00', 'à Alger'], ['À 09:00', 'à Alger'], ['Décalés', 'depuis janvier']], key: ['Lyon', 'Alger', 'même heure', 'heures décalées'], foot: 'Règles en vigueur lues le 30 décembre 2026' },
    besoins: { l: 'fr', title: 'Tout réunir, ou rien', header: 'Une réunion, cinq besoins, 45 heures dans la semaine · exemple construit',
      alt: `Exemple construit, dessiné comme un grand bassin à six couloirs vu du ciel. Une semaine de cinq jours, du dimanche au jeudi, de 08:00 à 16:00 : ${S3.length} heures. Le premier couloir est celui de l’organisatrice ; les cinq autres sont le technicien, la grande salle, la voiture, le projecteur et l’heure du client. Un besoin non coché a sa corde enroulée ; coché, sa corde est tendue et ses heures prises apparaissent en remous. Une bouée au bord marque chaque heure encore possible, un fanion marque la première. L’organisatrice seule : ${reste({}).length} heures possibles, la première ${quand('fr', reste({})[0])}. Avec les cinq besoins : ${reste(TOUS).length}, la première ${quand('fr', reste(TOUS)[0])}.`,
      moi: 'Organisatrice', noms: ['Technicien', 'Grande salle', 'Voiture', 'Projecteur', 'Client'], jours: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.'], tranche: '9 h par jour', box: ['Cochés', 'Créneaux possibles', 'Le premier'], court: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.'], key: ['heures prises', 'pas demandé', 'possible', 'le premier'], foot: 'Un seul refus, et rien n’est réservé' },
    niveaux: { l: 'fr', title: 'Quand, sans dire pourquoi', header: 'Six rendez-vous d’une collègue, huit questions · exemple construit',
      alt: `Exemple construit. Six couloirs portent six rendez-vous d’une même collègue, chacun avec un détail privé. Rien : une bâche couvre tout, on ne sait même pas si l’heure est prise ; ${V('rien').reponses} question sur ${QUEST.length} trouve une réponse. Seulement « occupé » : une bâche pliée couvre l’heure prise, sans montrer qui nage ; ${V('occupe').reponses} réponses, ${V('occupe').exposes} détail exposé. Le titre aussi : la bâche est à moitié ouverte ; ${V('titre').reponses} réponses, ${V('titre').exposes} détails exposés. Tout : le nageur est visible, avec son carnet au bord ; ${V('tout').reponses} réponses, ${V('tout').exposes} détails exposés. Au milieu, « occupé » avec une catégorie de lieu : ${V('lieu').reponses} réponses et ${V('lieu').exposes} détail exposé.`,
      rdv: [['Dim. 09:00', 'Rendez-vous médical'], ['Dim. 14:00', 'Entretien, candidat'], ['Lun. 10:00', 'Négociation, client A'], ['Mar. 11:00', 'Rendez-vous, banque'], ['Mer. 16:00', 'Visite', 'Visite, adresse privée'], ['Jeu. 09:00', 'Réunion', 'Réunion, prix en note']], sur: ' / ', rien: 'aucune information', occupe: 'Occupé',
      questions: ['Puis-je proposer 14:00 ?', 'Quand est-ce fini ?', 'Matinée toute prise ?', 'Est-elle sur site ?', 'Est-elle en route ?', 'Faut-il un lien vidéo ?', 'Sur quel dossier ?', 'Avec qui ?'], tq: 'Ce que le collègue demande', box: ['Questions avec réponse', 'Détails privés exposés'], milieu: ['Le milieu : « occupé » + sur site, en route, à distance', `${V('lieu').reponses} questions sur ${QUEST.length}, ${V('lieu').exposes} détail privé sur ${PRIVE.length}`], key: ['réponse trouvée', 'pas de réponse', 'détail exposé'] },
    liens: { l: 'fr', title: 'Deux agendas, douze changements', header: 'Un matin, de 08:05 à 11:30, puis une réservation à 11:45 · exemple construit',
      alt: `Exemple construit, dessiné comme deux bassins joints par un canal. À gauche, l’agenda du téléphone : douze changements faits dans la matinée, un flotteur chacun. À droite, l’agenda de l’entreprise : un flotteur plein est un changement arrivé, un cercle en pointillé est un changement inconnu. Un nageur qui heurte le bord est une double réservation. Un fichier importé la veille : ${K('fichier').connus} connu, ${K('fichier').doubles} doubles réservations. Une adresse relue à 09:00 : ${K('adresse').connus} connus, ${K('adresse').doubles} doubles réservations. Des notifications, dont une perdue : ${K('notif').connus} connus, ${K('notif').doubles} double réservation. Les mêmes, avec une relecture régulière et un contrôle au moment de confirmer : ${K('complet').connus} connus, ${K('complet').doubles} double réservation.`,
      gauche: 'Téléphone', droite: 'Entreprise', types: { a: 'ajouté', d: 'déplacé', s: 'annulé' }, etats: ['connu', 'inconnu', 'double'], box: ['Connus', 'Inconnus', 'Doubles'], key: ['changement', 'pas arrivé', 'double réservation'], porte: { fichier: 'Fichier importé la veille', adresse: 'Adresse lue pour la dernière fois à 09:00', notif: 'Onze messages arrivés, un message perdu', complet: 'Relecture régulière, puis contrôle à 11:45' }, foot: 'Sept ajouts, trois déplacements, deux annulations' },
  },
  en: {
    cover: { eyebrow: 'Guide 2027 · Algeria', title: ['Shared', 'calendar app'], titleSize: 82, subtitle: ['The box is empty.', 'Is the person free?'] },
    creneaux: { l: 'en', title: 'An empty box, five people', header: 'Four days, 32 hours, five lanes of a pool · constructed example',
      alt: `Constructed example, drawn as swimming pools seen from above. Four pools for four days, Monday to Thursday; five lanes for five people, Nadia, Lina, Karim, Yacine and Paul; eight hours a day, from 09:00 to 16:00. A swimmer: the hour is taken and this way of searching sees it. A shape under the water: the hour is taken, but this way does not see it. A life ring at the edge: a slot proposed, all five are free. A flag: a slot proposed by mistake. Ask by message: ${W('message').proposes} proposed, ${W('message').faux} mistake, Tuesday at 10:00. Look for an empty box: ${W('cases').proposes} proposed, ${W('cases').faux} mistakes. Read every calendar, private ones included: ${W('serveur').proposes} proposed, ${W('serveur').faux} mistakes. Read journeys, working hours, protected hours and tentative bookings too: ${W('complet').proposes} proposed, ${W('complet').faux} mistake. All five are really free ${VRAIS} times.`,
      jours: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], box: [['Slots', 'proposed'], ['All five', 'are free'], ['Proposed', 'by mistake']], key: ['taken, and seen', 'taken, not seen', 'proposed, correct', 'proposed by mistake'], foot: 'Algiers time. Under the water: the box looks empty.' },
    horloges: { l: 'en', title: 'Tuesday at 10:00, Lyon time', header: 'The Tuesdays of 2027, in Lyon and in Algiers · real calendar',
      alt: `Real calendar of 2027. Two clocks at the edge of the pool: Lyon shows 10:00, the hour of the meeting; Algiers shows 10:00 or 09:00 depending on the month. Below, one lane for each Tuesday of the month: the swimmer with a white cap is at the hour of Lyon, the swimmer with a striped cap is at the hour of Algiers; they are side by side when the two clocks agree, one hour apart when they differ. January and February: same hour. March: ${mois(3).dix} Tuesdays at 10:00, then ${mois(3).neuf} at 09:00, on 30 March. April to October: 09:00 in Algiers. November and December: same hour. In all, ${DECALES} Tuesdays out of ${MARDIS.length} differ, from 30 March to 26 October.`,
      lyon: 'Lyon', alger: 'Algiers', puis: 'then', jour: 'Tuesday', ferme: 'no fifth Tuesday', annee: `The ${MARDIS.length} Tuesdays of the year`, box: [['Tuesdays', 'this month'], ['At 10:00', 'in Algiers'], ['At 09:00', 'in Algiers'], ['Different', 'since January']], key: ['Lyon', 'Algiers', 'same hour', 'different hours'], foot: 'Rules in force, as read on 30 December 2026' },
    besoins: { l: 'en', title: 'Hold everything, or nothing', header: 'One meeting, five needs, 45 hours in the week · constructed example',
      alt: `Constructed example, drawn as a large pool with six lanes seen from above. A week of five days, Sunday to Thursday, from 08:00 to 16:00: ${S3.length} hours. The first lane is the organiser; the five others are the technician, the big room, the car, the projector and the client’s hours. A need that is not ticked keeps its rope rolled up; once ticked, its rope is stretched and its busy hours appear as stirred water. A life ring at the edge marks each hour that is still possible, a flag marks the first one. The organiser alone: ${reste({}).length} possible hours, the first on ${quand('en', reste({})[0])}. With all five needs: ${reste(TOUS).length}, the first on ${quand('en', reste(TOUS)[0])}.`,
      moi: 'Organiser', noms: ['Technician', 'Big room', 'Car', 'Projector', 'Client'], jours: ['Sun.', 'Mon.', 'Tue.', 'Wed.', 'Thu.'], tranche: '9 hours a day', box: ['Needs ticked', 'Slots possible', 'The first'], court: ['Sun.', 'Mon.', 'Tue.', 'Wed.', 'Thu.'], key: ['hours taken', 'not needed', 'possible', 'the first'], foot: 'One refusal, and nothing is booked' },
    niveaux: { l: 'en', title: 'When, without saying why', header: 'Six appointments of a colleague, eight questions · constructed example',
      alt: `Constructed example. Six lanes hold six appointments of the same colleague, each with one private detail. Nothing: a sheet covers everything, nobody can even tell whether the hour is taken; ${V('rien').reponses} of the ${QUEST.length} questions finds an answer. Only “busy”: a folded cover hides who swims but shows that the hour is taken; ${V('occupe').reponses} answers, ${V('occupe').exposes} details exposed. The title too: the cover is half open; ${V('titre').reponses} answers, ${V('titre').exposes} details exposed. Everything: the swimmer is visible, with a notebook at the edge; ${V('tout').reponses} answers, ${V('tout').exposes} details exposed. In between, “busy” with a kind of place: ${V('lieu').reponses} answers and ${V('lieu').exposes} details exposed.`,
      rdv: [['Sun. 09:00', 'Medical appointment'], ['Sun. 14:00', 'Interview, candidate'], ['Mon. 10:00', 'Negotiation, client A'], ['Tue. 11:00', 'Appointment, bank'], ['Wed. 16:00', 'Visit', 'Visit, private address'], ['Thu. 09:00', 'Meeting', 'Meeting, price noted']], sur: ' / ', rien: 'no information', occupe: 'Busy',
      questions: ['Can I propose 14:00?', 'When does it end?', 'Whole morning taken?', 'On site?', 'On the road?', 'Is a video link needed?', 'Which project?', 'With whom?'], tq: 'What the colleague asks', box: ['Questions answered', 'Private details exposed'], milieu: ['In between: “busy” + on site, on the road, remote', `${V('lieu').reponses} questions of ${QUEST.length}, ${V('lieu').exposes} private details of ${PRIVE.length}`], key: ['answer found', 'no answer', 'detail exposed'] },
    liens: { l: 'en', title: 'Two calendars, twelve changes', header: 'One morning, 08:05 to 11:30, then a booking at 11:45 · constructed example',
      alt: `Constructed example, drawn as two basins linked by a channel. On the left, the phone calendar: twelve changes made during the morning, one float each. On the right, the company calendar: a solid float is a change that arrived, a dashed circle is an unknown change. A swimmer hitting the edge is a double booking. A file imported the day before: ${K('fichier').connus} known, ${K('fichier').doubles} double bookings. An address read at 09:00: ${K('adresse').connus} known, ${K('adresse').doubles} double bookings. Notifications, one of them lost: ${K('notif').connus} known, ${K('notif').doubles} double booking. The same with a regular re-reading and a check at the moment of confirming: ${K('complet').connus} known, ${K('complet').doubles} double bookings.`,
      gauche: 'Phone', droite: 'Company', types: { a: 'added', d: 'moved', s: 'cancelled' }, etats: ['known', 'unknown', 'double'], box: ['Known', 'Unknown', 'Double'], key: ['change', 'not arrived', 'double booking'], porte: { fichier: 'File imported the day before', adresse: 'Address last read at 09:00', notif: 'Eleven messages arrived, one was lost', complet: 'Regular re-reading, then a check at 11:45' }, foot: 'Seven added, three moved, two cancelled' },
  },
  ar: {
    cover: { eyebrow: 'دليل 2027 · الجزائر', title: ['برنامج تنظيم', 'المواعيد'], titleSize: 84, subtitle: ['الخانة فارغة.', 'فهل الشخص متاح؟'] },
    creneaux: { l: 'ar', title: 'خانة فارغة وخمسة أشخاص', header: 'أربعة أيام، 32 ساعة، خمسة أروقة في مسبح · مثال مركّب',
      alt: `مثال مركّب مرسوم كأحواض سباحة تُرى من فوق. أربعة أحواض لأربعة أيام، من الاثنين إلى الخميس، وخمسة أروقة لخمسة أشخاص: نادية ولينا وكريم وياسين وبول، وثماني ساعات في اليوم تبدأ أولاها على الساعة 09:00 وآخرها على الساعة 16:00. السبّاح: الساعة مشغولة وهذه الطريقة تراها. والظل تحت الماء: الساعة مشغولة وهذه الطريقة لا تراها. والطوق على الحافة: فترة مقترحة والخمسة متاحون. والراية: فترة مقترحة خطأً. السؤال برسالة، المقترح: ${fatraAr(W('message').proposes)}، والخطأ: ${fatraAr(W('message').faux)}، يوم الثلاثاء على الساعة 10:00. البحث عن خانة فارغة، المقترح: ${fatraAr(W('cases').proposes)}، والخطأ: ${fatraAr(W('cases').faux)}. قراءة كل التقاويم حتى الخاصة، المقترح: ${fatraAr(W('serveur').proposes)}، والخطأ: ${fatraAr(W('serveur').faux)}. قراءة التنقل وساعات العمل والساعات المحمية والمواعيد غير المؤكدة أيضاً، المقترح: ${fatraAr(W('complet').proposes)}، والخطأ: ${fatraAr(W('complet').faux)}. والخمسة متاحون فعلاً في ${VRAIS === 5 ? 'خمس فترات' : fatraAr(VRAIS)}.`,
      jours: ['', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], box: [['الفترات', 'المقترحة'], ['الخمسة', 'متاحون'], ['مقترحة', 'خطأً']], key: ['مشغول ونراه', 'مشغول ولا نراه', 'مقترحة وصحيحة', 'مقترحة خطأً'], foot: 'بتوقيت الجزائر العاصمة. الظل تحت الماء: الخانة تبدو فارغة.' },
    horloges: { l: 'ar', title: 'الثلاثاء على الساعة 10:00 في ليون', header: 'أيام الثلاثاء من سنة 2027 في ليون والجزائر العاصمة · تقويم حقيقي',
      alt: `التقويم الحقيقي لسنة 2027. ساعتان على حافة المسبح: ساعة ليون تشير إلى 10:00، وهي ساعة الاجتماع، وساعة الجزائر العاصمة تشير إلى 10:00 أو إلى 09:00 حسب الشهر. وتحتهما رواق لكل يوم ثلاثاء من الشهر: السبّاح ذو القبعة البيضاء عند ساعة ليون، والسبّاح ذو القبعة المخططة عند ساعة الجزائر العاصمة. يكونان جنباً إلى جنب حين تتفق الساعتان، وتفصل بينهما ساعة حين تختلفان. جانفي وفيفري: الساعة نفسها. مارس: ${thulathaAr(mois(3).dix)} على الساعة 10:00، ثم ${thulathaAr(mois(3).neuf)} على الساعة 09:00، هو 30 مارس. من أفريل إلى أكتوبر: الساعة 09:00 في الجزائر العاصمة. نوفمبر وديسمبر: الساعة نفسها. والمجموع: ${thulathaAr(DECALES)} مختلفة من أصل ${MARDIS.length}، من 30 مارس إلى 26 أكتوبر.`,
      lyon: 'ليون', alger: 'الجزائر', puis: 'ثم', jour: 'الثلاثاء', ferme: 'لا ثلاثاء خامساً', annee: `أيام الثلاثاء في السنة وعددها ${MARDIS.length}`, box: [['أيام الثلاثاء', 'في الشهر'], ['على 10:00', 'في الجزائر'], ['على 09:00', 'في الجزائر'], ['المختلفة', 'منذ جانفي']], key: ['ليون', 'الجزائر', 'الساعة نفسها', 'ساعتان مختلفتان'], foot: 'القواعد السارية كما قُرئت في 30 ديسمبر 2026' },
    besoins: { l: 'ar', title: 'نحجز الكل، أو لا نحجز شيئاً', header: 'اجتماع واحد، خمسة احتياجات، 45 ساعة في الأسبوع · مثال مركّب',
      alt: `مثال مركّب مرسوم كمسبح كبير بستة أروقة يُرى من فوق. أسبوع من خمسة أيام، من الأحد إلى الخميس، أولى ساعاته 08:00 وآخرها 16:00، وعدد الساعات ${S3.length}. الرواق الأول لمنظّمة الموعد، والأروقة الخمسة الأخرى للتقني والقاعة الكبيرة والسيارة وجهاز العرض وساعات الزبون. الاحتياج غير المختار يبقى حبله ملفوفاً، وحين تختاره يُمدّ الحبل وتظهر ساعاته المشغولة ماءً متحركاً. والطوق على الحافة يشير إلى كل ساعة ما زالت ممكنة، والراية إلى أولها. منظّمة الموعد وحدها: ${fatraAr(reste({}).length)}، أولها ${quand('ar', reste({})[0])}. ومع الاحتياجات الخمسة: ${fatraAr(reste(TOUS).length)}، أولهما ${quand('ar', reste(TOUS)[0])}.`,
      moi: 'المنظّمة', noms: ['التقني', 'القاعة الكبيرة', 'السيارة', 'جهاز العرض', 'الزبون'], jours: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], tranche: 'تسع ساعات يومياً', box: ['عدد الاحتياجات', 'الفترات الممكنة', 'أول فترة'], court: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], key: ['ساعات مشغولة', 'غير مطلوب', 'فترة ممكنة', 'أول فترة'], foot: 'رفض واحد يكفي حتى لا يُحجز شيء' },
    niveaux: { l: 'ar', title: 'متى، بلا ذكر السبب', header: 'ستة مواعيد لزميلة واحدة وثمانية أسئلة · مثال مركّب',
      alt: `مثال مركّب. ستة أروقة تحمل ستة مواعيد لزميلة واحدة، وفي كل موعد معلومة خاصة. لا شيء: غطاء فوق كل شيء، ولا يُعرف حتى هل الساعة مشغولة، والأسئلة التي وجدت جواباً: ${sualAr(V('rien').reponses)}. «مشغول» فقط: غطاء مطوي يُظهر أن الساعة مشغولة ولا يُظهر من يسبح، والأجوبة: ${sualAr(V('occupe').reponses)}، والمعلومات المكشوفة: ${malumaAr(V('occupe').exposes)}. العنوان أيضاً: الغطاء نصف مفتوح، والأجوبة: ${sualAr(V('titre').reponses)}، والمعلومات المكشوفة: ${malumaAr(V('titre').exposes)}. كل شيء: السبّاح ظاهر ودفتر ملاحظاته على الحافة، والأجوبة: ${sualAr(V('tout').reponses)}، والمعلومات المكشوفة: ${malumaAr(V('tout').exposes)}. وفي الوسط «مشغول» مع نوع المكان: ${sualAr(V('lieu').reponses)}، والمعلومات المكشوفة: ${malumaAr(V('lieu').exposes)}.`,
      rdv: [['الأحد 09:00', 'موعد طبي'], ['الأحد 14:00', 'مقابلة مع مترشح'], ['الاثنين 10:00', 'تفاوض مع الزبون أ'], ['الثلاثاء 11:00', 'موعد في البنك'], ['الأربعاء 16:00', 'زيارة', 'زيارة، عنوان خاص'], ['الخميس 09:00', 'اجتماع', 'اجتماع، السعر في الملاحظة']], sur: ' من ', rien: 'لا معلومة', occupe: 'مشغول',
      questions: ['هل أقترح الساعة 14:00؟', 'متى ينتهي الموعد؟', 'هل الصباح مشغول كله؟', 'هل هي في الموقع؟', 'هل هي في الطريق؟', 'هل نحتاج رابط فيديو؟', 'أي ملف تتابع؟', 'مع من؟'], tq: 'ما يسأل عنه الزميل', box: ['أسئلة وجدت جواباً', 'معلومات خاصة مكشوفة'], milieu: ['الوسط: «مشغول» + في الموقع، في الطريق، عن بعد', 'ستة أسئلة من ثمانية، ولا معلومة خاصة مكشوفة'], key: ['له جواب', 'بلا جواب', 'معلومة مكشوفة'] },
    liens: { l: 'ar', title: 'تقويمان و12 تغييراً', header: 'صباح واحد، ثم حجز على الساعة 11:45 · مثال مركّب',
      alt: `مثال مركّب مرسوم كحوضين تصل بينهما قناة. الحوض الأول تقويم الهاتف: 12 تغييراً حدثت في الصباح، ولكل تغيير عوّامة. والحوض الثاني تقويم الشركة: العوّامة الممتلئة تغيير وصل، والدائرة المتقطعة تغيير غير معروف. والسبّاح الذي يصطدم بالحافة حجز مزدوج. ملف استُورد في اليوم السابق، المعروف: ${taghyirAr(K('fichier').connus)}، والحجوزات المزدوجة: ${hajzAr(K('fichier').doubles)}. رابط اشتراك قُرئ على الساعة 09:00، المعروف: ${taghyirAr(K('adresse').connus)}، والحجوزات المزدوجة: ${hajzAr(K('adresse').doubles)}. إشعارات ضاع أحدها، المعروف: ${taghyirAr(K('notif').connus)}، والحجوزات المزدوجة: ${hajzAr(K('notif').doubles)}. الإشعارات نفسها مع إعادة قراءة منتظمة وتحقق عند التأكيد، المعروف: ${taghyirAr(K('complet').connus)}، والحجوزات المزدوجة: ${hajzAr(K('complet').doubles)}.`,
      gauche: 'الهاتف', droite: 'الشركة', types: { a: 'أُضيف', d: 'نُقل', s: 'أُلغي' }, etats: ['معروف', 'مجهول', 'مزدوج'], box: ['معروفة', 'مجهولة', 'مزدوجة'], key: ['تغيير', 'لم يصل', 'حجز مزدوج'], porte: { fichier: 'ملف استُورد في اليوم السابق', adresse: 'آخر قراءة للرابط على الساعة 09:00', notif: 'وصلت 11 رسالة وضاعت واحدة', complet: 'إعادة قراءة منتظمة، ثم تحقق على الساعة 11:45' }, foot: 'المجموع 12 تغييراً: سبع إضافات، وثلاث عمليات نقل، وإلغاءان' },
  },
};
export const DRAWN = { fr: typo(D.fr), en: D.en, ar: D.ar };
