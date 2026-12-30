import { coverArt, bocal, jour, trace, soiree, sac, bocalControls, jourControls, traceControls, soireeControls, sacControls, STRINGS as SS } from './custom/sables.mjs';
import { nf, NQ, PER, PROG, TOTAL, DAYS, HDAY, PLACESN, NET, OFFICE, EVE, FULL, PACK, show, wait, listBocal, listJour, listTrace, listSoiree, listSac } from './custom/sables-strings.mjs';
export const slug = 'creer-un-site-de-voyage-algerie-2027-site-touristique-application-guide-circuits-reservation';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`);
const T = {
  fr: {
    bocal: nb(`Figure 1 · Une couche de sable = une réponse sur la page, « ? » = une question à poser par message. ${PER} questions au plus par message, un jour par message, un jour pour décider. Réponses sur ${NQ}, puis messages / jours, ${listBocal('fr')}. Exemple construit.`),
    jour: nb(`Figure 2 · Arc = le jour, large comme sa durée, haut comme le soleil à midi. Bande = un programme de ${PROG} h. Le 21 de chaque mois, Alger / Djanet, ${listJour('fr')}. Calcul, programme construit.`),
    trace: nb(`Figure 3 · Un grain = 5 minutes de route. ${DAYS} jours de ${HDAY} h, soit ${TOTAL / 60} h. Route / visites, ${listTrace('fr')}. Exemple construit, région imaginaire.`),
    soiree: nb(`Figure 4 · Anneau de 24 heures, heure d’Alger. Bureau de ${OFFICE[0]} h à ${OFFICE[1]} h, soirée de ${EVE[0]} h à ${EVE[1]} h sur place. Heures communes / heures d’attente, ${listSoiree('fr')}. Heures de décembre, exemple construit.`),
    sac: nb(`Figure 5 · ${PLACESN} arrêts, connexion de ${NET} Mbit/s. Poids en Mo, ${listSac('fr')}. Sac de départ : ${nf('fr', show(PACK.mb))} Mo, ${wait('fr', PACK.sec)}. Tout : ${nf('fr', show(FULL.mb))} Mo, ${wait('fr', FULL.sec)}. Exemple construit.`),
  },
  en: {
    bocal: `Figure 1 · A layer of sand = an answer on the page, “?” = a question to ask in a message. ${PER} questions at most per message, one day per message, one day to decide. Answers out of ${NQ}, then messages / days, ${listBocal('en')}. Constructed example.`,
    jour: `Figure 2 · Arc = the day, as wide as its length, as high as the sun at noon. Band = a programme of ${PROG} h. The 21st of each month in hours and minutes, Algiers / Djanet, ${listJour('en')}. Computed, programme constructed.`,
    trace: `Figure 3 · One grain = 5 minutes of road. ${DAYS} days of ${HDAY} h, that is ${TOTAL / 60} h. Road / visits, ${listTrace('en')}. Constructed example, imaginary region.`,
    soiree: `Figure 4 · Ring of 24 hours, Algiers time. Office from ${OFFICE[0]}:00 to ${OFFICE[1]}:00, evening from ${EVE[0]}:00 to ${EVE[1]}:00 local time. Shared hours / hours to wait, ${listSoiree('en')}. December time, constructed example.`,
    sac: `Figure 5 · ${PLACESN} stops, a connection of ${NET} Mbit/s. Weight in MB, ${listSac('en')}. Bag at the start: ${nf('en', show(PACK.mb))} MB, ${wait('en', PACK.sec)}. Everything: ${nf('en', show(FULL.mb))} MB, ${wait('en', FULL.sec)}. Constructed example.`,
  },
  ar: {
    bocal: `الشكل 1 · طبقة الرمل جواب على الصفحة، وعلامة الاستفهام سؤال يُطرح برسالة. سؤالان على الأكثر في كل رسالة، ويوم لكل رسالة، ويوم للقرار. الأجوبة من ${NQ}، ثم الرسائل / الأيام، ${listBocal('ar')}. مثال مركّب.`,
    jour: `الشكل 2 · القوس هو النهار، عرضه مدته وارتفاعه ارتفاع الشمس عند الظهر. والشريط برنامج من ${PROG} ساعة. يوم 21 من كل شهر بالساعات والدقائق، الجزائر العاصمة / جانت، ${listJour('ar')}. حساب، والبرنامج مركّب.`,
    trace: `الشكل 3 · الحبة الواحدة 5 دقائق من الطريق. يومان في كل منهما ${HDAY} ساعات، أي ${TOTAL / 60} ساعة. الطريق / الزيارات، ${listTrace('ar')}. مثال مركّب ومنطقة خيالية.`,
    soiree: `الشكل 4 · حلقة من 24 ساعة بتوقيت الجزائر. المكتب من ${OFFICE[0]}:00 إلى ${OFFICE[1]}:00، والسهرة من ${EVE[0]}:00 إلى ${EVE[1]}:00 بتوقيت المدينة. الساعات المشتركة / ساعات الانتظار، ${listSoiree('ar')}. توقيت ديسمبر، مثال مركّب.`,
    sac: `الشكل 5 · ${PLACESN} محطة واتصال بسرعة ${NET} ميغابت في الثانية. الوزن بالميغابايت، ${listSac('ar')}. الحقيبة في البداية: ${nf('ar', show(PACK.mb))} ميغابايت، ${wait('ar', PACK.sec)}. الكل: ${nf('ar', show(FULL.mb))} ميغابايت، ${wait('ar', FULL.sec)}. مثال مركّب.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      bocal: { svg: bocal(e.bocal, rtl), caption: t.bocal, alt: e.bocal.alt, controls: bocalControls(locale) },
      jour: { svg: jour(e.jour, rtl), caption: t.jour, alt: e.jour.alt, controls: jourControls(locale) },
      trace: { svg: trace(e.trace, rtl), caption: t.trace, alt: e.trace.alt, controls: traceControls(locale) },
      soiree: { svg: soiree(e.soiree, rtl), caption: t.soiree, alt: e.soiree.alt, controls: soireeControls(locale) },
      sac: { svg: sac(e.sac, rtl), caption: t.sac, alt: e.sac.alt, controls: sacControls(locale) },
    },
  };
}
