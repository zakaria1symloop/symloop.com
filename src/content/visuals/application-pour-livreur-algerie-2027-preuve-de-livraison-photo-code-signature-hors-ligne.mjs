import { coverArt, preuves, gestes, tunnel, positions, retour, preuvesControls, gestesControls, tunnelControls, positionsControls, retourControls, STRINGS as SS } from './custom/jouets-en-tole.mjs';
import { PR, CAS, FA, RZ, PO, NL, COLIS, ARRETS, listPreuves, listFacons, listReseau, listPositions, listNonLivre } from './custom/jouets-en-tole-strings.mjs';
export const slug = 'application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    preuves: nb(`Figure 1 · ${PR.length} preuves, ${CAS.length} désaccords. Preuves gardées, puis désaccords qui ont une réponse / qui restent ouverts · ${listPreuves('fr')}. Exemple construit, pas une mesure.`),
    gestes: nb(`Figure 2 · La même livraison sur ${FA.length} écrans. Appuis / mots tapés / fois où la deuxième main est nécessaire / appuis pour ${ARRETS} arrêts · ${listFacons('fr')}. Exemple construit : les lettres tapées ne sont pas comptées.`),
    tunnel: nb(`Figure 3 · La même tournée de ${ARRETS} livraisons, avec ${RZ.min} à ${RZ.max} minutes sans réseau. Minutes, puis, pour l’application qui a besoin du réseau, livraisons notées à la porte / gardées en mémoire, et, pour l’autre, éléments en attente sur le téléphone · ${listReseau('fr')}. Exemple construit.`),
    positions: nb(`Figure 4 · ${PO.length} règles pour noter la position. Positions par tournée · plus grande distance possible entre deux positions à 40 km/h · questions du bureau qui ont une réponse · ${listPositions('fr')}. Exemple construit.`),
    retour: nb(`Figure 5 · ${COLIS.length} colis pas livrés, ${NL.length} demandes possibles. Nombre de demandes (1 : le motif ; 2 : et le moment ; 3 : et l’adresse ; 4 : et le scan au dépôt ; 5 : et la photo de la porte), puis colis prêts à repartir / en attente d’un appel · ${listNonLivre('fr')}. Exemple construit, pas une mesure.`),
  },
  en: {
    preuves: `Figure 1 · ${PR.length} proofs, ${CAS.length} disagreements. Proofs kept, then disagreements that have an answer / that stay open · ${listPreuves('en')}. Constructed example, not a measurement.`,
    gestes: `Figure 2 · The same delivery on ${FA.length} screens. Taps / words typed / times the second hand is needed / taps for ${ARRETS} stops · ${listFacons('en')}. Constructed example: typed letters are not counted.`,
    tunnel: `Figure 3 · The same round of ${ARRETS} deliveries, with ${RZ.min} to ${RZ.max} minutes without network. Minutes, then, for the app that needs the network, deliveries recorded at the door / kept in memory, and, for the other one, items waiting on the phone · ${listReseau('en')}. Constructed example.`,
    positions: `Figure 4 · ${PO.length} rules for recording the position. Positions per round · greatest possible distance between two positions at 40 km/h · office questions that have an answer · ${listPositions('en')}. Constructed example.`,
    retour: `Figure 5 · ${COLIS.length} parcels not delivered, ${NL.length} possible questions. Number of questions (1: the reason; 2: plus the time; 3: plus the address; 4: plus the scan at the depot; 5: plus the photo of the door), then parcels ready to go out / waiting for a call · ${listNonLivre('en')}. Constructed example, not a measurement.`,
  },
  ar: {
    preuves: `الشكل 1 · ستة إثباتات، و${CAS.length} خلافاً. الإثباتات المحفوظة، ثم الخلافات التي لها جواب / التي تبقى مفتوحة · ${listPreuves('ar')}. مثال مركّب، لا قياس.`,
    gestes: `الشكل 2 · التسليم نفسه على أربع شاشات. اللمسات / الكلمات المكتوبة / مرات الحاجة إلى اليد الثانية / اللمسات في ${ARRETS} توقّفاً · ${listFacons('ar')}. مثال مركّب: لا تُحسب الحروف المكتوبة.`,
    tunnel: `الشكل 3 · الجولة نفسها من ${ARRETS} تسليماً، من ${RZ.min} إلى ${RZ.max} دقيقة دون شبكة. الدقائق، ثم التسليمات المسجّلة عند الباب / الباقية في الذاكرة في التطبيق الذي يحتاج إلى الشبكة، ثم ما ينتظر على الهاتف في التطبيق الآخر · ${listReseau('ar')}. مثال مركّب.`,
    positions: `الشكل 4 · خمس قواعد لتسجيل الموقع. المواقع في الجولة · أكبر مسافة ممكنة بين موقعين بسرعة 40 كم/س · أسئلة المكتب التي لها جواب · ${listPositions('ar')}. مثال مركّب.`,
    retour: `الشكل 5 · ${COLIS.length} طرداً لم تُسلَّم، وخمسة أسئلة ممكنة. عدد الأسئلة (الأول: السبب؛ والثاني يضيف الوقت؛ والثالث العنوان؛ والرابع المسح في المستودع؛ والخامس صورة الباب)، ثم الطرود الجاهزة للخروج / التي تنتظر مكالمة · ${listNonLivre('ar')}. مثال مركّب، لا قياس.`,
  },
};
const DRAW = { preuves: [preuves, preuvesControls], gestes: [gestes, gestesControls], tunnel: [tunnel, tunnelControls], positions: [positions, positionsControls], retour: [retour, retourControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
