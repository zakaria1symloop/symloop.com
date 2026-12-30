import { coverArt, densite, fil, signalement, ecritures, immeubles, densiteControls, filControls, signalementControls, ecrituresControls, immeublesControls, STRINGS as SS } from './custom/reseau-social.mjs';
export const slug = 'creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement';
const iso = (x) => '\u2066' + x + '\u2069';
const T = {
  fr: {
    densite: 'Figure 1 · Les mêmes 60 membres, répartis sur 12, 6, 3 ou 1 sujet. Un membre pose une question : 4, 9, 19 ou 59 personnes peuvent la lire. Avec une réponse pour 10 lecteurs, elle en reçoit 0, 0, 1 ou 5. Exemple construit : membres, sujets et règle inventés.',
    fil: 'Figure 2 · Les mêmes six messages, quatre règles. Choisissez-en une : les cartes changent de place, et chacune dit pourquoi elle est là. Exemple construit : réseau d’agriculteurs, membres et messages inventés.',
    signalement: 'Figure 3 · Le trajet d’un signalement. Activez le danger, la règle enfreinte, l’avertissement déjà donné ou la contestation : la place dans la file et la mesure changent, mais une personne décide toujours. Exemple construit : règles et file inventées.',
    ecritures: 'Figure 4 · Un compte publie 3 messages. Écrits dans le fil de chaque abonné, ils demandent 3 × le nombre d’abonnés ; composés à l’ouverture, 3 écritures, mais plus de travail à chaque lecture. Une case vaut 30 écritures. Le seuil de 1 000 abonnés est choisi pour l’exemple. Exemple construit.',
    immeubles: 'Figure 5 · Une fenêtre pour 5 inscrits, allumée quand 5 membres ont publié ou répondu dans la semaine. En semaine 6, le grand immeuble compte 630 inscrits et 5 actifs ; le petit, 260 inscrits et 120 actifs. Exemple construit : aucun de ces nombres n’est un résultat obtenu.',
  },
  en: {
    densite: 'Figure 1 · The same 60 members, spread over 12, 6, 3 or 1 subject. One member asks a question: 4, 9, 19 or 59 people can read it. With one answer for every 10 readers, it gets 0, 0, 1 or 5. Constructed example: invented members, subjects and rule.',
    fil: 'Figure 2 · The same six posts, four rules. Choose one: the cards change places, and each says why it is there. Constructed example: invented growers’ network, members and posts.',
    signalement: 'Figure 3 · The path of a report. Switch on the danger, the broken rule, the earlier warning or the appeal: the place in the queue and the measure change, but a person always decides. Constructed example: invented rules and queue.',
    ecritures: 'Figure 4 · An account publishes 3 posts. Written into every follower’s feed, they need 3 × the number of followers; composed when the feed is opened, 3 writes, but more work at each reading. One cell is worth 30 writes. The threshold of 1,000 followers is chosen for the example. Constructed example.',
    immeubles: 'Figure 5 · One window for 5 sign-ups, lit when 5 members posted or replied that week. In week 6, the tall building has 630 sign-ups and 5 active members; the small one, 260 sign-ups and 120 active. Constructed example: none of these numbers is a result obtained by anybody.',
  },
  ar: {
    densite: `الشكل ${iso(1)} · الأعضاء الستّون أنفسهم موزّعون على ${iso(12)} موضوعاً، أو ${iso(6)} مواضيع، أو ${iso(3)} مواضيع، أو موضوع واحد. يطرح عضو سؤالاً: يستطيع قراءته ${iso(4)} أو ${iso(9)} أو ${iso(19)} أو ${iso(59)} من الأعضاء. وبقاعدة ردّ واحد لكل ${iso(10)} قرّاء يكون عدد الردود ${iso(0)} أو ${iso(0)} أو ${iso(1)} أو ${iso(5)}. مثال مركّب: الأعضاء والمواضيع والقاعدة من الخيال.`,
    fil: `الشكل ${iso(2)} · المنشورات الستة نفسها وأربع قواعد. اختاروا قاعدة: تغيّر البطاقات أماكنها، وتقول كل واحدة لماذا هي هناك. مثال مركّب: شبكة الفلاحين والأعضاء والمنشورات من الخيال.`,
    signalement: `الشكل ${iso(3)} · طريق البلاغ. فعّلوا الخطر أو المخالفة أو الإنذار السابق أو الاعتراض: تتغيّر المرتبة في الطابور ويتغيّر الإجراء، لكن القرار دائماً لإنسان. مثال مركّب: القواعد والطابور من الخيال.`,
    ecritures: `الشكل ${iso(4)} · حساب ينشر ${iso(3)} منشورات. إذا كُتبت في خلاصة كل متابع احتاجت إلى ${iso(3)} مضروبة في عدد المتابعين؛ وإذا رُكّبت عند الفتح كفت ${iso(3)} كتابات، مع عمل أكثر عند كل قراءة. الخانة المضيئة تساوي ${iso(30)} كتابة. وحدّ ${iso('1 000')} متابع مختار للمثال. مثال مركّب.`,
    immeubles: `الشكل ${iso(5)} · نافذة لكل ${iso(5)} مسجّلين، تضيء حين ينشر ${iso(5)} أعضاء أو يردّون خلال الأسبوع. في الأسبوع السادس، العمارة الكبيرة: المسجّلون ${iso(630)} والنشطون ${iso(5)}؛ والصغيرة: المسجّلون ${iso(260)} والنشطون ${iso(120)}. مثال مركّب: لا شيء من هذه الأعداد نتيجة حقّقها أحد.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      densite: { svg: densite(e.densite, rtl), caption: t.densite, alt: e.densite.alt, controls: densiteControls(locale) },
      fil: { svg: fil(e.fil, rtl), caption: t.fil, alt: e.fil.alt, controls: filControls(locale) },
      signalement: { svg: signalement(e.signalement, rtl), caption: t.signalement, alt: e.signalement.alt, controls: signalementControls(locale) },
      ecritures: { svg: ecritures(e.ecritures, rtl), caption: t.ecritures, alt: e.ecritures.alt, controls: ecrituresControls(locale) },
      immeubles: { svg: immeubles(e.immeubles, rtl), caption: t.immeubles, alt: e.immeubles.alt, controls: immeublesControls(locale) },
    },
  };
}
