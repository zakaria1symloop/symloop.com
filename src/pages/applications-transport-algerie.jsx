// /applications-transport-algerie/ — source page: apps and sites for transport in Algeria (train, bus, metro,
// tram, air, sea, carpooling, freight). Symloop listed in addition (software company).
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { TRANSPORT, VERIFIED_ON } from '../data/sources/algeria-transport-apps';

const CHECKED = TRANSPORT.filter((x) => !x.self);
const M = CHECKED.length;
const by = (k) => CHECKED.filter((x) => x.focus === k).map((x) => x.name);
const has = (k) => CHECKED.filter((x) => x.services.includes(k)).map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const VOYAGEURS = '/blog/transporteur-voyageurs-algerie-2027-billets-en-ligne-caisse-receveur-colis/';
const FRET = '/blog/logiciel-transport-marchandises-algerie-2027-voyages-lettre-de-voiture-avances-chauffeur-retours-a-vide-marge/';
const BILLET = '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/';
const COMME = '/blog/creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire/';

const KIND = {
  fr: { builder: 'Société de logiciel', train: 'Train', urban: 'Bus, métro et tram en ville', intercity: 'Bus entre wilayas', planner: 'Itinéraires, plusieurs modes', airsea: 'Avion et bateau', carpool: 'Covoiturage', freight: 'Marchandises' },
  en: { builder: 'Software company', train: 'Train', urban: 'City bus, metro and tram', intercity: 'Intercity bus', planner: 'Routes, several modes', airsea: 'Air and sea', carpool: 'Carpooling', freight: 'Goods' },
  ar: { builder: 'شركة برمجيات', train: 'القطار', urban: 'الحافلة والمترو والترامواي', intercity: 'حافلات بين الولايات', planner: 'مسارات بعدة وسائل', airsea: 'الطائرة والباخرة', carpool: 'مشاركة السيارات', freight: 'البضائع' },
};
const DOES = {
  fr: { builds: 'construit des logiciels, plateformes et applications', official: 'publiée par l’exploitant', independent: 'se dit indépendante des exploitants', timetable: 'horaires', live: 'position ou suivi en direct, selon l’éditeur', ticket: 'réservation, billet ou carte', pay: 'paiement en ligne indiqué', map: 'stations, arrêts ou carte', planner: 'calcul d’itinéraire', load: 'publication d’un chargement', account: 'compte ou identité demandés', android: 'Android', ios: 'iOS', web: 'site web' },
  en: { builds: 'builds software, platforms and apps', official: 'published by the operator', independent: 'says it is independent of operators', timetable: 'timetables', live: 'live position or tracking, as the publisher states', ticket: 'booking, ticket or card', pay: 'online payment stated', map: 'stations, stops or map', planner: 'route planning', load: 'posting a load', account: 'account or identity required', android: 'Android', ios: 'iOS', web: 'website' },
  ar: { builds: 'تبني برمجيات ومنصات وتطبيقات', official: 'ينشره المشغل', independent: 'يذكر استقلاله عن المشغلين', timetable: 'مواقيت', live: 'موقع أو تتبع مباشر حسب الناشر', ticket: 'حجز أو تذكرة أو بطاقة', pay: 'الدفع عبر الإنترنت مذكور', map: 'محطات أو مواقف أو خريطة', planner: 'حساب المسار', load: 'نشر حمولة', account: 'حساب أو هوية مطلوبان', android: 'Android', ios: 'iOS', web: 'موقع ويب' },
};
// the "use" column shows the category first
const ITEMS = TRANSPORT.map((x) => (x.self ? x : { ...x, services: [`k_${x.focus}`, ...x.services] }));
const LABELS = Object.fromEntries(['fr', 'en', 'ar'].map((L) => [L, { ...DOES[L], ...Object.fromEntries(Object.entries(KIND[L]).map(([k, v]) => [`k_${k}`, v])) }]));
const BY = (L) => ['official', 'independent', 'timetable', 'live', 'ticket', 'pay', 'planner', 'load', 'account', 'ios', 'web'].map((k) => [DOES[L][k].charAt(0).toUpperCase() + DOES[L][k].slice(1), k]);
const SELECTION = {
  fr: `Nous retenons ${M} applications et sites qui remplissent quatre conditions à la date de vérification : la page s’ouvre sans compte et dit servir le transport en Algérie, avec le réseau, la ville ou les trajets ; une date de 2026, autre qu’une année de copyright, est lue sur une fiche de store, un avis ou des conditions ; un éditeur est affiché ; au moins deux fonctions sont décrites, ou l’exploitant publie lui-même. Les taxis et VTC, la livraison de colis, la location de voitures et les agences de voyages sont laissés de côté. Symloop, qui publie cette page, y figure en plus : c’est une société de logiciel, pas un transporteur, et elle n’est pas comptée.`,
  en: `We keep ${M} apps and sites that meet four conditions on the verification date: the page opens without an account and says it serves transport in Algeria, with the network, city or routes; a 2026 date, other than a copyright year, is read on a store listing, notice or terms page; a publisher is shown; at least two functions are described, or the operator itself publishes it. Taxis and ride-hailing, parcel delivery, car rental and travel agencies are left out. Symloop, which publishes this page, is listed in addition: it is a software company, not a carrier, and is not counted.`,
  ar: `نحتفظ بـ ${M} تطبيقاً وموقعاً تستوفي أربعة شروط في تاريخ التحقق: الصفحة تُفتح دون حساب وتذكر أنها تخدم النقل في الجزائر مع الشبكة أو المدينة أو الخطوط؛ وتاريخ من 2026، غير سنة حقوق النشر، مقروء في صفحة متجر أو إعلان أو شروط؛ والناشر ظاهر؛ ووظيفتان على الأقل موصوفتان، أو ينشره المشغل نفسه. وتُستبعد سيارات الأجرة وتطبيقات VTC وتوصيل الطرود وكراء السيارات ووكالات السفر. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي شركة برمجيات وليست ناقلاً، وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Application transport en Algérie 2027 : ${M} applications et sites vérifiés, bus, train, métro, covoiturage et marchandises`,
    seoTitle: `Application transport Algérie 2027 : bus, train, fret (${M})`,
    seoDescription: `Application transport Algérie : ${M} applications et sites de bus, train, métro, tram, avion, bateau, covoiturage et marchandises vérifiés. Officiel ou indépendant, horaires, billets et paiement. Vérifié le 3 décembre 2026.`,
    keywords: 'application transport algérie, application bus algérie, application bus alger, application train algérie, réservation bus algérie, réservation train algérie, application transport marchandise algérie',
    colCompany: 'Application et éditeur', colDoes: 'Type et ce que l’éditeur indique', colFact: 'Ce qu’on y trouve', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour choisir une application de transport en Algérie, cette page recense ${M} applications et sites ouverts et datés de 2026. Publiés par l’exploitant : ${join(has('official'), 'et')} ; les autres viennent d’éditeurs tiers, et ${has('independent').length} écrivent qu’ils ne sont pas liés aux exploitants. Pour le train, les applications vérifiées sont ${join(by('train'), 'et')} ; pour le bus entre wilayas, ${join(by('intercity'), 'et')}.`,
    byService: BY('fr'),
    method: ['Nous avons cherché « application bus Algérie », « application train Algérie », « réservation bus Algérie », « transport de marchandise » et « تطبيق القطار الجزائر », puis ouvert chaque site ou fiche de store le 3 décembre 2026 pour lire ses fonctions, son éditeur et une date de 2026.', 'Une mention n’apparaît que si nous l’avons lue ; son absence ne prouve rien. « Selon l’éditeur » veut dire que nous rapportons sa phrase, sans l’avoir essayée.', 'Quand l’éditeur est une personne, nous ne montrons que le nom affiché par le store. Nous ne reprenons ni tarif, ni note, ni nombre de téléchargements.'],
    limits: ['Nous n’avons installé aucune application, créé aucun compte et acheté aucun billet. Un horaire lu dans une application tierce se confirme auprès de l’exploitant.', 'Une application qui porte le nom d’un réseau (ETUS par exemple) n’est dite « publiée par l’exploitant » que si nous l’avons lu. Pour Biskra et Guelma, l’éditeur est une société de logiciel.', 'La date de 2026 est souvent celle d’une mise à jour de l’application, pas d’un horaire. Pour Algérie Ferries, c’est celle d’un avis de septembre 2026.', 'Non retenus faute de date ou de lecture : le site de la SNTF, qui s’ouvre avec une recherche de trains mais sans date de 2026 lue ; le site de l’ETUSA, qui n’a pas répondu ; l’application universitaire MyBus, dont la fiche était introuvable ; Domestic Airlines, dont seul l’horaire d’été a été lu ; la page Alger de Moovit, qui a refusé notre lecture.'],
    fix: 'Une information est fausse, ou votre application manque ? Écrivez-nous avec le lien d’une page datée :',
    faq: [
      ['Quelle application pour les horaires de train en Algérie ?', `${join(by('train'), 'et')} décrivent des horaires de train ; ce sont des éditeurs tiers, sans lien lu avec la SNTF. ${join(CHECKED.filter((x) => x.focus === 'planner' && x.services.includes('timetable')).map((x) => x.name), 'et')} couvrent plusieurs modes avec horaires. Confirmez sur le site de la SNTF, sntf.dz.`],
      ['Comment réserver un bus entre wilayas ?', `${join(by('intercity'), 'et')}, application de la SOGRAL, indique les départs, la réservation et le paiement par CIB et Edahabia.`],
      ['Quelle application pour le bus à Alger ?', 'Wasly, Rekba, Open Tregna et Alger Go disent couvrir Alger. Aucune n’est publiée par l’ETUSA, dont le site n’a pas répondu le jour de la vérification.'],
      ['Et à Oran, Constantine ou Sétif ?', 'TrakiBus et Wahran Transport parlent d’Oran, ETUS Bus cite Oran et Constantine, Open Tregna cite Oran, Constantine et Sétif. Vérifiez les lignes couvertes dans l’application.'],
      ['Quelles applications sont officielles ?', `${join(has('official'), 'et')} sont publiés par l’exploitant, d’après ce que nous avons lu.`],
      ['Quelles applications indiquent la position en direct ?', `${join(has('live'), 'et')}. La position vient parfois des autres voyageurs, et nous ne l’avons pas essayée.`],
      ['Quelles applications parlent d’un paiement en ligne ?', `${join(has('pay'), 'et')}. CIB et Edahabia sont nommées par MAHATATI et Air Algérie.`],
      ['Quel site de covoiturage entre villes ?', `${join(by('carpool'), 'et')}. Pour les VTC, voir notre liste des applications de taxi.`],
      ['Quelle application pour transporter des marchandises ?', `${join(by('freight'), 'et')} mettent en relation expéditeurs et transporteurs.`],
      ['Existe-t-il une application de transport universitaire ?', 'La fiche de MyBus était introuvable le jour de la vérification. La foire aux questions de Rekba cite les bus universitaires d’Alger.'],
      ['Comment faire développer une application de transport ?', 'Commencez par une ligne et ses vrais horaires, l’écran du receveur ou du chauffeur avant celui du voyageur, la vente au guichet et en ligne dans le même stock de places, puis la position. Nos guides sur la billetterie et le transport de voyageurs détaillent ces étapes.'],
      ['Comment ajouter une application à cette page ?', 'Écrivez à contact@symloop.com avec le lien d’une page datée. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Transport de voyageurs : billets et caisse', VOYAGEURS], ['Transport de marchandises : le logiciel', FRET], ['Créer une billetterie en ligne', BILLET], ['Créer une application « comme Uber »', COMME], ['Applications de taxi et VTC', '/applications-taxi-vtc-algerie/'], ['Suivi GPS de véhicules', '/suivi-gps-vehicules-algerie/'], ['Applications algériennes', '/applications-algeriennes/'], ['Entreprises d’application mobile', '/top-entreprises-developpement-application-algerie/'], ['Ce que Symloop construit', '/services/mobile/']],
  },
  en: {
    title: `Transport apps in Algeria 2027: ${M} verified apps and sites for bus, train, metro, carpooling and goods`,
    seoTitle: `Transport apps in Algeria 2027: bus, train, freight (${M})`,
    seoDescription: `Transport apps in Algeria: ${M} apps and sites for bus, train, metro, tram, air, sea, carpooling and goods verified. Official or independent, timetables, tickets and payment. Verified on 3 December 2026.`,
    keywords: 'transport app algeria, bus algeria app, algeria train app, algiers bus app, train schedule algeria, carpooling algeria, freight algeria',
    colCompany: 'App and publisher', colDoes: 'Type and what the publisher states', colFact: 'What you find there', countLabel: 'entries (Symloop included)',
    lead: `To choose a transport app in Algeria, this page lists ${M} apps and sites that open and carry a 2026 date. Published by the operator: ${join(has('official'), 'and')}; the others come from third-party publishers, and ${has('independent').length} write that they are not linked to operators. For trains, the verified apps are ${join(by('train'), 'and')}; for intercity buses, ${join(by('intercity'), 'and')}.`,
    byService: BY('en'),
    method: ['We searched “bus Algeria app”, “train Algeria app”, bus booking, goods transport and their French and Arabic equivalents, then opened each site or store listing on 3 December 2026 to read its functions, its publisher and a 2026 date.', 'A label appears only if we read it; its absence proves nothing. “As the publisher states” means we report its sentence without having tried it.', 'When the publisher is a person, we show only the name displayed by the store. We report no price, rating or number of downloads.'],
    limits: ['We installed no app, created no account and bought no ticket. A time read in a third-party app should be confirmed with the operator.', 'An app bearing the name of a network (ETUS for example) is called “published by the operator” only if we read it. For Biskra and Guelma, the publisher is a software company.', 'The 2026 date is often that of an app update, not of a timetable. For Algérie Ferries, it is that of a September 2026 notice.', 'Not kept for lack of a date or of reading: the SNTF site, which opens with a train search but without a 2026 date read; the ETUSA site, which did not answer; the MyBus university app, whose listing was not found; Domestic Airlines, of which only the summer timetable was read; the Algiers page of Moovit, which refused our reading.'],
    fix: 'Something is wrong, or your app is missing? Write to us with the link to a dated page:',
    faq: [
      ['Which app shows train times in Algeria?', `${join(by('train'), 'and')} describe train timetables; they are third-party publishers, with no link to SNTF read. ${join(CHECKED.filter((x) => x.focus === 'planner' && x.services.includes('timetable')).map((x) => x.name), 'and')} cover several modes with timetables. Confirm on the SNTF site, sntf.dz.`],
      ['How do I book a bus between wilayas?', `${join(by('intercity'), 'and')}, the SOGRAL app, states departures, booking and payment by CIB and Edahabia.`],
      ['Which app for buses in Algiers?', 'Wasly, Rekba, Open Tregna and Alger Go say they cover Algiers. None is published by ETUSA, whose site did not answer on the verification date.'],
      ['And in Oran, Constantine or Sétif?', 'TrakiBus and Wahran Transport speak of Oran, ETUS Bus names Oran and Constantine, Open Tregna names Oran, Constantine and Sétif. Check the lines covered in the app.'],
      ['Which apps are official?', `${join(has('official'), 'and')} are published by the operator, according to what we read.`],
      ['Which apps state a live position?', `${join(has('live'), 'and')}. The position sometimes comes from other riders, and we did not try it.`],
      ['Which apps mention online payment?', `${join(has('pay'), 'and')}. CIB and Edahabia are named by MAHATATI and Air Algérie.`],
      ['Which carpooling site between cities?', `${join(by('carpool'), 'and')}. For ride-hailing, see our list of taxi apps.`],
      ['Which app to move goods?', `${join(by('freight'), 'and')} connect shippers and carriers.`],
      ['Is there a university transport app?', 'The MyBus listing was not found on the verification date. The Rekba FAQ names the university buses of Algiers.'],
      ['How do I have a transport app developed?', 'Start with one line and its real times, the conductor’s or driver’s screen before the traveller’s, counter and online sales in the same stock of seats, then the position. Our guides on ticketing and passenger transport detail these steps.'],
      ['How do I add an app to this page?', 'Write to contact@symloop.com with the link to a dated page. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['Passenger transport: tickets and till', VOYAGEURS], ['Goods transport: the software', FRET], ['Creating an online ticketing platform', BILLET], ['Creating an app “like Uber”', COMME], ['Taxi and ride-hailing apps', '/applications-taxi-vtc-algerie/'], ['GPS vehicle tracking', '/suivi-gps-vehicules-algerie/'], ['Algerian apps', '/applications-algeriennes/'], ['Mobile app companies', '/top-entreprises-developpement-application-algerie/'], ['What Symloop builds', '/services/mobile/']],
  },
  ar: {
    title: `تطبيق النقل في الجزائر 2027: ${M} تطبيقاً وموقعاً موثقاً للحافلة والقطار والمترو ومشاركة السيارات والبضائع`,
    seoTitle: `تطبيق النقل في الجزائر 2027: حافلة وقطار وبضائع (${M})`,
    seoDescription: `تطبيق النقل في الجزائر: ${M} تطبيقاً وموقعاً موثقاً للحافلة والقطار والمترو والترامواي والطائرة والباخرة ومشاركة السيارات والبضائع. رسمي أو مستقل، مواقيت وتذاكر ودفع. تم التحقق في 3 ديسمبر 2026.`,
    keywords: 'تطبيق النقل في الجزائر, تطبيق حافلات الجزائر, تطبيق القطار الجزائر, تطبيق مواقيت القطار الجزائر, تطبيق النقل الجامعي في الجزائر',
    colCompany: 'التطبيق والناشر', colDoes: 'النوع وما يذكره الناشر', colFact: 'ما يوجد فيه', countLabel: 'مدخلات (بما فيها Symloop)',
    lead: `لاختيار تطبيق النقل في الجزائر، تذكر هذه الصفحة ${M} تطبيقاً وموقعاً مفتوحاً ومؤرخاً في 2026. ينشر المشغل نفسه: ${joinAr(has('official'))}؛ والبقية لناشرين آخرين، ويكتب ${has('independent').length} منها أنها غير مرتبطة بالمشغلين. تطبيقات القطار الموثقة: ${joinAr(by('train'))}؛ وللحافلات بين الولايات: ${joinAr(by('intercity'))}.`,
    byService: BY('ar'),
    method: ['بحثنا عن «تطبيق حافلات الجزائر» و«تطبيق القطار الجزائر» وحجز الحافلات ونقل البضائع وما يقابلها بالفرنسية والإنجليزية، ثم فتحنا كل موقع أو صفحة متجر في 3 ديسمبر 2026 لقراءة الوظائف والناشر وتاريخ من 2026.', 'لا تظهر أي إشارة إلا إذا قرأناها؛ وغيابها لا يثبت شيئاً. وعبارة «حسب الناشر» تعني أننا ننقل جملته دون تجربتها.', 'إذا كان الناشر شخصاً فلا نعرض إلا الاسم الظاهر في المتجر. ولا ننقل أي سعر أو تقييم أو عدد تحميلات.'],
    limits: ['لم نثبّت أي تطبيق ولم ننشئ أي حساب ولم نشترِ أي تذكرة. ويُتأكد من أي موعد في تطبيق غير رسمي لدى المشغل.', 'لا يوصف تطبيق يحمل اسم شبكة (مثل ETUS) بأنه «ينشره المشغل» إلا إذا قرأنا ذلك. في بسكرة وقالمة الناشر شركة برمجيات.', 'تاريخ 2026 هو غالباً تاريخ تحديث التطبيق وليس تاريخ المواقيت. وبالنسبة لـ Algérie Ferries هو تاريخ إعلان في سبتمبر 2026.', 'لم يُحتفظ بها لغياب التاريخ أو تعذر القراءة: موقع SNTF الذي يُفتح مع بحث عن القطارات دون تاريخ 2026 مقروء؛ وموقع ETUSA الذي لم يستجب؛ وتطبيق MyBus الجامعي الذي لم نجد صفحته؛ و Domestic Airlines التي لم نقرأ إلا مواقيتها الصيفية؛ وصفحة الجزائر في Moovit التي رفضت قراءتنا.'],
    fix: 'معلومة خاطئة أو تطبيقكم غير مدرج؟ راسلونا مع رابط صفحة مؤرخة:',
    faq: [
      ['ما هو تطبيق مواقيت القطار في الجزائر؟', `تصف ${joinAr(by('train'))} مواقيت القطار؛ وهي لناشرين آخرين لم نقرأ لهم صلة بـ SNTF. وتغطي ${joinAr(CHECKED.filter((x) => x.focus === 'planner' && x.services.includes('timetable')).map((x) => x.name))} عدة وسائل مع المواقيت. تأكدوا من موقع SNTF، sntf.dz.`],
      ['كيف أحجز حافلة بين الولايات؟', `${joinAr(by('intercity'))}، تطبيق SOGRAL، يذكر الرحلات والحجز والدفع بـ CIB والذهبية.`],
      ['ما هو تطبيق حافلات الجزائر العاصمة؟', 'تذكر Wasly و Rekba و Open Tregna و Alger Go أنها تغطي العاصمة. ولا تنشر ETUSA أياً منها، ولم يستجب موقعها يوم التحقق.'],
      ['وفي وهران وقسنطينة وسطيف؟', 'يتحدث TrakiBus و Wahran Transport عن وهران، ويذكر ETUS Bus وهران وقسنطينة، ويذكر Open Tregna وهران وقسنطينة وسطيف. تحققوا من الخطوط المغطاة داخل التطبيق.'],
      ['ما هي التطبيقات الرسمية؟', `${joinAr(has('official'))} ينشرها المشغل حسب ما قرأناه.`],
      ['ما هي التطبيقات التي تذكر الموقع المباشر؟', `${joinAr(has('live'))}. ويأتي الموقع أحياناً من ركاب آخرين، ولم نجربه.`],
      ['ما هي التطبيقات التي تذكر الدفع عبر الإنترنت؟', `${joinAr(has('pay'))}. ويسمي MAHATATI و Air Algérie بطاقتي CIB والذهبية.`],
      ['ما هو موقع مشاركة السيارات بين المدن؟', `${joinAr(by('carpool'))}. ولتطبيقات VTC راجعوا قائمة تطبيقات سيارات الأجرة.`],
      ['ما هو تطبيق نقل البضائع؟', `${joinAr(by('freight'))} تربط المرسلين بالناقلين.`],
      ['هل يوجد تطبيق للنقل الجامعي؟', 'لم نجد صفحة MyBus يوم التحقق. وتذكر الأسئلة الشائعة في Rekba الحافلات الجامعية في العاصمة.'],
      ['كيف نطور تطبيق نقل؟', 'ابدؤوا بخط واحد ومواقيته الحقيقية، وبشاشة القابض أو السائق قبل شاشة المسافر، وبالبيع في الشباك وعبر الإنترنت من نفس مخزون المقاعد، ثم بالموقع. وتفصّل أدلتنا حول التذاكر ونقل المسافرين هذه المراحل.'],
      ['كيف أضيف تطبيقاً إلى هذه الصفحة؟', 'راسلوا contact@symloop.com مع رابط صفحة مؤرخة. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['نقل المسافرين: التذاكر والصندوق', VOYAGEURS], ['نقل البضائع: البرنامج', FRET], ['إنشاء منصة تذاكر', BILLET], ['إنشاء تطبيق «مثل أوبر»', COMME], ['تطبيقات سيارات الأجرة و VTC', '/applications-taxi-vtc-algerie/'], ['تتبع المركبات بـ GPS', '/suivi-gps-vehicules-algerie/'], ['تطبيقات جزائرية', '/applications-algeriennes/'], ['شركات تطبيقات الجوال', '/top-entreprises-developpement-application-algerie/'], ['ما تبنيه Symloop', '/services/mobile/']],
  },
};
export default function Page({ locale }) {
  return <SourceList locale={locale} slug="applications-transport-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND} serviceLabels={LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded hideCity itemType="WebSite" />;
}
export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
