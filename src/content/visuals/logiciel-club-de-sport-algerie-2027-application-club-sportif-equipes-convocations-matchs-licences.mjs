import { coverArt, convocation, minutes, terrains, saison, dossier, convocationControls, minutesControls, terrainsControls, saisonControls, dossierControls, STRINGS as SS } from './custom/club-sport.mjs';
export const slug = 'logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences';
const iso = (x) => '\u2066' + x + '\u2069';
const T = {
  fr: {
    convocation: 'Figure 1 · Seize crochets, un par joueur convoqué, le jeudi soir. Par un groupe de messages : 60 messages, 7 réponses connues, 9 joueurs dont on ne sait rien. Par l’application : 13 oui, 1 non, 1 blessé, soit 15 réponses, et 2 remplaçants appelés. Exemple construit : équipe et réponses inventées.',
    minutes: 'Figure 2 · Donnez des minutes aux trois remplaçants. Sept joueurs pendant 60 minutes font 420 minutes, partagées entre 10 enfants. À 20 minutes par remplaçant, les six titulaires en jouent 50 ; à 40, les neuf joueurs de champ jouent autant. Exemple construit : match inventé.',
    terrains: 'Figure 3 · Un mercredi, trois équipes veulent le même terrain à 17 h. Activez ce que le calendrier sait faire : partager le terrain, ouvrir la salle, décaler à 18 h 30. Avec une seule possibilité, une équipe reste devant la grille ; avec deux, aucune. Exemple construit : club inventé.',
    saison: 'Figure 4 · Trois lignes d’eau pour trois groupes d’âge, quatre saisons. Lina change de groupe deux fois ; son dossier la suit : 48 + 55 + 60 + 24 = 187 présences, sans rien retaper. Exemple construit : enfants, groupes et nombres inventés.',
    dossier: 'Figure 5 · Huit joueurs avant un match : 6 prêts, 2 pas prêts. L’entraîneur voit seulement cela ; le secrétariat voit le document et la date ; un parent ne voit que son enfant. Exemple construit : enfants, documents et dates inventés.',
  },
  en: {
    convocation: 'Figure 1 · Sixteen hooks, one per player called up, on Thursday evening. Through a messaging group: 60 messages, 7 known answers, 9 players nobody knows about. Through the app: 13 yes, 1 no, 1 injured, so 15 answers, and 2 reserves called. Constructed example: invented team and answers.',
    minutes: 'Figure 2 · Give the three substitutes minutes. Seven players for 60 minutes make 420 minutes, shared between 10 children. At 20 minutes per substitute, the six starters play 50; at 40, the nine outfield players play the same time. Constructed example: invented match.',
    terrains: 'Figure 3 · One Wednesday, three teams want the same pitch at 17:00. Switch on what the calendar can do: split the pitch, open the hall, move to 18:30. With a single possibility, one team stays outside the gate; with two, none does. Constructed example: invented club.',
    saison: 'Figure 4 · Three lanes for three age groups, four seasons. Lina changes group twice; her file follows her: 48 + 55 + 60 + 24 = 187 sessions attended, with nothing typed again. Constructed example: invented children, groups and numbers.',
    dossier: 'Figure 5 · Eight players before a match: 6 ready, 2 not ready. The coach sees only that; the office sees the document and the date; a parent sees only their own child. Constructed example: invented children, documents and dates.',
  },
  ar: {
    convocation: `الشكل ${iso(1)} · ست عشرة علّاقة، واحدة لكل لاعب مستدعى، مساء الخميس. عبر مجموعة رسائل: ${iso(60)} رسالة، و${iso(7)} أجوبة معروفة، و${iso(9)} لاعبين لا نعرف عنهم شيئاً. وعبر التطبيق: ${iso(13)} نعم، و${iso(1)} لا، و${iso(1)} مصاب، أي ${iso(15)} جواباً، مع لاعبين احتياطيين. مثال مركّب: الفريق والأجوبة من الخيال.`,
    minutes: `الشكل ${iso(2)} · أعطوا البدلاء الثلاثة دقائق. سبعة لاعبين مدة ${iso(60)} دقيقة يساوون ${iso(420)} دقيقة يتقاسمها ${iso(10)} أطفال. حين يلعب كل بديل ${iso(20)} دقيقة يلعب كل أساسي من الستة ${iso(50)}؛ وعند ${iso(40)} يلعب اللاعبون التسعة الوقت نفسه. مثال مركّب: مباراة من الخيال.`,
    terrains: `الشكل ${iso(3)} · يوم أربعاء، ثلاثة فرق تريد الملعب نفسه على ${iso('17:00')}. فعّلوا ما يستطيعه الجدول: قسمة الملعب، أو فتح القاعة، أو التأخير إلى ${iso('18:30')}. بإمكانية واحدة يبقى فريق أمام البوابة، وباثنتين لا يبقى أحد. مثال مركّب: نادٍ من الخيال.`,
    saison: `الشكل ${iso(4)} · ثلاثة أروقة لثلاث مجموعات عمرية، وأربعة مواسم. تغيّر لينا مجموعتها مرتين ويتبعها ملفّها: ${iso('48 + 55 + 60 + 24 = 187')} حضوراً دون إعادة كتابة أي شيء. مثال مركّب: الأطفال والمجموعات والأعداد من الخيال.`,
    dossier: `الشكل ${iso(5)} · ثمانية لاعبين قبل مباراة: ${iso(6)} جاهزون و${iso(2)} غير جاهزين. المدرّب لا يرى إلا ذلك؛ والأمانة ترى الوثيقة والتاريخ؛ والوليّ لا يرى إلا ابنه. مثال مركّب: الأطفال والوثائق والتواريخ من الخيال.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      convocation: { svg: convocation(e.convocation, rtl), caption: t.convocation, alt: e.convocation.alt, controls: convocationControls(locale) },
      minutes: { svg: minutes(e.minutes, rtl), caption: t.minutes, alt: e.minutes.alt, controls: minutesControls(locale) },
      terrains: { svg: terrains(e.terrains, rtl), caption: t.terrains, alt: e.terrains.alt, controls: terrainsControls(locale) },
      saison: { svg: saison(e.saison, rtl), caption: t.saison, alt: e.saison.alt, controls: saisonControls(locale) },
      dossier: { svg: dossier(e.dossier, rtl), caption: t.dossier, alt: e.dossier.alt, controls: dossierControls(locale) },
    },
  };
}
