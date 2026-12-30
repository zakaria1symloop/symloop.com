import { coverArt, mur, doute, sol, tissus, acheteurs, murControls, douteControls, solControls, tissusControls, acheteursControls, STRINGS as SS } from './custom/ra-catalogue.mjs';
export const slug = 'application-realite-augmentee-algerie-2027-creer-application-ar-meuble-chez-soi-visite-virtuelle-3d';
const T = {
  fr: {
    mur: 'Figure 1 · Le mur et la porte. Canapé de 228 cm, mur de 240 cm : 240 − 228 = 12, soit 6 cm de chaque côté. Porte de 78 cm : 80 cm avec les pieds, il reste dehors ; 72 cm sans les pieds, il entre. Exemple construit.',
    doute: 'Figure 2 · Cinq doutes, cinq pages. La taille et l’accord avec la pièce demandent la réalité augmentée, 2 doutes sur 5. Les autres : configurateur 3D, visite virtuelle, vidéo. Exemple construit.',
    sol: 'Figure 3 · Le sol vu d’en haut. Carrelage blanc : 3 points utiles pour 12 nécessaires, la table virtuelle dérive. Tapis à motifs : 26, elle reste en place. Miroir : 21 − 12 = 9, elle dérive. Exemple construit, nombres inventés.',
    tissus: 'Figure 4 · 40 meubles et 12 tissus. Un fichier par combinaison : 40 × 12 = 480. Modèles et matières séparés : 40 + 12 = 52. Un tissu disparaît : 40 fichiers à reprendre, contre 1. Exemple construit.',
    acheteurs: 'Figure 5 · Quatre acheteurs, une page. Cotes et modèle 3D : 2 sur 4 peuvent décider, 1 voit le canapé chez soi. Avec la version légère et la photo : 4 et 2. Cotes et photo seulement : 4 et 0. Exemple construit.',
  },
  en: {
    mur: 'Figure 1 · The wall and the door. A 228 cm sofa, a 240 cm wall: 240 − 228 = 12, so 6 cm on each side. A 78 cm door: 80 cm with the legs on, it stays outside; 72 cm with the legs off, it goes in. Constructed example.',
    doute: 'Figure 2 · Five doubts, five pages. Size and the match with the room call for augmented reality, 2 doubts out of 5. The others: 3D configurator, virtual tour, video. Constructed example.',
    sol: 'Figure 3 · The floor from above. White tiles: 3 useful points for 12 needed, the virtual table drifts. Patterned rug: 26, it stays in place. Mirror: 21 − 12 = 9, it drifts. Constructed example, invented numbers.',
    tissus: 'Figure 4 · 40 pieces and 12 fabrics. One file per combination: 40 × 12 = 480. Models and materials kept apart: 40 + 12 = 52. A fabric is withdrawn: 40 files to redo, against 1. Constructed example.',
    acheteurs: 'Figure 5 · Four buyers, one page. Dimensions and 3D model: 2 of 4 can decide, 1 sees the sofa at home. With the light version and the photo: 4 and 2. Dimensions and photo only: 4 and 0. Constructed example.',
  },
  ar: {
    mur: 'الشكل 1 · الجدار والباب. أريكة عرضها 228 سم وجدار طوله 240 سم: 240 − 228 = 12، أي 6 سم في كل جهة. وباب عرضه 78 سم: مع الأرجل 80 سم فتبقى خارجاً، ومن دونها 72 سم فتدخل. مثال مركّب.',
    doute: 'الشكل 2 · خمسة شكوك وخمس صفحات. الحجم والانسجام مع الغرفة يحتاجان إلى الواقع المعزز، أي 2 من 5. والباقي: أداة تخصيص ثلاثية الأبعاد، وجولة افتراضية، وفيديو. مثال مركّب.',
    sol: 'الشكل 3 · الأرضية من الأعلى. البلاط الأبيض: النقاط المفيدة 3 والمطلوب 12، فتنزاح الطاولة الافتراضية. السجادة المنقوشة: 26، فتبقى في مكانها. المرآة: 21 − 12 = 9، فتنزاح. مثال مركّب، وأرقام مخترعة.',
    tissus: 'الشكل 4 · 40 قطعة و12 قماشاً. ملف لكل تركيبة: 40 × 12 = 480. النماذج منفصلة عن الخامات: 40 + 12 = 52. وإذا سُحب قماش: الملفات التي تُعاد 40 مقابل 1. مثال مركّب.',
    acheteurs: 'الشكل 5 · أربعة مشترين وصفحة واحدة. القياسات والنموذج: 2 من 4 يستطيعون القرار، و1 يرى الأريكة في بيته. ومع النسخة الخفيفة والصورة: 4 ثم 2. ومع القياسات والصورة فقط: 4 ثم 0. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      mur: { svg: mur(e.mur, rtl), caption: t.mur, alt: e.mur.alt, controls: murControls(locale) },
      doute: { svg: doute(e.doute, rtl), caption: t.doute, alt: e.doute.alt, controls: douteControls(locale) },
      sol: { svg: sol(e.sol, rtl), caption: t.sol, alt: e.sol.alt, controls: solControls(locale) },
      tissus: { svg: tissus(e.tissus, rtl), caption: t.tissus, alt: e.tissus.alt, controls: tissusControls(locale) },
      acheteurs: { svg: acheteurs(e.acheteurs, rtl), caption: t.acheteurs, alt: e.acheteurs.alt, controls: acheteursControls(locale) },
    },
  };
}
