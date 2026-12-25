import { coverArt, messages, seche, revient, attente, sonne, messagesControls, secheControls, revientControls, attenteControls, sonneControls, STRINGS as SS } from './custom/corde-a-linge.mjs';
export const slug = 'application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees';
const T = {
  fr: {
    messages: 'Figure 1 · 18 messages inventés, dont 9 demandes. Un nom : 5 sur 9. Une date ou une heure : 4 sur 9. Un résultat : 5 sur 9. Nom et date : 2. Nom et résultat : 3. Date et résultat : 2. Les trois ensemble : 1. « Quelqu’un » n’est pas un nom, « avant le week-end » n’est pas une date. Exemple construit.',
    seche: 'Figure 2 · Une personne, 4 tâches de 2 jours, reçues le même matin. Livraison moyenne avec 1, 2, 3 ou 4 tâches ouvertes à la fois : 5 jours, 5,75, 6,125 et 7,25. Toujours 8 jours de travail. Le temps perdu à changer de tâche n’est pas compté. Exemple construit.',
    revient: 'Figure 3 · Un contrôle prévu le 1er février 2027 et fait le 9, 8 jours plus tard. Quatre règles et leurs quatre dates suivantes. Une date qui tombe un vendredi ou un samedi passe au jour ouvré suivant, sans décaler les autres. Pour le dernier jour ouvré, la règle recule. Exemple construit.',
    attente: 'Figure 4 · 24 tâches en retard. Assignées : 4 + 8 + 3 + 7 + 2 = 24. Attendues : 3 + 3 + 2 + 4 + 12 = 24. Par âge : 7 + 11 + 6 = 24. Clients et internes : 13 + 11 = 24. Pour 16 d’entre elles, on attend une autre personne que celle qui est assignée. Exemple construit.',
    sonne: 'Figure 5 · 40 événements, 12 personnes : 40 × 12 = 480 alertes si chacun reçoit tout. Un résumé compte pour une alerte par personne qui a quelque chose dedans. Avec les quatre règles : 8 + 12 = 20. Le nombre par personne est arrondi. Exemple construit.',
  },
  en: {
    messages: 'Figure 1 · 18 invented messages, 9 of them requests. A name: 5 out of 9. A date or an hour: 4 out of 9. A result: 5 out of 9. Name and date: 2. Name and result: 3. Date and result: 2. All three together: 1. “Someone” is not a name, “before the weekend” is not a date. Constructed example.',
    seche: 'Figure 2 · One person, 4 tasks of 2 days, received the same morning. Average delivery with 1, 2, 3 or 4 tasks open at a time: 5 days, 5.75, 6.125 and 7.25. Always 8 days of work. The time lost changing tasks is not counted. Constructed example.',
    revient: 'Figure 3 · A check planned for 1 February 2027 and done on the 9th, 8 days later. Four rules and their next four dates. A date that falls on a Friday or a Saturday moves to the next working day, without shifting the others. For the last working day, the rule steps back. Constructed example.',
    attente: 'Figure 4 · 24 late tasks. Assigned: 4 + 8 + 3 + 7 + 2 = 24. Awaited: 3 + 3 + 2 + 4 + 12 = 24. By age: 7 + 11 + 6 = 24. Customers and internal: 13 + 11 = 24. For 16 of them, the person we are waiting for is not the person assigned. Constructed example.',
    sonne: 'Figure 5 · 40 events, 12 people: 40 × 12 = 480 alerts if everybody receives everything. A summary counts as one alert for each person who has something in it. With all four rules: 8 + 12 = 20. The number per person is rounded. Constructed example.',
  },
  ar: {
    messages: 'الشكل 1 · 18 رسالة من نسج الخيال، منها 9 طلبات. فيها اسم: 5 من 9. فيها موعد أو ساعة: 4 من 9. فيها نتيجة: 5 من 9. اسم وموعد: 2. اسم ونتيجة: 3. موعد ونتيجة: 2. الثلاثة معاً: 1. كلمة «أحدهم» ليست اسماً، و«قبل نهاية الأسبوع» ليست موعداً. مثال مركّب.',
    seche: 'الشكل 2 · شخص واحد، و4 مهام من يومين لكل منها، وصلت في صباح واحد. متوسط التسليم بالأيام مع مهمة واحدة مفتوحة ثم 2 ثم 3 ثم 4: 5 ثم 5.75 ثم 6.125 ثم 7.25. والعمل دائماً 8 أيام. الوقت الضائع في الانتقال بين المهام غير محسوب. مثال مركّب.',
    revient: 'الشكل 3 · فحص موعده 1 فيفري 2027 وأُنجز يوم 9، أي بعده بـ8 أيام. أربع قواعد ومواعيدها الأربعة التالية. الموعد الذي يقع يوم جمعة أو سبت ينتقل إلى يوم العمل التالي، من دون أن يزيح ما بعده. أما قاعدة آخر يوم عمل فتتراجع إلى الوراء. مثال مركّب.',
    attente: 'الشكل 4 · 24 مهمة متأخرة. حسب المكلَّف: 4 + 8 + 3 + 7 + 2 = 24. حسب من ننتظره: 3 + 3 + 2 + 4 + 12 = 24. حسب العمر: 7 + 11 + 6 = 24. زبائن وداخلية: 13 + 11 = 24. وفي 16 منها ننتظر شخصاً غير المكلَّف. مثال مركّب.',
    sonne: 'الشكل 5 · 40 حدثاً و12 شخصاً: 40 × 12 = 480 تنبيهاً إن وصل كل شيء إلى الجميع. يُحسب الملخص تنبيهاً واحداً لكل شخص له فيه شيء. ومع القواعد الأربع: 8 + 12 = 20. والعدد لكل شخص مقرَّب. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      messages: { svg: messages(e.messages, rtl), caption: t.messages, alt: e.messages.alt, controls: messagesControls(locale) },
      seche: { svg: seche(e.seche, rtl), caption: t.seche, alt: e.seche.alt, controls: secheControls(locale) },
      revient: { svg: revient(e.revient, rtl), caption: t.revient, alt: e.revient.alt, controls: revientControls(locale) },
      attente: { svg: attente(e.attente, rtl), caption: t.attente, alt: e.attente.alt, controls: attenteControls(locale) },
      sonne: { svg: sonne(e.sonne, rtl), caption: t.sonne, alt: e.sonne.alt, controls: sonneControls(locale) },
    },
  };
}
