import { coverArt, mot, distance, reecoute, source, jours, motControls, distanceControls, reecouteControls, sourceControls, joursControls, STRINGS as SS } from './custom/livre-perfore.mjs';
export const slug = 'logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija';
const T = {
  fr: {
    mot: 'Figure 1 · Une phrase de 12 mots, quatre transcriptions, un seul mot faux à chaque fois : 1 sur 12, soit 8,3 %, dans les quatre cas. Une quantité mal écrite : 50 − 15 = 35 palettes de trop. Exemple construit, fournisseur inventé.',
    distance: 'Figure 2 · Voix à 60 dB à 1 m, salle à 45 dB. La voix perd environ 6 dB quand la distance double. À 0,5 m, 66 − 45 = 21 dB de marge ; à 2 m, 54 − 45 = 9 ; à 4 m, 48 − 45 = 3. Calcul en espace ouvert. Exemple construit.',
    reecoute: 'Figure 4 · Réunion de 60 minutes : 14 + 6 + 9 + 8 + 5 = 42 passages sensibles. À 10 secondes chacun, 42 × 10 = 420 secondes, soit 7 minutes. Exemple construit.',
    source: 'Figure 3 · Quatre lignes d’un projet de compte rendu, reliées à 12:40, 23:15, 38:20 et à rien. Une ligne sur 4 peut être signée telle quelle ; après correction, il en reste 4 − 1 = 3. Exemple construit.',
    jours: 'Figure 5 · Enregistrement supprimé au jour 30, texte complet au jour 180, compte rendu gardé : 3 objets, puis 2, puis 1. Durées d’exemple, à décider avec votre avocat ou avocate. Exemple construit.',
  },
  en: {
    mot: 'Figure 1 · One sentence of 12 words, four transcripts, a single wrong word each time: 1 in 12, or 8.3%, in all four cases. A quantity written wrongly: 50 − 15 = 35 pallets too many. Constructed example, invented supplier.',
    distance: 'Figure 2 · Voice at 60 dB at 1 m, room at 45 dB. The voice loses about 6 dB when the distance doubles. At 0.5 m, 66 − 45 = 21 dB of margin; at 2 m, 54 − 45 = 9; at 4 m, 48 − 45 = 3. Calculated for open space. Constructed example.',
    reecoute: 'Figure 4 · A meeting of 60 minutes: 14 + 6 + 9 + 8 + 5 = 42 sensitive passages. At 10 seconds each, 42 × 10 = 420 seconds, or 7 minutes. Constructed example.',
    source: 'Figure 3 · Four lines of draft minutes, tied to 12:40, 23:15, 38:20 and to nothing. One line out of 4 can be signed as it stands; after review, 4 − 1 = 3 remain. Constructed example.',
    jours: 'Figure 5 · Recording deleted on day 30, full text on day 180, minutes kept: 3 things, then 2, then 1. Durations are an example, to be decided with your lawyer. Constructed example.',
  },
  ar: {
    mot: 'الشكل 1 · جملة من 12 كلمة، وأربعة نصوص، وكلمة واحدة خاطئة في كل مرة: 1 من 12، أي 8.3%، في الحالات الأربع. كمية كُتبت خطأ: 50 − 15 = 35 منصة زائدة. مثال مركّب، واسم المورّد مختلَق.',
    distance: 'الشكل 2 · صوت بمستوى 60 ديسيبل على بعد متر واحد، وقاعة بمستوى 45. ينخفض الصوت بنحو 6 ديسيبل كلما تضاعفت المسافة. الهامش على بعد 0.5 متر: 66 − 45 = 21، وعلى بعد مترين: 54 − 45 = 9، وعلى بعد 4 أمتار: 48 − 45 = 3. حساب في فضاء مفتوح. مثال مركّب.',
    reecoute: 'الشكل 4 · اجتماع من 60 دقيقة: 14 + 6 + 9 + 8 + 5 = 42 مقطعاً حساساً. بعشر ثوانٍ لكل واحد: 42 × 10 = 420 ثانية، أي 7 دقائق. مثال مركّب.',
    source: 'الشكل 3 · أربعة أسطر من مسودة محضر، مربوطة بـ 12:40 و23:15 و38:20 وبلا شيء. سطر واحد من 4 يمكن توقيعه كما هو، وبعد المراجعة يبقى 4 − 1 = 3. مثال مركّب.',
    jours: 'الشكل 5 · يُحذف التسجيل في اليوم 30، والنص الكامل في اليوم 180، ويبقى المحضر: 3 أشياء، ثم 2، ثم 1. المدد مثال، وتُحدَّد مع محاميكم. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      mot: { svg: mot(e.mot, rtl), caption: t.mot, alt: e.mot.alt, controls: motControls(locale) },
      distance: { svg: distance(e.distance, rtl), caption: t.distance, alt: e.distance.alt, controls: distanceControls(locale) },
      reecoute: { svg: reecoute(e.reecoute, rtl), caption: t.reecoute, alt: e.reecoute.alt, controls: reecouteControls(locale) },
      source: { svg: source(e.source, rtl), caption: t.source, alt: e.source.alt, controls: sourceControls(locale) },
      jours: { svg: jours(e.jours, rtl), caption: t.jours, alt: e.jours.alt, controls: joursControls(locale) },
    },
  };
}
