import { coverArt, semaine, assistant, dossier, semaineControls, assistantControls, dossierControls, STRINGS as AS } from './custom/avocat.mjs';
export const slug = 'logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee';
const T = {
  fr: {
    dossier: 'Figure 1 · Activez ce que le dossier contient : parties, calendrier, documents, journal, temps passé, notes d’honoraires. Un élément activé entre dans la chemise ; un élément éteint reste là où il vit aujourd’hui, sous la chemise. Les deux compteurs disent combien d’éléments sont au même endroit, et à combien d’endroits il faut chercher. Exemple construit : un dossier fictif, un numéro inventé.',
    semaine: 'Figure 2 · Faites varier le nombre de dossiers ouverts : la semaine du cabinet se remplit d’audiences et d’échéances, toutes saisies par l’avocat. Les compteurs changent, et l’agenda papier, ouvert au mardi matin, dit ce qu’il peut encore tenir sur ses trois lignes. Exemple construit : un cabinet fictif, des dates inventées.',
    assistant: 'Figure 3 · Choisissez une question posée à l’assistant privé du cabinet : retrouver un acte, résumer un dossier, préparer un projet. Le dessin montre l’étagère du cabinet d’où vient la réponse, le passage cité, et l’étape où l’avocat relit et valide. Le modèle est dans les murs du cabinet. Exemple construit : des dossiers fictifs, des numéros inventés.',
  },
  en: {
    dossier: 'Figure 1 · Switch on what the case file contains: parties, calendar, documents, journal, time spent, fee notes. An item that is on enters the folder; an item that is off stays where it lives today, under the folder. The two counters say how many items are in one place, and in how many places you have to look. Constructed example: a fictional file, an invented number.',
    semaine: 'Figure 2 · Change the number of open cases: the firm’s week fills with hearings and deadlines, all typed by the lawyer. The counters change, and the paper diary, open at Tuesday morning, says what it can still hold on its three lines. Constructed example: a fictional firm, invented dates.',
    assistant: 'Figure 3 · Choose a question put to the firm’s private assistant: find a past draft, summarise a file, prepare a draft. The drawing shows the shelf of the firm the answer comes from, the passage cited, and the step where the lawyer rereads and validates. The model is inside the firm’s walls. Constructed example: fictional files, invented numbers.',
  },
  ar: {
    dossier: 'الشكل 1 · فعّلوا ما يتضمّنه الملف: الأطراف، والرزنامة، والوثائق، والسجلّ، والوقت المستغرَق، ومذكرات الأتعاب. العنصر المفعَّل يدخل الحافظة؛ والعنصر المطفأ يبقى حيث يعيش اليوم، تحت الحافظة. والعدّادان يقولان كم عنصراً في مكان واحد، وفي كم مكان يجب البحث. مثال مركّب: ملف متخيَّل، ورقم مخترَع.',
    semaine: 'الشكل 2 · غيّروا عدد الملفات المفتوحة: يمتلئ أسبوع المكتب بالجلسات والآجال، وكلها يُدخلها المحامي. تتغيّر العدّادات، والمفكّرة الورقية، المفتوحة على صباح الثلاثاء، تقول ما تزال تسعه أسطرها الثلاثة. مثال مركّب: مكتب متخيَّل، ومواعيد مخترَعة.',
    assistant: 'الشكل 3 · اختاروا سؤالاً يُطرح على مساعد المكتب الخاص: العثور على محرَّر سابق، أو تلخيص ملف، أو تحضير مسودة. يُظهر الرسم رفّ المكتب الذي يأتي منه الجواب، والمقطع المستشهَد به، والمرحلة التي يراجع فيها المحامي ويصادق. والنموذج داخل جدران المكتب. مثال مركّب: ملفات متخيَّلة، وأرقام مخترَعة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = AS[locale] || AS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      dossier: { svg: dossier(e.dossier, rtl), caption: t.dossier, alt: e.dossier.alt, controls: dossierControls(locale) },
      semaine: { svg: semaine(e.semaine, rtl), caption: t.semaine, alt: e.semaine.alt, controls: semaineControls(locale) },
      assistant: { svg: assistant(e.assistant, rtl), caption: t.assistant, alt: e.assistant.alt, controls: assistantControls(locale) },
    },
  };
}
