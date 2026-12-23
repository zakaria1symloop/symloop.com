import { coverArt, echeancier, loyer, releve, echeancierControls, loyerControls, releveControls, STRINGS as LS } from './custom/locative.mjs';
export const slug = 'logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire';
const T = {
  fr: {
    echeancier: 'Figure 1 · Faites varier le nombre de biens en gestion : chaque ligne est un bien sur douze mois, et sa barre va jusqu’au dernier mois payé. Face au trait d’aujourd’hui, un loyer est à jour, payé d’avance ou en retard, et un bien peut être sans locataire. Exemple construit : un parc fictif, des retards inventés.',
    loyer: 'Figure 2 · Choisissez un cas pour le loyer du mois : payé à temps, payé six mois d’avance ou en retard. Cinq dates autour de l’échéance montrent ce que fait le logiciel, de la quittance aux relances, puis au gérant. Exemple construit : les délais se règlent, contrat par contrat.',
    releve: 'Figure 3 · Activez les lignes du relevé mensuel d’un propriétaire : les loyers encaissés, les jours de vacance, une réparation, les honoraires de l’agence, le versement. La feuille se remplit et le solde change. Montants en unités, sans monnaie. Exemple construit.',
  },
  en: {
    echeancier: 'Figure 1 · Change the number of units under management: each line is a unit over twelve months, and its bar runs to the last month paid. Against the line for today, a rent is up to date, paid in advance or late, and a unit may have no tenant. Constructed example: a fictional portfolio, invented late rents.',
    loyer: 'Figure 2 · Choose a case for this month’s rent: paid on time, paid six months in advance or late. Five dates around the due date show what the software does, from the receipt to the reminders, then to the manager. Constructed example: the delays are settings, contract by contract.',
    releve: 'Figure 3 · Switch on the lines of an owner’s monthly statement: the rents collected, the vacancy days, a repair, the agency fee, the payout. The sheet fills in and the balance changes. Amounts in units, with no currency. Constructed example.',
  },
  ar: {
    echeancier: 'الشكل 1 · غيّروا عدد العقارات المسيَّرة: كل سطر عقار على اثني عشر شهراً، وشريطه يمتد إلى آخر شهر مدفوع. وأمام خط اليوم، يكون الإيجار بلا تأخير أو مدفوعاً مسبقاً أو متأخراً، وقد يكون العقار بلا مستأجر. مثال مركّب: عقارات متخيَّلة، وتأخرات مخترَعة.',
    loyer: 'الشكل 2 · اختاروا حالة لإيجار الشهر: دُفع في وقته، أو دُفع ستة أشهر مسبقاً، أو متأخر. خمسة تواريخ حول الاستحقاق تُظهر ما يفعله البرنامج، من الوصل إلى التذكيرات، ثم إلى المسيّر. مثال مركّب: الآجال تُضبط عقداً بعقد.',
    releve: 'الشكل 3 · فعّلوا أسطر الكشف الشهري لمالك: الإيجارات المحصَّلة، وأيام الشغور، وإصلاح، وأتعاب الوكالة، والتحويل للمالك. تمتلئ الورقة ويتغيّر الرصيد. المبالغ بالوحدات، دون عملة. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = LS[locale] || LS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      echeancier: { svg: echeancier(e.echeancier, rtl), caption: t.echeancier, alt: e.echeancier.alt, controls: echeancierControls(locale) },
      loyer: { svg: loyer(e.loyer, rtl), caption: t.loyer, alt: e.loyer.alt, controls: loyerControls(locale) },
      releve: { svg: releve(e.releve, rtl), caption: t.releve, alt: e.releve.alt, controls: releveControls(locale) },
    },
  };
}
