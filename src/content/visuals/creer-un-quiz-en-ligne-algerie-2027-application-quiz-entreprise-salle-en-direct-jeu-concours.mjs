import { coverArt, envol, horloge, poteaux, quatre, parfaits, envolControls, horlogeControls, poteauxControls, quatreControls, parfaitsControls, STRINGS as SS } from './custom/oiseaux.mjs';
import { nf, pc, BIRD, SEC, FULL, LOSS, THINK, NET, secs, START, LEAVE, PEOPLE, STAFF, PEO, OPTS, listEnvol, listHorloge, listPoteaux, listQuatre, listParfaits } from './custom/oiseaux-strings.mjs';
export const slug = 'creer-un-quiz-en-ligne-algerie-2027-application-quiz-entreprise-salle-en-direct-jeu-concours';
// every number of a caption comes from the functions that draw the figure
const think = (l) => THINK.map((_, i) => nf(l, secs(i))).join(' / '); const net = (l) => NET.map((_, i) => nf(l, secs(i, 'net'))).join(' / ');
const T = {
  fr: {
    envol: `Figure 1 · Un oiseau = ${nf('fr', BIRD)} messages, une plume = moins de ${nf('fr', BIRD)}. Une question de ${SEC} secondes. Téléphones, puis messages des façons 1 / 2 / 3, ${listEnvol('fr')}. Exemple construit.`,
    horloge: `Figure 2 · Une hirondelle = une personne. Trois bonnes réponses : ${nf('fr', FULL)} points, moins ${LOSS} par seconde. Réflexion : ${think('fr')} s. Réseau : ${net('fr')} s. Points des joueurs 1 / 2 / 3, ${listHorloge('fr')}. Exemple construit.`,
    poteaux: `Figure 3 · Un oiseau = ${PEOPLE} personnes. ${START} commencent, ${pc('fr', LEAVE)} de celles qui restent partent à chaque question. Nombre de questions, puis personnes qui voient leur résultat, ${listPoteaux('fr')}. Exemple construit.`,
    quatre: `Figure 4 · Un oiseau = une personne, il y en a ${STAFF}. Réponses aux quatre questions, ${listQuatre('fr')}. La forme dit quoi vérifier, une personne vérifie. Exemple construit.`,
    parfaits: `Figure 5 · Un oiseau = un sans-faute. ${nf('fr', PEO)} personnes cochent au hasard, ${OPTS} choix par question. Nombre de questions, puis sans-fautes attendus, ${listParfaits('fr')}. De vraies personnes savent une partie des réponses : le nombre réel est plus grand. Exemple construit.`,
  },
  en: {
    envol: `Figure 1 · One bird = ${nf('en', BIRD)} messages, a feather = fewer than ${nf('en', BIRD)}. One ${SEC}-second question. Phones, then messages for ways 1 / 2 / 3, ${listEnvol('en')}. Constructed example.`,
    horloge: `Figure 2 · One swallow = one person. Three right answers: ${nf('en', FULL)} points, minus ${LOSS} per second. Thinking: ${think('en')} s. Network: ${net('en')} s. Points of players 1 / 2 / 3, ${listHorloge('en')}. Constructed example.`,
    poteaux: `Figure 3 · One bird = ${PEOPLE} people. ${START} start, ${pc('en', LEAVE)} of those still there leave at each question. Number of questions, then people who see their result, ${listPoteaux('en')}. Constructed example.`,
    quatre: `Figure 4 · One bird = one person, and there are ${STAFF}. Answers to the four questions, ${listQuatre('en')}. The shape says what to check, a person checks it. Constructed example.`,
    parfaits: `Figure 5 · One bird = one perfect score. ${nf('en', PEO)} people tick at random, ${OPTS} options per question. Number of questions, then perfect scores expected, ${listParfaits('en')}. Real people know some of the answers: the real number is higher. Constructed example.`,
  },
  ar: {
    envol: `الشكل 1 · الطائر الواحد يمثل ${nf('ar', BIRD)} رسالة، والريشة أقل من ${nf('ar', BIRD)}. سؤال واحد مدته ${SEC} ثوانٍ. عدد الهواتف، ثم رسائل الطرق 1 / 2 / 3، ${listEnvol('ar')}. مثال مركّب.`,
    horloge: `الشكل 2 · السنونوة الواحدة شخص واحد. ثلاثة أجوبة صحيحة: ${nf('ar', FULL)} نقطة، ناقص ${LOSS} عن كل ثانية. التفكير بالثواني: ${think('ar')}. والشبكة بالثواني: ${net('ar')}. نقاط اللاعبين 1 / 2 / 3، ${listHorloge('ar')}. مثال مركّب.`,
    poteaux: `الشكل 3 · الطائر الواحد يمثل ${PEOPLE} شخصاً. يبدأ ${START} شخص، ويغادر ${pc('ar', LEAVE)} من الباقين عند كل سؤال. عدد الأسئلة، ثم عدد من يرون النتيجة، ${listPoteaux('ar')}. مثال مركّب.`,
    quatre: `الشكل 4 · الطائر الواحد شخص واحد، وعددهم ${STAFF}. الأجوبة عن الأسئلة الأربعة، ${listQuatre('ar')}. الشكل يقول ما الذي نتحقق منه، والإنسان يتحقق. مثال مركّب.`,
    parfaits: `الشكل 5 · الطائر الواحد علامة كاملة واحدة. ${nf('ar', PEO)} شخص يجيبون عشوائياً، ولكل سؤال ${OPTS} خيارات. عدد الأسئلة، ثم العلامات الكاملة المتوقعة، ${listParfaits('ar')}. الناس في الواقع يعرفون بعض الأجوبة، فالعدد الحقيقي أكبر. مثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      envol: { svg: envol(e.envol, rtl), caption: t.envol, alt: e.envol.alt, controls: envolControls(locale) },
      horloge: { svg: horloge(e.horloge, rtl), caption: t.horloge, alt: e.horloge.alt, controls: horlogeControls(locale) },
      poteaux: { svg: poteaux(e.poteaux, rtl), caption: t.poteaux, alt: e.poteaux.alt, controls: poteauxControls(locale) },
      quatre: { svg: quatre(e.quatre, rtl), caption: t.quatre, alt: e.quatre.alt, controls: quatreControls(locale) },
      parfaits: { svg: parfaits(e.parfaits, rtl), caption: t.parfaits, alt: e.parfaits.alt, controls: parfaitsControls(locale) },
    },
  };
}
