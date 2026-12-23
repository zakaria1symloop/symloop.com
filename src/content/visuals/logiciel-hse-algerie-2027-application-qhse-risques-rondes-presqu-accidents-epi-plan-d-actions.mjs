import { coverArt, mois, actions, risque, ronde, carte, moisControls, actionsControls, risqueControls, carteControls, STRINGS as SS } from './custom/hse.mjs';
export const slug = 'logiciel-hse-algerie-2027-application-qhse-risques-rondes-presqu-accidents-epi-plan-d-actions';
const iso = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    mois: 'Figure 1 · Faites avancer les mois. Les signalements reçus passent de 4 à 24 par mois, les dangers encore ouverts de 28 à 8. Au premier mois, le panneau affiche 30 jours sans accident alors que 28 dangers sont ouverts : il ne les voit pas. Exemple construit : six mois et nombres inventés.',
    actions: 'Figure 2 · Vingt actions décidées, quatre joints. Sans responsable, 7 fuient ; sans date, 5 ; sans preuve, 3 ; sans vérification, 2. Avec les quatre joints, 18 sont vraiment réglées et 2 restent en cours ; sans aucun, une seule est réglée. Exemple construit : actions et pertes inventées.',
    risque: 'Figure 3 · Une personne charge des palettes au bord d’une mezzanine. Choisissez une mesure : sans rien changer, 20 ; avec un panneau, 15 ; avec un garde-corps, 10 ; en faisant la tâche au sol, 4. Exemple construit : grille, seuils et notes inventés, à remplacer par ceux de l’entreprise.',
    ronde: 'Figure 4 · Le plan d’un atelier et sa ronde de 8 points. De l’huile est vue au point 6 le lundi, puis le jeudi. La ronde dure 34 minutes, puis 33 ; une feuille remplie au bureau donne 8 réponses en 1 minute. Exemple construit : plan, rondes et minutes inventés.',
    carte: 'Figure 5 · La carte d’équipement d’une personne. Pour décharger un camion, 4 équipements valables sur 4 ; pour travailler en hauteur, 3 sur 4, la date du harnais est passée ; pour poncer, 4 sur 5, le masque n’a jamais été remis. Exemple construit : personne, dates et listes inventées.',
  },
  en: {
    mois: 'Figure 1 · Move the months forward. Reports received go from 4 to 24 a month, dangers still open from 28 to 8. In the first month, the sign shows 30 days without an accident while 28 dangers are open: it does not see them. Constructed example: six months, invented numbers.',
    actions: 'Figure 2 · Twenty decided actions, four joints. Without an owner, 7 leak; without a date, 5; without a proof, 3; without a check, 2. With all four joints, 18 are really settled and 2 are still under way; with none, only one is settled. Constructed example: actions and losses invented.',
    risque: 'Figure 3 · A person loads pallets at the edge of a mezzanine. Choose a measure: changing nothing, 20; with a sign, 15; with a guard rail, 10; doing the task on the ground, 4. Constructed example: grid, thresholds and scores invented, to be replaced by the company’s own.',
    ronde: 'Figure 4 · The plan of a workshop and its round of 8 points. Oil is seen at point 6 on Monday, then on Thursday. The round takes 34 minutes, then 33; a sheet filled in at the desk gives 8 answers in 1 minute. Constructed example: plan, rounds and minutes invented.',
    carte: 'Figure 5 · One person’s equipment card. To unload a truck, 4 valid items out of 4; to work at height, 3 out of 4, the harness is past its date; for sanding, 4 out of 5, the mask was never handed over. Constructed example: person, dates and lists invented.',
  },
  ar: {
    mois: `الشكل ${iso(1)} · قدّموا الأشهر. تنتقل البلاغات الواصلة من ${iso(4)} إلى ${iso(24)} في الشهر، والأخطار التي بقيت مفتوحة من ${iso(28)} إلى ${iso(8)}. في الشهر الأول تعرض اللوحة ${iso(30)} يوماً دون حادث بينما يوجد ${iso(28)} خطراً مفتوحاً: فهي لا تراها. مثال مركّب: الأشهر والأعداد من الخيال.`,
    actions: `الشكل ${iso(2)} · عشرون إجراءً مقرّراً وأربع وصلات. دون مسؤول يتسرّب ${iso(7)}، ودون تاريخ ${iso(5)}، ودون دليل ${iso(3)}، ودون تحقّق ${iso(2)}. بالوصلات الأربع يُسوّى ${iso(18)} فعلاً ويبقى ${iso(2)} قيد الإنجاز؛ ودون أي وصلة لا يُسوّى إلا واحد. مثال مركّب: الإجراءات والتسرّبات من الخيال.`,
    risque: `الشكل ${iso(3)} · شخص يحمّل المنصّات الخشبية عند حافة طابق نصفي. اختاروا إجراءً: دون أي تغيير ${iso(20)}؛ ومع لافتة ${iso(15)}؛ ومع حاجز واقٍ ${iso(10)}؛ وبإنجاز المهمة على الأرض ${iso(4)}. مثال مركّب: الشبكة والحدود والدرجات من الخيال، وتُستبدل بما تعتمده المؤسسة.`,
    ronde: `الشكل ${iso(4)} · مخطّط ورشة وجولتها من ${iso(8)} نقاط. يُشاهَد زيت عند النقطة ${iso(6)} يوم الاثنين، ثم يوم الخميس. تدوم الجولة ${iso(34)} دقيقة ثم ${iso(33)}؛ أما ورقة مُلئت في المكتب فتعطي ${iso(8)} أجوبة في دقيقة واحدة. مثال مركّب: المخطّط والجولتان والدقائق من الخيال.`,
    carte: `الشكل ${iso(5)} · بطاقة معدّات شخص واحد. لتفريغ شاحنة ${iso(4)} معدّات صالحة من ${iso(4)}؛ وللعمل في الارتفاع ${iso(3)} من ${iso(4)}، لأن حزام الأمان تجاوز تاريخه؛ وللصنفرة ${iso(4)} من ${iso(5)}، لأن الكمامة لم تُسلَّم قط. مثال مركّب: الشخص والتواريخ والقوائم من الخيال.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      mois: { svg: mois(e.mois, rtl), caption: t.mois, alt: e.mois.alt, controls: moisControls(locale) },
      actions: { svg: actions(e.actions, rtl), caption: t.actions, alt: e.actions.alt, controls: actionsControls(locale) },
      risque: { svg: risque(e.risque, rtl), caption: t.risque, alt: e.risque.alt, controls: risqueControls(locale) },
      ronde: { svg: ronde(e.ronde, rtl), caption: t.ronde, alt: e.ronde.alt },
      carte: { svg: carte(e.carte, rtl), caption: t.carte, alt: e.carte.alt, controls: carteControls(locale) },
    },
  };
}
