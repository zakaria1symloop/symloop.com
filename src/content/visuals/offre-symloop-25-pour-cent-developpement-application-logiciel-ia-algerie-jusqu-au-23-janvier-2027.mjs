import { coverArt, calendrier, recevez, calendrierControls, STRINGS as SS } from './custom/offre.mjs';
export const slug = 'offre-symloop-25-pour-cent-developpement-application-logiciel-ia-algerie-jusqu-au-23-janvier-2027';
const T = {
  fr: {
    calendrier: 'Figure 1 · Faites glisser le jour où vous écrivez à Symloop, du 23 décembre 2026 au 31 janvier 2027 : un point par jour, la période de l’offre en or jusqu’au 23 janvier 2027 inclus, et le nombre de jours qui restent pour utiliser l’offre, ce jour et le 23 janvier compris (32 le 23 décembre, 1 le 23 janvier). Après le 23 janvier, l’offre est terminée.',
    'ce-que-vous-recevez': 'Figure 2 · Ce que reçoit chaque client de Symloop, pendant l’offre comme après : un périmètre écrit avant de commencer, une démonstration toutes les deux semaines, le code et les comptes au nom de votre entreprise.',
  },
  en: {
    calendrier: 'Figure 1 · Slide the day you write to Symloop, from 23 December 2026 to 31 January 2027: one dot per day, the offer period in gold up to 23 January 2027 included, and the number of days left to use the offer, that day and 23 January included (32 on 23 December, 1 on 23 January). After 23 January, the offer has ended.',
    'ce-que-vous-recevez': 'Figure 2 · What every Symloop client receives, during the offer and after it: a written scope before starting, a demo every two weeks, the code and the accounts in your company’s name.',
  },
  ar: {
    calendrier: 'الشكل 1 · حرّكوا اليوم الذي تكتبون فيه إلى ⁦Symloop⁩، من ⁦23⁩ ديسمبر ⁦2026⁩ إلى ⁦31⁩ جانفي ⁦2027⁩: نقطة لكل يوم، ومدة العرض بالذهبي إلى غاية ⁦23⁩ جانفي ⁦2027⁩ مع احتسابه، وعدد الأيام المتبقية للاستفادة من العرض مع احتساب ذلك اليوم ويوم ⁦23⁩ جانفي (⁦32⁩ يوم ⁦23⁩ ديسمبر، ويوم واحد يوم ⁦23⁩ جانفي). وبعد ⁦23⁩ جانفي، يكون العرض قد انتهى.',
    'ce-que-vous-recevez': 'الشكل 2 · ما يستلمه كل زبون لدى ⁦Symloop⁩، أثناء العرض وبعده: نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      calendrier: { svg: calendrier(e.calendrier, rtl), caption: t.calendrier, alt: e.calendrier.alt, controls: calendrierControls(locale) },
      'ce-que-vous-recevez': { svg: recevez(e.recevez, rtl), caption: t['ce-que-vous-recevez'], alt: e.recevez.alt },
    },
  };
}
