import { coverArt, volets, couloir, rappel, facade, porte, voletsControls, couloirControls, rappelControls, facadeControls, porteControls, STRINGS as SS } from './custom/moucharabieh.mjs';
import { PC, VW, LEN, KNOW, LEFT, HOLD, ASK, FACT, listVolets, listCouloir, listRappel, listFacade, listPorte } from './custom/moucharabieh-strings.mjs';
export const slug = 'logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h(?![\wé’])/g, `$1${N}h`).replace(/h (\d\d)(?!\d)/g, `h${N}$1`);
const T = {
  fr: {
    volets: nb(`Figure 1 · ${PC.length} éléments d’un dossier, ${VW.length} personnes qui regardent. Ouverts / en partie / fermés · ${listVolets('fr')}. Proposition à régler par le cabinet, exemple construit.`),
    couloir: nb(`Figure 2 · Séances de ${LEN} minutes, un seul agenda. Minutes de pause, puis séances / croisements / fin de la dernière · ${listCouloir('fr')}. Arrivées et départs fixés d’avance. Exemple construit.`),
    rappel: nb(`Figure 3 · Contenu du message, puis réponses lues par la personne suivie, sur ${ASK.length} / choses apprises par quelqu’un d’autre, sur ${FACT.length} · ${listRappel('fr')}. Exemple construit.`),
    facade: nb(`Figure 4 · ${KNOW.length} personnes qui ne pourront pas venir. Heures avant la séance, puis à temps / trop tard / sans réponse · ${listFacade('fr')}. Deux règles d’exemple : ${LEFT} heures pour reproposer un créneau, oubli au-delà de ${HOLD} heures d’avance. Exemple construit.`),
    porte: nb(`Figure 5 · Six imprévus d’une séance en ligne, et le signe de chacun · ${listPorte('fr')}. Exemple construit.`),
  },
  en: {
    volets: `Figure 1 · ${PC.length} pieces of a file, ${VW.length} people who look. Open / in part / closed · ${listVolets('en')}. A proposal for the practice to settle, constructed example.`,
    couloir: `Figure 2 · Sessions of ${LEN} minutes, one diary. Minutes of pause, then sessions / crossings / end of the last one · ${listCouloir('en')}. Arrivals and departures are fixed in advance. Constructed example.`,
    rappel: `Figure 3 · Content of the message, then answers read by the client, out of ${ASK.length} / things learned by somebody else, out of ${FACT.length} · ${listRappel('en')}. Constructed example.`,
    facade: `Figure 4 · ${KNOW.length} people who will not be able to come. Hours before the session, then in time / too late / no answer · ${listFacade('en')}. Two rules of the example: ${LEFT} hours to offer a slot again, a message forgotten beyond ${HOLD} hours too soon. Constructed example.`,
    porte: `Figure 5 · Six unexpected moments of an online session, and the sign of each · ${listPorte('en')}. Constructed example.`,
  },
  ar: {
    volets: `الشكل 1 · عناصر الملف: ${PC.length}، ومن ينظرون: ستة. مفتوح / جزئياً / مغلق · ${listVolets('ar')}. اقتراح تضبطه العيادة، ومثال مركّب.`,
    couloir: `الشكل 2 · جلسات من ${LEN} دقيقة، وجدول واحد. دقائق الاستراحة، ثم الجلسات / مرات التلاقي / نهاية آخر جلسة · ${listCouloir('ar')}. مواعيد الوصول والمغادرة محددة مسبقاً. مثال مركّب.`,
    rappel: `الشكل 3 · محتوى الرسالة، ثم الأجوبة التي يقرؤها الشخص المتابَع، من ثلاثة / ما يعرفه شخص آخر، من ستة · ${listRappel('ar')}. مثال مركّب.`,
    facade: `الشكل 4 · أشخاص لن يستطيعوا الحضور: ${KNOW.length}. الساعات قبل الجلسة، ثم في الوقت / بعد فوات الأوان / بلا جواب · ${listFacade('ar')}. قاعدتان في المثال: ${LEFT} ساعة لعرض الموعد من جديد، ونسيان الرسالة إذا سبقت أوانها بأكثر من ${HOLD} ساعة. مثال مركّب.`,
    porte: `الشكل 5 · ستة طوارئ في جلسة عن بعد، وعلامة كل منها · ${listPorte('ar')}. مثال مركّب.`,
  },
};
const DRAW = { volets: [volets, voletsControls], couloir: [couloir, couloirControls], rappel: [rappel, rappelControls], facade: [facade, facadeControls], porte: [porte, porteControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
