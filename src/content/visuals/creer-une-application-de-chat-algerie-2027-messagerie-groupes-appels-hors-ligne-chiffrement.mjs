import { coverArt, trajet, rattrapage, groupe, cles, essais, trajetControls, rattrapageControls, groupeControls, clesControls, essaisControls, STRINGS as SS } from './custom/messagerie-chat.mjs';
export const slug = 'creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement';
const iso = (x) => '\u2066' + x + '\u2069';
const T = {
  fr: {
    trajet: 'Figure 1 · Le trajet du message « Ne livrez pas la 214 ». Choisissez la situation : il est sur votre téléphone, au serveur ou sur celui du chauffeur, et vous voyez une horloge, une coche ou deux. Exemple construit : dépôt, chauffeur et commande inventés.',
    rattrapage: 'Figure 2 · Une conversation de 12 messages, dessinée comme un train. Le téléphone donne le dernier numéro reçu, le serveur envoie la suite : au numéro 7, il en manque 12 − 7 = 5. Exemple construit.',
    groupe: 'Figure 3 · Un oiseau par livraison, deux petits carrés pour les accusés « reçu » et « lu ». Un groupe de 50 demande 49 livraisons et jusqu’à 98 accusés ; un groupe de 100, 99 et jusqu’à 198. Exemple construit : aucun de ces nombres ne décrit une messagerie réelle.',
    cles: 'Figure 4 · Ce que le bout en bout permet, et ce qu’il empêche. Activez-le, puis demandez la recherche, l’historique ou l’archive : chaque étal répond oui, oui sous condition, ou non. Exemple construit, simplifié.',
    essais: 'Figure 5 · Le même essai dans un chat fait en un week-end et dans un bon chat : mode avion, application fermée d’un coup, horloge fausse, 500 messages en attente, personne bloquée, arabe et lettres latines. Exemple construit : messages et heures inventés.',
  },
  en: {
    trajet: 'Figure 1 · The journey of the message “Do not deliver 214”. Choose the situation: it is on your phone, on the server or on the driver’s phone, and you see a clock, one tick or two. Constructed example: invented depot, driver and order.',
    rattrapage: 'Figure 2 · A conversation of 12 messages, drawn as a train. The phone gives the last number it received, the server sends the rest: at number 7, 12 − 7 = 5 are missing. Constructed example.',
    groupe: 'Figure 3 · One bird per delivery, two small squares for the “delivered” and “read” receipts. A group of 50 needs 49 deliveries and up to 98 receipts; a group of 100, 99 and up to 198. Constructed example: none of these numbers describes a real messenger.',
    cles: 'Figure 4 · What end-to-end allows, and what it prevents. Switch it on, then ask for the search, the history or the archive: each stall answers yes, yes on a condition, or no. Constructed example, simplified.',
    essais: 'Figure 5 · The same test in a chat made in a weekend and in a good chat: airplane mode, app killed at once, wrong clock, 500 messages waiting, blocked person, Arabic with Latin letters. Constructed example: invented messages and times.',
  },
  ar: {
    trajet: `الشكل ${iso(1)} · رحلة الرسالة «لا تسلّموا الطلبية ${iso(214)}». اختاروا الحالة: تكون على هاتفك أو عند الخادم أو على هاتف السائق، وترى ساعة أو علامة أو علامتين. مثال مركّب: المستودع والسائق والطلبية من الخيال.`,
    rattrapage: `الشكل ${iso(2)} · محادثة من ${iso(12)} رسالة مرسومة كقطار. يذكر الهاتف آخر رقم وصله فيرسل الخادم الباقي. عند الرقم ${iso(7)} ينقص: ${iso('12 − 7 = 5')}. مثال مركّب.`,
    groupe: `الشكل ${iso(3)} · طائر لكل تسليم، ومربّعان صغيران لإشعاري الوصول والقراءة. مجموعة من ${iso(50)} عضواً: التسليمات ${iso(49)} والإشعارات ${iso(98)} على الأكثر. ومجموعة من ${iso(100)} عضو: التسليمات ${iso(99)} والإشعارات ${iso(198)} على الأكثر. مثال مركّب: لا يصف أي من هذه الأعداد تطبيقاً حقيقياً.`,
    cles: `الشكل ${iso(4)} · ما يسمح به التشفير من طرف إلى طرف وما يمنعه. فعّلوه ثم اطلبوا البحث أو المحادثات القديمة أو الأرشيف: يجيب كل كشك بنعم، أو نعم بشرط، أو لا. مثال مركّب ومبسّط.`,
    essais: `الشكل ${iso(5)} · الاختبار نفسه في دردشة بُنيت في نهاية أسبوع وفي دردشة جيّدة: وضع الطيران، وإغلاق التطبيق فجأة، وساعة خاطئة، و${iso(500)} رسالة تنتظر، وشخص محظور، وعربية مع حروف لاتينية. مثال مركّب: الرسائل والأوقات من الخيال.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      trajet: { svg: trajet(e.trajet, rtl), caption: t.trajet, alt: e.trajet.alt, controls: trajetControls(locale) },
      rattrapage: { svg: rattrapage(e.rattrapage, rtl), caption: t.rattrapage, alt: e.rattrapage.alt, controls: rattrapageControls(locale) },
      groupe: { svg: groupe(e.groupe, rtl), caption: t.groupe, alt: e.groupe.alt, controls: groupeControls(locale) },
      cles: { svg: cles(e.cles, rtl), caption: t.cles, alt: e.cles.alt, controls: clesControls(locale) },
      essais: { svg: essais(e.essais, rtl), caption: t.essais, alt: e.essais.alt, controls: essaisControls(locale) },
    },
  };
}
