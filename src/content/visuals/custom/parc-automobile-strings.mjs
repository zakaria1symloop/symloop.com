// Words drawn inside the figures of parc-automobile.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything here is a constructed example about one company's vehicle fleet: the
// registration numbers "VH-011" to "VH-042" are invented placeholders (not the format of a real plate), the people
// "Conducteur A", "Agent A." to "Agent E." are placeholders, and the dated items, their due days, the bookings, the
// hours, the kilometres, the maintenance plan (every 10 000 km or 12 months) and the days of use are invented for the
// drawings. None of them is a rule set by any authority, an insurer or a manufacturer: the list of dated items, their
// dates, the maintenance plans and the thresholds are entered by the company.
// No amount of money and no percentage anywhere.
const iso = (x) => '⁦' + x + '⁩';
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);
// Arabic day counts after a preposition (بعد / منذ): يوم، يومين، 3 أيام … 10 أيام، 11 يوماً …
const daysAr = (n) => { if (n === 1) return 'يوم'; if (n === 2) return 'يومين'; const r = n % 100; if (n >= 100 && r === 0) return `${iso(n)} يوم`; if (r >= 3 && r <= 10) return `${iso(n)} أيام`; return `${iso(n)} يوماً`; };
const signed = (d, p) => (d < 0 ? `${p}−${-d}` : `${p}+${d}`);

// ── 1. dated items: six vehicles, two items each, due days counted from today (constructed) ──
export const D_MIN = 0;
export const D_MAX = 120;
export const D_STEP = 10;
export const D_DEF = 0;
export const DV = Array.from({ length: (D_MAX - D_MIN) / D_STEP + 1 }, (_, i) => D_MIN + i * D_STEP);
export const WINDOW = 30;
export const VEH = ['VH-011', 'VH-014', 'VH-020', 'VH-023', 'VH-031', 'VH-036'];
// [vehicle index, item, due day from today]
export const DOCS = [[0, 'assurance', 12], [0, 'controle', 140], [1, 'assurance', 75], [1, 'extincteur', -5], [2, 'controle', 38], [2, 'badge', 100], [3, 'assurance', 160], [3, 'extincteur', 55], [4, 'carte', 90], [4, 'assurance', 20], [5, 'controle', 115], [5, 'badge', 8]];
// seen from day v: the date has passed, it falls within the next 30 days (v to v + 30 included), or it is further away
export const statusOf = (due, v) => (due < v ? 'late' : due <= v + WINDOW ? 'soon' : 'ok');
export const countsAt = (v) => DOCS.reduce((a, [, , d]) => { a[statusOf(d, v)] += 1; return a; }, { ok: 0, soon: 0, late: 0 });
const ITEM = {
  fr: { assurance: 'Assurance', controle: 'Contrôle technique', extincteur: 'Extincteur', badge: 'Badge du site', carte: 'Carte carburant' },
  en: { assurance: 'Insurance', controle: 'Technical inspection', extincteur: 'Fire extinguisher', badge: 'Site badge', carte: 'Fuel card' },
  ar: { assurance: 'التأمين', controle: 'المراقبة التقنية', extincteur: 'طفاية الحريق', badge: 'شارة الموقع', carte: 'بطاقة الوقود' },
};
const dueFr = (d) => (d === 0 ? 'J0' : signed(d, 'J'));
const dueEn = (d) => (d === 0 ? 'D0' : signed(d, 'D'));
const dueAr = (d) => (d === 0 ? 'اليوم' : `اليوم ${iso(signed(d, ''))}`);
const atV = (v, s) => DOCS.filter(([, , d]) => statusOf(d, v) === s).sort((a, b) => a[2] - b[2]);

// ── 2. bookings of the pool vehicles, Tuesday 14/04 (constructed) ──
export const R_OPT = ['libre', 'double', 'atelier'];
export const R_DEF = 'double';
// [column, who, from, to, kind]; column 0 = VH-020, 2 = VH-023 (column 1 is the request)
export const BASE = [[0, 'C', 12, 15, 'resa'], [0, 'W', 15.5, 19, 'atelier'], [2, 'E', 8, 11, 'resa']];
export const REQ = { libre: ['A', 8, 11.5], double: ['D', 13, 14.5], atelier: ['A', 16, 18] };
export const CONF = { double: [13, 14.5], atelier: [16, 18] };
export const hh = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;

// ── 3. the handover checklist ──
export const H_KEYS = ['km', 'jauge', 'photos', 'dommages', 'signature'];
export const H_ON = ['km', 'jauge', 'photos'];

// ── 4. maintenance plan and one workshop visit of VH-031, April (constructed) ──
export const PLAN = { every: 10000, since: 8600, months: 12, elapsed: 7, warn: 1500 };
export const VISIT_DAYS = ['02/04', '03/04', '04/04', '05/04', '06/04', '07/04', '08/04', '09/04', '10/04'];
export const DOWN = [4, 5, 6]; // 06/04, 07/04, 08/04
export const MONTH = [['VH-014', 5], ['VH-031', 3], ['VH-036', 2], ['VH-020', 1]];
export const MONTH_TOTAL = MONTH.reduce((a, [, n]) => a + n, 0); // 11

// ── 5. use of ten vehicles over the 22 working days of April (constructed) ──
export const DAYS = 22;
// [id, days used, days at the workshop, first workshop day index]
export const USE = [['VH-011', 19, 0, 0], ['VH-014', 15, 5, 3], ['VH-020', 21, 1, 9], ['VH-023', 17, 0, 0], ['VH-027', 2, 0, 0], ['VH-031', 16, 3, 14], ['VH-033', 0, 0, 0], ['VH-036', 18, 2, 18], ['VH-040', 1, 0, 0], ['VH-042', 20, 0, 0]];
export const IDLE_UNDER = 4;
export const USED_TOTAL = USE.reduce((a, [, u]) => a + u, 0); // 129
export const AVAIL_TOTAL = USE.reduce((a, [, , w]) => a + DAYS - w, 0); // 209
export const IDLE = USE.filter(([, u]) => u < IDLE_UNDER);
// which day of the grid is used (u), at the workshop (w) or not used (n): deterministic, so the counts are exact
export function dayPlan([, used, wd, ws], row) {
  const plan = Array(DAYS).fill('n');
  for (let i = 0; i < wd; i += 1) plan[ws + i] = 'w';
  const free = plan.map((p, i) => (p === 'n' ? i : -1)).filter((i) => i >= 0).sort((a, b) => ((a * 7 + row * 5) % DAYS) - ((b * 7 + row * 5) % DAYS));
  free.slice(0, used).forEach((i) => { plan[i] = 'u'; });
  return plan;
}

export const CONTROLS = {
  fr: {
    echeances: { label: 'Jours à partir d’aujourd’hui', format: (v) => (v ? `J+${v}` : 'Aujourd’hui'),
      say(v) {
        const n = countsAt(v); const late = atV(v, 'late'); const soon = atV(v, 'soon');
        const when = v ? `À J+${v}, dans ${v} jours,` : 'Aujourd’hui,';
        const nm = (l) => l.map(([k, it, d]) => `${VEH[k]} ${ITEM.fr[it].toLowerCase()} (${dueFr(d)})`);
        return `${when} si aucune date n’est renouvelée : ${n.ok} élément${n.ok > 1 ? 's' : ''} valide${n.ok > 1 ? 's' : ''}, ${n.soon} sous 30 jours et ${n.late} date${n.late > 1 ? 's' : ''} passée${n.late > 1 ? 's' : ''}, sur 12.${late.length ? ` Date passée : ${listFr(nm(late))}.` : ''}${soon.length ? ` Sous 30 jours : ${listFr(nm(soon))} ; le rappel part vers le responsable du parc et vers la personne qui a le véhicule.` : ''} La liste des éléments et leurs dates sont saisies par l’entreprise ; le logiciel ne surveille que les dates. Exemple construit : véhicules, éléments et dates inventés.`;
      } },
    reservation: { label: 'VH-020 · mardi 14/04', options: ['Matin libre', 'Même créneau', 'Pendant l’atelier'],
      say: {
        libre: 'Matin libre. Agent A. demande VH-020 de 08:00 à 11:30. Le calendrier ne contient rien sur ce créneau : la réservation est enregistrée, le créneau est verrouillé à son nom, et Agent A. reçoit la confirmation sur son téléphone. Agent C. garde son créneau de 12:00 à 15:00. Exemple construit : personnes, véhicules et heures inventés.',
        double: 'Même créneau. Agent D. demande VH-020 de 13:00 à 14:30, alors qu’Agent C. l’a réservé de 12:00 à 15:00 : une heure et demie de chevauchement. Le verrou refuse la deuxième demande au moment où elle est enregistrée, pas le matin devant la voiture, et propose VH-023, libre de 13:00 à 14:30, ou VH-020 avant 12:00. Exemple construit : personnes, véhicules et heures inventés.',
        atelier: 'Pendant l’atelier. Agent A. demande VH-020 de 16:00 à 18:00, alors que le véhicule a un passage à l’atelier de 15:30 à 19:00. Un passage à l’atelier bloque le calendrier comme une réservation : la demande est refusée, et le logiciel propose VH-023, libre de 16:00 à 18:00. Exemple construit : personnes, véhicules et heures inventés.',
      } },
    remise: { label: 'Remise de VH-014', options: ['Kilométrage', 'Jauge', 'Photos des 4 côtés', 'Dommages notés', 'Signature'],
      say(st) {
        const names = ['le kilométrage', 'la jauge', 'les photos des quatre côtés', 'les dommages notés sur le dessin', 'la signature'];
        const n = H_KEYS.filter((k) => st[k]).length; const miss = H_KEYS.map((k, i) => (st[k] ? null : names[i])).filter(Boolean);
        if (!miss.length) return 'Remise complète : 5 éléments sur 5. VH-014 peut partir avec Conducteur A ; l’état de départ (48 216 km, jauge à 3/4, quatre photos, une rayure déjà notée, la signature) est gardé avec l’heure, et le retour sera comparé à lui. Sans réseau, la remise reste sur le téléphone et part au retour du réseau. Exemple construit : véhicule, conducteur et relevés inventés.';
        return `Remise : ${n} élément${n > 1 ? 's' : ''} sur 5. Il manque ${listFr(miss)}. VH-014 ne peut pas partir : selon la règle choisie par l’entreprise, le départ reste bloqué tant que la remise n’est pas complète. Sans réseau, ce qui est saisi reste sur le téléphone et part au retour du réseau. Exemple construit : véhicule, conducteur et relevés inventés.`;
      } },
  },
  en: {
    echeances: { label: 'Days from today', format: (v) => (v ? `D+${v}` : 'Today'),
      say(v) {
        const n = countsAt(v); const late = atV(v, 'late'); const soon = atV(v, 'soon');
        const when = v ? `At D+${v}, in ${v} days,` : 'Today,';
        const nm = (l) => l.map(([k, it, d]) => `${VEH[k]} ${ITEM.en[it].toLowerCase()} (${dueEn(d)})`);
        return `${when} if no date is renewed: ${n.ok} item${n.ok === 1 ? '' : 's'} valid, ${n.soon} within 30 days and ${n.late} date${n.late === 1 ? '' : 's'} passed, out of 12.${late.length ? ` Date passed: ${listEn(nm(late))}.` : ''}${soon.length ? ` Within 30 days: ${listEn(nm(soon))}; the reminder goes to the fleet manager and to the person who has the vehicle.` : ''} The list of items and their dates are entered by the company; the software only watches the dates. Constructed example: vehicles, items and dates invented.`;
      } },
    reservation: { label: 'VH-020 · Tuesday 14/04', options: ['Free morning', 'Same slot', 'During the workshop'],
      say: {
        libre: 'Free morning. Agent A. asks for VH-020 from 08:00 to 11:30. The calendar holds nothing in that slot: the booking is recorded, the slot is locked in their name, and Agent A. gets the confirmation on their phone. Agent C. keeps their slot from 12:00 to 15:00. Constructed example: people, vehicles and hours invented.',
        double: 'Same slot. Agent D. asks for VH-020 from 13:00 to 14:30, while Agent C. has booked it from 12:00 to 15:00: an hour and a half of overlap. The lock refuses the second request at the moment it is recorded, not in the morning in front of the car, and offers VH-023, free from 13:00 to 14:30, or VH-020 before 12:00. Constructed example: people, vehicles and hours invented.',
        atelier: 'During the workshop. Agent A. asks for VH-020 from 16:00 to 18:00, while the vehicle has a workshop visit from 15:30 to 19:00. A workshop visit blocks the calendar like a booking: the request is refused, and the software offers VH-023, free from 16:00 to 18:00. Constructed example: people, vehicles and hours invented.',
      } },
    remise: { label: 'Handover of VH-014', options: ['Mileage', 'Gauge', 'Photos of 4 sides', 'Damage noted', 'Signature'],
      say(st) {
        const names = ['the mileage', 'the gauge', 'the photos of the four sides', 'the damage noted on the drawing', 'the signature'];
        const n = H_KEYS.filter((k) => st[k]).length; const miss = H_KEYS.map((k, i) => (st[k] ? null : names[i])).filter(Boolean);
        if (!miss.length) return 'Handover complete: 5 items of 5. VH-014 can leave with Driver A; the departure state (48 216 km, gauge at 3/4, four photos, one scratch already noted, the signature) is kept with the time, and the return will be compared with it. With no network, the handover stays on the phone and is sent when the network is back. Constructed example: vehicle, driver and readings invented.';
        return `Handover: ${n} item${n === 1 ? '' : 's'} of 5. Missing: ${listEn(miss)}. VH-014 cannot leave: under the rule the company chose, departure stays blocked until the handover is complete. With no network, what has been entered stays on the phone and is sent when the network is back. Constructed example: vehicle, driver and readings invented.`;
      } },
  },
  ar: {
    echeances: { label: 'الأيام ابتداءً من اليوم', format: (v) => (v ? `اليوم ${iso('+' + v)}` : 'اليوم'),
      say(v) {
        const n = countsAt(v); const late = atV(v, 'late'); const soon = atV(v, 'soon');
        const when = v ? `بعد ${daysAr(v)}،` : 'اليوم،';
        const nm = (l) => l.map(([k, it, d]) => `${iso(VEH[k])} ${ITEM.ar[it]} (${dueAr(d)})`);
        return `${when} إن لم يُجدَّد أي تاريخ: العناصر الصالحة ${iso(n.ok)}، والتي يحلّ تاريخها خلال ${iso(30)} يوماً ${iso(n.soon)}، والتي فات تاريخها ${iso(n.late)}، من ${iso(12)}.${late.length ? ` فات التاريخ: ${listAr(nm(late))}.` : ''}${soon.length ? ` خلال ${iso(30)} يوماً: ${listAr(nm(soon))}؛ ويذهب التذكير إلى مسؤول حظيرة السيارات وإلى الشخص الذي لديه المركبة.` : ''} وقائمة العناصر وتواريخها تُدخلها المؤسسة؛ والبرنامج لا يفعل إلا مراقبة التواريخ. مثال مركّب: المركبات والعناصر والتواريخ مخترَعة.`;
      } },
    reservation: { label: `${iso('VH-020')} · الثلاثاء ${iso('14/04')}`, options: ['صباح شاغر', 'الفترة نفسها', 'أثناء الورشة'],
      say: {
        libre: `صباح شاغر. يطلب العون أ. المركبة ${iso('VH-020')} من ${iso('08:00')} إلى ${iso('11:30')}. لا شيء في التقويم على هذه الفترة: يُسجَّل الحجز، وتُقفَل الفترة باسمه، ويتلقّى العون أ. التأكيد على هاتفه. ويحتفظ العون ج. بفترته من ${iso('12:00')} إلى ${iso('15:00')}. مثال مركّب: الأشخاص والمركبات والساعات مخترَعة.`,
        double: `الفترة نفسها. يطلب العون د. المركبة ${iso('VH-020')} من ${iso('13:00')} إلى ${iso('14:30')}، بينما حجزها العون ج. من ${iso('12:00')} إلى ${iso('15:00')}: ساعة ونصف من التداخل. يرفض القفل الطلب الثاني لحظة تسجيله، لا صباحاً أمام السيارة، ويقترح ${iso('VH-023')} الشاغرة من ${iso('13:00')} إلى ${iso('14:30')}، أو ${iso('VH-020')} قبل ${iso('12:00')}. مثال مركّب: الأشخاص والمركبات والساعات مخترَعة.`,
        atelier: `أثناء الورشة. يطلب العون أ. المركبة ${iso('VH-020')} من ${iso('16:00')} إلى ${iso('18:00')}، بينما للمركبة دخول إلى الورشة من ${iso('15:30')} إلى ${iso('19:00')}. ودخول الورشة يقفل التقويم كما يقفله الحجز: يُرفض الطلب، ويقترح البرنامج ${iso('VH-023')} الشاغرة من ${iso('16:00')} إلى ${iso('18:00')}. مثال مركّب: الأشخاص والمركبات والساعات مخترَعة.`,
      } },
    remise: { label: `تسليم ${iso('VH-014')}`, options: ['عدد الكيلومترات', 'مؤشر الوقود', 'صور الجوانب الأربعة', 'الأضرار مسجَّلة', 'التوقيع'],
      say(st) {
        const names = ['عدد الكيلومترات', 'مؤشر الوقود', 'صور الجوانب الأربعة', 'الأضرار المسجَّلة على الرسم', 'التوقيع'];
        const n = H_KEYS.filter((k) => st[k]).length; const miss = H_KEYS.map((k, i) => (st[k] ? null : names[i])).filter(Boolean);
        if (!miss.length) return `محضر التسليم كامل: ${iso(5)} عناصر من ${iso(5)}. يمكن أن تنطلق ${iso('VH-014')} مع السائق أ.؛ وتُحفظ حالة الانطلاق (${iso('48 216')} كلم، ومؤشر الوقود عند ${iso('3/4')}، وأربع صور، وخدش مسجَّل من قبل، والتوقيع) مع الساعة، وستُقارَن العودة بها. ودون شبكة، يبقى المحضر على الهاتف ويُرسَل عند عودة الشبكة. مثال مركّب: المركبة والسائق والقراءات مخترَعة.`;
        return `محضر التسليم: ${iso(n)} من ${iso(5)}. ينقص: ${listAr(miss)}. لا يمكن أن تنطلق ${iso('VH-014')}: حسب القاعدة التي اختارتها المؤسسة، يبقى الانطلاق موقوفاً ما دام المحضر غير كامل. ودون شبكة، يبقى ما أُدخل على الهاتف ويُرسَل عند عودة الشبكة. مثال مركّب: المركبة والسائق والقراءات مخترَعة.`;
      } },
  },
};

const fr = { item: ITEM.fr, due: dueFr };
const en = { item: ITEM.en, due: dueEn };
const ar = { item: ITEM.ar, due: dueAr };

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Parc automobile · Algérie · 2027', title: ['Logiciel de gestion', 'de parc automobile'], titleSize: 56, subtitle: ['La fiche véhicule, les dates à surveiller, les affectations,', 'les réservations, la remise et l’entretien, au même endroit'], park: 'Le parc aujourd’hui', workshop: '2 à l’atelier', watch: 'À surveiller', lines: [['VH-014 · Extincteur', 'J−5', 'late'], ['VH-036 · Badge du site', 'J+8', 'soon'], ['VH-011 · Assurance', 'J+12', 'soon']] },
    echeances: {
      title: 'Douze dates, une ligne qui avance', ts: 44, ...fr,
      alt: 'Six véhicules construits pour l’exemple, de VH-011 à VH-036, et deux éléments datés par véhicule, douze en tout : assurance, contrôle technique, extincteur, badge du site, carte carburant. Chaque ligne montre le véhicule, l’élément, sa date sur un axe compté en jours à partir d’aujourd’hui (de J−5 à J+160), et son état. Une ligne dorée marque le jour regardé et une bande dorée les 30 jours qui suivent. Aujourd’hui : 8 éléments valides, 3 sous 30 jours (VH-036 badge du site à J+8, VH-011 assurance à J+12, VH-031 assurance à J+20) et 1 date passée (VH-014 extincteur à J−5). En faisant avancer le jour regardé jusqu’à J+120, sans qu’aucune date soit renouvelée, les dates passées augmentent jusqu’à 10. En bas, les trois comptes. Exemple construit : véhicules, éléments et dates inventés ; la liste des éléments et leurs dates sont saisies par l’entreprise.',
      header: 'Faites avancer le jour regardé · exemple construit',
      lead: 'Chaque élément est une date avec un rappel ; l’entreprise choisit la liste.',
      boardTitle: 'Six véhicules, deux éléments datés chacun', view: (v) => (v ? `Vue à J+${v}` : 'Vue : aujourd’hui'),
      cols: ['Véhicule', 'Élément daté', 'Date', 'État'],
      axis: ['J0', 'J+60', 'J+120'],
      st: { ok: 'valide', soon: 'sous 30 jours', late: 'date passée' },
      counts: ['valides', 'sous 30 jours', 'dates passées'],
      line1: 'Le logiciel ne décide pas de la liste : il surveille les dates.', note: 'Exemple construit : véhicules, éléments et dates inventés.',
    },
    reservation: {
      title: 'Une voiture de pool, un seul créneau', ts: 44,
      alt: 'Le calendrier du mardi 14/04, de 07:00 à 19:00, pour deux véhicules de pool construits pour l’exemple : VH-020, réservé par Agent C. de 12:00 à 15:00 et à l’atelier de 15:30 à 19:00 ; VH-023, réservé par Agent E. de 08:00 à 11:00. Entre les deux colonnes, la demande. À droite, l’écran du téléphone avec la demande et la réponse du verrou. Trois situations au choix : Agent A. demande VH-020 de 08:00 à 11:30, le créneau est libre et il est réservé ; Agent D. demande VH-020 de 13:00 à 14:30, le créneau chevauche celui d’Agent C., la demande est refusée et VH-023 est proposé ; Agent A. demande VH-020 de 16:00 à 18:00, pendant le passage à l’atelier, la demande est refusée et VH-023 est proposé. En bas, ce que dit le verrou. Exemple construit : personnes, véhicules et heures inventés.',
      header: 'Choisissez une demande · mardi 14/04 · exemple construit',
      lead: { libre: 'Un matin libre : la demande devient une réservation verrouillée.', double: 'Le même créneau, demandé deux fois : le verrou refuse la deuxième.', atelier: 'Le véhicule est à l’atelier : le calendrier le sait déjà.' },
      agendaTitle: 'Mardi 14/04 · pool du siège',
      cols: ['VH-020', 'Demande', 'VH-023'],
      hours: ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
      who: { A: 'Agent A.', C: 'Agent C.', D: 'Agent D.', E: 'Agent E.', W: 'Atelier' },
      phoneTitle: 'Réserver un véhicule', proposed: 'Proposé',
      fields: ['Conducteur', 'Véhicule', 'De', 'À'],
      answer: { libre: 'Réservé', double: 'Refusé : déjà pris', atelier: 'Refusé : atelier' },
      next: { libre: ['Verrouillé pour', 'Agent A.'], double: ['Proposé : VH-023', '13:00 → 14:30'], atelier: ['Proposé : VH-023', '16:00 → 18:00'] },
      verdictTitle: 'Ce que dit le verrou',
      lines: {
        libre: ['Créneau libre : réservé pour Agent A., de 08:00 à 11:30', 'Le créneau est verrouillé : personne d’autre ne peut le prendre', 'Agent A. reçoit la confirmation sur son téléphone'],
        double: ['Déjà réservé par Agent C., de 12:00 à 15:00', 'La 2e demande est refusée au moment où elle est saisie', 'Proposé : VH-023 de 13:00 à 14:30, ou VH-020 avant 12:00'],
        atelier: ['VH-020 est à l’atelier de 15:30 à 19:00', 'Un passage à l’atelier bloque le calendrier', 'Proposé : VH-023, libre de 16:00 à 18:00'],
      },
      line1: 'Un véhicule, un créneau, une seule personne : le verrou tranche.', note: 'Exemple construit : personnes, véhicules et heures inventés.',
    },
    remise: {
      title: 'La remise avant le départ', ts: 44,
      alt: 'La remise du véhicule VH-014 à Conducteur A, mardi à 07:40, sur un téléphone, même sans réseau. À gauche, le compteur (48 216 km), la jauge de carburant (3/4), le dessin du véhicule vu de dessus avec les quatre photos (avant, arrière, gauche, droite), une rayure déjà notée sur la portière arrière gauche, et la signature. À droite, la liste de remise en cinq éléments : kilométrage, jauge, photos des quatre côtés, dommages notés, signature ; le compte des éléments faits sur 5 et la réponse : le véhicule peut partir seulement quand les cinq sont faits. Au départ, 3 éléments sur 5 : il manque les dommages et la signature, le véhicule ne peut pas partir. Exemple construit : véhicule, conducteur et relevés inventés.',
      header: 'Cochez ce qui est fait · VH-014 · exemple construit',
      lead: 'Le départ est gardé tel qu’il est ; le retour sera comparé à lui.',
      odoTitle: 'Compteur', odo: '48 216 km', odoOff: '— km',
      gaugeTitle: 'Jauge', gauge: '3/4',
      car: 'Vue de dessus', sides: ['Avant', 'Arrière', 'Gauche', 'Droite'], damage: 'Rayure',
      sign: 'Signature · Conducteur A', signOff: 'À signer',
      listTitle: 'Remise · 07:40',
      items: ['Kilométrage', 'Jauge de carburant', 'Photos des 4 côtés', 'Dommages notés', 'Signature'],
      details: ['48 216 km', '3/4', '4 photos sur 4', '1 rayure notée', 'Conducteur A'],
      todo: 'à faire',
      done: (n) => `${n} / 5`,
      go: 'Peut partir : oui', stop: 'Peut partir : non',
      offline: 'Sans réseau : gardé sur le téléphone',
      line1: 'Une remise complète, ou pas de départ : c’est un réglage.', note: 'Exemple construit : véhicule, conducteur et relevés inventés.',
    },
    atelier: {
      title: 'Du plan d’entretien au retour d’atelier', ts: 44,
      alt: 'En haut, le plan d’entretien du fourgon VH-031, saisi par l’entreprise pour l’exemple : une vidange tous les 10 000 km ou tous les 12 mois, au premier atteint. Depuis la dernière, 8 600 km sur 10 000 et 7 mois sur 12 : le kilomètre arrive en premier, dans 1 400 km, sous le seuil de 1 500 km qui crée la demande. Au milieu, le passage à l’atelier par ses quatre états : demandé le 02/04, à l’atelier le 06/04, revenu le 09/04, contrôlé le 09/04 ; un calendrier du 02/04 au 10/04 compte 3 jours d’immobilisation, du 06/04 au 09/04. En bas, le mois d’avril : quatre passages à l’atelier, VH-014 5 jours, VH-031 3 jours, VH-036 2 jours, VH-020 1 jour, soit 11 jours d’immobilisation. Exemple construit : véhicules, plan, dates et durées inventés.',
      header: 'Un fourgon, un plan, un passage à l’atelier · exemple construit',
      lead: 'Le plan crée la demande, chaque état a sa date, l’arrêt se compte en jours.',
      planTitle: 'Plan d’entretien · VH-031 · vidange',
      km: ['Par kilomètre', '8 600 / 10 000 km', 'reste 1 400 km'],
      date: ['Par date', '7 / 12 mois', 'reste 5 mois'],
      first: 'Au premier atteint : le kilomètre · demande créée',
      visitTitle: 'Le passage à l’atelier, par ses états',
      states: [['Demandé', '02/04'], ['À l’atelier', '06/04'], ['Revenu', '09/04'], ['Contrôlé', '09/04']],
      down: 'Immobilisé : 3 jours',
      monthTitle: 'Avril · 4 passages · 11 jours d’immobilisation',
      day: (n) => `${n} jour${n > 1 ? 's' : ''}`,
      line1: 'Chaque jour d’arrêt est compté, véhicule par véhicule.', note: 'Exemple construit : véhicules, plan, dates et durées inventés.',
    },
    usage: {
      title: 'Les jours utilisés, et ceux qui dorment', ts: 44,
      alt: 'Dix véhicules construits pour l’exemple, de VH-011 à VH-042, sur les 22 jours de travail d’avril. Chaque case est un jour : pleine si le véhicule a été utilisé (une remise ou une réservation ce jour-là), hachurée s’il était à l’atelier, vide sinon. À droite, les jours utilisés sur les jours disponibles : VH-011 19 sur 22, VH-014 15 sur 17, VH-020 21 sur 21, VH-023 17 sur 22, VH-027 2 sur 22, VH-031 16 sur 19, VH-033 0 sur 22, VH-036 18 sur 20, VH-040 1 sur 22, VH-042 20 sur 22. Trois véhicules ont été utilisés moins de 4 jours, le seuil choisi par l’entreprise : VH-027, VH-033 et VH-040. En bas, les comptes : 129 jours utilisés sur 209 jours disponibles, 11 jours d’atelier, 3 véhicules peu utilisés. Exemple construit : véhicules et jours inventés.',
      header: 'Avril · 22 jours de travail · exemple construit',
      lead: 'Un jour utilisé, c’est une remise ou une réservation ce jour-là.',
      gridTitle: 'Jours utilisés sur jours disponibles',
      legend: ['utilisé', 'atelier', 'non utilisé'],
      ratio: (u, a) => `${u} / ${a}`,
      idleTag: 'peu utilisé',
      sumTitle: 'Le mois, en comptes',
      sums: [['129 / 209', 'utilisés / disponibles'], ['11', 'jours d’atelier'], ['3', 'véhicules sous 4 jours']],
      ask: 'Réaffecter, mettre au pool ou sortir du parc ? Le responsable décide.',
      line1: 'Un véhicule qui dort se voit en un mois, pas en un an.', note: 'Exemple construit : véhicules et jours inventés ; le seuil est réglable.',
    },
  },
  en: {
    cover: { eyebrow: 'Vehicle fleet · Algeria · 2027', title: ['Vehicle fleet', 'management software'], titleSize: 56, subtitle: ['The vehicle file, the dates to watch, assignments,', 'bookings, handovers and maintenance, in one place'], park: 'The fleet today', workshop: '2 in workshop', watch: 'To watch', lines: [['VH-014 · Extinguisher', 'D−5', 'late'], ['VH-036 · Site badge', 'D+8', 'soon'], ['VH-011 · Insurance', 'D+12', 'soon']] },
    echeances: {
      title: 'Twelve dates, one line moving on', ts: 44, ...en,
      alt: 'Six vehicles constructed for the example, VH-011 to VH-036, and two dated items per vehicle, twelve in all: insurance, technical inspection, fire extinguisher, site badge, fuel card. Each line shows the vehicle, the item, its date on an axis counted in days from today (from D−5 to D+160), and its state. A gold line marks the day being viewed and a gold band the 30 days that follow. Today: 8 items valid, 3 within 30 days (VH-036 site badge at D+8, VH-011 insurance at D+12, VH-031 insurance at D+20) and 1 date passed (VH-014 fire extinguisher at D−5). Moving the viewed day on to D+120, with no date renewed, the dates passed rise to 10. At the bottom, the three counts. Constructed example: vehicles, items and dates invented; the list of items and their dates are entered by the company.',
      header: 'Move the viewed day on · constructed example',
      lead: 'Each item is a date with a reminder; the company chooses the list.',
      boardTitle: 'Six vehicles, two dated items each', view: (v) => (v ? `Viewed at D+${v}` : 'Viewed: today'),
      cols: ['Vehicle', 'Dated item', 'Date', 'State'],
      axis: ['D0', 'D+60', 'D+120'],
      st: { ok: 'valid', soon: 'within 30 days', late: 'date passed' },
      counts: ['valid', 'within 30 days', 'dates passed'],
      line1: 'The software does not decide the list: it watches the dates.', note: 'Constructed example: vehicles, items and dates invented.',
    },
    reservation: {
      title: 'One pool car, one slot', ts: 44,
      alt: 'The calendar of Tuesday 14/04, from 07:00 to 19:00, for two pool vehicles constructed for the example: VH-020, booked by Agent C. from 12:00 to 15:00 and at the workshop from 15:30 to 19:00; VH-023, booked by Agent E. from 08:00 to 11:00. Between the two columns, the request. On the right, the phone screen with the request and the lock’s answer. Three situations to choose from: Agent A. asks for VH-020 from 08:00 to 11:30, the slot is free and it is booked; Agent D. asks for VH-020 from 13:00 to 14:30, the slot overlaps Agent C.’s, the request is refused and VH-023 is offered; Agent A. asks for VH-020 from 16:00 to 18:00, during the workshop visit, the request is refused and VH-023 is offered. At the bottom, what the lock says. Constructed example: people, vehicles and hours invented.',
      header: 'Choose a request · Tuesday 14/04 · constructed example',
      lead: { libre: 'A free morning: the request becomes a locked booking.', double: 'The same slot, asked for twice: the lock refuses the second.', atelier: 'The vehicle is at the workshop: the calendar already knows.' },
      agendaTitle: 'Tuesday 14/04 · head office pool',
      cols: ['VH-020', 'Request', 'VH-023'],
      hours: ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
      who: { A: 'Agent A.', C: 'Agent C.', D: 'Agent D.', E: 'Agent E.', W: 'Workshop' },
      phoneTitle: 'Book a vehicle', proposed: 'Offered',
      fields: ['Driver', 'Vehicle', 'From', 'To'],
      answer: { libre: 'Booked', double: 'Refused: taken', atelier: 'Refused: workshop' },
      next: { libre: ['Locked for', 'Agent A.'], double: ['Offered: VH-023', '13:00 → 14:30'], atelier: ['Offered: VH-023', '16:00 → 18:00'] },
      verdictTitle: 'What the lock says',
      lines: {
        libre: ['Slot free: booked for Agent A., from 08:00 to 11:30', 'The slot is locked: nobody else can take it', 'Agent A. gets the confirmation on their phone'],
        double: ['Already booked by Agent C., from 12:00 to 15:00', 'The 2nd request is refused when it is entered', 'Offered: VH-023 from 13:00 to 14:30, or VH-020 before 12:00'],
        atelier: ['VH-020 is at the workshop from 15:30 to 19:00', 'A workshop visit blocks the calendar', 'Offered: VH-023, free from 16:00 to 18:00'],
      },
      line1: 'One vehicle, one slot, one person: the lock decides.', note: 'Constructed example: people, vehicles and hours invented.',
    },
    remise: {
      title: 'The handover before departure', ts: 44,
      alt: 'The handover of vehicle VH-014 to Driver A, on Tuesday at 07:40, on a phone, even with no network. On the left, the odometer (48 216 km), the fuel gauge (3/4), the drawing of the vehicle seen from above with the four photos (front, rear, left, right), a scratch already noted on the rear left door, and the signature. On the right, the handover list in five items: mileage, gauge, photos of the four sides, damage noted, signature; the count of items done out of 5 and the answer: the vehicle can leave only when all five are done. At the start, 3 items of 5: the damage and the signature are missing, the vehicle cannot leave. Constructed example: vehicle, driver and readings invented.',
      header: 'Tick what is done · VH-014 · constructed example',
      lead: 'The departure is kept as it is; the return will be compared with it.',
      odoTitle: 'Odometer', odo: '48 216 km', odoOff: '— km',
      gaugeTitle: 'Gauge', gauge: '3/4',
      car: 'Top view', sides: ['Front', 'Rear', 'Left', 'Right'], damage: 'Scratch',
      sign: 'Signature · Driver A', signOff: 'To sign',
      listTitle: 'Handover · 07:40',
      items: ['Mileage', 'Fuel gauge', 'Photos of 4 sides', 'Damage noted', 'Signature'],
      details: ['48 216 km', '3/4', '4 photos of 4', '1 scratch noted', 'Driver A'],
      todo: 'to do',
      done: (n) => `${n} / 5`,
      go: 'Can leave: yes', stop: 'Can leave: no',
      offline: 'No network: kept on the phone',
      line1: 'A complete handover, or no departure: it is a setting.', note: 'Constructed example: vehicle, driver and readings invented.',
    },
    atelier: {
      title: 'From maintenance plan to workshop return', ts: 44,
      alt: 'At the top, the maintenance plan of van VH-031, entered by the company for the example: an oil change every 10 000 km or every 12 months, whichever comes first. Since the last one, 8 600 km of 10 000 and 7 months of 12: the kilometres come first, in 1 400 km, under the 1 500 km threshold that creates the request. In the middle, the workshop visit through its four states: requested on 02/04, at the workshop on 06/04, back on 09/04, checked on 09/04; a calendar from 02/04 to 10/04 counts 3 days off the road, from 06/04 to 09/04. At the bottom, the month of April: four workshop visits, VH-014 5 days, VH-031 3 days, VH-036 2 days, VH-020 1 day, that is 11 days off the road. Constructed example: vehicles, plan, dates and durations invented.',
      header: 'One van, one plan, one workshop visit · constructed example',
      lead: 'The plan opens the request; each state is dated; downtime counts in days.',
      planTitle: 'Maintenance plan · VH-031 · oil change',
      km: ['By kilometre', '8 600 / 10 000 km', '1 400 km left'],
      date: ['By date', '7 / 12 months', '5 months left'],
      first: 'Whichever comes first: kilometres · request created',
      visitTitle: 'The workshop visit, by its states',
      states: [['Requested', '02/04'], ['At workshop', '06/04'], ['Back', '09/04'], ['Checked', '09/04']],
      down: 'Off the road: 3 days',
      monthTitle: 'April · 4 visits · 11 days off the road',
      day: (n) => `${n} day${n > 1 ? 's' : ''}`,
      line1: 'Every day off the road is counted, vehicle by vehicle.', note: 'Constructed example: vehicles, plan, dates and durations invented.',
    },
    usage: {
      title: 'The days used, and the cars asleep', ts: 44,
      alt: 'Ten vehicles constructed for the example, VH-011 to VH-042, over the 22 working days of April. Each square is a day: filled if the vehicle was used (a handover or a booking that day), hatched if it was at the workshop, empty otherwise. On the right, the days used out of the days available: VH-011 19 of 22, VH-014 15 of 17, VH-020 21 of 21, VH-023 17 of 22, VH-027 2 of 22, VH-031 16 of 19, VH-033 0 of 22, VH-036 18 of 20, VH-040 1 of 22, VH-042 20 of 22. Three vehicles were used fewer than 4 days, the threshold chosen by the company: VH-027, VH-033 and VH-040. At the bottom, the counts: 129 days used out of 209 days available, 11 workshop days, 3 vehicles rarely used. Constructed example: vehicles and days invented.',
      header: 'April · 22 working days · constructed example',
      lead: 'A day used is a handover or a booking on that day.',
      gridTitle: 'Days used out of days available',
      legend: ['used', 'workshop', 'not used'],
      ratio: (u, a) => `${u} / ${a}`,
      idleTag: 'rarely used',
      sumTitle: 'The month, in counts',
      sums: [['129 / 209', 'used / available'], ['11', 'workshop days'], ['3', 'vehicles under 4 days']],
      ask: 'Reassign, pool or take out of the fleet? The manager decides.',
      line1: 'A car asleep shows in one month, not in one year.', note: 'Constructed example: vehicles and days invented; the threshold is set.',
    },
  },
  ar: {
    cover: { eyebrow: `حظيرة السيارات · الجزائر · ${iso(2027)}`, title: ['برنامج تسيير', 'حظيرة السيارات'], titleSize: 56, subtitle: ['بطاقة المركبة، والتواريخ التي تُراقَب، والتخصيصات،', 'والحجوزات، ومحضر التسليم، والصيانة، في مكان واحد'], park: 'الحظيرة اليوم', workshop: `في الورشة: ${iso(2)}`, watch: 'للمراقبة', lines: [[`${iso('VH-014')} · طفاية الحريق`, `اليوم ${iso('−5')}`, 'late'], [`${iso('VH-036')} · شارة الموقع`, `اليوم ${iso('+8')}`, 'soon'], [`${iso('VH-011')} · التأمين`, `اليوم ${iso('+12')}`, 'soon']] },
    echeances: {
      title: 'اثنا عشر تاريخاً، وخطّ يتقدّم', ts: 44, ...ar,
      alt: `ست مركبات مركّبة للمثال، من ${iso('VH-011')} إلى ${iso('VH-036')}، وعنصران مؤرَّخان لكل مركبة، أي اثنا عشر عنصراً: التأمين، والمراقبة التقنية، وطفاية الحريق، وشارة الموقع، وبطاقة الوقود. يُظهر كل سطر المركبة، والعنصر، وتاريخه على محور معدود بالأيام ابتداءً من اليوم (من خمسة أيام مضت إلى ${iso(160)} يوماً قادمة)، وحالته. يعلّم خط ذهبي اليوم المعروض، وشريط ذهبي الأيام الثلاثين التي تليه. اليوم: العناصر الصالحة ${iso(8)}، والتي يحلّ تاريخها خلال ${iso(30)} يوماً ${iso(3)} (شارة موقع ${iso('VH-036')} بعد ${iso(8)} أيام، وتأمين ${iso('VH-011')} بعد ${iso(12)} يوماً، وتأمين ${iso('VH-031')} بعد ${iso(20)} يوماً)، والتي فات تاريخها ${iso(1)} (طفاية حريق ${iso('VH-014')} منذ ${iso(5)} أيام). وبتقديم اليوم المعروض إلى ${iso(120)} يوماً، دون تجديد أي تاريخ، يرتفع عدد التواريخ الفائتة إلى ${iso(10)}. وفي الأسفل، الأعداد الثلاثة. مثال مركّب: المركبات والعناصر والتواريخ مخترَعة؛ وقائمة العناصر وتواريخها تُدخلها المؤسسة.`,
      header: 'قدّموا اليوم المعروض · مثال مركّب',
      lead: 'كل عنصر تاريخ مع تذكير؛ والمؤسسة تختار القائمة.',
      boardTitle: 'ست مركبات، وعنصران مؤرَّخان لكل منها', view: (v) => (v ? `العرض: اليوم ${iso('+' + v)}` : 'العرض: اليوم'),
      cols: ['المركبة', 'العنصر المؤرَّخ', 'التاريخ', 'الحالة'],
      axis: ['اليوم', iso('+60'), iso('+120')],
      st: { ok: 'صالح', soon: `خلال ${iso(30)} يوماً`, late: 'فات التاريخ' },
      counts: ['صالحة', `خلال ${iso(30)} يوماً`, 'فات تاريخها'],
      line1: 'البرنامج لا يقرّر القائمة: إنه يراقب التواريخ.', note: 'مثال مركّب: المركبات والعناصر والتواريخ مخترَعة.',
    },
    reservation: {
      title: 'سيارة مشتركة واحدة، وفترة واحدة', ts: 44,
      alt: `تقويم يوم الثلاثاء ${iso('14/04')}، من ${iso('07:00')} إلى ${iso('19:00')}، لمركبتين للاستعمال المشترك مركّبتين للمثال: ${iso('VH-020')}، محجوزة للعون ج. من ${iso('12:00')} إلى ${iso('15:00')}، وفي الورشة من ${iso('15:30')} إلى ${iso('19:00')}؛ و${iso('VH-023')}، محجوزة للعون هـ. من ${iso('08:00')} إلى ${iso('11:00')}. وبين العمودين، الطلب. وعلى اليسار، شاشة الهاتف بالطلب وجواب القفل. ثلاث حالات للاختيار: يطلب العون أ. ${iso('VH-020')} من ${iso('08:00')} إلى ${iso('11:30')}، والفترة شاغرة فتُحجز؛ ويطلب العون د. ${iso('VH-020')} من ${iso('13:00')} إلى ${iso('14:30')}، والفترة تتداخل مع فترة العون ج.، فيُرفض الطلب وتُقترح ${iso('VH-023')}؛ ويطلب العون أ. ${iso('VH-020')} من ${iso('16:00')} إلى ${iso('18:00')}، أثناء دخول الورشة، فيُرفض الطلب وتُقترح ${iso('VH-023')}. وفي الأسفل، ما يقوله القفل. مثال مركّب: الأشخاص والمركبات والساعات مخترَعة.`,
      header: `اختاروا طلباً · الثلاثاء ${iso('14/04')} · مثال مركّب`,
      lead: { libre: 'صباح شاغر: يصير الطلب حجزاً مقفَلاً.', double: 'الفترة نفسها مطلوبة مرتين: القفل يرفض الطلب الثاني.', atelier: 'المركبة في الورشة: والتقويم يعرف ذلك مسبقاً.' },
      agendaTitle: `الثلاثاء ${iso('14/04')} · مركبات المقرّ`,
      cols: [iso('VH-020'), 'الطلب', iso('VH-023')],
      hours: ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00'].map(iso),
      who: { A: 'العون أ.', C: 'العون ج.', D: 'العون د.', E: 'العون هـ.', W: 'الورشة' },
      phoneTitle: 'حجز مركبة', proposed: 'مقترَحة',
      fields: ['السائق', 'المركبة', 'من', 'إلى'],
      answer: { libre: 'محجوزة', double: 'مرفوض: محجوزة', atelier: 'مرفوض: الورشة' },
      next: { libre: ['مقفَلة باسم', 'العون أ.'], double: [`المقترح: ${iso('VH-023')}`, iso('13:00 → 14:30')], atelier: [`المقترح: ${iso('VH-023')}`, iso('16:00 → 18:00')] },
      verdictTitle: 'ما يقوله القفل',
      lines: {
        libre: [`فترة شاغرة: محجوزة للعون أ.، من ${iso('08:00')} إلى ${iso('11:30')}`, 'الفترة مقفَلة: لا يستطيع أحد غيره أخذها', 'يتلقّى العون أ. التأكيد على هاتفه'],
        double: [`محجوزة من قبل للعون ج.، من ${iso('12:00')} إلى ${iso('15:00')}`, 'يُرفض الطلب الثاني لحظة إدخاله', `المقترح: ${iso('VH-023')} من ${iso('13:00')} إلى ${iso('14:30')}، أو ${iso('VH-020')} قبل ${iso('12:00')}`],
        atelier: [`${iso('VH-020')} في الورشة من ${iso('15:30')} إلى ${iso('19:00')}`, 'دخول الورشة يقفل التقويم', `المقترح: ${iso('VH-023')}، شاغرة من ${iso('16:00')} إلى ${iso('18:00')}`],
      },
      line1: 'مركبة واحدة، وفترة واحدة، وشخص واحد: والقفل يحسم.', note: 'مثال مركّب: الأشخاص والمركبات والساعات مخترَعة.',
    },
    remise: {
      title: 'محضر التسليم قبل الانطلاق', ts: 44,
      alt: `تسليم المركبة ${iso('VH-014')} إلى السائق أ.، يوم الثلاثاء على ${iso('07:40')}، على هاتف، حتى دون شبكة. على اليمين، العدّاد (${iso('48 216')} كلم)، ومؤشر الوقود (${iso('3/4')})، ورسم المركبة من الأعلى بالصور الأربع (الأمام، والخلف، واليسار، واليمين)، وخدش مسجَّل من قبل على الباب الخلفي الأيسر، والتوقيع. وعلى اليسار، قائمة التسليم في خمسة عناصر: عدد الكيلومترات، ومؤشر الوقود، وصور الجوانب الأربعة، والأضرار المسجَّلة، والتوقيع؛ وعدد العناصر المنجزة من ${iso(5)}، والجواب: لا تنطلق المركبة إلا حين تُنجز العناصر الخمسة. في البداية، ${iso(3)} من ${iso(5)}: تنقص الأضرار والتوقيع، ولا يمكن أن تنطلق المركبة. مثال مركّب: المركبة والسائق والقراءات مخترَعة.`,
      header: `أشّروا ما أُنجز · ${iso('VH-014')} · مثال مركّب`,
      lead: 'تُحفظ حالة الانطلاق كما هي؛ وستُقارَن العودة بها.',
      odoTitle: 'العدّاد', odo: `${iso('48 216')} كلم`, odoOff: 'كلم: —',
      gaugeTitle: 'مؤشر الوقود', gauge: iso('3/4'),
      car: 'منظر من الأعلى', sides: ['الأمام', 'الخلف', 'اليسار', 'اليمين'], damage: 'خدش',
      sign: 'التوقيع · السائق أ.', signOff: 'للتوقيع',
      listTitle: `محضر التسليم · ${iso('07:40')}`,
      items: ['عدد الكيلومترات', 'مؤشر الوقود', 'صور الجوانب الأربعة', 'الأضرار مسجَّلة', 'التوقيع'],
      details: [`${iso('48 216')} كلم`, iso('3/4'), `الصور: ${iso(4)} من ${iso(4)}`, 'خدش واحد مسجَّل', 'السائق أ.'],
      todo: 'لم يُنجز',
      done: (n) => `${iso(n)} من ${iso(5)}`,
      go: 'الانطلاق: نعم', stop: 'الانطلاق: لا',
      offline: 'دون شبكة: محفوظ على الهاتف',
      line1: 'محضر كامل، أو لا انطلاق: إنه إعداد تختاره المؤسسة.', note: 'مثال مركّب: المركبة والسائق والقراءات مخترَعة.',
    },
    atelier: {
      title: 'من خطة الصيانة إلى العودة من الورشة', ts: 44,
      alt: `في الأعلى، خطة صيانة الشاحنة الصغيرة ${iso('VH-031')}، أدخلتها المؤسسة للمثال: تغيير الزيت كل ${iso('10 000')} كلم أو كل ${iso(12)} شهراً، أيّهما يحلّ أولاً. ومنذ آخر تغيير، ${iso('8 600')} كلم من ${iso('10 000')}، و${iso(7)} أشهر من ${iso(12)}: الكيلومترات تحلّ أولاً، بعد ${iso('1 400')} كلم، تحت عتبة ${iso('1 500')} كلم التي تُنشئ الطلب. وفي الوسط، دخول الورشة بحالاته الأربع: مطلوب يوم ${iso('02/04')}، وفي الورشة يوم ${iso('06/04')}، وعائدة يوم ${iso('09/04')}، ومراقَبة يوم ${iso('09/04')}؛ ويعدّ تقويم من ${iso('02/04')} إلى ${iso('10/04')} ثلاثة أيام توقّف، من ${iso('06/04')} إلى ${iso('09/04')}. وفي الأسفل، شهر أفريل: أربع مرّات دخول إلى الورشة، ${iso('VH-014')} خمسة أيام، و${iso('VH-031')} ثلاثة أيام، و${iso('VH-036')} يومان، و${iso('VH-020')} يوم واحد، أي ${iso(11)} يوماً من التوقّف. مثال مركّب: المركبات والخطة والتواريخ والمدد مخترَعة.`,
      header: `شاحنة صغيرة، وخطة، ودخول إلى الورشة · مثال مركّب`,
      lead: 'الخطة تُنشئ الطلب؛ ولكل حالة تاريخ؛ والتوقّف يُعدّ بالأيام.',
      planTitle: `خطة الصيانة · ${iso('VH-031')} · تغيير الزيت`,
      km: ['بالكيلومتر', `${iso('8 600 / 10 000')} كلم`, `الباقي: ${iso('1 400')} كلم`],
      date: ['بالتاريخ', `الأشهر: ${iso('7 / 12')}`, `الباقي: ${iso(5)} أشهر`],
      first: 'أيّهما يحلّ أولاً: الكيلومتر · أُنشئ الطلب',
      visitTitle: 'دخول الورشة، بحالاته',
      states: [['مطلوب', iso('02/04')], ['في الورشة', iso('06/04')], ['عائدة', iso('09/04')], ['مراقَبة', iso('09/04')]],
      down: `التوقّف: ${iso(3)} أيام`,
      monthTitle: `أفريل · مرّات الدخول: ${iso(4)} · أيام التوقّف: ${iso(11)}`,
      day: (n) => (n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : `${iso(n)} أيام`),
      line1: 'كل يوم توقّف معدود، مركبةً بمركبة.', note: 'مثال مركّب: المركبات والخطة والتواريخ والمدد مخترَعة.',
    },
    usage: {
      title: 'الأيام المستعمَلة، والمركبات النائمة', ts: 44,
      alt: `عشر مركبات مركّبة للمثال، من ${iso('VH-011')} إلى ${iso('VH-042')}، على أيام العمل الاثنين والعشرين من شهر أفريل. كل خانة يوم: ممتلئة إن استُعملت المركبة (محضر تسليم أو حجز في ذلك اليوم)، ومخطَّطة إن كانت في الورشة، وفارغة في غير ذلك. وعلى اليسار، الأيام المستعمَلة من الأيام المتاحة: ${iso('VH-011')} ${iso('19 / 22')}، و${iso('VH-014')} ${iso('15 / 17')}، و${iso('VH-020')} ${iso('21 / 21')}، و${iso('VH-023')} ${iso('17 / 22')}، و${iso('VH-027')} ${iso('2 / 22')}، و${iso('VH-031')} ${iso('16 / 19')}، و${iso('VH-033')} ${iso('0 / 22')}، و${iso('VH-036')} ${iso('18 / 20')}، و${iso('VH-040')} ${iso('1 / 22')}، و${iso('VH-042')} ${iso('20 / 22')}. ثلاث مركبات استُعملت أقل من أربعة أيام، وهي العتبة التي اختارتها المؤسسة: ${iso('VH-027')} و${iso('VH-033')} و${iso('VH-040')}. وفي الأسفل، الأعداد: الأيام المستعمَلة ${iso(129)} من الأيام المتاحة ${iso(209)}، و${iso(11)} يوماً في الورشة، وثلاث مركبات قليلة الاستعمال. مثال مركّب: المركبات والأيام مخترَعة.`,
      header: `أفريل · أيام العمل: ${iso(22)} · مثال مركّب`,
      lead: 'اليوم المستعمَل هو محضر تسليم أو حجز في ذلك اليوم.',
      gridTitle: 'الأيام المستعمَلة من الأيام المتاحة',
      legend: ['مستعمَل', 'الورشة', 'غير مستعمَل'],
      ratio: (u, a) => iso(`${u} / ${a}`),
      idleTag: 'قليلة الاستعمال',
      sumTitle: 'الشهر، بالأعداد',
      sums: [[iso('129 / 209'), 'المستعمَلة من المتاحة'], [iso(11), 'أيام في الورشة'], [iso(3), `مركبات تحت ${iso(4)} أيام`]],
      ask: 'إعادة تخصيص، أو ضمّ إلى المشترَك، أو إخراج من الحظيرة؟ المسؤول يقرّر.',
      line1: 'المركبة النائمة تظهر في شهر، لا في سنة.', note: 'مثال مركّب: المركبات والأيام مخترَعة؛ والعتبة إعداد.',
    },
  },
};
