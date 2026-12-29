import { coverArt, familles, mots, appareils, reponses, rejeu, famillesControls, motsControls, appareilsControls, reponsesControls, rejeuControls, STRINGS as SS } from './custom/pont-essai.mjs';
import { FA, DEFAUTS, MOTS, AP, USERS, SITU, REM, REP, GENS, BOUGE, LIGNES, TOURS, listFamilles, listMots, listAppareils, listReponses, listRejeu } from './custom/pont-essai-strings.mjs';
export const slug = 'cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    familles: nb(`Figure 1 · ${FA.length} familles de situations, ${DEFAUTS.length} défauts. Nombre de familles jouées, dans l’ordre de la liste, puis défauts vus avant l’ouverture / rencontrés ensuite · ${listFamilles('fr')}. Exemple construit.`),
    mots: nb(`Figure 2 · La même vérification écrite de ${MOTS.length} façons, jouée par dix personnes. Écriture, puis disent « passe » / disent « échoue » / demandent quoi regarder / ont trouvé le vrai défaut · ${listMots('fr')}. Exemple construit.`),
    appareils: nb(`Figure 3 · ${AP.length} appareils, ${USERS} utilisateurs, ${SITU.length} situations. Nombre d’appareils essayés, puis utilisateurs vus / pas encore vus · ${listAppareils('fr')}. Exemple construit.`),
    reponses: nb(`Figure 4 · ${REM.length} remarques, ${REP.length} réponses, ${GENS} personnes. Réponse, puis personnes qui commencent / blocages rencontrés / remarques écrites / remarques connues d’une seule personne · ${listReponses('fr')}. Exemple construit.`),
    rejeu: nb(`Figure 5 · ${LIGNES} lignes, ${TOURS} livraisons de corrections, ${BOUGE.length} choses qui se sont déréglées. Lignes rejouées à chaque fois, puis vues le jour même / arrivées chez les clients / lignes rejouées en tout · ${listRejeu('fr')}. Exemple construit.`),
  },
  en: {
    familles: `Figure 1 · ${FA.length} families of situations, ${DEFAUTS.length} defects. Number of families run, in the order of the list, then defects seen before opening / met later · ${listFamilles('en')}. Constructed example.`,
    mots: `Figure 2 · The same check written in ${MOTS.length} ways, run by ten people. Wording, then say “pass” / say “fail” / ask what to look at / found the real defect · ${listMots('en')}. Constructed example.`,
    appareils: `Figure 3 · ${AP.length} devices, ${USERS} users, ${SITU.length} situations. Number of devices tried, then users seen / not seen yet · ${listAppareils('en')}. Constructed example.`,
    reponses: `Figure 4 · ${REM.length} issues, ${REP.length} answers, ${GENS} people. Answer, then people who start / blockers met / issues written / issues known to one person only · ${listReponses('en')}. Constructed example.`,
    rejeu: `Figure 5 · ${LIGNES} lines, ${TOURS} deliveries of fixes, ${BOUGE.length} things that broke. Lines rerun each time, then seen the same day / reached the customers / lines rerun in all · ${listRejeu('en')}. Constructed example.`,
  },
  ar: {
    familles: `الشكل 1 · ست مجموعات من المواقف، و${DEFAUTS.length} عيباً. عدد المجموعات المجرَّبة بترتيب القائمة، ثم العيوب التي شوهدت قبل الافتتاح / التي تظهر بعده · ${listFamilles('ar')}. مثال مركّب.`,
    mots: `الشكل 2 · التحقق نفسه مكتوباً بأربع طرق، ويجرّبه عشرة أشخاص. الصيغة، ثم من قالوا «نجح» / من قالوا «فشل» / من سألوا إلى ماذا ينظرون / من وجدوا العيب الحقيقي · ${listMots('ar')}. مثال مركّب.`,
    appareils: `الشكل 3 · سبعة أجهزة، و${USERS} مستخدماً، وعشر حالات. عدد الأجهزة المجرَّبة، ثم المستخدمون الذين شوهدت حالتهم / الذين لم تُشاهَد بعد · ${listAppareils('ar')}. مثال مركّب.`,
    reponses: `الشكل 4 · ${REM.length} ملاحظة، وأربعة أجوبة، و${GENS} شخصاً. الجواب، ثم من يبدؤون / الموانع التي يصادفونها / الملاحظات المكتوبة / الملاحظات التي يعرفها شخص واحد فقط · ${listReponses('ar')}. مثال مركّب.`,
    rejeu: `الشكل 5 · ${LIGNES} سطراً، وأربع دفعات من التصحيحات، وسبعة أمور تعطّلت. الأسطر المعادة في كل مرة، ثم ما شوهد في اليوم نفسه / ما وصل إلى الزبائن / مجموع الأسطر المعادة · ${listRejeu('ar')}. مثال مركّب.`,
  },
};
const DRAW = { familles: [familles, famillesControls], mots: [mots, motsControls], appareils: [appareils, appareilsControls], reponses: [reponses, reponsesControls], rejeu: [rejeu, rejeuControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
