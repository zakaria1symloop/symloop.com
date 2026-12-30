import { coverArt, balance, tamis, vitrine, parcours, etagere, balanceControls, tamisControls, vitrineControls, parcoursControls, etagereControls, STRINGS as SS } from './custom/billes-verre.mjs';
export const slug = 'application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association';
const T = {
  fr: {
    balance: 'Figure 1 · 138 bulletins, 71 pour A et 67 pour B : 71 − 67 = 4. L’avance supporte 3 bulletins contestés. À 4, égalité possible ; avec 9, 71 − 9 = 62 et B peut passer devant. Exemple construit.',
    tamis: 'Figure 2 · Un fichier de 168 + 23 + 7 + 5 + 11 = 214 lignes. Quorum des deux tiers : 112 sur 168, 136 sur 203, 143 sur 214. Avec 138 bulletins, onze doublons suffisent à annuler le vote. Exemple construit.',
    vitrine: 'Figure 3 · Sept vitres, cinq regards : 2 claires pour qui vote, 3 pour l’organisation, 4 pour les scrutateurs réunis, 3 pour qui gère le serveur, 3 après la clôture. « Qui a choisi quoi » reste dépolie pour tous. Exemple construit.',
    parcours: 'Figure 4 · 100 personnes, trois projets, quatre règles. Le plus de voix : cantine 38. Deux tours : navette 33 + 29 = 62. Tout ce qu’on accepte : salle de repos 100. Majorité absolue en un tour : personne, il manque 51 − 38 = 13 voix. Exemple construit.',
    etagere: 'Figure 5 · 96 personnes, huit équipes de 31, 22, 14, 9, 7, 6, 4 et 3. À la limite de 4, couvrir la seule équipe de 3 ne suffit pas : 96 − 93 = 3. On couvre aussi l’équipe de 4 : 96 − 89 = 7. Exemple construit.',
  },
  en: {
    balance: 'Figure 1 · 138 ballots, 71 for A and 67 for B: 71 − 67 = 4. The lead can bear 3 contested ballots. At 4, a tie is possible; with 9, 71 − 9 = 62 and B may be ahead. Constructed example.',
    tamis: 'Figure 2 · A file of 168 + 23 + 7 + 5 + 11 = 214 lines. Two-thirds quorum: 112 out of 168, 136 out of 203, 143 out of 214. With 138 ballots, eleven duplicates are enough to void the vote. Constructed example.',
    vitrine: 'Figure 3 · Seven panes, five viewers: 2 clear for a voter, 3 for the organiser, 4 for the scrutineers together, 3 for whoever runs the server, 3 after closing. “Who chose what” stays frosted for everyone. Constructed example.',
    parcours: 'Figure 4 · 100 people, three projects, four rules. Most votes: canteen 38. Two rounds: shuttle 33 + 29 = 62. Tick all you accept: break room 100. Absolute majority in one round: nobody, 51 − 38 = 13 votes are missing. Constructed example.',
    etagere: 'Figure 5 · 96 people, eight teams of 31, 22, 14, 9, 7, 6, 4 and 3. At a limit of 4, covering only the team of 3 is not enough: 96 − 93 = 3. The team of 4 is covered too: 96 − 89 = 7. Constructed example.',
  },
  ar: {
    balance: 'الشكل 1 · عدد الأوراق 138، منها 71 للمقترح أ و67 للمقترح ب: 71 − 67 = 4. يتحمّل الفارق 3 أوراق متنازع عليها. عند 4 يصبح التعادل ممكناً، ومع 9 يصبح 71 − 9 = 62 وقد يتقدّم ب. مثال مركّب.',
    tamis: 'الشكل 2 · ملف من 168 + 23 + 7 + 5 + 11 = 214 سطراً. نصاب الثلثين: 112 من 168، و136 من 203، و143 من 214. مع 138 ورقة، يكفي أحد عشر سطراً مكرّراً لإبطال التصويت. مثال مركّب.',
    vitrine: 'الشكل 3 · سبعة ألواح وخمس نظرات: الشفاف 2 لمن يصوّت، و3 للجهة المنظِّمة، و4 للجنة الفرز مجتمعة، و3 لمن يدير الخادم، و3 بعد الإغلاق. لوح «من اختار ماذا» معتم للجميع. مثال مركّب.',
    parcours: 'الشكل 4 · 100 شخص وثلاثة مشاريع وأربع قواعد. الأكثر أصواتاً: المطعم 38. جولتان: الحافلة 33 + 29 = 62. كل ما نقبله: قاعة الراحة 100. أغلبية مطلقة في جولة واحدة: لا أحد، والناقص 51 − 38 = 13. مثال مركّب.',
    etagere: 'الشكل 5 · 96 شخصاً في ثماني فرق: 31 و22 و14 و9 و7 و6 و4 و3. عند الحد 4 لا تكفي تغطية فريق الـ3 وحده: 96 − 93 = 3. لذلك يُغطّى فريق الـ4 أيضاً: 96 − 89 = 7. مثال مركّب.',
  },
};
export function visuals(locale = 'fr') {
  const t = T[locale] || T.fr;
  const e = SS[locale] || SS.fr;
  const rtl = locale === 'ar';
  return {
    cover: coverArt(e.cover, rtl),
    figures: {
      balance: { svg: balance(e.balance, rtl), caption: t.balance, alt: e.balance.alt, controls: balanceControls(locale) },
      tamis: { svg: tamis(e.tamis, rtl), caption: t.tamis, alt: e.tamis.alt, controls: tamisControls(locale) },
      vitrine: { svg: vitrine(e.vitrine, rtl), caption: t.vitrine, alt: e.vitrine.alt, controls: vitrineControls(locale) },
      parcours: { svg: parcours(e.parcours, rtl), caption: t.parcours, alt: e.parcours.alt, controls: parcoursControls(locale) },
      etagere: { svg: etagere(e.etagere, rtl), caption: t.etagere, alt: e.etagere.alt, controls: etagereControls(locale) },
    },
  };
}
