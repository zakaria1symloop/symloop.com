// Words drawn inside the figures of association.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything here is a constructed example about an association (a club, a cultural or
// professional association, a parents' or alumni association): no price, no dues amount, no currency, no market
// figure, no named tool, and nothing about what the law asks of an association. The only numbers are counts of drawn
// things: six pages and six questions, a roll of 30 to 240 member cards, and a split of 18 paid, 6 called, 4 late and
// 2 not renewed per row of 30 cards, which is an assumption of the drawing and not a measurement.
const iso = (x) => '⁦' + x + '⁩';
const and = (a, last) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} ${last} ${a[a.length - 1]}` : a[0] || '');
const andAr = (a) => a.join('، و');

export const CONTROLS = {
  fr: {
    ecran: { label: 'Pages en ligne', options: ['Qui sommes-nous', 'Calendrier', 'Adhérer', 'Nous aider', 'Actualités', 'Contact'],
      names: ['« Qui sommes-nous »', '« Calendrier »', '« Adhérer »', '« Nous aider »', '« Actualités »', '« Contact »'],
      asks: ['« Qui êtes-vous ? »', '« À quand la prochaine activité ? »', '« Comment adhérer ? »', '« Comment vous aider ? »', '« Que s’est-il passé ce mois-ci ? »', '« Qui appeler, où vous trouver ? »'],
      where: ['à demander à un membre', 'à chercher dans le groupe de discussion', 'à demander au secrétaire', 'à demander au président', 'à faire défiler sur le réseau social', 'à obtenir par une connaissance'],
      say: (on, off, t) => {
        const rest = off.map((i) => `${t.asks[i]} (${t.where[i]})`).join(' ; ');
        if (!on.length) return `Aucune page n’est en ligne : pour un nouveau venu, l’association n’existe que sur un réseau social et dans un groupe de discussion. Les six questions partent vers un bénévole : ${rest}. Activez une page pour voir sa question quitter le téléphone du bénévole. Exemple construit : six pages et six questions choisies pour le dessin.`;
        const head = `${on.length} page${on.length > 1 ? 's' : ''} sur 6 en ligne : ${and(on.map((i) => t.names[i]), 'et')}. Le site répond seul, à toute heure, à : ${and(on.map((i) => t.asks[i]), 'et')}.`;
        if (!off.length) return `${head} Plus aucune de ces six questions n’arrive sur le téléphone d’un bénévole : il reste à tenir les pages à jour. Exemple construit : six pages et six questions choisies pour le dessin.`;
        return `${head} Il reste ${off.length} question${off.length > 1 ? 's' : ''} sans page : ${rest}. Exemple construit : six pages et six questions choisies pour le dessin.`;
      } },
    registre: { label: 'Adhérents', format: (v) => `${v} adhérents`,
      say: (v, k, sheet, fit) => `${v} adhérents sur le registre de la saison. Dans cet exemple construit : ${k.paid} cotisations payées, ${k.called} appelées, ${k.late} en retard et ${k.gone} non renouvelées (la répartition est inventée pour le dessin, ce n’est pas une mesure). Ce que le tableur sait encore dire, à cette taille : ${sheet} ${fit}` },
    moments: { label: 'Le moment', options: ['La rentrée', 'Le jour d’un événement', 'Le changement de bureau'],
      say: (k, d) => `${d.lead[k]} Ce que fait le logiciel à ce moment : ${d.does[k].join(' ')} Sans lui, ce qui se perd : ${d.lost[k].join(' ')} Exemple construit : trois moments choisis pour le dessin.` },
  },
  en: {
    ecran: { label: 'Pages online', options: ['About us', 'Calendar', 'Join', 'Help us', 'News', 'Contact'],
      names: ['“About us”', '“Calendar”', '“Join”', '“Help us”', '“News”', '“Contact”'],
      asks: ['“Who are you?”', '“When is the next activity?”', '“How do I join?”', '“How can I help?”', '“What happened this month?”', '“Who do I call, where are you?”'],
      where: ['to ask a member', 'to look for in the group chat', 'to ask the secretary', 'to ask the president', 'to scroll for on the social network', 'to get through someone you know'],
      say: (on, off, t) => {
        const rest = off.map((i) => `${t.asks[i]} (${t.where[i]})`).join('; ');
        if (!on.length) return `No page is online: for a newcomer, the association exists only on a social network and in a group chat. All six questions go to a volunteer: ${rest}. Switch a page on to see its question leave the volunteer’s phone. Constructed example: six pages and six questions chosen for the drawing.`;
        const head = `${on.length} page${on.length > 1 ? 's' : ''} out of 6 online: ${and(on.map((i) => t.names[i]), 'and')}. The site answers on its own, at any hour: ${and(on.map((i) => t.asks[i]), 'and')}.`;
        if (!off.length) return `${head} None of these six questions lands on a volunteer’s phone any more: what is left is keeping the pages up to date. Constructed example: six pages and six questions chosen for the drawing.`;
        return `${head} ${off.length} question${off.length > 1 ? 's are' : ' is'} left without a page: ${rest}. Constructed example: six pages and six questions chosen for the drawing.`;
      } },
    registre: { label: 'Members', format: (v) => `${v} members`,
      say: (v, k, sheet, fit) => `${v} members on the season’s roll. In this constructed example: ${k.paid} dues paid, ${k.called} called, ${k.late} late and ${k.gone} not renewed (the split is invented for the drawing, it is not a measurement). What the spreadsheet can still tell, at this size: ${sheet} ${fit}` },
    moments: { label: 'The moment', options: ['Start of the season', 'The day of an event', 'The change of committee'],
      say: (k, d) => `${d.lead[k]} What the software does at that moment: ${d.does[k].join(' ')} Without it, what is lost: ${d.lost[k].join(' ')} Constructed example: three moments chosen for the drawing.` },
  },
  ar: {
    ecran: { label: 'الصفحات المنشورة', options: ['من نحن', 'الرزنامة', 'الانخراط', 'ساعدونا', 'الأخبار', 'اتصلوا بنا'],
      names: ['«من نحن»', '«الرزنامة»', '«الانخراط»', '«ساعدونا»', '«الأخبار»', '«اتصلوا بنا»'],
      asks: ['«من أنتم؟»', '«متى النشاط القادم؟»', '«كيف أنخرط؟»', '«كيف أساعدكم؟»', '«ماذا جرى هذا الشهر؟»', '«بمن أتصل، وأين أجدكم؟»'],
      where: ['يُسأل عنه أحد الأعضاء', 'يُبحث عنه في مجموعة المحادثة', 'يُسأل عنه الكاتب العام', 'يُسأل عنه الرئيس', 'يُبحث عنه في صفحة الشبكة الاجتماعية', 'يُطلب من أحد المعارف'],
      say: (on, off, t) => {
        const rest = off.map((i) => `${t.asks[i]} (${t.where[i]})`).join('؛ ');
        if (!on.length) return `لا صفحة منشورة: الجمعية لا توجد، عند القادم الجديد، إلا في شبكة اجتماعية وفي مجموعة محادثة. والأسئلة الستة تذهب إلى أحد المتطوعين: ${rest}. فعّلوا صفحة لتروا سؤالها يغادر هاتف المتطوع. مثال مركّب: ست صفحات وستة أسئلة اختيرت للرسم.`;
        const head = `عدد الصفحات المنشورة: ${iso(on.length)} من ${iso(6)}، وهي: ${andAr(on.map((i) => t.names[i]))}. الموقع يجيب وحده، في أي ساعة، عن: ${andAr(on.map((i) => t.asks[i]))}.`;
        if (!off.length) return `${head} لم يعد أي سؤال من هذه الأسئلة الستة يصل إلى هاتف متطوع: يبقى أن تُحدَّث الصفحات. مثال مركّب: ست صفحات وستة أسئلة اختيرت للرسم.`;
        return `${head} عدد الأسئلة التي بقيت دون صفحة: ${iso(off.length)}، وهي: ${rest}. مثال مركّب: ست صفحات وستة أسئلة اختيرت للرسم.`;
      } },
    registre: { label: 'المنخرطون', format: (v) => `${iso(v)} منخرطاً`,
      say: (v, k, sheet, fit) => `عدد المنخرطين في سجلّ الموسم: ${iso(v)}. في هذا المثال المركّب: الاشتراكات المدفوعة ${iso(k.paid)}، والمطلوبة ${iso(k.called)}، والمتأخرة ${iso(k.late)}، وغير المجدَّدة ${iso(k.gone)} (التوزيع مخترَع للرسم، وليس قياساً). ما يستطيع الجدول أن يقوله بعدُ، عند هذا الحجم: ${sheet} ${fit}` },
    moments: { label: 'اللحظة', options: ['بداية الموسم', 'يوم النشاط', 'تغيير المكتب'],
      say: (k, d) => `${d.lead[k]} ما يفعله البرنامج في هذه اللحظة: ${d.does[k].join(' ')} ودونه، ما يضيع: ${d.lost[k].join(' ')} مثال مركّب: ثلاث لحظات اختيرت للرسم.` },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Site et logiciel de gestion d’association · Algérie · 2027', title: ['Site web pour association :', 'adhérents, cotisations, événements'], titleSize: 58, subtitle: ['Ce que le site public contient,', 'et ce que le logiciel de gestion fait derrière'], here: 'Derrière le site, trois registres', chips: ['Le site public, sur un téléphone', 'Les adhérents et les cotisations', 'Les événements et les bénévoles'] },
    ecran: {
      title: 'Six pages, six questions d’un nouveau venu', ts: 44,
      alt: 'À gauche, le site de l’association dessiné sur l’écran d’un téléphone, avec six pages : « Qui sommes-nous », « Calendrier », « Adhérer », « Nous aider », « Actualités » et « Contact ». À droite, en face de chaque page, la question qu’un nouveau venu se pose : « Qui êtes-vous ? », « À quand la prochaine activité ? », « Comment adhérer ? », « Comment vous aider ? », « Que s’est-il passé ce mois-ci ? », « Qui appeler, où vous trouver ? ». Quand la page est en ligne, le site répond, à toute heure. Quand elle manque, la question part ailleurs : à demander à un membre, à chercher dans le groupe de discussion, à demander au secrétaire, à demander au président, à faire défiler sur le réseau social, à obtenir par une connaissance. En bas, le téléphone d’un bénévole : une bulle par question restée sans page. Au départ, trois pages sont en ligne (« Qui sommes-nous », « Actualités », « Contact ») et trois manquent (« Calendrier », « Adhérer », « Nous aider »). Exemple construit : six pages et six questions choisies pour le dessin.',
      header: 'Le site répond, ou il faut demander · exemple construit',
      lead: 'Activez une page : sa question quitte le téléphone du bénévole.',
      site: 'le site de l’association',
      pages: ['Qui sommes-nous', 'Calendrier', 'Adhérer', 'Nous aider', 'Actualités', 'Contact'],
      asks: ['Qui êtes-vous ?', 'À quand la prochaine activité ?', 'Comment adhérer ?', 'Comment vous aider ?', 'Que s’est-il passé ce mois-ci ?', 'Qui appeler, où vous trouver ?'],
      answered: 'le site répond, à toute heure',
      instead: ['à demander à un membre', 'à chercher dans le groupe', 'à demander au secrétaire', 'à demander au président', 'à faire défiler sur le réseau', 'à obtenir par une connaissance'],
      inbox: 'Ce qui arrive encore sur le téléphone d’un bénévole',
      line1: 'Une page par question : le site répond à la place du bénévole.', note: 'Exemple construit : six pages choisies pour le dessin.',
    },
    registre: {
      title: 'Le registre de la saison, fiche par fiche', ts: 44,
      alt: 'Le registre des adhérents d’une saison, dessiné comme des rangées de petites fiches, trente par rangée, de 30 à 240 adhérents. Chaque fiche porte la couleur de sa cotisation : payée, appelée, en retard ou non renouvelée. Dans cet exemple construit, chaque rangée de 30 fiches compte 18 cotisations payées, 6 appelées, 4 en retard et 2 non renouvelées : cette répartition est inventée pour le dessin, ce n’est pas une mesure. Avec 30 adhérents : 18, 6, 4 et 2. Avec 120 : 72, 24, 16 et 8. Avec 240 : 144, 48, 32 et 16. Quatre compteurs donnent ces nombres. À côté, le tableur : une seule copie jusqu’à 60 adhérents, trois copies qui ne disent plus la même chose au-delà. Sous le dessin, ce que le tableur sait encore dire à cette taille : jusqu’à 60 adhérents, un tableur bien tenu suffit ; au-delà, il faut une fiche par adhérent et un état par cotisation. Exemple construit.',
      header: 'Cotisations payées, appelées, en retard · exemple construit',
      lead: (v) => `${v} adhérents sur le registre de la saison · une fiche par adhérent`,
      states: ['payée', 'appelée', 'en retard', 'non renouvelée'],
      kinds: ['payées', 'appelées', 'en retard', 'non renouvelées'],
      copies: (one) => (one ? 'une copie' : 'trois copies'),
      sheetLabel: 'Ce que le tableur sait encore dire, à cette taille',
      sheet: [
        'Un tableur suffit : une seule personne le remplit, il n’en existe qu’une copie, et tout le monde se connaît.',
        'Le tableur tient encore. Mais « qui a payé ? » demande déjà de recouper le fichier, le cahier et les messages.',
        'Trois copies circulent : celle du trésorier, celle du secrétaire, celle de la saison passée. Elles ne disent plus la même chose.',
        'Deux personnes corrigent la même ligne, chacune dans sa copie. Personne ne sait laquelle fait foi.',
        'Les rappels se font de mémoire : certains adhérents sont rappelés deux fois, d’autres jamais.',
        'Le trésorier refait le compte à la main avant chaque réunion. Entre deux réunions, personne ne sait.',
        'Les listes par section sont recopiées depuis le fichier, puis vivent leur vie. Un départ n’y arrive jamais.',
        'Le fichier donne encore des noms. Il ne dit plus qui a payé, qui a reçu son reçu, ni qui est parti.',
      ],
      fit: (ok) => (ok ? 'À cette taille, un tableur bien tenu suffit.' : 'Il faut une fiche par adhérent, et un état par cotisation.'),
      line1: 'Une fiche par adhérent, un état par cotisation.', note: 'Exemple construit : la répartition est inventée pour le dessin.',
    },
    moments: {
      title: 'Trois moments de l’année de l’association', ts: 44,
      alt: 'À gauche, la saison dessinée comme un cercle, avec trois repères : 1 la rentrée, 2 le jour d’un événement, 3 la passation, c’est-à-dire le changement de bureau. À droite, la scène du moment choisi. À la rentrée : quatre fiches d’adhérents, cotisation payée, reçu envoyé, cotisation appelée, rappel à envoyer. Le logiciel rouvre la saison et chaque adhérent reçoit son appel à cotisation ; il note chaque paiement, en ligne ou en espèces, et envoie le reçu ; il liste ceux qui n’ont pas renouvelé. Sans lui, les formulaires papier s’empilent, un paiement en espèces est noté sur une feuille puis oublié, et deux mois plus tard personne ne sait dire qui est adhérent. Le jour d’un événement : douze places, des présents pointés à l’entrée, des inscrits pas encore arrivés, et deux personnes en liste d’attente. Le logiciel ferme les inscriptions quand les places sont prises, tient la liste d’attente et laisse un bénévole pointer les présents sur son téléphone. Sans lui, les inscriptions se comptent à la main, la dernière place est promise deux fois, et le lendemain personne ne sait qui est venu. À la passation : le bureau sortant remet la clé au nouveau bureau ; le domaine, la liste des adhérents, l’historique et les boîtes mail sont au nom de l’association. Le logiciel retire les accès du bureau sortant et ouvre ceux du nouveau ; la liste, les reçus et l’historique restent là ; le journal dit qui a fait quoi. Sans lui, les mots de passe sont dans le téléphone de l’ancien président, la liste part avec l’ordinateur de l’ancien trésorier, et le nouveau bureau repart d’une feuille blanche. Exemple construit.',
      header: 'Ce que fait le logiciel, ce qui se perd sans lui · exemple construit',
      lead: ['La rentrée : la saison rouvre, et les adhésions se renouvellent.', 'Le jour d’un événement : des inscrits, des places, une entrée.', 'Le changement de bureau : les accès passent d’une équipe à l’autre.'],
      season: 'une saison',
      names: ['La rentrée', 'Jour d’un événement', 'La passation'],
      when: ['Les adhésions se renouvellent', 'Les inscrits arrivent', 'Le bureau change'],
      roll: ['cotisation payée', 'reçu envoyé', 'cotisation appelée', 'rappel à envoyer'],
      day: ['présents, pointés à l’entrée', 'inscrits, pas encore arrivés', 'en liste d’attente'],
      hand: ['Le bureau sortant', 'Le nouveau bureau', 'Au nom de l’association'],
      kept: ['domaine', 'adhérents', 'historique', 'messagerie'],
      doLabel: 'Ce que fait le logiciel à ce moment', lostLabel: 'Sans lui, ce qui se perd',
      does: [
        ['Il rouvre la saison : chaque adhérent reçoit son appel à cotisation.', 'Il note chaque paiement, en ligne ou en espèces, et envoie le reçu.', 'Il liste ceux qui n’ont pas renouvelé, pour un rappel, un seul.'],
        ['Il ferme les inscriptions quand les places sont prises.', 'Il tient la liste d’attente, et prévient quand une place se libère.', 'À l’entrée, un bénévole pointe les présents sur son téléphone.'],
        ['Il retire les accès du bureau sortant, et ouvre ceux du nouveau.', 'La liste, les reçus et l’historique restent là, à la même adresse.', 'Le journal dit qui a fait quoi, et depuis quand.'],
      ],
      lost: [
        ['Les formulaires papier s’empilent, puis se ressaisissent un par un.', 'Un paiement en espèces est noté sur une feuille, puis oublié.', 'Deux mois plus tard, personne ne sait dire qui est adhérent.'],
        ['Les inscriptions arrivent par message, et se comptent à la main.', 'Deux personnes promettent la dernière place à deux familles.', 'Le lendemain, personne ne sait dire qui est vraiment venu.'],
        ['Les mots de passe sont dans le téléphone de l’ancien président.', 'La liste part avec l’ordinateur de l’ancien trésorier.', 'Le nouveau bureau repart d’une feuille blanche.'],
      ],
      line1: 'Le logiciel garde la mémoire quand les personnes changent.', note: 'Exemple construit : trois moments choisis pour le dessin.',
    },
  },
  en: {
    cover: { eyebrow: 'Association website and management software · Algeria · 2027', title: ['Website for an association:', 'members, dues, events'], titleSize: 58, subtitle: ['What the public site contains,', 'and what the management software does behind it'], here: 'Behind the site, three registers', chips: ['The public site, on a phone', 'Members and dues', 'Events and volunteers'] },
    ecran: {
      title: 'Six pages, six questions from a newcomer', ts: 44,
      alt: 'On the left, the association’s site drawn on a phone screen, with six pages: “About us”, “Calendar”, “Join”, “Help us”, “News” and “Contact”. On the right, facing each page, the question a newcomer asks: “Who are you?”, “When is the next activity?”, “How do I join?”, “How can I help?”, “What happened this month?”, “Who do I call, where are you?”. When the page is online, the site answers, at any hour. When it is missing, the question goes elsewhere: to ask a member, to look for in the group chat, to ask the secretary, to ask the president, to scroll for on the social network, to get through someone you know. At the bottom, a volunteer’s phone: one bubble per question left without a page. At the start, three pages are online (“About us”, “News”, “Contact”) and three are missing (“Calendar”, “Join”, “Help us”). Constructed example: six pages and six questions chosen for the drawing.',
      header: 'The site answers, or someone has to be asked · constructed example',
      lead: 'Switch a page on: its question leaves the volunteer’s phone.',
      site: 'the association’s site',
      pages: ['About us', 'Calendar', 'Join', 'Help us', 'News', 'Contact'],
      asks: ['Who are you?', 'When is the next activity?', 'How do I join?', 'How can I help?', 'What happened this month?', 'Who do I call, where are you?'],
      answered: 'the site answers, at any hour',
      instead: ['to ask a member', 'to look for in the group chat', 'to ask the secretary', 'to ask the president', 'to scroll for on the network', 'to get through an acquaintance'],
      inbox: 'What still lands on a volunteer’s phone',
      line1: 'One page per question: the site answers in the volunteer’s place.', note: 'Constructed example: six pages chosen for the drawing.',
    },
    registre: {
      title: 'The season’s roll, card by card', ts: 44,
      alt: 'The roll of members for one season, drawn as rows of small cards, thirty per row, from 30 to 240 members. Each card carries the colour of its dues: paid, called, late or not renewed. In this constructed example, each row of 30 cards has 18 dues paid, 6 called, 4 late and 2 not renewed: that split is invented for the drawing, it is not a measurement. With 30 members: 18, 6, 4 and 2. With 120: 72, 24, 16 and 8. With 240: 144, 48, 32 and 16. Four counters give those numbers. Beside them, the spreadsheet: one copy up to 60 members, three copies that no longer say the same thing beyond that. Under the drawing, what the spreadsheet can still tell at that size: up to 60 members, a well-kept spreadsheet is enough; beyond that, it takes one file per member and one status per dues. Constructed example.',
      header: 'Dues paid, called, late · constructed example',
      lead: (v) => `${v} members on the season’s roll · one card per member`,
      states: ['paid', 'called', 'late', 'not renewed'],
      kinds: ['paid', 'called', 'late', 'not renewed'],
      copies: (one) => (one ? 'one copy' : 'three copies'),
      sheetLabel: 'What the spreadsheet can still tell, at this size',
      sheet: [
        'A spreadsheet is enough: one person fills it in, there is only one copy, and everybody knows everybody.',
        'The spreadsheet still holds. But “who has paid?” already means cross-checking the file, the notebook and the messages.',
        'Three copies circulate: the treasurer’s, the secretary’s, last season’s. They no longer say the same thing.',
        'Two people correct the same line, each in their own copy. Nobody knows which one is the reference.',
        'Reminders are made from memory: some members are reminded twice, others never.',
        'The treasurer redoes the count by hand before each meeting. Between two meetings, nobody knows.',
        'The lists by section are copied from the file, then live their own life. A departure never reaches them.',
        'The file still gives names. It no longer says who has paid, who got a receipt, or who has left.',
      ],
      fit: (ok) => (ok ? 'At this size, a well-kept spreadsheet is enough.' : 'It takes one file per member, and one status per dues.'),
      line1: 'One file per member, one status per dues.', note: 'Constructed example: the split is invented for the drawing.',
    },
    moments: {
      title: 'Three moments in the association’s year', ts: 44,
      alt: 'On the left, the season drawn as a circle, with three marks: 1 the start of the season, 2 the day of an event, 3 the hand-over, that is the change of committee. On the right, the scene of the chosen moment. At the start of the season: four member cards, dues paid, receipt sent, dues called, reminder to send. The software reopens the season and each member receives a call for dues; it records each payment, online or in cash, and sends the receipt; it lists those who have not renewed. Without it, paper forms pile up, a cash payment is noted on a sheet then forgotten, and two months later nobody can say who is a member. On the day of an event: twelve places, people present and ticked at the door, people registered and not yet arrived, and two people on the waiting list. The software closes registration when the places are taken, keeps the waiting list and lets a volunteer tick those present on a phone. Without it, registrations are counted by hand, the last place is promised twice, and the next day nobody knows who came. At the hand-over: the outgoing committee hands the key to the new committee; the domain, the list of members, the history and the mailboxes are in the association’s name. The software removes the outgoing committee’s access and opens the new one’s; the list, the receipts and the history stay there; the log says who did what. Without it, the passwords are in the former president’s phone, the list leaves with the former treasurer’s computer, and the new committee starts from a blank sheet. Constructed example.',
      header: 'What the software does, what is lost without it · constructed example',
      lead: ['Start of the season: the season reopens, and memberships are renewed.', 'The day of an event: people registered, places, one door.', 'The change of committee: access passes from one team to the next.'],
      season: 'one season',
      names: ['Start of season', 'Day of an event', 'The hand-over'],
      when: ['Memberships are renewed', 'The registered arrive', 'The committee changes'],
      roll: ['dues paid', 'receipt sent', 'dues called', 'reminder to send'],
      day: ['present, ticked at the door', 'registered, not yet arrived', 'on the waiting list'],
      hand: ['The outgoing committee', 'The new committee', 'In the association’s name'],
      kept: ['domain', 'members', 'history', 'mailboxes'],
      doLabel: 'What the software does at that moment', lostLabel: 'Without it, what is lost',
      does: [
        ['It reopens the season: each member receives a call for dues.', 'It records each payment, online or in cash, and sends the receipt.', 'It lists those who have not renewed, for one reminder, only one.'],
        ['It closes registration when the places are taken.', 'It keeps the waiting list, and tells people when a place opens up.', 'At the door, a volunteer ticks those present on a phone.'],
        ['It removes the outgoing committee’s access, and opens the new one’s.', 'The list, the receipts and the history stay, at the same address.', 'The log says who did what, and since when.'],
      ],
      lost: [
        ['Paper forms pile up, then are typed in again one by one.', 'A cash payment is noted on a sheet, then forgotten.', 'Two months later, nobody can say who is a member.'],
        ['Registrations arrive by message, and are counted by hand.', 'Two people promise the last place to two families.', 'The next day, nobody can say who really came.'],
        ['The passwords are in the former president’s phone.', 'The list leaves with the former treasurer’s computer.', 'The new committee starts again from a blank sheet.'],
      ],
      line1: 'The software keeps the memory when the people change.', note: 'Constructed example: three moments chosen for the drawing.',
    },
  },
  ar: {
    cover: { eyebrow: `موقع الجمعية وبرنامج تسييرها · الجزائر · ${iso(2027)}`, title: ['موقع إلكتروني للجمعية:', 'المنخرطون، الاشتراكات، النشاطات'], titleSize: 56, subtitle: ['ما يحتويه الموقع العمومي،', 'وما يفعله برنامج التسيير خلفه'], here: 'خلف الموقع، ثلاثة سجلات', chips: ['الموقع العمومي، على الهاتف', 'المنخرطون والاشتراكات', 'النشاطات والمتطوعون'] },
    ecran: {
      title: 'ست صفحات، وستة أسئلة يطرحها القادم الجديد', ts: 44,
      alt: 'في جهة من الرسم، موقع الجمعية مرسوم على شاشة هاتف، وفيه ست صفحات: «من نحن»، و«الرزنامة»، و«الانخراط»، و«ساعدونا»، و«الأخبار»، و«اتصلوا بنا». وفي الجهة الأخرى، مقابل كل صفحة، السؤال الذي يطرحه القادم الجديد: «من أنتم؟»، «متى النشاط القادم؟»، «كيف أنخرط؟»، «كيف أساعدكم؟»، «ماذا جرى هذا الشهر؟»، «بمن أتصل، وأين أجدكم؟». حين تكون الصفحة منشورة، يجيب الموقع في أي ساعة. وحين تغيب، يذهب السؤال إلى مكان آخر: يُسأل عنه أحد الأعضاء، أو يُبحث عنه في مجموعة المحادثة، أو يُسأل عنه الكاتب العام، أو يُسأل عنه الرئيس، أو يُبحث عنه في صفحة الشبكة الاجتماعية، أو يُطلب من أحد المعارف. وفي الأسفل هاتف أحد المتطوعين: فقاعة لكل سؤال بقي دون صفحة. في البداية، ثلاث صفحات منشورة («من نحن»، «الأخبار»، «اتصلوا بنا») وثلاث غائبة («الرزنامة»، «الانخراط»، «ساعدونا»). مثال مركّب: ست صفحات وستة أسئلة اختيرت للرسم.',
      header: 'الموقع يجيب، أو يجب السؤال · مثال مركّب',
      lead: 'فعّلوا صفحة: سؤالها يغادر هاتف المتطوع.',
      site: 'موقع الجمعية',
      pages: ['من نحن', 'الرزنامة', 'الانخراط', 'ساعدونا', 'الأخبار', 'اتصلوا بنا'],
      asks: ['من أنتم؟', 'متى النشاط القادم؟', 'كيف أنخرط؟', 'كيف أساعدكم؟', 'ماذا جرى هذا الشهر؟', 'بمن أتصل، وأين أجدكم؟'],
      answered: 'الموقع يجيب، في أي ساعة',
      instead: ['يُسأل عنه أحد الأعضاء', 'يُبحث عنه في المجموعة', 'يُسأل عنه الكاتب العام', 'يُسأل عنه الرئيس', 'يُبحث عنه في صفحة الشبكة', 'يُطلب من أحد المعارف'],
      inbox: 'ما يصل بعدُ إلى هاتف أحد المتطوعين',
      line1: 'صفحة لكل سؤال: الموقع يجيب مكان المتطوع.', note: 'مثال مركّب: ست صفحات اختيرت للرسم.',
    },
    registre: {
      title: 'سجلّ الموسم، بطاقة بعد بطاقة', ts: 44,
      alt: `سجلّ المنخرطين لموسم واحد، مرسوم على شكل صفوف من البطاقات الصغيرة، ثلاثون في كل صف، من ${iso(30)} إلى ${iso(240)} منخرطاً. كل بطاقة تحمل لون اشتراكها: مدفوع، أو مطلوب، أو متأخر، أو غير مجدَّد. في هذا المثال المركّب، في كل صف من ${iso(30)} بطاقة: ${iso(18)} اشتراكاً مدفوعاً، و${iso(6)} مطلوبة، و${iso(4)} متأخرة، و${iso(2)} غير مجدَّدين. وهذا التوزيع مخترَع للرسم، وليس قياساً. مع ${iso(30)} منخرطاً: ${iso(18)} و${iso(6)} و${iso(4)} و${iso(2)}. مع ${iso(120)}: ${iso(72)} و${iso(24)} و${iso(16)} و${iso(8)}. مع ${iso(240)}: ${iso(144)} و${iso(48)} و${iso(32)} و${iso(16)}. وأربعة عدّادات تعطي هذه الأعداد. وبجانبها الجدول: نسخة واحدة حتى ${iso(60)} منخرطاً، وثلاث نسخ لم تعد تقول الشيء نفسه بعد ذلك. وتحت الرسم، ما يستطيع الجدول أن يقوله بعدُ عند هذا الحجم: حتى ${iso(60)} منخرطاً يكفي جدول ممسوك جيداً؛ وبعد ذلك تلزم بطاقة لكل منخرط وحالة لكل اشتراك. مثال مركّب.`,
      header: 'اشتراكات مدفوعة، مطلوبة، متأخرة · مثال مركّب',
      lead: (v) => `عدد المنخرطين في سجلّ الموسم: ${iso(v)} · بطاقة لكل منخرط`,
      states: ['مدفوع', 'مطلوب', 'متأخر', 'غير مجدَّد'],
      kinds: ['مدفوعة', 'مطلوبة', 'متأخرة', 'غير مجدَّدة'],
      copies: (one) => (one ? 'نسخة واحدة' : 'ثلاث نسخ'),
      sheetLabel: 'ما يستطيع الجدول أن يقوله بعدُ، عند هذا الحجم',
      sheet: [
        'يكفي جدول: شخص واحد يملؤه، وليست منه إلا نسخة واحدة، والجميع يعرف الجميع.',
        'ما زال الجدول يصمد. لكن سؤال «من دفع؟» يتطلب منذ الآن مقارنة الملف بالدفتر وبالرسائل.',
        'ثلاث نسخ تتداول: نسخة أمين المال، ونسخة الكاتب العام، ونسخة الموسم الماضي. ولم تعد تقول الشيء نفسه.',
        'شخصان يصحّحان السطر نفسه، كل واحد في نسخته. ولا أحد يعرف أي نسخة هي المرجع.',
        'التذكيرات تُجرى من الذاكرة: بعض المنخرطين يُذكَّرون مرتين، وآخرون لا يُذكَّرون أبداً.',
        'أمين المال يعيد الحساب باليد قبل كل اجتماع. وبين اجتماعين، لا أحد يعرف.',
        'قوائم الفروع تُنسخ من الملف، ثم تعيش حياتها. وخبر المغادرة لا يصلها أبداً.',
        'الملف ما زال يعطي أسماء. لكنه لم يعد يقول من دفع، ومن استلم وصله، ومن غادر.',
      ],
      fit: (ok) => (ok ? 'عند هذا الحجم، يكفي جدول ممسوك جيداً.' : 'تلزم بطاقة لكل منخرط، وحالة لكل اشتراك.'),
      line1: 'بطاقة لكل منخرط، وحالة لكل اشتراك.', note: 'مثال مركّب: التوزيع مخترَع للرسم.',
    },
    moments: {
      title: 'ثلاث لحظات من سنة الجمعية', ts: 44,
      alt: `في جهة من الرسم، الموسم مرسوم على شكل دائرة، وعليها ثلاث علامات: ${iso(1)} بداية الموسم، ${iso(2)} يوم النشاط، ${iso(3)} تسليم المهام، أي تغيير المكتب. وفي الجهة الأخرى، مشهد اللحظة المختارة. في بداية الموسم: أربع بطاقات منخرطين، اشتراك مدفوع، ووصل مُرسَل، واشتراك مطلوب، وتذكير يُرسَل. البرنامج يفتح الموسم من جديد ويستلم كل منخرط طلب اشتراكه؛ ويسجّل كل دفع، عبر الإنترنت أو نقداً، ويرسل الوصل؛ ويعدّ قائمة من لم يجدّدوا. ودونه، تتراكم الاستمارات الورقية، ويُكتب دفع نقدي على ورقة ثم يُنسى، وبعد شهرين لا أحد يستطيع أن يقول من هو منخرط. يوم النشاط: اثنا عشر مكاناً، وحاضرون سُجّل حضورهم عند الباب، ومسجَّلون لم يصلوا بعد، وشخصان في قائمة الانتظار. البرنامج يغلق التسجيل حين تُحجز الأماكن، ويمسك قائمة الانتظار، ويترك متطوعاً يسجّل الحاضرين على هاتفه. ودونه، تُعَدّ التسجيلات باليد، ويُوعَد بالمكان الأخير مرتين، وفي الغد لا أحد يعرف من حضر. عند تسليم المهام: المكتب المنتهية عهدته يسلّم المفتاح للمكتب الجديد؛ والنطاق وقائمة المنخرطين والسجلّ والبريد باسم الجمعية. البرنامج يسحب صلاحيات المكتب المنتهية عهدته ويفتح صلاحيات الجديد؛ والقائمة والوصولات والسجلّ تبقى في مكانها؛ وسجلّ العمليات يقول من فعل ماذا. ودونه، كلمات المرور في هاتف الرئيس السابق، والقائمة تذهب مع حاسوب أمين المال السابق، والمكتب الجديد يبدأ من ورقة بيضاء. مثال مركّب.`,
      header: 'ما يفعله البرنامج، وما يضيع دونه · مثال مركّب',
      lead: ['بداية الموسم: يُفتح الموسم من جديد، وتُجدَّد الانخراطات.', 'يوم النشاط: مسجَّلون، وأماكن، وباب واحد.', 'تغيير المكتب: الصلاحيات تنتقل من فريق إلى فريق.'],
      season: 'موسم واحد',
      names: ['بداية الموسم', 'يوم النشاط', 'تسليم المهام'],
      when: ['الانخراطات تُجدَّد', 'المسجَّلون يصلون', 'المكتب يتغيّر'],
      roll: ['اشتراك مدفوع', 'وصل مُرسَل', 'اشتراك مطلوب', 'تذكير يُرسَل'],
      day: ['حاضرون، سُجّلوا عند الباب', 'مسجَّلون، لم يصلوا بعد', 'في قائمة الانتظار'],
      hand: ['المكتب المنتهية عهدته', 'المكتب الجديد', 'باسم الجمعية'],
      kept: ['النطاق', 'المنخرطون', 'السجلّ', 'البريد'],
      doLabel: 'ما يفعله البرنامج في هذه اللحظة', lostLabel: 'ودونه، ما يضيع',
      does: [
        ['يفتح الموسم من جديد: كل منخرط يستلم طلب اشتراكه.', 'يسجّل كل دفع، عبر الإنترنت أو نقداً، ويرسل الوصل.', 'يعدّ قائمة من لم يجدّدوا، لتذكير واحد، لا أكثر.'],
        ['يغلق التسجيل حين تُحجز كل الأماكن.', 'يمسك قائمة الانتظار، ويُعلِم حين يتحرّر مكان.', 'عند الباب، متطوع يسجّل الحاضرين على هاتفه.'],
        ['يسحب صلاحيات المكتب المنتهية عهدته، ويفتح صلاحيات الجديد.', 'القائمة والوصولات والسجلّ تبقى في مكانها، في العنوان نفسه.', 'سجلّ العمليات يقول من فعل ماذا، ومنذ متى.'],
      ],
      lost: [
        ['الاستمارات الورقية تتراكم، ثم تُعاد كتابتها واحدة واحدة.', 'دفع نقدي يُكتب على ورقة، ثم يُنسى.', 'بعد شهرين، لا أحد يستطيع أن يقول من هو منخرط.'],
        ['التسجيلات تصل بالرسائل، وتُعَدّ باليد.', 'شخصان يَعِدان عائلتين بالمكان الأخير.', 'في الغد، لا أحد يستطيع أن يقول من حضر فعلاً.'],
        ['كلمات المرور في هاتف الرئيس السابق.', 'القائمة تذهب مع حاسوب أمين المال السابق.', 'المكتب الجديد يبدأ من ورقة بيضاء.'],
      ],
      line1: 'البرنامج يحفظ الذاكرة حين يتغيّر الأشخاص.', note: 'مثال مركّب: ثلاث لحظات اختيرت للرسم.',
    },
  },
};
