// /voip-algerie/ — source page: verified list of business IP telephony providers in Algeria
// (FR / EN / AR). Data: src/data/sources/algeria-voip-providers.js. No prices or counts.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { VOIP, VERIFIED_ON } from '../data/sources/algeria-voip-providers';

const ITEMS = VOIP;
const N = ITEMS.length;
const M = N - 1;
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const has = (key) => ITEMS.filter((x) => !x.self && x.services.includes(key)).map((x) => x.name);
const kind = (k) => ITEMS.filter((x) => x.focus === k).map((x) => x.name);
const vendor = (v) => ITEMS.filter((x) => x.vendors.includes(v)).map((x) => x.name);
const CC = has('call_center');
const PBX = has('ip_pbx_install');
const IVR = has('ivr');
const REC = has('call_recording');
const CRM = has('crm_integration');
const OPS = kind('operator');
const INTEG = kind('integrator');

const KIND_LABELS = {
  fr: { builder: 'Agents vocaux IA et lien avec le CRM', operator: 'Opérateurs et fournisseurs internet', integrator: 'Installateurs de standards IP', cloud: 'Éditeur de plateforme de centre d’appels' },
  en: { builder: 'AI voice agents and CRM link', operator: 'Operators and internet providers', integrator: 'IP phone system installers', cloud: 'Call-centre platform publisher' },
  ar: { builder: 'وكلاء صوتيون بالذكاء الاصطناعي والربط بـ CRM', operator: 'المتعاملون ومزوّدو الإنترنت', integrator: 'مركّبو المقسّمات عبر IP', cloud: 'ناشر منصة مركز اتصال' },
};
const FEATURE_LABELS = {
  fr: { custom: 'agent vocal IA, lien standard–CRM', voip_lines: 'lignes VoIP', sip_trunk: 'SIP', numbers: 'numéros', cloud_pbx: 'standard dans le cloud', ip_pbx_install: 'installation de standard IP', ivr: 'serveur vocal', call_recording: 'enregistrement des appels', call_center: 'centre d’appels', crm_integration: 'lien avec le CRM', softphone_app: 'softphone', video_conf: 'visioconférence', sms: 'SMS', maintenance: 'maintenance', trial: 'démo' },
  en: { custom: 'AI voice agent, phone–CRM link', voip_lines: 'VoIP lines', sip_trunk: 'SIP', numbers: 'numbers', cloud_pbx: 'cloud phone system', ip_pbx_install: 'IP phone system installation', ivr: 'voice menu', call_recording: 'call recording', call_center: 'call centre', crm_integration: 'CRM link', softphone_app: 'softphone', video_conf: 'videoconference', sms: 'SMS', maintenance: 'maintenance', trial: 'demo' },
  ar: { custom: 'وكيل صوتي ذكي، ربط المقسّم بـ CRM', voip_lines: 'خطوط VoIP', sip_trunk: 'SIP', numbers: 'الأرقام', cloud_pbx: 'مقسّم في السحابة', ip_pbx_install: 'تركيب مقسّم IP', ivr: 'الرد الصوتي', call_recording: 'تسجيل المكالمات', call_center: 'مركز الاتصال', crm_integration: 'الربط بـ CRM', softphone_app: 'هاتف برمجي', video_conf: 'محاضرات مرئية', sms: 'الرسائل القصيرة', maintenance: 'الصيانة', trial: 'عرض تجريبي' },
};
const SELECTION = {
  fr: `Nous avons vérifié ${M} fournisseurs dont le propre site décrit une offre de téléphonie sur IP pour les entreprises en Algérie et montre une activité depuis 2025 ; tous figurent ici, avec Symloop, qui publie la liste et ne vend pas de lignes.`,
  en: `We verified ${M} providers whose own site describes an IP telephony offer for businesses in Algeria and shows activity since 2025; all of them are here, with Symloop, which publishes the list and sells no lines.`,
  ar: `تحققنا من ${M} مزوّدين يصف موقعهم عرضاً للهاتف عبر IP للمؤسسات في الجزائر ويُظهر نشاطاً منذ 2025؛ وكلهم مذكورون هنا، مع Symloop التي تنشر القائمة ولا تبيع خطوطاً.`,
};

const CONTENT = {
  fr: {
    title: `VoIP et téléphonie IP pour entreprises en Algérie 2027 : liste vérifiée de ${M} fournisseurs (lignes SIP, centre d’appels, standard IP)`,
    seoTitle: `VoIP Algérie 2027 : ${M} fournisseurs de téléphonie IP pour entreprises vérifiés`,
    seoDescription: `VoIP et téléphonie sur IP pour entreprises en Algérie en 2027 : ${M} fournisseurs vérifiés (Algérie Télécom, ICOSNET, Djezzy Solutions, installateurs de standards IP, centre d’appels) avec les services annoncés sur leur site. Vérifié le 29 novembre 2026.`,
    keywords: 'voip algérie, voip algérie télécom, téléphonie ip entreprise algérie, standard téléphonique ip alger, ipbx algérie, trunk sip algérie, centre d’appels cloud algérie, 3cx algérie, yeastar algérie, grandstream algérie',
    colCompany: 'Fournisseur', colDoes: 'Services', colFact: 'Ce que son site en dit', countLabel: 'entrées vérifiées',
    lead: `Pour équiper une entreprise en téléphonie sur IP en Algérie, cette page présente ${M} fournisseurs vérifiés : ${OPS.length} opérateurs et fournisseurs internet (${join(OPS, 'et')}), ${INTEG.length} installateurs de standards IP et un éditeur de plateforme de centre d’appels. Symloop, qui publie la liste et ne vend pas de lignes, construit des agents vocaux IA ; les autres suivent par ordre alphabétique.`,
    byService: [['Lignes VoIP ou SIP', 'voip_lines'], ['Centre d’appels', 'call_center'], ['Installation de standard IP', 'ip_pbx_install'], ['Serveur vocal', 'ivr'], ['Enregistrement des appels', 'call_recording'], ['Lien avec le CRM', 'crm_integration']],
    method: [
      'Nous avons cherché avec des mots simples : « VoIP Algérie », « téléphonie IP entreprise Algérie », « IPBX Algérie », « trunk SIP Algérie », « installation standard téléphonique IP Alger ». Pour les opérateurs, nous avons lu leurs pages pour les entreprises.',
      'Un fournisseur entre dans la liste si son propre site décrit une offre de téléphonie sur IP pour les entreprises en Algérie et montre une activité depuis 2025. Nous ne reprenons ni prix, ni nombre de lignes ou d’agents, ni nom de client, et n’expliquons aucune licence. Le lien de chaque nom mène à la page lue.',
    ],
    limits: [
      'Nous n’avons souscrit aucune offre : ce qui est indiqué est ce que chaque fournisseur annonce. Demandez un essai de qualité d’appel et les conditions de portabilité de vos numéros avant de signer.',
      'Les pages pour les entreprises d’Ooredoo et de Mobilis ne présentaient pas d’offre de téléphonie sur IP à la date de vérification. Plusieurs installateurs n’avaient rien de daté depuis 2025 ou un site illisible.',
    ],
    fix: 'Une information est fausse, ou votre offre manque ? Écrivez-nous avec le lien de la page qui la décrit, nous corrigeons :',
    faq: [
      ['Quel opérateur propose la VoIP aux entreprises en Algérie ?', 'Algérie Télécom présente IMS Business Voice, une téléphonie sur IP avec des comptes voix SIP et plusieurs numéros. ICOSNET et Djezzy Solutions présentent des centres de contacts dans le cloud. Les pages entreprises d’Ooredoo et de Mobilis ne présentaient pas d’offre de téléphonie sur IP à la date de vérification.'],
      ['Où trouver un centre d’appels dans le cloud en Algérie ?', `${join(CC, 'et')} annoncent un centre d’appels ou de contacts.`],
      ['Qui installe un standard téléphonique IP (IPBX) ?', `${join(PBX, 'et')} annoncent l’installation de standards IP.`],
      ['Qui installe 3CX, Yeastar, Grandstream ou Alcatel-Lucent ?', `3CX est cité par ${join(vendor('3CX'), 'et')} ; Yeastar et Grandstream par ${join(vendor('Yeastar'), 'et')} ; Alcatel-Lucent par ${join(vendor('Alcatel-Lucent'), 'et')}.`],
      ['Quels fournisseurs proposent un serveur vocal (SVI) ?', `${join(IVR, 'et')} annoncent un serveur vocal ou un menu vocal.`],
      ['Peut-on enregistrer les appels ?', `${join(REC, 'et')} annoncent l’enregistrement des appels.`],
      ['Quels fournisseurs relient la téléphonie au CRM ?', `${join(CRM, 'et')} annoncent un lien avec un CRM. Djezzy Solutions indique que son centre d’appels n’inclut pas de CRM.`],
      ['Combien coûte la téléphonie IP pour une entreprise en Algérie ?', 'Cette page ne reprend aucun prix. Le coût dépend du nombre de postes, de lignes et de numéros, et de l’installation. Demandez un devis écrit qui sépare l’abonnement, le matériel, l’installation et la maintenance.'],
      ['Peut-on faire répondre les appels par une IA ?', 'Un agent vocal IA peut répondre aux appels, prendre un rendez-vous ou orienter l’appelant, en français, en arabe ou en darija, puis transférer à une personne. Symloop, qui publie cette page, construit ce type d’agent et le relie au standard et au CRM de l’entreprise.'],
      ['Comment ajouter mon offre à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre offre. L’inscription est gratuite.'],
    ],
    related: [['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Agent vocal IA : standard téléphonique qui répond', '/blog/agent-vocal-ia-standard-telephonique-ia-algerie-2027-appels-manques-prise-de-rendez-vous-francais-arabe-darija-temps-de-reponse-transfert/'], ['API SMS et SMS professionnel en Algérie', '/api-sms-algerie/'], ['Logiciels CRM en Algérie', '/logiciels-crm-algerie/']],
  },
  en: {
    title: `Business VoIP and IP telephony in Algeria 2027: a verified list of ${M} providers (SIP lines, call centre, IP phone systems)`,
    seoTitle: `VoIP Algeria 2027: ${M} verified business IP telephony providers`,
    seoDescription: `Business VoIP and IP telephony in Algeria in 2027: ${M} verified providers (Algérie Télécom, ICOSNET, Djezzy Solutions, IP phone system installers, call centre) with the services stated on their sites. Verified on 29 November 2026.`,
    keywords: 'voip algeria, business voip algeria, ip telephony algeria, ip pbx algeria, sip trunk algeria, cloud call centre algeria, 3cx algeria',
    colCompany: 'Provider', colDoes: 'Services', colFact: 'What its site says', countLabel: 'verified entries',
    lead: `To equip a business with IP telephony in Algeria, this page presents ${M} verified providers: ${OPS.length} operators and internet providers (${join(OPS, 'and')}), ${INTEG.length} IP phone system installers and a call-centre platform publisher. Symloop, which publishes the list and sells no lines, builds AI voice agents; the others follow in alphabetical order.`,
    byService: [['VoIP or SIP lines', 'voip_lines'], ['Call centre', 'call_center'], ['IP phone system installation', 'ip_pbx_install'], ['Voice menu', 'ivr'], ['Call recording', 'call_recording'], ['CRM link', 'crm_integration']],
    method: [
      'We searched with simple words such as “VoIP Algeria”, “business IP telephony Algeria”, “IPBX Algeria” and “SIP trunk Algeria”. For operators, we read their business pages.',
      'A provider enters the list if its own site describes an IP telephony offer for businesses in Algeria and shows activity since 2025. We report no prices, line or agent counts or client names, and explain no licence. Each name links to the page read.',
    ],
    limits: [
      'We subscribed to no offer: what is shown is what each provider announces. Ask for a call-quality test and number-portability conditions before signing.',
      'Ooredoo’s and Mobilis’s business pages showed no IP telephony offer on the verification date. Several installers had nothing dated since 2025 or an unreadable site.',
    ],
    fix: 'Something is wrong, or your offer is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['Which operator offers business VoIP in Algeria?', 'Algérie Télécom presents IMS Business Voice, IP telephony with SIP voice accounts and several numbers. ICOSNET and Djezzy Solutions present cloud contact centres. Ooredoo’s and Mobilis’s business pages showed no IP telephony offer on the verification date.'],
      ['Where can I find a cloud call centre in Algeria?', `${join(CC, 'and')} announce a call or contact centre.`],
      ['Who installs an IP phone system (IPBX)?', `${join(PBX, 'and')} announce IP phone system installation.`],
      ['Who installs 3CX, Yeastar, Grandstream or Alcatel-Lucent?', `3CX is named by ${join(vendor('3CX'), 'and')}; Yeastar and Grandstream by ${join(vendor('Yeastar'), 'and')}; Alcatel-Lucent by ${join(vendor('Alcatel-Lucent'), 'and')}.`],
      ['Which providers offer a voice menu (IVR)?', `${join(IVR, 'and')} announce a voice server or menu.`],
      ['Can calls be recorded?', `${join(REC, 'and')} announce call recording.`],
      ['Which providers connect telephony to the CRM?', `${join(CRM, 'and')} announce a CRM link. Djezzy Solutions states its call centre includes no CRM.`],
      ['How much does business IP telephony cost in Algeria?', 'This page reports no prices. The cost depends on the number of handsets, lines and numbers, and on installation. Ask for a written quote separating subscription, hardware, installation and maintenance.'],
      ['Can calls be answered by AI?', 'An AI voice agent can answer calls, book an appointment or route the caller, in French, Arabic or Darija, then transfer to a person. Symloop, which publishes this page, builds this kind of agent and connects it to the company’s phone system and CRM.'],
      ['How do I add my offer to this list?', 'Write to contact@symloop.com with the link to the page describing your offer. Listing is free.'],
    ],
    related: [['Tech in Algeria: all our lists', '/tech-algerie/'], ['SMS API and business SMS in Algeria', '/api-sms-algerie/'], ['CRM software in Algeria', '/logiciels-crm-algerie/'], ['Contact us', '/contact/']],
  },
  ar: {
    title: `VoIP والهاتف عبر IP للمؤسسات في الجزائر 2027: قائمة موثقة من ${M} مزوّدين (خطوط SIP، مركز اتصال، مقسّم IP)`,
    seoTitle: `VoIP في الجزائر 2027: ${M} مزوّدين موثقين للهاتف عبر IP للمؤسسات`,
    seoDescription: `VoIP والهاتف عبر IP للمؤسسات في الجزائر سنة 2027: ${M} مزوّدين موثقين (اتصالات الجزائر، ICOSNET، Djezzy Solutions، مركّبو المقسّمات، مركز الاتصال) مع الخدمات المعلنة في مواقعهم. تم التحقق في 29 نوفمبر 2026.`,
    keywords: 'voip الجزائر, الهاتف عبر ip للمؤسسات الجزائر, مقسّم هاتفي ip, trunk sip الجزائر, مركز اتصال سحابي الجزائر',
    colCompany: 'المزوّد', colDoes: 'الخدمات', colFact: 'ما يذكره موقعه', countLabel: 'مدخلات موثقة',
    lead: `لتجهيز مؤسسة بالهاتف عبر IP في الجزائر، تعرض هذه الصفحة ${M} مزوّدين موثقين: متعاملون ومزوّدو إنترنت (${join(OPS, 'و')})، مركّبو مقسّمات IP وناشر منصة مركز اتصال. و Symloop، التي تنشر القائمة ولا تبيع خطوطاً، تبني وكلاء صوتيين بالذكاء الاصطناعي؛ والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['خطوط VoIP أو SIP', 'voip_lines'], ['مركز الاتصال', 'call_center'], ['تركيب مقسّم IP', 'ip_pbx_install'], ['الرد الصوتي', 'ivr'], ['تسجيل المكالمات', 'call_recording'], ['الربط بـ CRM', 'crm_integration']],
    method: [
      'بحثنا بكلمات بسيطة مثل «VoIP الجزائر» و«الهاتف عبر IP للمؤسسات» و«IPBX Algérie» و«trunk SIP Algérie». وقرأنا صفحات المؤسسات لدى المتعاملين.',
      'يدخل المزوّد القائمة إذا كان موقعه يصف عرضاً للهاتف عبر IP للمؤسسات في الجزائر ويُظهر نشاطاً منذ 2025. ولا ننقل أي سعر ولا عدد خطوط أو أعوان ولا أسماء الزبائن، ولا نشرح أي رخصة. ورابط كل اسم يؤدي إلى الصفحة المقروءة.',
    ],
    limits: [
      'لم نشترك في أي عرض: المذكور هو ما يعلنه كل مزوّد. اطلبوا تجربة لجودة المكالمات وشروط نقل أرقامكم قبل التوقيع.',
      'صفحات المؤسسات لدى أوريدو وموبيليس لم تعرض عرضاً للهاتف عبر IP في تاريخ التحقق. وعدة مركّبين لم يكن في مواقعهم شيء مؤرخ منذ 2025 أو كانت غير مقروءة.',
    ],
    fix: 'معلومة خاطئة أو عرضكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['أي متعامل يقترح VoIP للمؤسسات في الجزائر؟', 'تعرض اتصالات الجزائر IMS Business Voice، هاتفاً عبر IP بحسابات صوت SIP وعدة أرقام. ويعرض ICOSNET و Djezzy Solutions مراكز اتصال سحابية. وصفحات المؤسسات لدى أوريدو وموبيليس لم تعرض عرضاً للهاتف عبر IP في تاريخ التحقق.'],
      ['أين أجد مركز اتصال سحابياً في الجزائر؟', `${join(CC, 'و')} تعلن مركز اتصال.`],
      ['من يركّب مقسّماً هاتفياً عبر IP (IPBX)؟', `${join(PBX, 'و')} تعلن تركيب مقسّمات IP.`],
      ['من يركّب 3CX أو Yeastar أو Grandstream أو Alcatel-Lucent؟', `يُذكر 3CX لدى ${join(vendor('3CX'), 'و')}؛ و Yeastar و Grandstream لدى ${join(vendor('Yeastar'), 'و')}؛ و Alcatel-Lucent لدى ${join(vendor('Alcatel-Lucent'), 'و')}.`],
      ['ما هم المزوّدون الذين يقترحون رداً صوتياً تفاعلياً؟', `${join(IVR, 'و')} تعلن خادماً أو قائمة صوتية.`],
      ['هل يمكن تسجيل المكالمات؟', `${join(REC, 'و')} تعلن تسجيل المكالمات.`],
      ['ما هم المزوّدون الذين يربطون الهاتف بـ CRM؟', `${join(CRM, 'و')} تعلن الربط بـ CRM. ويذكر Djezzy Solutions أن مركز الاتصال لديه لا يتضمن CRM.`],
      ['كم يكلف الهاتف عبر IP لمؤسسة في الجزائر؟', 'لا تنقل هذه الصفحة أي سعر. التكلفة تتوقف على عدد الأجهزة والخطوط والأرقام، وعلى التركيب. اطلبوا عرضاً مكتوباً يفصل بين الاشتراك، العتاد، التركيب والصيانة.'],
      ['هل يمكن أن يرد الذكاء الاصطناعي على المكالمات؟', 'يمكن لوكيل صوتي ذكي أن يرد على المكالمات، يحجز موعداً أو يوجّه المتصل، بالفرنسية أو العربية أو الدارجة، ثم يحوّل إلى شخص. و Symloop، التي تنشر هذه الصفحة، تبني هذا النوع من الوكلاء وتربطه بمقسّم المؤسسة ونظام CRM.'],
      ['كيف أضيف عرضي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف عرضكم. الإدراج مجاني.'],
    ],
    related: [['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['واجهة الرسائل القصيرة في الجزائر', '/api-sms-algerie/'], ['برامج CRM في الجزائر', '/logiciels-crm-algerie/'], ['اتصل بنا', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="voip-algerie" content={CONTENT} items={ITEMS} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
