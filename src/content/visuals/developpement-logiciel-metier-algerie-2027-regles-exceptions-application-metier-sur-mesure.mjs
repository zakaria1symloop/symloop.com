import { coverArt, regles, phrases, limite, bascule, porte, reglesControls, phrasesControls, limiteControls, basculeControls, porteControls, STRINGS as SS } from './custom/luthier.mjs';
import { REQ, RU, EACH, OLD, NEW, OPEN, IN, listRegles, listPhrases, listLimite, listBascule, listPorte } from './custom/luthier-strings.mjs';
export const slug = 'developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    regles: nb(`Figure 1 · ${REQ.length} demandes d’un atelier, ${RU.length} règles possibles. Règles écrites, puis bien placées / à une personne / mal placées · ${listRegles('fr')}. Exemple construit.`),
    phrases: nb(`Figure 2 · Six phrases entendues, et ce que devient la règle · ${listPhrases('fr')}. Exemple construit.`),
    limite: nb(`Figure 3 · ${REQ.length} demandes, ${EACH} minutes par demande confiée. Limite en heures, puis acceptées par le programme seul / à une personne / minutes de cette personne / décisions qui auraient changé · ${listLimite('fr')}. Exemple construit.`),
    bascule: nb(`Figure 4 · ${OPEN.length} demandes ouvertes, de ${OLD} à ${NEW} jours. Jour de mars, puis ancienne règle / nouvelle règle / promesse tenue · ${listBascule('fr')}. Exemple construit.`),
    porte: nb(`Figure 5 · ${IN.length} informations. Secondes / demandes arrêtées sans elle, sur ${REQ.length} · ${listPorte('fr')}. Exemple construit.`),
  },
  en: {
    regles: `Figure 1 · ${REQ.length} requests of a workshop, ${RU.length} possible rules. Rules written, then placed correctly / to a person / placed wrongly · ${listRegles('en')}. Constructed example.`,
    phrases: `Figure 2 · Six sentences heard, and what becomes of the rule · ${listPhrases('en')}. Constructed example.`,
    limite: `Figure 3 · ${REQ.length} requests, ${EACH} minutes per request handed over. Limit in hours, then accepted by the program alone / to a person / minutes of that person / decisions that would have changed · ${listLimite('en')}. Constructed example.`,
    bascule: `Figure 4 · ${OPEN.length} open requests, from ${OLD} to ${NEW} days. Day of March, then old rule / new rule / promise kept · ${listBascule('en')}. Constructed example.`,
    porte: `Figure 5 · ${IN.length} pieces of information. Seconds / requests stopped without it, out of ${REQ.length} · ${listPorte('en')}. Constructed example.`,
  },
  ar: {
    regles: `الشكل 1 · ${REQ.length} طلباً في ورشة، وست قواعد ممكنة. القواعد المكتوبة، ثم في مكانها / إلى شخص / في غير مكانها · ${listRegles('ar')}. مثال مركّب.`,
    phrases: `الشكل 2 · ست جمل مسموعة، ومصير القاعدة · ${listPhrases('ar')}. مثال مركّب.`,
    limite: `الشكل 3 · ${REQ.length} طلباً، و${EACH} دقيقة لكل طلب محال. الحد بالساعات، ثم ما يقبله البرنامج وحده / إلى شخص / دقائق هذا الشخص / قرارات كانت ستتغيّر · ${listLimite('ar')}. مثال مركّب.`,
    bascule: `الشكل 4 · ${OPEN.length} طلباً مفتوحاً، من عشرة أيام إلى ${NEW} يوماً. اليوم من مارس، ثم القاعدة القديمة / القاعدة الجديدة / وعد نفي به · ${listBascule('ar')}. مثال مركّب.`,
    porte: `الشكل 5 · ثماني معلومات. الثواني / الطلبات المتوقفة دونها، من ${REQ.length} · ${listPorte('ar')}. مثال مركّب.`,
  },
};
const DRAW = { regles: [regles, reglesControls], phrases: [phrases, phrasesControls], limite: [limite, limiteControls], bascule: [bascule, basculeControls], porte: [porte, porteControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
