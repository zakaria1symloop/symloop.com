import { coverArt, fenetre, seuil, conditions, preavis, demandes, fenetreControls, seuilControls, conditionsControls, preavisControls, demandesControls, STRINGS as SS } from './custom/cerfs-volants.mjs';
import { listFenetre, listSeuil, listConditions, listPreavis, listDemandes } from './custom/cerfs-volants-strings.mjs';
export const slug = 'application-meteo-algerie-2027-alerte-pluie-vent-chantier-agriculture-heure-par-heure-decision';
// every number of a caption comes from the functions that draw the figure
const N = '\u00a0'; const nb = (s) => s.replace(/ ([:;?!»%])/g, `${N}$1`).replace(/« /g, `«${N}`).replace(/(\d) h\b/g, `$1${N}h`);
const T = {
  fr: {
    fenetre: nb(`Figure 1 · Un même mercredi, quatre écrans. Heures à risque nommées/cases à lire/heures où chercher le risque · ${listFenetre('fr')}. Exemple construit.`),
    seuil: nb(`Figure 2 · 60 jours de travail. Seuil de pluie : déplacés pour rien/surpris/faits au sec/pluie évitée · ${listSeuil('fr')}. Exemple construit.`),
    conditions: nb(`Figure 3 · 20 arrêts. Condition seule : arrêts annoncés/messages à tous/messages aux équipes concernées · ${listConditions('fr')}. Exemple construit.`),
    preavis: nb(`Figure 4 · 24 travaux à risque. Envoi avant le travail : alertes à temps/contredites/utiles · ${listPreavis('fr')}. Exemple construit.`),
    demandes: nb(`Figure 5 · 50 téléphones et 12 sites. Demandes par jour/au plus dans la même seconde · ${listDemandes('fr')}. Exemple construit.`),
  },
  en: {
    fenetre: `Figure 1 · The same Wednesday, four screens. Hours at risk named/boxes to read/hours in which to look for the risk · ${listFenetre('en')}. Constructed example.`,
    seuil: `Figure 2 · 60 job days. Rain threshold: moved for nothing/caught by rain/done in the dry/rain avoided · ${listSeuil('en')}. Constructed example.`,
    conditions: `Figure 3 · 20 stoppages. One condition only: stoppages announced/messages to everyone/messages to the crews concerned · ${listConditions('en')}. Constructed example.`,
    preavis: `Figure 4 · 24 jobs at risk. Sent before the job: alerts in time/contradicted/useful · ${listPreavis('en')}. Constructed example.`,
    demandes: `Figure 5 · 50 phones and 12 sites. Requests a day/at most in the same second · ${listDemandes('en')}. Constructed example.`,
  },
  ar: {
    fenetre: `الشكل 1 · يوم أربعاء واحد وأربع شاشات. ساعات الخطر المذكورة/الخانات التي تُقرأ/الساعات التي يُبحث فيها عن الخطر · ${listFenetre('ar')}. مثال مركّب.`,
    seuil: `الشكل 2 · 60 يوم عمل. عتبة المطر: أُجّل بلا سبب/فاجأه المطر/أُنجز في الجفاف/مطر تفاديناه · ${listSeuil('ar')}. مثال مركّب.`,
    conditions: `الشكل 3 · 20 توقّفاً. شرط واحد: توقّفات معلنة/رسائل للجميع/رسائل للفرق المعنية · ${listConditions('ar')}. مثال مركّب.`,
    preavis: `الشكل 4 · 24 عملاً معرّضاً للخطر. الإرسال قبل العمل: تنبيهات في وقتها/كذّبها الطقس/مفيدة · ${listPreavis('ar')}. مثال مركّب.`,
    demandes: `الشكل 5 · 50 هاتفاً و12 موقعاً. الطلبات في اليوم/الأقصى في الثانية نفسها · ${listDemandes('ar')}. مثال مركّب.`,
  },
};
const DRAW = { fenetre: [fenetre, fenetreControls], seuil: [seuil, seuilControls], conditions: [conditions, conditionsControls], preavis: [preavis, preavisControls], demandes: [demandes, demandesControls] };
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: Object.fromEntries(Object.entries(DRAW).map(([k, [svg, controls]]) => [k, { svg: svg(e[k], rtl), caption: t[k], alt: e[k].alt, controls: controls(locale) }])),
  };
}
