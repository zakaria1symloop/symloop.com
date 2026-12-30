import { coverArt, gens, pertes, lieu, silence, mois, gensControls, pertesControls, lieuControls, silenceControls, moisControls, STRINGS as SS } from './custom/alambic.mjs';
import { PIECES, GENS, HA, INCIDENTS, IG, CLIENTS, PREVUES, MO, ARRET, listGens, listPertes, listLieu, listSilence, listMois } from './custom/alambic-strings.mjs';
export const slug = 'comment-proteger-une-idee-d-application-algerie-2027-qui-voit-quoi-preuves-datees-comptes-code';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    gens: nb(`Figure 1 · ${PIECES.length} éléments d’un projet, ${GENS.length} personnes. À qui l’on parle, puis montré / sur demande écrite / gardé · ${listGens('fr')}. Exemple construit.`),
    pertes: nb(`Figure 2 · ${INCIDENTS.length} incidents, ${HA.length} habitudes. Nombre d’habitudes en place, puis fermés / ouverts / qu’aucune habitude ne ferme · ${listPertes('fr')}. Exemple construit.`),
    lieu: nb(`Figure 3 · ${IG.length} ingrédients, dans le téléphone ou sur le serveur. Lisibles, puis à garder chez vous / gestes sans réseau / demandes pour une recherche · ${listLieu('fr')}. Exemple construit.`),
    silence: nb(`Figure 4 · ${CLIENTS.length} futurs clients, ${PREVUES} fonctions prévues. Personnes questionnées, puis besoin confirmé / besoin ailleurs / fonctions abandonnées / fonctions qui manquaient / capables d’en faire autant · ${listSilence('fr')}. Exemple construit.`),
    mois: nb(`Figure 5 · ${MO.max} mois après l’ouverture, avec un arrêt possible au mois ${ARRET}. Mois, puis vu de l’extérieur / pas visible · ${listMois('fr')}. Exemple construit.`),
  },
  en: {
    gens: `Figure 1 · ${PIECES.length} pieces of a project, ${GENS.length} people. Person, then shown / on written request / kept · ${listGens('en')}. Constructed example.`,
    pertes: `Figure 2 · ${INCIDENTS.length} incidents, ${HA.length} habits. Number of habits in place, then closed / open / that no habit closes · ${listPertes('en')}. Constructed example.`,
    lieu: `Figure 3 · ${IG.length} ingredients, in the phone or on the server. Readable, then should stay with you / doable without a network / requests for one search · ${listLieu('en')}. Constructed example.`,
    silence: `Figure 4 · ${CLIENTS.length} future customers, ${PREVUES} planned functions. People questioned, then need confirmed / need elsewhere / functions dropped / functions that were missing / able to do the same · ${listSilence('en')}. Constructed example.`,
    mois: `Figure 5 · ${MO.max} months after opening, with a possible stop at month ${ARRET}. Month, then seen from outside / not visible · ${listMois('en')}. Constructed example.`,
  },
  ar: {
    gens: `الشكل 1 · ${PIECES.length} عنصراً من مشروع، وسبعة أطراف. الطرف، ثم ما يُعرض / بطلب مكتوب / ما يُحفظ · ${listGens('ar')}. مثال مركّب.`,
    pertes: `الشكل 2 · ${INCIDENTS.length} حادثة، وسبع عادات. عدد العادات القائمة، ثم مغلقة / مفتوحة / لا تغلقها أي عادة · ${listPertes('ar')}. مثال مركّب.`,
    lieu: `الشكل 3 · ثمانية عناصر، في الهاتف أو على الخادم. ما يمكن قراءته، ثم ما يجب حفظه عندك / أعمال دون شبكة / طلبات لبحث واحد · ${listLieu('ar')}. مثال مركّب.`,
    silence: `الشكل 4 · ${CLIENTS.length} زبوناً محتملاً، و${PREVUES} وظيفة مخطط لها. عدد من سُئلوا، ثم حاجة مؤكَّدة / حاجة في مكان آخر / وظائف متروكة / وظائف كانت ناقصة / قادرون على فعل المثل · ${listSilence('ar')}. مثال مركّب.`,
    mois: `الشكل 5 · ${MO.max} شهراً بعد الافتتاح، مع توقف ممكن في الشهر السادس. الشهر، ثم ما يُرى من الخارج / ما لا يُرى · ${listMois('ar')}. مثال مركّب.`,
  },
};
const DRAW = { gens: [gens, gensControls], pertes: [pertes, pertesControls], lieu: [lieu, lieuControls], silence: [silence, silenceControls], mois: [mois, moisControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
