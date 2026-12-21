// Words drawn inside the figures of sitelangues.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Every number here belongs to a constructed example.
const iso = (x) => '⁦' + x + '⁩';

// What the fictional site shows: the same six pieces, once in Arabic and once left in French (the site was written
// in French first). These samples are site content, so they are the same in every reading language.
export const SAMPLE_AR = ['نقل البضائع في الجزائر', 'الرئيسية · خدماتنا · اتصل بنا', 'ننقل بضائعكم في آجالها', 'الاسم · الهاتف · إرسال', 'رقم الهاتف غير صحيح', 'استلمنا طلبكم، شكراً'];
export const SAMPLE_FR = ['Transport de marchandises', 'Accueil · Offres · Contact', 'Vos marchandises, à l’heure', 'Nom · Téléphone · Envoyer', 'Numéro de téléphone invalide', 'Votre demande est bien reçue'];
// A language is named in its own language, whatever the reading language.
export const LANG_NAMES = ['Français', 'العربية', 'English'];
export const LANG_CODES = ['FR', 'AR', 'EN'];

export const CONTROLS = {
  fr: {
    trous: { label: 'Déjà traduit en arabe', options: ['Titre dans Google', 'Menu', 'Texte', 'Formulaire', 'Message d’erreur', 'E-mail de confirmation'],
      names: ['le titre dans Google', 'le menu', 'le texte de la page', 'le formulaire', 'le message d’erreur', 'l’e-mail de confirmation'],
      all: 'Les 6 pièces sont en arabe : le visiteur va de la recherche à l’e-mail de confirmation sans changer de langue. Exemple construit.',
      none: 'Aucune des 6 pièces n’est en arabe : le drapeau existe dans l’en-tête, la version arabe non. Cochez une pièce pour voir jusqu’où va la visite. Exemple construit.',
      say: (n, first, miss) => `${n} pièce${n > 1 ? 's' : ''} sur 6 en arabe. La visite se casse d’abord ici : ${first}. Il reste à traduire : ${miss.join(', ')}. Exemple construit.` },
    adresses: { label: 'Les langues sont rangées', options: ['Une seule adresse', 'Un dossier par langue', 'Redirection forcée selon le pays'],
      say: [
        'Une seule adresse pour les trois langues : le bouton change le texte, pas l’adresse. Un moteur de recherche qui lit cette adresse n’y trouve qu’une version sur 3, le français, et le lien envoyé depuis la page en arabe s’ouvre en français. Exemple construit.',
        'Un dossier par langue : trois adresses, et chaque page annonce les deux autres. Un moteur de recherche peut trouver les 3 versions et sait qu’elles vont ensemble ; le lien de la page en arabe ouvre la page en arabe. Exemple construit.',
        'Trois adresses, mais le site redirige selon le pays. Un robot qui visite toujours depuis le même pays ne reçoit qu’une version sur 3, et le visiteur en France qui ouvre le lien de la page en arabe est envoyé vers le français. Exemple construit.',
      ] },
    decalage: { label: 'Pages modifiées par mois', format: (v) => `${v} pages`,
      say: (v, a, b, d) => (v === 0
        ? 'Aucune page ne change : rien à traduire, les trois versions restent en phase. Faites glisser pour voir ce qui arrive quand le site vit. Exemple construit.'
        : `${v} pages modifiées par mois en français. Si personne n’est désigné, ${a} page${a > 1 ? 's ne sont' : ' n’est'} plus en phase à la fin du mois ; avec un lot de traduction par mois, ${b} en moyenne ; avec une traduction prévue à chaque changement, ${d}. Exemple construit.`) },
  },
  en: {
    trous: { label: 'Already translated into Arabic', options: ['Title in Google', 'Menu', 'Text', 'Form', 'Error message', 'Confirmation e-mail'],
      names: ['the title in Google', 'the menu', 'the page text', 'the form', 'the error message', 'the confirmation e-mail'],
      all: 'All 6 pieces are in Arabic: the visitor goes from the search to the confirmation e-mail without changing language. Constructed example.',
      none: 'None of the 6 pieces is in Arabic: the flag is in the header, the Arabic version is not there. Tick a piece to see how far the visit goes. Constructed example.',
      say: (n, first, miss) => `${n} piece${n > 1 ? 's' : ''} out of 6 in Arabic. The visit first breaks here: ${first}. Still to translate: ${miss.join(', ')}. Constructed example.` },
    adresses: { label: 'The languages are stored', options: ['At one single address', 'In one folder per language', 'With a forced redirect by country'],
      say: [
        'One single address for the three languages: the button changes the text, not the address. A search engine that reads this address finds only 1 version out of 3, the French one, and the link sent from the Arabic page opens in French. Constructed example.',
        'One folder per language: three addresses, and each page announces the other two. A search engine can find all 3 versions and knows they belong together; the link to the Arabic page opens the Arabic page. Constructed example.',
        'Three addresses, but the site redirects by country. A crawler that always visits from the same country receives only 1 version out of 3, and the visitor in France who opens the link to the Arabic page is sent to the French one. Constructed example.',
      ] },
    decalage: { label: 'Pages changed per month', format: (v) => `${v} pages`,
      say: (v, a, b, d) => (v === 0
        ? 'No page changes: nothing to translate, the three versions stay in step. Drag the slider to see what happens once the site is alive. Constructed example.'
        : `${v} pages changed per month in French. If nobody is named, ${a} page${a > 1 ? 's are' : ' is'} out of step at the end of the month; with one translation batch a month, ${b} on average; with a translation planned with every change, ${d}. Constructed example.`) },
  },
  ar: {
    trous: { label: 'مترجَم إلى العربية', options: ['العنوان في نتائج البحث', 'القائمة', 'النص', 'الاستمارة', 'رسالة الخطأ', 'بريد التأكيد'],
      names: ['العنوان في نتائج البحث', 'القائمة', 'نص الصفحة', 'الاستمارة', 'رسالة الخطأ', 'بريد التأكيد'],
      all: `القطع الـ${iso(6)} كلها بالعربية: ينتقل الزائر من البحث إلى بريد التأكيد دون أن يغيّر اللغة. مثال افتراضي.`,
      none: `لا قطعة من الـ${iso(6)} بالعربية: العَلَم موجود في أعلى الصفحة، والنسخة العربية غير موجودة. اختاروا قطعة لتروا إلى أين تصل الزيارة. مثال افتراضي.`,
      say: (n, first, miss) => `عدد القطع المترجمة إلى العربية: ${iso(n)} من ${iso(6)}. أول موضع تنقطع فيه الزيارة: ${first}. وما بقي دون ترجمة: ${miss.join('، ')}. مثال افتراضي.` },
    adresses: { label: 'ترتيب اللغات', options: ['رابط واحد', 'مجلد لكل لغة', 'تحويل إجباري حسب البلد'],
      say: [
        `رابط واحد للغات الثلاث: الزر يغيّر النص ولا يغيّر الرابط. محرك البحث الذي يقرأ هذا الرابط لا يجد فيه إلا نسخة واحدة من ${iso(3)}، وهي الفرنسية، والرابط المرسَل من الصفحة العربية يُفتح بالفرنسية. مثال افتراضي.`,
        `مجلد لكل لغة: ثلاثة روابط، وكل صفحة تعلن عن الصفحتين الأخريين. يستطيع محرك البحث أن يجد النسخ الـ${iso(3)} ويعرف أنها صفحة واحدة؛ ورابط الصفحة العربية يفتح الصفحة العربية. مثال افتراضي.`,
        `ثلاثة روابط، لكن الموقع يحوّل الزائر حسب بلده. الروبوت الذي يزور دائماً من البلد نفسه لا يستلم إلا نسخة واحدة من ${iso(3)}، والزائر المقيم في فرنسا الذي يفتح رابط الصفحة العربية يُحوَّل إلى الفرنسية. مثال افتراضي.`,
      ] },
    decalage: { label: 'الصفحات المعدَّلة في الشهر', format: (v) => `${iso(v)} صفحة`,
      say: (v, a, b, d) => (v === 0
        ? 'لا صفحة تتغيّر: لا شيء يُترجَم، والنسخ الثلاث متطابقة. حرّكوا المؤشر لتروا ما يحدث حين يعيش الموقع. مثال افتراضي.'
        : `عدد الصفحات المعدَّلة في الشهر بالفرنسية: ${iso(v)}. إن لم يُكلَّف أحد، فعدد الصفحات المتأخرة في آخر الشهر ${iso(a)}؛ ومع دفعة ترجمة واحدة كل شهر، ${iso(b)} في المتوسط؛ ومع ترجمة مبرمجة مع كل تغيير، ${iso(d)}. مثال افتراضي.`) },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Site multilingue · Arabe, français, anglais · Algérie · 2027', title: ['Site multilingue :', 'une adresse par langue'], titleSize: 60, subtitle: ['Arabe, français, anglais : trois versions', 'que le lecteur et le moteur de recherche trouvent'], here: 'Trois langues, trois adresses, une seule page' },
    trous: {
      title: 'Où la visite en arabe se casse', ts: 46,
      alt: 'Le parcours d’un visiteur qui lit l’arabe sur un site écrit d’abord en français, en six étapes le long d’une ligne : le titre affiché dans Google, le menu, le texte de la page, le formulaire, le message d’erreur et l’e-mail de confirmation. Chaque étape est soit en arabe, soit restée en français. La visite avance tant que les pièces sont en arabe et se casse à la première pièce oubliée. Dans l’état de départ, le menu et le texte sont en arabe ; le titre dans Google, le formulaire, le message d’erreur et l’e-mail de confirmation sont restés en français, et la visite se casse dès la recherche. Exemple construit.',
      header: 'Six pièces du site, lues en arabe · exemple construit',
      lead: 'Le parcours d’un visiteur qui lit l’arabe, de la recherche à l’e-mail',
      pieces: ['Titre dans Google', 'Menu', 'Texte de la page', 'Formulaire', 'Message d’erreur', 'E-mail de confirmation'],
      okWord: 'en arabe', koWord: 'resté en français',
      gap: [
        'La visite se casse dès la recherche : le titre affiché est en français.',
        'La visite se casse au menu : le visiteur ne sait pas où cliquer.',
        'La visite se casse à la page : le menu est en arabe, le texte non.',
        'La visite se casse au formulaire : les champs sont en français.',
        'La visite se casse à la première erreur : le message est en français.',
        'La visite se casse à la fin : l’e-mail de confirmation est en français.',
      ],
      gapNone: 'Six pièces en arabe : la visite va au bout sans changer de langue.',
      pipsLabel: 'Pièces en arabe, sur six',
      line1: 'Un visiteur ne lit pas que le texte : il traverse tout le site.', note: 'Exemple construit : un site fictif, écrit d’abord en français.',
    },
    adresses: {
      title: 'Une adresse, ou une par langue ?', ts: 46,
      alt: 'Trois pages d’un même site, en français, en arabe et en anglais, et trois façons de les ranger. Une seule adresse : le bouton change le texte, pas l’adresse ; un moteur de recherche ne trouve qu’une version sur trois, le français, et le lien envoyé depuis la page en arabe s’ouvre en français. Un dossier par langue : trois adresses, /fr/services, /ar/services et /en/services, et chaque page annonce l’adresse des deux autres ; un moteur de recherche trouve les trois versions, et le lien de la page en arabe ouvre la page en arabe. Redirection forcée selon le pays : les trois adresses existent, mais un robot qui visite depuis un autre pays reçoit toujours la version anglaise, et un visiteur en France qui ouvre le lien de la page en arabe est envoyé vers le français. Exemple construit.',
      header: 'Trois façons de ranger trois langues · exemple construit',
      sent: ['Une seule adresse : la langue change, l’adresse reste la même.', 'Un dossier par langue : chaque version a sa propre adresse.', 'Trois adresses, mais le site choisit la langue selon le pays.'],
      noAddr: 'pas d’adresse',
      mech: ['Le bouton de langue change le texte, pas l’adresse.', 'Chaque page annonce l’adresse de ses deux sœurs.', 'Règle du site : Algérie, arabe ; France, français ; ailleurs, anglais.'],
      robotLabel: 'Ce que trouve un moteur de recherche',
      robotGot: ['Il lit une adresse : il n’y voit que le français.', 'Il lit trois adresses, et sait qu’elles vont ensemble.', 'Il visite depuis un autre pays : toujours la version anglaise.'],
      visitLabel: 'Un ami lui envoie le lien de la page en arabe',
      visitGot: ['Il l’ouvre : la même adresse s’affiche en français.', 'Il l’ouvre : la page arrive en arabe, comme prévu.', 'Il l’ouvre depuis la France : le site l’envoie vers le français.'],
      kpi: ['versions qu’un moteur de recherche peut trouver', 'langue reçue par le visiteur qui voulait l’arabe'],
      gotWord: ['le français', 'l’arabe', 'le français'],
      line1: 'Une adresse par langue, et aucune redirection imposée.', note: 'Exemple construit : un site fictif, en trois langues.',
    },
    decalage: {
      title: 'Combien de pages ne sont plus en phase ?', ts: 44,
      alt: 'Une rangée de vingt pages : celles qui ont été modifiées ce mois-ci dans la version française. Dessous, trois rangées comparent trois façons de traduire ces changements en arabe et en anglais. Personne n’est désigné : le délai est d’un mois ou plus, toutes les pages modifiées sont en décalage à la fin du mois. Un lot de traduction par mois : délai moyen de quinze jours, la moitié des pages modifiées est en décalage. Une traduction prévue avec chaque changement : délai de trois jours, une page sur dix est en décalage. Avec 8 pages modifiées par mois : 8, 4 et 1 pages en décalage. Formule de l’exemple : pages modifiées par mois, multipliées par le délai en jours, divisées par 30. Exemple construit.',
      header: 'Quand la version française change · exemple construit',
      line: (v) => (v === 0 ? 'Aucune page ne change ce mois-ci : les trois versions restent en phase.' : `${v} pages modifiées ce mois-ci dans la version française.`),
      srcLabel: 'Pages modifiées ce mois-ci, en français',
      who: [['Personne n’est désigné', 'délai : un mois, souvent plus'], ['Un lot de traduction par mois', 'délai moyen : quinze jours'], ['Traduction prévue à chaque changement', 'délai : trois jours']],
      unit: 'pages en décalage',
      rule: 'Décalage = pages modifiées par mois × délai en jours ÷ 30',
      line1: 'Tout tient au délai : qui traduit, et en combien de jours.', note: 'Exemple construit : une formule simple pour le dessin, pas une mesure.',
    },
  },
  en: {
    cover: { eyebrow: 'Multilingual website · Arabic, French, English · Algeria · 2027', title: ['Multilingual website:', 'one address per language'], titleSize: 60, subtitle: ['Arabic, French, English: three versions', 'that readers and search engines can find'], here: 'Three languages, three addresses, one page' },
    trous: {
      title: 'Where the Arabic visit breaks', ts: 46,
      alt: 'The path of a visitor who reads Arabic on a site first written in French, in six steps along a line: the title shown in Google, the menu, the page text, the form, the error message and the confirmation e-mail. Each step is either in Arabic or left in French. The visit goes on as long as the pieces are in Arabic and breaks at the first forgotten piece. In the starting state, the menu and the text are in Arabic; the title in Google, the form, the error message and the confirmation e-mail are left in French, and the visit breaks at the search itself. Constructed example.',
      header: 'Six pieces of the site, read in Arabic · constructed example',
      lead: 'The path of a visitor who reads Arabic, from the search to the e-mail',
      pieces: ['Title in Google', 'Menu', 'Page text', 'Form', 'Error message', 'Confirmation e-mail'],
      okWord: 'in Arabic', koWord: 'left in French',
      gap: [
        'The visit breaks at the search: the title shown is in French.',
        'The visit breaks at the menu: the visitor cannot tell where to click.',
        'The visit breaks at the page: the menu is in Arabic, the text is not.',
        'The visit breaks at the form: the fields are in French.',
        'The visit breaks at the first mistake: the message is in French.',
        'The visit breaks at the end: the confirmation e-mail is in French.',
      ],
      gapNone: 'Six pieces in Arabic: the visit goes all the way in one language.',
      pipsLabel: 'Pieces in Arabic, out of six',
      line1: 'A visitor does not only read the text: they cross the whole site.', note: 'Constructed example: a fictional site, first written in French.',
    },
    adresses: {
      title: 'One address, or one per language?', ts: 46,
      alt: 'Three pages of the same site, in French, Arabic and English, and three ways of storing them. One single address: the button changes the text, not the address; a search engine finds only one version out of three, the French one, and the link sent from the Arabic page opens in French. One folder per language: three addresses, /fr/services, /ar/services and /en/services, and each page announces the address of the other two; a search engine finds all three versions, and the link to the Arabic page opens the Arabic page. Forced redirect by country: the three addresses exist, but a crawler visiting from another country always receives the English version, and a visitor in France who opens the link to the Arabic page is sent to the French one. Constructed example.',
      header: 'Three ways of storing three languages · constructed example',
      sent: ['One single address: the language changes, the address stays the same.', 'One folder per language: each version has its own address.', 'Three addresses, but the site picks the language by country.'],
      noAddr: 'no address',
      mech: ['The language button changes the text, not the address.', 'Each page announces the address of its two sisters.', 'Site rule: Algeria, Arabic; France, French; elsewhere, English.'],
      robotLabel: 'What a search engine finds',
      robotGot: ['It reads one address: it only sees French there.', 'It reads three addresses, and knows they belong together.', 'It visits from another country: always the English version.'],
      visitLabel: 'A friend sends him the link to the Arabic page',
      visitGot: ['He opens it: the same address shows up in French.', 'He opens it: the page arrives in Arabic, as intended.', 'He opens it from France: the site sends him to French.'],
      kpi: ['versions a search engine can find', 'language received by the visitor who wanted Arabic'],
      gotWord: ['French', 'Arabic', 'French'],
      line1: 'One address per language, and no imposed redirect.', note: 'Constructed example: a fictional site, in three languages.',
    },
    decalage: {
      title: 'How many pages are out of step?', ts: 46,
      alt: 'A row of twenty pages: those changed this month in the French version. Below, three rows compare three ways of translating these changes into Arabic and English. Nobody is named: the delay is a month or more, every changed page is out of step at the end of the month. One translation batch a month: an average delay of fifteen days, half of the changed pages are out of step. A translation planned with every change: a delay of three days, one page in ten is out of step. With 8 pages changed per month: 8, 4 and 1 pages out of step. Formula of the example: pages changed per month, multiplied by the delay in days, divided by 30. Constructed example.',
      header: 'When the French version changes · constructed example',
      line: (v) => (v === 0 ? 'No page changes this month: the three versions stay in step.' : `${v} pages changed this month in the French version.`),
      srcLabel: 'Pages changed this month, in French',
      who: [['Nobody is named', 'delay: a month, often more'], ['One translation batch a month', 'average delay: fifteen days'], ['Translation planned with every change', 'delay: three days']],
      unit: 'pages out of step',
      rule: 'Out of step = pages changed per month × delay in days ÷ 30',
      line1: 'It all comes down to the delay: who translates, and how fast.', note: 'Constructed example: a simple formula for the drawing, not a measurement.',
    },
  },
  ar: {
    cover: { eyebrow: `موقع متعدد اللغات · عربية، فرنسية، إنجليزية · الجزائر · ${iso(2027)}`, title: ['موقع متعدد اللغات:', 'رابط لكل لغة'], titleSize: 64, subtitle: ['العربية والفرنسية والإنجليزية: ثلاث نسخ', 'يجدها القارئ ويجدها محرك البحث'], here: 'ثلاث لغات، ثلاثة روابط، صفحة واحدة' },
    trous: {
      title: 'أين تنقطع الزيارة بالعربية؟', ts: 48,
      alt: 'مسار زائر يقرأ العربية في موقع كُتب أولاً بالفرنسية، في ست محطات على خط واحد: العنوان المعروض في نتائج البحث، والقائمة، ونص الصفحة، والاستمارة، ورسالة الخطأ، وبريد التأكيد. كل محطة إما بالعربية وإما بقيت بالفرنسية. تتقدم الزيارة ما دامت القطع بالعربية، وتنقطع عند أول قطعة منسية. في الوضع الأول، القائمة والنص بالعربية؛ أما العنوان في نتائج البحث والاستمارة ورسالة الخطأ وبريد التأكيد فبقيت بالفرنسية، وتنقطع الزيارة منذ البحث. مثال افتراضي.',
      header: 'ست قطع من الموقع، كما يقرؤها زائر بالعربية · مثال افتراضي',
      lead: 'مسار زائر يقرأ العربية، من البحث إلى بريد التأكيد',
      pieces: ['العنوان في نتائج البحث', 'القائمة', 'نص الصفحة', 'الاستمارة', 'رسالة الخطأ', 'بريد التأكيد'],
      okWord: 'بالعربية', koWord: 'بقي بالفرنسية',
      gap: [
        'تنقطع الزيارة منذ البحث: العنوان المعروض بالفرنسية.',
        'تنقطع الزيارة عند القائمة: الزائر لا يعرف أين ينقر.',
        'تنقطع الزيارة عند الصفحة: القائمة بالعربية، والنص لا.',
        'تنقطع الزيارة عند الاستمارة: الخانات بالفرنسية.',
        'تنقطع الزيارة عند أول خطأ: الرسالة بالفرنسية.',
        'تنقطع الزيارة في آخرها: بريد التأكيد يصل بالفرنسية.',
      ],
      gapNone: 'القطع الست بالعربية: تكتمل الزيارة بلغة واحدة.',
      pipsLabel: 'القطع المترجمة إلى العربية، من ست',
      line1: 'الزائر لا يقرأ النص وحده: هو يعبر الموقع كله.', note: 'مثال افتراضي: موقع متخيَّل، كُتب أولاً بالفرنسية.',
    },
    adresses: {
      title: 'رابط واحد، أم رابط لكل لغة؟', ts: 48,
      alt: `ثلاث صفحات من الموقع نفسه، بالفرنسية والعربية والإنجليزية، وثلاث طرق لترتيبها. رابط واحد: الزر يغيّر النص ولا يغيّر الرابط؛ محرك البحث لا يجد إلا نسخة واحدة من ثلاث، وهي الفرنسية، والرابط المرسَل من الصفحة العربية يُفتح بالفرنسية. مجلد لكل لغة: ثلاثة روابط، ${iso('/fr/services')} و${iso('/ar/services')} و${iso('/en/services')}، وكل صفحة تعلن رابط الصفحتين الأخريين؛ محرك البحث يجد النسخ الثلاث، ورابط الصفحة العربية يفتح الصفحة العربية. تحويل إجباري حسب البلد: الروابط الثلاثة موجودة، لكن الروبوت الذي يزور من بلد آخر يستلم دائماً النسخة الإنجليزية، والزائر المقيم في فرنسا الذي يفتح رابط الصفحة العربية يُحوَّل إلى الفرنسية. مثال افتراضي.`,
      header: 'ثلاث طرق لترتيب ثلاث لغات · مثال افتراضي',
      sent: ['رابط واحد: اللغة تتغيّر، والرابط يبقى نفسه.', 'مجلد لكل لغة: لكل نسخة رابطها الخاص.', 'ثلاثة روابط، لكن الموقع يختار اللغة حسب البلد.'],
      noAddr: 'بلا رابط',
      mech: ['زر اللغة يغيّر النص ولا يغيّر الرابط.', 'كل صفحة تعلن رابط أختيها.', 'قاعدة الموقع: الجزائر عربية، فرنسا فرنسية، وغيرهما إنجليزية.'],
      robotLabel: 'ما يجده محرك البحث',
      robotGot: ['يقرأ رابطاً واحداً: لا يرى فيه إلا الفرنسية.', 'يقرأ ثلاثة روابط، ويعرف أنها صفحة واحدة.', 'يزور من بلد آخر: يستلم دائماً النسخة الإنجليزية.'],
      visitLabel: 'صديق يرسل إليه رابط الصفحة العربية',
      visitGot: ['يفتحه: الرابط نفسه يظهر بالفرنسية.', 'يفتحه: تصل الصفحة بالعربية، كما أراد.', 'يفتحه من فرنسا: يحوّله الموقع إلى الفرنسية.'],
      kpi: ['نسخ يستطيع محرك البحث أن يجدها', 'اللغة التي يستلمها زائر أراد العربية'],
      gotWord: ['الفرنسية', 'العربية', 'الفرنسية'],
      line1: 'رابط لكل لغة، ولا تحويل مفروض على أحد.', note: 'مثال افتراضي: موقع متخيَّل بثلاث لغات.',
    },
    decalage: {
      title: 'كم صفحة تأخّرت ترجمتها؟', ts: 48,
      alt: `صف من عشرين صفحة: الصفحات التي عُدّلت هذا الشهر في النسخة الفرنسية. وتحته ثلاثة صفوف تقارن ثلاث طرق لترجمة هذه التغييرات إلى العربية والإنجليزية. لا أحد مكلَّف: الأجل شهر أو أكثر، وكل الصفحات المعدَّلة متأخرة في آخر الشهر. دفعة ترجمة واحدة كل شهر: الأجل المتوسط خمسة عشر يوماً، ونصف الصفحات المعدَّلة متأخر. ترجمة مبرمجة مع كل تغيير: الأجل ثلاثة أيام، وصفحة من كل عشر متأخرة. مع ${iso(8)} صفحات معدَّلة في الشهر: ${iso(8)} و${iso(4)} و${iso(1)} صفحات متأخرة. معادلة المثال: الصفحات المعدَّلة في الشهر، مضروبة في الأجل بالأيام، مقسومة على ${iso(30)}. مثال افتراضي.`,
      header: 'حين تتغيّر النسخة الفرنسية · مثال افتراضي',
      line: (v) => (v === 0 ? 'لا صفحة تتغيّر هذا الشهر: النسخ الثلاث متطابقة.' : `عدد الصفحات المعدَّلة هذا الشهر في النسخة الفرنسية: ${iso(v)}.`),
      srcLabel: 'الصفحات المعدَّلة هذا الشهر، بالفرنسية',
      who: [['لا أحد مكلَّف بالترجمة', 'الأجل: شهر، وغالباً أكثر'], ['دفعة ترجمة واحدة كل شهر', 'الأجل المتوسط: خمسة عشر يوماً'], ['ترجمة مبرمجة مع كل تغيير', 'الأجل: ثلاثة أيام']],
      unit: 'صفحات متأخرة',
      rule: `الصفحات المتأخرة = الصفحات المعدَّلة في الشهر × الأجل بالأيام ÷ ${iso(30)}`,
      line1: 'الأمر كله في الأجل: من يترجم، وفي كم يوم.', note: 'مثال افتراضي: معادلة بسيطة للرسم، وليست قياساً.',
    },
  },
};
