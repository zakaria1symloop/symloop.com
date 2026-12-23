// Words drawn inside the figures of haccp.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one kitchen (a restaurant with a cold
// room, two fridges, a freezer and a fryer, then several sites). No temperature limit, no frequency, no storage or
// retention duration is given as a rule: the range of a fridge is drawn as a band with no value, the shelf life on a
// label is written "N days" (the establishment's own plan gives N), and the only numbers are counts of drawn things
// (5 cold units per site, 2 readings per unit per day, a 30-day month), clock times on one constructed day and one
// constructed batch code. None of these is a measurement, a norm or a target. No law, decree, authority or
// certification is named.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);
const th = (n, sep) => (n >= 1000 ? `${Math.floor(n / 1000)}${sep}${String(n % 1000).padStart(3, '0')}` : String(n));

export const CONTROLS = {
  fr: {
    moments: { label: 'Moment de la journée', options: ['Réception', 'Stockage', 'Cuisson', 'Refroidissement', 'Service', 'Nettoyage'],
      say: (i, d) => `${d.lead[i]} L’application demande : ${d.rows[i].map(([a, b]) => `${a} (${b})`).join(' ; ')}. Elle garde : ${d.keep[i]} Exemple construit : les six moments et leurs champs sont choisis pour le dessin ; les plages, les heures et les fréquences sont celles du plan de l’établissement, et aucune n’est donnée ici.` },
    garde: { label: 'Garde-fous allumés', options: ['Sonde', 'Hors ligne', 'Action corrective', 'Heures verrouillées', 'Alerte au responsable'],
      say: (st) => {
        const net = !!st.horsligne; const p = ['Frigo 2, relevé du matin : la valeur sort de la plage que le plan fixe pour ce frigo, et le réseau est coupé dans la cuisine.'];
        p.push(net ? 'Le mode hors ligne garde le relevé sur la tablette, avec son heure, et l’envoie quand le réseau revient.'
          : 'Sans mode hors ligne, la tablette affiche « pas de connexion » : le relevé est noté sur une feuille, à retaper plus tard.');
        p.push(st.sonde ? (net ? 'La valeur vient de la sonde : personne ne la tape, donc pas de faute de frappe.' : 'La sonde lit bien la valeur, mais l’application ne peut pas l’enregistrer : elle est recopiée à la main sur la feuille.')
          : (net ? 'La valeur est tapée à la main ; comme elle sort de la plage, l’application demande de la confirmer.' : 'La valeur est lue sur un thermomètre et écrite sur la feuille, sans aucune vérification.'));
        p.push(st.action ? (net ? 'Le relevé ne se ferme pas tant que la personne n’a pas écrit ce qu’elle a fait (produits déplacés, technicien appelé) et quand elle refera la mesure.' : 'L’application aurait demandé l’action, mais elle n’a rien enregistré : l’action dépend de la mémoire de la personne et de la feuille.')
          : (net ? 'Rien ne demande ce qui a été fait : le relevé reste rouge, sans suite écrite.' : 'Personne ne demande ce qui a été fait, ni sur l’écran ni sur la feuille.'));
        p.push(st.verrou ? (net ? 'L’heure et la valeur sont figées : une correction plus tard reste visible, avec son auteur et la valeur d’avant.' : 'Le verrou protège ce qui est dans l’application, pas la feuille : elle peut être réécrite.')
          : (net ? 'L’heure et la valeur peuvent être modifiées plus tard, et rien ne le montre.' : 'La feuille comme l’application peuvent être corrigées plus tard, sans trace.'));
        p.push(st.alerte ? (net ? 'L’alerte sonne sur la tablette tout de suite ; le téléphone du responsable la reçoit dès que le réseau revient.' : 'L’alerte ne part pas, puisque rien n’est enregistré : le responsable n’est prévenu que si quelqu’un l’appelle.')
          : (net ? 'Pas d’alerte : seule la personne devant le frigo sait que la valeur est sortie de la plage.' : 'Pas d’alerte et rien d’enregistré : le responsable l’apprendra peut-être en lisant la feuille.'));
        p.push('Exemple construit : la plage est celle du plan de l’établissement ; aucune valeur n’est donnée ici.');
        return p.join(' ');
      } },
    sites: { label: 'Nombre de sites', format: (v) => `${v} site${pl(v, '', 's')}`,
      say: (v, k, mem) => `${v} site${pl(v, '', 's')}. Dans cet exemple construit (5 appareils froids par site, relevés 2 fois par jour selon le plan de chaque site, un mois de 30 jours) : ${k.units} appareils, ${k.day} relevés par jour, ${th(k.month, ' ')} sur le mois. Ce matin, le tableau de bord montre ${k.late ? `${k.late} relevé${pl(k.late, '', 's')} en retard` : 'aucun relevé en retard'} et ${k.out ? `${k.out} relevé${pl(k.out, '', 's')} hors plage, avec l’action écrite` : 'aucun relevé hors plage'}. Sur papier, ${lc(mem)} Ces nombres sont inventés pour le dessin : ce ne sont ni des mesures, ni des valeurs à suivre.` },
  },
  en: {
    moments: { label: 'Moment of the day', options: ['Delivery', 'Storage', 'Cooking', 'Cooling', 'Service', 'Cleaning'],
      say: (i, d) => `${d.lead[i]} The app asks for: ${d.rows[i].map(([a, b]) => `${a} (${b})`).join('; ')}. It keeps: ${d.keep[i]} Constructed example: the six moments and their fields are chosen for the drawing; the ranges, times and frequencies are those of the establishment’s plan, and none is given here.` },
    garde: { label: 'Safeguards on', options: ['Probe', 'Offline', 'Corrective action', 'Locked times', 'Alert to manager'],
      say: (st) => {
        const net = !!st.horsligne; const p = ['Fridge 2, morning reading: the value is outside the range the plan sets for this fridge, and the network is down in the kitchen.'];
        p.push(net ? 'Offline mode keeps the reading on the tablet, with its time, and sends it when the network comes back.'
          : 'Without offline mode, the tablet shows “no connection”: the reading goes onto a sheet of paper, to be retyped later.');
        p.push(st.sonde ? (net ? 'The value comes from the probe: nobody types it, so there is no typing mistake.' : 'The probe reads the value, but the app cannot save it: it is copied by hand onto the sheet.')
          : (net ? 'The value is typed by hand; since it is out of range, the app asks to confirm it.' : 'The value is read on a thermometer and written on the sheet, with no check at all.'));
        p.push(st.action ? (net ? 'The reading does not close until the person has written what they did (goods moved, technician called) and when they will measure again.' : 'The app would have asked for the action, but it saved nothing: the action depends on the person’s memory and on the sheet.')
          : (net ? 'Nothing asks what was done: the reading stays red, with no written follow-up.' : 'Nobody asks what was done, neither on the screen nor on the sheet.'));
        p.push(st.verrou ? (net ? 'Time and value are locked: a later correction stays visible, with its author and the value before.' : 'The lock protects what is in the app, not the sheet: the sheet can be rewritten.')
          : (net ? 'Time and value can be changed later, and nothing shows it.' : 'Both the sheet and the app can be corrected later, with no trace.'));
        p.push(st.alerte ? (net ? 'The alert rings on the tablet at once; the manager’s phone gets it as soon as the network is back.' : 'The alert does not go out, since nothing is saved: the manager only hears if someone calls.')
          : (net ? 'No alert: only the person at the fridge knows the value left the range.' : 'No alert and nothing saved: the manager may find out by reading the sheet.'));
        p.push('Constructed example: the range is the one in the establishment’s plan; no value is given here.');
        return p.join(' ');
      } },
    sites: { label: 'Number of sites', format: (v) => `${v} site${pl(v, '', 's')}`,
      say: (v, k, mem) => `${v} site${pl(v, '', 's')}. In this constructed example (5 cold units per site, read twice a day according to each site’s plan, a 30-day month): ${k.units} units, ${k.day} readings a day, ${th(k.month, ',')} over the month. This morning the dashboard shows ${k.late ? `${k.late} late reading${pl(k.late, '', 's')}` : 'no late reading'} and ${k.out ? `${k.out} out-of-range reading${pl(k.out, '', 's')}, with the action written` : 'no out-of-range reading'}. On paper, ${lc(mem)} These numbers are invented for the drawing: they are neither measurements nor values to follow.` },
  },
  ar: {
    moments: { label: 'وقت اليوم', options: ['الاستلام', 'التخزين', 'الطهي', 'التبريد', 'التقديم', 'التنظيف'],
      say: (i, d) => `${d.lead[i]} يطلب التطبيق: ${d.rows[i].map(([a, b]) => `${a} (${b})`).join('؛ ')}. ويحفظ: ${d.keep[i]} مثال مركّب: الأوقات الستة وخاناتها اختيرت للرسم؛ والمجالات والساعات والتواتر هي التي يحدّدها مخطط المؤسسة، ولا يُعطى أيّ منها هنا.` },
    garde: { label: 'الضمانات المفعَّلة', options: ['المسبار', 'دون شبكة', 'الإجراء التصحيحي', 'ساعات مقفلة', 'تنبيه المسؤول'],
      say: (st) => {
        const net = !!st.horsligne; const p = [`الثلاجة ${iso(2)}، قراءة الصباح: القيمة خارج المجال الذي يحدّده المخطط لهذه الثلاجة، والشبكة مقطوعة في المطبخ.`];
        p.push(net ? 'وضع العمل دون شبكة يحفظ القراءة على اللوحة، بساعتها، ويرسلها حين تعود الشبكة.'
          : 'دون وضع العمل بلا شبكة، تعرض اللوحة «لا يوجد اتصال»: تُكتب القراءة على ورقة، لتُعاد كتابتها لاحقاً.');
        p.push(st.sonde ? (net ? 'القيمة تأتي من المسبار: لا أحد يكتبها، فلا خطأ في الكتابة.' : 'المسبار يقرأ القيمة، لكن التطبيق لا يستطيع حفظها: تُنسخ باليد على الورقة.')
          : (net ? 'القيمة تُكتب باليد؛ ولأنها خارج المجال، يطلب التطبيق تأكيدها.' : 'القيمة تُقرأ على مقياس حرارة وتُكتب على الورقة، دون أي تحقّق.'));
        p.push(st.action ? (net ? 'لا تُغلق القراءة ما دام الشخص لم يكتب ما فعله (نقل المنتجات، الاتصال بالتقني) ومتى سيعيد القياس.' : 'كان التطبيق سيطلب الإجراء، لكنه لم يحفظ شيئاً: الإجراء متروك لذاكرة الشخص وللورقة.')
          : (net ? 'لا شيء يسأل عمّا فُعل: تبقى القراءة حمراء، دون متابعة مكتوبة.' : 'لا أحد يسأل عمّا فُعل، لا على الشاشة ولا على الورقة.'));
        p.push(st.verrou ? (net ? 'الساعة والقيمة مقفلتان: أي تصحيح لاحق يبقى ظاهراً، مع صاحبه والقيمة السابقة.' : 'القفل يحمي ما في التطبيق، لا الورقة: يمكن إعادة كتابتها.')
          : (net ? 'يمكن تغيير الساعة والقيمة لاحقاً، ولا شيء يُظهر ذلك.' : 'الورقة والتطبيق كلاهما يمكن تصحيحه لاحقاً، دون أثر.'));
        p.push(st.alerte ? (net ? 'يرنّ التنبيه على اللوحة فوراً؛ ويصل إلى هاتف المسؤول حين تعود الشبكة.' : 'لا يُرسَل التنبيه، لأن لا شيء محفوظ: لا يعلم المسؤول إلا إذا اتصل به أحد.')
          : (net ? 'لا تنبيه: وحده الشخص الواقف أمام الثلاجة يعرف أن القيمة خرجت من المجال.' : 'لا تنبيه ولا شيء محفوظ: قد يعرف المسؤول بقراءة الورقة.'));
        p.push('مثال مركّب: المجال هو الذي يحدّده مخطط المؤسسة؛ ولا تُعطى أي قيمة هنا.');
        return p.join(' ');
      } },
    sites: { label: 'عدد المواقع', format: (v) => `${iso(v)} ${v > 1 ? 'مواقع' : 'موقع'}`,
      say: (v, k, mem) => `عدد المواقع: ${iso(v)}. في هذا المثال المركّب (${iso(5)} أجهزة تبريد في كل موقع، تُقرأ مرتين في اليوم حسب مخطط كل موقع، وشهر من ${iso(30)} يوماً): عدد الأجهزة ${iso(k.units)}، وعدد القراءات في اليوم ${iso(k.day)}، وفي الشهر ${iso(th(k.month, ' '))}. هذا الصباح، تُظهر لوحة القيادة: عدد القراءات المتأخرة ${iso(k.late)}، وعدد القراءات خارج المجال مع إجرائها المكتوب ${iso(k.out)}. وعلى الورق: ${mem} هذه الأعداد مخترَعة للرسم: ليست قياساً ولا قيماً تُتَّبع.` },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Cuisine · Algérie · 2027', title: ['Logiciel HACCP :', 'la tablette remplace le classeur'], titleSize: 56, subtitle: ['Relevés, réception, nettoyage, étiquettes et trace du lot,', 'et comment l’application est construite'], chips: ['Relevés de température', 'Nettoyage par zone', 'Trace du lot'] },
    moments: {
      title: 'Une journée, six moments, un seul écran', ts: 44,
      alt: 'En haut, une ligne du temps de la journée avec six moments, chacun dessiné : la réception (un camion), le stockage (un frigo), la cuisson (une marmite sur le feu), le refroidissement (un flocon), le service (une assiette sous cloche) et le nettoyage (un seau). Le moment choisi s’allume et un trait montre la journée déjà passée. En dessous, une tablette de cuisine : une barre avec le moment et le compte de la personne, une mention « sans réseau, gardé sur la tablette », trois champs que l’application demande à ce moment, et un grand bouton Enregistrer. Réception : fournisseur choisi dans la liste, température à l’arrivée par sonde ou clavier, date limite et lot avec la photo de l’étiquette. Stockage : l’appareil, la température comparée à la plage du plan, l’heure et le nom notés seuls. Cuisson : produit et lot repris de la réception, valeur à cœur par sonde, action à écrire si hors plage. Refroidissement : l’heure du début, le rappel de la mesure suivante à l’heure du plan, la valeur et l’heure de fin. Service : bain-marie ou vitrine, température, étiquettes du jour vérifiées. Nettoyage : la zone, les tâches du moment cochées une à une, le nom et l’heure. En bas, ce que l’application garde à ce moment. Exemple construit : aucune plage, aucune heure et aucune fréquence ne sont données ; ce sont celles du plan de l’établissement.',
      header: 'Ce que l’application demande, moment par moment · exemple construit',
      lead: ['Réception : le livreur attend ; trois champs, une photo, et c’est fini.', 'Stockage : le tour des frigos et des congélateurs, appareil par appareil.', 'Cuisson : la sonde dans le produit, et la valeur arrive seule.', 'Refroidissement : un minuteur par bac, et le rappel de la mesure suivante.', 'Service : les bains-marie, les vitrines, et les étiquettes du jour.', 'Nettoyage : la zone, ses tâches du moment, et le nom de qui les fait.'],
      stations: ['Réception', 'Stockage', 'Cuisson', 'Refroidir', 'Service', 'Nettoyage'],
      account: 'Compte : personne A',
      offline: 'Sans réseau · gardé sur la tablette',
      rows: [
        [['Fournisseur', 'choisi dans la liste'], ['Température à l’arrivée', 'sonde ou clavier'], ['Date limite et lot', 'photo de l’étiquette']],
        [['Appareil', 'frigo 2, dans l’ordre'], ['Température', 'comparée à la plage'], ['Heure et nom', 'notés seuls']],
        [['Produit et lot', 'repris de la réception'], ['Valeur à cœur', 'sonde à piquer'], ['Hors plage ?', 'action à écrire']],
        [['Début', 'heure notée seule'], ['Mesure suivante', 'rappel à l’heure du plan'], ['Fin', 'valeur et heure']],
        [['Bain-marie, vitrine', 'choisi dans la liste'], ['Température', 'sonde ou clavier'], ['Étiquettes du jour', 'vérifiées, scannées']],
        [['Zone', 'plonge, chambre froide…'], ['Tâches du moment', 'cochées une à une'], ['Fait par', 'nom et heure']],
      ],
      button: 'Enregistrer',
      keepLabel: 'Ce que l’application garde, à ce moment',
      keep: [
        'Le fournisseur, la valeur à l’arrivée, la date limite, la photo de l’étiquette, et un lot interne qui suit le produit.',
        'La valeur de chaque appareil, son heure et le nom de la personne. Un relevé manquant passe en retard.',
        'Le produit, son lot, la valeur à cœur, l’heure, la personne, et l’action si la valeur sort de la plage du plan.',
        'L’heure du début, chaque mesure au moment fixé par le plan, et la fin. Un bac oublié fait sonner la tablette.',
        'La valeur de chaque bain-marie ou vitrine, et les étiquettes vérifiées. Un produit jeté se note avec la raison.',
        'Chaque tâche cochée, zone par zone, avec un nom et une heure. Une tâche non faite reste visible.',
      ],
      line1: 'Au bon moment, seulement ce qui est à noter maintenant.', note: 'Exemple construit : plages, heures et fréquences viennent du plan.',
    },
    garde: {
      title: 'Un relevé hors plage, et ce qui se passe ensuite', ts: 44,
      alt: 'À gauche, le frigo 2 avec une jauge sur la porte : une bande verte sans chiffre, la plage que le plan de l’établissement fixe pour ce frigo, et une aiguille sortie de la bande, dans la zone rouge. Au-dessus, une icône de réseau barrée : le réseau est coupé dans la cuisine. À droite, cinq garde-fous, chacun avec un interrupteur : la sonde (la valeur vient de la sonde, sinon elle est tapée), le mode hors ligne (le relevé est gardé sur la tablette, sinon il part sur papier), l’action corrective (le relevé attend ce qui a été fait, sinon rien ne le demande), les heures verrouillées (heure et valeur figées, sinon modifiables sans trace) et l’alerte au responsable (il est prévenu, sinon personne d’autre ne le sait). En bas, le chemin du relevé en six étapes : le frigo hors plage, la lecture (sonde ou clavier), la tablette (en file ou papier), l’action (écrite ou aucune), le registre (figé ou modifiable), le responsable (prévenu ou pas). Chaque garde-fou allumé relie son étape d’un trait continu ; éteint, le lien est coupé. Au départ, le mode hors ligne, l’action corrective et les heures verrouillées sont allumés. Exemple construit : aucune valeur de température n’est donnée.',
      header: 'Cinq garde-fous, allumés ou non · exemple construit',
      lead: 'Frigo 2, relevé du matin : hors de la plage du plan, réseau coupé.',
      fridge: 'Frigo 2', band: 'plage du plan', noNet: 'réseau coupé',
      names: ['Sonde', 'Mode hors ligne', 'Action corrective', 'Heures verrouillées', 'Alerte au responsable'],
      onLine: ['La valeur vient de la sonde, sans saisie.', 'Gardé sur la tablette, envoyé plus tard.', 'Le relevé attend ce qui a été fait.', 'Heure figée ; toute correction se voit.', 'Le responsable reçoit une alerte.'],
      offLine: ['La valeur est tapée à la main.', '« Pas de connexion » : relevé sur papier.', 'Rien ne demande ce qui a été fait.', 'Heure et valeur modifiables sans trace.', 'Personne d’autre ne le sait.'],
      chain: ['Frigo 2', 'Lecture', 'Tablette', 'Action', 'Registre', 'Responsable'],
      out: 'hors plage',
      chainOn: ['sonde', 'en file', 'écrite', 'figé', 'prévenu'],
      chainOff: ['clavier', 'papier', 'aucune', 'modifiable', 'ne sait pas'],
      line1: 'Un relevé rouge ne vaut que par ce qui le suit.', note: 'Exemple construit : la plage vient du plan, aucune valeur ici.',
    },
    sites: {
      title: 'Plusieurs sites, un seul tableau de bord', ts: 44,
      alt: 'À gauche, « sur papier » : de un à six sites, chacun dessiné comme un petit bâtiment avec son classeur de relevés, reliés par une route en pointillés que le responsable doit parcourir pour les lire. À droite, « sur le tableau de bord » : un écran avec une tuile par site, et dans chaque tuile cinq pastilles, une par appareil froid ; vert pour un relevé à jour, jaune pour un relevé en retard, rouge pour un relevé hors plage dont l’action est écrite. En bas, trois compteurs : les relevés par jour, les relevés sur un mois et ce qu’il faut regarder ce matin, puis ce que le responsable sait ce matin à cette taille. Exemple construit : 5 appareils froids par site, 2 relevés par appareil et par jour selon le plan de chaque site, un mois de 30 jours, et des retards et écarts placés pour le dessin. Avec 1 site : 10 relevés par jour, 300 sur le mois. Avec 3 sites : 30 et 900. Avec 6 sites : 60 et 1 800. Ce ne sont ni des mesures, ni des valeurs à suivre.',
      header: 'Un classeur par site, ou un écran pour tous · exemple construit',
      lead: (v) => `${v} site${pl(v, '', 's')} · ${v * 5} appareils froids · ${v * 10} relevés par jour`,
      paperTitle: 'Sur papier', boardTitle: 'Sur le tableau de bord',
      site: (n) => `Site ${n}`,
      legend: ['à jour', 'en retard', 'hors plage, action écrite'],
      kinds: ['relevés par jour', 'relevés sur le mois', 'à regarder ce matin'],
      memLabel: 'Ce que le responsable sait ce matin, avec le papier',
      mems: [
        'Un site : le responsable passe devant le classeur chaque jour, et le lit s’il en a le temps.',
        'Deux sites : le classeur de l’autre site se lit quand on y va. Un retard d’hier s’y voit trop tard.',
        'Trois sites : les classeurs se lisent une fois par semaine, au mieux. Le retard d’un site reste caché.',
        'Quatre sites : un relevé hors plage dort dans un classeur, avec ou sans son action. Personne ne le sait.',
        'Cinq sites : comparer les sites veut dire rassembler cinq classeurs et les lire page par page.',
        'Six sites : ensemble, les classeurs ne disent plus rien. L’écran, lui, dit ce matin quoi regarder et où.',
      ],
      line1: 'Les classeurs restent sur chaque site. L’écran les rassemble.', note: 'Exemple construit : nombres inventés pour le dessin.',
    },
    etiquette: {
      title: 'Une étiquette datée par la règle du plan', ts: 44,
      alt: 'À gauche, la fiche de règle de l’établissement pour un produit : sauce maison, durée une fois préparée « N jours », N étant écrit dans le plan de l’établissement. Au milieu, une tablette avec le produit choisi et un grand bouton Imprimer. À droite, une petite imprimante d’étiquettes d’où sort une étiquette : Sauce maison, préparée le jour J à 10:40, par la personne A, à consommer avant J + N à 10:40, lot R-0412, avec un code à barres. Plus bas, un pot qui porte l’étiquette. En bas, trois phrases : la date limite vient de la règle du plan, le code relie le pot au lot reçu, et quand le plan change les nouvelles étiquettes suivent la nouvelle règle. Exemple construit : J est le jour de la préparation, N la durée que le plan donne à ce produit ; aucune durée n’est donnée ici.',
      header: 'Produit ouvert ou préparé · exemple construit',
      lead: 'La personne touche le produit ; la date limite vient du plan.',
      ruleTitle: 'Règle de l’établissement',
      rule: ['Produit : sauce maison', 'Durée une fois préparée :', 'N jours', 'N : écrit dans votre plan'],
      screen: 'Sauce maison', button: 'Imprimer',
      label: ['Sauce maison', 'Préparée : J · 10:40', 'Par : personne A', 'À consommer avant :', 'J + N · 10:40', 'Lot R-0412'],
      notes: [
        'La date limite vient de la règle du plan, pas d’un calcul de tête.',
        'Le code de l’étiquette relie le pot au lot reçu et à la préparation.',
        'Le plan change ? Les nouvelles étiquettes suivent la nouvelle règle.',
      ],
      line1: 'Un toucher, une étiquette, une date qui ne s’invente pas.', note: 'Exemple construit : N est la durée de votre plan.',
    },
    trace: {
      title: 'Un lot, de la livraison à l’assiette', ts: 44,
      alt: 'Six cartes reliées en serpentin, qui s’allument l’une après l’autre : la livraison (fournisseur B, température et photo), la chambre froide (frigo 2, relevés du jour), la préparation (ouvert à 10:40, étiquette imprimée), la cuisson (valeur à cœur, heure et personne), le refroidissement (début et fin, valeurs notées) et le service (service du midi, plat du jour). Une flèche remonte du service à la livraison. En bas, un document PDF, le dossier du lot R-0412, et trois phrases : une recherche par lot donne tout le chemin, depuis un plat on remonte à la livraison, et le même dossier sort par jour, par appareil ou par site. Exemple construit : le lot, le fournisseur et les heures sont inventés.',
      header: 'La trace qui se construit en route · exemple construit',
      lead: 'Lot R-0412 : chaque étape ajoute une ligne, sans rien recopier.',
      stations: [
        ['Livraison', 'Fournisseur B', 'température, photo'],
        ['Chambre froide', 'Frigo 2', 'relevés du jour'],
        ['Préparation', 'Ouvert à 10:40', 'étiquette imprimée'],
        ['Cuisson', 'Valeur à cœur', 'heure et personne'],
        ['Refroidissement', 'Début et fin', 'valeurs notées'],
        ['Service', 'Service du midi', 'plat du jour'],
      ],
      back: 'remonter',
      pdfTitle: 'Dossier du lot R-0412 · PDF',
      pdf: [
        'Une recherche par lot donne tout le chemin.',
        'Depuis un plat, on remonte à la livraison.',
        'Le même dossier sort par jour, appareil ou site.',
      ],
      line1: 'Rien n’est recopié : chaque étape reprend le lot.', note: 'Exemple construit : lot, fournisseur et heures inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Kitchen · Algeria · 2027', title: ['HACCP software:', 'the tablet replaces the binder'], titleSize: 56, subtitle: ['Readings, deliveries, cleaning, labels and batch trace,', 'and how the app is built'], chips: ['Temperature readings', 'Cleaning by zone', 'Batch trace'] },
    moments: {
      title: 'One day, six moments, one screen', ts: 44,
      alt: 'At the top, a timeline of the day with six moments, each drawn: delivery (a truck), storage (a fridge), cooking (a pot on the flame), cooling (a snowflake), service (a plate under a cloche) and cleaning (a bucket). The chosen moment lights up and a line shows the part of the day already gone. Below, a kitchen tablet: a bar with the moment and the person’s account, a note “no network, kept on the tablet”, three fields the app asks for at that moment, and a large Save button. Delivery: supplier picked from the list, temperature on arrival by probe or keypad, use-by date and batch with a photo of the label. Storage: the unit, the temperature checked against the plan’s range, time and name recorded by the app. Cooking: product and batch from the delivery, core value by probe, an action to write if out of range. Cooling: start time, a reminder of the next reading at the plan’s time, end value and time. Service: bain-marie or display, temperature, today’s labels checked. Cleaning: the zone, the tasks for now ticked one by one, name and time. At the bottom, what the app keeps at that moment. Constructed example: no range, time or frequency is given; they are those of the establishment’s plan.',
      header: 'What the app asks for, moment by moment · constructed example',
      lead: ['Delivery: the driver is waiting; three fields, one photo, done.', 'Storage: the round of fridges and freezers, unit by unit.', 'Cooking: the probe in the food, and the value arrives by itself.', 'Cooling: one timer per tray, and a reminder of the next reading.', 'Service: the bains-marie, the displays, and today’s labels.', 'Cleaning: the zone, its tasks for now, and the name of who does them.'],
      stations: ['Delivery', 'Storage', 'Cooking', 'Cooling', 'Service', 'Cleaning'],
      account: 'Account: person A',
      offline: 'No network · kept on the tablet',
      rows: [
        [['Supplier', 'picked from the list'], ['Temperature on arrival', 'probe or keypad'], ['Use-by date and batch', 'photo of the label']],
        [['Unit', 'fridge 2, in order'], ['Temperature', 'checked against range'], ['Time and name', 'recorded by the app']],
        [['Product and batch', 'from the delivery'], ['Core value', 'probe inserted'], ['Out of range?', 'action to write']],
        [['Start', 'time recorded'], ['Next reading', 'reminder at plan time'], ['End', 'value and time']],
        [['Bain-marie, display', 'picked from the list'], ['Temperature', 'probe or keypad'], ['Today’s labels', 'checked, scanned']],
        [['Zone', 'dish area, cold room…'], ['Tasks for now', 'ticked one by one'], ['Done by', 'name and time']],
      ],
      button: 'Save',
      keepLabel: 'What the app keeps, at this moment',
      keep: [
        'The supplier, the value on arrival, the use-by date, the label photo, and an internal batch that follows the product.',
        'The value of each unit, its time and the person’s name. A missing reading shows as late.',
        'The product, its batch, the core value, the time, the person, and the action if the value leaves the plan’s range.',
        'The start time, each reading at the moment set by the plan, and the end. A forgotten tray makes the tablet ring.',
        'The value of each bain-marie or display, and the labels checked. A product thrown away is noted with the reason.',
        'Each task ticked, zone by zone, with a name and a time. A task not done stays visible.',
      ],
      line1: 'At the right moment, only what needs noting now.', note: 'Constructed example: ranges, times and frequencies come from the plan.',
    },
    garde: {
      title: 'An out-of-range reading, and what happens next', ts: 44,
      alt: 'On the left, fridge 2 with a gauge on its door: a green band with no figures, the range the establishment’s plan sets for this fridge, and a needle out of the band, in the red zone. Above it, a crossed-out network icon: the network is down in the kitchen. On the right, five safeguards, each with a switch: the probe (the value comes from the probe, otherwise it is typed), offline mode (the reading is kept on the tablet, otherwise it goes on paper), corrective action (the reading waits for what was done, otherwise nothing asks), locked times (time and value fixed, otherwise editable with no trace) and the alert to the manager (warned, otherwise nobody else knows). At the bottom, the path of the reading in six steps: the fridge out of range, the reading (probe or keypad), the tablet (queued or paper), the action (written or none), the record (locked or editable), the manager (warned or not). Each safeguard that is on links its step with a solid line; off, the link is cut. At the start, offline mode, corrective action and locked times are on. Constructed example: no temperature value is given.',
      header: 'Five safeguards, on or off · constructed example',
      lead: 'Fridge 2, morning reading: outside the plan’s range, network down.',
      fridge: 'Fridge 2', band: 'plan’s range', noNet: 'network down',
      names: ['Probe', 'Offline mode', 'Corrective action', 'Locked times', 'Alert to the manager'],
      onLine: ['The value comes from the probe, untyped.', 'Kept on the tablet, sent later.', 'The reading waits for what was done.', 'Time locked; any correction shows.', 'The manager gets an alert.'],
      offLine: ['The value is typed by hand.', '“No connection”: reading on paper.', 'Nothing asks what was done.', 'Time and value editable, no trace.', 'Nobody else knows.'],
      chain: ['Fridge 2', 'Reading', 'Tablet', 'Action', 'Record', 'Manager'],
      out: 'out of range',
      chainOn: ['probe', 'queued', 'written', 'locked', 'warned'],
      chainOff: ['keypad', 'paper', 'none', 'editable', 'unaware'],
      line1: 'A red reading is only worth what follows it.', note: 'Constructed example: the range comes from the plan, no value here.',
    },
    sites: {
      title: 'Several sites, one dashboard', ts: 44,
      alt: 'On the left, “on paper”: from one to six sites, each drawn as a small building with its binder of readings, linked by a dotted road the manager must travel to read them. On the right, “on the dashboard”: a screen with one tile per site, and in each tile five dots, one per cold unit; green for a reading up to date, yellow for a late reading, red for an out-of-range reading whose action is written. At the bottom, three counters: readings per day, readings over a month and what to look at this morning, then what the manager knows this morning at that size. Constructed example: 5 cold units per site, 2 readings per unit per day according to each site’s plan, a 30-day month, and delays and gaps placed for the drawing. With 1 site: 10 readings a day, 300 over the month. With 3 sites: 30 and 900. With 6 sites: 60 and 1,800. These are neither measurements nor values to follow.',
      header: 'One binder per site, or one screen for all · constructed example',
      lead: (v) => `${v} site${pl(v, '', 's')} · ${v * 5} cold units · ${v * 10} readings a day`,
      paperTitle: 'On paper', boardTitle: 'On the dashboard',
      site: (n) => `Site ${n}`,
      legend: ['up to date', 'late', 'out of range, action written'],
      kinds: ['readings a day', 'readings a month', 'to look at today'],
      memLabel: 'What the manager knows this morning, with paper',
      mems: [
        'One site: the manager walks past the binder every day, and reads it when there is time.',
        'Two sites: the other site’s binder is read when someone goes there. Yesterday’s delay shows too late.',
        'Three sites: the binders are read once a week at best. One site’s delay stays hidden.',
        'Four sites: an out-of-range reading sleeps in a binder, with or without its action. Nobody knows.',
        'Five sites: comparing sites means gathering five binders and reading them page by page.',
        'Six sites: together, the binders say nothing. The screen says this morning what to look at, and where.',
      ],
      line1: 'The binders stay on each site. The screen brings them together.', note: 'Constructed example: numbers invented for the drawing.',
    },
    etiquette: {
      title: 'A label dated by the plan’s rule', ts: 44,
      alt: 'On the left, the establishment’s rule card for one product: house sauce, shelf life once made “N days”, N being written in the establishment’s plan. In the middle, a tablet with the product chosen and a large Print button. On the right, a small label printer with a label coming out: House sauce, made on day D at 10:40, by person A, use by D + N at 10:40, batch R-0412, with a barcode. Lower down, a jar carrying the label. At the bottom, three sentences: the use-by date comes from the plan’s rule, the code links the jar to the batch received, and when the plan changes new labels follow the new rule. Constructed example: D is the day the product is made, N the duration the plan gives this product; no duration is given here.',
      header: 'Product opened or prepared · constructed example',
      lead: 'The person taps the product; the use-by date comes from the plan.',
      ruleTitle: 'Establishment’s rule',
      rule: ['Product: house sauce', 'Shelf life once made:', 'N days', 'N: written in your plan'],
      screen: 'House sauce', button: 'Print',
      label: ['House sauce', 'Made: D · 10:40', 'By: person A', 'Use by:', 'D + N · 10:40', 'Batch R-0412'],
      notes: [
        'The use-by date comes from the plan’s rule, not mental arithmetic.',
        'The label’s code links the jar to the batch received and to the prep.',
        'When the plan changes, new labels follow the new rule.',
      ],
      line1: 'One tap, one label, a date nobody makes up.', note: 'Constructed example: N is your plan’s duration.',
    },
    trace: {
      title: 'One batch, from delivery to the plate', ts: 44,
      alt: 'Six cards linked in a snake, lighting up one after another: delivery (supplier B, temperature and photo), cold room (fridge 2, today’s readings), preparation (opened at 10:40, label printed), cooking (core value, time and person), cooling (start and end, values noted) and service (lunch service, dish of the day). An arrow goes back from service to delivery. At the bottom, a PDF document, the file of batch R-0412, and three sentences: a search by batch gives the whole path, from a dish you go back to the delivery, and the same file comes out by day, by unit or by site. Constructed example: the batch, the supplier and the times are invented.',
      header: 'The trace that builds itself on the way · constructed example',
      lead: 'Batch R-0412: each step adds a line, with nothing copied out.',
      stations: [
        ['Delivery', 'Supplier B', 'temperature, photo'],
        ['Cold room', 'Fridge 2', 'today’s readings'],
        ['Preparation', 'Opened at 10:40', 'label printed'],
        ['Cooking', 'Core value', 'time and person'],
        ['Cooling', 'Start and end', 'values noted'],
        ['Service', 'Lunch service', 'dish of the day'],
      ],
      back: 'trace back',
      pdfTitle: 'File of batch R-0412 · PDF',
      pdf: [
        'A search by batch gives the whole path.',
        'From a dish, you go back to the delivery.',
        'The same file comes out by day, unit or site.',
      ],
      line1: 'Nothing is copied out: each step takes up the batch.', note: 'Constructed example: batch, supplier and times invented.',
    },
  },
  ar: {
    cover: { eyebrow: `المطبخ · الجزائر · ${iso(2027)}`, title: [`برنامج ${iso('HACCP')}:`, 'اللوحة تعوّض السجلّ الورقي'], titleSize: 54, subtitle: ['القراءات، والاستلام، والتنظيف، والملصقات، وأثر الدفعة،', 'وكيف يُبنى التطبيق'], chips: ['قراءات الحرارة', 'التنظيف حسب المنطقة', 'أثر الدفعة'] },
    moments: {
      title: 'يوم واحد، ستة أوقات، شاشة واحدة', ts: 44,
      alt: 'في الأعلى، خط زمني لليوم فيه ستة أوقات، كل واحد مرسوم: الاستلام (شاحنة)، والتخزين (ثلاجة)، والطهي (قدر على النار)، والتبريد (ندفة ثلج)، والتقديم (طبق تحت غطاء)، والتنظيف (دلو). الوقت المختار يضيء، وخطّ يُظهر ما مضى من اليوم. وتحته، لوحة رقمية للمطبخ: شريط فيه الوقت وحساب الشخص، وعبارة «دون شبكة، محفوظ على اللوحة»، وثلاث خانات يطلبها التطبيق في هذا الوقت، وزرّ كبير «حفظ». الاستلام: المورّد يُختار من القائمة، والحرارة عند الوصول بالمسبار أو بلوحة الأرقام، وتاريخ الصلاحية والدفعة مع صورة الملصق. التخزين: الجهاز، والحرارة مقارَنة بمجال المخطط، والساعة والاسم يسجّلهما التطبيق. الطهي: المنتَج والدفعة من الاستلام، والحرارة في القلب بالمسبار، وإجراء يُكتب إن كانت خارج المجال. التبريد: ساعة البداية، وتذكير بالقياس التالي في وقت المخطط، وقيمة النهاية وساعتها. التقديم: الحمّام المائي أو الواجهة، والحرارة، وملصقات اليوم مراجَعة. التنظيف: المنطقة، ومهام هذا الوقت يُؤشَّر عليها واحدة واحدة، والاسم والساعة. وفي الأسفل، ما يحفظه التطبيق في هذا الوقت. مثال مركّب: لا يُعطى أي مجال ولا ساعة ولا تواتر؛ فهي التي يحدّدها مخطط المؤسسة.',
      header: 'ما يطلبه التطبيق، وقتاً بوقت · مثال مركّب',
      lead: ['الاستلام: السائق ينتظر؛ ثلاث خانات، وصورة واحدة، وانتهى.', 'التخزين: جولة الثلاجات والمجمّدات، جهازاً بجهاز.', 'الطهي: المسبار في المنتَج، والقيمة تصل وحدها.', 'التبريد: مؤقّت لكل صينية، وتذكير بالقياس التالي.', 'التقديم: الحمّامات المائية، والواجهات، وملصقات اليوم.', 'التنظيف: المنطقة، ومهامها في هذا الوقت، واسم من ينجزها.'],
      stations: ['الاستلام', 'التخزين', 'الطهي', 'التبريد', 'التقديم', 'التنظيف'],
      account: 'الحساب: الشخص أ',
      offline: 'دون شبكة · محفوظ على اللوحة',
      rows: [
        [['المورّد', 'يُختار من القائمة'], ['الحرارة عند الوصول', 'مسبار أو لوحة أرقام'], ['الصلاحية والدفعة', 'صورة الملصق']],
        [['الجهاز', `الثلاجة ${iso(2)}، بالترتيب`], ['الحرارة', 'تُقارَن بمجال المخطط'], ['الساعة والاسم', 'يسجّلهما التطبيق']],
        [['المنتَج والدفعة', 'من الاستلام'], ['الحرارة في القلب', 'مسبار يُغرَز'], ['خارج المجال؟', 'إجراء يُكتب']],
        [['البداية', 'الساعة تُسجَّل وحدها'], ['القياس التالي', 'تذكير في وقت المخطط'], ['النهاية', 'القيمة والساعة']],
        [['حمّام مائي، واجهة', 'يُختار من القائمة'], ['الحرارة', 'مسبار أو لوحة أرقام'], ['ملصقات اليوم', 'مراجَعة وممسوحة']],
        [['المنطقة', 'المغسل، غرفة التبريد…'], ['مهام هذا الوقت', 'واحدة بعد واحدة'], ['أنجزها', 'الاسم والساعة']],
      ],
      button: 'حفظ',
      keepLabel: 'ما يحفظه التطبيق، في هذا الوقت',
      keep: [
        'المورّد، والقيمة عند الوصول، وتاريخ الصلاحية، وصورة الملصق، ودفعة داخلية تتبع المنتَج.',
        'قيمة كل جهاز، وساعتها، واسم الشخص. والقراءة الناقصة تظهر متأخرة.',
        'المنتَج، ودفعته، والحرارة في القلب، والساعة، والشخص، والإجراء إن خرجت القيمة من مجال المخطط.',
        'ساعة البداية، وكل قياس في الوقت الذي يحدّده المخطط، والنهاية. والصينية المنسية تجعل اللوحة ترنّ.',
        'قيمة كل حمّام مائي أو واجهة، والملصقات المراجَعة. والمنتَج الذي يُرمى يُسجَّل مع السبب.',
        'كل مهمة مؤشَّر عليها، منطقة بمنطقة، مع اسم وساعة. والمهمة غير المنجَزة تبقى ظاهرة.',
      ],
      line1: 'في الوقت المناسب، فقط ما يجب تسجيله الآن.', note: 'مثال مركّب: المجالات والساعات والتواتر من المخطط.',
    },
    garde: {
      title: 'قراءة خارج المجال، وما يحدث بعدها', ts: 44,
      alt: `على اليمين، الثلاجة ${iso(2)} وعلى بابها مؤشّر: شريط أخضر دون أرقام، هو المجال الذي يحدّده مخطط المؤسسة لهذه الثلاجة، وإبرة خرجت من الشريط إلى المنطقة الحمراء. وفوقها رمز شبكة مشطوب: الشبكة مقطوعة في المطبخ. وعلى اليسار، خمس ضمانات، لكل واحدة مفتاح: المسبار (القيمة تأتي من المسبار، وإلا تُكتب باليد)، والعمل دون شبكة (القراءة تُحفظ على اللوحة، وإلا تذهب إلى الورق)، والإجراء التصحيحي (القراءة تنتظر ما فُعل، وإلا لا شيء يسأل)، والساعات المقفلة (الساعة والقيمة ثابتتان، وإلا تُعدَّلان دون أثر)، وتنبيه المسؤول (يُنبَّه، وإلا لا أحد غيره يعرف). وفي الأسفل، مسار القراءة في ست مراحل: الثلاجة خارج المجال، والقراءة (مسبار أو لوحة أرقام)، واللوحة (في الانتظار أو ورق)، والإجراء (مكتوب أو لا شيء)، والسجلّ (مقفل أو قابل للتعديل)، والمسؤول (منبَّه أو لا). كل ضمانة مفعَّلة تربط مرحلتها بخط متصل؛ وإن أُطفئت، انقطع الرابط. في البداية، العمل دون شبكة والإجراء التصحيحي والساعات المقفلة مفعَّلة. مثال مركّب: لا تُعطى أي قيمة حرارة.`,
      header: 'خمس ضمانات، مفعَّلة أو لا · مثال مركّب',
      lead: `الثلاجة ${iso(2)}، قراءة الصباح: خارج مجال المخطط، والشبكة مقطوعة.`,
      fridge: `الثلاجة ${iso(2)}`, band: 'مجال المخطط', noNet: 'الشبكة مقطوعة',
      names: ['المسبار', 'العمل دون شبكة', 'الإجراء التصحيحي', 'الساعات المقفلة', 'تنبيه المسؤول'],
      onLine: ['القيمة تأتي من المسبار، دون كتابة.', 'محفوظة على اللوحة، تُرسَل لاحقاً.', 'القراءة تنتظر ما فُعل.', 'الساعة مقفلة؛ وكل تصحيح يظهر.', 'المسؤول يتلقّى تنبيهاً.'],
      offLine: ['القيمة تُكتب باليد.', '«لا يوجد اتصال»: القراءة على الورق.', 'لا شيء يسأل عمّا فُعل.', 'الساعة والقيمة تُعدَّلان دون أثر.', 'لا أحد غيره يعرف.'],
      chain: [`الثلاجة ${iso(2)}`, 'القراءة', 'اللوحة', 'الإجراء', 'السجلّ', 'المسؤول'],
      out: 'خارج المجال',
      chainOn: ['مسبار', 'في الانتظار', 'مكتوب', 'مقفل', 'منبَّه'],
      chainOff: ['لوحة أرقام', 'ورق', 'لا شيء', 'قابل للتعديل', 'لا يعرف'],
      line1: 'القراءة الحمراء لا قيمة لها إلا بما يليها.', note: 'مثال مركّب: المجال من المخطط، ولا قيمة هنا.',
    },
    sites: {
      title: 'عدة مواقع، لوحة قيادة واحدة', ts: 44,
      alt: `على اليمين، «على الورق»: من موقع واحد إلى ستة، كل موقع مرسوم كمبنى صغير مع سجلّ قراءاته، تربطها طريق منقَّطة على المسؤول أن يقطعها ليقرأها. وعلى اليسار، «على لوحة القيادة»: شاشة فيها مربّع لكل موقع، وفي كل مربّع خمس نقاط، نقطة لكل جهاز تبريد؛ الأخضر لقراءة محدَّثة، والأصفر لقراءة متأخرة، والأحمر لقراءة خارج المجال مع إجرائها المكتوب. وفي الأسفل، ثلاثة عدّادات: القراءات في اليوم، والقراءات في الشهر، وما يجب النظر فيه هذا الصباح، ثم ما يعرفه المسؤول هذا الصباح عند هذا الحجم. مثال مركّب: ${iso(5)} أجهزة تبريد في كل موقع، وقراءتان لكل جهاز في اليوم حسب مخطط كل موقع، وشهر من ${iso(30)} يوماً، وتأخيرات وفوارق وُضعت للرسم. مع موقع واحد: ${iso(10)} قراءات في اليوم، و${iso(300)} في الشهر. ومع ${iso(3)} مواقع: ${iso(30)} و${iso(900)}. ومع ${iso(6)} مواقع: ${iso(60)} و${iso('1 800')}. ليست قياساً ولا قيماً تُتَّبع.`,
      header: 'سجلّ لكل موقع، أو شاشة للجميع · مثال مركّب',
      lead: (v) => `عدد المواقع: ${iso(v)} · أجهزة التبريد: ${iso(v * 5)} · القراءات في اليوم: ${iso(v * 10)}`,
      paperTitle: 'على الورق', boardTitle: 'على لوحة القيادة',
      site: (n) => `الموقع ${iso(n)}`,
      legend: ['محدَّث', 'متأخر', 'خارج المجال، الإجراء مكتوب'],
      kinds: ['قراءات في اليوم', 'قراءات في الشهر', 'للنظر هذا الصباح'],
      memLabel: 'ما يعرفه المسؤول هذا الصباح، مع الورق',
      mems: [
        'موقع واحد: يمرّ المسؤول أمام السجلّ كل يوم، ويقرؤه إن وجد الوقت.',
        'موقعان: سجلّ الموقع الآخر يُقرأ حين يذهب إليه أحد. وتأخّر الأمس يُرى متأخراً.',
        'ثلاثة مواقع: تُقرأ السجلّات مرة في الأسبوع في أحسن الأحوال. وتأخّر موقع يبقى مخفياً.',
        'أربعة مواقع: قراءة خارج المجال تنام في سجلّ، بإجرائها أو دونه. ولا أحد يعرف.',
        'خمسة مواقع: مقارنة المواقع تعني جمع خمسة سجلّات وقراءتها صفحة بصفحة.',
        'ستة مواقع: السجلّات معاً لا تقول شيئاً. أما الشاشة فتقول هذا الصباح ما يجب النظر فيه، وأين.',
      ],
      line1: 'السجلّات تبقى في كل موقع. والشاشة تجمعها.', note: 'مثال مركّب: أعداد مخترَعة للرسم.',
    },
    etiquette: {
      title: 'ملصق مؤرَّخ بقاعدة المخطط', ts: 44,
      alt: `على اليمين، بطاقة قاعدة المؤسسة لمنتَج واحد: صلصة البيت، والمدة بعد التحضير «ن أيام»، و«ن» مكتوبة في مخطط المؤسسة. وفي الوسط، لوحة رقمية عليها المنتَج المختار وزرّ كبير «طباعة». وعلى اليسار، طابعة ملصقات صغيرة يخرج منها ملصق: صلصة البيت، حُضّرت يوم «ي» على الساعة ${iso('10:40')}، من طرف الشخص أ، تُستهلك قبل «ي + ن» على الساعة ${iso('10:40')}، الدفعة ${iso('R-0412')}، مع رمز شريطي. وأسفل ذلك، علبة تحمل الملصق. وفي الأسفل، ثلاث جمل: تاريخ الاستهلاك يأتي من قاعدة المخطط، والرمز يربط العلبة بالدفعة المستلَمة، وحين يتغيّر المخطط تتبع الملصقات الجديدة القاعدة الجديدة. مثال مركّب: «ي» يوم التحضير، و«ن» المدة التي يعطيها المخطط لهذا المنتَج؛ ولا تُعطى أي مدة هنا.`,
      header: 'منتَج مفتوح أو محضَّر · مثال مركّب',
      lead: 'يلمس الشخص المنتَج؛ وتاريخ الاستهلاك يأتي من المخطط.',
      ruleTitle: 'قاعدة المؤسسة',
      rule: ['المنتَج: صلصة البيت', 'المدة بعد التحضير:', 'ن أيام', 'ن: مكتوبة في مخططكم'],
      screen: 'صلصة البيت', button: 'طباعة',
      label: ['صلصة البيت', `حُضّرت: ي · ${iso('10:40')}`, 'من طرف: الشخص أ', 'تُستهلك قبل:', `ي + ن · ${iso('10:40')}`, `الدفعة ${iso('R-0412')}`],
      notes: [
        'تاريخ الاستهلاك يأتي من قاعدة المخطط، لا من حساب في الذهن.',
        'رمز الملصق يربط العلبة بالدفعة المستلَمة وبالتحضير.',
        'حين يتغيّر المخطط، تتبع الملصقات الجديدة القاعدة الجديدة.',
      ],
      line1: 'لمسة واحدة، ملصق واحد، وتاريخ لا يُخترَع.', note: 'مثال مركّب: «ن» هي مدة مخططكم.',
    },
    trace: {
      title: 'دفعة واحدة، من الاستلام إلى الطبق', ts: 44,
      alt: `ست بطاقات مربوطة كأفعى، تضيء الواحدة بعد الأخرى: الاستلام (المورّد ب، الحرارة والصورة)، وغرفة التبريد (الثلاجة ${iso(2)}، قراءات اليوم)، والتحضير (فُتح على الساعة ${iso('10:40')}، الملصق مطبوع)، والطهي (الحرارة في القلب، الساعة والشخص)، والتبريد (البداية والنهاية، القيم مسجَّلة)، والتقديم (خدمة الغداء، طبق اليوم). وسهم يعود من التقديم إلى الاستلام. وفي الأسفل، وثيقة ${iso('PDF')}، ملف الدفعة ${iso('R-0412')}، وثلاث جمل: البحث بالدفعة يعطي المسار كله، ومن الطبق نعود إلى الاستلام، والملف نفسه يخرج حسب اليوم أو الجهاز أو الموقع. مثال مركّب: الدفعة والمورّد والساعات مخترَعة.`,
      header: 'الأثر الذي يُبنى في الطريق · مثال مركّب',
      lead: `الدفعة ${iso('R-0412')}: كل مرحلة تضيف سطراً، دون نسخ أي شيء.`,
      stations: [
        ['الاستلام', 'المورّد ب', 'الحرارة، الصورة'],
        ['غرفة التبريد', `الثلاجة ${iso(2)}`, 'قراءات اليوم'],
        ['التحضير', `فُتح ${iso('10:40')}`, 'الملصق مطبوع'],
        ['الطهي', 'الحرارة في القلب', 'الساعة والشخص'],
        ['التبريد', 'البداية والنهاية', 'القيم مسجَّلة'],
        ['التقديم', 'خدمة الغداء', 'طبق اليوم'],
      ],
      back: 'الرجوع',
      pdfTitle: `ملف الدفعة ${iso('R-0412')} · ${iso('PDF')}`,
      pdf: [
        'البحث بالدفعة يعطي المسار كله.',
        'من الطبق، نعود إلى الاستلام.',
        'الملف نفسه يخرج حسب اليوم أو الجهاز أو الموقع.',
      ],
      line1: 'لا شيء يُنسخ: كل مرحلة تأخذ الدفعة.', note: 'مثال مركّب: الدفعة والمورّد والساعات مخترَعة.',
    },
  },
};
