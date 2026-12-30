import { coverArt, dossier, lits, facture, dossierControls, litsControls, factureControls, STRINGS as HS } from './custom/hopital.mjs';
export const slug = 'logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours';
const T = {
  fr: {
    dossier: 'Figure 1 · Choisissez un moment du séjour : admission, service, bloc opératoire, sortie. Le bracelet avance, et le même dossier gagne les pages que chaque service ajoute, avec le nom de celui qui les écrit. En bas, le même moment sur papier. Exemple construit : un séjour fictif, un numéro de dossier inventé.',
    lits: 'Figure 2 · Faites varier le nombre de lits : chaque service a vingt lits, libres, occupés, avec une sortie prévue aujourd’hui ou en nettoyage. Les compteurs changent, et le tableau blanc dit ce qu’il sait encore à cette taille. Exemple construit : un établissement fictif, des lits inventés.',
    facture: 'Figure 3 · Activez ce qui est imputé au séjour automatiquement : journées, actes, bloc, pharmacie, laboratoire, imagerie. Une ligne activée arrive seule sur la facture de sortie ; une ligne éteinte reste sur un bon papier. Unités sans monnaie. Exemple construit.',
  },
  en: {
    dossier: 'Figure 1 · Choose a moment of the stay: admission, ward, operating theatre, discharge. The wristband moves on, and the same file gains the pages each service adds, with the name of whoever writes them. At the bottom, the same moment on paper. Constructed example: a fictional stay, an invented file number.',
    lits: 'Figure 2 · Change the number of beds: each ward has twenty beds, free, occupied, leaving today or being cleaned. The counters change, and the whiteboard says what it still knows at that size. Constructed example: a fictional establishment, invented beds.',
    facture: 'Figure 3 · Switch on what is charged to the stay automatically: days, acts, theatre, pharmacy, laboratory, imaging. A line that is on reaches the discharge invoice by itself; a line that is off stays on a paper slip. Units with no currency. Constructed example.',
  },
  ar: {
    dossier: 'الشكل 1 · اختاروا لحظة من الإقامة: القبول، المصلحة، قاعة العمليات، الخروج. يتقدّم السوار، ويكسب الملف نفسه الصفحات التي تضيفها كل مصلحة، مع اسم من يكتبها. وفي الأسفل، اللحظة نفسها على الورق. مثال مركّب: إقامة متخيَّلة، ورقم ملف مخترَع.',
    lits: 'الشكل 2 · غيّروا عدد الأسرّة: في كل مصلحة عشرون سريراً، شاغرة أو مشغولة أو يغادر أصحابها اليوم أو قيد التنظيف. تتغيّر العدّادات، وتقول السبّورة البيضاء ما تزال تعرفه عند هذا الحجم. مثال مركّب: مؤسسة متخيَّلة، وأسرّة مخترَعة.',
    facture: 'الشكل 3 · فعّلوا ما يُحمَّل على الإقامة آلياً: أيام الإقامة، والأعمال الطبية، وقاعة العمليات، والصيدلية، والمخبر، والتصوير. السطر المفعَّل يصل وحده إلى فاتورة الخروج؛ والسطر المطفأ يبقى في وصل ورقي. الوحدات دون عملة. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = HS[locale] || HS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      dossier: { svg: dossier(e.dossier, rtl), caption: t.dossier, alt: e.dossier.alt, controls: dossierControls(locale) },
      lits: { svg: lits(e.lits, rtl), caption: t.lits, alt: e.lits.alt, controls: litsControls(locale) },
      facture: { svg: facture(e.facture, rtl), caption: t.facture, alt: e.facture.alt, controls: factureControls(locale) },
    },
  };
}
