import { coverArt, trajet, cles, ordre, chemins, doute, trajetControls, clesControls, ordreControls, cheminsControls, douteControls, STRINGS as SS } from './custom/ascenseur-art-deco.mjs';
export const slug = 'creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n';
const T = {
  fr: {
    trajet: 'Figure 1 · Cinq messages et les étages qu’ils traversent, un outil par étage : 3 outils pour la porte bruyante, 2 pour l’arrêt d’hier soir, 2 pour le rapport, 2 pour la visite, 0 pour la personne bloquée. Exemple construit : société et messages inventés.',
    cles: 'Figure 2 · Cinq clés, et la pire erreur que chacune permet, sur une échelle de 0 à 6. Avec « lire » et « proposer » : 2 gestes seul, 5 − 2 = 3 par une personne. Exemple construit.',
    ordre: 'Figure 3 · Qui parle à l’agent, et combien de fiches clients sortent : 0 sans la clé de la liste, jusqu’à 240 avec toutes les clés si un PDF le convainc. Exemple construit.',
    chemins: 'Figure 4 · Six besoins, quatre chemins. Une porte s’ouvre si tous les besoins cochés sont couverts ; « à vérifier » ne compte pas. Exemple construit : règle écrite pour cette page.',
    doute: 'Figure 5 · Trente anciennes demandes rangées par doute. Avec un seuil de 40 : 4 à la porte + 10 vers une personne + 16 traitées seul = 30, et 2 erreurs qui passent. Exemple construit.',
  },
  en: {
    trajet: 'Figure 1 · Five messages and the floors they ride through, one tool per floor: 3 tools for the noisy door, 2 for last night’s stop, 2 for the report, 2 for the visit, 0 for the person who is stuck. Constructed example: invented company and messages.',
    cles: 'Figure 2 · Five keys, and the worst mistake each one allows, on a scale from 0 to 6. With “read” and “propose”: 2 actions alone, 5 − 2 = 3 by a person. Constructed example.',
    ordre: 'Figure 3 · Who is speaking to the agent, and how many customer files leave: 0 without the key of the list, up to 240 with every key if a PDF talks it into it. Constructed example.',
    chemins: 'Figure 4 · Six needs, four routes. A door opens when every ticked need is covered; “to check” does not count. Constructed example: a rule written for this page.',
    doute: 'Figure 5 · Thirty past requests arranged by doubt. With a threshold of 40: 4 at the door + 10 to a person + 16 handled alone = 30, and 2 errors slip through. Constructed example.',
  },
  ar: {
    trajet: 'الشكل 1 · خمس رسائل والطوابق التي تمرّ بها، أداة في كل طابق: 3 للباب المزعج، و2 لتوقّف ليلة أمس، و2 للتقرير، و2 للزيارة، و0 للشخص العالق. مثال مركّب: شركة ورسائل من الخيال.',
    cles: 'الشكل 2 · خمسة مفاتيح، وأسوأ خطأ يسمح به كل واحد، على سلّم من 0 إلى 6. مع «القراءة» و«الاقتراح»: 2 وحده، و5 − 2 = 3 يقوم بها شخص. مثال مركّب.',
    ordre: 'الشكل 3 · من يتكلّم مع الوكيل، وكم بطاقة زبون تخرج: 0 دون مفتاح القائمة، وقد تصل إلى 240 مع كل المفاتيح إذا أقنعه ملف PDF. مثال مركّب.',
    chemins: 'الشكل 4 · ست حاجات وأربع طرق. يُفتح الباب إذا غُطّيت كل الحاجات المختارة، و«للتحقّق» لا تُحتسب. مثال مركّب: قاعدة كُتبت لهذه الصفحة.',
    doute: 'الشكل 5 · ثلاثون طلباً قديماً مرتّبة حسب الشكّ. مع عتبة 40: 4 عند الباب + 10 إلى شخص + 16 يعالجها وحده = 30، ويمرّ خطآن (2). مثال مركّب.',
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
      cles: { svg: cles(e.cles, rtl), caption: t.cles, alt: e.cles.alt, controls: clesControls(locale) },
      ordre: { svg: ordre(e.ordre, rtl), caption: t.ordre, alt: e.ordre.alt, controls: ordreControls(locale) },
      chemins: { svg: chemins(e.chemins, rtl), caption: t.chemins, alt: e.chemins.alt, controls: cheminsControls(locale) },
      doute: { svg: doute(e.doute, rtl), caption: t.doute, alt: e.doute.alt, controls: douteControls(locale) },
    },
  };
}
