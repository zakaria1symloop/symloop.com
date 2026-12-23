import { matrix } from '../../lib/visuals/index.mjs';
import { cover, ligne, coupure, arrets, STRINGS as SI } from './custom/integrateuriot.mjs';
const I = (x) => '⁦' + x + '⁩';
export const slug = 'entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause';
const T = {
  fr: {
    verifier: { title: 'Six questions à poser à une entreprise IoT avant de signer', columns: ['Réponse qui rassure', 'Signal d’alerte'], rows: [
      { label: 'Nos automates et la supervision déjà en place', cells: ['lus tels quels, en lecture seule', 'il faut d’abord tout remplacer'] },
      { label: 'Le réseau coupe une heure', cells: ['relevés gardés puis renvoyés', 'l’heure de données est perdue'] },
      { label: 'Les données et leur lieu de stockage', cells: ['à votre nom, lieu écrit, export libre', 'sur leur plateforme, sans export'] },
      { label: 'Par où commencer', cells: ['une ligne pilote mesurée une semaine', 'toute l’usine d’un seul coup'] },
      { label: 'Les écrans', cells: ['opérateur et responsable séparés', 'un seul tableau pour tout le monde'] },
      { label: 'L’entretien des capteurs', cells: ['piles, étalonnage, pièces : écrits', 'personne n’en parle'] },
    ], caption: 'Figure 1 · Six questions. Chacune se vérifie pendant la semaine pilote, pas sur une plaquette.', alt: 'Matrice de six questions à poser à une entreprise IoT : les automates et la supervision en place, une coupure réseau d’une heure, la propriété et le lieu de stockage des données, le point de départ, les écrans, l’entretien des capteurs ; pour chacune, la réponse qui rassure et le signal d’alerte.' },
    ligne: { caption: 'Figure 2 · La ligne pilote. Trois automates lus en lecture seule, deux capteurs sur la machine qui n’en a pas, une passerelle par ligne. Choisissez ce qu’a votre ligne pour voir où vont les capteurs. Ligne et machines fictives.',
      controls: { label: 'Votre ligne a', options: [['plc', 'des automates'], ['old', 'des machines sans automate'], ['both', 'les deux']], readout: {
        plc: 'Toutes vos machines ont un automate : 4 automates lus en lecture seule, aucun capteur à ajouter, une passerelle par ligne. Exemple construit.',
        old: 'Aucune machine n’a d’automate : 8 capteurs ajoutés, un capteur de passage et une pince de courant par machine, une passerelle par ligne, rien n’est reprogrammé. Exemple construit.',
        both: 'Votre ligne mêle les deux : 3 automates lus en lecture seule, 2 capteurs sur la machine qui n’en a pas, une passerelle par ligne. Exemple construit.' } } },
    coupure: { caption: 'Figure 3 · Une coupure de quarante minutes provoquée pendant l’essai : 1 200 relevés gardés dans la passerelle, renvoyés avec leur heure d’origine, 3 600 sur 3 600 reçus. Cadence de l’exemple : 5 points × 6 relevés par minute = 30 relevés par minute. Comptes fictifs d’un exemple construit.',
      controls: { label: 'Durée de la coupure', unit: 'min', readout: (v, n) => `Coupure de ${v} min : ${n} relevés gardés dans la passerelle, renvoyés à la reprise avec leur heure d’origine, 0 perdu. Exemple construit, 30 relevés par minute.` } },
    arrets: { caption: 'Figure 4 · Une semaine d’arrêts sur la ligne pilote : 1 344 minutes, d’abord une barre grise, puis rangées par cause. Le papier en notait 395. Arrêts et durées fictifs d’un exemple construit.' },
  },
  en: {
    verifier: { title: 'Six questions to ask an IoT company before signing', columns: ['Reassuring answer', 'Warning sign'], rows: [
      { label: 'Our PLCs and the supervision already in place', cells: ['read as they are, read only', 'everything must be replaced first'] },
      { label: 'The network drops for an hour', cells: ['readings kept, then replayed', 'that hour of data is lost'] },
      { label: 'The data and where it is stored', cells: ['in your name, place written, free export', 'on their platform, no export'] },
      { label: 'Where to start', cells: ['one pilot line measured for a week', 'the whole plant in one go'] },
      { label: 'The screens', cells: ['operator and manager kept apart', 'one dashboard for everyone'] },
      { label: 'Sensor maintenance', cells: ['batteries, calibration, parts: written', 'nobody mentions it'] },
    ], caption: 'Figure 1 · Six questions. Each one is checked during the pilot week, not in a brochure.', alt: 'Matrix of six questions to ask an IoT company: the PLCs and supervision in place, a one-hour network cut, ownership and storage place of the data, the starting point, the screens, sensor maintenance; for each, the reassuring answer and the warning sign.' },
    ligne: { caption: 'Figure 2 · The pilot line. Three PLCs read only, two sensors on the machine that has none, one gateway per line. Pick what your line has to see where the sensors go. Fictitious line and machines.',
      controls: { label: 'Your line has', options: [['plc', 'PLCs'], ['old', 'machines without a PLC'], ['both', 'both']], readout: {
        plc: 'All your machines have a PLC: 4 PLCs read only, no sensor to add, one gateway per line. Constructed example.',
        old: 'No machine has a PLC: 8 sensors added, a presence sensor and a current clamp per machine, one gateway per line, nothing reprogrammed. Constructed example.',
        both: 'Your line mixes both: 3 PLCs read only, 2 sensors on the machine that has none, one gateway per line. Constructed example.' } } },
    coupure: { caption: 'Figure 3 · A forty-minute cut caused during the trial: 1,200 readings kept in the gateway, replayed with their original time, 3,600 out of 3,600 received. Example rate: 5 points × 6 readings a minute = 30 readings a minute. Fictitious counts of a constructed example.',
      controls: { label: 'Length of the cut', unit: 'min', readout: (v, n) => `A ${v}-minute cut: ${n} readings kept in the gateway, replayed on reconnection with their original time, 0 lost. Constructed example, 30 readings a minute.` } },
    arrets: { caption: 'Figure 4 · One week of stops on the pilot line: 1,344 minutes, first one grey bar, then ranked by cause. Paper noted 395. Fictitious stops and durations of a constructed example.' },
  },
  ar: {
    verifier: { title: 'ستة أسئلة تُطرح على شركة إنترنت الأشياء قبل التوقيع', columns: ['جواب مطمئن', 'إشارة إنذار'], rows: [
      { label: 'آلاتنا المبرمجة ونظام الإشراف الموجود', cells: ['تُقرأ كما هي، قراءة فقط', 'يجب استبدال كل شيء أولاً'] },
      { label: 'الشبكة تنقطع ساعة', cells: ['القراءات تُحفَظ ثم تُعاد', 'بيانات تلك الساعة تضيع'] },
      { label: 'البيانات ومكان تخزينها', cells: ['باسمكم، مكان مكتوب، تصدير حر', 'على منصتهم، دون تصدير'] },
      { label: 'من أين نبدأ', cells: ['خط تجريبي يُقاس أسبوعاً', 'المصنع كله دفعة واحدة'] },
      { label: 'الشاشات', cells: ['المشغّل والمسؤول منفصلان', 'لوحة واحدة للجميع'] },
      { label: 'صيانة المستشعرات', cells: ['البطاريات، المعايرة، القطع: مكتوبة', 'لا أحد يتكلم عنها'] },
    ], caption: 'الشكل 1 · ستة أسئلة. كل واحد منها يُتحقَّق منه أثناء الأسبوع التجريبي، لا في كتيّب.', alt: 'مصفوفة من ستة أسئلة تُطرح على شركة إنترنت الأشياء: الآلات المبرمجة ونظام الإشراف الموجود، انقطاع الشبكة ساعة، ملكية البيانات ومكان تخزينها، نقطة الانطلاق، الشاشات، وصيانة المستشعرات؛ ولكل واحد الجواب المطمئن وإشارة الإنذار.' },
    ligne: { caption: 'الشكل 2 · الخط التجريبي. ثلاث آلات مبرمجة تُقرأ قراءة فقط، مستشعران على الآلة التي لا آلة مبرمجة فيها، وبوابة لكل خط. اختاروا ما في خطكم لتروا أين توضع المستشعرات. خط وآلات خيالية.',
      controls: { label: 'في خطكم', options: [['plc', 'آلات مبرمجة'], ['old', 'آلات دون آلة مبرمجة'], ['both', 'الاثنان']], readout: {
        plc: 'كل آلاتكم فيها آلة مبرمجة: 4 آلات مبرمجة تُقرأ قراءة فقط، لا مستشعر يُضاف، وبوابة لكل خط. مثال مركَّب.',
        old: 'لا آلة فيها آلة مبرمجة: 8 مستشعرات تُضاف، مستشعر مرور وملقط تيار لكل آلة، بوابة لكل خط، ولا يُعاد برمجة شيء. مثال مركَّب.',
        both: 'خطكم يجمع الاثنين: 3 آلات مبرمجة تُقرأ قراءة فقط، مستشعران على الآلة التي لا آلة مبرمجة فيها، وبوابة لكل خط. مثال مركَّب.' } } },
    coupure: { caption: 'الشكل 3 · انقطاع من أربعين دقيقة أُحدث أثناء التجربة: 1200 قراءة محفوظة في البوابة، أُعيد إرسالها بوقتها الأصلي، 3600 من 3600 وصلت. وتيرة المثال: 5 نقاط × 6 قراءات في الدقيقة = 30 قراءة في الدقيقة. أعداد خيالية لمثال مركَّب.',
      controls: { label: 'مدة الانقطاع', unit: 'دقيقة', readout: (v, n) => `انقطاع من ${I(v + ' min')}: ${I(n)} قراءة محفوظة في البوابة، تُعاد عند عودة الشبكة بوقتها الأصلي، ولا شيء ضائع. مثال مركَّب، 30 قراءة في الدقيقة.` } },
    arrets: { caption: 'الشكل 4 · أسبوع من التوقفات على الخط التجريبي: 1344 دقيقة، أولاً شريط رمادي، ثم مرتبة حسب السبب. الورق سجّل 395. توقفات ومدد خيالية لمثال مركَّب.' },
  },
};
const RATE = 30; // readings per minute in the example: 5 points × 6
const num = (n, locale) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, locale === 'en' ? ',' : ' ');
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SI[locale] || SI.fr;
  const rtl = locale === 'ar';
  const lc = t.ligne.controls; const cc = t.coupure.controls;
  return {
    cover: cover(e.cover, rtl),
    figures: {
      verifier: { svg: matrix({ title: t.verifier.title, columns: t.verifier.columns, rows: t.verifier.rows, rtl }), caption: t.verifier.caption, alt: t.verifier.alt },
      ligne: { svg: ligne(e.ligne, rtl), caption: t.ligne.caption, alt: e.ligne.alt,
        controls: { type: 'choice', label: lc.label, options: lc.options.map(([value, label]) => ({ value, label })), default: 'both', readout: (s) => lc.readout[s] || lc.readout.both } },
      coupure: { svg: coupure(e.coupure, rtl), caption: t.coupure.caption, alt: e.coupure.alt,
        controls: { type: 'range', label: cc.label, min: 5, max: 120, step: 5, default: 40, format: (v) => `${v} ${cc.unit}`, readout: (v) => cc.readout(v, num(v * RATE, locale)) } },
      arrets: { svg: arrets(e.arrets, rtl), caption: t.arrets.caption, alt: e.arrets.alt },
    },
  };
}
