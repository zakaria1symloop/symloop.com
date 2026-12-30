// Data and words of the figures of application-iphone.mjs (DRAWN) and of the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything is a constructed example: the wedding-dress workshop, its brides, the dates, the
// messages and the twelve photos are invented to explain how an iPhone application is built. The limits of Apple (7 days,
// 90 days, who may install) come from Apple's own pages, read on 24 December 2026. No amount of money, no building time.
export const span = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const EX = { fr: 'Exemple construit.', en: 'Constructed example.', ar: 'مثال مركّب.' };

// ── 1. five moments of the bride's year ───────────────────────────────────
export const AN_OPT = ['lien', 'etape', 'widget', 'photos', 'activite'];
export const AN_DEF = 'widget';

// ── 2. five threads: what the workshop sends ──────────────────────────────
export const FI_OPT = ['robe', 'essayage', 'solde', 'promo', 'collection'];
export const FI_DEF = { robe: true, essayage: true, solde: true, promo: true, collection: false };
export const USEFUL = ['robe', 'essayage', 'solde'];
export const ADS = ['promo', 'collection'];
const count = (s, list) => list.filter((k) => s[k]).length;
// the constructed rule: no advertising, the iPhone rings; one, she silences the application; two, she turns everything off
export const mood = (s) => ['sonne', 'silence', 'coupe'][count(s, ADS)];
export const sent = (s) => count(s, FI_OPT);
export const onTime = (s) => (mood(s) === 'sonne' ? count(s, USEFUL) : 0);

// ── 3. three ribbons and a wedding on day 120 ─────────────────────────────
export const RU = { days: [0, 7, 8, 45, 90, 91, 120], def: 5, free: 7, flight: 90, wedding: 120, start: [2027, 3, 24] };
export const opens = (day, limit) => day <= limit;
export const leftDays = (day, limit) => Math.max(0, limit - day);
export const dateOf = (day) => { const d = new Date(Date.UTC(RU.start[0], RU.start[1], RU.start[2] + day)); return [d.getUTCDate(), d.getUTCMonth()]; };

// ── 4. five doors ─────────────────────────────────────────────────────────
export const PO_OPT = ['public', 'lien', 'surmesure', 'testflight', 'web'];
export const PO_DEF = 'lien';

// ── 5. two embroidery hoops ───────────────────────────────────────────────
export const TA_OPT = ['tout', 'choix', 'camera', 'visage', 'suivi'];
export const TA_DEF = { tout: false, choix: true, camera: true, visage: true, suivi: false };
export const TA = { photos: 12, chosen: 3 };
export const seen = (s) => (s.tout ? TA.photos : s.choix ? TA.chosen : 0);
export const total = (s) => seen(s) + (s.camera ? 1 : 0);

// ── the sentences under the controls ──────────────────────────────────────
const AN_SAY = {
  fr: {
    lien: 'Mars. L’atelier envoie un lien dans un message. Si l’application est installée, il ouvre directement la bonne robe. Sinon, il ouvre la page web de cette robe. Rien à chercher, dans les deux cas.',
    etape: 'Mai. Une notification sur l’écran verrouillé : « Veste coupée, étape 2 sur 5 ». Pas de photo, pas de montant : n’importe qui peut lire cet écran.',
    widget: 'Juin. Un widget compte les jours jusqu’à l’essayage : 12. Elle le lit en regardant l’heure. L’application n’a pas été ouverte.',
    photos: 'Juillet. Les photos de l’essayage restent floues tant que Face ID ne l’a pas reconnue. L’application reçoit seulement « oui » ou « non », jamais le visage.',
    activite: 'Août, jour de la livraison. Une activité en direct suit la robe sur l’écran verrouillé : arrivée prévue à 16 h. Elle commence le matin et se termine avec la livraison.',
  },
  en: {
    lien: 'March. The workshop sends a link in a message. If the app is installed, it opens the right dress directly. If not, it opens the web page of that dress. Nothing to search for, either way.',
    etape: 'May. A notification on the lock screen: “Jacket cut, step 2 of 5”. No photo, no amount: anyone can read this screen.',
    widget: 'June. A widget counts the days to the fitting: 12. She reads it while checking the time. The app has not been opened.',
    photos: 'July. The fitting photos stay blurred until Face ID has recognised her. The app receives only “yes” or “no”, never the face.',
    activite: 'August, delivery day. A live activity follows the dress on the lock screen: expected at 16:00. It starts in the morning and ends with the delivery.',
  },
  ar: {
    lien: 'مارس. ترسل الورشة رابطاً في رسالة. إذا كان التطبيق مثبّتاً فتح الرابط الفستان المطلوب مباشرة. وإن لم يكن مثبّتاً فتح صفحة الويب الخاصة بهذا الفستان. لا شيء للبحث عنه في الحالتين.',
    etape: 'ماي. إشعار على شاشة القفل: «قُصّت السترة، المرحلة 2 من 5». لا صورة ولا مبلغ، لأن أي شخص يستطيع قراءة هذه الشاشة.',
    widget: 'جوان. أداة على الشاشة تعدّ الأيام الباقية للقياس: 12. تقرؤها العروس وهي تنظر إلى الساعة، دون أن تفتح التطبيق.',
    photos: 'جويلية. تبقى صور القياس ضبابية إلى أن يتعرّف عليها Face ID. ولا يستلم التطبيق إلا «نعم» أو «لا»، ولا يستلم الوجه أبداً.',
    activite: 'أوت، يوم التسليم. نشاط مباشر يتابع الفستان على شاشة القفل: الوصول المتوقّع في الساعة 16:00. يبدأ صباحاً وينتهي مع التسليم.',
  },
};
const FI_SAY = {
  fr: (s) => { const n = sent(s); const u = onTime(s); const m = mood(s); return `${n === 0 ? 'Rien n’est envoyé : elle appellera l’atelier.' : `${n} ${n > 1 ? 'messages envoyés' : 'message envoyé'}, ${u} ${u > 1 ? 'vus' : 'vu'} à temps.`} ${{ sonne: n ? 'Tous parlent de sa robe : elle laisse sonner.' : '', silence: 'Une publicité a suffi : elle met l’application en silence. Le reste arrive sans bruit, elle le verra plus tard.', coupe: 'Deux publicités : elle coupe toutes les notifications. Le rappel d’essayage disparaît avec elles.' }[m]} ${EX.fr}`.replace(/ {2,}/g, ' '); },
  en: (s) => { const n = sent(s); const u = onTime(s); const m = mood(s); return `${n === 0 ? 'Nothing is sent: she will call the workshop.' : `${n} ${n > 1 ? 'messages' : 'message'} sent, ${u} seen in time.`} ${{ sonne: n ? 'All of them are about her dress: she lets the iPhone ring.' : '', silence: 'One advertisement was enough: she silences the app. The rest arrives without a sound, she will see it later.', coupe: 'Two advertisements: she turns all notifications off. The fitting reminder disappears with them.' }[m]} ${EX.en}`.replace(/ {2,}/g, ' '); },
  ar: (s) => { const n = sent(s); const u = onTime(s); const m = mood(s); return `${n === 0 ? 'لا شيء يُرسل: ستتّصل العروس بالورشة.' : `عدد الرسائل المرسلة ${n}، وعدد ما رأته في وقته ${u}.`} ${{ sonne: n ? 'كلها عن فستانها، فتترك الهاتف يرنّ.' : '', silence: 'إعلان واحد كان كافياً: تجعل التطبيق صامتاً. ويصل الباقي دون صوت، فتراه لاحقاً.', coupe: 'إعلانان: توقف كل الإشعارات، ويختفي معها التذكير بالقياس.' }[m]} ${EX.ar}`.replace(/ {2,}/g, ' '); },
};
export const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};
export const dateText = (l, day) => { const [d, m] = dateOf(day); return `${d} ${MONTHS[l][m]}`; };
const RU_SAY = {
  fr: (i) => { const d = RU.days[i]; const f = leftDays(d, RU.flight); return `Jour ${d}, le ${dateText('fr', d)}. ${opens(d, RU.free) ? 'Installée avec un compte gratuit, l’application s’ouvre encore.' : `Installée avec un compte gratuit, elle ne s’ouvre plus : la limite était ${RU.free} jours.`} ${opens(d, RU.flight) ? (f ? `La version TestFlight s’ouvre, il lui reste ${f} jours.` : 'La version TestFlight vit son dernier jour.') : `La version TestFlight est fermée : la limite était ${RU.flight} jours.`} ${d === RU.wedding ? 'C’est le jour du mariage : seule la version de l’App Store est encore là.' : 'La version de l’App Store n’a pas cette limite.'} ${EX.fr}`; },
  en: (i) => { const d = RU.days[i]; const f = leftDays(d, RU.flight); return `Day ${d}, ${dateText('en', d)}. ${opens(d, RU.free) ? 'Installed with a free account, the app still opens.' : `Installed with a free account, it no longer opens: the limit was ${RU.free} days.`} ${opens(d, RU.flight) ? (f ? `The TestFlight version opens, with ${f} days left.` : 'The TestFlight version is on its last day.') : `The TestFlight version is closed: the limit was ${RU.flight} days.`} ${d === RU.wedding ? 'It is the wedding day: only the App Store version is still there.' : 'The App Store version does not have this limit.'} ${EX.en}`; },
  ar: (i) => { const d = RU.days[i]; const f = leftDays(d, RU.flight); return `اليوم ${d}، الموافق ${dateText('ar', d)}. ${opens(d, RU.free) ? 'التطبيق المثبّت بحساب مجاني ما زال يُفتح.' : `التطبيق المثبّت بحساب مجاني لم يعد يُفتح، فالحدّ هو ${RU.free} أيام.`} ${opens(d, RU.flight) ? (f ? `نسخة TestFlight تُفتح، وعدد الأيام الباقية لها ${f}.` : 'نسخة TestFlight في يومها الأخير.') : `نسخة TestFlight أُغلقت، فالحدّ هو ${RU.flight} يوماً.`} ${d === RU.wedding ? 'إنه يوم العرس: لم تبقَ إلا نسخة App Store.' : 'نسخة App Store ليس لها هذا الحدّ.'} ${EX.ar}`; },
};
const PO_SAY = {
  fr: {
    public: 'App Store, public : tout le monde peut trouver l’application et l’installer, dans les pays que vous choisissez. Apple la contrôle avant. C’est la porte de toutes les mariées.',
    lien: 'App Store, non répertoriée : elle n’apparaît dans aucune recherche, on l’installe avec un lien direct. Apple la contrôle aussi. Le lien peut circuler, donc il faut un code ou un compte à l’intérieur.',
    surmesure: 'Application sur mesure : seules les organisations que vous désignez la voient, dans Apple Business. C’est une porte pour une entreprise et ses équipes, pas pour des mariées. Vérifiez d’abord ce qui est ouvert dans votre pays.',
    testflight: 'TestFlight : pour essayer, avec des personnes invitées, jusqu’à 100 dans l’équipe et 10 000 à l’extérieur. Chaque version se ferme après 90 jours. C’est une cabine d’essayage, pas une boutique.',
    web: 'Page web privée : un lien par cliente, sur n’importe quel téléphone, sans installation et sans contrôle d’Apple. Pas de widget ni d’activité en direct. Pour un petit atelier, c’est souvent assez.',
  },
  en: {
    public: 'App Store, public: everybody can find the app and install it, in the countries you choose. Apple reviews it first. This is the door for all brides.',
    lien: 'App Store, unlisted: it appears in no search, people install it with a direct link. Apple reviews it too. The link can travel, so there must be a code or an account inside.',
    surmesure: 'Custom app: only the organisations you name can see it, in Apple Business. It is a door for a company and its teams, not for brides. First check what is open in your country.',
    testflight: 'TestFlight: for trying, with invited people, up to 100 in the team and 10,000 outside. Each version closes after 90 days. It is a fitting room, not a shop.',
    web: 'Private web page: one link per client, on any phone, with nothing to install and no Apple review. No widget and no live activity. For a small workshop, it is often enough.',
  },
  ar: {
    public: 'متجر App Store للعموم: يستطيع الجميع العثور على التطبيق وتثبيته في البلدان التي تختارونها. وتراجعه Apple قبل ذلك. هذا هو الباب المناسب لكل العرائس.',
    lien: 'متجر App Store دون إدراج: لا يظهر التطبيق في أي بحث، ويُثبَّت برابط مباشر. وتراجعه Apple أيضاً. قد ينتقل الرابط من شخص إلى آخر، فلا بدّ من رمز أو حساب في الداخل.',
    surmesure: 'تطبيق مخصّص: لا تراه إلا المؤسسات التي تحدّدونها، داخل Apple Business. هو باب لشركة وفرقها، لا للعرائس. تحقّقوا أولاً ممّا هو متاح في بلدكم.',
    testflight: 'خدمة TestFlight: للتجربة مع أشخاص مدعوّين، حتى 100 داخل الفريق و10000 خارجه. وتُغلق كل نسخة بعد 90 يوماً. هي غرفة قياس لا متجر.',
    web: 'صفحة ويب خاصة: رابط لكل زبونة، على أي هاتف، دون تثبيت ودون مراجعة من Apple. لا أداة على الشاشة ولا نشاط مباشر. وهي تكفي غالباً ورشة صغيرة.',
  },
};
const TA_SAY = {
  fr: (s) => `${s.tout ? `L’application demande toute la photothèque : si la mariée accepte, elle voit les ${TA.photos} photos.` : s.choix ? `La mariée choisit dans le sélecteur du système : l’application reçoit ${TA.chosen} photos sur ${TA.photos}, sans rien demander.` : 'L’application ne voit aucune photo déjà prise.'}${s.tout && s.choix ? ` Le sélecteur aurait suffi pour les ${TA.chosen} photos utiles.` : ''} ${s.camera ? 'L’appareil photo ajoute 1 photo prise sur place.' : 'Aucune photo prise sur place.'} ${s.visage ? 'Face ID répond « oui » ou « non », jamais un visage.' : 'Sans Face ID, un code ouvre les photos.'} ${s.suivi ? 'Demander le suivi ajoute une fenêtre inquiétante, pour rien : cette application n’en a pas besoin.' : 'Pas de suivi, donc pas de fenêtre.'} ${EX.fr}`,
  en: (s) => `${s.tout ? `The app asks for the whole photo library: if the bride accepts, it sees all ${TA.photos} photos.` : s.choix ? `The bride chooses in the system picker: the app receives ${TA.chosen} photos out of ${TA.photos}, without asking for anything.` : 'The app sees no photo already taken.'}${s.tout && s.choix ? ` The picker would have been enough for the ${TA.chosen} useful photos.` : ''} ${s.camera ? 'The camera adds 1 photo taken on the spot.' : 'No photo taken on the spot.'} ${s.visage ? 'Face ID answers “yes” or “no”, never a face.' : 'Without Face ID, a code opens the photos.'} ${s.suivi ? 'Asking to track adds a worrying window, for nothing: this app does not need it.' : 'No tracking, so no window.'} ${EX.en}`,
  ar: (s) => `${s.tout ? `يطلب التطبيق مكتبة الصور كلها: إذا وافقت العروس رأى الصور جميعها، وعددها ${TA.photos}.` : s.choix ? `تختار العروس من منتقي النظام: يستلم التطبيق ${TA.chosen} صور من ${TA.photos} دون أن يطلب أي إذن.` : 'لا يرى التطبيق أي صورة التُقطت من قبل.'}${s.tout && s.choix ? ` وكان المنتقي كافياً للصور المفيدة، وعددها ${TA.chosen}.` : ''} ${s.camera ? 'وتضيف الكاميرا صورة واحدة تُلتقط في المكان.' : 'ولا صورة تُلتقط في المكان.'} ${s.visage ? 'ويجيب Face ID بـ«نعم» أو «لا»، ولا يعطي وجهاً أبداً.' : 'ودون Face ID يفتح رمزٌ الصور.'} ${s.suivi ? 'طلب التتبّع يضيف نافذة مقلقة دون فائدة، فهذا التطبيق لا يحتاج إليه.' : 'لا تتبّع، إذن لا نافذة.'} ${EX.ar}`,
};

export const CONTROLS = {
  fr: {
    annee: { label: 'Le moment', options: ['Mars · le lien', 'Mai · l’étape', 'Juin · l’essayage', 'Juillet · les photos', 'Août · la livraison'], say: (k) => AN_SAY.fr[k] },
    fils: { label: 'L’atelier envoie', options: ['La robe avance', 'Essayage demain', 'Rappel du solde', 'Une promotion', 'Nouvelle collection'], say: FI_SAY.fr },
    ruban: { label: 'Âge de la version', format: (i) => `jour ${RU.days[i]}`, say: RU_SAY.fr },
    portes: { label: 'La porte', options: ['App Store public', 'App Store par lien', 'Sur mesure', 'TestFlight', 'Page web privée'], say: (k) => PO_SAY.fr[k] },
    tambours: { label: 'L’application demande', options: ['Toutes les photos', 'Photos choisies', 'Appareil photo', 'Face ID', 'Le suivi'], say: TA_SAY.fr },
  },
  en: {
    annee: { label: 'The moment', options: ['March · the link', 'May · the step', 'June · the fitting', 'July · the photos', 'August · the delivery'], say: (k) => AN_SAY.en[k] },
    fils: { label: 'The workshop sends', options: ['The dress moves on', 'Fitting tomorrow', 'Balance reminder', 'A promotion', 'New collection'], say: FI_SAY.en },
    ruban: { label: 'Age of the version', format: (i) => `day ${RU.days[i]}`, say: RU_SAY.en },
    portes: { label: 'The door', options: ['Public App Store', 'App Store by link', 'Custom app', 'TestFlight', 'Private web page'], say: (k) => PO_SAY.en[k] },
    tambours: { label: 'The app asks for', options: ['All photos', 'Chosen photos', 'Camera', 'Face ID', 'Tracking'], say: TA_SAY.en },
  },
  ar: {
    annee: { label: 'اللحظة', options: ['مارس · الرابط', 'ماي · المرحلة', 'جوان · القياس', 'جويلية · الصور', 'أوت · التسليم'], say: (k) => AN_SAY.ar[k] },
    fils: { label: 'الورشة ترسل', options: ['الفستان يتقدّم', 'القياس غداً', 'تذكير بالباقي', 'عرض ترويجي', 'مجموعة جديدة'], say: FI_SAY.ar },
    ruban: { label: 'عمر النسخة بالأيام', format: (i) => String(RU.days[i]), say: RU_SAY.ar },
    portes: { label: 'الباب', options: ['App Store للعموم', 'App Store برابط', 'تطبيق مخصّص', 'TestFlight', 'صفحة ويب خاصة'], say: (k) => PO_SAY.ar[k] },
    tambours: { label: 'يطلب التطبيق', options: ['كل الصور', 'صور مختارة', 'الكاميرا', 'Face ID', 'التتبّع'], say: TA_SAY.ar },
  },
};

// ── the words drawn inside the figures ────────────────────────────────────
export const DRAWN = {
  fr: {
    cover: { eyebrow: 'APPLICATION IPHONE · ALGÉRIE · 2027', title: ['Créer une application', 'iPhone'], titleSize: 86, subtitle: ['Le plus utile se passe', 'avant de l’ouvrir.'], note: ['Essayage', 'dans 12 jours'] },
    annee: {
      title: 'Une année de mariée, l’application fermée', header: 'Choisissez un moment · exemple construit',
      alt: 'Cinq moments d’une mariée qui vit à Lyon. En mars, un lien reçu dans un message ouvre la bonne robe. En mai, une notification dit que la robe est à l’étape 2 sur 5. En juin, un widget compte 12 jours avant l’essayage. En juillet, Face ID ouvre les photos privées. En août, une activité en direct annonce la livraison à 16 h. Exemple construit.',
      month: ['mars', 'mai', 'juin', 'juil.', 'août'], place: { lien: 'Un message', etape: 'Écran verrouillé', widget: 'Écran d’accueil', photos: 'Photos privées', activite: 'Écran verrouillé' },
      what: { lien: ['Le lien ouvre la bonne robe,', 'pas l’accueil d’un catalogue.'], etape: ['Une phrase utile et neutre,', 'lisible par n’importe qui.'], widget: ['Le nombre qu’elle cherche,', 'sans ouvrir l’application.'], photos: ['Un visage reconnu, un « oui »,', 'et les photos s’ouvrent.'], activite: ['La livraison suivie en direct,', 'le temps d’une journée.'] },
      ui: { shop: 'L’atelier', msg: 'Votre robe est là', open: 'Voir ma robe', date: 'mardi 18 mai', time: '14:20', push: ['Veste coupée.', 'Étape 2 sur 5'], fit: 'Essayage dans', days: 'jours', look: ['Regardez', 'l’iPhone'], yes: 'oui', dday: 'samedi 21 août', arrive: 'La robe arrive', at: '16 h', door: 'chez vous' },
      line1: 'La robe avance. Le téléphone le dit, au bon endroit.', foot: 'Exemple construit : atelier, mariée et dates inventés.',
    },
    fils: {
      title: 'Cinq fils jusqu’au téléphone de la mariée', header: 'Tirez ou coupez chaque fil · exemple construit',
      alt: 'Cinq bobines, cinq messages : la robe avance, essayage demain, rappel du solde, une promotion, une nouvelle collection. Règle construite : sans publicité, le téléphone sonne et tout est vu à temps ; avec une publicité, la mariée met l’application en silence ; avec deux, elle coupe toutes les notifications. Exemple construit.',
      label: [['La robe', 'avance'], ['Essayage', 'demain'], ['Rappel', 'du solde'], ['Une', 'promotion'], ['Nouvelle', 'collection']],
      state: { vide: ['Rien', 'elle appellera'], sonne: ['Ça sonne', 'elle regarde'], silence: ['En silence', 'elle verra plus tard'], coupe: ['Tout coupé', 'plus rien n’arrive'] },
      sent: 'envoyés', seen: 'vus à temps', line1: 'Une publicité coûte le rappel d’essayage.', foot: 'Règle inventée : 1 publicité, silence ; 2 publicités, tout coupé.',
    },
    ruban: {
      title: 'Trois rubans, un mariage au jour 120', header: 'Avancez dans le temps · exemple construit',
      alt: 'La même application donnée à la mariée le 24 avril de trois façons. Avec un compte gratuit, elle s’ouvre jusqu’au jour 7. Avec TestFlight, jusqu’au jour 90, le 23 juillet. Depuis l’App Store, cette limite n’existe pas. Le mariage est au jour 120, le 22 août : TestFlight s’est fermé 30 jours avant. Dates construites, limites lues chez Apple.',
      name: [['Compte', 'gratuit'], ['Test-', 'Flight'], ['App', 'Store']], limit: ['7 jours', '90 jours', 'sans cette limite'], open: 's’ouvre', closed: 'fermée', wed: 'mariage', day: 'jour', gap: ['30 jours', 'sans rien'],
      line1: 'TestFlight sert à essayer, pas à livrer.', foot: 'Dates inventées. Limites lues chez Apple en décembre 2026.',
    },
    portes: {
      title: 'La rue de l’atelier : cinq portes', header: 'Choisissez une porte · exemple construit',
      alt: 'Cinq façons de donner une application ou une page à ses clientes. App Store public : tout le monde. App Store par lien, non répertoriée : ceux qui ont le lien. Sur mesure : les organisations désignées dans Apple Business. TestFlight : les personnes invitées, 90 jours par version. Page web privée : tout téléphone, sans installation. Exemple construit.',
      sign: [['App Store', 'public'], ['App Store', 'par lien'], ['Sur', 'mesure'], ['Test-', 'Flight'], ['Page', 'web']], row: ['Qui entre', 'Contrôle', 'Pour quoi'],
      cell: {
        public: [['Tout le monde, dans les', 'pays que vous choisissez'], ['Apple, avant chaque', 'nouvelle version'], ['Toutes les mariées,', 'même les futures']],
        lien: [['Ceux qui ont le lien,', 'introuvable en recherche'], ['Apple, plus une demande', 'à faire en premier'], ['Des clientes connues,', 'avec un code à l’intérieur']],
        surmesure: [['Les organisations que', 'vous désignez'], ['Apple, puis l’entreprise', 'distribue elle-même'], ['Une société et ses équipes,', 'pas des mariées']],
        testflight: [['Des personnes invitées,', '10 000 au plus à l’extérieur'], ['Apple regarde la première', 'version des invités'], ['Essayer. Chaque version', 'se ferme après 90 jours']],
        web: [['Qui a le lien, sur', 'n’importe quel téléphone'], ['Personne d’autre que vous :', 'protégez chaque page'], ['Un petit atelier, ou le', 'premier essai de l’idée']],
      },
      line1: 'La porte dépend de qui doit entrer.', foot: 'Exemple construit. Règles lues chez Apple en décembre 2026.',
    },
    tambours: {
      title: 'Ce que l’application demande, ce qu’elle reçoit', header: 'Cochez les demandes · exemple construit',
      alt: 'À gauche, les 12 photos du téléphone de la mariée. À droite, ce que l’application reçoit. Toute la photothèque : 12 photos si elle accepte. Le sélecteur du système : les 3 photos choisies, sans permission. L’appareil photo : 1 photo prise sur place. Face ID : oui ou non, jamais le visage. Le suivi : une fenêtre de plus, inutile ici. Exemple construit.',
      left: 'Son iPhone', right: 'L’atelier reçoit', none: 'rien', photos: 'photos', fresh: 'prise sur place', face: ['Face ID', 'un code'], ans: ['« oui » ou « non »', 'à taper, sans caméra'], track: ['Le suivi', 'Pas de suivi'], trk: ['une fenêtre pour rien', 'aucune fenêtre'],
      line1: 'Demander moins, et recevoir juste ce qui sert.', foot: 'Exemple construit : 12 photos, dont 3 utiles à l’atelier.',
    },
  },
  en: {
    cover: { eyebrow: 'IPHONE APP · ALGERIA · 2027', title: ['Create an', 'iPhone app'], titleSize: 96, subtitle: ['The most useful part', 'happens before opening it.'], note: ['Fitting', 'in 12 days'] },
    annee: {
      title: 'A bride’s year, with the app closed', header: 'Choose a moment · constructed example',
      alt: 'Five moments of a bride who lives in Lyon. In March, a link received in a message opens the right dress. In May, a notification says the dress is at step 2 of 5. In June, a widget counts 12 days to the fitting. In July, Face ID opens the private photos. In August, a live activity announces the delivery at 16:00. Constructed example.',
      month: ['March', 'May', 'June', 'July', 'Aug.'], place: { lien: 'A message', etape: 'Lock screen', widget: 'Home screen', photos: 'Private photos', activite: 'Lock screen' },
      what: { lien: ['The link opens the right dress,', 'not the front page of a catalogue.'], etape: ['A useful, neutral sentence', 'that anyone may read.'], widget: ['The number she looks for,', 'without opening the app.'], photos: ['A face recognised, one “yes”,', 'and the photos open.'], activite: ['The delivery followed live,', 'for the length of a day.'] },
      ui: { shop: 'The workshop', msg: 'Your dress is here', open: 'See my dress', date: 'Tuesday 18 May', time: '14:20', push: ['Jacket cut.', 'Step 2 of 5'], fit: 'Fitting in', days: 'days', look: ['Look at', 'the iPhone'], yes: 'yes', dday: 'Saturday 21 Aug.', arrive: 'The dress arrives', at: '16:00', door: 'your door' },
      line1: 'The dress moves on. The phone says so, in the right place.', foot: 'Constructed example: invented workshop, bride and dates.',
    },
    fils: {
      title: 'Five threads to the bride’s phone', header: 'Pull or cut each thread · constructed example',
      alt: 'Five spools, five messages: the dress moves on, fitting tomorrow, balance reminder, a promotion, a new collection. Constructed rule: with no advertising, the phone rings and everything is seen in time; with one advertisement, the bride silences the app; with two, she turns all notifications off. Constructed example.',
      label: [['The dress', 'moves on'], ['Fitting', 'tomorrow'], ['Balance', 'reminder'], ['A', 'promotion'], ['New', 'collection']],
      state: { vide: ['Nothing', 'she will call'], sonne: ['It rings', 'she looks'], silence: ['Silenced', 'she will see it later'], coupe: ['All off', 'nothing arrives'] },
      sent: 'sent', seen: 'seen in time', line1: 'One advertisement costs the fitting reminder.', foot: 'Invented rule: 1 advertisement, silence; 2, all turned off.',
    },
    ruban: {
      title: 'Three ribbons, a wedding on day 120', header: 'Move through time · constructed example',
      alt: 'The same app given to the bride on 24 April in three ways. With a free account, it opens until day 7. With TestFlight, until day 90, 23 July. From the App Store, this limit does not exist. The wedding is on day 120, 22 August: TestFlight closed 30 days before. Constructed dates, limits read on Apple’s pages.',
      name: [['Free', 'account'], ['Test-', 'Flight'], ['App', 'Store']], limit: ['7 days', '90 days', 'without this limit'], open: 'opens', closed: 'closed', wed: 'wedding', day: 'day', gap: ['30 days', 'of nothing'],
      line1: 'TestFlight is for trying, not for delivering.', foot: 'Invented dates. Limits read on Apple’s pages, December 2026.',
    },
    portes: {
      title: 'The workshop’s street: five doors', header: 'Choose a door · constructed example',
      alt: 'Five ways to give an app or a page to clients. Public App Store: everybody. App Store by link, unlisted: those who have the link. Custom app: the organisations named in Apple Business. TestFlight: invited people, 90 days per version. Private web page: any phone, nothing to install. Constructed example.',
      sign: [['App Store', 'public'], ['App Store', 'by link'], ['Custom', 'app'], ['Test-', 'Flight'], ['Web', 'page']], row: ['Who enters', 'Review', 'What for'],
      cell: {
        public: [['Everybody, in the', 'countries you choose'], ['Apple, before each', 'new version'], ['All brides, even', 'the future ones']],
        lien: [['Those who have the link;', 'no search finds it'], ['Apple, plus a request', 'to make first'], ['Known clients, with', 'a code inside']],
        surmesure: [['The organisations', 'you name'], ['Apple, then the company', 'distributes it itself'], ['A company and its teams,', 'not brides']],
        testflight: [['Invited people, at most', '10,000 from outside'], ['Apple looks at the first', 'version for guests'], ['Trying. Each version', 'closes after 90 days']],
        web: [['Whoever has the link,', 'on any phone'], ['Nobody but you:', 'protect each page'], ['A small workshop, or the', 'first test of the idea']],
      },
      line1: 'The door depends on who must come in.', foot: 'Constructed example. Rules read on Apple’s pages, December 2026.',
    },
    tambours: {
      title: 'What the app asks for, what it receives', header: 'Tick the requests · constructed example',
      alt: 'On one side, the 12 photos on the bride’s phone. On the other, what the app receives. The whole library: 12 photos if she accepts. The system picker: the 3 chosen photos, without permission. The camera: 1 photo taken on the spot. Face ID: yes or no, never the face. Tracking: one more window, useless here. Constructed example.',
      left: 'Her iPhone', right: 'The workshop gets', none: 'nothing', photos: 'photos', fresh: 'taken on the spot', face: ['Face ID', 'A code'], ans: ['“yes” or “no”', 'typed, without a camera'], track: ['Tracking', 'No tracking'], trk: ['a window for nothing', 'no window at all'],
      line1: 'Ask for less, and receive just what is useful.', foot: 'Constructed example: 12 photos, 3 of them useful to the workshop.',
    },
  },
  ar: {
    cover: { eyebrow: 'تطبيق آيفون · الجزائر · 2027', title: ['إنشاء', 'تطبيق ايفون'], titleSize: 88, subtitle: ['أنفع ما فيه يحدث', 'قبل أن يُفتح.'], note: ['القياس', 'بعد 12 يوماً'] },
    annee: {
      title: 'سنة عروس والتطبيق مغلق', header: 'اختاروا لحظة · مثال مركّب',
      alt: 'خمس لحظات لعروس تعيش في ليون. في مارس يفتح رابط في رسالة الفستان المطلوب. في ماي يقول إشعار إن الفستان في المرحلة 2 من 5. في جوان تعدّ أداة على الشاشة 12 يوماً قبل القياس. في جويلية يفتح Face ID الصور الخاصة. في أوت يعلن نشاط مباشر التسليم في الساعة 16:00. مثال مركّب.',
      month: ['مارس', 'ماي', 'جوان', 'جويلية', 'أوت'], place: { lien: 'رسالة', etape: 'شاشة القفل', widget: 'الشاشة الرئيسية', photos: 'صور خاصة', activite: 'شاشة القفل' },
      what: { lien: ['الرابط يفتح الفستان المطلوب،', 'لا واجهة كتالوج.'], etape: ['جملة مفيدة ومحايدة،', 'يمكن لأي شخص قراءتها.'], widget: ['الرقم الذي تبحث عنه،', 'دون فتح التطبيق.'], photos: ['وجه معروف، ثم «نعم» واحدة،', 'فتُفتح الصور.'], activite: ['متابعة التسليم مباشرة،', 'طوال يوم واحد.'] },
      ui: { shop: 'الورشة', msg: 'فستانك هنا', open: 'عرض فستاني', date: 'الثلاثاء 18 ماي', time: '14:20', push: ['قُصّت السترة.', 'المرحلة 2 من 5'], fit: 'القياس بعد', days: 'يوماً', look: ['انظري', 'إلى الهاتف'], yes: 'نعم', dday: 'السبت 21 أوت', arrive: 'الفستان في الطريق', at: '16:00', door: 'إلى بيتك' },
      line1: 'الفستان يتقدّم، والهاتف يقول ذلك في المكان المناسب.', foot: 'مثال مركّب: الورشة والعروس والتواريخ من الخيال.',
    },
    fils: {
      title: 'خمسة خيوط إلى هاتف العروس', header: 'مدّوا كل خيط أو اقطعوه · مثال مركّب',
      alt: 'خمس بكرات وخمس رسائل: الفستان يتقدّم، القياس غداً، تذكير بالباقي، عرض ترويجي، مجموعة جديدة. القاعدة المركّبة: دون إعلانات يرنّ الهاتف ويُرى كل شيء في وقته، ومع إعلان واحد تجعل العروس التطبيق صامتاً، ومع إعلانين توقف كل الإشعارات. مثال مركّب.',
      label: [['الفستان', 'يتقدّم'], ['القياس', 'غداً'], ['تذكير', 'بالباقي'], ['عرض', 'ترويجي'], ['مجموعة', 'جديدة']],
      state: { vide: ['لا شيء', 'ستتّصل هي'], sonne: ['الهاتف يرنّ', 'فتنظر إليه'], silence: ['صامت', 'ستراه لاحقاً'], coupe: ['كل شيء متوقّف', 'لا شيء يصل'] },
      sent: 'مرسلة', seen: 'رأتها في وقتها', line1: 'إعلان واحد يُضيّع التذكير بالقياس.', foot: 'قاعدة من الخيال: إعلان واحد للصمت، وإعلانان لإيقاف كل شيء.',
    },
    ruban: {
      title: 'ثلاثة أشرطة وعرس في اليوم 120', header: 'تقدّموا في الزمن · مثال مركّب',
      alt: 'التطبيق نفسه أُعطي للعروس يوم 24 أفريل بثلاث طرق. بحساب مجاني يُفتح حتى اليوم 7. ومع TestFlight حتى اليوم 90، الموافق 23 جويلية. ومن App Store لا يوجد هذا الحدّ. العرس في اليوم 120، الموافق 22 أوت: أُغلقت نسخة TestFlight قبله بـ 30 يوماً. التواريخ من الخيال والحدود من صفحات Apple.',
      name: [['حساب', 'مجاني'], ['Test', 'Flight'], ['App', 'Store']], limit: ['7 أيام', '90 يوماً', 'دون هذا الحدّ'], open: 'يُفتح', closed: 'مغلق', wed: 'العرس', day: 'اليوم', gap: ['30 يوماً', 'دون شيء'],
      line1: 'خدمة TestFlight للتجربة، لا للتسليم.', foot: 'التواريخ من الخيال، والحدود من صفحات Apple في ديسمبر 2026.',
    },
    portes: {
      title: 'شارع الورشة: خمسة أبواب', header: 'اختاروا باباً · مثال مركّب',
      alt: 'خمس طرق لإعطاء تطبيق أو صفحة للزبونات. App Store للعموم: الجميع. App Store برابط دون إدراج: من لديه الرابط. تطبيق مخصّص: المؤسسات المحدّدة في Apple Business. TestFlight: المدعوّون، و90 يوماً لكل نسخة. صفحة ويب خاصة: أي هاتف دون تثبيت. مثال مركّب.',
      sign: [['App Store', 'للعموم'], ['App Store', 'برابط'], ['تطبيق', 'مخصّص'], ['Test', 'Flight'], ['صفحة', 'ويب']], row: ['من يدخل', 'المراجعة', 'لأي غرض'],
      cell: {
        public: [['الجميع، في البلدان', 'التي تختارونها'], ['من Apple قبل', 'كل نسخة جديدة'], ['كل العرائس،', 'حتى القادمات']],
        lien: [['من لديه الرابط،', 'ولا يظهر في البحث'], ['من Apple، مع طلب', 'يُقدَّم أولاً'], ['زبونات معروفات،', 'مع رمز في الداخل']],
        surmesure: [['المؤسسات التي', 'تحدّدونها'], ['من Apple، ثم توزّعه', 'الشركة بنفسها'], ['شركة وفرقها،', 'لا العرائس']],
        testflight: [['أشخاص مدعوّون،', '10000 كحدّ أقصى من الخارج'], ['تنظر Apple في أول نسخة', 'تُرسل إلى المدعوّين'], ['التجربة. تُغلق كل نسخة', 'بعد 90 يوماً']],
        web: [['من لديه الرابط،', 'على أي هاتف'], ['لا أحد سواكم:', 'احموا كل صفحة'], ['ورشة صغيرة، أو', 'أول تجربة للفكرة']],
      },
      line1: 'الباب يحدّده من يجب أن يدخل.', foot: 'مثال مركّب. القواعد من صفحات Apple في ديسمبر 2026.',
    },
    tambours: {
      title: 'ما يطلبه التطبيق وما يستلمه', header: 'حدّدوا الطلبات · مثال مركّب',
      alt: 'في جهة، صور هاتف العروس وعددها 12. وفي الأخرى ما يستلمه التطبيق. مكتبة الصور كلها: 12 صورة إذا وافقت. منتقي النظام: 3 صور مختارة دون إذن. الكاميرا: صورة واحدة تُلتقط في المكان. Face ID: نعم أو لا، ولا يعطي الوجه أبداً. التتبّع: نافذة إضافية لا فائدة منها هنا. مثال مركّب.',
      left: 'هاتفها', right: 'ما تستلمه الورشة', none: 'لا شيء', photos: 'صور', fresh: 'التُقطت في المكان', face: ['Face ID', 'رمز'], ans: ['«نعم» أو «لا»', 'يُكتب، دون كاميرا'], track: ['التتبّع', 'لا تتبّع'], trk: ['نافذة دون فائدة', 'لا نافذة إطلاقاً'],
      line1: 'اطلبوا أقلّ، واستلموا ما يفيد فقط.', foot: 'مثال مركّب: 12 صورة، منها 3 تفيد الورشة.',
    },
  },
};
