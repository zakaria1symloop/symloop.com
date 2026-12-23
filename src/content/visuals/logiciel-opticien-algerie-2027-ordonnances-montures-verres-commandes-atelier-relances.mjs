import { coverArt, etabli, presentoir, saisie, etabliControls, presentoirControls, saisieControls, STRINGS as OS } from './custom/opticien.mjs';
export const slug = 'logiciel-opticien-algerie-2027-ordonnances-montures-verres-commandes-atelier-relances';
const T = {
  fr: {
    saisie: 'Figure 1 · Activez ce qui est saisi une fois dans la commande client et repris ensuite : le client, les valeurs de l’ordonnance, les mesures, la monture, les verres, l’acompte. Une information activée remplit la commande au fournisseur de verres, la fiche d’atelier et le bon de retrait ; une information éteinte se retape à la main, à chaque endroit où elle est demandée. Exemple construit : aucune valeur d’ordonnance n’est dessinée.',
    etabli: 'Figure 2 · Choisissez où en est la paire : commande prise, verres commandés, à l’atelier, prêtes. Le dessin montre la paire à cette étape sur l’établi (la monture mise de côté, les verres en route, un verre monté et l’autre en cours de taille, la paire contrôlée) et, en dessous, ce que voient le client, l’atelier et la caisse. Exemple construit : un total de 100 unités et un acompte de 40, sans devise.',
    presentoir: 'Figure 3 · Faites varier le nombre de montures au magasin : les présentoirs se remplissent, pièce par pièce, avec les montures exposées, celles en réserve, celles mises de côté pour un client et celles qui n’ont pas été vendues depuis longtemps. Sous le dessin, le comptage annuel sur papier dit ce qu’il sait encore à cette taille. Exemple construit : une répartition inventée, la même à chaque taille.',
  },
  en: {
    saisie: 'Figure 1 · Switch on what is entered once in the customer order and reused afterwards: the customer, the values of the prescription, the measurements, the frame, the lenses, the deposit. A piece of information that is on fills the order to the lens supplier, the workshop sheet and the pick-up slip; one that is off is retyped by hand, in every place that needs it. Constructed example: no prescription value is drawn.',
    etabli: 'Figure 2 · Choose where the pair stands: order taken, lenses ordered, in the workshop, ready. The drawing shows the pair at that stage on the bench (the frame set aside, the lenses on the way, one lens fitted and the other being edged, the pair checked) and, under it, what the customer, the workshop and the till see. Constructed example: a total of 100 units and a deposit of 40, with no currency.',
    presentoir: 'Figure 3 · Change the number of frames in the shop: the display racks fill up, piece by piece, with the frames on display, those in reserve, those set aside for a customer and those not sold for a long time. Under the drawing, the yearly count on paper says what it still knows at that size. Constructed example: an invented split, the same at every size.',
  },
  ar: {
    saisie: 'الشكل 1 · فعّلوا ما يُدخَل مرة واحدة في طلبية الزبون ثم يُعاد استعماله: الزبون، وقيم الوصفة، والقياسات، والإطار، والعدسات، والعربون. المعلومة المفعَّلة تملأ طلبية مورّد العدسات وبطاقة الورشة ووصل الاستلام؛ والمعلومة المطفأة تُعاد كتابتها باليد، في كل موضع يحتاج إليها. مثال مركّب: لا تُرسم أي قيمة من الوصفة.',
    etabli: 'الشكل 2 · اختاروا أين وصلت النظارة: أُخذت الطلبية، طُلبت العدسات، في الورشة، جاهزة. يُظهر الرسم النظارة في تلك المرحلة على طاولة العمل (الإطار المحجوز، والعدسات في الطريق، وعدسة مركَّبة وأخرى تُقصّ، والنظارة بعد المراقبة)، وتحته ما يراه الزبون والورشة والصندوق. مثال مركّب: مجموع من مئة وحدة وعربون من أربعين، دون عملة.',
    presentoir: 'الشكل 3 · غيّروا عدد الإطارات في المحل: تمتلئ حوامل العرض، قطعة قطعة، بالإطارات المعروضة، والتي في الاحتياط، والمحجوزة لزبون، والتي لم تُبَع منذ مدة طويلة. وتحت الرسم، يقول الجرد السنوي على الورق ما يزال يعرفه عند هذا الحجم. مثال مركّب: توزيع مخترَع، هو نفسه عند كل حجم.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = OS[locale] || OS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      saisie: { svg: saisie(e.saisie, rtl), caption: t.saisie, alt: e.saisie.alt, controls: saisieControls(locale) },
      etabli: { svg: etabli(e.etabli, rtl), caption: t.etabli, alt: e.etabli.alt, controls: etabliControls(locale) },
      presentoir: { svg: presentoir(e.presentoir, rtl), caption: t.presentoir, alt: e.presentoir.alt, controls: presentoirControls(locale) },
    },
  };
}
