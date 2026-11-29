// Verified dataset: business IP telephony providers in Algeria (VoIP lines, SIP, contact-centre
// platforms, IP-PBX installation).
//
// Method: each fact below was read on the provider's own website (business pages) on the date in
// VERIFIED_ON; `url` is the page read. Directories and news were leads only. What a site does not
// state is left out. Prices, numbers of clients, lines or agents and client names are never
// reported, and no law or licence is explained. No ranking, no personal data.
// To correct or add an entry: contact@symloop.com.
//
// focus:    builder | operator (telecom or internet operator) | integrator (installs IP-PBX and
//           phone systems) | cloud (publisher of a call-centre platform)
// city:     as the site states it (shown as written)
// services: voip_lines, sip_trunk, numbers, cloud_pbx, ip_pbx_install, ivr, call_recording,
//           call_center, crm_integration, softphone_app, video_conf, sms, maintenance, trial
// vendors:  telephony vendors the site names
// Entries without a `note` are verified but not shown on the page.

export const VERIFIED_ON = '2026-11-29';

export const VOIP = [
  { name: 'Symloop', url: 'https://symloop.com/services/', city: 'alger', focus: 'builder', self: true, vendors: [], services: ['custom'],
    note: { fr: 'Éditeur de cette liste. Ne vend ni lignes ni standard téléphonique : société de logiciel qui construit des agents vocaux IA (accueil, prise de rendez-vous, en français, arabe et darija) et relie le standard existant au CRM, avec des équipes à Alger et à Sétif.', en: 'Publisher of this list. It sells no lines or phone system: a software company building AI voice agents (reception, appointment booking, in French, Arabic and Darija) and connecting the existing phone system to the CRM, with teams in Algiers and Sétif.', ar: 'ناشر هذه القائمة. لا تبيع خطوطاً ولا مقسّماً هاتفياً: شركة برمجيات تبني وكلاء صوتيين بالذكاء الاصطناعي (الاستقبال، حجز المواعيد، بالفرنسية والعربية والدارجة) وتربط المقسّم الموجود بنظام CRM، بفرق في الجزائر العاصمة وسطيف.' } },
  { name: 'Algérie Télécom', url: 'https://www.algerietelecom.dz/fr/entreprises/ims-business-voice-prod300', city: null, focus: 'operator', vendors: [], services: ['voip_lines', 'sip_trunk', 'numbers', 'call_center', 'ivr', 'crm_integration', 'video_conf'],
    note: { fr: 'L’espace entreprises présente IMS Business Voice, une téléphonie sur IP qui fournit des comptes voix SIP avec plusieurs numéros, ainsi que des offres séparées de centre de contacts et de visioconférence.', en: 'The business section presents IMS Business Voice, IP telephony providing SIP voice accounts with several numbers, plus separate contact-centre and videoconference offers.', ar: 'يعرض فضاء المؤسسات IMS Business Voice، هاتفاً عبر IP يوفّر حسابات صوت SIP بعدة أرقام، إضافة إلى عروض منفصلة لمركز الاتصال والمحاضرات المرئية.' } },
  { name: 'COMPUSAVE', url: 'https://compusave.dz/', city: 'Cyber Parc (Alger)', focus: 'cloud', vendors: [], services: ['call_center', 'ivr', 'crm_integration', 'trial'],
    note: { fr: 'Éditeur algérien dont le produit Call360 associe téléphonie sur IP, serveur vocal interactif, routage IPBX, gestion de centre d’appels et CRM intégré ; une démonstration est proposée.', en: 'Algerian publisher whose Call360 product combines IP telephony, interactive voice response, IPBX routing, call-centre management and a built-in CRM; a demo is offered.', ar: 'ناشر جزائري يجمع منتجه Call360 بين الهاتف عبر IP، الرد الصوتي التفاعلي، توجيه IPBX، تسيير مركز الاتصال و CRM مدمج؛ ويُقترح عرض تجريبي.' } },
  { name: 'Djezzy Solutions', by: 'Djezzy', url: 'https://solutions.djezzy.dz/fr/ccass', city: null, focus: 'operator', vendors: [], services: ['call_center', 'call_recording', 'video_conf'],
    note: { fr: 'Le portail entreprises propose un centre d’appels en mode SaaS avec enregistrement des appels et supervision en temps réel ; la FAQ indique qu’aucun CRM n’est inclus.', en: 'The business portal offers a call centre as a service (SaaS) with call recording and real-time supervision; the FAQ states no CRM is included.', ar: 'تقترح بوابة المؤسسات مركز اتصال كخدمة (SaaS) بتسجيل المكالمات والإشراف في الوقت الحقيقي؛ وتذكر الأسئلة الشائعة أنه لا يتضمن CRM.' } },
  { name: 'Full IT DZ', url: 'https://fullitdz.com/services/telephonie-ip/', city: 'Meftah (Blida)', focus: 'integrator', vendors: ['Alcatel-Lucent'], services: ['ip_pbx_install', 'voip_lines', 'maintenance'],
    note: { fr: 'Installe, met en service, répare et entretient des standards IPBX et PABX Alcatel-Lucent, avec téléphones SIP et DECT et interconnexion de sites, dans plusieurs wilayas.', en: 'Installs, commissions, repairs and maintains Alcatel-Lucent IPBX and PABX systems, with SIP and DECT phones and site interconnection, in several wilayas.', ar: 'تركّب وتشغّل وتصلح وتصون مقسّمات IPBX و PABX من Alcatel-Lucent، بهواتف SIP و DECT وربط المواقع، في عدة ولايات.' } },
  { name: 'ICOSNET', url: 'https://icosnet.com.dz/solution-centre-de-contacts/', city: 'Chéraga', focus: 'operator', vendors: ['Vocalcom'], services: ['call_center', 'ivr', 'call_recording', 'crm_integration', 'sms', 'softphone_app', 'video_conf'],
    note: { fr: 'Présente un centre de contacts dans le cloud fondé sur Vocalcom, avec serveur vocal, enregistrement et connecteurs CRM, ainsi qu’un outil d’appel en un clic, un softphone et une solution de visioconférence.', en: 'Presents a cloud contact centre built on Vocalcom, with voice server, recording and CRM connectors, plus a click-to-call tool, a softphone and a videoconference solution.', ar: 'يعرض مركز اتصال سحابياً مبنياً على Vocalcom، بخادم صوتي، تسجيل وموصلات CRM، إضافة إلى أداة اتصال بنقرة، هاتف برمجي وحل للمحاضرات المرئية.' } },
  { name: 'INITOne', url: 'https://initone.dz/voip-algerie/solution-telephonie/', city: 'Kouba', focus: 'integrator', vendors: ['3CX', 'Zycoo', 'Cisco'], services: ['ip_pbx_install', 'cloud_pbx', 'video_conf'],
    note: { fr: 'Décrit la téléphonie sur IP avec standard installé sur place ou hébergé dans le cloud, des passerelles VoIP et des téléphones IP, en nommant les systèmes 3CX et Zycoo.', en: 'Describes IP telephony with an on-site or cloud-hosted phone system, VoIP gateways and IP phones, naming 3CX and Zycoo systems.', ar: 'يصف الهاتف عبر IP بمقسّم مثبت في الموقع أو مستضاف في السحابة، بوابات VoIP وهواتف IP، مع ذكر أنظمة 3CX و Zycoo.' } },
  { name: 'TEI', by: 'Téléphonie Électrotech Informatique', url: 'https://www.telephonie-electrotech-installation.dz/services/reseau-informatique-telecom-cctv', city: 'blida', focus: 'integrator', vendors: ['Grandstream', 'Yeastar', 'Asterisk', 'Cisco', 'Panasonic'], services: ['ip_pbx_install', 'ivr'],
    note: { fr: 'Installe des standards IPBX et PABX avec serveur vocal, files d’attente et liaisons entre sites pour hôtels, cliniques et entreprises, et indique intervenir dans toutes les wilayas.', en: 'Installs IPBX and PABX systems with voice menus, queues and links between sites for hotels, clinics and businesses, and states it covers all wilayas.', ar: 'يركّب مقسّمات IPBX و PABX برد صوتي وطوابير انتظار وربط بين المواقع للفنادق والعيادات والمؤسسات، ويذكر أنه يتدخل في كل الولايات.' } },
];
