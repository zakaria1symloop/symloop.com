import { coverArt, marches, contraste, voix, texte, essais, marchesControls, contrasteControls, voixControls, texteControls, essaisControls, STRINGS as SS } from './custom/trois-marches.mjs';
import { MA, VISITEURS, CO, NO, EC, TX, OBST, ES, listMarches, listContraste, listVoix, listTexte, listEssais } from './custom/trois-marches-strings.mjs';
export const slug = 'accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    marches: nb(`Figure 1 · ${MA.length} marches, ${VISITEURS.length} visiteurs. Nombre de marches enlevées, dans l’ordre de la liste, puis visiteurs qui finissent leur commande sans aide / qui s’arrêtent · ${listMarches('fr')}. Exemple construit, pas une mesure.`),
    contraste: nb(`Figure 2 · ${CO.length} couples de couleurs pour la même enseigne, avec leur rapport de contraste · ${listContraste('fr')}. Rapports réels, calculés avec la formule des WCAG et coupés à une décimale. Le soleil et le flou sont des effets de dessin.`),
    voix: nb(`Figure 3 · Le même écran de ${EC.length} éléments, nommé de ${NO.length} façons. Noms, puis éléments entendus / qui ne disent rien d’utile / gestes jusqu’au bouton « Commander » · ${listVoix('fr')}. Exemple construit et simplifié : les mots exacts dépendent du lecteur d’écran et de la langue.`),
    texte: nb(`Figure 4 · Le même écran de commande avec un texte de ${TX.min} % à ${TX.max} %. Taille du texte, puis mots coupés dans l’écran figé / lignes de l’écran souple / hauteur de l’écran souple en écrans · ${listTexte('fr')}. Exemple construit.`),
    essais: nb(`Figure 5 · ${ES.length} essais, ${OBST.length} obstacles. Nombre d’essais faits (1 : l’outil automatique ; 2 : l’outil et le lecteur d’écran ; 5 : tous sauf la personne concernée), puis obstacles trouvés / pas trouvés · ${listEssais('fr')}. Exemple construit : la répartition est inventée et ne mesure aucun outil.`),
  },
  en: {
    marches: `Figure 1 · ${MA.length} steps, ${VISITEURS.length} visitors. Number of steps removed, in the order of the list, then visitors who finish their order without help / who stop · ${listMarches('en')}. Constructed example, not a measurement.`,
    contraste: `Figure 2 · ${CO.length} pairs of colours for the same sign, with their contrast ratio · ${listContraste('en')}. Real ratios, calculated with the WCAG formula and cut to one decimal. The sun and the blur are drawing effects.`,
    voix: `Figure 3 · The same screen of ${EC.length} items, named in ${NO.length} ways. Names, then items heard / that say nothing useful / gestures to reach the “Place order” button · ${listVoix('en')}. Constructed and simplified example: the exact words depend on the screen reader and the language.`,
    texte: `Figure 4 · The same order screen with text from ${TX.min}% to ${TX.max}%. Text size, then words cut on the fixed screen / lines on the flexible screen / height of the flexible screen, in screens · ${listTexte('en')}. Constructed example.`,
    essais: `Figure 5 · ${ES.length} tests, ${OBST.length} obstacles. Number of tests done (1: the automatic tool; 2: the tool and the screen reader; 5: all except the real user), then obstacles found / not found · ${listEssais('en')}. Constructed example: the shares are invented and measure no tool.`,
  },
  ar: {
    marches: `الشكل 1 · ست درجات، و${VISITEURS.length} زائراً. عدد الدرجات المزالة بترتيب القائمة، ثم الزوار الذين يُتمّون الطلب دون مساعدة / الذين يتوقفون · ${listMarches('ar')}. مثال مركّب، لا قياس.`,
    contraste: `الشكل 2 · خمسة أزواج من الألوان للافتة نفسها، مع نسبة التباين · ${listContraste('ar')}. نسب حقيقية محسوبة بمعادلة WCAG ومقطوعة عند رقم عشري واحد. الشمس والضباب من تأثيرات الرسم.`,
    voix: `الشكل 3 · الشاشة نفسها بعشرة عناصر، مسمّاة بأربع طرق. الأسماء، ثم العناصر المسموعة / التي لا تقول شيئاً مفيداً / الحركات حتى زر «تأكيد الطلب» · ${listVoix('ar')}. مثال مركّب ومبسّط: الكلمات الدقيقة تتغيّر بحسب قارئ الشاشة واللغة.`,
    texte: `الشكل 4 · شاشة الطلب نفسها بنص من ${TX.min}% إلى ${TX.max}%. حجم النص، ثم الكلمات المقطوعة في الشاشة الجامدة / أسطر الشاشة المرنة / ارتفاع الشاشة المرنة بعدد الشاشات · ${listTexte('ar')}. مثال مركّب.`,
    essais: `الشكل 5 · ستة اختبارات، و${OBST.length} عائقاً. عدد الاختبارات المجراة (الأول: الأداة الآلية؛ والثاني يضيف قارئ الشاشة؛ والخمسة: الكل ما عدا الشخص المعنيّ)، ثم العوائق التي وُجدت / التي لم توجد · ${listEssais('ar')}. مثال مركّب: التوزيع مُختلَق ولا يقيس أي أداة.`,
  },
};
const DRAW = { marches: [marches, marchesControls], contraste: [contraste, contrasteControls], voix: [voix, voixControls], texte: [texte, texteControls], essais: [essais, essaisControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
