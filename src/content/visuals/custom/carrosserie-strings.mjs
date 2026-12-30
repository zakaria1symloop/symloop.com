// Words drawn inside the figures of carrosserie.mjs (DRAWN) and the reader controls shown above them (CONTROLS), in
// French, English and Arabic. Everything here is a constructed example about one body and paint shop: the file
// R-0214, the cars R-0201 to R-0208, the clock times, the kilometres, the damage cases, the operations, the hours per
// line, the four booth cycles a day and the twelve photos are invented for the drawings. None of them is a
// measurement, a norm, a tariff or a target. No price, no rate, no insurance rule, no law, no product and no
// estimating database is named: hours and rates are the shop's own settings entered in the tool.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);
const listFr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`);
const listEn = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const listAr = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join('، ')} و${a[a.length - 1]}`);
const hFr = (n) => `${n.toFixed(1).replace('.', ',')} h`;
const hEn = (n) => `${n.toFixed(1)} h`;
const hAr = (n) => `${iso(n.toFixed(1))} سا`;

// one estimate line in words, for the readout
const lineSay = (w, h, [op, item, hours, origin]) => {
  const sep = w.sep || ', ';
  const part = origin ? `${sep}${w.part ? w.part(w.origins[origin]) : `${w.partWord} ${w.origins[origin]}`}` : '';
  return hours == null ? w.mix : `${lc(w.items[item])} (${lc(w.ops[op])}${sep}${h(hours)}${part})`;
};

export const CONTROLS = {
  fr: {
    reception: { label: 'Zones photographiées', options: ['Avant', 'Arrière', 'Gauche', 'Droite', 'Toit', 'Intérieur', 'Tableau de bord'],
      zones: ['l’avant', 'l’arrière', 'le côté gauche', 'le côté droit', 'le toit', 'l’intérieur', 'le tableau de bord (kilomètres et carburant)'],
      say(st, keys) {
        const on = keys.filter((k) => st[k]); const off = keys.filter((k) => !st[k]); const n = on.length;
        const a = `${n ? `${n} zone${pl(n, '', 's')} sur 7 photographiée${pl(n, '', 's')}` : 'Aucune zone photographiée'} à la réception.`;
        const b = off.length ? ` Sans photo : ${listFr(off.map((k) => this.zones[keys.indexOf(k)]))}. Si un dommage y apparaît au retrait, rien ne montre qu’il était déjà là à l’arrivée.` : ' Toutes les zones ont leur photo : un dommage contesté au retrait se compare à la photo d’entrée.';
        const d = st.droite ? ' La rayure contestée à droite : la photo de 09:14 la montre à l’arrivée.' : ' La rayure contestée à droite : aucune photo ne la montre.';
        return `${a}${b}${d} Exemple construit : le dossier R-0214, les heures et les zones sont inventés ; la liste des zones à photographier est un réglage de l’atelier.`;
      } },
    chiffrage: { label: 'Cas de dommage', options: ['Pare-choc rayé', 'Portière enfoncée', 'Choc avant'],
      ops: { remplacer: 'Remplacer', reparer: 'Réparer', peindre: 'Peindre', demonter: 'Démonter et remonter', produits: 'Produits' },
      items: { pcAr: 'Pare-choc arrière', garniture: 'Garniture et poignée', porte: 'Portière avant droite', aile: 'Aile avant droite en raccord', pcAv: 'Pare-choc avant', calandre: 'Calandre', phare: 'Phare avant droit', absorbeur: 'Absorbeur de choc', traverse: 'Traverse avant', peinture: 'Produits de peinture' },
      origins: { adaptable: 'adaptable', origine: 'd’origine', occasion: 'd’occasion' }, partWord: 'pièce', mix: 'produits de peinture (quantité notée au mélange)',
      names: ['Pare-choc arrière rayé', 'Portière avant enfoncée', 'Choc avant, plus profond après démontage'],
      say(i, key, lines, supp, k) {
        const w = this; const all = [...lines, ...supp];
        let s = `${w.names[i]}. Le devis compte ${all.length} lignes : ${all.map((l) => lineSay(w, hFr, l)).join(' ; ')}. Total : ${hFr(k.tol)} de tôlerie et de montage, ${hFr(k.pei)} de peinture, ${k.parts ? `${k.parts} pièce${pl(k.parts, '', 's')} à commander` : 'aucune pièce à commander'}.`;
        if (supp.length) s += ` Les ${supp.length} dernières lignes forment le supplément v2, ajouté après démontage avec trois photos ; la voiture reste à « accord attendu » jusqu’à ce que le client accepte.`;
        return `${s} Exemple construit : opérations et temps inventés ; les temps et les taux sont des réglages de l’atelier, le logiciel n’invente aucun tarif.`;
      } },
    cabine: { label: 'Voitures prêtes pour la peinture', format: (v) => `${v} voiture${pl(v, '', 's')}`,
      say: (v, k, mem) => `${v} voiture${pl(v, '', 's')} prête${pl(v, '', 's')} pour la peinture aujourd’hui, pièces reçues et tôlerie finie, pour 4 passages de cabine (exemple construit) : ${k.today} passe${pl(k.today, '', 'nt')} aujourd’hui, ${k.tomorrow ? `${k.tomorrow} attend${pl(k.tomorrow, '', 'ent')} demain` : 'aucune n’attend demain'}, ${k.free ? `${k.free} passage${pl(k.free, '', 's')} reste${pl(k.free, '', 'nt')} libre${pl(k.free, '', 's')}` : 'aucun passage ne reste libre'}. ${mem} Le nombre de passages et la durée de séchage sont des réglages de l’atelier ; ces nombres sont inventés pour le dessin.` },
  },
  en: {
    reception: { label: 'Zones photographed', options: ['Front', 'Rear', 'Left', 'Right', 'Roof', 'Interior', 'Dashboard'],
      zones: ['the front', 'the rear', 'the left side', 'the right side', 'the roof', 'the interior', 'the dashboard (kilometres and fuel)'],
      say(st, keys) {
        const on = keys.filter((k) => st[k]); const off = keys.filter((k) => !st[k]); const n = on.length;
        const a = `${n ? `${n} zone${pl(n, '', 's')} out of 7 photographed` : 'No zone photographed'} at reception.`;
        const b = off.length ? ` No photo of ${listEn(off.map((k) => this.zones[keys.indexOf(k)]))}. If damage shows up there at pickup, nothing proves it was already there on arrival.` : ' Every zone has its photo: damage disputed at pickup is compared with the arrival photo.';
        const d = st.droite ? ' The disputed scratch on the right: the 09:14 photo shows it on arrival.' : ' The disputed scratch on the right: no photo shows it.';
        return `${a}${b}${d} Constructed example: file R-0214, the times and the zones are invented; the list of zones to photograph is a shop setting.`;
      } },
    chiffrage: { label: 'Damage case', options: ['Scuffed bumper', 'Dented door', 'Front impact'],
      ops: { remplacer: 'Replace', reparer: 'Repair', peindre: 'Paint', demonter: 'Remove and refit', produits: 'Materials' },
      items: { pcAr: 'Rear bumper', garniture: 'Door trim and handle', porte: 'Front right door', aile: 'Front right wing, blended', pcAv: 'Front bumper', calandre: 'Grille', phare: 'Front right headlamp', absorbeur: 'Impact absorber', traverse: 'Front crossmember', peinture: 'Paint materials' },
      origins: { adaptable: 'aftermarket', origine: 'OEM', occasion: 'used' }, part: (o) => `${o} part`, mix: 'paint materials (quantity recorded at mixing)',
      names: ['Scuffed rear bumper', 'Dented front door', 'Front impact, deeper after dismantling'],
      say(i, key, lines, supp, k) {
        const w = this; const all = [...lines, ...supp];
        let s = `${w.names[i]}. The estimate has ${all.length} lines: ${all.map((l) => lineSay(w, hEn, l)).join('; ')}. Total: ${hEn(k.tol)} of bodywork and fitting, ${hEn(k.pei)} of paint, ${k.parts ? `${k.parts} part${pl(k.parts, '', 's')} to order` : 'no part to order'}.`;
        if (supp.length) s += ` The last ${supp.length} lines form supplement v2, added after dismantling with three photos; the car stays at “approval awaited” until the customer accepts.`;
        return `${s} Constructed example: operations and hours invented; hours and rates are the shop’s settings, and the software invents no tariff.`;
      } },
    cabine: { label: 'Cars ready for paint', format: (v) => `${v} car${pl(v, '', 's')}`,
      say: (v, k, mem) => `${v} car${pl(v, '', 's')} ready for paint today, parts received and bodywork finished, for 4 booth cycles (constructed example): ${k.today} go${pl(k.today, 'es', '')} through today, ${k.tomorrow ? `${k.tomorrow} wait${pl(k.tomorrow, 's', '')} until tomorrow` : 'none waits until tomorrow'}, ${k.free ? `${k.free} cycle${pl(k.free, '', 's')} stay${pl(k.free, 's', '')} free` : 'no cycle stays free'}. ${mem} The number of cycles and the drying time are shop settings; these numbers are invented for the drawing.` },
  },
  ar: {
    reception: { label: 'المناطق المصوَّرة', options: ['الأمام', 'الخلف', 'اليسار', 'اليمين', 'السقف', 'الداخل', 'لوحة العدّادات'],
      zones: ['الأمام', 'الخلف', 'الجانب الأيسر', 'الجانب الأيمن', 'السقف', 'الداخل', 'لوحة العدّادات (الكيلومترات والوقود)'],
      say(st, keys) {
        const on = keys.filter((k) => st[k]); const off = keys.filter((k) => !st[k]); const n = on.length;
        const a = `عدد المناطق المصوَّرة عند الاستقبال: ${iso(n)} من ${iso(7)}.`;
        const b = off.length ? ` دون صورة: ${listAr(off.map((k) => this.zones[keys.indexOf(k)]))}. وإن ظهر ضرر هناك عند الاستلام، فلا شيء يُثبت أنه كان موجوداً عند الوصول.` : ' لكل منطقة صورتها: والضرر المتنازَع عليه عند الاستلام يُقارَن بصورة الدخول.';
        const d = st.droite ? ` الخدش المتنازَع عليه في الجانب الأيمن: صورة الساعة ${iso('09:14')} تُظهره عند الوصول.` : ' الخدش المتنازَع عليه في الجانب الأيمن: لا صورة تُظهره.';
        return `${a}${b}${d} مثال مركّب: الملف ${iso('R-0214')} والساعات والمناطق مخترَعة؛ وقائمة المناطق التي تُصوَّر إعداد تضبطه الورشة.`;
      } },
    chiffrage: { label: 'حالة الضرر', options: ['واقٍ مخدوش', 'باب منبعج', 'صدمة أمامية'],
      ops: { remplacer: 'استبدال', reparer: 'إصلاح', peindre: 'طلاء', demonter: 'فكّ وتركيب', produits: 'مواد الطلاء' },
      items: { pcAr: 'الواقي الخلفي', garniture: 'الكسوة والمقبض', porte: 'الباب الأمامي الأيمن', aile: 'الجناح الأمامي الأيمن، طلاء تدرّج', pcAv: 'الواقي الأمامي', calandre: 'الشبكة الأمامية', phare: 'المصباح الأمامي الأيمن', absorbeur: 'ماصّ الصدمات', traverse: 'العارضة الأمامية', peinture: 'مواد الطلاء' },
      origins: { adaptable: 'بديلة', origine: 'أصلية', occasion: 'مستعملة' }, partWord: 'قطعة', sep: '، ', mix: 'مواد الطلاء (الكمية تُسجَّل عند الخلط)',
      names: ['واقٍ خلفي مخدوش', 'باب أمامي منبعج', 'صدمة أمامية، أعمق بعد الفكّ'],
      say(i, key, lines, supp, k) {
        const w = this; const all = [...lines, ...supp];
        let s = `${w.names[i]}. أسطر التقدير (${iso(all.length)}): ${all.map((l) => lineSay(w, hAr, l)).join('؛ ')}. المجموع: ${hAr(k.tol)} للهيكلة والتركيب، و${hAr(k.pei)} للطلاء، وعدد القطع التي تُطلب: ${iso(k.parts)}.`;
        if (supp.length) s += ` الأسطر الأخيرة (${iso(supp.length)}) تشكّل الملحق ${iso('v2')}، المضاف بعد الفكّ مع ثلاث صور؛ وتبقى السيارة في حالة «في انتظار الموافقة» حتى يقبل الزبون.`;
        return `${s} مثال مركّب: العمليات والساعات مخترَعة؛ والأوقات والتعريفات إعدادات تضبطها الورشة، والبرنامج لا يخترع أي تعريفة.`;
      } },
    cabine: { label: 'السيارات الجاهزة للطلاء', format: (v) => `${iso(v)} ${v > 2 && v < 11 ? 'سيارات' : 'سيارة'}`,
      say: (v, k, mem) => `عدد السيارات الجاهزة للطلاء اليوم، بقطعها المستلَمة وهيكلتها المنتهية: ${iso(v)}، مقابل ${iso(4)} دورات في غرفة الطلاء (مثال مركّب): تمرّ اليوم: ${iso(k.today)}، وتنتظر إلى الغد: ${iso(k.tomorrow)}، والدورات الفارغة: ${iso(k.free)}. ${mem} عدد الدورات ومدة التجفيف إعدادات تضبطها الورشة؛ وهذه الأعداد مخترَعة للرسم.` },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Carrosserie · Algérie · 2027', title: ['Logiciel carrosserie :', 'le dossier part des photos'], titleSize: 56, subtitle: ['Réception, devis ligne par ligne, accord, pièces,', 'cabine de peinture, suivi du client, livraison'], frame: 'Photo · 09:14', file: 'R-0214', ready: ['Voiture', 'prête'] },
    reception: {
      title: 'La réception : une photo par zone', ts: 44,
      alt: 'À gauche, une voiture vue de dessus, l’avant en haut, découpée en cinq zones : l’avant, l’arrière, le côté gauche, le côté droit et le toit ; sous la voiture, deux cases pour l’intérieur et le tableau de bord. Chaque zone cochée se colore et porte un appareil photo ; une zone non cochée reste en pointillés rouges. À droite, la fiche de réception du dossier R-0214, une ligne par zone : photo et heure (09:12 à 09:16), un éclat noté à gauche, une rayure notée à droite, deux objets notés à l’intérieur, 84 210 km et le niveau de carburant au tableau de bord ; « aucune photo » quand la zone n’est pas cochée ; et la signature du client à l’écran à 09:20. En bas, la scène du retrait : le client dit que la rayure à droite n’y était pas. Si le côté droit est photographié, la photo de 09:14 la montre à l’arrivée ; sinon, c’est parole contre parole. Au départ, l’avant, l’arrière et le côté gauche sont cochés. Exemple construit : dossier, heures, kilomètres et zones inventés.',
      header: 'Cochez les zones photographiées · exemple construit',
      lead: 'La voiture arrive : l’accueil en fait le tour avec un téléphone.',
      names: ['Avant', 'Arrière', 'Gauche', 'Droite', 'Toit', 'Intérieur', 'Tableau de bord'],
      ficheTitle: 'Fiche de réception · R-0214',
      zoneOn: ['photo · 09:12', 'photo · 09:12', 'photo · 09:13 · éclat noté', 'photo · 09:14 · rayure notée', 'photo · 09:15', 'photo · 2 objets notés', '84 210 km · carburant ¼'],
      zoneOff: ['aucune photo', 'aucune photo', 'aucune photo', 'aucune photo', 'aucune photo', 'objets non notés', 'km et carburant non notés'],
      sign: 'Signature à l’écran · 09:20',
      dispute: 'Au retrait : « cette rayure à droite n’y était pas »',
      disputeOn: 'La photo de 09:14 montre la rayure à l’arrivée : la question se règle en une image.',
      disputeOff: 'Aucune photo du côté droit : c’est la parole du client contre celle de l’accueil.',
      line1: 'Une zone sans photo est une zone qu’on ne peut plus prouver.', note: 'Exemple construit : dossier, heures, kilomètres et zones inventés.',
    },
    chiffrage: {
      title: 'Le devis, ligne par ligne', ts: 44,
      alt: 'En haut à gauche, une voiture vue de profil, avec la zone abîmée qui clignote selon le cas choisi : l’arrière du pare-choc, la portière avant, ou l’avant, avec en pointillés ce que le démontage a montré derrière. En haut à droite, la carte du devis du dossier R-0214 : la version, le nombre de pièces à commander et l’état de l’accord du client. En dessous, le tableau du devis en quatre colonnes (opération, élément, pièce, temps). Pare-choc arrière rayé : réparer le pare-choc 1,0 h, le peindre 2,0 h, produits de peinture notés au mélange. Portière avant enfoncée : démonter et remonter la garniture et la poignée 0,8 h, réparer la portière 2,5 h, la peindre 2,5 h, peindre l’aile en raccord 1,0 h, produits de peinture. Choc avant : remplacer le pare-choc avant (pièce adaptable) 0,8 h, la calandre (adaptable) 0,3 h, le phare droit (d’origine) 0,5 h, peindre le pare-choc 2,0 h, produits de peinture ; puis une bande « supplément v2 après démontage, 3 photos, accord en attente » avec l’absorbeur de choc (d’origine) 0,4 h et la traverse avant à réparer 1,5 h. En bas, trois totaux : heures de tôlerie et de montage, heures de peinture, nombre de pièces. Aucun montant n’apparaît. Exemple construit : opérations et temps inventés ; les temps et les taux sont des réglages de l’atelier.',
      header: 'Choisissez un cas · temps en heures, exemple construit',
      lead: ['Pare-choc arrière rayé : on répare et on peint, sans pièce.', 'Portière avant enfoncée : débosselage, peinture et raccord.', 'Choc avant : le démontage montre plus que la photo d’entrée.'],
      caseNames: ['Pare-choc arrière rayé', 'Portière avant enfoncée', 'Choc avant'],
      hidden: 'caché',
      cardTitle: 'Devis · dossier R-0214',
      cards: [
        [['Version', 'v1'], ['Pièces à commander', 'aucune'], ['Accord du client', 'par lien · 10:05']],
        [['Version', 'v1'], ['Pièces à commander', 'aucune'], ['Accord du client', 'par lien · 10:05']],
        [['Version', 'v1, puis supplément v2'], ['Pièces à commander', '4, dont 1 au supplément'], ['Accord du client', 'v1 · 10:05 · v2 en attente']],
      ],
      cols: ['Opération', 'Élément', 'Pièce', 'Temps'],
      ops: { remplacer: 'Remplacer', reparer: 'Réparer', peindre: 'Peindre', demonter: 'Démonter', produits: 'Produits' },
      items: { pcAr: 'Pare-choc arrière', garniture: 'Garniture et poignée', porte: 'Portière avant droite', aile: 'Aile avant droite (raccord)', pcAv: 'Pare-choc avant', calandre: 'Calandre', phare: 'Phare avant droit', absorbeur: 'Absorbeur de choc', traverse: 'Traverse avant', peinture: 'Produits de peinture' },
      origins: { adaptable: 'adaptable', origine: 'origine', occasion: 'occasion' },
      byMix: 'au mélange',
      supp: 'Supplément v2 · après démontage · 3 photos · accord en attente',
      h: hFr,
      kinds: ['tôlerie et montage', 'peinture', 'pièces à commander'],
      line1: 'Le logiciel additionne vos temps ; il n’invente aucun tarif.', note: 'Exemple construit : temps inventés ; temps et taux sont des réglages.',
    },
    cabine: {
      title: 'La cabine de peinture : le goulot', ts: 44,
      alt: 'En haut, une rangée de huit places pour les voitures prêtes pour la peinture (pièces reçues, tôlerie finie), de R-0201 à R-0208 ; le curseur en remplit de une à huit. Au milieu, la cabine aujourd’hui : quatre passages, à 08:00, 10:15, 12:30 et 14:45, chacun avec une voiture et une barre de préparation, de peinture et de séchage qui avance, ou la mention « libre ». En dessous, la file de demain matin, avec les voitures qui n’ont pas eu de passage, ou la phrase « aucune voiture ne passe à demain ». En bas, trois compteurs : voitures qui passent aujourd’hui, voitures qui attendent demain, passages libres, puis ce que le chef d’atelier sait ce matin. Avec 2 voitures : 2, 0 et 2. Avec 4 : 4, 0 et 0. Avec 6 : 4, 2 et 0. Avec 8 : 4, 4 et 0. Exemple construit : quatre passages par jour, heures et dossiers inventés ; le nombre de passages et le séchage sont des réglages de l’atelier.',
      header: 'Faites varier les voitures prêtes · exemple construit',
      lead: (v) => `${v} voiture${pl(v, '', 's')} prête${pl(v, '', 's')} pour la peinture · 4 passages de cabine aujourd’hui`,
      readyTitle: 'Prêtes pour la peinture : pièces reçues, tôlerie finie',
      car: (n) => `R-02${String(n).padStart(2, '0')}`,
      boothTitle: 'Cabine · aujourd’hui · 4 passages (réglage)',
      slots: ['08:00', '10:15', '12:30', '14:45'],
      free: 'libre',
      legend: 'Chaque passage : préparation, peinture, séchage (durée réglée)',
      tomorrowTitle: 'Demain matin, en tête de file',
      none: 'Aucune voiture ne passe à demain.',
      kinds: ['passent aujourd’hui', 'attendent demain', 'passages libres'],
      memLabel: 'Ce que le chef d’atelier sait ce matin',
      mems: [
        'Une voiture pour quatre passages : la cabine attend ; avancer une préparation remplirait un passage.',
        'Deux voitures : deux passages libres, à donner à une voiture dont les pièces arrivent ce matin.',
        'Trois voitures : un passage reste libre l’après-midi, et le planning le montre dès le matin.',
        'Quatre voitures, quatre passages : la journée est pleine, sans voiture à reporter.',
        'Cinq voitures : une passe à demain, et son client le sait avant de téléphoner.',
        'Six voitures : deux passent à demain ; on choisit lesquelles d’après la date promise.',
        'Sept voitures : trois attendent ; la date promise de ces dossiers se décale, et cela se voit.',
        'Huit voitures : quatre attendent ; ici, le goulot est la cabine, pas la tôlerie.',
      ],
      line1: 'Une voiture entre en cabine quand ses pièces sont là, pas avant.', note: 'Exemple construit : 4 passages par jour, heures et dossiers inventés.',
    },
    parcours: {
      title: 'Le parcours d’une voiture dans l’atelier', ts: 44,
      alt: 'Un plan d’atelier en trois rangées reliées par un trajet en pointillés qui avance. Première rangée : réception (avec photos), chiffrage, accord, pièces. Deuxième rangée, en revenant : démontage (avec photos), tôlerie, préparation, peinture. Troisième rangée : remontage, contrôle, livraison (avec photos). Chaque étape a son pictogramme et s’allume à son tour. Une flèche en pointillés part du démontage et remonte vers l’accord : « supplément : photos, nouvel accord ». À droite de la dernière rangée, deux cadres photo, l’entrée avec un dommage rouge et la sortie avec une coche verte. En bas, trois raisons pour lesquelles une voiture est bloquée, qui clignotent : pièce attendue, accord attendu, cabine occupée. Exemple construit : les étapes sont un réglage de l’atelier.',
      header: 'Onze étapes, un dossier · exemple construit',
      lead: 'Chaque étape s’allume à son tour ; un supplément renvoie à l’accord.',
      stages: ['Réception', 'Chiffrage', 'Accord', 'Pièces', 'Démontage', 'Tôlerie', 'Préparation', 'Peinture', 'Remontage', 'Contrôle', 'Livraison'],
      supp: 'Supplément : photos, nouvel accord',
      frames: ['Entrée', 'Sortie'],
      blockTitle: 'Une voiture bloquée dit pourquoi',
      blocks: ['Pièce attendue', 'Accord attendu', 'Cabine occupée'],
      line1: 'Le dossier commence par des photos et finit par des photos.', note: 'Exemple construit : les étapes sont un réglage de l’atelier.',
    },
    suivi: {
      title: 'Le suivi du client, par un lien', ts: 44,
      alt: 'À gauche, le téléphone du client. En haut, le message reçu à la réception : « Voiture enregistrée, dossier R-0214. Étapes et photos : lien ». En dessous, la page de suivi avec sept étapes qui se cochent l’une après l’autre : reçue avec photos, devis accepté, pièces reçues, tôlerie, peinture, contrôle, prête ; puis une rangée de photos (12). À droite, en haut, le message « prête » qui apparaît : « Votre voiture R-0214 est prête. Retrait à partir de 16:00. » En dessous, la livraison : deux cadres côte à côte, avant (la portière abîmée en rouge) et après (la portière réparée, une coche verte), et la signature à la livraison à 17:10. En bas, quatre messages envoyés par l’application : à la réception, le lien ; au supplément, les photos et l’accord ; à la fin, « prête » ; à la livraison, les photos. Exemple construit : dossier, heures et photos inventés.',
      header: 'Un lien, les étapes, les photos · exemple construit',
      lead: 'Le client suit sa voiture sur un lien, sans installer d’application.',
      phoneTitle: 'Carrosserie · suivi',
      sms: 'Voiture enregistrée, dossier R-0214. Étapes et photos : lien',
      steps: ['Reçue · photos', 'Devis accepté', 'Pièces reçues', 'Tôlerie', 'Peinture', 'Contrôle', 'Prête'],
      photos: 'Photos · 12',
      readyTitle: 'Message « prête »',
      ready: 'Votre voiture R-0214 est prête. Retrait à partir de 16:00.',
      deliveryTitle: 'Livraison : avant et après',
      before: 'Avant', after: 'Après',
      sign: 'Signée à la livraison · 17:10',
      chain: [['Réception', 'lien envoyé'], ['Supplément', 'photos, accord'], ['Prête', 'message'], ['Livrée', 'photos']],
      line1: 'Le client voit l’étape et les photos : moins de raisons d’appeler.', note: 'Exemple construit : dossier, heures et photos inventés.',
    },
  },
  en: {
    cover: { eyebrow: 'Body shop · Algeria · 2027', title: ['Body shop software:', 'the file starts with photos'], titleSize: 56, subtitle: ['Reception, line-by-line estimate, approval, parts,', 'paint booth, customer tracking, delivery'], frame: 'Photo · 09:14', file: 'R-0214', ready: ['Car', 'ready'] },
    reception: {
      title: 'Reception: one photo per zone', ts: 44,
      alt: 'On the left, a car seen from above, front at the top, split into five zones: front, rear, left side, right side and roof; under the car, two boxes for the interior and the dashboard. Each ticked zone takes colour and carries a camera; an unticked zone stays dotted in red. On the right, the reception record of file R-0214, one line per zone: photo and time (09:12 to 09:16), a chip noted on the left, a scratch noted on the right, two objects noted inside, 84,210 km and the fuel level on the dashboard; “no photo” when the zone is not ticked; and the customer’s on-screen signature at 09:20. At the bottom, the pickup scene: the customer says the scratch on the right was not there. If the right side was photographed, the 09:14 photo shows it on arrival; if not, it is one word against another. At the start, front, rear and left side are ticked. Constructed example: file, times, kilometres and zones invented.',
      header: 'Tick the zones photographed · constructed example',
      lead: 'The car arrives: reception walks round it with a phone.',
      names: ['Front', 'Rear', 'Left', 'Right', 'Roof', 'Interior', 'Dashboard'],
      ficheTitle: 'Reception record · R-0214',
      zoneOn: ['photo · 09:12', 'photo · 09:12', 'photo · 09:13 · chip noted', 'photo · 09:14 · scratch noted', 'photo · 09:15', 'photo · 2 objects noted', '84,210 km · fuel ¼'],
      zoneOff: ['no photo', 'no photo', 'no photo', 'no photo', 'no photo', 'objects not noted', 'km and fuel not noted'],
      sign: 'On-screen signature · 09:20',
      dispute: 'At pickup: “this scratch on the right was not there”',
      disputeOn: 'The 09:14 photo shows the scratch on arrival: one picture settles it.',
      disputeOff: 'No photo of the right side: the customer’s word against reception’s.',
      line1: 'A zone with no photo is a zone you can no longer prove.', note: 'Constructed example: file, times, kilometres and zones invented.',
    },
    chiffrage: {
      title: 'The estimate, line by line', ts: 44,
      alt: 'At the top left, a car seen from the side, with the damaged area blinking for the chosen case: the rear bumper, the front door, or the front, with what dismantling revealed behind it drawn in dots. At the top right, the estimate card of file R-0214: the version, the number of parts to order and the state of the customer’s approval. Below, the estimate table in four columns (operation, item, part, time). Scuffed rear bumper: repair the bumper 1.0 h, paint it 2.0 h, paint materials recorded at mixing. Dented front door: remove and refit the trim and handle 0.8 h, repair the door 2.5 h, paint it 2.5 h, paint the wing blended 1.0 h, paint materials. Front impact: replace the front bumper (aftermarket part) 0.8 h, the grille (aftermarket) 0.3 h, the right headlamp (OEM) 0.5 h, paint the bumper 2.0 h, paint materials; then a band “supplement v2 after dismantling, 3 photos, approval awaited” with the impact absorber (OEM) 0.4 h and the front crossmember to repair 1.5 h. At the bottom, three totals: bodywork and fitting hours, paint hours, number of parts. No amount appears. Constructed example: operations and hours invented; hours and rates are the shop’s settings.',
      header: 'Choose a case · hours, constructed example',
      lead: ['Scuffed rear bumper: repair and paint, no part.', 'Dented front door: dent repair, paint and blending.', 'Front impact: dismantling shows more than the arrival photo.'],
      caseNames: ['Scuffed rear bumper', 'Dented front door', 'Front impact'],
      hidden: 'hidden',
      cardTitle: 'Estimate · file R-0214',
      cards: [
        [['Version', 'v1'], ['Parts to order', 'none'], ['Customer approval', 'by link · 10:05']],
        [['Version', 'v1'], ['Parts to order', 'none'], ['Customer approval', 'by link · 10:05']],
        [['Version', 'v1, then supplement v2'], ['Parts to order', '4, 1 of them in v2'], ['Customer approval', 'v1 · 10:05 · v2 awaited']],
      ],
      cols: ['Operation', 'Item', 'Part', 'Time'],
      ops: { remplacer: 'Replace', reparer: 'Repair', peindre: 'Paint', demonter: 'Remove/refit', produits: 'Materials' },
      items: { pcAr: 'Rear bumper', garniture: 'Door trim and handle', porte: 'Front right door', aile: 'Front right wing (blend)', pcAv: 'Front bumper', calandre: 'Grille', phare: 'Front right headlamp', absorbeur: 'Impact absorber', traverse: 'Front crossmember', peinture: 'Paint materials' },
      origins: { adaptable: 'aftermarket', origine: 'OEM', occasion: 'used' },
      byMix: 'at mixing',
      supp: 'Supplement v2 · after dismantling · 3 photos · approval awaited',
      h: hEn,
      kinds: ['bodywork and fitting', 'paint', 'parts to order'],
      line1: 'The software adds up your hours; it invents no tariff.', note: 'Constructed example: hours invented; hours and rates are settings.',
    },
    cabine: {
      title: 'The paint booth: the bottleneck', ts: 44,
      alt: 'At the top, a row of eight places for cars ready for paint (parts received, bodywork finished), R-0201 to R-0208; the slider fills one to eight of them. In the middle, the booth today: four cycles, at 08:00, 10:15, 12:30 and 14:45, each with a car and a moving bar for preparation, paint and drying, or the word “free”. Below, tomorrow morning’s queue, with the cars that got no cycle, or the sentence “no car moves to tomorrow”. At the bottom, three counters: cars going through today, cars waiting until tomorrow, free cycles, then what the workshop manager knows this morning. With 2 cars: 2, 0 and 2. With 4: 4, 0 and 0. With 6: 4, 2 and 0. With 8: 4, 4 and 0. Constructed example: four cycles a day, times and files invented; the number of cycles and the drying time are shop settings.',
      header: 'Change the number of cars ready · constructed example',
      lead: (v) => `${v} car${pl(v, '', 's')} ready for paint · 4 booth cycles today`,
      readyTitle: 'Ready for paint: parts received, bodywork done',
      car: (n) => `R-02${String(n).padStart(2, '0')}`,
      boothTitle: 'Booth · today · 4 cycles (setting)',
      slots: ['08:00', '10:15', '12:30', '14:45'],
      free: 'free',
      legend: 'Each cycle: preparation, paint, drying (time set by the shop)',
      tomorrowTitle: 'Tomorrow morning, first in line',
      none: 'No car moves to tomorrow.',
      kinds: ['go through today', 'wait until tomorrow', 'free cycles'],
      memLabel: 'What the workshop manager knows this morning',
      mems: [
        'One car for four cycles: the booth waits; bringing a preparation forward would fill a cycle.',
        'Two cars: two free cycles, to give to a car whose parts arrive this morning.',
        'Three cars: one cycle stays free in the afternoon, and the schedule shows it from the morning.',
        'Four cars, four cycles: the day is full, with no car to move.',
        'Five cars: one moves to tomorrow, and its customer knows before phoning.',
        'Six cars: two move to tomorrow; which ones is chosen from the promised date.',
        'Seven cars: three wait; the promised date of those files moves, and it shows.',
        'Eight cars: four wait; here the bottleneck is the booth, not the bodywork.',
      ],
      line1: 'A car enters the booth when its parts are in, not before.', note: 'Constructed example: 4 cycles a day, times and files invented.',
    },
    parcours: {
      title: 'A car’s path through the shop', ts: 44,
      alt: 'A shop plan in three rows linked by a moving dotted route. First row: reception (with photos), estimate, approval, parts. Second row, coming back: dismantling (with photos), bodywork, preparation, paint. Third row: reassembly, check, delivery (with photos). Each stage has its pictogram and lights up in turn. A dotted arrow leaves dismantling and climbs back to approval: “supplement: photos, new approval”. To the right of the last row, two photo frames, arrival with red damage and departure with a green tick. At the bottom, three reasons a car is blocked, blinking: part awaited, approval awaited, booth busy. Constructed example: the stages are a shop setting.',
      header: 'Eleven stages, one file · constructed example',
      lead: 'Each stage lights up in turn; a supplement sends the file back to approval.',
      stages: ['Reception', 'Estimate', 'Approval', 'Parts', 'Dismantling', 'Bodywork', 'Preparation', 'Paint', 'Reassembly', 'Check', 'Delivery'],
      supp: 'Supplement: photos, new approval',
      frames: ['Arrival', 'Departure'],
      blockTitle: 'A blocked car says why',
      blocks: ['Part awaited', 'Approval awaited', 'Booth busy'],
      line1: 'The file starts with photos and ends with photos.', note: 'Constructed example: the stages are a shop setting.',
    },
    suivi: {
      title: 'Customer tracking, by a link', ts: 44,
      alt: 'On the left, the customer’s phone. At the top, the message received at reception: “Your car is registered, file R-0214. Stages and photos: link”. Below, the tracking page with seven stages ticked one after another: received with photos, estimate accepted, parts received, bodywork, paint, check, ready; then a row of photos (12). On the right, at the top, the “ready” message appearing: “Your car R-0214 is ready. Pickup from 16:00.” Below, the delivery: two frames side by side, before (the damaged door in red) and after (the repaired door, a green tick), and the signature at delivery at 17:10. At the bottom, four messages sent by the app: at reception, the link; at the supplement, the photos and the approval; at the end, “ready”; at delivery, the photos. Constructed example: file, times and photos invented.',
      header: 'One link, the stages, the photos · constructed example',
      lead: 'The customer follows the car on a link, without installing an app.',
      phoneTitle: 'Body shop · tracking',
      sms: 'Your car is registered, file R-0214. Stages and photos: link',
      steps: ['Received · photos', 'Estimate accepted', 'Parts received', 'Bodywork', 'Paint', 'Check', 'Ready'],
      photos: 'Photos · 12',
      readyTitle: '“Ready” message',
      ready: 'Your car R-0214 is ready. Pickup from 16:00.',
      deliveryTitle: 'Delivery: before and after',
      before: 'Before', after: 'After',
      sign: 'Signed at delivery · 17:10',
      chain: [['Reception', 'link sent'], ['Supplement', 'photos, approval'], ['Ready', 'message'], ['Delivered', 'photos']],
      line1: 'The customer sees the stage and the photos; fewer reasons to call.', note: 'Constructed example: file, times and photos invented.',
    },
  },
  ar: {
    cover: { eyebrow: `الهيكلة والطلاء · الجزائر · ${iso(2027)}`, title: ['برنامج ورشة الهيكلة والطلاء:', 'الملف يبدأ بالصور'], titleSize: 52, subtitle: ['الاستقبال، والتقدير سطراً بسطر، والموافقة، والقطع،', 'وغرفة الطلاء، وتتبّع الزبون، والتسليم'], frame: `صورة · ${iso('09:14')}`, file: iso('R-0214'), ready: ['السيارة', 'جاهزة'] },
    reception: {
      title: 'الاستقبال: صورة لكل منطقة', ts: 44,
      alt: `على اليمين، سيارة تُرى من الأعلى، ومقدّمتها إلى الأعلى، مقسَّمة إلى خمس مناطق: الأمام، والخلف، والجانب الأيسر، والجانب الأيمن، والسقف؛ وتحت السيارة خانتان للداخل ولوحة العدّادات. كل منطقة مختارة تتلوّن وتحمل آلة تصوير؛ والمنطقة غير المختارة تبقى منقَّطة بالأحمر. وعلى اليسار، بطاقة استقبال الملف ${iso('R-0214')}، سطر لكل منطقة: الصورة والساعة (من ${iso('09:12')} إلى ${iso('09:16')})، وتقشّر مسجَّل على اليسار، وخدش مسجَّل على اليمين، وشيئان مسجَّلان في الداخل، و${iso('84 210')} كلم ومستوى الوقود في لوحة العدّادات؛ و«لا صورة» حين لا تُختار المنطقة؛ وتوقيع الزبون على الشاشة في الساعة ${iso('09:20')}. وفي الأسفل، مشهد الاستلام: يقول الزبون إن الخدش على اليمين لم يكن موجوداً. فإن صُوِّر الجانب الأيمن، أظهرته صورة الساعة ${iso('09:14')} عند الوصول؛ وإلا صارت كلمة مقابل كلمة. في البداية، الأمام والخلف والجانب الأيسر مختارة. مثال مركّب: الملف والساعات والكيلومترات والمناطق مخترَعة.`,
      header: 'اختاروا المناطق المصوَّرة · مثال مركّب',
      lead: 'تصل السيارة: الاستقبال يدور حولها بهاتف.',
      names: ['الأمام', 'الخلف', 'يسار', 'يمين', 'السقف', 'الداخل', 'لوحة العدّادات'],
      ficheTitle: `بطاقة الاستقبال · ${iso('R-0214')}`,
      zoneOn: [`صورة · ${iso('09:12')}`, `صورة · ${iso('09:12')}`, `صورة · ${iso('09:13')} · تقشّر مسجَّل`, `صورة · ${iso('09:14')} · خدش مسجَّل`, `صورة · ${iso('09:15')}`, `صورة · شيئان مسجَّلان`, `${iso('84 210')} كلم · الوقود ${iso('¼')}`],
      zoneOff: ['لا صورة', 'لا صورة', 'لا صورة', 'لا صورة', 'لا صورة', 'الأشياء غير مسجَّلة', 'الكيلومترات والوقود غير مسجَّلة'],
      sign: `توقيع الزبون على الشاشة · ${iso('09:20')}`,
      dispute: 'عند الاستلام: «هذا الخدش على اليمين لم يكن موجوداً»',
      disputeOn: `صورة الساعة ${iso('09:14')} تُظهر الخدش عند الوصول: صورة واحدة تحسم المسألة.`,
      disputeOff: 'لا صورة للجانب الأيمن: كلمة الزبون مقابل كلمة الاستقبال.',
      line1: 'المنطقة دون صورة منطقة لم يعد ممكناً إثبات حالتها.', note: 'مثال مركّب: الملف والساعات والكيلومترات والمناطق مخترَعة.',
    },
    chiffrage: {
      title: 'التقدير، سطراً بسطر', ts: 44,
      alt: `في الأعلى على اليمين، سيارة تُرى من الجانب، والمنطقة المتضرّرة تومض حسب الحالة المختارة: الواقي الخلفي، أو الباب الأمامي، أو المقدّمة، مع ما كشفه الفكّ خلفها مرسوماً بالنقاط. وفي الأعلى على اليسار، بطاقة تقدير الملف ${iso('R-0214')}: النسخة، وعدد القطع التي تُطلب، وحالة موافقة الزبون. وتحتها جدول التقدير في أربعة أعمدة (العملية، والعنصر، والقطعة، والوقت). واقٍ خلفي مخدوش: إصلاح الواقي ${iso('1.0')} سا، وطلاؤه ${iso('2.0')} سا، ومواد الطلاء تُسجَّل عند الخلط. باب أمامي منبعج: فكّ الكسوة والمقبض وتركيبهما ${iso('0.8')} سا، وإصلاح الباب ${iso('2.5')} سا، وطلاؤه ${iso('2.5')} سا، وطلاء الجناح بالتدرّج ${iso('1.0')} سا، ومواد الطلاء. صدمة أمامية: استبدال الواقي الأمامي (قطعة بديلة) ${iso('0.8')} سا، والشبكة (بديلة) ${iso('0.3')} سا، والمصباح الأيمن (أصلي) ${iso('0.5')} سا، وطلاء الواقي ${iso('2.0')} سا، ومواد الطلاء؛ ثم شريط «الملحق ${iso('v2')} بعد الفكّ، ${iso(3)} صور، الموافقة منتظَرة» مع ماصّ الصدمات (أصلي) ${iso('0.4')} سا والعارضة الأمامية للإصلاح ${iso('1.5')} سا. وفي الأسفل، ثلاثة مجاميع: ساعات الهيكلة والتركيب، وساعات الطلاء، وعدد القطع. ولا يظهر أي مبلغ. مثال مركّب: العمليات والساعات مخترَعة؛ والأوقات والتعريفات إعدادات تضبطها الورشة.`,
      header: 'اختاروا حالة · الوقت بالساعات، مثال مركّب',
      lead: ['واقٍ خلفي مخدوش: إصلاح وطلاء، دون قطعة.', 'باب أمامي منبعج: تقويم، وطلاء، وتدرّج.', 'صدمة أمامية: الفكّ يكشف أكثر من صورة الدخول.'],
      caseNames: ['واقٍ خلفي مخدوش', 'باب أمامي منبعج', 'صدمة أمامية'],
      hidden: 'مخفي',
      cardTitle: `التقدير · الملف ${iso('R-0214')}`,
      cards: [
        [['النسخة', iso('v1')], ['القطع التي تُطلب', 'لا شيء'], ['موافقة الزبون', `عبر رابط · ${iso('10:05')}`]],
        [['النسخة', iso('v1')], ['القطع التي تُطلب', 'لا شيء'], ['موافقة الزبون', `عبر رابط · ${iso('10:05')}`]],
        [['النسخة', `${iso('v1')}، ثم الملحق ${iso('v2')}`], ['القطع التي تُطلب', `${iso(4)}، منها ${iso(1)} في الملحق`], ['موافقة الزبون', `${iso('v1')} · ${iso('10:05')} · ${iso('v2')} منتظَرة`]],
      ],
      cols: ['العملية', 'العنصر', 'القطعة', 'الوقت'],
      ops: { remplacer: 'استبدال', reparer: 'إصلاح', peindre: 'طلاء', demonter: 'فكّ وتركيب', produits: 'مواد' },
      items: { pcAr: 'الواقي الخلفي', garniture: 'الكسوة والمقبض', porte: 'الباب الأمامي الأيمن', aile: 'الجناح الأمامي الأيمن (تدرّج)', pcAv: 'الواقي الأمامي', calandre: 'الشبكة الأمامية', phare: 'المصباح الأمامي الأيمن', absorbeur: 'ماصّ الصدمات', traverse: 'العارضة الأمامية', peinture: 'مواد الطلاء' },
      origins: { adaptable: 'بديلة', origine: 'أصلية', occasion: 'مستعملة' },
      byMix: 'عند الخلط',
      supp: `الملحق ${iso('v2')} · بعد الفكّ · ${iso(3)} صور · الموافقة منتظَرة`,
      h: hAr,
      kinds: ['الهيكلة والتركيب', 'الطلاء', 'قطع تُطلب'],
      line1: 'البرنامج يجمع أوقاتكم؛ ولا يخترع أي تعريفة.', note: 'مثال مركّب: العمليات والأوقات مخترَعة؛ والأوقات والتعريفات إعداداتكم.',
    },
    cabine: {
      title: 'غرفة الطلاء: عنق الزجاجة', ts: 44,
      alt: `في الأعلى، صفّ من ثمانية أماكن للسيارات الجاهزة للطلاء (قطعها مستلَمة وهيكلتها منتهية)، من ${iso('R-0201')} إلى ${iso('R-0208')}؛ والمؤشّر يملأ منها من واحد إلى ثمانية. وفي الوسط، غرفة الطلاء اليوم: أربع دورات، في الساعات ${iso('08:00')} و${iso('10:15')} و${iso('12:30')} و${iso('14:45')}، في كل منها سيارة وشريط يتقدّم للتحضير والطلاء والتجفيف، أو كلمة «فارغة». وتحتها طابور صباح الغد، مع السيارات التي لم تجد دورة، أو جملة «لا تنتقل أي سيارة إلى الغد». وفي الأسفل، ثلاثة عدّادات: السيارات التي تمرّ اليوم، والسيارات التي تنتظر إلى الغد، والدورات الفارغة، ثم ما يعرفه رئيس الورشة هذا الصباح. مع سيارتين: ${iso(2)} و${iso(0)} و${iso(2)}. ومع ${iso(4)}: ${iso(4)} و${iso(0)} و${iso(0)}. ومع ${iso(6)}: ${iso(4)} و${iso(2)} و${iso(0)}. ومع ${iso(8)}: ${iso(4)} و${iso(4)} و${iso(0)}. مثال مركّب: أربع دورات في اليوم، والساعات والملفات مخترَعة؛ وعدد الدورات والتجفيف إعدادات تضبطها الورشة.`,
      header: 'غيّروا عدد السيارات الجاهزة · مثال مركّب',
      lead: (v) => `السيارات الجاهزة للطلاء: ${iso(v)} · دورات غرفة الطلاء اليوم: ${iso(4)}`,
      readyTitle: 'جاهزة للطلاء: القطع مستلَمة، والهيكلة منتهية',
      car: (n) => iso(`R-02${String(n).padStart(2, '0')}`),
      boothTitle: `غرفة الطلاء · اليوم · ${iso(4)} دورات (إعداد)`,
      slots: [iso('08:00'), iso('10:15'), iso('12:30'), iso('14:45')],
      free: 'فارغة',
      legend: 'كل دورة: تحضير، وطلاء، وتجفيف (مدة تضبطها الورشة)',
      tomorrowTitle: 'صباح الغد، في أول الطابور',
      none: 'لا تنتقل أي سيارة إلى الغد.',
      kinds: ['تمرّ اليوم', 'تنتظر إلى الغد', 'دورات فارغة'],
      memLabel: 'ما يعرفه رئيس الورشة هذا الصباح',
      mems: [
        'سيارة واحدة لأربع دورات: غرفة الطلاء تنتظر؛ وتقديم أحد التحضيرات يملأ دورة.',
        'سيارتان: دورتان فارغتان، تُعطيان لسيارة تصل قطعها هذا الصباح.',
        'ثلاث سيارات: دورة تبقى فارغة بعد الظهر، والجدول يُظهرها منذ الصباح.',
        'أربع سيارات وأربع دورات: اليوم ممتلئ، ولا سيارة تؤجَّل.',
        'خمس سيارات: واحدة تنتقل إلى الغد، وزبونها يعرف ذلك قبل أن يتصل.',
        'ست سيارات: اثنتان تنتقلان إلى الغد؛ ويُختار أيّهما حسب التاريخ الموعود.',
        'سبع سيارات: ثلاث تنتظر؛ والتاريخ الموعود لهذه الملفات يتأخّر، وهذا يظهر.',
        'ثماني سيارات: أربع تنتظر؛ هنا عنق الزجاجة غرفة الطلاء، لا الهيكلة.',
      ],
      line1: 'تدخل السيارة غرفة الطلاء حين تصل قطعها، لا قبل ذلك.', note: `مثال مركّب: ${iso(4)} دورات في اليوم، والساعات والملفات مخترَعة.`,
    },
    parcours: {
      title: 'مسار سيارة داخل الورشة', ts: 44,
      alt: 'مخطط ورشة في ثلاثة صفوف يربطها مسار منقَّط يتقدّم. الصف الأول: الاستقبال (مع صور)، والتقدير، والموافقة، والقطع. والصف الثاني، في طريق العودة: الفكّ (مع صور)، والهيكلة، والتحضير، والطلاء. والصف الثالث: إعادة التركيب، والمراقبة، والتسليم (مع صور). لكل مرحلة رمزها، وتضيء بدورها. وسهم منقَّط يخرج من الفكّ ويصعد إلى الموافقة: «ملحق: صور، وموافقة جديدة». وبجانب الصف الأخير، إطاران للصور، الدخول بضرر أحمر والخروج بعلامة خضراء. وفي الأسفل، ثلاثة أسباب لتوقّف سيارة، تومض: قطعة منتظَرة، وموافقة منتظَرة، وغرفة طلاء مشغولة. مثال مركّب: المراحل إعداد تضبطه الورشة.',
      header: 'إحدى عشرة مرحلة، ملف واحد · مثال مركّب',
      lead: 'كل مرحلة تضيء بدورها؛ والملحق يعيد الملف إلى الموافقة.',
      stages: ['الاستقبال', 'التقدير', 'الموافقة', 'القطع', 'الفكّ', 'الهيكلة', 'التحضير', 'الطلاء', 'إعادة التركيب', 'المراقبة', 'التسليم'],
      supp: 'ملحق: صور، وموافقة جديدة',
      frames: ['الدخول', 'الخروج'],
      blockTitle: 'السيارة المتوقّفة تقول لماذا',
      blocks: ['قطعة منتظَرة', 'موافقة منتظَرة', 'الغرفة مشغولة'],
      line1: 'الملف يبدأ بالصور وينتهي بالصور.', note: 'مثال مركّب: المراحل إعداد تضبطه الورشة.',
    },
    suivi: {
      title: 'تتبّع الزبون، عبر رابط', ts: 44,
      alt: `على اليمين، هاتف الزبون. في الأعلى، الرسالة المستلَمة عند الاستقبال: «سُجّلت سيارتكم، الملف ${iso('R-0214')}. المراحل والصور: رابط». وتحتها صفحة التتبّع بسبع مراحل تُؤشَّر الواحدة بعد الأخرى: استُلمت مع صور، وقُبل التقدير، واستُلمت القطع، والهيكلة، والطلاء، والمراقبة، وجاهزة؛ ثم صفّ من الصور (${iso(12)}). وعلى اليسار في الأعلى، رسالة «جاهزة» التي تظهر: «سيارتكم ${iso('R-0214')} جاهزة. الاستلام ابتداءً من ${iso('16:00')}.» وتحتها التسليم: إطاران متجاوران، قبل (الباب المتضرّر بالأحمر) وبعد (الباب المُصلَح، وعلامة خضراء)، والتوقيع عند التسليم في الساعة ${iso('17:10')}. وفي الأسفل، أربع رسائل يرسلها التطبيق: عند الاستقبال، الرابط؛ وعند الملحق، الصور والموافقة؛ وفي النهاية، «جاهزة»؛ وعند التسليم، الصور. مثال مركّب: الملف والساعات والصور مخترَعة.`,
      header: 'رابط، والمراحل، والصور · مثال مركّب',
      lead: 'يتابع الزبون سيارته عبر رابط، دون تثبيت أي تطبيق.',
      phoneTitle: 'الورشة · التتبّع',
      sms: `سُجّلت سيارتكم، الملف ${iso('R-0214')}. المراحل والصور: رابط`,
      steps: ['استُلمت · صور', 'قُبل التقدير', 'استُلمت القطع', 'الهيكلة', 'الطلاء', 'المراقبة', 'جاهزة'],
      photos: `الصور · ${iso(12)}`,
      readyTitle: 'رسالة «جاهزة»',
      ready: `سيارتكم ${iso('R-0214')} جاهزة. الاستلام ابتداءً من ${iso('16:00')}.`,
      deliveryTitle: 'التسليم: قبل وبعد',
      before: 'قبل', after: 'بعد',
      sign: `التوقيع عند التسليم · ${iso('17:10')}`,
      chain: [['الاستقبال', 'أُرسل الرابط'], ['الملحق', 'صور، وموافقة'], ['جاهزة', 'رسالة'], ['سُلّمت', 'صور']],
      line1: 'يرى الزبون المرحلة والصور؛ فتقلّ أسباب الاتصال.', note: 'مثال مركّب: الملف والساعات والصور مخترَعة.',
    },
  },
};
