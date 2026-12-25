// Verified dataset: software used in Algeria to manage a company's vehicles or its transport work.
//
// Method: each fact below was read on the publisher's own website on the date in VERIFIED_ON; `url` is
// the main page read. Search results were leads only. What a page does not state is left out. Prices,
// ratings, customer numbers and compliance claims are never reported, and no person is named. No ranking.
// To correct or add an entry: contact@symloop.com.
//
// focus:    builder | fleet (the company's own vehicles) | transport (trips and orders) | both
// services: keys of FEATURE_LABELS in the page; at least three besides gps, driverapp, offline, reports
// runs:     where it runs, only when stated: windows | web | android
// data:     where the data is kept, only when stated: pc | cloud | choice (cloud or the customer's server)
// offer:    trial | demo (announced on the page)
// machines: construction machines are named; general: a module of a wider management suite
// gpsfirst: a tracking service first, whose page also describes fleet management
// arabic:   the pages say the interface exists in Arabic
// Left out: tracking only; rental agencies; taxis; parcel delivery companies; freight exchanges; garages;
// pages repeated country by country with no office in Algeria; pages that do not mention Algeria; sites
// that did not load.

export const VERIFIED_ON = '2026-12-26';

const RUNS = { windows: 'Windows', web: { fr: 'navigateur web', en: 'web browser', ar: 'متصفح الويب' }, android: 'Android' };
const T = {
  fr: { general: 'Module d’un logiciel de gestion plus large.', gpsfirst: 'D’abord un service de suivi GPS ; ses pages décrivent aussi la gestion du parc.', machines: 'Les engins sont cités.', runs: 'Fonctionne sur : ', sep: ', ', arabic: 'Interface en arabe annoncée.', trial: 'Essai annoncé.', demo: 'Démonstration annoncée.', data: { pc: 'Données gardées sur l’ordinateur de l’entreprise.', cloud: 'Proposé en ligne, hébergé par l’éditeur.', choice: 'En ligne ou sur votre serveur.' } },
  en: { general: 'A module of a wider management suite.', gpsfirst: 'A GPS tracking service first; its pages also describe fleet management.', machines: 'Machines are named.', runs: 'Runs on: ', sep: ', ', arabic: 'An Arabic interface is announced.', trial: 'A trial is announced.', demo: 'A demo is announced.', data: { pc: 'Data kept on the company’s own computer.', cloud: 'Offered online, hosted by the publisher.', choice: 'Online or on your server.' } },
  ar: { general: 'وحدة ضمن برنامج تسيير أوسع.', gpsfirst: 'خدمة تتبع GPS أولاً، وتصف صفحاته أيضاً تسيير الحظيرة.', machines: 'تُذكر الآليات.', runs: 'يعمل على: ', sep: '، ', arabic: 'تُعلن واجهة بالعربية.', trial: 'تُعلن نسخة تجريبية.', demo: 'يُعلن عرض توضيحي.', data: { pc: 'المعطيات محفوظة على حاسوب المؤسسة.', cloud: 'معروض عبر الإنترنت باستضافة الناشر.', choice: 'عبر الإنترنت أو على خادمكم.' } },
};
// The note of each row is assembled from the fields above, so that the three languages say the same thing.
const noteOf = (x, L) => {
  const t = T[L];
  const parts = [];
  if (x.general) parts.push(t.general);
  if (x.gpsfirst) parts.push(t.gpsfirst);
  if (x.extra) parts.push(x.extra[L]);
  if (x.machines && !(x.extra && x.extra.fr.includes('engins'))) parts.push(t.machines);
  if (x.runs) parts.push(`${t.runs}${x.runs.map((k) => (typeof RUNS[k] === 'string' ? RUNS[k] : RUNS[k][L])).join(t.sep)}.`);
  if (x.data) parts.push(t.data[x.data]);
  if (x.arabic) parts.push(t.arabic);
  if (x.offer) parts.push(t[x.offer]);
  return parts.join(' ');
};

const ROWS = [
  { name: 'ALGPS', url: 'https://algps.dz/service/entretien-maintenance-preventive/', city: 'alger', focus: 'fleet', services: ['assignment', 'drivers', 'deadlines', 'maintenance', 'gps'], gpsfirst: true,
    extra: { fr: 'Les alertes d’échéance citées concernent l’entretien.', en: 'The due-date alerts named concern servicing.', ar: 'تنبيهات الآجال المذكورة تخص الصيانة.' } },
  { name: 'Almawarid', url: 'https://almawarid.app/blog/logiciel-gestion-flotte-automobile-algerie/', city: 'oran', focus: 'both', services: ['vehiclefile', 'assignment', 'drivers', 'deadlines', 'maintenance', 'fuel', 'costs', 'accidents', 'trips', 'advances', 'offline', 'reports'], runs: ['web', 'android', 'windows'], offer: 'trial', general: true,
    extra: { fr: 'L’ordre de mission s’imprime ou s’envoie au chauffeur sur WhatsApp. Le travail sans Internet vaut pour la version Windows.', en: 'The trip order is printed or sent to the driver on WhatsApp. Work without the internet applies to the Windows version.', ar: 'يُطبع أمر المهمة أو يُرسل إلى السائق عبر WhatsApp. والعمل بلا إنترنت يخص نسخة Windows.' } },
  { name: 'BatiParc Pro', by: 'APPDZ', url: 'https://batiparc.appdz.app/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'assignment', 'drivers', 'deadlines', 'maintenance', 'parts', 'fuel', 'offline', 'reports'], runs: ['windows'], data: 'pc', offer: 'trial', machines: true,
    extra: { fr: 'Fait pour les engins et les camions de chantier, avec les heures moteur.', en: 'Made for construction machines and site trucks, with engine hours.', ar: 'مخصص لآليات وشاحنات الورشات، مع ساعات المحرك.' } },
  { name: 'Belive', url: 'https://www.belive.com.tn/belive-algerie/', city: 'alger', focus: 'fleet', services: ['deadlines', 'maintenance', 'fuel', 'costs', 'gps', 'reports'], offer: 'demo', gpsfirst: true,
    extra: { fr: 'Éditeur tunisien avec un bureau à Alger.', en: 'Tunisian publisher with an office in Algiers.', ar: 'ناشر تونسي له مكتب في الجزائر العاصمة.' } },
  { name: 'Buyini ERP', url: 'https://buyini.com/modules/vehicle-fleet', focus: 'fleet', services: ['vehiclefile', 'assignment', 'drivers', 'maintenance', 'fuel', 'costs'], offer: 'trial', general: true,
    extra: { fr: 'Les fonctions sont citées en titres courts, sans détail.', en: 'The functions are named in short titles, without detail.', ar: 'تُذكر الوظائف في عناوين قصيرة دون تفصيل.' } },
  { name: 'CAFYB FMS', by: 'CAFYB', url: 'https://www.cafyb.com/gestion-de-parc-auto/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'assignment', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'gps'], offer: 'demo',
    extra: { fr: 'Carburant en espèces, par bons, citerne ou carte Naftal. Le GPS passe par vos propres boîtiers.', en: 'Fuel in cash, by voucher, tank or Naftal card. GPS goes through your own trackers.', ar: 'الوقود نقداً أو بالقسائم أو الصهريج أو بطاقة نفطال. ويمر GPS عبر أجهزتكم الخاصة.' } },
  { name: 'CAFYB TMS', by: 'CAFYB', url: 'https://www.cafyb.com/gestion-de-transport/', city: 'alger', focus: 'both', services: ['assignment', 'deadlines', 'maintenance', 'fuel', 'accidents', 'trips', 'orders', 'billing', 'margin', 'advances', 'gps'], data: 'cloud', offer: 'demo',
    extra: { fr: 'La sous-traitance est comprise dans le calcul du voyage.', en: 'Subcontracting is included in the trip’s figures.', ar: 'تدخل المناولة في حساب الرحلة.' } },
  { name: 'Dido', by: 'Sindan Solutions', url: 'https://sindansolutions.com/logiciel-gestion-parc-roulant/', focus: 'both', services: ['vehiclefile', 'assignment', 'drivers', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'accidents', 'trips', 'advances', 'gps', 'reports'], runs: ['web'], offer: 'demo', machines: true, general: true,
    extra: { fr: 'La position GPS est un module en option. Page datée du 22 décembre 2026.', en: 'GPS position is an optional module. Page dated 22 December 2026.', ar: 'موقع GPS وحدة اختيارية. والصفحة مؤرخة في 22 ديسمبر 2026.' } },
  { name: 'Driveoryx', by: 'Elbiometria Solution', url: 'https://elbiometriasolution.com/solutions/gestion-parc-automobile/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'assignment', 'deadlines', 'maintenance', 'fuel', 'costs', 'accidents', 'reports'], offer: 'demo',
    extra: { fr: 'Chaque véhicule est identifié par un code QR.', en: 'Each vehicle is identified by a QR code.', ar: 'تُعرَّف كل مركبة برمز QR.' } },
  { name: 'Ecoleme', url: 'https://ecoleme.com/transport-scolaire', city: 'oran', focus: 'transport', services: ['assignment', 'routes', 'passengers', 'billing', 'gps', 'driverapp'], offer: 'demo',
    extra: { fr: 'Transport scolaire seulement : module d’un logiciel pour écoles privées.', en: 'School transport only: a module of software for private schools.', ar: 'النقل المدرسي فقط: وحدة ضمن برنامج للمدارس الخاصة.' } },
  { name: 'Geoflotte', by: 'i2B', url: 'https://www.geoflotte.com/fr/solutions', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'deadlines', 'maintenance', 'fuel', 'trips', 'gps', 'reports'], machines: true, gpsfirst: true,
    extra: { fr: 'Les bons d’essence sont cités.', en: 'Fuel vouchers are named.', ar: 'تُذكر قسائم الوقود.' } },
  { name: 'GestFlotte', by: 'AZ TECH', url: 'https://www.aztechdz.com/gestion-flotte-vehicules/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'reports'],
    extra: { fr: 'Rapports exportés en Excel.', en: 'Reports exported to Excel.', ar: 'تقارير تُصدَّر إلى Excel.' } },
  { name: 'GestiumERP', by: 'CIRTASOFT', url: 'https://www.cirtait.com/logiciel-parc-roulant/', focus: 'both', services: ['vehiclefile', 'assignment', 'drivers', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'accidents', 'trips', 'reports'], offer: 'demo', general: true, arabic: true,
    extra: { fr: 'Cartes carburant et carnets de bons numérotés.', en: 'Fuel cards and numbered voucher books.', ar: 'بطاقات الوقود ودفاتر القسائم المرقمة.' } },
  { name: 'GesTrans', by: 'AZ TECH', url: 'https://www.aztechdz.com/gestrans/', city: 'alger', focus: 'transport', services: ['drivers', 'fuel', 'trips', 'orders', 'waybill', 'advances', 'reports'], runs: ['windows'],
    extra: { fr: 'Page ancienne : Windows XP y est donné comme configuration minimale.', en: 'Old page: it gives Windows XP as the minimum configuration.', ar: 'صفحة قديمة: تذكر Windows XP كحد أدنى للتشغيل.' } },
  { name: 'Global Tech Security', url: 'https://globaltechsecurity.dz/', focus: 'fleet', services: ['deadlines', 'maintenance', 'costs', 'gps', 'driverapp', 'reports'], gpsfirst: true,
    extra: { fr: 'Le conducteur fait le contrôle du véhicule sur son téléphone.', en: 'The driver checks the vehicle on their phone.', ar: 'يفحص السائق المركبة على هاتفه.' } },
  { name: 'Gmax', by: 'KimaSoft', url: 'https://www.kimasofts.com/produit/gmax', city: 'bejaia', focus: 'both', services: ['maintenance', 'parts', 'fuel', 'costs', 'accidents', 'trips', 'orders', 'routes', 'billing', 'gps', 'reports'], runs: ['web'], data: 'choice', offer: 'demo',
    extra: { fr: 'L’affrètement et la sous-traitance sont cités.', en: 'Chartering and subcontracting are named.', ar: 'يُذكر الاستئجار والمناولة.' } },
  { name: 'GPA', by: 'Bougeo', url: 'https://bougeo.dz/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'maintenance', 'costs', 'reports'], machines: true,
    extra: { fr: 'La position GPS et les alertes d’échéance sont dans une autre application de l’éditeur.', en: 'GPS position and due-date alerts are in another application from the publisher.', ar: 'موقع GPS وتنبيهات الآجال موجودة في تطبيق آخر للناشر.' } },
  { name: 'Intel Dev Software', by: 'Intel Dev Software Algérie', url: 'https://comdevweb.inteldevsoft.com/module_detail/parc_auto', focus: 'fleet', services: ['vehiclefile', 'assignment', 'deadlines', 'maintenance', 'fuel', 'costs', 'reports'], offer: 'demo', general: true },
  { name: 'MEGA TMS', by: 'Megasoft', url: 'https://megasoft-office.com/digital/tms/', city: 'alger', focus: 'transport', services: ['trips', 'orders', 'waybill', 'routes', 'gps', 'driverapp', 'reports'], offer: 'demo',
    extra: { fr: 'Pour une entreprise qui expédie sans flotte propre : les missions vont aux transporteurs qu’elle choisit.', en: 'For a company that ships without its own fleet: trips go to the carriers it chooses.', ar: 'لمؤسسة ترسل بضائعها دون أسطول خاص بها: تذهب المهام إلى الناقلين الذين تختارهم.' } },
  { name: 'MyndFleet', by: 'MYNDALL', url: 'https://fleet.myndall.com/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'assignment', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'accidents', 'reports'], offer: 'demo', machines: true,
    extra: { fr: 'La position GPS et l’application du chauffeur sont annoncées pour plus tard : elles ne sont pas cochées.', en: 'GPS position and the driver’s application are announced for later: they are not ticked.', ar: 'موقع GPS وتطبيق السائق معلنان لوقت لاحق، لذلك لم نؤشّرهما.' } },
  { name: 'ParkGest', by: 'Treedoxa', url: 'https://treedoxa.com.dz/produit/parkgest-gestion-de-votre-park-automobile/', focus: 'fleet', services: ['vehiclefile', 'assignment', 'drivers', 'deadlines', 'maintenance', 'offline', 'reports'], runs: ['windows'], data: 'pc', offer: 'trial', machines: true,
    extra: { fr: 'Interface en français.', en: 'Interface in French.', ar: 'الواجهة بالفرنسية.' } },
  { name: 'SELTYGO TMS', by: 'SELTYGO', url: 'https://seltygo.com/un-tms-concu-pour-le-transport-et-la-logistique-en-algerie/', city: 'alger', focus: 'transport', services: ['drivers', 'costs', 'trips', 'orders', 'waybill', 'routes', 'billing', 'margin', 'gps', 'driverapp', 'reports'], offer: 'demo',
    extra: { fr: 'La bourse de fret du même éditeur n’est pas prise en compte ici.', en: 'The same publisher’s freight exchange is not taken into account here.', ar: 'لا تُحتسب هنا بورصة الشحن التابعة للناشر نفسه.' } },
  { name: 'Silwane Parc', by: 'IntelliX Group', url: 'https://www.intellixgroup.com/fr/gestion-de-parc-automobile-en-ligne-intellix-iparc', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'drivers', 'maintenance'], offer: 'trial', machines: true,
    extra: { fr: 'Le site dit que le logiciel s’utilise sur ordinateur et sur mobile, sans nommer les systèmes.', en: 'The site says the software is used on a computer and on mobile, without naming the systems.', ar: 'يقول الموقع إن البرنامج يُستعمل على الحاسوب والهاتف، دون ذكر الأنظمة.' } },
  { name: 'TESPAS', url: 'https://www.tespas.com/tespas/notre-offre/', city: 'alger', focus: 'fleet', services: ['assignment', 'drivers', 'maintenance', 'gps', 'reports'], gpsfirst: true },
  { name: 'TMS ITHRYTEC', by: 'ITHRYTEC', url: 'https://www.ithrytec.com/odoo/tms', city: 'alger', focus: 'transport', services: ['assignment', 'trips', 'orders', 'waybill', 'billing', 'margin', 'gps', 'reports'], offer: 'demo', arabic: true,
    extra: { fr: 'Module pour Odoo, pour le transport maritime et routier.', en: 'A module for Odoo, for sea and road transport.', ar: 'وحدة لبرنامج Odoo للنقل البحري والبري.' } },
  { name: 'Trac-DZ', by: 'COMPOS Solutions & Intégrations', url: 'https://www.compos-dz.com/trac-dz/', city: 'alger', focus: 'fleet', services: ['vehiclefile', 'assignment', 'drivers', 'deadlines', 'maintenance', 'fuel', 'costs', 'accidents', 'gps', 'offline'], runs: ['windows'], data: 'pc', offer: 'demo', arabic: true,
    extra: { fr: 'Les amendes sont rattachées au chauffeur du jour. La location de véhicules est un module en option.', en: 'Fines are linked to that day’s driver. Vehicle rental is an optional module.', ar: 'تُربط المخالفات بسائق ذلك اليوم. وكراء المركبات وحدة اختيارية.' } },
  { name: 'WahSoft ERP', by: 'WahSoft', url: 'https://wahsoft.com/logiciel-gestion-flotte-algerie', city: 'oran', focus: 'both', services: ['vehiclefile', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'accidents', 'trips', 'billing', 'margin'], runs: ['web'], general: true, machines: true,
    extra: { fr: 'Les voyages et leur facturation viennent du module de pesage.', en: 'Trips and their billing come from the weighing module.', ar: 'الرحلات وفوترتها تأتي من وحدة الوزن.' } },
  { name: 'WINTRANS', by: 'BIG Informatique', url: 'https://biginformatique.com/produits/gestion-de-transport', city: 'annaba', focus: 'both', services: ['vehiclefile', 'deadlines', 'maintenance', 'parts', 'fuel', 'costs', 'accidents', 'trips', 'orders', 'billing', 'reports'], runs: ['windows'], offer: 'demo',
    extra: { fr: 'Les cuves de gasoil et les pneus sont cités.', en: 'Diesel tanks and tyres are named.', ar: 'تُذكر خزانات المازوت والعجلات.' } },
];

export const FLEET_SOFTWARE = [
  { name: 'Symloop', url: 'https://symloop.com/services/', city: 'alger', focus: 'builder', self: true, services: ['custom'],
    note: { fr: 'Ne vend pas de logiciel de transport prêt à l’emploi : construit des logiciels, des applications iOS et Android et des plateformes web sur mesure, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines et le code au nom du client, avec des équipes à Alger et à Sétif.', en: 'It sells no ready-made transport software: it builds custom software, iOS and Android apps and web platforms, with a written scope before starting, a demo every two weeks and the code in the client’s name, with teams in Algiers and Sétif.', ar: 'لا تبيع برنامج نقل جاهزاً: تبني برمجيات وتطبيقات iOS وAndroid ومنصات ويب على المقاس، بنطاق مكتوب قبل البدء وعرض كل أسبوعين والكود باسم الزبون، بفرق في الجزائر العاصمة وسطيف.' } },
  ...ROWS.map((x) => ({ ...x, note: { fr: noteOf(x, 'fr'), en: noteOf(x, 'en'), ar: noteOf(x, 'ar') } })),
];
