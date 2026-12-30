// /logiciels-laboratoire-analyses-medicales-algerie/ — source page: verified list of medical analysis
// laboratory software offered in Algeria (FR / EN / AR). Data:
// src/data/sources/algeria-laboratory-software.js. Every count covers only the software checked against
// the criteria; Symloop is listed in addition and not counted. No prices, no medical or legal advice.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { LABORATORY_SOFTWARE, VERIFIED_ON } from '../data/sources/algeria-laboratory-software';

const GUIDE = '/blog/logiciel-laboratoire-analyses-medicales-algerie-2027-tubes-code-barres-automates-validation-compte-rendu-whatsapp/';
const HOSPITAL = '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/';
const CHECKED = LABORATORY_SOFTWARE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const ALL = names(CHECKED);

const KIND_LABELS = {
  fr: { builder: 'Sur mesure', lab: 'Fait pour les laboratoires d’analyses', suite: 'Logiciel de clinique ou de gestion avec un module laboratoire', foreign: 'Logiciel étranger proposé par un intégrateur algérien' },
  en: { builder: 'Custom-built', lab: 'Made for analysis laboratories', suite: 'Clinic or management software with a laboratory module', foreign: 'Foreign software offered by an Algerian integrator' },
  ar: { builder: 'على المقاس', lab: 'مخصص لمخابر التحاليل', suite: 'برنامج مصحة أو تسيير له وحدة للمخبر', foreign: 'برنامج أجنبي تقدّمه شركة إدماج جزائرية' },
};
const FEATURE_LABELS = {
  fr: { custom: 'prélèvements, automates, validation et comptes rendus selon l’organisation de votre laboratoire', analysers: 'liaison avec les automates', twoway: 'liaison dans les deux sens', barcode: 'étiquettes code-barres', refs: 'valeurs de référence', validation: 'validation des résultats', online: 'résultats en ligne', notify: 'SMS, e-mail ou WhatsApp', history: 'historique du patient', qc: 'contrôle qualité', sub: 'analyses sous-traitées', reagents: 'stock de réactifs', multi: 'plusieurs sites', doctor: 'accès ou envoi au prescripteur', billing: 'facturation', audit: 'trace des actions', esign: 'signature électronique', onsite: 'installé au laboratoire', web: 'en ligne', arabic: 'en arabe' },
  en: { custom: 'samples, analysers, validation and reports built around the way your laboratory works', analysers: 'connection with analysers', twoway: 'two-way connection', barcode: 'bar-code labels', refs: 'reference values', validation: 'validation of results', online: 'results online', notify: 'SMS, e-mail or WhatsApp', history: 'patient history', qc: 'quality control', sub: 'subcontracted analyses', reagents: 'reagent stock', multi: 'several sites', doctor: 'access for or sending to the prescriber', billing: 'billing', audit: 'record of actions', esign: 'electronic signature', onsite: 'installed in the laboratory', web: 'online', arabic: 'in Arabic' },
  ar: { custom: 'العينات والأجهزة والمصادقة والتقارير حسب تنظيم مخبركم', analysers: 'ربط بالأجهزة', twoway: 'ربط في الاتجاهين', barcode: 'ملصقات بالرمز الشريطي', refs: 'القيم المرجعية', validation: 'المصادقة على النتائج', online: 'النتائج عبر الإنترنت', notify: 'SMS أو بريد أو WhatsApp', history: 'سجل المريض', qc: 'مراقبة الجودة', sub: 'التحاليل المسندة إلى مخابر أخرى', reagents: 'مخزون الكواشف', multi: 'عدة مواقع', doctor: 'وصول الطبيب الواصف أو الإرسال إليه', billing: 'الفوترة', audit: 'أثر العمليات', esign: 'توقيع إلكتروني', onsite: 'مثبَّت في المخبر', web: 'عبر الإنترنت', arabic: 'بالعربية' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} logiciels qui remplissent trois conditions le 24 décembre 2026 : le site s’ouvre en connexion sécurisée ; une page visible décrit l’usage par un laboratoire d’analyses médicales et nomme au moins deux fonctions propres à ce travail ; un lien avec l’Algérie est affiché, par l’éditeur ou par un intégrateur algérien. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels sur mesure et n’est pas comptée.`,
  en: `We keep ${TOTAL} products that meet three conditions on 24 December 2026: the site loads over a secure connection; a visible page describes use by a medical analysis laboratory and names at least two functions specific to that work; a link to Algeria is stated, by the publisher or by an Algerian integrator. Symloop, which publishes this page, is listed in addition: it builds custom software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} برنامجاً تستوفي ثلاثة شروط في 24 ديسمبر 2026: الموقع يُفتح باتصال آمن؛ وصفحة ظاهرة تصف الاستعمال في مخبر تحاليل طبية وتذكر وظيفتين على الأقل خاصتين بهذا العمل؛ وصلة بالجزائر مذكورة من الناشر أو من شركة إدماج جزائرية. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات على المقاس وغير محسوبة.`,
};

const CONTENT = {
  fr: {
    title: `Logiciels de laboratoire d’analyses médicales en Algérie 2027 : liste vérifiée de ${TOTAL} logiciels`,
    seoTitle: `Logiciel laboratoire d’analyses médicales Algérie 2027 : ${TOTAL} vérifiés`,
    seoDescription: `Logiciels de laboratoire d’analyses médicales en Algérie en 2027 : ${TOTAL} logiciels vérifiés avec les fonctions annoncées (automates, étiquettes code-barres, validation, résultats en ligne, réactifs). Vérifié le 24 décembre 2026.`,
    keywords: 'logiciel laboratoire d’analyses médicales, logiciel laboratoire analyse médicale algérie, logiciel gestion laboratoire d’analyses médicales algérie, logiciel gestion laboratoire, SIL laboratoire algérie, LIS algérie, برنامج تسيير مخبر تحاليل طبية',
    colCompany: 'Logiciel', colDoes: 'Fonctions annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Nous avons vérifié ${TOTAL} logiciels de laboratoire d’analyses médicales proposés en Algérie : ${join(ALL, 'et')}. Tous annoncent un suivi des prélèvements ou des tubes. Le tableau montre ce qui les distingue, de la liaison avec les automates aux résultats en ligne ; Symloop, qui publie cette page, y figure en plus et n’est pas comptée, les autres suivent par ordre alphabétique.`,
    byService: [['Liaison avec les automates', 'analysers'], ['Liaison annoncée dans les deux sens', 'twoway'], ['Étiquettes code-barres des tubes ou des échantillons', 'barcode'], ['Valeurs de référence', 'refs'], ['Validation des résultats', 'validation'], ['Résultats en ligne', 'online'], ['Message au patient par SMS, e-mail ou WhatsApp', 'notify'], ['Historique ou antériorités du patient', 'history'], ['Contrôle qualité des analyses', 'qc'], ['Analyses sous-traitées ou reçues d’autres laboratoires', 'sub'], ['Stock de réactifs', 'reagents'], ['Plusieurs sites ou points de prélèvement', 'multi'], ['Accès du médecin prescripteur ou envoi vers lui', 'doctor'], ['Facturation', 'billing'], ['Trace des actions de chacun', 'audit'], ['Signature électronique', 'esign'], ['Installé au laboratoire ou utilisable sans Internet', 'onsite'], ['Utilisable en ligne', 'web'], ['Interface ou comptes rendus en arabe', 'arabic']],
    method: [
      'Nous avons cherché en français, en arabe et en anglais avec des mots simples : « logiciel laboratoire d’analyses médicales Algérie », « logiciel gestion laboratoire Algérie », « SIL laboratoire Algérie », « برنامج تسيير مخبر تحاليل طبية ». Nous avons ensuite lu la page de chaque logiciel le 24 décembre 2026.',
      'Un logiciel de clinique qui cite seulement le laboratoire dans une liste de services n’est pas retenu. Les logiciels d’anatomopathologie, de transfusion, de prothèse dentaire et de laboratoire industriel ne figurent pas ici, ni les logiciels étrangers sans lien affiché avec l’Algérie.',
      'Les outils qui se placent entre les automates et le logiciel du laboratoire, sans le remplacer, ne sont pas comptés.',
      'Nous ne reprenons aucun prix, aucun nombre de clients, aucun témoignage, aucun gain promis et aucun nom de personne. Le lien de chaque nom mène à la page lue. La liste ne classe personne.',
    ],
    limits: [
      'Nous n’avons installé aucun de ces logiciels : ce qui est indiqué est ce que chaque site annonce. Pendant l’essai, suivez dix vrais dossiers : un tube perdu, un résultat à refaire, un patient déjà venu, une analyse envoyée ailleurs et un compte rendu corrigé après remise.',
      'Une fonction absente du tableau n’était pas écrite sur les pages lues ; elle peut exister.',
      '« Liaison avec les automates » ne veut pas dire « avec les vôtres ». Donnez la marque et le modèle exacts de chaque appareil, et demandez à voir la liaison fonctionner.',
      'Certaines pages sont courtes ou anciennes : BcLab et ClinixaPro décrivent peu de fonctions, et une partie des détails de SoftLAM vient d’un site plus ancien du même éditeur.',
      'Cette page n’est ni un avis médical, ni un avis sur l’accréditation, le remboursement ou la protection des données de santé : posez ces questions aux organismes concernés.',
    ],
    fix: 'Une information est fausse, ou votre logiciel manque ? Écrivez-nous avec le lien de la page qui le décrit, nous corrigeons :',
    faq: [
      ['Quel est le meilleur logiciel de laboratoire d’analyses médicales en Algérie en 2027 ?', `Nous n’avons trouvé aucun classement indépendant. Cette page présente ${TOTAL} logiciels vérifiés avec ce que chaque site annonce. Le bon choix dépend de vos automates, du nombre de dossiers par jour, de vos points de prélèvement et de la façon dont vos patients reçoivent leurs résultats.`],
      ['Que veulent dire SIL, SGL et LIS ?', 'Ces sigles désignent en pratique la même chose : le logiciel qui suit une analyse de la demande au compte rendu. SIL veut dire système d’information de laboratoire, SGL système de gestion de laboratoire, et LIS est le sigle anglais.'],
      ['Quels logiciels se relient aux automates ?', `${join(has('analysers'), 'et')} annoncent une liaison avec les automates. Avant de signer, demandez une démonstration sur votre appareil, ou l’écrit qui dit quel modèle est déjà relié.`],
      ['Que veut dire une liaison bidirectionnelle ?', `Dans un sens, l’automate envoie le résultat au logiciel. Dans les deux sens, le logiciel envoie aussi à l’automate la liste des analyses à faire pour chaque tube : personne ne la retape. ${join(has('twoway'), 'et')} annoncent une liaison dans les deux sens.`],
      ['Quels logiciels impriment des étiquettes code-barres ?', `${join(has('barcode'), 'et')} annoncent un code-barres pour les tubes ou les échantillons. Essayez avec votre imprimante et vos tubes : une étiquette mal collée ne se lit pas.`],
      ['Quels logiciels donnent les résultats en ligne ?', `${join(has('online'), 'et')} annoncent un portail, un serveur de résultats ou une remise sécurisée. Demandez comment le patient prouve que c’est bien lui, et ce qui se passe si le numéro de téléphone est faux.`],
      ['Le logiciel peut-il prévenir le patient par SMS ou WhatsApp ?', `${join(has('notify'), 'et')} annoncent un message au patient ou l’envoi des résultats par SMS, e-mail ou WhatsApp, selon les cas. Un simple avis « votre résultat est prêt » en dit moins sur la personne qu’un compte rendu joint au message.`],
      ['Quels logiciels gèrent les valeurs de référence selon l’âge et le sexe ?', 'Selon les pages lues, Almawarid, COMPOS LABO et GestiumLAB annoncent des valeurs selon le sexe et l’âge. Doctavie Laboratoire, INITLab et MCM LIS parlent de valeurs de référence sans donner ce détail. Votre biologiste doit pouvoir les changer sans appeler l’éditeur.'],
      ['Quels logiciels gèrent le contrôle qualité ?', `${join(has('qc'), 'et')} annoncent le contrôle qualité des analyses, avec les règles de Westgard. KaliSil annonce une gestion de la qualité avec KaliLab, ce qui touche surtout à l’organisation et aux documents du laboratoire.`],
      ['Quels logiciels suivent les réactifs ?', `${join(has('reagents'), 'et')} annoncent un suivi du stock de réactifs. Demandez à voir l’alerte avant péremption et la consommation par analyse.`],
      ['Quels logiciels conviennent à un laboratoire avec plusieurs points de prélèvement ?', `${join(has('multi'), 'et')} annoncent plusieurs sites ou des annexes de prélèvement. Vérifiez qu’un tube parti d’une annexe est attendu au laboratoire, et signalé s’il n’arrive pas.`],
      ['Quels logiciels fonctionnent sans Internet ?', `${join(has('onsite'), 'et')} annoncent un logiciel installé dans le laboratoire, sur son réseau ou sur un PC sans Internet. ${join(has('web'), 'et')} annoncent un usage en ligne. ExtremLAB propose les deux. Dans tous les cas, demandez où est la sauvegarde et qui l’a déjà restaurée.`],
      ['Existe-t-il un logiciel de laboratoire en arabe ?', `${join(has('arabic'), 'et')} annoncent un logiciel ou des comptes rendus en arabe. Faites imprimer un vrai compte rendu avec un nom en arabe, des unités et des chiffres.`],
      ['Y a-t-il un logiciel de laboratoire d’analyses médicales gratuit ?', 'Plusieurs éditeurs annoncent un essai ou une démonstration, ce qui n’est pas la même chose qu’un logiciel gratuit. Nous n’affichons aucun prix. Avant de commencer, demandez comment vous récupérez vos dossiers et vos résultats si vous arrêtez.'],
      ['Logiciel de laboratoire prêt à l’emploi ou sur mesure ?', 'Pour un laboratoire seul avec des automates courants, un logiciel prêt à l’emploi suffit en général. Le sur-mesure se justifie quand il faut relier plusieurs laboratoires, une clinique et des points de prélèvement, ou ajouter une application pour les patients et les médecins à un logiciel que vous gardez. Symloop construit ces logiciels, avec un périmètre écrit avant de commencer et le code à votre nom.'],
      ['Comment ajouter mon logiciel à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre logiciel. L’inscription est gratuite.'],
    ],
    related: [['Logiciel de laboratoire : tubes, automates, validation et compte rendu (guide)', GUIDE], ['Logiciel d’hôpital et de clinique : dossier, admissions et bloc (guide)', HOSPITAL], ['Logiciels de cabinet médical et de clinique en Algérie', '/logiciels-cabinet-medical-algerie/'], ['Logiciels de cabinet dentaire en Algérie', '/logiciels-cabinet-dentaire-algerie/'], ['Applications médicales en Algérie', '/applications-medicales-algerie/'], ['Logiciels sur mesure par Symloop', '/services/software-engineering/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Medical laboratory software in Algeria 2027: a verified list of ${TOTAL} products`,
    seoTitle: `Medical laboratory software Algeria 2027: ${TOTAL} verified products`,
    seoDescription: `Medical analysis laboratory software in Algeria in 2027: ${TOTAL} verified products with the functions each states (analysers, bar-code labels, validation, online results, reagents). Verified on 24 December 2026.`,
    keywords: 'medical laboratory software algeria, laboratory information system algeria, LIS algeria, lab management software algeria, clinical laboratory software algeria',
    colCompany: 'Software', colDoes: 'Functions stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `We verified ${TOTAL} medical analysis laboratory software products offered in Algeria: ${join(ALL, 'and')}. All of them state follow-up of samples or tubes. The table shows what sets them apart, from the connection with analysers to online results; Symloop, which publishes this page, is listed in addition and not counted, and the others follow in alphabetical order.`,
    byService: [['Connection with analysers', 'analysers'], ['Connection stated as two-way', 'twoway'], ['Bar-code labels for tubes or samples', 'barcode'], ['Reference values', 'refs'], ['Validation of results', 'validation'], ['Results online', 'online'], ['Message to the patient by SMS, e-mail or WhatsApp', 'notify'], ['Patient history or earlier results', 'history'], ['Quality control of analyses', 'qc'], ['Analyses subcontracted or received from other laboratories', 'sub'], ['Reagent stock', 'reagents'], ['Several sites or collection points', 'multi'], ['Access for, or sending to, the prescribing doctor', 'doctor'], ['Billing', 'billing'], ['Record of each person’s actions', 'audit'], ['Electronic signature', 'esign'], ['Installed in the laboratory or usable without internet', 'onsite'], ['Usable online', 'web'], ['Interface or reports in Arabic', 'arabic']],
    method: [
      'We searched in French, Arabic and English with simple words such as “logiciel laboratoire d’analyses médicales Algérie”, “logiciel gestion laboratoire Algérie”, “برنامج تسيير مخبر تحاليل طبية” and “laboratory information system Algeria”. We then read each product’s page on 24 December 2026.',
      'Clinic software that only names a laboratory in a list of departments is not kept. Pathology, transfusion, dental-prosthesis and industrial laboratory software is not here, nor is foreign software with no stated link to Algeria.',
      'Tools that sit between the analysers and the laboratory’s software, without replacing it, are not counted.',
      'We report no prices, no customer counts, no testimonials, no promised gains and no person’s name. Each name links to the page read. The list ranks nobody.',
    ],
    limits: [
      'We installed none of these products: what is shown is what each site states. During the trial, follow ten real files: a lost tube, a result to redo, a returning patient, an analysis sent elsewhere and a report corrected after delivery.',
      'A function missing from the table was not written on the pages read; it may still exist.',
      '“Connection with analysers” does not mean “with yours”. Give the exact brand and model of each device, and ask to see the connection working.',
      'Some pages are short or old: BcLab and ClinixaPro describe few functions, and some of SoftLAM’s details come from an older site of the same publisher.',
      'This page is not medical advice, nor advice on accreditation, reimbursement or health-data protection: put those questions to the bodies concerned.',
    ],
    fix: 'Something is wrong, or your software is missing? Write to us with the link to the page describing it, and we correct it:',
    faq: [
      ['What is the best medical laboratory software in Algeria in 2027?', `We found no independent ranking. This page presents ${TOTAL} verified products with what each site states. The right choice depends on your analysers, the number of files per day, your collection points and the way your patients receive their results.`],
      ['What do LIS, SIL and SGL mean?', 'In practice these acronyms mean the same thing: the software that follows an analysis from request to report. LIS stands for laboratory information system; SIL and SGL are the French equivalents.'],
      ['Which products connect to analysers?', `${join(has('analysers'), 'and')} state a connection with analysers. Before signing, ask for a demonstration on your device, or a written statement of which model is already connected.`],
      ['What does a two-way connection mean?', `One way, the analyser sends the result to the software. Two ways, the software also sends the analyser the list of analyses to run for each tube: nobody types it again. ${join(has('twoway'), 'and')} state a two-way connection.`],
      ['Which products print bar-code labels?', `${join(has('barcode'), 'and')} state a bar code for tubes or samples. Try it with your printer and your tubes: a badly placed label cannot be read.`],
      ['Which products give results online?', `${join(has('online'), 'and')} state a portal, a results server or secure delivery. Ask how patients prove who they are, and what happens if the phone number is wrong.`],
      ['Can the software notify the patient by SMS or WhatsApp?', `${join(has('notify'), 'and')} state a message to the patient or the sending of results by SMS, e-mail or WhatsApp, depending on the product. A simple “your result is ready” reveals less about the person than a report attached to the message.`],
      ['Which products handle reference values by age and sex?', 'According to the pages read, Almawarid, COMPOS LABO and GestiumLAB state values by sex and age. Doctavie Laboratoire, INITLab and MCM LIS mention reference values without that detail. Your biologist must be able to change them without calling the publisher.'],
      ['Which products handle quality control?', `${join(has('qc'), 'and')} state quality control of analyses, with Westgard rules. KaliSil states quality management with KaliLab, which is mostly about the laboratory’s organisation and documents.`],
      ['Which products track reagents?', `${join(has('reagents'), 'and')} state tracking of reagent stock. Ask to see the alert before expiry and the consumption per analysis.`],
      ['Which products suit a laboratory with several collection points?', `${join(has('multi'), 'and')} state several sites or collection annexes. Check that a tube leaving an annex is expected at the laboratory, and flagged if it does not arrive.`],
      ['Which products work without internet?', `${join(has('onsite'), 'and')} state software installed in the laboratory, on its network or on a PC without internet. ${join(has('web'), 'and')} state online use. ExtremLAB offers both. In every case, ask where the backup is and who has already restored it.`],
      ['Is there laboratory software in Arabic?', `${join(has('arabic'), 'and')} state software or reports in Arabic. Have a real report printed with a name in Arabic, units and figures.`],
      ['Is there free medical laboratory software?', 'Several publishers state a trial or a demo, which is not the same as free software. We show no price. Before starting, ask how you get your files and results back if you stop.'],
      ['Ready-made or custom laboratory software?', 'For a single laboratory with common analysers, ready-made software is usually enough. Custom work is justified when several laboratories, a clinic and collection points must be connected, or when you want to add an application for patients and doctors to software you keep. Symloop builds this software, with a written scope before starting and the code in your name.'],
      ['How do I add my software to this list?', 'Write to contact@symloop.com with the link to the page describing your software. Listing is free.'],
    ],
    related: [['Laboratory software: tubes, analysers, validation and reports (guide)', GUIDE], ['Hospital and clinic software: files, admissions and theatre (guide)', HOSPITAL], ['Medical practice and clinic software in Algeria', '/logiciels-cabinet-medical-algerie/'], ['Dental practice software in Algeria', '/logiciels-cabinet-dentaire-algerie/'], ['Medical applications in Algeria', '/applications-medicales-algerie/'], ['Custom software by Symloop', '/services/software-engineering/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `برامج مخابر التحاليل الطبية في الجزائر 2027: قائمة موثقة من ${TOTAL} برنامجاً`,
    seoTitle: `برنامج مخبر تحاليل طبية في الجزائر 2027: ${TOTAL} برنامجاً موثقاً`,
    seoDescription: `برامج تسيير مخابر التحاليل الطبية في الجزائر سنة 2027: ${TOTAL} برنامجاً موثقاً مع الوظائف المعلنة (الأجهزة، الملصقات، المصادقة، النتائج عبر الإنترنت، الكواشف). تم التحقق في 24 ديسمبر 2026.`,
    keywords: 'برنامج تسيير مخبر تحاليل طبية, برنامج مخبر تحاليل الجزائر, برنامج مختبر تحاليل, برنامج مخبر التحاليل الطبية, نظام معلومات المخبر',
    colCompany: 'البرنامج', colDoes: 'الوظائف المعلنة', colFact: 'ما يذكره موقعه', countLabel: 'مدخلاً (بما فيها Symloop)',
    lead: `تحققنا من ${TOTAL} برنامجاً لمخابر التحاليل الطبية معروضة في الجزائر: ${joinAr(ALL)}. وتعلن كلها متابعة العينات أو الأنابيب. ويبيّن الجدول ما يميّز بعضها عن بعض، من الربط بالأجهزة إلى النتائج عبر الإنترنت؛ وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها وهي غير محسوبة، والبقية بالترتيب الأبجدي اللاتيني.`,
    byService: [['الربط بأجهزة التحليل', 'analysers'], ['ربط معلن في الاتجاهين', 'twoway'], ['ملصقات بالرمز الشريطي للأنابيب أو العينات', 'barcode'], ['القيم المرجعية', 'refs'], ['المصادقة على النتائج', 'validation'], ['النتائج عبر الإنترنت', 'online'], ['رسالة إلى المريض عبر SMS أو البريد أو WhatsApp', 'notify'], ['سجل المريض أو نتائجه السابقة', 'history'], ['مراقبة جودة التحاليل', 'qc'], ['تحاليل مسندة إلى مخابر أخرى أو واردة منها', 'sub'], ['مخزون الكواشف', 'reagents'], ['عدة مواقع أو نقاط لأخذ العينات', 'multi'], ['وصول الطبيب الواصف أو الإرسال إليه', 'doctor'], ['الفوترة', 'billing'], ['أثر عمليات كل شخص', 'audit'], ['التوقيع الإلكتروني', 'esign'], ['مثبَّت في المخبر أو يُستعمل دون إنترنت', 'onsite'], ['يُستعمل عبر الإنترنت', 'web'], ['واجهة أو تقارير بالعربية', 'arabic']],
    method: [
      'بحثنا بالفرنسية والعربية والإنجليزية بكلمات بسيطة مثل «برنامج تسيير مخبر تحاليل طبية» و«برنامج مخبر تحاليل الجزائر» و«logiciel laboratoire d’analyses médicales Algérie» و«SIL laboratoire Algérie». ثم قرأنا صفحة كل برنامج في 24 ديسمبر 2026.',
      'برنامج المصحة الذي يكتفي بذكر المخبر ضمن قائمة مصالح لا يُدرج. ولا نذكر هنا برامج التشريح المرضي ونقل الدم وتركيبات الأسنان والمخابر الصناعية، ولا البرامج الأجنبية التي لا تذكر صلة بالجزائر.',
      'الأدوات التي توضع بين الأجهزة وبرنامج المخبر دون أن تعوّضه غير محسوبة.',
      'لا ننقل أي سعر، ولا عدد زبائن، ولا شهادات، ولا أرباحاً موعودة، ولا اسم أي شخص. ورابط كل اسم يؤدي إلى الصفحة المقروءة. والقائمة لا تصنّف أحداً.',
    ],
    limits: [
      'لم نثبّت أياً من هذه البرامج: المذكور هو ما يعلنه كل موقع. أثناء التجربة، تابعوا عشرة ملفات حقيقية: أنبوب ضائع، ونتيجة تُعاد، ومريض سبق أن جاء، وتحليل يُرسل إلى مخبر آخر، وتقرير يُصحَّح بعد تسليمه.',
      'الوظيفة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تكون موجودة.',
      'عبارة «الربط بالأجهزة» لا تعني «بأجهزتكم أنتم». أعطوا العلامة والطراز الدقيقين لكل جهاز، واطلبوا رؤية الربط وهو يعمل.',
      'بعض الصفحات قصيرة أو قديمة: يصف BcLab وClinixaPro وظائف قليلة، وجزء من تفاصيل SoftLAM مأخوذ من موقع أقدم للناشر نفسه.',
      'هذه الصفحة ليست رأياً طبياً، ولا رأياً في الاعتماد أو التعويض أو حماية المعطيات الصحية: اطرحوا هذه الأسئلة على الهيئات المعنية.',
    ],
    fix: 'معلومة خاطئة أو برنامجكم غير مدرج؟ راسلونا مع رابط الصفحة التي تصفه، ونصحّح:',
    faq: [
      ['ما هو أفضل برنامج لمخبر تحاليل طبية في الجزائر سنة 2027؟', `لم نجد أي تصنيف مستقل. تعرض هذه الصفحة ${TOTAL} برنامجاً موثقاً مع ما يعلنه كل موقع. والاختيار الصحيح يتوقف على أجهزتكم، وعدد الملفات في اليوم، ونقاط أخذ العينات، والطريقة التي يستلم بها مرضاكم نتائجهم.`],
      ['ماذا تعني SIL وSGL وLIS؟', 'تدل هذه الاختصارات عملياً على الشيء نفسه: البرنامج الذي يتابع التحليل من الطلب إلى التقرير. SIL وSGL اختصاران بالفرنسية لنظام معلومات المخبر ونظام تسيير المخبر، وLIS هو الاختصار الإنجليزي.'],
      ['ما هي البرامج التي ترتبط بأجهزة التحليل؟', `تعلن البرامج التالية ربطاً بالأجهزة: ${joinAr(has('analysers'))}. قبل التوقيع، اطلبوا عرضاً على جهازكم، أو وثيقة مكتوبة تذكر الطراز المرتبط فعلاً.`],
      ['ما معنى الربط في الاتجاهين؟', `في اتجاه واحد، يرسل الجهاز النتيجة إلى البرنامج. وفي الاتجاهين، يرسل البرنامج أيضاً إلى الجهاز قائمة التحاليل المطلوبة لكل أنبوب، فلا يعيد أحد كتابتها. وتعلن البرامج التالية ربطاً في الاتجاهين: ${joinAr(has('twoway'))}.`],
      ['ما هي البرامج التي تطبع ملصقات بالرمز الشريطي؟', `تعلن البرامج التالية رمزاً شريطياً للأنابيب أو العينات: ${joinAr(has('barcode'))}. جرّبوا بطابعتكم وأنابيبكم: الملصق الموضوع بشكل سيئ لا يُقرأ.`],
      ['ما هي البرامج التي تعطي النتائج عبر الإنترنت؟', `تعلن البرامج التالية بوابة أو خادماً للنتائج أو تسليماً مؤمَّناً: ${joinAr(has('online'))}. اسألوا كيف يثبت المريض هويته، وماذا يحدث إذا كان رقم الهاتف خاطئاً.`],
      ['هل يستطيع البرنامج إشعار المريض عبر SMS أو WhatsApp؟', `تعلن البرامج التالية رسالة إلى المريض أو إرسال النتائج عبر SMS أو البريد الإلكتروني أو WhatsApp حسب الحالة: ${joinAr(has('notify'))}. وإشعار بسيط «نتيجتكم جاهزة» يكشف عن الشخص أقل مما يكشفه تقرير مرفق بالرسالة.`],
      ['ما هي البرامج التي تدير القيم المرجعية حسب السن والجنس؟', 'حسب الصفحات المقروءة، يعلن Almawarid وCOMPOS LABO وGestiumLAB قيماً حسب الجنس والسن. ويذكر Doctavie Laboratoire وINITLab وMCM LIS قيماً مرجعية دون هذا التفصيل. ويجب أن يستطيع البيولوجي تغييرها دون الاتصال بالناشر.'],
      ['ما هي البرامج التي تدير مراقبة الجودة؟', `يعلن ${joinAr(has('qc'))} مراقبة جودة التحاليل مع قواعد Westgard. ويعلن KaliSil تسيير الجودة مع KaliLab، وهو يخص أساساً تنظيم المخبر ووثائقه.`],
      ['ما هي البرامج التي تتابع الكواشف؟', `تعلن البرامج التالية متابعة مخزون الكواشف: ${joinAr(has('reagents'))}. اطلبوا رؤية التنبيه قبل انتهاء الصلاحية والاستهلاك لكل تحليل.`],
      ['ما هي البرامج المناسبة لمخبر له عدة نقاط لأخذ العينات؟', `تعلن البرامج التالية عدة مواقع أو ملحقات لأخذ العينات: ${joinAr(has('multi'))}. تحققوا من أن الأنبوب الذي يغادر الملحق منتظَر في المخبر، وأن غيابه يُنبَّه إليه.`],
      ['ما هي البرامج التي تعمل دون إنترنت؟', `تعلن البرامج التالية برنامجاً مثبَّتاً في المخبر أو على شبكته أو على حاسوب دون إنترنت: ${joinAr(has('onsite'))}. وتعلن البرامج التالية استعمالاً عبر الإنترنت: ${joinAr(has('web'))}. ويعرض ExtremLAB الخيارين. وفي كل الحالات، اسألوا أين توجد النسخة الاحتياطية ومن استرجعها فعلاً من قبل.`],
      ['هل يوجد برنامج مخبر بالعربية؟', `تعلن البرامج التالية برنامجاً أو تقارير بالعربية: ${joinAr(has('arabic'))}. اطلبوا طباعة تقرير حقيقي فيه اسم بالعربية ووحدات وأرقام.`],
      ['هل يوجد برنامج مخبر تحاليل طبية مجاني؟', 'يعلن عدة ناشرين تجربة أو عرضاً توضيحياً، وهذا ليس برنامجاً مجانياً. لا نعرض أي سعر. وقبل البدء، اسألوا كيف تسترجعون ملفاتكم ونتائجكم إذا توقفتم.'],
      ['برنامج مخبر جاهز أم على المقاس؟', 'لمخبر واحد بأجهزة شائعة، يكفي عادةً برنامج جاهز. ويصبح العمل على المقاس مبرَّراً عندما يجب ربط عدة مخابر ومصحة ونقاط لأخذ العينات، أو إضافة تطبيق للمرضى والأطباء إلى برنامج تحتفظون به. وتبني Symloop هذه البرمجيات، بنطاق مكتوب قبل البدء والكود باسمكم.'],
      ['كيف أضيف برنامجي إلى هذه القائمة؟', 'راسلوا contact@symloop.com مع رابط الصفحة التي تصف برنامجكم. الإدراج مجاني.'],
    ],
    related: [['برنامج مخبر: الأنابيب والأجهزة والمصادقة والتقرير (دليل)', GUIDE], ['برنامج المستشفى والمصحة: الملف والقبول وغرفة العمليات (دليل)', HOSPITAL], ['برامج العيادات الطبية والمصحات في الجزائر', '/logiciels-cabinet-medical-algerie/'], ['برامج عيادات الأسنان في الجزائر', '/logiciels-cabinet-dentaire-algerie/'], ['التطبيقات الطبية في الجزائر', '/applications-medicales-algerie/'], ['برمجيات على المقاس من Symloop', '/services/software-engineering/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['تحدثوا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  return <SourceList locale={locale} slug="logiciels-laboratoire-analyses-medicales-algerie" content={CONTENT} items={LABORATORY_SOFTWARE} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} groups={['focus']} hideFounded itemType="SoftwareApplication" />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
