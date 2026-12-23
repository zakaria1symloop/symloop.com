// Words drawn inside the figures of notaire.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about a notarial office (the notary, clerks, a
// secretary): no price, no currency, no amount, no deadline, no named formality, register, authority or law, and no
// rule of notarial practice. The steps after signing are numbered ("step 1 of the office"), never named: the office
// enters its own steps and dates in the software. The only numbers are counts of drawn things: one file with five
// documents and three steps; a page of six parts; shelves of 20 to 160 files with, per block of 20, 3 waiting for a
// document and 1 with a step whose date set by the office has passed (an assumption of the drawing, neither a
// measurement, nor a normal value, nor a target), and a memory limit of 40 files (also invented for the drawing).
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);

export const CONTROLS = {
  fr: {
    parcours: { label: 'Étape du dossier', options: ['Ouvert', 'Pièces réunies', 'Signé', 'Suites faites'],
      say: (e, d) => `${d.lead[e]} Pièces : ${d.piecesSay[e]} L’acte et ses suites : ${d.acteSay[e]} Ce que l’on peut dire au client : « ${d.client[e]} » Exemple construit : un dossier, cinq pièces et trois étapes choisis pour le dessin ; les étapes sont celles que l’étude inscrit, aucune n’est nommée ici.` },
    projet: { label: 'Repris du dossier', options: ['Parties', 'Bien', 'Montants', 'Dates', 'Clauses', 'Annexes'],
      say: (on, off, d) => {
        const tail = 'Exemple construit : six éléments choisis pour le dessin.';
        if (!on.length) return `Rien ne vient du dossier : les six éléments sont retapés sur l’acte du mois dernier. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
        const head = `${on.length} élément${pl(on.length, '', 's')} sur 6 repris du dossier, sans retaper. ${on.map((i) => d.once[i]).join(' ')}`;
        if (!off.length) return `${head} ${d.allOn} ${tail}`;
        return `${head} ${off.length} élément${pl(off.length, ' est retapé', 's sont retapés')}, avec le risque d’un reste de l’acte précédent. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
      } },
    etagere: { label: 'Dossiers ouverts', format: (v) => `${v} dossiers`,
      say: (v, k, mem, fit) => `${v} dossiers ouverts à l’étude. Dans cet exemple construit : ${k.missing} ${pl(k.missing, 'dossier attend', 'dossiers attendent')} encore une pièce, ${k.passed} ${pl(k.passed, 'dossier a', 'dossiers ont')} une étape après signature dont la date posée par l’étude est passée, et ${k.clean} n’ont ni l’un ni l’autre. La répartition, comme la limite de 40 dossiers pour une mémoire, est inventée pour le dessin : ce n’est ni une mesure, ni une valeur normale, ni un objectif. Ce que la mémoire d’une personne tient encore, à cette taille : ${mem} ${fit}` },
  },
  en: {
    parcours: { label: 'Stage of the file', options: ['Opened', 'Documents gathered', 'Signed', 'Steps done'],
      say: (e, d) => `${d.lead[e]} Documents: ${d.piecesSay[e]} The deed and what follows: ${d.acteSay[e]} What the client can be told: “${d.client[e]}” Constructed example: one file, five documents and three steps chosen for the drawing; the steps are the ones the office enters, none is named here.` },
    projet: { label: 'Taken from the file', options: ['Parties', 'Property', 'Amounts', 'Dates', 'Clauses', 'Annexes'],
      say: (on, off, d) => {
        const tail = 'Constructed example: six items chosen for the drawing.';
        if (!on.length) return `Nothing comes from the file: all six items are retyped over last month’s deed. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
        const head = `${on.length} item${pl(on.length, '', 's')} out of 6 taken from the file, with no retyping. ${on.map((i) => d.once[i]).join(' ')}`;
        if (!off.length) return `${head} ${d.allOn} ${tail}`;
        return `${head} ${off.length} item${pl(off.length, ' is', 's are')} retyped, with the risk of something left over from the previous deed. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
      } },
    etagere: { label: 'Open files', format: (v) => `${v} files`,
      say: (v, k, mem, fit) => `${v} open files at the office. In this constructed example: ${k.missing} ${pl(k.missing, 'file is', 'files are')} still waiting for a document, ${k.passed} ${pl(k.passed, 'file has', 'files have')} a step after signing whose date set by the office has passed, and ${k.clean} have neither. The split, like the limit of 40 files for one memory, is invented for the drawing: it is neither a measurement, nor a normal value, nor a target. What one person’s memory still holds, at this size: ${mem} ${fit}` },
  },
  ar: {
    parcours: { label: 'مرحلة الملف', options: ['مفتوح', 'الوثائق مكتملة', 'موقَّع', 'المراحل اللاحقة منجَزة'],
      say: (e, d) => `${d.lead[e]} الوثائق: ${d.piecesSay[e]} العقد وما يليه: ${d.acteSay[e]} ما يمكن قوله للزبون: «${d.client[e]}» مثال مركّب: ملف واحد، وخمس وثائق، وثلاث مراحل اختيرت للرسم؛ والمراحل هي التي يُدخلها المكتب، ولا تُسمّى أيّ منها هنا.` },
    projet: { label: 'مأخوذ من الملف', options: ['الأطراف', 'العقار', 'المبالغ', 'التواريخ', 'البنود', 'الملاحق'],
      say: (on, off, d) => {
        const tail = 'مثال مركّب: ستة عناصر اختيرت للرسم.';
        if (!on.length) return `لا شيء يأتي من الملف: العناصر الستة يُعاد كتابتها فوق عقد الشهر الماضي. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
        const head = `عدد العناصر المأخوذة من الملف دون إعادة كتابة: ${iso(on.length)} من ${iso(6)}. ${on.map((i) => d.once[i]).join(' ')}`;
        if (!off.length) return `${head} ${d.allOn} ${tail}`;
        return `${head} وعدد العناصر التي يُعاد كتابتها، مع خطر بقاء شيء من العقد السابق: ${iso(off.length)}. ${off.map((i) => d.twice[i]).join(' ')} ${tail}`;
      } },
    etagere: { label: 'الملفات المفتوحة', format: (v) => `${iso(v)} ملفاً`,
      say: (v, k, mem, fit) => `عدد الملفات المفتوحة في المكتب: ${iso(v)}. في هذا المثال المركّب: عدد الملفات التي ما زالت تنتظر وثيقة ${iso(k.missing)}، وعدد الملفات التي فيها مرحلة بعد التوقيع فات التاريخ الذي وضعه المكتب لها ${iso(k.passed)}، وعدد الملفات التي ليس فيها هذا ولا ذاك ${iso(k.clean)}. (مثال مركّب: هذا التوزيع، مثل حدّ ${iso(40)} ملفاً لذاكرة شخص واحد، مخترَع للرسم: ليس قياساً، ولا قيمة عادية، ولا هدفاً). ما تمسكه ذاكرة شخص واحد بعدُ، عند هذا الحجم: ${mem} ${fit}` },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Étude notariale · Algérie · 2027', title: ['Logiciel notaire :', 'dossiers, actes, pièces, sommes'], titleSize: 56, subtitle: ['Un dossier au centre, chaque donnée saisie une fois,', 'et comment le logiciel est construit'], chips: ['Un dossier, ses pièces', 'L’acte tiré du dossier', 'Les sommes, par dossier'] },
    parcours: {
      title: 'Un dossier, quatre étapes, quatre bureaux', ts: 44,
      alt: 'Une rangée de quatre bureaux, chacun avec une personne : l’accueil, le clerc, le bureau du notaire et le suivi après signature. La chemise du dossier est posée sur le bureau de l’étape choisie, et un trait montre le chemin déjà parcouru. Dessous, deux listes. Les pièces, selon la liste que l’étude a fixée pour ce type de dossier : l’identité de la partie A, l’identité de la partie B, la pièce du bien n° 1, la pièce du bien n° 2 et une pièce demandée par l’étude. L’acte et ses suites : le projet d’acte relu, le rendez-vous de signature, puis trois étapes de l’étude, numérotées et non nommées. Ouvert : deux pièces sur cinq reçues, trois manquent, rien n’est commencé sur l’acte. Pièces réunies : cinq pièces sur cinq, projet relu, date du rendez-vous posée. Signé : l’acte est signé, les trois étapes ont chacune une date posée par l’étude. Suites faites : les trois étapes sont faites. En bas, la phrase que l’on peut dire au client à chaque étape. Exemple construit : un dossier, cinq pièces et trois étapes choisis pour le dessin.',
      header: 'Les pièces, l’acte, ce que sait le client · exemple construit',
      lead: ['Ouvert : le dossier est créé à l’accueil ; deux pièces sur cinq.', 'Pièces réunies : le clerc a tout reçu ; le projet est relu.', 'Signé : l’acte est signé au bureau du notaire.', 'Suites faites : les trois étapes de l’étude sont cochées.'],
      desks: ['Accueil', 'Clerc', 'Bureau du notaire', 'Suivi'],
      piecesTitle: 'Pièces (liste de l’étude)',
      pieces: ['Identité, partie A', 'Identité, partie B', 'Pièce du bien n° 1', 'Pièce du bien n° 2', 'Pièce de l’étude'],
      acteTitle: 'L’acte et ses suites',
      acte: ['Projet d’acte relu', 'Rendez-vous', 'Étape 1 de l’étude', 'Étape 2 de l’étude', 'Étape 3 de l’étude'],
      st: { got: 'reçue', miss: 'manque', done: 'fait', set: 'date posée', wait: 'à venir' },
      piecesSay: ['2 sur 5 reçues ; il manque l’identité de la partie B, la pièce du bien n° 2 et la pièce de l’étude.', '5 sur 5 reçues, contrôlées par le clerc.', '5 sur 5 reçues ; elles restent jointes au dossier.', '5 sur 5 reçues ; le dossier est complet.'],
      acteSay: ['rien encore : le projet n’est pas commencé.', 'projet relu par le notaire ; date du rendez-vous de signature posée ; étapes après signature à venir.', 'acte signé ; 0 étape faite sur 3, chacune avec une date posée par l’étude et une personne en charge.', 'acte signé ; 3 étapes faites sur 3.'],
      clientLabel: 'Ce que l’on peut dire au client, à cette étape',
      client: ['Votre dossier est ouvert. Il manque trois pièces : l’identité de la partie B, la pièce du bien n° 2 et la pièce de l’étude.', 'Toutes les pièces sont reçues. Le projet est relu, et la date du rendez-vous de signature est posée.', 'L’acte est signé. Les trois étapes qui suivent ont chacune une date posée par l’étude.', 'Les étapes après la signature sont faites. Le dossier est complet ; il part aux archives.'],
      line1: 'Une chemise qui avance, et tout le monde voit où elle est.', note: 'Exemple construit : un dossier, cinq pièces, trois étapes.',
    },
    projet: {
      title: 'Le projet d’acte, rempli depuis le dossier', ts: 44,
      alt: 'À gauche, la fiche du dossier avec six éléments : les parties, le bien, les montants écrits en unités, les dates, les clauses du modèle et les annexes. À droite, une page du projet d’acte, tirée du modèle de l’étude, en six blocs. Un élément repris du dossier est relié à son bloc par une flèche, et le bloc se remplit : la partie A et la partie B, le bien tel qu’au dossier, les montants repris en unités, les dates du dossier, la version à jour du modèle, les annexes jointes depuis le dossier. Un élément retapé a un lien coupé, et son bloc est surligné comme un risque de reste de l’acte du mois dernier : « la partie C » d’un acte précédent, le bien d’un autre dossier, un montant ou une date de l’acte précédent, une clause d’une ancienne version, une annexe d’un autre dossier. En bas, la liste de ce qui vient du dossier et de ce qui est retapé. Au départ, les parties, le bien et les dates sont repris du dossier ; les montants, les clauses et les annexes sont retapés. Exemple construit : aucun montant ni aucune clause ne sont réels.',
      header: 'Repris du dossier, ou retapé · exemple construit',
      lead: 'Le dossier à gauche, le projet à droite. Coupez un lien : on retape.',
      card: 'Le dossier',
      page: 'Projet d’acte · modèle de l’étude',
      items: ['Parties', 'Bien', 'Montants (unités)', 'Dates', 'Clauses du modèle', 'Annexes'],
      filled: ['la partie A, la partie B', 'le bien, tel qu’au dossier', 'repris du dossier, en unités', 'reprises du dossier', 'version à jour du modèle', 'jointes depuis le dossier'],
      leftover: ['« la partie C » : acte précédent ?', 'le bien d’un autre dossier ?', 'montant de l’acte précédent ?', 'date de l’acte précédent ?', 'clause d’une vieille version ?', 'annexe d’un autre dossier ?'],
      panel: 'Ce qui vient du dossier, et ce qui reste à retaper',
      once: [
        'Parties : noms et rôles repris de leurs fiches.',
        'Bien : la description saisie une fois dans le dossier.',
        'Montants : repris du dossier, écrits en unités.',
        'Dates : celles du dossier, au même format partout.',
        'Clauses : la version à jour du modèle de l’étude.',
        'Annexes : les pièces du dossier, jointes avec leur version.',
      ],
      twice: [
        'Parties : retapées ; un nom de l’acte précédent peut rester.',
        'Bien : recopié ; celui d’un autre dossier peut rester.',
        'Montants : retapés ; un chiffre d’avant peut rester.',
        'Dates : retapées ; une date de l’acte précédent peut rester.',
        'Clauses : copiées d’un ancien acte, d’une vieille version.',
        'Annexes : cherchées à la main ; une pièce d’ailleurs s’y glisse.',
      ],
      allOn: 'Rien n’est retapé : chaque donnée vient du dossier.',
      notAll: 'Chaque lien coupé : une donnée retapée, un reste possible.',
      line1: 'Saisi une fois dans le dossier : l’acte le reprend.', note: 'Exemple construit : six éléments choisis pour le dessin.',
    },
    etagere: {
      title: 'Les dossiers ouverts, chemise par chemise', ts: 44,
      alt: 'Une bibliothèque de quatre étagères, où chaque chemise debout est un dossier ouvert de l’étude, de 20 à 160 dossiers, vingt chemises par bloc. Dans chaque bloc de 20, trois chemises portent une étiquette jaune : elles attendent encore une pièce ; une chemise porte une bande rouge : une de ses étapes après signature a une date, posée par l’étude, qui est passée. Les autres sont à jour. Dans cet exemple construit, cette répartition est inventée pour le dessin : ce n’est ni une mesure, ni une valeur normale, ni un objectif. Avec 20 dossiers : 3 attendent une pièce et 1 a une date passée. Avec 60 : 9 et 3. Avec 160 : 24 et 8. Trois pastilles donnent ces nombres. À côté, une tête et une bulle de quatre cases : dans cet exemple construit, la mémoire d’une personne suit jusqu’à 40 dossiers, et déborde au-delà, une limite inventée pour le dessin. Sous le dessin, ce que cette mémoire tient encore à cette taille. Exemple construit.',
      header: 'Pièces manquantes et dates passées · exemple construit',
      lead: (v) => `${v} dossiers ouverts · une chemise par dossier, un repère par souci`,
      legend: ['pièce manquante', 'date passée', 'à jour'],
      kinds: ['dossiers ouverts', 'pièce manquante', 'date passée'],
      memory: (ok) => (ok ? 'elle suffit' : 'elle déborde'),
      memLabel: 'Ce que la mémoire d’une personne tient encore, à cette taille',
      mems: [
        'Le clerc connaît chaque dossier, et sait de tête quelle pièce manque.',
        'La mémoire tient encore. Mais « où en est ce dossier ? » oblige déjà à chercher la chemise.',
        'Les pièces manquantes sont notées au crayon sur les chemises. Personne ne les relit toutes.',
        'Deux clercs se partagent les dossiers. Chacun connaît les siens ; personne ne connaît tout.',
        'Le même client est appelé trois fois pour la même pièce, par deux personnes différentes.',
        'Une étape après signature a sa date sur une feuille ; la feuille est dans une autre chemise.',
        'Les dossiers à jour cachent ceux qui ne le sont pas : rien ne les fait sortir du lot.',
        'La mémoire donne encore des noms. Elle ne dit plus ce qui manque, ni quelle date est passée.',
      ],
      fit: (ok) => (ok ? 'À cette taille, une mémoire attentive suffit encore.' : 'Il faut une liste par dossier, que le logiciel tient pour tous.'),
      line1: 'Un dossier, une liste : ce qui manque se lit sur un écran.', note: 'Exemple construit : la répartition est inventée pour le dessin.',
    },
  },
  en: {
    cover: { eyebrow: 'Notarial office · Algeria · 2027', title: ['Notary software:', 'files, deeds, documents, sums'], titleSize: 56, subtitle: ['One file at the centre, each piece of data typed once,', 'and how the software is built'], chips: ['One file, its documents', 'The deed from the file', 'Sums, file by file'] },
    parcours: {
      title: 'One file, four stages, four desks', ts: 44,
      alt: 'A row of four desks, each with a person: the front desk, the clerk, the notary’s office and the follow-up after signing. The file’s folder lies on the desk of the chosen stage, and a line shows the way already travelled. Below, two lists. The documents, from the list the office set for this type of file: the identity of party A, the identity of party B, property document no. 1, property document no. 2 and a document asked for by the office. The deed and what follows: the draft deed read through, the signing appointment, then three steps of the office, numbered and not named. Opened: two documents out of five received, three missing, nothing started on the deed. Documents gathered: five out of five, draft read, appointment date set. Signed: the deed is signed, the three steps each have a date set by the office. Steps done: the three steps are done. At the bottom, the sentence the client can be told at each stage. Constructed example: one file, five documents and three steps chosen for the drawing.',
      header: 'The documents, the deed, what the client knows · constructed example',
      lead: ['Opened: the file is created at the front desk; two documents of five.', 'Documents gathered: the clerk has everything; the draft is read.', 'Signed: the deed is signed in the notary’s office.', 'Steps done: the office’s three steps are ticked.'],
      desks: ['Front desk', 'Clerk', 'Notary’s office', 'Follow-up'],
      piecesTitle: 'Documents (office’s list)',
      pieces: ['ID, party A', 'ID, party B', 'Property doc no. 1', 'Property doc no. 2', 'Office’s own doc'],
      acteTitle: 'The deed and what follows',
      acte: ['Draft deed read', 'Appointment', 'Office step 1', 'Office step 2', 'Office step 3'],
      st: { got: 'received', miss: 'missing', done: 'done', set: 'date set', wait: 'to come' },
      piecesSay: ['2 of 5 received; the identity of party B, property document no. 2 and the office’s own document are missing.', '5 of 5 received, checked by the clerk.', '5 of 5 received; they stay attached to the file.', '5 of 5 received; the file is complete.'],
      acteSay: ['nothing yet: the draft has not started.', 'draft read by the notary; signing appointment date set; steps after signing to come.', 'deed signed; 0 of 3 steps done, each with a date set by the office and a person in charge.', 'deed signed; 3 of 3 steps done.'],
      clientLabel: 'What the client can be told, at this stage',
      client: ['Your file is open. Three documents are missing: the identity of party B, property document no. 2 and the office’s own document.', 'All the documents are in. The draft has been read, and the date of the signing appointment is set.', 'The deed is signed. The three steps that follow each have a date set by the office.', 'The steps after signing are done. The file is complete; it goes to the archives.'],
      line1: 'A folder that moves on, and everyone sees where it is.', note: 'Constructed example: one file, five documents, three steps.',
    },
    projet: {
      title: 'The draft deed, filled from the file', ts: 44,
      alt: 'On the left, the file’s card with six items: the parties, the property, the amounts written in units, the dates, the template clauses and the annexes. On the right, a page of the draft deed, taken from the office’s template, in six blocks. An item taken from the file is linked to its block by an arrow, and the block fills in: party A and party B, the property as in the file, the amounts in units, the file’s dates, the current version of the template, the annexes attached from the file. A retyped item has a cut link, and its block is highlighted as a risk of something left over from last month’s deed: “party C” from a previous deed, another file’s property, an amount or a date from the previous deed, a clause from an old version, another file’s annex. At the bottom, the list of what comes from the file and what is retyped. At the start, the parties, the property and the dates come from the file; the amounts, the clauses and the annexes are retyped. Constructed example: no amount and no clause is real.',
      header: 'Taken from the file, or retyped · constructed example',
      lead: 'The file on the left, the draft on the right. Cut a link: it is retyped.',
      card: 'The file',
      page: 'Draft deed · office’s template',
      items: ['Parties', 'Property', 'Amounts (units)', 'Dates', 'Template clauses', 'Annexes'],
      filled: ['party A, party B', 'the property, as in the file', 'from the file, in units', 'from the file', 'current template version', 'attached from the file'],
      leftover: ['“party C”: previous deed?', 'another file’s property?', 'amount from the last deed?', 'date from the last deed?', 'clause from an old version?', 'annex from another file?'],
      panel: 'What comes from the file, and what is retyped',
      once: [
        'Parties: names and roles taken from their records.',
        'Property: the description typed once in the file.',
        'Amounts: taken from the file, written in units.',
        'Dates: the file’s dates, in the same format everywhere.',
        'Clauses: the current version of the office’s template.',
        'Annexes: the file’s documents, attached with their version.',
      ],
      twice: [
        'Parties: retyped; a name from the previous deed can stay.',
        'Property: copied out; another file’s property can stay.',
        'Amounts: retyped; an earlier figure can stay.',
        'Dates: retyped; a date from the previous deed can stay.',
        'Clauses: copied from an old deed, from an old version.',
        'Annexes: looked for by hand; a stray document slips in.',
      ],
      allOn: 'Nothing is retyped: every piece of data comes from the file.',
      notAll: 'Each cut link: one item retyped, one possible leftover.',
      line1: 'Typed once in the file: the deed takes it from there.', note: 'Constructed example: six items chosen for the drawing.',
    },
    etagere: {
      title: 'The open files, folder by folder', ts: 44,
      alt: 'A bookcase of four shelves, where each upright folder is one open file of the office, from 20 to 160 files, twenty folders per block. In each block of 20, three folders carry a yellow tag: they are still waiting for a document; one folder carries a red band: one of its steps after signing has a date, set by the office, that has passed. The others are up to date. In this constructed example, that split is invented for the drawing: it is neither a measurement, nor a normal value, nor a target. With 20 files: 3 waiting for a document and 1 with a passed date. With 60: 9 and 3. With 160: 24 and 8. Three badges give those numbers. Beside them, a head and a bubble of four slots: in this constructed example, one person’s memory follows up to 40 files, and overflows beyond that, a limit invented for the drawing. Under the drawing, what that memory still holds at that size. Constructed example.',
      header: 'Missing documents and passed dates · constructed example',
      lead: (v) => `${v} open files · one folder per file, one mark per problem`,
      legend: ['document missing', 'date passed', 'up to date'],
      kinds: ['open files', 'doc missing', 'date passed'],
      memory: (ok) => (ok ? 'it holds' : 'it overflows'),
      memLabel: 'What one person’s memory still holds, at this size',
      mems: [
        'The clerk knows every file, and knows by heart which document is missing.',
        'Memory still holds. But “where does this file stand?” already means finding the folder.',
        'Missing documents are pencilled on the folders. Nobody reads them all again.',
        'Two clerks share the files. Each knows their own; nobody knows them all.',
        'The same client is called three times for the same document, by two different people.',
        'A step after signing has its date on a sheet of paper; the sheet is in another folder.',
        'Files that are up to date hide the ones that are not: nothing makes them stand out.',
        'Memory still gives names. It no longer says what is missing, or which date has passed.',
      ],
      fit: (ok) => (ok ? 'At this size, a careful memory is still enough.' : 'It takes one list per file, which the software keeps for all.'),
      line1: 'One file, one list: what is missing reads on one screen.', note: 'Constructed example: the split is invented for the drawing.',
    },
  },
  ar: {
    cover: { eyebrow: `مكتب التوثيق · الجزائر · ${iso(2027)}`, title: ['برنامج الموثّق:', 'الملفات، العقود، الوثائق، المبالغ'], titleSize: 54, subtitle: ['الملف في المركز، وكل معلومة تُدخَل مرة واحدة،', 'وكيف يُبنى البرنامج'], chips: ['ملف واحد، ووثائقه', 'العقد مأخوذ من الملف', 'المبالغ، ملفاً بملف'] },
    parcours: {
      title: 'ملف واحد، أربع مراحل، أربعة مكاتب', ts: 44,
      alt: `صفّ من أربعة مكاتب، في كل واحد منها شخص: الاستقبال، ومساعد الموثّق، ومكتب الموثّق، ومتابعة ما بعد التوقيع. حافظة الملف موضوعة على مكتب المرحلة المختارة، وخطّ يُظهر الطريق الذي قطعته. وتحتها قائمتان. الوثائق، حسب القائمة التي وضعها المكتب لهذا النوع من الملفات: هوية الطرف أ، وهوية الطرف ب، ووثيقة العقار رقم ${iso(1)}، ووثيقة العقار رقم ${iso(2)}، ووثيقة يطلبها المكتب. والعقد وما يليه: مراجعة مشروع العقد، وموعد التوقيع، ثم ثلاث مراحل للمكتب، مرقَّمة وغير مسمّاة. مفتوح: وصلت وثيقتان من خمس، وتنقص ثلاث، ولم يبدأ شيء في العقد. الوثائق مكتملة: خمس من خمس، والمشروع مراجَع، وتاريخ الموعد مضبوط. موقَّع: العقد موقَّع، ولكل مرحلة من المراحل الثلاث تاريخ وضعه المكتب. المراحل اللاحقة منجَزة: المراحل الثلاث منجَزة. وفي الأسفل، الجملة التي يمكن قولها للزبون في كل مرحلة. مثال مركّب: ملف واحد، وخمس وثائق، وثلاث مراحل اختيرت للرسم.`,
      header: 'الوثائق، والعقد، وما يعرفه الزبون · مثال مركّب',
      lead: ['مفتوح: يُنشأ الملف عند الاستقبال؛ وثيقتان من خمس.', 'الوثائق مكتملة: وصل كل شيء إلى المساعد؛ والمشروع مراجَع.', 'موقَّع: يُوقَّع العقد في مكتب الموثّق.', 'المراحل اللاحقة منجَزة: مراحل المكتب الثلاث مؤشَّر عليها.'],
      desks: ['الاستقبال', 'المساعد', 'مكتب الموثّق', 'المتابعة'],
      piecesTitle: 'الوثائق (قائمة المكتب)',
      pieces: ['هوية الطرف أ', 'هوية الطرف ب', `وثيقة العقار ${iso(1)}`, `وثيقة العقار ${iso(2)}`, 'وثيقة يطلبها المكتب'],
      acteTitle: 'العقد وما يليه',
      acte: ['مراجعة مشروع العقد', 'موعد التوقيع', `مرحلة المكتب ${iso(1)}`, `مرحلة المكتب ${iso(2)}`, `مرحلة المكتب ${iso(3)}`],
      st: { got: 'وصلت', miss: 'ناقصة', done: 'تمّ', set: 'التاريخ مضبوط', wait: 'لاحقاً' },
      piecesSay: [`وصلت ${iso(2)} من ${iso(5)}؛ وتنقص هوية الطرف ب، ووثيقة العقار رقم ${iso(2)}، والوثيقة التي يطلبها المكتب.`, `وصلت ${iso(5)} من ${iso(5)}، وراجعها المساعد.`, `وصلت ${iso(5)} من ${iso(5)}؛ وتبقى مرفقة بالملف.`, `وصلت ${iso(5)} من ${iso(5)}؛ والملف كامل.`],
      acteSay: ['لا شيء بعد: لم يبدأ المشروع.', 'المشروع راجعه الموثّق؛ وتاريخ موعد التوقيع مضبوط؛ والمراحل بعد التوقيع لاحقاً.', `العقد موقَّع؛ عدد المراحل المنجَزة ${iso(0)} من ${iso(3)}، ولكل واحدة تاريخ وضعه المكتب وشخص مسؤول عنها.`, `العقد موقَّع؛ عدد المراحل المنجَزة ${iso(3)} من ${iso(3)}.`],
      clientLabel: 'ما يمكن قوله للزبون، في هذه المرحلة',
      client: [`ملفكم مفتوح. تنقص ثلاث وثائق: هوية الطرف ب، ووثيقة العقار رقم ${iso(2)}، والوثيقة التي يطلبها المكتب.`, 'وصلت كل الوثائق. والمشروع مراجَع، وتاريخ موعد التوقيع مضبوط.', 'العقد موقَّع. ولكل مرحلة من المراحل الثلاث التالية تاريخ وضعه المكتب.', 'المراحل بعد التوقيع منجَزة. الملف كامل؛ وهو ينتقل إلى الأرشيف.'],
      line1: 'حافظة تتقدّم، والجميع يرى أين هي.', note: 'مثال مركّب: ملف واحد، وخمس وثائق، وثلاث مراحل.',
    },
    projet: {
      title: 'مشروع العقد، يمتلئ من الملف', ts: 44,
      alt: 'على اليمين، بطاقة الملف وفيها ستة عناصر: الأطراف، والعقار، والمبالغ مكتوبة بالوحدات، والتواريخ، وبنود النموذج، والملاحق. وعلى اليسار، صفحة من مشروع العقد، مأخوذة من نموذج المكتب، في ستة أجزاء. العنصر المأخوذ من الملف يربطه سهم بجزئه، فيمتلئ الجزء: الطرف أ والطرف ب، والعقار كما في الملف، والمبالغ بالوحدات، وتواريخ الملف، والنسخة الحالية من النموذج، والملاحق المرفقة من الملف. والعنصر الذي يُعاد كتابته رابطه مقطوع، وجزؤه مظلَّل كخطر بقاء شيء من عقد الشهر الماضي: «الطرف ج» من عقد سابق، أو عقار ملف آخر، أو مبلغ أو تاريخ من العقد السابق، أو بند من نسخة قديمة، أو ملحق من ملف آخر. وفي الأسفل، قائمة ما يأتي من الملف وما يُعاد كتابته. في البداية، الأطراف والعقار والتواريخ مأخوذة من الملف؛ والمبالغ والبنود والملاحق يُعاد كتابتها. مثال مركّب: لا مبلغ ولا بند حقيقي.',
      header: 'مأخوذ من الملف، أو يُعاد كتابته · مثال مركّب',
      lead: 'الملف على اليمين، والمشروع على اليسار. اقطعوا رابطاً: يُعاد الكتابة.',
      card: 'الملف',
      page: 'مشروع العقد · نموذج المكتب',
      items: ['الأطراف', 'العقار', 'المبالغ (بالوحدات)', 'التواريخ', 'بنود النموذج', 'الملاحق'],
      filled: ['الطرف أ، والطرف ب', 'العقار، كما في الملف', 'من الملف، بالوحدات', 'من الملف', 'النسخة الحالية من النموذج', 'مرفقة من الملف'],
      leftover: ['«الطرف ج»: من عقد سابق؟', 'عقار ملف آخر؟', 'مبلغ العقد السابق؟', 'تاريخ العقد السابق؟', 'بند من نسخة قديمة؟', 'ملحق من ملف آخر؟'],
      panel: 'ما يأتي من الملف، وما يُعاد كتابته',
      once: [
        'الأطراف: الأسماء والأدوار مأخوذة من بطاقاتهم.',
        'العقار: الوصف الذي أُدخل مرة واحدة في الملف.',
        'المبالغ: مأخوذة من الملف، ومكتوبة بالوحدات.',
        'التواريخ: تواريخ الملف، بالشكل نفسه في كل مكان.',
        'البنود: النسخة الحالية من نموذج المكتب.',
        'الملاحق: وثائق الملف، مرفقة مع نسختها.',
      ],
      twice: [
        'الأطراف: يُعاد كتابتها؛ وقد يبقى اسم من العقد السابق.',
        'العقار: يُنسخ باليد؛ وقد يبقى عقار ملف آخر.',
        'المبالغ: يُعاد كتابتها؛ وقد يبقى رقم قديم.',
        'التواريخ: يُعاد كتابتها؛ وقد يبقى تاريخ من العقد السابق.',
        'البنود: تُنسخ من عقد قديم، من نسخة قديمة.',
        'الملاحق: يُبحث عنها باليد؛ وقد تتسرّب وثيقة من ملف آخر.',
      ],
      allOn: 'لا شيء يُعاد كتابته: كل معلومة تأتي من الملف.',
      notAll: 'كل رابط مقطوع: معلومة يُعاد كتابتها، وبقايا محتملة.',
      line1: 'يُدخَل مرة واحدة في الملف: والعقد يأخذه منه.', note: 'مثال مركّب: ستة عناصر اختيرت للرسم.',
    },
    etagere: {
      title: 'الملفات المفتوحة، حافظة بحافظة', ts: 44,
      alt: `مكتبة من أربعة رفوف، كل حافظة واقفة فيها ملف مفتوح في المكتب، من ${iso(20)} إلى ${iso(160)} ملفاً، عشرون حافظة في كل كتلة. في كل كتلة من ${iso(20)}، ثلاث حوافظ تحمل بطاقة صفراء: ما زالت تنتظر وثيقة؛ وحافظة واحدة تحمل شريطاً أحمر: إحدى مراحلها بعد التوقيع لها تاريخ وضعه المكتب وقد فات. والباقي محدَّث. في هذا المثال المركّب، هذا التوزيع مخترَع للرسم: ليس قياساً، ولا قيمة عادية، ولا هدفاً. مع ${iso(20)} ملفاً: ${iso(3)} تنتظر وثيقة و${iso(1)} فات تاريخها. مع ${iso(60)}: ${iso(9)} و${iso(3)}. مع ${iso(160)}: ${iso(24)} و${iso(8)}. وثلاث شارات تعطي هذه الأعداد. وبجانبها رأس وفقاعة من أربع خانات: في هذا المثال المركّب، تتابع ذاكرة شخص واحد حتى ${iso(40)} ملفاً، ولا تعود تكفي بعد ذلك، وهو حدّ مخترَع للرسم. وتحت الرسم، ما تمسكه هذه الذاكرة بعدُ عند هذا الحجم. مثال مركّب.`,
      header: 'وثائق ناقصة وتواريخ فائتة · مثال مركّب',
      lead: (v) => `عدد الملفات المفتوحة: ${iso(v)} · حافظة لكل ملف، وعلامة لكل مشكلة`,
      legend: ['وثيقة ناقصة', 'تاريخ فات', 'محدَّث'],
      kinds: ['ملفات مفتوحة', 'وثيقة ناقصة', 'تاريخ فات'],
      memory: (ok) => (ok ? 'تكفي' : 'لا تكفي'),
      memLabel: 'ما تمسكه ذاكرة شخص واحد بعدُ، عند هذا الحجم',
      mems: [
        'المساعد يعرف كل ملف، ويعرف عن ظهر قلب أي وثيقة تنقص.',
        'ما زالت الذاكرة تصمد. لكن سؤال «أين وصل هذا الملف؟» يتطلب منذ الآن البحث عن الحافظة.',
        'الوثائق الناقصة مكتوبة بقلم الرصاص على الحوافظ. ولا أحد يعيد قراءتها كلها.',
        'مساعدان يتقاسمان الملفات. كل واحد يعرف ملفاته؛ ولا أحد يعرفها كلها.',
        'الزبون نفسه يُتصل به ثلاث مرات من أجل الوثيقة نفسها، من شخصين مختلفين.',
        'مرحلة بعد التوقيع تاريخها على ورقة؛ والورقة في حافظة أخرى.',
        'الملفات المحدَّثة تخفي الملفات التي ليست كذلك: لا شيء يُبرزها.',
        'ما زالت الذاكرة تعطي أسماء. لكنها لم تعد تقول ما ينقص، ولا أي تاريخ فات.',
      ],
      fit: (ok) => (ok ? 'عند هذا الحجم، ما زالت ذاكرة منتبهة تكفي.' : 'تلزم قائمة لكل ملف، يمسكها البرنامج للجميع.'),
      line1: 'ملف واحد، وقائمة واحدة: ما ينقص يُقرأ على شاشة.', note: 'مثال مركّب: التوزيع مخترَع للرسم.',
    },
  },
};
