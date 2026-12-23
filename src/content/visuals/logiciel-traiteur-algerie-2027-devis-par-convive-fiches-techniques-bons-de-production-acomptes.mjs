import { coverArt, versions, convives, samedi, retro, retour, convivesControls, samediControls, retourControls, STRINGS as SS } from './custom/traiteur.mjs';
export const slug = 'logiciel-traiteur-algerie-2027-devis-par-convive-fiches-techniques-bons-de-production-acomptes';
const T = {
  fr: {
    versions: 'Figure 1 · La demande de la Famille B. est saisie une fois (mariage, date, lieu, 300 convives, service à table), puis le devis passe par trois versions : la V2 retire les fruits et monte à 320 convives, la V3 descend à 280 et elle est acceptée. En dessous, le nombre de convives dans le temps, la date limite du 05/06, et les 12 convives de plus demandés le 09/06, enregistrés comme demande de modification. Exemple construit : client, menus, nombres et dates inventés.',
    convives: 'Figure 2 · Faites varier les convives confirmés, de 80 à 480 : la fiche technique donne la portion (100 g de semoule, 150 g d’agneau, 2 bourek), le bon de production multiplie, le plan de salle se remplit de tables de 10, et les plateaux (1 pour 8) et les serveurs (1 pour 20) se comptent. Exemple construit : menu, quantités et ratios inventés ; ce sont des réglages du traiteur.',
    samedi: 'Figure 3 · Choisissez la situation du samedi : un seul événement, un deuxième qui passe, un deuxième qui demande le four pendant que le premier cuit, ou le camion pendant qu’il livre. La vérification de capacité marque le chevauchement, laisse le deuxième en option et montre les heures libres. Exemple construit : clients, heures et ressources inventés.',
    retro: 'Figure 4 · Le rétroplanning d’un mariage servi le samedi à 20:00, compté à rebours en cinq colonnes, de J-3 au soir de l’événement : chaque fiche technique porte son délai, et chaque poste reçoit sa liste du jour. Exemple construit : tâches, délais et dates inventés.',
    retour: 'Figure 5 · Cochez les lignes revenues au complet : la liste de chargement du mariage devient la liste de retour, avec ce qui est parti, ce qui est revenu et l’écart ; le compte des lignes complètes, les pièces revenues sur 686 et les manquants rattachés à l’événement se mettent à jour. Exemple construit : articles et quantités inventés.',
  },
  en: {
    versions: 'Figure 1 · The request from Family B. is entered once (wedding, date, venue, 300 guests, served at the table), then the quote goes through three versions: V2 removes the fruit and rises to 320 guests, V3 comes down to 280 and is accepted. Below, the guest count over time, the cut-off date of 05/06, and the 12 extra guests asked for on 09/06, recorded as a change request. Constructed example: client, menus, numbers and dates invented.',
    convives: 'Figure 2 · Change the confirmed guests, from 80 to 480: the recipe sheet gives the portion (100 g of semolina, 150 g of lamb, 2 bourek), the production sheet multiplies, the hall plan fills with tables of 10, and trays (1 for 8) and servers (1 for 20) are counted. Constructed example: menu, quantities and ratios invented; they are the caterer’s settings.',
    samedi: 'Figure 3 · Choose Saturday’s situation: one event only, a second one that fits, a second one asking for the oven while the first is cooking, or for the van while it is delivering. The capacity check marks the overlap, leaves the second event as an option and shows the free hours. Constructed example: clients, hours and resources invented.',
    retro: 'Figure 4 · The backward schedule of a wedding served on Saturday at 20:00, counted back in five columns, from D-3 to the evening of the event: each recipe sheet carries its lead time, and each station gets its list for the day. Constructed example: tasks, lead times and dates invented.',
    retour: 'Figure 5 · Tick the lines that came back complete: the wedding’s loading list becomes the return list, with what went out, what came back and the gap; the count of complete lines, the pieces back out of 686 and the missing items attached to the event update. Constructed example: items and quantities invented.',
  },
  ar: {
    versions: 'الشكل 1 · يُدخَل طلب العائلة ب. مرة واحدة (عرس، والتاريخ، والمكان، و300 مدعوّ، والخدمة على الطاولة)، ثم يمرّ عرض السعر بثلاث نسخ: النسخة V2 تحذف الفواكه وترتفع إلى 320 مدعوّاً، والنسخة V3 تنزل إلى 280 ويقبلها الزبون. وتحتها عدد المدعوّين عبر الزمن، وآخر أجل يوم 05/06، و12 مدعوّاً إضافياً طُلبوا يوم 09/06 وسُجّلوا طلبَ تعديل. مثال مركّب: الزبون والقوائم والأعداد والتواريخ مخترَعة.',
    convives: 'الشكل 2 · غيّروا عدد المدعوّين المؤكَّدين، من 80 إلى 480: تعطي البطاقة التقنية الحصة (100 غ من السميد، و150 غ من لحم الخروف، وقطعتا بوراك)، وتضرب ورقة الإنتاج، ويمتلئ مخطط القاعة بطاولات من 10، وتُعدّ الصواني (واحدة لكل 8) والنُّدُل (واحد لكل 20). مثال مركّب: القائمة والكميات والنِّسب مخترَعة؛ وهي إعدادات يضبطها ممون الحفلات.',
    samedi: 'الشكل 3 · اختاروا حالة يوم السبت: مناسبة واحدة، أو ثانية تمرّ، أو ثانية تطلب الفرن بينما تُطهى الأولى، أو الشاحنة بينما توصل. يعلّم التحقّق من الطاقة التداخل، ويُبقي المناسبة الثانية خياراً، ويُظهر الساعات الشاغرة. مثال مركّب: الزبائن والساعات والموارد مخترَعة.',
    retro: 'الشكل 4 · التخطيط العكسي لعرس تُقدَّم خدمته يوم السبت على 20:00، معدود تنازلياً في خمسة أعمدة، من ثلاثة أيام قبله إلى مساء المناسبة: كل بطاقة تقنية تحمل مهلتها، وكل مركز يتلقّى قائمة يومه. مثال مركّب: المهام والمهل والتواريخ مخترَعة.',
    retour: 'الشكل 5 · أشّروا الأسطر التي عادت كاملة: قائمة تحميل العرس تصير قائمة الإرجاع، بما خرج وما عاد والفارق؛ ويتحدّث عدد الأسطر الكاملة، والقطع العائدة من 686، والناقص المربوط بالمناسبة. مثال مركّب: الأصناف والكميات مخترَعة.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      versions: { svg: versions(e.versions, rtl), caption: t.versions, alt: e.versions.alt },
      convives: { svg: convives(e.convives, rtl), caption: t.convives, alt: e.convives.alt, controls: convivesControls(locale) },
      samedi: { svg: samedi(e.samedi, rtl), caption: t.samedi, alt: e.samedi.alt, controls: samediControls(locale) },
      retro: { svg: retro(e.retro, rtl), caption: t.retro, alt: e.retro.alt },
      retour: { svg: retour(e.retour, rtl), caption: t.retour, alt: e.retour.alt, controls: retourControls(locale) },
    },
  };
}
