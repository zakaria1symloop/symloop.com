import { coverArt, protections, chemin, seuil, memoire, voix, protectionsControls, cheminControls, seuilControls, memoireControls, voixControls, STRINGS as SS } from './custom/telepherique.mjs';
import { PH, COURTES, NOTES, FAUSSES, NOTICES, DIT, chemin as cheminOf, memoire as memoireOf, listProt, listChemin, listSeuil, listMemoire, listVoix } from './custom/telepherique-strings.mjs';
export const slug = 'application-de-traduction-algerie-2027-traduction-vocale-arabe-francais-kabyle-darija-documents-ia';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const pieces = cheminOf('direct').parties; const total = memoireOf('tout').total;
const T = {
  fr: {
    protections: nb(`Figure 1 · ${PH.length} phrases d’une notice de pompe, du français vers l’arabe. Justes/en attente/fausses parties · ${listProt('fr')}. Exemple construit, pas une mesure de produit.`),
    chemin: nb(`Figure 2 · ${COURTES.length} phrases courtes, ${pieces} morceaux de sens. Gardés à l’arrivée · ${listChemin('fr')}. Phrases écrites pour l’exemple, pas un test de produit.`),
    seuil: nb(`Figure 3 · ${NOTES.length} phrases, dont ${FAUSSES} fausses. Exigence : phrases lues/fausses arrêtées/fausses parties · ${listSeuil('fr')}. Exemple construit.`),
    memoire: nb(`Figure 4 · ${NOTICES.length} notices de ${NOTICES[0].length} phrases, ${total} en tout. À traduire et relire/approuvées retraduites/nombres faux · ${listMemoire('fr')}. Exemple construit.`),
    voix: nb(`Figure 5 · Une phrase de ${DIT.length} mots au guichet, un mot par temps. Silence/reprises/retard à la fin, en temps · ${listVoix('fr')}. Exemple construit, sans durée réelle.`),
  },
  en: {
    protections: `Figure 1 · ${PH.length} sentences of a pump manual, from French to Arabic. Right/waiting/wrong and sent · ${listProt('en')}. Constructed example, not a product measurement.`,
    chemin: `Figure 2 · ${COURTES.length} short sentences, ${pieces} pieces of meaning. Kept on arrival · ${listChemin('en')}. Sentences written for the example, not a product test.`,
    seuil: `Figure 3 · ${NOTES.length} sentences, ${FAUSSES} of them wrong. Strictness: sentences read/wrong stopped/wrong sent · ${listSeuil('en')}. Constructed example.`,
    memoire: `Figure 4 · ${NOTICES.length} manuals of ${NOTICES[0].length} sentences, ${total} in all. To translate and review/approved sentences redone/wrong numbers · ${listMemoire('en')}. Constructed example.`,
    voix: `Figure 5 · A sentence of ${DIT.length} words at a counter, one word per beat. Silence/corrections/late at the end, in beats · ${listVoix('en')}. Constructed example, not a real duration.`,
  },
  ar: {
    protections: `الشكل 1 · ${PH.length} جملة من دليل مضخة، من الفرنسية إلى العربية. صحيحة/في الانتظار/خاطئة خرجت · ${listProt('ar')}. مثال مركّب، وليس قياساً لمنتج.`,
    chemin: `الشكل 2 · خمس جمل قصيرة فيها ${pieces} عنصراً من المعنى. ما بقي عند الوصول · ${listChemin('ar')}. جمل كُتبت للمثال، وليست اختباراً لمنتج.`,
    seuil: `الشكل 3 · ${NOTES.length} جملة، ست منها خاطئة. مستوى الصرامة: جمل مقروءة/خاطئة أُوقفت/خاطئة خرجت · ${listSeuil('ar')}. مثال مركّب.`,
    memoire: `الشكل 4 · أربعة أدلة في كل منها ${NOTICES[0].length} جملة، والمجموع ${total}. تُترجم وتُراجَع/معتمدة أُعيدت ترجمتها/أعداد خاطئة · ${listMemoire('ar')}. مثال مركّب.`,
    voix: `الشكل 5 · جملة من ${DIT.length} كلمة عند الشباك، كلمة في كل نبضة. الصمت/التراجعات/التأخر في الختام، بالنبضات · ${listVoix('ar')}. مثال مركّب، دون مدة حقيقية.`,
  },
};
const DRAW = { protections: [protections, protectionsControls], chemin: [chemin, cheminControls], seuil: [seuil, seuilControls], memoire: [memoire, memoireControls], voix: [voix, voixControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
