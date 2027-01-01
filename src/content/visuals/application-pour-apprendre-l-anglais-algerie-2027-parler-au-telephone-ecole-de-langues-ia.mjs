import { coverArt, hasard, pile, appels, placement, lundi, hasardControls, pileControls, appelsControls, placementControls, lundiControls, STRINGS as SS } from './custom/tricot-laine.mjs';
import { listHasard, listPile, listAppels, listPlacement, listLundi } from './custom/tricot-laine-strings.mjs';
export const slug = 'application-pour-apprendre-l-anglais-algerie-2027-parler-au-telephone-ecole-de-langues-ia';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) (min|s)(?![a-zà-ÿ])/g, `$1${N}$2`);
const T = {
  fr: {
    hasard: nb(`Figure 1 · Une soirée de 60 questions. Points d’une personne qui répond au hasard/réponses dites/minutes d’écoute · ${listHasard('fr')}. Exemple construit.`),
    pile: nb(`Figure 2 · Mots nouveaux par soir : révisions du soir 40/durée du soir 1/minutes du soir 40 · ${listPile('fr')}. Exemple construit.`),
    appels: nb(`Figure 3 · Huit appels, six familles de quatre phrases. Phrases à apprendre/appels tenus, en cochant saluer, faire répéter, transférer, épeler, annoncer une absence, prendre un message · ${listAppels('fr')}. Exemple construit.`),
    placement: nb(`Figure 4 · Questions posées : leçons encore possibles sur 64 · ${listPlacement('fr')}. Calcul réel si chaque réponse est fiable, leçons construites.`),
    lundi: nb(`Figure 5 · Une classe de 24, dont 5 en difficulté. Choses à ouvrir/minutes d’écoute/apprenants trouvés · ${listLundi('fr')}. Exemple construit.`),
  },
  en: {
    hasard: `Figure 1 · One evening of 60 questions. Points of a person who answers at random/answers said aloud/minutes of listening · ${listHasard('en')}. Constructed example.`,
    pile: `Figure 2 · New words per evening: reviews on evening 40/length of evening 1/minutes on evening 40 · ${listPile('en')}. Constructed example.`,
    appels: `Figure 3 · Eight calls, six families of four sentences. Sentences to learn/calls held, ticking greet, ask to repeat, transfer, spell, say someone is absent, take a message · ${listAppels('en')}. Constructed example.`,
    placement: `Figure 4 · Questions asked: lessons still possible out of 64 · ${listPlacement('en')}. Real arithmetic if every answer is reliable, constructed lessons.`,
    lundi: `Figure 5 · A class of 24, 5 of them in difficulty. Things to open/minutes of listening/learners found · ${listLundi('en')}. Constructed example.`,
  },
  ar: {
    hasard: `الشكل 1 · مساء واحد من 60 سؤالاً. نقاط من يجيب عشوائياً/الإجابات المنطوقة/دقائق الاستماع · ${listHasard('ar')}. مثال مركّب.`,
    pile: `الشكل 2 · الكلمات الجديدة كل مساء: مراجعات المساء الأربعين/مدة المساء الأول/دقائق المساء الأربعين · ${listPile('ar')}. مثال مركّب.`,
    appels: `الشكل 3 · ثماني مكالمات، وست مجموعات في كل منها أربع جمل. الجمل المطلوب تعلمها/المكالمات المكتملة، باختيار التحية، ثم طلب الإعادة، ثم التحويل، ثم التهجئة، ثم الإخبار بالغياب، ثم أخذ رسالة · ${listAppels('ar')}. مثال مركّب.`,
    placement: `الشكل 4 · الأسئلة المطروحة: الدروس التي ما زالت ممكنة من أصل 64 · ${listPlacement('ar')}. الحساب حقيقي إذا كانت كل إجابة موثوقة، والدروس في مثال مركّب.`,
    lundi: `الشكل 5 · قسم من 24 متعلماً، خمسة منهم يواجهون صعوبة. ما يجب فتحه/دقائق الاستماع/من اكتُشفوا · ${listLundi('ar')}. مثال مركّب.`,
  },
};
const DRAW = { hasard: [hasard, hasardControls], pile: [pile, pileControls], appels: [appels, appelsControls], placement: [placement, placementControls], lundi: [lundi, lundiControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
