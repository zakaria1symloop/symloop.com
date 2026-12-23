// Words drawn inside the figures of offre.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic, for the post announcing Symloop's end-of-year offer: 25% off all Symloop services, for
// one month, from 23 December 2026 to 23 January 2027 (decided by the owner on 23 December 2026).
// The only number about money anywhere is "25 %". No price, no amount, no other percentage, no other condition.
//
// The calendar figure: one position per day, from 23 December 2026 (index 0) to 31 January 2027 (index 39).
// December has 31 days: 23 Dec is index 0, 31 Dec index 8, 1 Jan index 9, 23 Jan index 31 (31 days after 23 Dec),
// 31 Jan index 39. The offer runs from index 0 to index 31, both included: 32 calendar days.
// Days left on index i (that day and 23 January included) = 31 - i + 1, so 32 on 23 Dec, 24 on 31 Dec, 23 on 1 Jan,
// 1 on 23 Jan; after 23 January the offer has ended.
const iso = (x) => '⁦' + x + '⁩';

export const DAYS = [
  ...Array.from({ length: 9 }, (_, k) => ({ d: 23 + k, m: 12, y: 2026 })),
  ...Array.from({ length: 31 }, (_, k) => ({ d: 1 + k, m: 1, y: 2027 })),
];
export const V_MIN = 0;
export const V_MAX = DAYS.length - 1; // 39
export const V_DEF = 0; // 23 December 2026, the day the offer starts
export const END = DAYS.findIndex((x) => x.m === 1 && x.d === 23); // 31
export const NEW_YEAR = DAYS.findIndex((x) => x.m === 1 && x.d === 1); // 9
export const left = (i) => (i <= END ? END - i + 1 : 0);

const frDay = (d) => (d === 1 ? '1er' : String(d));
const frShort = ({ d, m }) => `${frDay(d)} ${m === 12 ? 'déc.' : 'janv.'}`;
const frFull = ({ d, m, y }) => `${frDay(d)} ${m === 12 ? 'décembre' : 'janvier'} ${y}`;
const enShort = ({ d, m }) => `${d} ${m === 12 ? 'Dec' : 'Jan'}`;
const enFull = ({ d, m, y }) => `${d} ${m === 12 ? 'December' : 'January'} ${y}`;
const arShort = ({ d, m }) => `${iso(d)} ${m === 12 ? 'ديسمبر' : 'جانفي'}`;
const arFull = ({ d, m, y }) => `${iso(d)} ${m === 12 ? 'ديسمبر' : 'جانفي'} ${iso(y)}`;
// Arabic: 2 -> dual, 3 to 10 -> plural, 11 and more -> singular accusative
const arLeft = (n) => (n === 2 ? 'يبقى يومان' : n <= 10 ? `تبقى ${iso(n)} أيام` : `يبقى ${iso(n)} يوماً`);

export const CONTROLS = {
  fr: {
    calendrier: { label: 'Le jour où vous nous écrivez', format: (i) => `${frShort(DAYS[i])} ${DAYS[i].y}`,
      say(i) {
        const day = frFull(DAYS[i]); const n = left(i);
        if (i < END) return `Vous écrivez à Symloop le ${day} : il reste ${n} jours pour utiliser l’offre, ce jour et le 23 janvier 2027 compris. Ce que la réduction de 25 % couvre pour votre projet est écrit dans le périmètre que vous recevez avant de commencer.`;
        if (i === END) return 'Vous écrivez à Symloop le 23 janvier 2027 : c’est le dernier jour de l’offre. Ce que la réduction de 25 % couvre pour votre projet est écrit dans le périmètre que vous recevez avant de commencer.';
        return `Vous écrivez à Symloop le ${day} : l’offre est terminée. Elle a couru du 23 décembre 2026 au 23 janvier 2027.`;
      } },
  },
  en: {
    calendrier: { label: 'The day you write to us', format: (i) => `${enShort(DAYS[i])} ${DAYS[i].y}`,
      say(i) {
        const day = enFull(DAYS[i]); const n = left(i);
        if (i < END) return `You write to Symloop on ${day}: ${n} days are left to use the offer, that day and 23 January 2027 included. What the 25% reduction covers for your project is written in the scope you receive before anything starts.`;
        if (i === END) return 'You write to Symloop on 23 January 2027: it is the last day of the offer. What the 25% reduction covers for your project is written in the scope you receive before anything starts.';
        return `You write to Symloop on ${day}: the offer has ended. It ran from 23 December 2026 to 23 January 2027.`;
      } },
  },
  ar: {
    calendrier: { label: 'اليوم الذي تكتبون فيه إلينا', format: (i) => arFull(DAYS[i]),
      say(i) {
        const day = arFull(DAYS[i]); const n = left(i);
        if (i < END) return `تكتبون إلى ${iso('Symloop')} يوم ${day}: ${arLeft(n)} للاستفادة من العرض، مع احتساب هذا اليوم ويوم ${iso(23)} جانفي ${iso(2027)}. وما يشمله تخفيض ${iso('25%')} في مشروعكم مكتوب في نطاق العمل الذي تستلمونه قبل البدء.`;
        if (i === END) return `تكتبون إلى ${iso('Symloop')} يوم ${iso(23)} جانفي ${iso(2027)}: إنه آخر يوم في العرض. وما يشمله تخفيض ${iso('25%')} في مشروعكم مكتوب في نطاق العمل الذي تستلمونه قبل البدء.`;
        return `تكتبون إلى ${iso('Symloop')} يوم ${day}: لقد انتهى العرض. فقد امتدّ من ${iso(23)} ديسمبر ${iso(2026)} إلى ${iso(23)} جانفي ${iso(2027)}.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: {
      eyebrow: 'Offre Symloop · fin d’année 2026', big: '−25 %',
      title: ['sur tous nos services,', 'pendant un mois'], sub: 'Logiciels, applications, plateformes web, SaaS, IA',
      from: '23 décembre 2026', to: '23 janvier 2027', fromSub: 'début de l’offre', toSub: 'dernier jour',
      services: 'Logiciels · Applications iOS et Android · Plateformes web · SaaS · IA',
      alt: 'Offre Symloop de fin d’année : −25 % sur tous nos services, pendant un mois, du 23 décembre 2026 au 23 janvier 2027. Une ligne de 32 jours relie les deux dates. Services concernés : logiciels, applications iOS et Android, plateformes web, SaaS et IA.',
    },
    calendrier: {
      title: 'Le jour où vous nous écrivez', ts: 44,
      alt: 'Une ligne de 40 jours, du 23 décembre 2026 au 31 janvier 2027, avec décembre et janvier au-dessus. Les jours du 23 décembre 2026 au 23 janvier 2027 sont en or : c’est la période de l’offre Symloop, −25 % sur tous ses services. Les jours du 24 au 31 janvier sont en gris : l’offre est terminée. Un repère marque le jour choisi. En dessous, le nombre de jours qui restent pour utiliser l’offre, ce jour et le 23 janvier compris : 32 le 23 décembre, 24 le 31 décembre, 23 le 1er janvier, 1 le 23 janvier ; après le 23 janvier, l’offre est terminée.',
      header: 'Choisissez un jour · du 23 décembre 2026 au 31 janvier 2027',
      lead: 'L’offre court du 23 décembre 2026 au 23 janvier 2027 inclus.',
      lineTitle: 'Un point par jour',
      months: ['décembre', 'janvier'],
      start: '23 déc. 2026', end: '31 janv. 2027', last: '23 janv. · dernier jour',
      short: (x) => frShort(x),
      leftLabel: 'jours pour utiliser l’offre', leftSub: 'ce jour et le 23 janvier compris',
      lastLabel: 'dernier jour de l’offre', lastSub: 'le 23 janvier 2027',
      endLabel: 'l’offre est terminée', endSub: 'elle a pris fin le 23 janvier 2027',
      line1: '−25 % sur tous les services de Symloop, jusqu’au 23 janvier 2027.', note: 'Ce que couvre la réduction pour votre projet est écrit dans le périmètre.',
    },
    recevez: {
      title: 'Ce que vous recevez, avec ou sans l’offre', ts: 44,
      alt: 'Trois panneaux qui apparaissent l’un après l’autre. 1 : une feuille intitulée Périmètre, dont les lignes s’écrivent, puis un cachet doré : un périmètre écrit, avant de commencer. 2 : un écran où s’affiche le logiciel, et sous lui une ligne de points qui s’allument un par un : une démonstration toutes les deux semaines. 3 : un dossier de code avec une étiquette Votre entreprise : le code et les comptes au nom de votre entreprise. En bas : Symloop, Alger et Sétif, plus de 100 projets livrés, 5,0 sur Clutch.',
      header: 'Trois choses qui ne changent pas · chaque projet Symloop',
      lead: 'La réduction ne change pas la façon de travailler.',
      doc: 'Périmètre', screen: 'Démo', tag: 'Votre entreprise',
      items: [
        ['Un périmètre écrit', 'avant de commencer : ce qui sera construit'],
        ['Une démonstration', 'toutes les deux semaines, sur un logiciel qui marche'],
        ['Le code à votre nom', 'le code et les comptes, au nom de votre entreprise'],
      ],
      line1: 'Alger et Sétif · plus de 100 projets livrés · 5,0 sur Clutch', note: 'Ces trois points valent pour chaque projet, pendant l’offre comme après.',
    },
  },
  en: {
    cover: {
      eyebrow: 'Symloop offer · end of 2026', big: '−25%',
      title: ['off all our services,', 'for one month'], sub: 'Software, apps, web platforms, SaaS, AI',
      from: '23 December 2026', to: '23 January 2027', fromSub: 'start of the offer', toSub: 'last day',
      services: 'Software · iOS and Android apps · Web platforms · SaaS · AI',
      alt: 'Symloop end-of-year offer: 25% off all our services, for one month, from 23 December 2026 to 23 January 2027. A line of 32 days joins the two dates. Services covered: software, iOS and Android apps, web platforms, SaaS and AI.',
    },
    calendrier: {
      title: 'The day you write to us', ts: 44,
      alt: 'A line of 40 days, from 23 December 2026 to 31 January 2027, with December and January above it. The days from 23 December 2026 to 23 January 2027 are gold: that is the period of the Symloop offer, 25% off all its services. The days from 24 to 31 January are grey: the offer has ended. A marker shows the chosen day. Below, the number of days left to use the offer, that day and 23 January included: 32 on 23 December, 24 on 31 December, 23 on 1 January, 1 on 23 January; after 23 January, the offer has ended.',
      header: 'Choose a day · from 23 December 2026 to 31 January 2027',
      lead: 'The offer runs from 23 December 2026 to 23 January 2027 included.',
      lineTitle: 'One dot per day',
      months: ['December', 'January'],
      start: '23 Dec 2026', end: '31 Jan 2027', last: '23 Jan · last day',
      short: (x) => enShort(x),
      leftLabel: 'days left to use the offer', leftSub: 'that day and 23 January included',
      lastLabel: 'last day of the offer', lastSub: '23 January 2027',
      endLabel: 'the offer has ended', endSub: 'it ended on 23 January 2027',
      line1: '25% off all Symloop services, until 23 January 2027.', note: 'What the reduction covers for your project is written in the scope.',
    },
    recevez: {
      title: 'What you receive, with or without the offer', ts: 44,
      alt: 'Three panels that appear one after the other. 1: a sheet titled Scope, whose lines are written, then a gold seal: a written scope, before starting. 2: a screen showing the software, and below it a line of dots that light up one by one: a demo every two weeks. 3: a code folder with a label Your company: the code and the accounts in your company’s name. At the bottom: Symloop, Algiers and Sétif, more than 100 projects delivered, 5.0 on Clutch.',
      header: 'Three things that do not change · every Symloop project',
      lead: 'The reduction does not change the way of working.',
      doc: 'Scope', screen: 'Demo', tag: 'Your company',
      items: [
        ['A written scope', 'before starting: what will be built'],
        ['A demo', 'every two weeks, on software that works'],
        ['Code in your name', 'the code and the accounts, in your company’s name'],
      ],
      line1: 'Algiers and Sétif · 100+ projects delivered · 5.0 on Clutch', note: 'These three points hold for every project, during the offer and after it.',
    },
  },
  ar: {
    cover: {
      eyebrow: `عرض ${iso('Symloop')} · نهاية سنة ${iso(2026)}`, big: iso('−25%'),
      title: ['على كل خدماتنا،', 'لمدة شهر'], sub: `برمجيات، وتطبيقات، ومنصات ويب، و${iso('SaaS')}، وذكاء اصطناعي`,
      from: `${iso(23)} ديسمبر ${iso(2026)}`, to: `${iso(23)} جانفي ${iso(2027)}`, fromSub: 'بداية العرض', toSub: 'آخر يوم',
      services: `برمجيات · تطبيقات ${iso('iOS')} و${iso('Android')} · منصات ويب · ${iso('SaaS')} · ذكاء اصطناعي`,
      alt: `عرض ${iso('Symloop')} لنهاية السنة: تخفيض ${iso('25%')} على كل خدماتنا، لمدة شهر، من ${iso(23)} ديسمبر ${iso(2026)} إلى ${iso(23)} جانفي ${iso(2027)}. خط من ${iso(32)} يوماً يصل بين التاريخين. الخدمات المعنية: البرمجيات، وتطبيقات ${iso('iOS')} و${iso('Android')}، ومنصات الويب، و${iso('SaaS')}، والذكاء الاصطناعي.`,
    },
    calendrier: {
      title: 'اليوم الذي تكتبون فيه إلينا', ts: 44,
      alt: `خط من ${iso(40)} يوماً، من ${iso(23)} ديسمبر ${iso(2026)} إلى ${iso(31)} جانفي ${iso(2027)}، وفوقه ديسمبر وجانفي. الأيام من ${iso(23)} ديسمبر ${iso(2026)} إلى ${iso(23)} جانفي ${iso(2027)} ذهبية: إنها مدة عرض ${iso('Symloop')}، تخفيض ${iso('25%')} على كل خدماتها. والأيام من ${iso(24)} إلى ${iso(31)} جانفي رمادية: لقد انتهى العرض. وعلامة تشير إلى اليوم المختار. وتحته عدد الأيام المتبقية للاستفادة من العرض، مع احتساب ذلك اليوم ويوم ${iso(23)} جانفي: ${iso(32)} يوم ${iso(23)} ديسمبر، و${iso(24)} يوم ${iso(31)} ديسمبر، و${iso(23)} يوم ${iso(1)} جانفي، ويوم واحد يوم ${iso(23)} جانفي؛ وبعد ${iso(23)} جانفي، يكون العرض قد انتهى.`,
      header: `اختاروا يوماً · من ${iso(23)} ديسمبر ${iso(2026)} إلى ${iso(31)} جانفي ${iso(2027)}`,
      lead: `يمتدّ العرض من ${iso(23)} ديسمبر ${iso(2026)} إلى ${iso(23)} جانفي ${iso(2027)}، واليومان محسوبان.`,
      lineTitle: 'نقطة لكل يوم',
      months: ['ديسمبر', 'جانفي'],
      start: `${iso(23)} ديسمبر ${iso(2026)}`, end: `${iso(31)} جانفي ${iso(2027)}`, last: `${iso(23)} جانفي · آخر يوم`,
      short: (x) => arShort(x),
      leftLabel: 'الأيام المتبقية للاستفادة من العرض', leftSub: `مع احتساب هذا اليوم ويوم ${iso(23)} جانفي`,
      lastLabel: 'آخر يوم في العرض', lastSub: `${iso(23)} جانفي ${iso(2027)}`,
      endLabel: 'لقد انتهى العرض', endSub: `انتهى يوم ${iso(23)} جانفي ${iso(2027)}`,
      line1: `تخفيض ${iso('25%')} على كل خدمات ${iso('Symloop')}، إلى غاية ${iso(23)} جانفي ${iso(2027)}.`, note: 'ما يشمله التخفيض في مشروعكم مكتوب في نطاق العمل.',
    },
    recevez: {
      title: 'ما تستلمونه، مع العرض أو دونه', ts: 44,
      alt: `ثلاث لوحات تظهر الواحدة بعد الأخرى. ${iso(1)}: ورقة عنوانها «النطاق» تُكتب أسطرها، ثم ختم ذهبي: نطاق عمل مكتوب قبل البدء. ${iso(2)}: شاشة يظهر عليها البرنامج، وتحتها خط من النقاط تضيء واحدة بعد أخرى: عرض تجريبي كل أسبوعين. ${iso(3)}: ملف كود عليه بطاقة «مؤسستكم»: الكود والحسابات باسم مؤسستكم. وفي الأسفل: ${iso('Symloop')}، الجزائر العاصمة وسطيف، أكثر من ${iso(100)} مشروع مسلَّم، وتقييم ${iso('5.0')} على ${iso('Clutch')}.`,
      header: `ثلاثة أشياء لا تتغيّر · كل مشروع مع ${iso('Symloop')}`,
      lead: 'التخفيض لا يغيّر طريقة العمل.',
      doc: 'النطاق', screen: 'عرض تجريبي', tag: 'مؤسستكم',
      items: [
        ['نطاق عمل مكتوب', 'قبل البدء: ما سيتم بناؤه، وما لا يدخل فيه'],
        ['عرض تجريبي', 'كل أسبوعين، على برنامج يعمل'],
        ['الكود باسمكم', 'الكود والحسابات، باسم مؤسستكم'],
      ],
      line1: `الجزائر العاصمة وسطيف · أكثر من ${iso(100)} مشروع مسلَّم · ${iso('5.0')} على ${iso('Clutch')}`, note: 'هذه النقاط الثلاث تسري على كل مشروع، أثناء العرض وبعده.',
    },
  },
};
