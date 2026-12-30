import { coverArt, couloirs, virage, soussol, barre, semaines, couloirsControls, virageControls, soussolControls, barreControls, semainesControls, STRINGS as SS } from './custom/piste-couloirs.mjs';
export const slug = 'application-coach-sportif-algerie-2027-creer-application-coaching-programme-suivi-a-distance';
const T = {
  fr: {
    couloirs: 'Figure 1 · 34 couloirs, une semaine. 34 × 3 = 102 séances prévues, 78 notées, 24 sans trace. Quatre règles donnent 3 + 1 + 2 + 2 = 8 signalements, dont 3 en double : 5 personnes à ouvrir, dont la cliente 19. Exemple construit.',
    virage: 'Figure 2 · Un mot, quatre produits : l’application gratuite pour tous, l’application du coach, la plateforme pour trouver un coach, le logiciel de salle. Exemple construit.',
    soussol: 'Figure 3 · Une séance au sous-sol : 5 × 3 = 15 séries. Sans réseau, 15 + 4 = 19 envois, 15 reçues, 0 en double. Batterie morte et téléphone jamais rallumé : 9 − 6 = 3 séries perdues. Exemple construit.',
    barre: 'Figure 4 · 24 disques pour 3 × 8 répétitions à 40 kg. Facile : 40 + 2 = 42. Dur : 40. Répétitions manquantes : 40 − 2 = 38. Douleur : aucune charge proposée. Exemple construit, la règle est à chaque coach.',
    semaines: 'Figure 5 · Un exercice remplacé en semaine 5. 9 × 3 = 27 séances par semaine : 27 × 4 = 108 gardent l’ancien, 27 × 4 = 108 prennent le nouveau, 108 + 108 = 216. Passé réécrit : 0. Exemple construit.',
  },
  en: {
    couloirs: 'Figure 1 · 34 lanes, one week. 34 × 3 = 102 planned sessions, 78 logged, 24 without a trace. Four rules give 3 + 1 + 2 + 2 = 8 signals, 3 of them doubles: 5 people to open, client 19 among them. Constructed example.',
    virage: 'Figure 2 · One word, four products: the free app for everyone, the coach’s own app, the platform for finding a coach, the gym software. Constructed example.',
    soussol: 'Figure 3 · A session in the basement: 5 × 3 = 15 sets. Without signal, 15 + 4 = 19 sends, 15 received, 0 counted twice. Dead battery and a phone that never restarts: 9 − 6 = 3 sets lost. Constructed example.',
    barre: 'Figure 4 · 24 plates for 3 × 8 repetitions at 40 kg. Easy: 40 + 2 = 42. Hard: 40. Repetitions missing: 40 − 2 = 38. Pain: no load proposed. Constructed example, the rule belongs to each coach.',
    semaines: 'Figure 5 · An exercise replaced in week 5. 9 × 3 = 27 sessions a week: 27 × 4 = 108 keep the old one, 27 × 4 = 108 take the new one, 108 + 108 = 216. Past rewritten: 0. Constructed example.',
  },
  ar: {
    couloirs: 'الشكل 1 · 34 مساراً وأسبوع واحد. الجلسات المبرمجة 34 × 3 = 102، منها 78 مسجّلة و24 بلا أثر. أربع قواعد تعطي 3 + 1 + 2 + 2 = 8 إشارات، والمكرّر منها 3: يبقى 5 أشخاص، منهم الزبونة رقم 19. مثال مركّب.',
    virage: 'الشكل 2 · كلمة واحدة وأربعة منتجات: التطبيق المجاني للجميع، وتطبيق المدرب، ومنصة إيجاد مدرب، وبرنامج القاعة. مثال مركّب.',
    soussol: 'الشكل 3 · جلسة في القبو: عدد المجموعات 5 × 3 = 15. بلا شبكة: عمليات الإرسال 15 + 4 = 19، والمستلَم 15، والمحسوب مرتين 0. وإذا نفدت البطارية ولم يشتغل الهاتف مجدداً: الضائع 9 − 6 = 3. مثال مركّب.',
    barre: 'الشكل 4 · 24 قرصاً لتمرين 3 × 8 بحمل 40 كغ. سهل: 40 + 2 = 42. صعب: 40. تكرارات ناقصة: 40 − 2 = 38. ألم: لا يُقترح أي حمل. مثال مركّب، والقاعدة ملك كل مدرب.',
    semaines: 'الشكل 5 · تمرين يُستبدل في الأسبوع الخامس. الجلسات في الأسبوع 9 × 3 = 27: تحتفظ بالقديم 27 × 4 = 108، وتأخذ الجديد 27 × 4 = 108، والمجموع 108 + 108 = 216. وما أُعيدت كتابته من الماضي 0. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      couloirs: { svg: couloirs(e.couloirs, rtl), caption: t.couloirs, alt: e.couloirs.alt, controls: couloirsControls(locale) },
      virage: { svg: virage(e.virage, rtl), caption: t.virage, alt: e.virage.alt, controls: virageControls(locale) },
      soussol: { svg: soussol(e.soussol, rtl), caption: t.soussol, alt: e.soussol.alt, controls: soussolControls(locale) },
      barre: { svg: barre(e.barre, rtl), caption: t.barre, alt: e.barre.alt, controls: barreControls(locale) },
      semaines: { svg: semaines(e.semaines, rtl), caption: t.semaines, alt: e.semaines.alt, controls: semainesControls(locale) },
    },
  };
}
