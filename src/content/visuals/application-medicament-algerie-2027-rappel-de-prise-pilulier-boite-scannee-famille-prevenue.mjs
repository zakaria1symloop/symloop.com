import { coverArt, reponse, nuits, places, famille, boite, reponseControls, nuitsControls, placesControls, familleControls, boiteControls, STRINGS as SS } from './custom/horloge-a-eau.mjs';
import { SEMAINE, RESTANTS, NUITS, TARD, OUBLIS, BOITES, listReponse, listNuits, listPlaces, listFamille, listBoite } from './custom/horloge-a-eau-strings.mjs';
export const slug = 'application-medicament-algerie-2027-rappel-de-prise-pilulier-boite-scannee-famille-prevenue';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    reponse: nb(`Figure 1 · ${SEMAINE.length} doses, ${RESTANTS} comprimés restés. Dites prises à tort/on ne sait pas/deuxièmes confirmations arrêtées · ${listReponse('fr')}. Exemple construit.`),
    nuits: nb(`Figure 2 · ${NUITS.length} nuits. À l’heure/en retard/jamais/jamais mais écrit à l’écran · ${listNuits('fr')}. Exemple construit.`),
    places: nb(`Figure 3 · Rappels par jour : jours programmés/jours si deux médicaments sont réunis · ${listPlaces('fr')}. Calcul réel sur les 64 places publiées par Apple ; la réunion est un exemple construit.`),
    famille: nb(`Figure 4 · ${TARD.length} réponses tardives, dont ${OUBLIS} doses oubliées. Minutes avant de prévenir : messages pour rien/oublis signalés/minutes perdues · ${listFamille('fr')}. Exemple construit.`),
    boite: nb(`Figure 5 · ${BOITES.length} boîtes devant la caméra, et qui décide · ${listBoite('fr')}. Codes inventés, exemple construit.`),
  },
  en: {
    reponse: `Figure 1 · ${SEMAINE.length} doses, ${RESTANTS} tablets left. Wrongly shown as taken/we do not know/second confirmations stopped · ${listReponse('en')}. Constructed example.`,
    nuits: `Figure 2 · ${NUITS.length} nights. On time/late/never/never but written on the screen · ${listNuits('en')}. Constructed example.`,
    places: `Figure 3 · Reminders a day: days programmed/days if two medicines are grouped · ${listPlaces('en')}. Real arithmetic on the 64 places published by Apple; the grouping is a constructed example.`,
    famille: `Figure 4 · ${TARD.length} late answers, ${OUBLIS} of them forgotten doses. Minutes before the relative is told: messages for nothing/forgotten doses signalled/minutes lost · ${listFamille('en')}. Constructed example.`,
    boite: `Figure 5 · ${BOITES.length} boxes in front of the camera, and who decides · ${listBoite('en')}. Invented codes, constructed example.`,
  },
  ar: {
    reponse: `الشكل 1 · ${SEMAINE.length} جرعة، وبقيت أربعة أقراص. ظهرت «أُخذت» خطأً/لا نعرف/تأكيدات ثانية أُوقفت · ${listReponse('ar')}. مثال مركّب.`,
    nuits: `الشكل 2 · ثماني ليالٍ. في الوقت/متأخر/لا يرنّ/لا يرنّ ويكتب ذلك على الشاشة · ${listNuits('ar')}. مثال مركّب.`,
    places: `الشكل 3 · التذكيرات في اليوم: الأيام المبرمجة/الأيام عند جمع دواءين · ${listPlaces('ar')}. حساب حقيقي على العدد 64 الذي نشرته Apple، أما الجمع فمثال مركّب.`,
    famille: `الشكل 4 · ${TARD.length} جواباً متأخراً، منها أربع جرعات منسية. الدقائق قبل إخبار القريب: رسائل بلا داعٍ/جرعات منسية أُبلغ عنها/دقائق ضائعة · ${listFamille('ar')}. مثال مركّب.`,
    boite: `الشكل 5 · خمس علب أمام الكاميرا، ومن يقرّر · ${listBoite('ar')}. رموز مخترعة، مثال مركّب.`,
  },
};
const DRAW = { reponse: [reponse, reponseControls], nuits: [nuits, nuitsControls], places: [places, placesControls], famille: [famille, familleControls], boite: [boite, boiteControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
