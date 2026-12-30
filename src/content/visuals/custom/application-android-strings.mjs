// Data and words of the figures of application-android.mjs (DRAWN) and of the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything is a constructed example: the dairy, its 14 collectors, their phones, the farms,
// the battery rates and the counts are invented to explain how an Android application is built. None describes a real
// company, a real phone model or a measured result. No amount of money, no duration of a project.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. the same application on five phones, at 5:40 ───────────────────────
export const CI_OPT = ['plein', 'veille', 'muet', 'ancien', 'grand'];
export const CI_DEF = 'plein';

// ── 2. four permissions, five jobs ────────────────────────────────────────
export const PE_OPT = ['camera', 'position', 'notif', 'photos'];
export const PE_DEF = { camera: true, position: false, notif: true, photos: false };
// a job goes straight when it needs no permission, or when its permission is granted. Old photos go through the system
// picker, so this job goes straight either way.
export const JOBS = ['litres', 'camera', 'position', 'notif', 'photos'];
export const direct = (s, j) => (j === 'litres' || j === 'photos' ? true : !!s[j]);
export const directs = (s) => JOBS.filter((j) => direct(s, j)).length;
export const detours = (s) => JOBS.length - directs(s);

// ── 3. hours with the screen off ──────────────────────────────────────────
// the phone leaves with 80 %. It loses 4 points an hour by itself; recording all the time costs 6 more, a point at each
// farm costs 1 more. One recorded point a minute, or one at each of the 4 farms of the hour.
export const TO = { min: 1, max: 8, def: 6, start: 80, own: 4, rec: 6, stop: 1, perHour: 60, farms: 4, leave: 5 };
export const left = (h, all) => TO.start - (TO.own + (all ? TO.rec : TO.stop)) * h;
export const points = (h, all) => (all ? TO.perHour : TO.farms) * h;

// ── 4. the drawer of 14 phones ────────────────────────────────────────────
export const IN = { min: 8, max: 14, def: 10, checks: 6, stock: { 8: 1, 9: 1, 10: 2, 11: 2, 12: 1, 13: 3, 14: 2, 15: 1, 16: 1 } };
export const VERS = Object.keys(IN.stock).map(Number);
export const ALLP = VERS.reduce((a, v) => a + IN.stock[v], 0);
export const accepted = (m) => VERS.filter((v) => v >= m).reduce((a, v) => a + IN.stock[v], 0);
export const versions = (m) => VERS.filter((v) => v >= m).length;
export const trials = (m) => versions(m) * IN.checks;

// ── 5. three roads to the phones ──────────────────────────────────────────
export const CH_OPT = ['play', 'equipe', 'apk'];
export const CH_DEF = 'apk';

// ── the sentences under the controls ──────────────────────────────────────
const CI_SAY = {
  fr: {
    plein: 'Il ne reste plus de place. La photo du bidon est prise, puis perdue, et rien ne le dit. Le remède : vérifier la place avant la tournée, réduire la photo dès la prise, et ne l’effacer du téléphone que lorsque le serveur l’a reçue.',
    veille: 'L’écran s’éteint et le système ralentit l’application : le trajet a des trous. Le remède : un enregistrement déclaré, lancé écran allumé, avec une notification visible. Ou, plus simple, un seul point à chaque ferme.',
    muet: 'Les notifications sont refusées. La route a changé et le collecteur ne le sait pas. Le remède : demander au bon moment, afficher aussi le changement à l’ouverture, et montrer au bureau qui ne l’a pas encore lu.',
    ancien: 'Ce téléphone a Android 8. Un écran appelle une fonction qu’il ne connaît pas, et l’application se ferme. Le remède : décider la version minimale, prévoir un autre chemin pour les anciennes, et essayer sur un vrai téléphone.',
    grand: 'Son propriétaire a agrandi le texte. Le bouton « Valider » est sorti de l’écran. Le remède : des écrans qui défilent, un bouton toujours visible, et un essai avec le plus grand texte.',
  },
  en: {
    plein: 'There is no space left. The photo of the can is taken, then lost, and nothing says so. The cure: check the space before the round, shrink the photo as soon as it is taken, and delete it from the phone only once the server has it.',
    veille: 'The screen goes off and the system slows the app down: the route has holes in it. The cure: a declared recording, started while the screen is on, with a visible notification. Or, simpler, a single point at each farm.',
    muet: 'Notifications were refused. The route has changed and the collector does not know. The cure: ask at the right moment, also show the change when the app opens, and show the office who has not read it yet.',
    ancien: 'This phone runs Android 8. One screen calls a function it does not know, and the app closes. The cure: decide the lowest version, plan another path for older ones, and try it on a real phone.',
    grand: 'Its owner enlarged the text. The “Confirm” button has left the screen. The cure: screens that scroll, a button that stays visible, and a test with the largest text.',
  },
  ar: {
    plein: 'لم تبقَ مساحة. تُلتقط صورة الوعاء ثم تضيع، ولا شيء ينبّه إلى ذلك. العلاج: التحقّق من المساحة قبل الجولة، وتصغير الصورة فور التقاطها، وعدم حذفها من الهاتف إلا بعد أن يستلمها الخادم.',
    veille: 'تنطفئ الشاشة فيُبطئ النظام عمل التطبيق، ويصبح في المسار فراغات. العلاج: تسجيل مصرَّح به يبدأ والشاشة مضاءة مع إشعار ظاهر. أو، وهو الأبسط، نقطة واحدة عند كل مزرعة.',
    muet: 'الإشعارات مرفوضة. تغيّر الطريق وجامع الحليب لا يعلم. العلاج: طلب الإذن في الوقت المناسب، وعرض التغيير أيضاً عند فتح التطبيق، وإظهار من لم يقرأه بعد للمكتب.',
    ancien: 'يعمل هذا الهاتف بنظام Android 8. تستدعي إحدى الشاشات وظيفة لا يعرفها فيُغلق التطبيق. العلاج: تحديد أقدم نسخة مقبولة، وتحضير طريق آخر للنسخ القديمة، والتجربة على هاتف حقيقي.',
    grand: 'كبّر صاحب الهاتف حجم النص فخرج زر «تأكيد» من الشاشة. العلاج: شاشات قابلة للتمرير، وزر ظاهر دائماً، وتجربة بأكبر حجم للنص.',
  },
};
const PE_SAY = {
  fr: { head: (d, n) => (n ? `${d} travaux sur 5 se font directement, ${n} par un détour, aucun n’est bloqué.` : `Les ${d} travaux se font directement.`), camera: 'Sans appareil photo : il tape le numéro du bidon et la raison.', position: 'Sans position : il choisit la ferme dans une liste.', notif: 'Sans notifications : il voit la route changée en ouvrant l’application.', p1: 'L’accès à toutes les photos est accordé, mais il ne sert à rien : le sélecteur du système suffit.', p0: 'Refuser l’accès aux photos ne change rien : il choisit une image dans le sélecteur du système.' },
  en: { head: (d, n) => (n ? `${d} jobs out of 5 go straight through, ${n} by a detour, none is blocked.` : `All ${d} jobs go straight through.`), camera: 'Without the camera: they type the can number and the reason.', position: 'Without location: they pick the farm from a list.', notif: 'Without notifications: they see the changed route when they open the app.', p1: 'Access to all photos is granted, but it is useless: the system picker is enough.', p0: 'Refusing access to photos changes nothing: they pick one image in the system picker.' },
  ar: { head: (d, n) => (n ? `${d} من 5 أعمال تتمّ مباشرة، وعدد الأعمال التي تسلك طريقاً بديلاً ${n}، ولا عمل متوقّف.` : `الأعمال كلها، وعددها ${d}، تتمّ مباشرة.`), camera: 'دون كاميرا: يكتب رقم الوعاء والسبب.', position: 'دون موقع: يختار المزرعة من قائمة.', notif: 'دون إشعارات: يرى الطريق الجديد عند فتح التطبيق.', p1: 'الوصول إلى كل الصور ممنوح لكنه بلا فائدة: منتقي الصور في النظام يكفي.', p0: 'رفض الوصول إلى الصور لا يغيّر شيئاً: يختار صورة واحدة من منتقي النظام.' },
};
const peSay = (l) => (s) => { const t = PE_SAY[l]; return [t.head(directs(s), detours(s)), ...['camera', 'position', 'notif'].filter((k) => !s[k]).map((k) => t[k]), s.photos ? t.p1 : t.p0].join(' '); };
const TO_SAY = {
  fr: (h) => `Après ${h} h de tournée : en enregistrant toujours, il reste ${left(h, 1)} % de batterie et ${points(h, 1)} points. En enregistrant à chaque ferme, il reste ${left(h, 0)} % et ${points(h, 0)} points, un par ferme. ${h === TO.max ? 'Le premier téléphone vient de s’éteindre.' : 'Les deux prouvent les mêmes passages.'} ${EX.fr}`,
  en: (h) => `After ${h} h of round: recording all the time leaves ${left(h, 1)}% of battery and ${points(h, 1)} points. Recording at each farm leaves ${left(h, 0)}% and ${points(h, 0)} points, one per farm. ${h === TO.max ? 'The first phone has just switched off.' : 'Both prove the same visits.'} ${EX.en}`,
  ar: (h) => `عدد ساعات الجولة: ${h}. مع التسجيل الدائم يبقى ${left(h, 1)}% من البطارية وعدد النقاط ${points(h, 1)}. ومع التسجيل عند كل مزرعة يبقى ${left(h, 0)}% وعدد النقاط ${points(h, 0)}، أي نقطة لكل مزرعة. ${h === TO.max ? 'انطفأ الهاتف الأول للتوّ.' : 'كلاهما يثبت الزيارات نفسها.'} ${EX.ar}`,
};
const IN_SAY = {
  fr: (m) => { const o = ALLP - accepted(m); return `À partir d’Android ${m} : ${accepted(m)} téléphones sur ${ALLP} entrent, ${o === 0 ? 'aucun ne reste dehors' : o === 1 ? '1 reste dehors' : `${o} restent dehors`}. Il faut essayer ${versions(m)} versions, avec ${IN.checks} gestes chacune, soit ${trials(m)} essais. ${EX.fr}`; },
  en: (m) => { const o = ALLP - accepted(m); return `From Android ${m} up: ${accepted(m)} phones out of ${ALLP} are in, ${o === 0 ? 'none stays out' : o === 1 ? '1 stays out' : `${o} stay out`}. ${versions(m)} versions have to be tried, with ${IN.checks} actions each: ${trials(m)} trials. ${EX.en}`; },
  ar: (m) => { const o = ALLP - accepted(m); return `ابتداءً من Android ${m}: عدد الهواتف المقبولة ${accepted(m)} من ${ALLP}، ${o === 0 ? 'ولا يبقى أي هاتف خارجاً' : `وعدد ما يبقى خارجاً ${o}`}. عدد النسخ التي تُجرَّب ${versions(m)}، ولكل نسخة ${IN.checks} حركات، فيكون مجموع التجارب ${trials(m)}. ${EX.ar}`; },
};
const CH_SAY = {
  fr: {
    play: 'Google Play, ouvert à tous : le store propose la mise à jour à tous ceux qui ont l’application, et l’installe souvent seul. En échange, la fiche, les règles et le contrôle avant publication sont obligatoires.',
    equipe: 'Un groupe fermé dans Google Play : seules les personnes invitées, ou les téléphones gérés par l’entreprise, voient l’application. La mise à jour passe encore par le store. Il faut tenir la liste, surtout le jour d’un départ.',
    apk: 'Un fichier APK remis de la main à la main : rien n’arrive tout seul. Chacun autorise la source, installe, puis recommence à chaque version. Prévoyez que l’application affiche sa version et prévienne quand elle est dépassée.',
  },
  en: {
    play: 'Google Play, open to everybody: the store offers the update to everyone who has the app, and often installs it by itself. In exchange, the listing, the rules and the review before publishing are compulsory.',
    equipe: 'A closed group inside Google Play: only invited people, or phones managed by the company, see the app. The update still travels through the store. Somebody must keep the list, above all on the day a person leaves.',
    apk: 'An APK file handed over: nothing arrives by itself. Each person allows the source, installs, then starts again with every version. Plan for the app to show its version and to warn when it is out of date.',
  },
  ar: {
    play: 'متجر Google Play المفتوح للجميع: يعرض المتجر التحديث على كل من لديه التطبيق، ويثبّته وحده في الغالب. وفي المقابل تصبح صفحة التطبيق والقواعد والمراجعة قبل النشر إلزامية.',
    equipe: 'مجموعة مغلقة داخل Google Play: لا يرى التطبيق إلا المدعوّون أو الهواتف التي تديرها المؤسسة. ويمرّ التحديث عبر المتجر أيضاً. لا بدّ من متابعة القائمة، خصوصاً يوم يغادر أحدهم.',
    apk: 'ملف APK يُسلَّم من يد إلى يد: لا شيء يصل وحده. يسمح كل شخص بالمصدر ويثبّت ثم يعيد ذلك مع كل نسخة. اجعلوا التطبيق يُظهر رقم نسخته وينبّه حين تصبح قديمة.',
  },
};

export const CONTROLS = {
  fr: {
    cinq: { label: 'Le téléphone', options: ['Stockage plein', 'Écran éteint', 'Notifications refusées', 'Android ancien', 'Grand texte'], say: (k) => CI_SAY.fr[k] },
    permissions: { label: 'Autoriser', options: ['Appareil photo', 'Position', 'Notifications', 'Photos'], say: peSay('fr') },
    tournee: { label: 'Durée de la tournée', format: (h) => `${h} h`, say: TO_SAY.fr },
    inventaire: { label: 'Version la plus ancienne acceptée', format: (m) => `Android ${m}`, say: IN_SAY.fr },
    chemins: { label: 'Le chemin', options: ['Google Play', 'Équipe seulement', 'Fichier APK'], say: (k) => CH_SAY.fr[k] },
  },
  en: {
    cinq: { label: 'The phone', options: ['Storage full', 'Screen off', 'Notifications refused', 'Old Android', 'Large text'], say: (k) => CI_SAY.en[k] },
    permissions: { label: 'Allow', options: ['Camera', 'Location', 'Notifications', 'Photos'], say: peSay('en') },
    tournee: { label: 'Length of the round', format: (h) => `${h} h`, say: TO_SAY.en },
    inventaire: { label: 'Lowest version accepted', format: (m) => `Android ${m}`, say: IN_SAY.en },
    chemins: { label: 'The road', options: ['Google Play', 'Team only', 'APK file'], say: (k) => CH_SAY.en[k] },
  },
  ar: {
    cinq: { label: 'الهاتف', options: ['ذاكرة ممتلئة', 'شاشة مطفأة', 'إشعارات مرفوضة', 'نسخة Android قديمة', 'نص كبير'], say: (k) => CI_SAY.ar[k] },
    permissions: { label: 'السماح بـ', options: ['الكاميرا', 'الموقع', 'الإشعارات', 'الصور'], say: peSay('ar') },
    tournee: { label: 'مدة الجولة بالساعات', format: (h) => String(h), say: TO_SAY.ar },
    inventaire: { label: 'أقدم نسخة مقبولة', format: (m) => `Android ${m}`, say: IN_SAY.ar },
    chemins: { label: 'الطريق', options: ['Google Play', 'الفريق فقط', 'ملف APK'], say: (k) => CH_SAY.ar[k] },
  },
};

// ── the words drawn inside the figures ────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'APPLICATION ANDROID · ALGÉRIE · 2027', title: ['Créer une application', 'Android'], titleSize: 88, subtitle: ['Parfaite au bureau.', 'Et à 5 h 40, sur la route ?'] },
    cinq: {
      title: 'La même application, cinq téléphones', header: 'Choisissez un téléphone · exemple construit', clock: '5 h 40', place: 'Ferme 7, écran du collecteur',
      alt: 'La même application posée sur cinq téléphones à 5 h 40. Stockage plein : la photo du bidon est perdue. Écran éteint : le trajet a des trous. Notifications refusées : la route changée n’est pas vue. Android ancien : un écran se ferme. Grand texte : le bouton sort de l’écran. Pour chaque cas, ce qui règle le problème. Exemple construit.',
      tab: ['Plein', 'Éteint', 'Muet', 'Ancien', 'Agrandi'], happens: 'Ce qui arrive', cures: 'Ce qui le règle',
      what: { plein: ['La photo du bidon est prise,', 'puis perdue. Aucun message.'], veille: ['Deux points, puis un trou.', 'Le trajet n’est plus prouvé.'], muet: ['La route a changé à 5 h 10.', 'Il roule vers l’ancienne ferme.'], ancien: ['L’écran des litres se ferme', 'chaque fois qu’il l’ouvre.'], grand: ['Le bouton « Valider »', 'est sous le bord de l’écran.'] },
      cure: { plein: ['Vérifier la place au départ,', 'réduire la photo aussitôt.'], veille: ['Un service avec notification,', 'ou un point à chaque ferme.'], muet: ['Afficher aussi à l’ouverture,', 'et dire au bureau qui a lu.'], ancien: ['Fixer la version minimale,', 'l’essayer sur un vrai appareil.'], grand: ['Un écran qui défile,', 'un bouton toujours visible.'] },
      ui: { photo: 'Photo du bidon', full: 'Espace plein', lost: 'Non gardée', off: 'Écran éteint', hole: 'trou', route: 'Ma route', old: 'Ferme 7', next: 'Ferme 9', mute: 'Sans alerte', crash: ['L’application', 's’est arrêtée'], close: 'Fermer', big: ['Litres', 'livrés'], ok: 'Valider' },
      line1: 'Le même fichier. Ce sont les téléphones qui changent.', foot: 'Exemple construit : laiterie, fermes et téléphones inventés.',
    },
    permissions: {
      title: 'Un refus ne doit rien bloquer', header: 'Ouvrez ou fermez chaque robinet · exemple construit',
      alt: 'Cinq bidons sous une conduite de lait. Noter les litres ne demande aucune permission. La photo du bidon demande l’appareil photo ; refusé, le numéro est tapé. La preuve de passage demande la position ; refusée, la ferme est choisie dans une liste. La route changée demande les notifications ; refusées, elle se voit à l’ouverture. Joindre une ancienne photo passe par le sélecteur du système, avec ou sans accès aux photos. Exemple construit.',
      perm: [['Sans', 'permission'], ['Appareil', 'photo'], ['Position', ''], ['Notifi-', 'cations'], ['Photos', '']], job: [['Noter', 'les litres'], ['Photo', 'du bidon'], ['Preuve de', 'passage'], ['Route', 'changée'], ['Ancienne', 'photo']],
      yes: 'direct', by: [['', ''], ['Numéro', 'tapé'], ['Ferme dans', 'une liste'], ['Vue à', 'l’ouverture'], ['Sélecteur', 'du système']],
      sum: (d, n) => `${d} directs · ${n} par un détour · 0 bloqué`, line1: 'Demander au moment du geste, expliquer, accepter « non ».', foot: 'Exemple construit : votre métier peut avoir d’autres détours.',
    },
    tournee: {
      title: 'Écran éteint : la batterie et les points', header: 'Allongez la tournée · exemple construit',
      alt: 'Un téléphone part à 5 h avec 80 % de batterie. En enregistrant toujours, il perd 10 points de batterie par heure et garde 60 positions par heure. En enregistrant à chaque ferme, il perd 5 points par heure et garde 4 positions par heure. Après 6 heures : 20 % et 360 positions, ou 50 % et 24 positions. Après 8 heures, le premier est à 0 %. Exemple construit.',
      lane: ['Toujours', 'À chaque ferme'], pts: 'points', hour: (n) => `${n} h`, off: 'éteint', key: ['un trait = 10 points', 'une ferme = 1 point'],
      line1: 'Enregistrer ce qui sert de preuve, pas tout ce qui bouge.', foot: 'Exemple construit : taux inventés. Mesurez sur vos téléphones.',
    },
    inventaire: {
      title: 'Le tiroir des 14 téléphones', header: 'Déplacez la version minimale · exemple construit',
      alt: 'Quatorze téléphones rangés par version d’Android : un en 8, un en 9, deux en 10, deux en 11, un en 12, trois en 13, deux en 14, un en 15, un en 16. À partir d’Android 8 : 14 téléphones, 9 versions, 54 essais. À partir d’Android 10 : 12 téléphones, 7 versions, 42 essais. À partir d’Android 13 : 7 téléphones, 4 versions, 24 essais. Exemple construit.',
      axis: 'Version d’Android', out: 'dehors', in: 'acceptés', num: [['téléphones', 'acceptés sur 14'], ['versions', 'à essayer'], ['essais', 'à refaire']],
      line1: 'Chaque version acceptée ajoute des essais, à chaque fois.', foot: 'Exemple construit : 6 gestes essayés sur chaque version.',
    },
    chemins: {
      title: 'Trois routes jusqu’aux téléphones', header: 'Choisissez une route · exemple construit',
      alt: 'Trois façons de donner une application Android à 14 collecteurs. Google Play : proposée à tous ceux qui l’ont, contrôle avant publication. Équipe seulement : personnes invitées ou téléphones gérés, mise à jour par le store. Fichier APK : chacun autorise la source et réinstalle à chaque version. Exemple construit.',
      road: ['Google Play', 'Équipe', 'APK'], gate: ['contrôle', 'invités', 'main à main'], home: 'Laiterie', ends: { play: 'le store met à jour', equipe: 'le store met à jour', apk: 'mise à jour à la main' },
      row: ['Qui la reçoit', 'On lui demande', 'À surveiller'],
      cell: {
        play: [['Tous ceux qui ont installé', 'l’application'], ['Presque rien : le store', 'met souvent à jour seul'], ['Les règles du store', 'et la version visée']],
        equipe: [['Les personnes invitées', 'ou les téléphones gérés'], ['Un compte Google, puis', 'accepter l’invitation'], ['La liste, surtout quand', 'quelqu’un part']],
        apk: [['Ceux qui ouvrent', 'le nouveau fichier'], ['Autoriser la source,', 'installer, recommencer'], ['Les versions oubliées', 'et la vérification Android']],
      },
      line1: 'Choisissez la route selon les gens, pas selon la facilité.', foot: 'Exemple construit. Règles lues en décembre 2026.',
    },
  },
  en: {
    cover: { eyebrow: 'ANDROID APP · ALGERIA · 2027', title: ['Create an', 'Android app'], titleSize: 96, subtitle: ['Perfect in the office.', 'And at 5:40, on the road?'] },
    cinq: {
      title: 'The same app, five phones', header: 'Choose a phone · constructed example', clock: '5:40', place: 'Farm 7, the collector’s screen',
      alt: 'The same app on five phones at 5:40. Storage full: the photo of the can is lost. Screen off: the route has holes. Notifications refused: the changed route is not seen. Old Android: a screen closes. Large text: the button leaves the screen. For each case, what fixes it. Constructed example.',
      tab: ['Full', 'Off', 'Silent', 'Old', 'Enlarged'], happens: 'What happens', cures: 'What fixes it',
      what: { plein: ['The photo of the can is taken,', 'then lost. No message.'], veille: ['Two points, then a hole.', 'The route is no longer proven.'], muet: ['The route changed at 5:10.', 'He drives to the old farm.'], ancien: ['The litres screen closes', 'each time he opens it.'], grand: ['The “Confirm” button', 'is below the edge.'] },
      cure: { plein: ['Check the space at the start,', 'shrink the photo at once.'], veille: ['A service with a notification,', 'or one point at each farm.'], muet: ['Show it on opening too, and', 'tell the office who read it.'], ancien: ['Set the lowest version,', 'try it on a real device.'], grand: ['A screen that scrolls,', 'a button always in sight.'] },
      ui: { photo: 'Photo of the can', full: 'No space left', lost: 'Not kept', off: 'Screen off', hole: 'hole', route: 'My route', old: 'Farm 7', next: 'Farm 9', mute: 'No alert', crash: ['The app has', 'stopped'], close: 'Close', big: ['Litres', 'given'], ok: 'Confirm' },
      line1: 'The same file. It is the phones that change.', foot: 'Constructed example: invented dairy, farms and phones.',
    },
    permissions: {
      title: 'A refusal must block nothing', header: 'Open or close each tap · constructed example',
      alt: 'Five cans under a milk pipe. Noting the litres needs no permission. The photo of the can needs the camera; refused, the number is typed. The proof of visit needs location; refused, the farm is picked from a list. The changed route needs notifications; refused, it is seen on opening. Attaching an old photo goes through the system picker, with or without access to photos. Constructed example.',
      perm: [['No', 'permission'], ['Camera', ''], ['Location', ''], ['Notifi-', 'cations'], ['Photos', '']], job: [['Note', 'the litres'], ['Photo of', 'the can'], ['Proof', 'of visit'], ['Changed', 'route'], ['Older', 'photo']],
      yes: 'direct', by: [['', ''], ['Number', 'typed'], ['Farm from', 'a list'], ['Seen on', 'opening'], ['System', 'picker']],
      sum: (d, n) => `${d} direct · ${n} by a detour · 0 blocked`, line1: 'Ask at the moment of the action, explain, accept “no”.', foot: 'Constructed example: your trade may need other detours.',
    },
    tournee: {
      title: 'Screen off: the battery and the points', header: 'Make the round longer · constructed example',
      alt: 'A phone leaves at 5:00 with 80% of battery. Recording all the time, it loses 10 points of battery an hour and keeps 60 positions an hour. Recording at each farm, it loses 5 points an hour and keeps 4 positions an hour. After 6 hours: 20% and 360 positions, or 50% and 24 positions. After 8 hours the first is at 0%. Constructed example.',
      lane: ['All the time', 'At each farm'], pts: 'points', hour: (n) => `${n}:00`, off: 'off', key: ['one stroke = 10 points', 'one farm = 1 point'],
      line1: 'Record what serves as proof, not everything that moves.', foot: 'Constructed example: invented rates. Measure on your phones.',
    },
    inventaire: {
      title: 'The drawer of 14 phones', header: 'Move the lowest version · constructed example',
      alt: 'Fourteen phones arranged by Android version: one on 8, one on 9, two on 10, two on 11, one on 12, three on 13, two on 14, one on 15, one on 16. From Android 8: 14 phones, 9 versions, 54 trials. From Android 10: 12 phones, 7 versions, 42 trials. From Android 13: 7 phones, 4 versions, 24 trials. Constructed example.',
      axis: 'Android version', out: 'out', in: 'accepted', num: [['phones accepted', 'out of 14'], ['versions', 'to try'], ['trials', 'to repeat']],
      line1: 'Each accepted version adds trials, every time.', foot: 'Constructed example: 6 actions tried on each version.',
    },
    chemins: {
      title: 'Three roads to the phones', header: 'Choose a road · constructed example',
      alt: 'Three ways to give an Android app to 14 collectors. Google Play: offered to everyone who has it, review before publishing. Team only: invited people or managed phones, updated through the store. APK file: each person allows the source and installs again with every version. Constructed example.',
      road: ['Google Play', 'Team', 'APK'], gate: ['review', 'invited', 'by hand'], home: 'Dairy', ends: { play: 'updated by the store', equipe: 'updated by the store', apk: 'updated by hand' },
      row: ['Who gets it', 'They must', 'Watch out for'],
      cell: {
        play: [['Everyone who installed', 'the app'], ['Do almost nothing: the store', 'often updates by itself'], ['The store’s rules and', 'the targeted version']],
        equipe: [['The invited people', 'or the managed phones'], ['Have a Google account,', 'then accept the invitation'], ['The list, above all when', 'somebody leaves']],
        apk: [['Those who open', 'the new file'], ['Allow the source,', 'install, start again'], ['Forgotten versions', 'and Android verification']],
      },
      line1: 'Choose the road for the people, not because it is easy.', foot: 'Constructed example. Rules read in December 2026.',
    },
  },
  ar: {
    cover: { eyebrow: 'تطبيق أندرويد · الجزائر · 2027', title: ['إنشاء', 'تطبيق أندرويد'], titleSize: 88, subtitle: ['مثالي في المكتب.', 'وعلى الطريق في الساعة 5:40؟'] },
    cinq: {
      title: 'التطبيق نفسه على خمسة هواتف', header: 'اختاروا هاتفاً · مثال مركّب', clock: '5:40', place: 'المزرعة 7، شاشة جامع الحليب',
      alt: 'التطبيق نفسه على خمسة هواتف في الساعة 5:40. ذاكرة ممتلئة: تضيع صورة الوعاء. شاشة مطفأة: في المسار فراغات. إشعارات مرفوضة: لا يُرى تغيير الطريق. نسخة قديمة: تُغلق إحدى الشاشات. نص كبير: يخرج الزر من الشاشة. ولكل حالة ما يحلّها. مثال مركّب.',
      tab: ['ممتلئ', 'مطفأ', 'صامت', 'قديم', 'مكبَّر'], happens: 'ما الذي يحدث', cures: 'ما الذي يحلّه',
      what: { plein: ['تُلتقط صورة الوعاء', 'ثم تضيع دون أي رسالة.'], veille: ['نقطتان ثم فراغ.', 'لم يعد المسار مثبتاً.'], muet: ['تغيّر الطريق في الساعة 5:10.', 'وهو متّجه إلى المزرعة القديمة.'], ancien: ['تُغلق شاشة اللترات', 'كلما فتحها.'], grand: ['زر «تأكيد»', 'تحت حافة الشاشة.'] },
      cure: { plein: ['فحص المساحة قبل الانطلاق،', 'وتصغير الصورة فوراً.'], veille: ['خدمة مع إشعار ظاهر،', 'أو نقطة عند كل مزرعة.'], muet: ['عرض التغيير عند الفتح أيضاً،', 'وإعلام المكتب بمن قرأ.'], ancien: ['تحديد أقدم نسخة مقبولة،', 'وتجربتها على جهاز حقيقي.'], grand: ['شاشة قابلة للتمرير،', 'وزر ظاهر دائماً.'] },
      ui: { photo: 'صورة الوعاء', full: 'لا توجد مساحة', lost: 'لم تُحفظ', off: 'الشاشة مطفأة', hole: 'فراغ', route: 'طريقي', old: 'المزرعة 7', next: 'المزرعة 9', mute: 'دون تنبيه', crash: ['توقّف', 'التطبيق'], close: 'إغلاق', big: ['اللترات', 'المسلَّمة'], ok: 'تأكيد' },
      line1: 'الملف نفسه، والهواتف هي التي تختلف.', foot: 'مثال مركّب: الملبنة والمزارع والهواتف من الخيال.',
    },
    permissions: {
      title: 'الرفض لا يجب أن يوقف شيئاً', header: 'افتحوا كل صنبور أو أغلقوه · مثال مركّب',
      alt: 'خمسة أوعية تحت أنبوب حليب. تسجيل اللترات لا يحتاج إلى إذن. صورة الوعاء تحتاج إلى الكاميرا، وعند الرفض يُكتب الرقم. إثبات المرور يحتاج إلى الموقع، وعند الرفض تُختار المزرعة من قائمة. الطريق الجديد يحتاج إلى الإشعارات، وعند الرفض يُرى عند الفتح. إرفاق صورة قديمة يمرّ عبر منتقي النظام مع الإذن أو دونه. مثال مركّب.',
      perm: [['دون', 'إذن'], ['الكاميرا', ''], ['الموقع', ''], ['الإشعارات', ''], ['الصور', '']], job: [['تسجيل', 'اللترات'], ['صورة', 'الوعاء'], ['إثبات', 'المرور'], ['الطريق', 'الجديد'], ['صورة', 'قديمة']],
      yes: 'مباشر', by: [['', ''], ['رقم', 'مكتوب'], ['مزرعة', 'من قائمة'], ['عند', 'الفتح'], ['منتقي', 'النظام']],
      sum: (d, n) => `مباشر: ${d} · بطريق بديل: ${n} · متوقّف: 0`, line1: 'الطلب لحظة الاستعمال، والشرح، وقبول كلمة «لا».', foot: 'مثال مركّب: قد تحتاج مهنتكم إلى طرق بديلة أخرى.',
    },
    tournee: {
      title: 'الشاشة مطفأة: البطارية والنقاط', header: 'أطيلوا الجولة · مثال مركّب',
      alt: 'ينطلق هاتف في الساعة 5:00 وبطاريته 80%. مع التسجيل الدائم يفقد 10 نقاط من البطارية كل ساعة ويحفظ 60 موقعاً في الساعة. ومع التسجيل عند كل مزرعة يفقد 5 نقاط كل ساعة ويحفظ 4 مواقع. بعد 6 ساعات: 20% و360 موقعاً، أو 50% و24 موقعاً. وبعد 8 ساعات يصل الأول إلى 0%. مثال مركّب.',
      lane: ['تسجيل دائم', 'عند كل مزرعة'], pts: 'النقاط', hour: (n) => `${n}:00`, off: 'مطفأ', key: ['كل خط = 10 نقاط', 'كل مزرعة = نقطة واحدة'],
      line1: 'سجّلوا ما يصلح دليلاً، لا كل ما يتحرّك.', foot: 'مثال مركّب: النسب من الخيال. قيسوا على هواتفكم.',
    },
    inventaire: {
      title: 'درج الهواتف وعددها 14', header: 'حرّكوا أقدم نسخة مقبولة · مثال مركّب',
      alt: 'أربعة عشر هاتفاً مرتّبة حسب نسخة Android: واحد بنسخة 8، وواحد بنسخة 9، واثنان بنسخة 10، واثنان بنسخة 11، وواحد بنسخة 12، وثلاثة بنسخة 13، واثنان بنسخة 14، وواحد بنسخة 15، وواحد بنسخة 16. ابتداءً من Android 8: عدد الهواتف 14 والنسخ 9 والتجارب 54. ابتداءً من Android 10: عدد الهواتف 12 والنسخ 7 والتجارب 42. ابتداءً من Android 13: عدد الهواتف 7 والنسخ 4 والتجارب 24. مثال مركّب.',
      axis: 'نسخة Android', out: 'خارجاً', in: 'مقبولة', num: [['الهواتف المقبولة', 'من أصل 14'], ['عدد النسخ', 'التي تُجرَّب'], ['عدد التجارب', 'التي تُعاد']],
      line1: 'كل نسخة مقبولة ثمنها تجارب تُعاد مع كل تحديث.', foot: 'مثال مركّب: 6 حركات تُجرَّب على كل نسخة.',
    },
    chemins: {
      title: 'ثلاث طرق إلى الهواتف', header: 'اختاروا طريقاً · مثال مركّب',
      alt: 'ثلاث طرق لإيصال تطبيق أندرويد إلى 14 جامع حليب. Google Play: يُعرض على كل من لديه التطبيق، مع مراجعة قبل النشر. الفريق فقط: أشخاص مدعوّون أو هواتف تديرها المؤسسة، والتحديث عبر المتجر. ملف APK: يسمح كل شخص بالمصدر ويعيد التثبيت مع كل نسخة. مثال مركّب.',
      road: ['Google Play', 'الفريق', 'APK'], gate: ['مراجعة', 'مدعوّون', 'يداً بيد'], home: 'الملبنة', ends: { play: 'التحديث عبر المتجر', equipe: 'التحديث عبر المتجر', apk: 'التحديث يدوياً' },
      row: ['من يستلمه', 'المطلوب منه', 'ما يُراقَب'],
      cell: {
        play: [['كل من ثبّت', 'التطبيق'], ['لا شيء تقريباً: المتجر', 'يحدّث وحده في الغالب'], ['قواعد المتجر', 'والنسخة المستهدفة']],
        equipe: [['الأشخاص المدعوّون', 'أو الهواتف المُدارة'], ['حساب Google', 'ثم قبول الدعوة'], ['القائمة، خصوصاً', 'حين يغادر أحدهم']],
        apk: [['من يفتح', 'الملف الجديد'], ['السماح بالمصدر', 'والتثبيت ثم الإعادة'], ['النسخ المنسيّة', 'والتحقّق في Android']],
      },
      line1: 'اختاروا الطريق حسب الناس لا حسب السهولة.', foot: 'مثال مركّب. قُرئت القواعد في ديسمبر 2026.',
    },
  },
};
