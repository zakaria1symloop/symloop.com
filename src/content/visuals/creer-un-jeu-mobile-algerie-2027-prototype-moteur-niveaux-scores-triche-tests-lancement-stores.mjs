import { coverArt, habillage, saut, moteur, niveaux, triche, sautControls, moteurControls, niveauxControls, tricheControls, STRINGS as SS } from './custom/jeu-mobile.mjs';
export const slug = 'creer-un-jeu-mobile-algerie-2027-prototype-moteur-niveaux-scores-triche-tests-lancement-stores';
const iso = (x) => '⁦' + x + '⁩';
const T = {
  fr: {
    habillage: 'Figure 1 · La même scène deux fois : des formes grises, puis le jeu habillé, avec les mêmes sauts et les mêmes distances. Dessous, trois versions du prototype essayées par 8 personnes chacune : 2, puis 3, puis 6 relancent une partie d’elles-mêmes. Les dessins ne commencent qu’après. Exemple construit : scène, versions et testeurs inventés.',
    saut: 'Figure 2 · Faites varier le délai entre le doigt et le saut, de 0 à 300 millisecondes. Sans délai, les pieds sont à 97 px en arrivant à un obstacle de 50 px. À 160 ms, ils sont à 51 px et le personnage passe de justesse ; à 180 ms, ils sont à 41 px et il heurte l’obstacle. Exemple construit : vitesse, saut et obstacle inventés.',
    moteur: 'Figure 3 · Choisissez un type de jeu : six pièces s’allument selon qu’elles sont nécessaires, en option ou inutiles. Moteur de jeu, application ordinaire, page web, contenus modifiables, serveur, partie en temps réel. Exemple construit : des cas courants, à revoir pour chaque jeu.',
    niveaux: 'Figure 4 · Choisissez une difficulté pour dix niveaux et cent joueurs. Avec un mur au niveau 4, 51 joueurs s’arrêtent là et il en reste 18 à la fin. Si tout se ressemble, il en reste 17. Si l’on monte puis que l’on souffle, il en reste 60. Exemple construit : niveaux, difficulté et joueurs inventés.',
    triche: 'Figure 5 · Allumez les contrôles du serveur. Sans aucun contrôle, un faux score de 999 999 est premier et Joueur 1, avec 1 240 points gagnés normalement, est dernier. Avec les trois, Joueur 1 est premier, Joueur 2 deuxième avec 980 points, le faux score est refusé et le robot mis à part. Exemple construit : joueurs, scores et parties inventés.',
  },
  en: {
    habillage: 'Figure 1 · The same scene twice: grey shapes, then the dressed game, with the same jumps and the same distances. Underneath, three versions of the prototype tried by 8 people each: 2, then 3, then 6 start another game on their own. The art only starts after that. Constructed example: scene, versions and testers invented.',
    saut: 'Figure 2 · Change the delay between the finger and the jump, from 0 to 300 milliseconds. With no delay, the feet are at 97 px on reaching a 50 px obstacle. At 160 ms, they are at 51 px and the character only just clears it; at 180 ms, they are at 41 px and it hits the obstacle. Constructed example: speed, jump and obstacle invented.',
    moteur: 'Figure 3 · Choose a kind of game: six parts light up depending on whether they are needed, optional or not needed. Game engine, ordinary app, web page, editable content, server, real-time match. Constructed example: common cases, to review for each game.',
    niveaux: 'Figure 4 · Choose a difficulty for ten levels and one hundred players. With a wall at level 4, 51 players stop there and 18 are left at the end. If everything feels the same, 17 are left. If you climb and then breathe, 60 are left. Constructed example: levels, difficulty and players invented.',
    triche: 'Figure 5 · Turn the server’s checks on. With no check at all, a fake score of 999,999 comes first and Player 1, with 1,240 points earned normally, comes last. With all three, Player 1 is first, Player 2 second with 980 points, the fake score is refused and the bot set aside. Constructed example: players, scores and games invented.',
  },
  ar: {
    habillage: `الشكل 1 · المشهد نفسه مرتين: أشكال رمادية، ثم اللعبة بعد الرسوم، بالقفزات نفسها والمسافات نفسها. وتحته ثلاث نسخ من النموذج جرّب كل واحدة منها ${iso(8)} أشخاص: ${iso(2)} ثم ${iso(3)} ثم ${iso(6)} يعيدون اللعب من تلقاء أنفسهم. ولا تبدأ الرسوم إلا بعد ذلك. مثال مركّب: المشهد والنسخ والمجرّبون من الخيال.`,
    saut: `الشكل 2 · غيّروا التأخّر بين الإصبع والقفزة، من ${iso(0)} إلى ${iso(300)} ملّي ثانية. دون تأخّر تكون القدمان على ارتفاع ${iso(97)} بكسل عند الوصول إلى حاجز ارتفاعه ${iso(50)} بكسل. وعند ${iso(160)} ملّي ثانية تكونان على ${iso(51)} بكسل فتمرّ الشخصية بصعوبة؛ وعند ${iso(180)} تكونان على ${iso(41)} بكسل فتصطدم بالحاجز. مثال مركّب: السرعة والقفزة والحاجز من الخيال.`,
    moteur: 'الشكل 3 · اختاروا نوع اللعبة: تُضاء ست قطع بحسب ما إذا كانت ضرورية أو اختيارية أو غير لازمة. محرّك ألعاب، وتطبيق عادي، وصفحة ويب، ومحتوى قابل للتعديل، وخادم، ومباراة في الزمن الحقيقي. مثال مركّب: حالات شائعة، تُراجَع لكل لعبة.',
    niveaux: `الشكل 4 · اختاروا الصعوبة لعشرة مستويات ومئة لاعب. مع جدار في المستوى ${iso(4)}، يتوقّف هناك ${iso(51)} لاعباً ويبقى ${iso(18)} في النهاية. وإذا تشابه كل شيء يبقى ${iso(17)}. وإذا كان الصعود تتبعه استراحة يبقى ${iso(60)}. مثال مركّب: المستويات والصعوبة واللاعبون من الخيال.`,
    triche: `الشكل 5 · شغّلوا عمليات التحقّق على الخادم. دون أي تحقّق، تأتي نتيجة مزيّفة قدرها ${iso('999 999')} أولاً، ويأتي اللاعب ${iso(1)}، الذي كسب ${iso('1 240')} نقطة بشكل عادي، أخيراً. ومع الثلاث، يكون اللاعب ${iso(1)} الأول، واللاعب ${iso(2)} الثاني بـ${iso(980)} نقطة، وتُرفض النتيجة المزيّفة ويوضع الروبوت جانباً. مثال مركّب: اللاعبون والنقاط والمباريات من الخيال.`,
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      habillage: { svg: habillage(e.habillage, rtl), caption: t.habillage, alt: e.habillage.alt },
      saut: { svg: saut(e.saut, rtl), caption: t.saut, alt: e.saut.alt, controls: sautControls(locale) },
      moteur: { svg: moteur(e.moteur, rtl), caption: t.moteur, alt: e.moteur.alt, controls: moteurControls(locale) },
      niveaux: { svg: niveaux(e.niveaux, rtl), caption: t.niveaux, alt: e.niveaux.alt, controls: niveauxControls(locale) },
      triche: { svg: triche(e.triche, rtl), caption: t.triche, alt: e.triche.alt, controls: tricheControls(locale) },
    },
  };
}
