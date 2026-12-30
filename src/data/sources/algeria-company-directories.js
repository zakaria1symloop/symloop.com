// Verified dataset: directories and registers where one finds Algerian companies.
//
// Selection rule (published on the page): (a) the page opened on VERIFIED_ON and shows or searches
// companies in Algeria; (b) its publisher (public body, company, association) is named on its own site
// and is not an individual; (c) a 2026 date, other than a copyright year alone, was read on the site or
// in its page data ('meta'); an official list with no date is kept and flagged 'nodate'.
// login: the search leads to a login; add: companies can add a page; paid: paid services or subscription
// stated; foreign: publisher outside Algeria. No counts, prices, ranking, personal data.
// Corrections: contact@symloop.com.

export const VERIFIED_ON = '2026-12-03';

export const DIRECTORIES = [
  { name: 'Symloop', url: 'https://symloop.com/services/software-engineering/', focus: 'builder', self: true, services: ['builds'],
    note: { fr: 'Société de logiciel à Alger et à Sétif qui construit des logiciels sur mesure, des plateformes web, des SaaS, des applications iOS et Android et des systèmes d’IA. Périmètre écrit avant de commencer, code et comptes au nom du client, une démonstration toutes les deux semaines, plus de 100 projets livrés.', en: 'Software company in Algiers and Sétif that builds custom software, web platforms, SaaS, iOS and Android apps and AI systems. Written scope before starting, code and accounts in the client’s name, a demo every two weeks, more than 100 projects delivered.', ar: 'شركة برمجيات في الجزائر العاصمة وسطيف تبني برمجيات على المقاس ومنصات ويب و SaaS وتطبيقات iOS و Android وأنظمة ذكاء اصطناعي. نطاق مكتوب قبل البدء، الشيفرة والحسابات باسم الزبون، عرض كل أسبوعين، وأكثر من 100 مشروع مسلَّم.' } },
  { name: 'Agences de voyages agréées Hadj et Omra', by: 'Office National du Pèlerinage et de la Omra', url: 'https://onpo.dz/?page_id=3076', focus: 'approved', services: ['ar'],
    note: { fr: 'Agences autorisées pour la saison, par nom, numéro de licence ou wilaya.', en: 'Agencies licensed for the season, by name, licence number or wilaya.', ar: 'الوكالات المرخصة للموسم حسب الاسم أو رقم الرخصة أو الولاية.' } },
  { name: 'AlgeriaYP', by: 'Global Business Directory LLC', url: 'https://www.algeriayp.com/browse-business-directory', focus: 'general', services: ['add', 'paid', 'foreign', 'en'],
    note: { fr: 'Entreprises par catégorie et par ville.', en: 'Companies by category and city.', ar: 'مؤسسات حسب الفئة والمدينة.' } },
  { name: 'Annuaire de la CCI Mezghena', by: 'Chambre de Commerce et d’Industrie Mezghena, Alger', url: 'https://cci-mezghena.dz/annuaire', focus: 'register', services: ['fr'],
    note: { fr: 'Fiches d’entreprises avec branche et wilaya ; recherche par nom.', en: 'Company cards with branch and wilaya; search by name.', ar: 'بطاقات مؤسسات مع الفرع والولاية؛ بحث بالاسم.' } },
  { name: 'Banques et établissements financiers', by: 'Banque d’Algérie', url: 'https://www.bank-of-algeria.dz/banques-et-etablissements-financiers/', focus: 'approved', services: ['fr', 'ar'],
    note: { fr: 'Banques, établissements financiers et bureaux de représentation, sous forme de logos avec lien.', en: 'Banks, financial institutions and representative offices, as linked logos.', ar: 'البنوك والمؤسسات المالية ومكاتب التمثيل على شكل شعارات مع روابط.' } },
  { name: 'Emploitic : entreprises', by: 'Emploitic SPA', url: 'https://emploitic.com/entreprises', focus: 'general', services: ['add', 'meta', 'fr'],
    note: { fr: 'Pages d’entreprises qui recrutent, par nom, wilaya et secteur.', en: 'Pages of hiring companies, by name, wilaya and sector.', ar: 'صفحات مؤسسات توظّف حسب الاسم والولاية والقطاع.' } },
  { name: 'Entreprises publiques industrielles', by: 'Ministère de l’Industrie', url: 'https://www.industrie.gov.dz/fr/guide-ent-indust/', focus: 'register', services: ['fr', 'ar', 'en'],
    note: { fr: 'Entreprises publiques du secteur industriel par groupe, nom, wilaya et secteur.', en: 'Public industrial companies by group, name, wilaya and sector.', ar: 'المؤسسات العمومية الصناعية حسب المجمع والاسم والولاية والقطاع.' } },
  { name: 'Établissements pharmaceutiques agréés', by: 'Ministère de l’Industrie pharmaceutique', url: 'https://www.miph.gov.dz/fr/etablissements-pharmaceutiques/', focus: 'approved', services: ['fr', 'ar', 'en'],
    note: { fr: 'Listes PDF par activité : fabrication, importation, distribution en gros et autres.', en: 'PDF lists by activity: manufacturing, import, wholesale and others.', ar: 'قوائم PDF حسب النشاط: التصنيع والاستيراد والتوزيع بالجملة وغيرها.' } },
  { name: 'Go Africa Online Algérie', by: 'KUNGA Limited', url: 'https://www.goafricaonline.com/dz/annuaire', focus: 'general', services: ['add', 'paid', 'foreign', 'meta', 'fr'],
    note: { fr: 'Professionnels par catégorie, ville et nom.', en: 'Professionals by category, city and name.', ar: 'مهنيون حسب الفئة والمدينة والاسم.' } },
  { name: 'Intermédiaires en bourse', by: 'COSOB', url: 'https://cosob.dz/entreprises-et-professionnels-du-marche/professionnels-du-marche/iob/', focus: 'approved', services: ['fr'],
    note: { fr: 'Liste des intermédiaires en opérations de bourse.', en: 'List of stock market intermediaries.', ar: 'قائمة الوسطاء في عمليات البورصة.' } },
  { name: 'Maghreb Pharma : exposants', by: 'Easyfairs Algeria & Easyfairs Northeral', url: 'https://www.maghrebpharma.com/fr/exhibitors/', focus: 'fair', services: ['fr', 'en'],
    note: { fr: 'Exposants de la pharmacie, filtrés par catégorie et pays.', en: 'Pharmaceutical exhibitors, filtered by category and country.', ar: 'عارضو قطاع الصيدلة مع مرشحات الفئة والبلد.' } },
  { name: 'Opérateurs internet, cloud et télécoms', by: 'ARPCE', url: 'https://www.arpce.dz/fr/service/cloud', focus: 'approved', services: ['fr', 'ar', 'en'],
    note: { fr: 'Une liste par service réglementé (cloud, accès internet, centres d’appels, géolocalisation, express) avec raison sociale et adresse.', en: 'One list per regulated service (cloud, internet access, call centres, geolocation, express) with company name and address.', ar: 'قائمة لكل خدمة منظَّمة (السحابة والإنترنت ومراكز النداء وتحديد الموقع والبريد السريع) مع التسمية والعنوان.' } },
  { name: 'Organismes accrédités', by: 'ALGERAC', url: 'https://algerac.dz/', focus: 'approved', services: ['fr', 'en'],
    note: { fr: 'Laboratoires, organismes d’inspection et de certification accrédités, par type.', en: 'Accredited laboratories, inspection and certification bodies, by type.', ar: 'المخابر وهيئات التفتيش والإشهاد المعتمدة حسب النوع.' } },
  { name: 'Pages Jaunes Algérie', by: 'SARL Business Leads Algeria', url: 'https://pagesjaunes-dz.com/', focus: 'general', services: ['add', 'fr'],
    note: { fr: 'Recherche d’entreprises par mot et wilaya.', en: 'Company search by keyword and wilaya.', ar: 'بحث عن المؤسسات حسب الكلمة والولاية.' } },
  { name: 'Pages Maghreb', by: 'Les Pages Maghreb Group', url: 'https://www.pagesmaghreb.com/', focus: 'general', services: ['add', 'paid', 'fr'],
    note: { fr: 'Entreprises et professionnels par mot, secteur et wilaya.', en: 'Companies and professionals by keyword, sector and wilaya.', ar: 'مؤسسات ومهنيون حسب الكلمة والقطاع والولاية.' } },
  { name: 'Partenaires Odoo en Algérie', by: 'Odoo', url: 'https://www.odoo.com/fr_FR/partners/country/61', focus: 'tech', services: ['foreign', 'meta', 'fr'],
    note: { fr: 'Partenaires d’implémentation Odoo, filtrés par secteur et taille.', en: 'Odoo implementation partners, filtered by industry and size.', ar: 'شركاء تنفيذ Odoo مع مرشحات القطاع والحجم.' } },
  { name: 'Prestataires aériens', by: 'Agence Nationale de l’Aviation Civile', url: 'https://www.anac.dz/', focus: 'approved', services: ['ar', 'nodate'],
    note: { fr: 'Noms des prestataires de services aériens.', en: 'Names of air service providers.', ar: 'أسماء مقدمي الخدمات الجوية.' } },
  { name: 'RhinoTenders : annuaire', by: 'SARL Merid Technology', url: 'https://rhinotenders.com/annuaire', focus: 'general', services: ['paid', 'fr', 'en', 'ar'],
    note: { fr: 'Fiches d’entreprises avec forme juridique, rôle et adresse ; filtres.', en: 'Company cards with legal form, role and address; filters.', ar: 'بطاقات مؤسسات مع الشكل القانوني والدور والعنوان؛ مرشحات.' } },
  { name: 'Sidjilcom : répertoire des commerçants', by: 'Centre National du Registre du Commerce', url: 'https://sidjilcom.cnrc.dz/web/sidjilcom/services_offerts', focus: 'register', services: ['login', 'paid', 'ar', 'fr', 'en'],
    note: { fr: 'Commerçants et sociétés par numéro de registre, nom ou raison sociale et wilaya ; la recherche mène à une connexion, et l’information détaillée à un abonnement.', en: 'Merchants and companies by register number, name and wilaya; the search leads to a login, and detailed information to a subscription.', ar: 'التجار والشركات حسب رقم السجل أو الاسم أو التسمية والولاية؛ يؤدي البحث إلى تسجيل دخول، والمعلومة المفصلة إلى اشتراك.' } },
  { name: 'SIEE-Pollutec : exposants 2026', by: 'Symbiose Communication Environnement', url: 'https://www.siee-pollutec.com/exposants-siee-pollutec/', focus: 'fair', services: ['fr'],
    note: { fr: 'Exposants de l’eau, de l’énergie et de l’environnement, dont des sociétés étrangères.', en: 'Water, energy and environment exhibitors, including foreign companies.', ar: 'عارضو الماء والطاقة والبيئة، ومنهم شركات أجنبية.' } },
  { name: 'Sociétés cotées', by: 'SGBV, Bourse d’Algérie', url: 'https://www.sgbv.dz/?page=ligne_societe&lang=fr', focus: 'approved', services: ['fr', 'ar', 'en'],
    note: { fr: 'Sociétés du marché officiel avec code et secteur.', en: 'Companies on the official market with code and sector.', ar: 'شركات السوق الرسمية مع الرمز والقطاع.' } },
  { name: 'Sociétés et courtiers d’assurance', by: 'Conseil National des Assurances', url: 'https://cna.dz/acteurs/societes-dassurance/', focus: 'approved', services: ['fr'],
    note: { fr: 'Liste avec lien vers l’arrêté d’agrément.', en: 'List with a link to the approval order.', ar: 'قائمة مع رابط قرار الاعتماد.' } },
  { name: 'Sortlist : développement de logiciel en Algérie', by: 'Sortlist', url: 'https://www.sortlist.com/s/software-development/algeria-dz', focus: 'tech', services: ['add', 'foreign', 'en'],
    note: { fr: 'Agences et sociétés de logiciel, filtrées par lieu, avis et budget ; l’ordre est celui de Sortlist.', en: 'Software agencies and companies, filtered by place, reviews and budget; the order is Sortlist’s own.', ar: 'وكالات وشركات برمجيات مع مرشحات المكان والتقييم والميزانية؛ والترتيب خاص بـ Sortlist.' } },
  { name: 'StartupBlink : Alger', by: 'StartupBlink', url: 'https://www.startupblink.com/top-startups/algiers-dz', focus: 'tech', services: ['foreign', 'en'],
    note: { fr: 'Startups d’Alger par catégorie ; l’ordre est celui de StartupBlink.', en: 'Startups in Algiers by category; the order is StartupBlink’s own.', ar: 'شركات ناشئة في الجزائر العاصمة حسب الفئة؛ والترتيب خاص بـ StartupBlink.' } },
];
