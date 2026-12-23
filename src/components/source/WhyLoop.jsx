// A figure the reader drives, shown in the "why Symloop" section of the company lists: the
// two-week loop Symloop works in. The slider moves a project forward day by day; the mark goes
// round the loop and the readout says what the client holds at that point. Only approved facts:
// a written scope before starting, a demo every two weeks, code and accounts in the client's name.
// The twelve weeks are a constructed example and say nothing about how long a project takes.
import { useState } from 'react';

const GOLD = '#E9CD86';
// the loop: starts and ends at "demo", so one turn = two weeks = one demo
const R = 105; const X0 = 160; const X1 = 640; const YT = 60; const YB = 270; const CY = 165;
const LINE = X1 - X0; const ARC = Math.PI * R; const LEN = 2 * LINE + 2 * ARC;
const D = `M${X1} ${YB} H${X0} A${R} ${R} 0 0 1 ${X0} ${YT} H${X1} A${R} ${R} 0 0 1 ${X1} ${YB} Z`;
const at = (f) => {
  let s = (f % 1) * LEN;
  if (s <= LINE) return [X1 - s, YB]; s -= LINE;
  if (s <= ARC) { const a = Math.PI / 2 + s / R; return [X0 + R * Math.cos(a), CY + R * Math.sin(a)]; } s -= ARC;
  if (s <= LINE) return [X0 + s, YT]; s -= LINE;
  const a = -Math.PI / 2 + s / R; return [X1 + R * Math.cos(a), CY + R * Math.sin(a)];
};
const STOPS = [0, LINE / LEN, (LINE + ARC) / LEN, (2 * LINE + ARC) / LEN]; // demo, feedback, plan, build
const POS = [[X1, YB, 'middle', 34], [X0, YB, 'middle', 34], [X0, YT, 'middle', -20], [X1, YT, 'middle', -20]];

const T = {
  fr: {
    title: 'Faites avancer un projet : ce que vous avez en main, semaine après semaine',
    slider: 'Avancez dans le projet', week: (w) => `Semaine ${w}`,
    stops: ['Démonstration', 'Vos retours', 'Ce qu’on fait ensuite', 'Développement'],
    day0: 'Avant de commencer : le périmètre est écrit et vous l’avez reçu. Le dépôt de code et les comptes sont ouverts à votre nom.',
    seen: (n) => (n === 0 ? 'Aucune démonstration encore : la première a lieu à la fin de la semaine 2.' : n === 1 ? 'Vous avez vu 1 démonstration du produit en fonctionnement.' : `Vous avez vu ${n} démonstrations du produit en fonctionnement.`),
    next: (d) => (d === 0 ? 'Aujourd’hui : démonstration. Vos retours décident des deux semaines suivantes.' : d === 1 ? 'Prochaine démonstration : demain.' : `Prochaine démonstration : dans ${d} jours.`),
    own: 'Depuis le premier jour, le code arrive dans votre dépôt, à votre nom.',
    note: 'Exemple construit : les douze premières semaines d’un projet, sans dire combien de temps dure le vôtre. Le rythme, lui, est réel : une démonstration toutes les deux semaines.',
  },
  en: {
    title: 'Move a project forward: what you hold in your hands, week after week',
    slider: 'Move through the project', week: (w) => `Week ${w}`,
    stops: ['Demo', 'Your feedback', 'What we do next', 'Development'],
    day0: 'Before starting: the scope is written and you have received it. The code repository and the accounts are opened in your name.',
    seen: (n) => (n === 0 ? 'No demo yet: the first one takes place at the end of week 2.' : n === 1 ? 'You have seen 1 demo of the product working.' : `You have seen ${n} demos of the product working.`),
    next: (d) => (d === 0 ? 'Today: demo. Your feedback decides the next two weeks.' : d === 1 ? 'Next demo: tomorrow.' : `Next demo: in ${d} days.`),
    own: 'Since the first day, the code lands in your repository, in your name.',
    note: 'Constructed example: the first twelve weeks of a project, saying nothing about how long yours takes. The rhythm is real: a demo every two weeks.',
  },
  ar: {
    title: 'حرّك المشروع إلى الأمام: ما الذي بين يديك، أسبوعاً بعد أسبوع',
    slider: 'تقدّم في المشروع', week: (w) => `الأسبوع ${w}`,
    stops: ['العرض', 'ملاحظاتك', 'ما نفعله بعد ذلك', 'التطوير'],
    day0: 'قبل البدء: نطاق العمل مكتوب وقد استلمته. مستودع الكود والحسابات مفتوحة باسمك.',
    seen: (n) => (n === 0 ? 'لا عرض بعد: أول عرض يكون في نهاية الأسبوع 2.' : n === 1 ? 'شاهدت عرضاً واحداً للمنتَج وهو يعمل.' : `شاهدت ${n} عروض للمنتَج وهو يعمل.`),
    next: (d) => (d === 0 ? 'اليوم: عرض. ملاحظاتك تحدّد عمل الأسبوعين المواليين.' : d === 1 ? 'العرض القادم: غداً.' : `العرض القادم: بعد ${d} أيام.`),
    own: 'منذ اليوم الأول، يصل الكود إلى مستودعك، باسمك.',
    note: 'مثال مركّب: الأسابيع الاثنا عشر الأولى من مشروع، دون أن يقول كم يدوم مشروعك. أما الوتيرة فحقيقية: عرض كل أسبوعين.',
  },
};

export default function WhyLoop({ locale = 'fr' }) {
  const t = T[locale] || T.fr; const rtl = locale === 'ar';
  const [day, setDay] = useState(24);
  const f = (day % 14) / 14; const turn = day > 0 && day % 14 === 0; const [x, y] = at(turn ? 0 : f);
  const demos = Math.floor(day / 14); const toNext = turn ? 0 : 14 - (day % 14); const week = Math.ceil(day / 7);
  let k = 0; STOPS.forEach((s, i) => { if (f >= s - 0.001) k = i; }); if (turn) k = 0;
  const done = turn ? 1 : f;
  const text = day === 0 ? [t.day0] : [t.seen(demos), t.next(toNext), t.own];
  return (
    <figure style={{ margin: '26px 0 6px', padding: '22px 22px 18px', border: '1px solid rgba(255,255,255,.14)', borderRadius: 10, background: 'rgba(0,0,0,.22)' }}>
      <figcaption style={{ fontSize: 17, fontWeight: 500, color: '#fff', margin: '0 0 14px' }}>{t.title}</figcaption>
      <div dir="ltr" data-day={day} role="img" aria-label={t.title}>
        <svg viewBox="-70 0 940 330" style={{ width: '100%', height: 'auto', maxWidth: 760, display: 'block', margin: '0 auto', overflow: 'visible' }}>
          <path d={D} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="1.5" />
          <path d={D} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray={`${done} 1`} style={{ transition: 'stroke-dasharray .25s linear' }} />
          {POS.map(([px, py, anchor, dy], i) => (
            <g key={i}>
              <circle cx={px} cy={py} r="8" fill={i === k ? GOLD : '#0b0b0b'} stroke={i === k ? GOLD : 'rgba(255,255,255,.55)'} strokeWidth="1.5" style={{ transition: 'fill .25s, stroke .25s' }} />
              <text x={px} y={py + dy} textAnchor={anchor} fontSize="20" fill={i === k ? '#fff' : 'rgba(255,255,255,.62)'} style={{ transition: 'fill .25s' }}>{t.stops[i]}</text>
            </g>
          ))}
          <circle cx={x} cy={y} r="11" fill="#fff" style={{ transition: 'cx .25s linear, cy .25s linear' }} />
          <text x="400" y="150" textAnchor="middle" fontSize="54" fill="#fff" fontFamily="Georgia, 'Times New Roman', serif">{t.week(week)}</text>
          <text x="400" y="196" textAnchor="middle" fontSize="20" fill={GOLD}>{'● '.repeat(demos).trim()}</text>
        </svg>
      </div>
      <label style={{ display: 'block', margin: '14px 0 0', fontSize: 15, color: 'rgba(255,255,255,.78)' }}>
        {t.slider}
        <input type="range" min="0" max="84" step="1" value={day} onChange={(e) => setDay(Number(e.target.value))} aria-valuetext={t.week(week)} dir={rtl ? 'rtl' : 'ltr'} style={{ display: 'block', width: '100%', margin: '10px 0 0', accentColor: GOLD }} />
      </label>
      <p aria-live="polite" style={{ margin: '14px 0 0', fontSize: 16, lineHeight: 1.65, color: '#fff' }}>{text.join(' ')}</p>
      <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'rgba(255,255,255,.58)' }}>{t.note}</p>
    </figure>
  );
}
