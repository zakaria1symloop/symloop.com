import { coverArt, boucle, pas, antenne, incidents, mots, boucleControls, pasControls, antenneControls, incidentsControls, motsControls, STRINGS as SS } from './custom/point-de-croix.mjs';
import { span, dec, LO, MSG, VIEW, loop, PI_OPT, WIDE, CELL, pitch, HOURS, RULES, onAir, clock, SA_OPT, INC, seenBy, PL_OPT, SECS, RATE, LEN, room4 } from './custom/point-de-croix-strings.mjs';
export const slug = 'logiciel-affichage-dynamique-algerie-2027-ecrans-magasin-restaurant-entreprise-panneau-led';
// every number of a caption comes from the functions that draw the figure
const N = span(LO.min, LO.max).map(loop); const sep = (l) => (l === 'ar' ? '، ' : l === 'fr' ? ' ; ' : '; ');
const share = (l) => N.map((q) => dec(l, q.pct)).join(sep(l));
const P = (l, f) => PI_OPT.map((k) => f(pitch(k), l)).join(sep(l));
const upto = (i) => seenBy(Object.fromEntries(SA_OPT.map((k, j) => [k, j < i]))).length;
const wins = (r) => HOURS.filter((t) => RULES[onAir(t)].rank === r).length;
const at = (l, k, w) => clock(l, RULES[k][w]);
const room = PL_OPT.map(room4).join(' · '); const secs = PL_OPT.map((k) => SECS[k]).join(' · '); const len = (l) => LEN[l].join(' · ');
const T = {
  fr: {
    boucle: `Figure 1 · Messages de ${MSG} secondes, écran sous les yeux pendant ${VIEW} secondes, passage à un moment quelconque. Part des personnes qui voient un message donné du début à la fin : (${VIEW} − ${MSG}) divisé par la durée de la boucle, au plus 100 %. De ${LO.min} à ${LO.max} messages, en % : ${share('fr')}. Calcul.`,
    mots: `Figure 2 · Notre règle, à essayer sur place : ${RATE} mots par seconde, lus deux fois. Voiture, trottoir, comptoir, salle d’attente : ${secs} secondes, donc ${room} mots. Les trois versions comptent ${len('fr')} mots. Exemple construit.`,
    pas: `Figure 3 · Distance = pas ÷ tangente d’un soixantième de degré. Pour ${PI_OPT.map((k) => dec('fr', Number(k))).join(' ; ')} mm : ${P('fr', (q, l) => `${dec(l, q.m)} m`)}. Points sur ${WIDE} mètres de large : ${P('fr', (q) => q.pts)}. Caractères sur une ligne, à ${CELL} points chacun, notre hypothèse : ${P('fr', (q) => q.chars)}. Calcul approché, la vue varie.`,
    antenne: `Figure 4 · Un écran dans un café inventé, ${Object.keys(RULES).length} règles, ${HOURS.length} moments. L’urgent, de ${at('fr', 'urgent', 'from')} à ${at('fr', 'urgent', 'to')}, l’emporte ${wins(1)} fois, un créneau ${wins(2)} fois, la boucle de base ${wins(3)} fois. Une seule chose à l’écran à chaque moment. Exemple construit.`,
    incidents: `Figure 5 · 24 écrans, 8 lieux, un mois, ${INC.length} incidents dans une liste fixe. Vus par le public, en ajoutant les garde-fous dans l’ordre : ${span(0, 4).map(upto).join(' ; ')}. Exemple construit : tenez cette liste pour vos propres écrans pendant un mois.`,
  },
  en: {
    boucle: `Figure 1 · Messages of ${MSG} seconds, screen in view for ${VIEW} seconds, people passing at any moment. Share of people who see one given message from beginning to end: (${VIEW} − ${MSG}) divided by the length of the loop, 100% at most. From ${LO.min} to ${LO.max} messages, in %: ${share('en')}. Computation.`,
    mots: `Figure 2 · Our rule, to be tried on the spot: ${RATE} words a second, read twice. Car, pavement, counter, waiting room: ${secs} seconds, so ${room} words. The three versions have ${len('en')} words. Constructed example.`,
    pas: `Figure 3 · Distance = pitch ÷ tangent of a sixtieth of a degree. For ${PI_OPT.map(Number).join('; ')} mm: ${P('en', (q, l) => `${dec(l, q.m)} m`)}. Points across ${WIDE} metres: ${P('en', (q) => q.pts)}. Characters on one line, at ${CELL} points each, our assumption: ${P('en', (q) => q.chars)}. Approximate computation, eyesight varies.`,
    antenne: `Figure 4 · One screen in an invented café, ${Object.keys(RULES).length} rules, ${HOURS.length} moments. The urgent message, from ${at('en', 'urgent', 'from')} to ${at('en', 'urgent', 'to')}, wins ${wins(1)} times, a time slot ${wins(2)} times, the base loop ${wins(3)} times. Only one thing on the screen at each moment. Constructed example.`,
    incidents: `Figure 5 · 24 screens, 8 places, one month, ${INC.length} incidents in a fixed list. Seen by the public, adding the safeguards in order: ${span(0, 4).map(upto).join('; ')}. Constructed example: keep this list for your own screens for a month.`,
  },
  ar: {
    boucle: `الشكل 1 · رسائل مدة كل منها ${MSG} ثوانٍ، والشاشة أمام العين ${VIEW} ثانية، والمرور في أي لحظة. نسبة من يرون رسالة معيّنة من أولها إلى آخرها: (${VIEW} − ${MSG}) مقسومة على مدة الحلقة، و100% على الأكثر. من رسالة واحدة إلى ${LO.max} رسالة، بالمئة: ${share('ar')}. حساب.`,
    mots: `الشكل 2 · قاعدتنا، وتُجرَّب في المكان: كلمتان في الثانية، وقراءة مرتين. السيارة والرصيف والكونتوار وقاعة الانتظار بالثواني: ${secs}. وعدد الكلمات الممكن: ${room}. وفي النسخ الثلاث من الكلمات: ${len('ar')}. مثال مركّب.`,
    pas: `الشكل 3 · المسافة هي التباعد مقسوماً على ظل جزء من ستين من الدرجة. التباعد بالمليمتر: ${PI_OPT.map(Number).join('، ')}. المسافة بالمتر: ${P('ar', (q, l) => dec(l, q.m))}. النقاط في عرض ${WIDE} أمتار: ${P('ar', (q) => q.pts)}. الحروف في سطر واحد، بافتراضنا ${CELL} نقطة لكل حرف: ${P('ar', (q) => q.chars)}. حساب تقريبي، فالبصر يختلف.`,
    antenne: `الشكل 4 · شاشة في مقهى متخيَّل، و${Object.keys(RULES).length} قواعد، و${HOURS.length} لحظات. الرسالة العاجلة، من ${at('ar', 'urgent', 'from')} إلى ${at('ar', 'urgent', 'to')}، تفوز ${wins(1)} مرات، والفترة الزمنية ${wins(2)} مرات، والحلقة الأساسية مرتين. شيء واحد على الشاشة في كل لحظة. مثال مركّب.`,
    incidents: `الشكل 5 · 24 شاشة، و8 أماكن، وشهر واحد، و${INC.length} حادثاً في قائمة ثابتة. ما رآه الجمهور، مع إضافة الضمانات بالترتيب: ${span(0, 4).map(upto).join('، ')}. مثال مركّب: أمسكوا هذه القائمة لشاشاتكم شهراً.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      boucle: { svg: boucle(e.boucle, rtl), caption: t.boucle, alt: e.boucle.alt, controls: boucleControls(locale) },
      mots: { svg: mots(e.mots, rtl), caption: t.mots, alt: e.mots.alt, controls: motsControls(locale) },
      pas: { svg: pas(e.pas, rtl), caption: t.pas, alt: e.pas.alt, controls: pasControls(locale) },
      antenne: { svg: antenne(e.antenne, rtl), caption: t.antenne, alt: e.antenne.alt, controls: antenneControls(locale) },
      incidents: { svg: incidents(e.incidents, rtl), caption: t.incidents, alt: e.incidents.alt, controls: incidentsControls(locale) },
    },
  };
}
