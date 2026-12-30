import { coverArt, releve, coulissant, debit, etapes, pose, coulissantControls, debitControls, etapesControls, STRINGS as SS } from './custom/menuiserie.mjs';
export const slug = 'logiciel-menuiserie-aluminium-pvc-algerie-2027-devis-par-chassis-debit-des-barres-vitrage-pose';
const iso = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    releve: 'Figure 1 · Le relevé de l’ouverture O2 chez Client A est saisi sur un téléphone, sans réseau, puis envoyé ; le devis D-112 se construit ouverture par ouverture, chaque ligne avec son dessin (O1 coulissant 2 vantaux, O2 un vantail avec imposte fixe, appui, poignée et paumelles, O3 porte-fenêtre 2 vantaux) ; la version 2 change la largeur de O3 de 1 400 à 1 200 mm, et Client A accepte la version 2. Exemple construit : client, ouvertures, cotes et dates inventés.',
    coulissant: 'Figure 2 · Faites varier la largeur du tableau de 1 000 à 2 400 mm : le coulissant à deux vantaux se redessine, et la fiche de débit recalcule chaque longueur comme une cote moins une déduction (dormant L − 10 et H − 10, ouvrants L ÷ 2 − 30 et H − 70, vitrage L ÷ 2 − 110 et H − 150). À 1 600 mm : 13,16 m de profilés et deux vitrages de 690 × 1 050 mm. Exemple construit : déductions et hauteur de 1 200 mm réglées pour l’exemple ; chaque série a les siennes.',
    debit: 'Figure 3 · Choisissez une façon de couper les seize coupes de dormant de quatre châssis de la commande C-07, sur des barres de 6 000 mm avec un trait de scie de 4 mm compté à chaque coupe : châssis par châssis, 4 barres et 6 896 mm de chutes (3 gardées au rack, 1 perdue) ; toute la commande ensemble, 3 barres et 896 mm de chutes (1 gardée au rack, 2 perdues). Exemple construit : barre, trait de scie et minimum de 500 mm pour garder une chute réglés pour l’exemple.',
    etapes: 'Figure 4 · Cochez les étapes faites pour le châssis 3 de la commande C-07 : coupé, usiné, assemblé, vitré, contrôlé, emballé. Le châssis se construit couche par couche, le compte sur 6 se met à jour, et il n’est prêt à poser que quand les six étapes sont validées. Exemple construit : châssis, commande, heures et étapes de l’exemple.',
    pose: 'Figure 5 · Une semaine de pose, du dimanche au jeudi, pour deux équipes et quatre chantiers : lundi à 08:00, les deux équipes étaient prévues au Chantier B pendant que les 4 châssis prêts de Client C attendaient ; le logiciel le signale à la saisie et l’Équipe 2 passe au Chantier C. Le rapport de pose du Chantier B (9 châssis sur 9, 0 moustiquaire sur 3) ouvre trois réserves, planifiées jeudi, et le chantier reste ouvert. Exemple construit : équipes, chantiers et jours inventés.',
  },
  en: {
    releve: 'Figure 1 · The measurement of opening O2 at Client A is entered on a phone, with no network, then sent; quote D-112 is built opening by opening, each line with its drawing (O1 two-sash sliding window, O2 one sash with a fixed fanlight, sill, handle and hinges, O3 two-leaf French window); version 2 changes the width of O3 from 1 400 to 1 200 mm, and Client A accepts version 2. Constructed example: client, openings, dimensions and dates invented.',
    coulissant: 'Figure 2 · Change the width of the opening from 1 000 to 2 400 mm: the two-sash sliding window is redrawn, and the cutting sheet recalculates each length as a dimension minus a deduction (frame L − 10 and H − 10, sashes L ÷ 2 − 30 and H − 70, glass L ÷ 2 − 110 and H − 150). At 1 600 mm: 13.16 m of profiles and two glass panes of 690 × 1 050 mm. Constructed example: deductions and the 1 200 mm height set for the example; every series has its own.',
    debit: 'Figure 3 · Choose a way to cut the sixteen frame cuts of four frames of order C-07, on bars of 6 000 mm with a 4 mm saw blade counted at every cut: frame by frame, 4 bars and 6 896 mm of offcuts (3 kept in the rack, 1 lost); the whole order together, 3 bars and 896 mm of offcuts (1 kept in the rack, 2 lost). Constructed example: bar, blade and the 500 mm minimum for keeping an offcut set for the example.',
    etapes: 'Figure 4 · Tick the stages done for frame 3 of order C-07: cut, machined, assembled, glazed, checked, packed. The frame builds up layer by layer, the count out of 6 updates, and it is ready to fit only when all six stages are confirmed. Constructed example: frame, order, times and stages of the example.',
    pose: 'Figure 5 · A fitting week, Sunday to Thursday, for two teams and four sites: on Monday at 08:00, both teams were scheduled at Site B while Client C’s 4 ready frames were waiting; the software flags it when it is entered and Team 2 moves to Site C. The fitting report of Site B (9 frames of 9, 0 mosquito screens of 3) opens three snag items, scheduled on Thursday, and the site stays open. Constructed example: teams, sites and days invented.',
  },
  ar: {
    releve: `الشكل 1 · مقاسات الفتحة ${iso('O2')} لدى الزبون أ تُدخَل على هاتف، دون شبكة، ثم تُرسَل؛ ويُبنى عرض السعر ${iso('D-112')} فتحةً بفتحة، كل سطر برسمه (${iso('O1')} نافذة منزلقة بدرفتين، و${iso('O2')} درفة واحدة مع جزء علوي ثابت وعتبة ومقبض ومفصّلات، و${iso('O3')} باب نافذة بدرفتين)؛ والنسخة الثانية تغيّر عرض ${iso('O3')} من ${iso('1 400')} إلى ${iso('1 200')} مم، ويقبل الزبون أ النسخة الثانية. مثال مركّب: الزبون والفتحات والمقاسات والتواريخ مخترَعة.`,
    coulissant: `الشكل 2 · غيّروا عرض الفتحة من ${iso('1 000')} إلى ${iso('2 400')} مم: تُعاد رسم النافذة المنزلقة بدرفتين، وتعيد ورقة التقطيع حساب كل طول على أنه مقاس ناقص خصم (الإطار الثابت ${iso('L − 10')} و${iso('H − 10')}، والدرفتان ${iso('L ÷ 2 − 30')} و${iso('H − 70')}، والزجاج ${iso('L ÷ 2 − 110')} و${iso('H − 150')}). عند ${iso('1 600')} مم: ${iso('13.16')} م من البروفيلات ولوحا زجاج مقاس كل منهما ${iso('690 × 1 050')} مم. مثال مركّب: الخصومات والارتفاع ${iso('1 200')} مم مضبوطة للمثال؛ ولكل سلسلة خصوماتها.`,
    debit: `الشكل 3 · اختاروا طريقة قطع القطع الست عشرة للإطارات الثابتة لأربعة إطارات من الطلبية ${iso('C-07')}، على قضبان طولها ${iso('6 000')} مم مع احتساب شفرة منشار سُمكها ${iso(4)} مم عند كل قطع: إطاراً بإطار، أربعة قضبان و${iso('6 896')} مم من البقايا (ثلاث محفوظة في الرفّ وواحدة ضائعة)؛ والطلبية كاملة معاً، ثلاثة قضبان و${iso(896)} مم من البقايا (واحدة محفوظة في الرفّ واثنتان ضائعتان). مثال مركّب: القضيب والشفرة والحدّ الأدنى ${iso(500)} مم لحفظ البقية مضبوطة للمثال.`,
    etapes: `الشكل 4 · أشّروا المراحل المنجزة للإطار ${iso(3)} من الطلبية ${iso('C-07')}: القطع، والتشغيل، والتجميع، والتزجيج، والمراقبة، والتغليف. يُبنى الإطار طبقةً بطبقة، ويتحدّث العدد من ${iso(6)}، ولا يصير جاهزاً للتركيب إلا حين تُؤكَّد المراحل الست. مثال مركّب: الإطار والطلبية والساعات ومراحل المثال.`,
    pose: `الشكل 5 · أسبوع تركيب، من الأحد إلى الخميس، لفريقين وأربعة مواقع: يوم الإثنين على ${iso('08:00')}، كان الفريقان مبرمَجين في الموقع ب بينما كانت إطارات الزبون ج الأربعة الجاهزة تنتظر؛ وينبّه البرنامج إلى ذلك لحظة الإدخال وينتقل الفريق ${iso(2)} إلى الموقع ج. وتقرير التركيب للموقع ب (${iso('9 / 9')} إطارات، و${iso('0 / 3')} ناموسيات) يفتح ثلاثة نواقص، مبرمَجة يوم الخميس، ويبقى الموقع مفتوحاً. مثال مركّب: الفرق والمواقع والأيام مخترَعة.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      releve: { svg: releve(e.releve, rtl), caption: t.releve, alt: e.releve.alt },
      coulissant: { svg: coulissant(e.coulissant, rtl), caption: t.coulissant, alt: e.coulissant.alt, controls: coulissantControls(locale) },
      debit: { svg: debit(e.debit, rtl), caption: t.debit, alt: e.debit.alt, controls: debitControls(locale) },
      etapes: { svg: etapes(e.etapes, rtl), caption: t.etapes, alt: e.etapes.alt, controls: etapesControls(locale) },
      pose: { svg: pose(e.pose, rtl), caption: t.pose, alt: e.pose.alt },
    },
  };
}
