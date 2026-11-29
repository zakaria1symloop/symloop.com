import { matrix } from '../../lib/visuals/index.mjs';
import { cover, parc, jours, appartient, STRINGS as SM } from './custom/societemobile.mjs';
export const slug = 'societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours';
const T = {
  fr: {
    jours: { caption: 'Figure 1 · Les 90 jours qui suivent la publication : un modèle de téléphone qui plante le deuxième jour, quatre versions publiées, 172 avis reçus et 172 réponses. Exemple construit : application, taux, versions et avis fictifs.' },
    appartient: { caption: 'Figure 2 · Six choses à votre nom, dès le début : les deux comptes des stores, la clé de signature, l’hébergement du back-end, la base de données et le code. Le prestataire n’y garde qu’un accès invité, retirable. Répartition type, rôles indicatifs.' },
    parc: { caption: 'Figure 3 · Douze configurations de test, de l’Android d’entrée de gamme à 2 Go jusqu’à l’iPhone récent : quatre échecs trouvés et corrigés avant la publication. Exemple construit : configurations et défauts fictifs.' },
    questions: { caption: 'Figure 4 · Sept questions à poser à chaque société que vous consultez, avec la réponse qui rassure et celle qui doit vous alerter.', alt: 'Matrice de sept questions : la technique et pourquoi, le nom sur les comptes des stores, l’emplacement du serveur et de la base, les téléphones de test, la fréquence des versions installables, le suivi des plantages, la personne qui publie et répond aux avis ; pour chacune, la réponse qui rassure et celle qui doit alerter.' },
  },
  en: {
    jours: { caption: 'Figure 1 · The 90 days after publication: one phone model crashing on day two, four versions shipped, 172 reviews received and 172 replies. Constructed example: fictitious app, rates, versions and reviews.' },
    appartient: { caption: 'Figure 2 · Six things in your name, from the start: both store accounts, the signing key, the back-end hosting, the database and the code. The vendor keeps only an invited, removable access. Typical split, indicative roles.' },
    parc: { caption: 'Figure 3 · Twelve test configurations, from a 2 GB entry-level Android to a recent iPhone: four failures found and fixed before launch. Constructed example: fictitious configurations and defects.' },
    questions: { caption: 'Figure 4 · Seven questions to ask every company you consult, with the reassuring answer and the one that should worry you.', alt: 'Matrix of seven questions: the technology and why, the name on the store accounts, where the server and database live, the test phones, how often an installable build arrives, crash reporting, who publishes and answers reviews; for each, the reassuring answer and the one that should worry you.' },
  },
  ar: {
    jours: { caption: 'الشكل 1 · الأيام التسعون التي تلي النشر: طراز هاتف يتوقف في اليوم الثاني، أربع نسخ منشورة، 172 تقييماً مستلماً و172 رداً. مثال مركَّب: تطبيق ونسب ونسخ وتقييمات خيالية.' },
    appartient: { caption: 'الشكل 2 · ستة أشياء باسمكم منذ البداية: حسابا المتجرين، مفتاح التوقيع، استضافة الخادم الخلفي، قاعدة البيانات، والكود. لا يحتفظ مقدّم الخدمة إلا بوصول مدعوّ قابل للسحب. توزيع نموذجي، والأدوار للتوضيح.' },
    parc: { caption: 'الشكل 3 · اثنا عشر جهاز اختبار، من هاتف أندرويد بسيط بذاكرة 2 غيغابايت إلى آيفون حديث: أربعة أعطال اكتُشفت وأُصلحت قبل النشر. مثال مركَّب: أجهزة وأعطال خيالية.' },
    questions: { caption: 'الشكل 4 · سبعة أسئلة تُطرَح على كل شركة تستشيرونها، مع الجواب المطمئن والجواب الذي يجب أن ينبّهكم.', alt: 'مصفوفة من سبعة أسئلة: التقنية وسببها، الاسم على حسابات المتاجر، مكان الخادم وقاعدة البيانات، هواتف الاختبار، وتيرة النسخ القابلة للتثبيت، متابعة الأعطال، ومن ينشر ويرد على التقييمات؛ ولكل سؤال الجواب المطمئن والجواب الذي يجب أن ينبّهكم.' },
  },
};
// Reader-driven controls (see src/components/blog/Visual.jsx).
function parcControls(k) {
  return { type: 'choice', label: k.label, default: 'entree', options: k.options.map(([value, label]) => ({ value, label })), readout: (v) => k.readouts[v] || k.readouts.entree };
}
function appartientControls(k, rows) {
  return {
    type: 'toggles', label: k.label,
    options: rows.map((r, i) => ({ value: r.key, label: k.options[i], on: false })),
    readout: (state) => {
      const miss = rows.map((r, i) => (state && state[r.key] ? null : k.names[i])).filter(Boolean);
      if (miss.length === rows.length) return k.none;
      if (!miss.length) return k.all;
      const list = miss.length === 1 ? miss[0] : miss.slice(0, -1).join(k.sep) + k.and + miss[miss.length - 1];
      return k.missing(list, miss.length);
    },
  };
}
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SM[locale] || SM.fr;
  const rtl = locale === 'ar';
  return {
    cover: cover(e.cover, rtl),
    figures: {
      jours: { svg: jours(e.jours, rtl), caption: t.jours.caption, alt: e.jours.alt },
      appartient: { svg: appartient(e.appartient, rtl), caption: t.appartient.caption, alt: e.appartient.alt, controls: appartientControls(e.appartient.controls, e.appartient.rows) },
      parc: { svg: parc(e.parc, rtl), caption: t.parc.caption, alt: e.parc.alt, controls: parcControls(e.parc.controls) },
      questions: { svg: matrix({ title: e.questions.title, columns: e.questions.columns, rows: e.questions.rows, rtl }), caption: t.questions.caption, alt: t.questions.alt },
    },
  };
}
