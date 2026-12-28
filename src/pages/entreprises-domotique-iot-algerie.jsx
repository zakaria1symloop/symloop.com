// /entreprises-domotique-iot-algerie/ — source page: verified list of smart-home, building management and
// connected-object companies in Algeria (FR / EN / AR). Data: src/data/sources/algeria-smart-home-iot.js.
// Every count covers only the companies checked against the criteria; Symloop is listed in addition and not counted.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { KNX_CENTRES, M2M, SELF_CITY, SMART_HOME, VERIFIED_ON } from '../data/sources/algeria-smart-home-iot';

const CHOOSE = '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/';
const POWER = '/blog/suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid/';
const CHECKED = SMART_HOME.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${/^[\u0600-\u06FF]/.test(list[list.length - 1]) ? '' : ' '}${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const homeIn = (city) => names(CHECKED.filter((x) => x.city === city && x.focus === 'home'));
const brand = (b) => names(CHECKED.filter((x) => x.brands.includes(b)));
const wireless = names(CHECKED.filter((x) => x.brands.some((b) => ['Zigbee', 'Z-Wave', 'Wi-Fi'].includes(b)) && x.focus !== 'iot'));
const farm = has('agriculture').filter((n) => kind('iot').includes(n));
const FOOTER = CHECKED.filter((x) => x.footer).length;
const NO_STREET = CHECKED.filter((x) => x.noStreet).length;

const KIND_LABELS = {
  fr: { builder: 'Logiciel, applications et plateformes', home: 'Installateurs de domotique', building: 'Gestion technique du bâtiment (GTB)', iot: 'Objets connectés (IoT) pour entreprises et agriculture', supplier: 'Matériel domotique et électronique', maker: 'Fabricants', training: 'Centres de formation' },
  en: { builder: 'Software, apps and platforms', home: 'Smart-home installers', building: 'Building management systems', iot: 'Connected objects (IoT) for companies and farming', supplier: 'Smart-home and electronics equipment', maker: 'Manufacturers', training: 'Training centres' },
  ar: { builder: 'برمجيات وتطبيقات ومنصات', home: 'شركات تركيب المنزل الذكي', building: 'التسيير التقني للمباني', iot: 'الأجهزة المتصلة (IoT) للشركات والفلاحة', supplier: 'عتاد المنزل الذكي والإلكترونيك', maker: 'الصانعون', training: 'مراكز التكوين' },
};
const FEATURE_LABELS = {
  fr: { custom: 'applications et plateformes sur mesure', smart_home: 'maison intelligente', knx: 'KNX', bms: 'GTB / GTC', lighting: 'éclairage', blinds: 'volets et stores', hvac: 'chauffage et climatisation', energy: 'suivi de l’énergie', access: 'contrôle d’accès', video: 'caméras', networks: 'réseaux', hardware: 'conception de cartes et d’objets', platform: 'plateforme de suivi', sensors: 'capteurs', agriculture: 'agriculture et irrigation', equipment: 'vente de matériel', maintenance: 'maintenance', training: 'formation' },
  en: { custom: 'custom apps and platforms', smart_home: 'smart home', knx: 'KNX', bms: 'building management', lighting: 'lighting', blinds: 'shutters and blinds', hvac: 'heating and air conditioning', energy: 'energy monitoring', access: 'access control', video: 'cameras', networks: 'networks', hardware: 'board and device design', platform: 'monitoring platform', sensors: 'sensors', agriculture: 'farming and irrigation', equipment: 'equipment sales', maintenance: 'maintenance', training: 'training' },
  ar: { custom: 'تطبيقات ومنصات على المقاس', smart_home: 'المنزل الذكي', knx: 'KNX', bms: 'التسيير التقني للمباني', lighting: 'الإنارة', blinds: 'الستائر', hvac: 'التدفئة والتكييف', energy: 'متابعة الطاقة', access: 'التحكم في الدخول', video: 'الكاميرات', networks: 'الشبكات', hardware: 'تصميم البطاقات والأجهزة', platform: 'منصة متابعة', sensors: 'الحساسات', agriculture: 'الفلاحة والري', equipment: 'بيع العتاد', maintenance: 'الصيانة', training: 'التكوين' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} entreprises qui remplissent quatre conditions le 28 décembre 2026 : leur propre site s’ouvre en connexion sécurisée ; il indique une implantation en Algérie ; il décrit au moins une activité de domotique, de gestion technique du bâtiment ou d’objets connectés ; il montre une date de 2025 ou plus récente. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels et n’est pas comptée.`,
  en: `We keep ${TOTAL} companies that meet four conditions on 28 December 2026: their own site loads over a secure connection; it states a location in Algeria; it describes at least one activity in smart homes, building management or connected objects; it shows a date of 2025 or later. Symloop, which publishes this page, is listed in addition: it builds software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} شركة تستوفي أربعة شروط في 28 ديسمبر 2026: موقعها الخاص يُفتح باتصال آمن؛ ويذكر وجوداً في الجزائر؛ ويصف نشاطاً واحداً على الأقل في المنزل الذكي أو التسيير التقني للمباني أو الأجهزة المتصلة؛ ويُظهر تاريخاً من سنة 2025 أو بعدها. وتُذكر Symloop التي تنشر هذه الصفحة إضافةً إليها: فهي تبني برمجيات وغير محسوبة.`,
};
const ORDER = {
  fr: 'Les entreprises suivent par ordre alphabétique, sans note ni classement. Nous n’avons testé le travail d’aucune d’entre elles.',
  en: 'The companies follow in alphabetical order, with no score and no ranking. We have not tested the work of any of them.',
  ar: 'ترد الشركات بالترتيب الأبجدي، دون تنقيط ولا تصنيف. ولم نختبر عمل أي واحدة منها.',
};

const CONTENT = {
  fr: {
    title: `Domotique en Algérie 2027 : ${TOTAL} entreprises vérifiées, de la maison intelligente aux objets connectés (IoT)`,
    seoTitle: `Domotique en Algérie 2027 : ${TOTAL} entreprises vérifiées (KNX, IoT)`,
    seoDescription: `Domotique en Algérie : ${TOTAL} entreprises vérifiées à Alger, Oran, Constantine, Batna et ailleurs. Installateurs, KNX, matériel, GTB et objets connectés.`,
    keywords: 'domotique algérie, domotique alger, domotique oran, domotique constantine, maison intelligente algérie, maison connectée algérie, smart home algérie, knx algérie, formation domotique algérie, entreprise iot algérie, gtb algérie, المنزل الذكي الجزائر',
    colCompany: 'Entreprise', colDoes: 'Activités annoncées', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `La domotique en Algérie compte des installateurs, des vendeurs de matériel et des concepteurs d’objets connectés : nous avons vérifié ${TOTAL} entreprises sur leur propre site. Pour équiper une maison, regardez à Alger ${join(homeIn('alger'), 'et')} ; à Oran, ${join(homeIn('oran'), 'et')} ; à Constantine, ${join(homeIn('constantine'), 'et')} ; à Batna, ${join(homeIn('batna'), 'et')} ; à Tizi Ouzou, ${join(homeIn('tizi-ouzou'), 'et')}. Symloop, qui publie cette page, y figure en plus et n’est pas comptée.`,
    byService: [['KNX', 'knx'], ['Éclairage', 'lighting'], ['Volets et stores', 'blinds'], ['Chauffage et climatisation', 'hvac'], ['Suivi de l’énergie', 'energy'], ['Gestion technique du bâtiment', 'bms'], ['Contrôle d’accès', 'access'], ['Capteurs', 'sensors'], ['Agriculture et irrigation', 'agriculture'], ['Vente de matériel', 'equipment'], ['Formations proposées', 'training']],
    method: [
      'Nous avons cherché avec des mots simples, comme « domotique Alger », « maison intelligente Algérie », « intégrateur KNX », « entreprise IoT Algérie » et « منزل ذكي الجزائر ». Les annuaires, les réseaux sociaux et les petites annonces ont servi à trouver des noms, jamais à établir un fait. Nous avons lu les pages de chaque entreprise le 28 décembre 2026.',
      'Les activités sont celles que le site décrit. Nous ne reprenons ni tarif, ni nom de client, ni nombre de chantiers, ni effectif, ni distinction, ni nom de personne. Le lien de chaque nom mène au site lu.',
      'Ne sont pas retenus : les sites sans date visible de 2025 ou plus récente, ceux qui ne s’ouvraient pas normalement, ceux où la domotique ou l’IoT tient en une seule mention, et les entreprises vues seulement dans un annuaire ou sur un réseau social.',
    ],
    limits: [
      'Nous n’avons travaillé avec aucune de ces entreprises : ce qui est indiqué est ce que chacune annonce. Demandez à voir une installation qui tourne depuis un an.',
      'Une activité absente du tableau n’était pas écrite sur les pages lues ; l’entreprise peut la proposer. Demandez-le-lui.',
      `Pour ${FOOTER} entreprises, la date de 2025 ou plus récente est seulement l’année en bas de page, qui peut changer toute seule. Vérifiez au téléphone que l’entreprise est active.`,
      `${NO_STREET} entreprises n’indiquent pas de rue sur les pages lues ; Innovat Electra Tech indique seulement l’Algérie.`,
      'Des entreprises manquent sûrement : beaucoup d’installateurs n’ont qu’une page Facebook. Les mots « certifié », « agréé » ou « exclusif » que certains sites emploient n’ont pas été vérifiés, et nous ne les reprenons pas.',
    ],
    fix: 'Une information est fausse, ou votre entreprise manque ? Écrivez-nous avec le lien de la page qui décrit votre activité, nous corrigeons :',
    faq: [
      ['Quelle est la meilleure entreprise de domotique en Algérie ?', `Nous n’avons trouvé aucun classement indépendant, et cette page n’en fait pas. Choisissez selon le chantier : ${join(kind('home'), 'et')} mettent l’installation domotique en avant ; ${join(kind('building'), 'et')}, la gestion technique des grands bâtiments. Rencontrez-en deux avec la même liste écrite de pièces et d’équipements.`],
      ['Qui installe la domotique à Alger ?', `${join(homeIn('alger'), 'et')} annoncent l’installation domotique depuis Alger. SMART X, fabricant à Alger, annonce aussi la pose de ses produits.`],
      ['Et à Oran, Constantine, Batna ou Tizi Ouzou ?', `À Oran : ${join(homeIn('oran'), 'et')}. À Constantine : ${join(homeIn('constantine'), 'et')}. À Batna : ${join(homeIn('batna'), 'et')}. À Tizi Ouzou : ${join(homeIn('tizi-ouzou'), 'et')}.`],
      ['Qui travaille avec KNX en Algérie ?', `KNX est un standard ouvert, par câble le plus souvent : des équipements de marques différentes s’y parlent. ${join(brand('KNX'), 'et')} le citent sur leur site. Il se prévoit avant de fermer les murs.`],
      ['Où se former à KNX ou à la domotique en Algérie ?', `Le site officiel de KNX, lu le 28 décembre 2026, affiche ${KNX_CENTRES.length} centres de formation en Algérie : ${join(KNX_CENTRES, 'et')}. Hors de cette liste, SONELTECH propose un cours sur la maison intelligente et Almikatro des cours en ligne sur les objets connectés.`],
      ['Peut-on rendre une maison intelligente sans refaire le câblage ?', `Souvent, oui, avec des équipements sans fil. ${join(wireless, 'et')} citent Zigbee, Z-Wave ou le Wi-Fi. Faites d’abord essayer le signal dans la pièce la plus éloignée : un mur en béton l’affaiblit.`],
      ['Où acheter du matériel domotique en Algérie ?', `${join(kind('supplier'), 'et')} vendent ou distribuent du matériel. Demandez qui remplace la pièce en panne, et si elle fonctionne encore quand le fabricant arrête son service en ligne.`],
      ['Existe-t-il de la domotique fabriquée en Algérie ?', 'SMART X indique concevoir et fabriquer en Algérie une box et un module pour volets, stores et climatisation, avec une commande vocale en français et en darija. Nous rapportons ce que dit son site, sans avoir testé ces produits.'],
      ['Qui fait la GTB ou GTC d’un immeuble, d’un hôtel ou d’une clinique ?', `${join(has('bms'), 'et')} annoncent la gestion technique du bâtiment. Demandez dans quel format les données sortent, et si une autre société pourra reprendre le système.`],
      ['Quelles entreprises conçoivent des objets connectés (IoT) en Algérie ?', `${join(kind('iot'), 'et')}. Parmi elles, ${join(has('hardware').filter((n) => kind('iot').includes(n)), 'et')} annoncent la conception de cartes ou d’appareils.`],
      ['Qui propose des capteurs ou une irrigation connectée pour l’agriculture ?', `${join(farm, 'et')} citent l’agriculture ou l’irrigation. Commencez par une seule parcelle, et vérifiez le réseau mobile sur place avant de choisir les capteurs.`],
      ['Comment relier des capteurs au réseau mobile en Algérie ?', `${join(M2M, 'et')} ont chacun une page consacrée aux cartes SIM pour machines (M2M). Nous n’avons trouvé aucune page d’opérateur algérien qui nomme LoRaWAN ou NB-IoT ; cela ne prouve pas que ces réseaux n’existent pas.`],
      ['Faut-il une homologation ou une autorisation ?', 'Selon arpce.dz, les équipements radio destinés à être connectés à un réseau ouvert au public sont soumis à homologation. Selon mpt.gov.dz, la vente et l’installation d’équipements dits sensibles demandent un agrément. Nous n’interprétons pas ces règles : demandez une réponse écrite avant d’importer un appareil ou de poser des caméras.'],
      ['Que demander avant de signer une installation domotique ?', 'Cinq réponses par écrit : la lumière marche-t-elle encore par l’interrupteur si la box tombe en panne ; que se passe-t-il sans Internet ; qui vous remet le fichier de configuration et les mots de passe ; où partent les images et les données ; qui vient réparer, et avec quelle pièce.'],
      ['Combien coûte une installation domotique ?', 'Cette page ne reprend aucun tarif. Demandez un devis pièce par pièce, avec le matériel, la pose, la programmation et le dépannage sur des lignes séparées.'],
      ['Comment créer sa propre application domotique ou sa plateforme IoT ?', 'C’est un travail de logiciel : une application pour l’utilisateur, une plateforme qui reçoit les mesures, des alertes, des droits d’accès. Symloop construit ces outils depuis Alger et Sétif pour les fabricants, les promoteurs, les hôtels ou les installateurs, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines, le code et les comptes à votre nom.'],
      ['Comment ajouter mon entreprise à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre activité. L’inscription est gratuite.'],
    ],
    related: [['Objets connectés : ce que Symloop construit', '/services/iot/'], ['Choisir un intégrateur IoT (guide)', CHOOSE], ['Suivre la consommation électrique (guide)', POWER], ['Entreprises d’automatisme et d’informatique industrielle', '/automatisme-industriel-algerie/'], ['Entreprises de cybersécurité', '/entreprises-cybersecurite-algerie/'], ['Pointeuses et contrôle d’accès', '/pointeuse-controle-acces-algerie/'], ['Logiciels de gestion hôtelière', '/logiciels-gestion-hoteliere-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `Smart home companies in Algeria 2027: ${TOTAL} verified, from home automation to connected objects (IoT)`,
    seoTitle: `Smart home in Algeria 2027: ${TOTAL} verified companies (KNX, IoT)`,
    seoDescription: `Smart home in Algeria: ${TOTAL} verified companies in Algiers, Oran, Constantine, Batna and beyond. Installers, KNX, equipment, building management and IoT.`,
    keywords: 'smart home algeria, smart home algiers, home automation algeria, knx algeria, domotique algerie, iot companies algeria, iot algeria, building management system algeria, smart home oran',
    colCompany: 'Company', colDoes: 'Activities stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `Smart-home companies in Algeria include installers, equipment sellers and designers of connected objects: we verified ${TOTAL} of them on their own sites. To equip a home, look in Algiers at ${join(homeIn('alger'), 'and')}; in Oran, ${join(homeIn('oran'), 'and')}; in Constantine, ${join(homeIn('constantine'), 'and')}; in Batna, ${join(homeIn('batna'), 'and')}; in Tizi Ouzou, ${join(homeIn('tizi-ouzou'), 'and')}. Symloop, which publishes this page, is listed in addition and not counted.`,
    byService: [['KNX', 'knx'], ['Lighting', 'lighting'], ['Shutters and blinds', 'blinds'], ['Heating and air conditioning', 'hvac'], ['Energy monitoring', 'energy'], ['Building management', 'bms'], ['Access control', 'access'], ['Sensors', 'sensors'], ['Farming and irrigation', 'agriculture'], ['Equipment sales', 'equipment'], ['Training offered', 'training']],
    method: [
      'We searched with simple words such as “domotique Alger”, “maison intelligente Algérie”, “intégrateur KNX”, “entreprise IoT Algérie” and “منزل ذكي الجزائر”. Directories, social media and classified ads were used to find names, never to establish a fact. We read each company’s pages on 28 December 2026.',
      'Activities are those the site describes. We report no prices, client names, numbers of projects, team sizes, awards or person’s name. Each name links to the site read.',
      'Not kept: sites with no visible date from 2025 or later, sites that did not open normally, sites where smart homes or IoT are a single mention, and companies seen only in a directory or on social media.',
    ],
    limits: [
      'We worked with none of these companies: what is shown is what each one states. Ask to see an installation that has been running for a year.',
      'An activity missing from the table was not written on the pages read; the company may offer it. Ask them.',
      `For ${FOOTER} companies, the date of 2025 or later is only the year in the page footer, which can change by itself. Check by phone that the company is active.`,
      `${NO_STREET} companies give no street on the pages read; Innovat Electra Tech only states Algeria.`,
      'Some companies are surely missing: many installers only have a Facebook page. The words “certified”, “approved” or “exclusive” used by some sites were not verified, and we do not repeat them.',
    ],
    fix: 'Something is wrong, or your company is missing? Write to us with the link to the page that describes your activity, and we correct it:',
    faq: [
      ['What is the best smart home company in Algeria?', `We found no independent ranking, and this page does not make one. Choose by the job: ${join(kind('home'), 'and')} put smart-home installation first; ${join(kind('building'), 'and')}, the management of large buildings. Meet two of them with the same written list of rooms and equipment.`],
      ['Who installs smart homes in Algiers?', `${join(homeIn('alger'), 'and')} state smart-home installation from Algiers. SMART X, a manufacturer in Algiers, also states it installs its own products.`],
      ['And in Oran, Constantine, Batna or Tizi Ouzou?', `In Oran: ${join(homeIn('oran'), 'and')}. In Constantine: ${join(homeIn('constantine'), 'and')}. In Batna: ${join(homeIn('batna'), 'and')}. In Tizi Ouzou: ${join(homeIn('tizi-ouzou'), 'and')}.`],
      ['Who works with KNX in Algeria?', `KNX is an open standard, most often wired: equipment from different brands can talk to each other. ${join(brand('KNX'), 'and')} name it on their site. Plan it before the walls are closed.`],
      ['Where can I train in KNX or smart homes in Algeria?', `The official KNX site, read on 28 December 2026, shows ${KNX_CENTRES.length} training centres in Algeria: ${join(KNX_CENTRES, 'and')}. Outside that list, SONELTECH offers a course on the smart home and Almikatro online courses on connected objects.`],
      ['Can a home become smart without rewiring?', `Often, yes, with wireless equipment. ${join(wireless, 'and')} name Zigbee, Z-Wave or Wi-Fi. First have the signal tried in the farthest room: a concrete wall weakens it.`],
      ['Where can I buy smart-home equipment in Algeria?', `${join(kind('supplier'), 'and')} sell or distribute equipment. Ask who replaces a part that fails, and whether it still works if the manufacturer stops its online service.`],
      ['Are smart-home products made in Algeria?', 'SMART X states it designs and makes in Algeria a hub and a module for blinds and air conditioning, with voice control in French and Darija. We report what its site says and have not tested these products.'],
      ['Who handles building management for a block, a hotel or a clinic?', `${join(has('bms'), 'and')} state building management. Ask in which format the data comes out, and whether another company could take the system over.`],
      ['Which companies design connected objects (IoT) in Algeria?', `${join(kind('iot'), 'and')}. Among them, ${join(has('hardware').filter((n) => kind('iot').includes(n)), 'and')} state the design of boards or devices.`],
      ['Who offers sensors or connected irrigation for farming?', `${join(farm, 'and')} name farming or irrigation. Start with a single plot, and check mobile coverage on site before choosing the sensors.`],
      ['How can sensors connect to the mobile network in Algeria?', `${join(M2M, 'and')} each have a page on SIM cards for machines (M2M). We found no Algerian operator page that names LoRaWAN or NB-IoT; this does not prove that such networks do not exist.`],
      ['Is an approval or authorisation needed?', 'According to arpce.dz, radio equipment meant to be connected to a network open to the public is subject to type approval. According to mpt.gov.dz, selling and installing so-called sensitive equipment requires an approval. We do not interpret these rules: ask for a written answer before importing a device or installing cameras.'],
      ['What should I ask before signing for a smart home?', 'Five written answers: do the lights still work from the switch if the hub fails; what happens without Internet; who gives you the configuration file and the passwords; where the images and data go; who comes to repair, and with which part.'],
      ['How much does a smart-home installation cost?', 'This page reports no prices. Ask for a quote room by room, with equipment, installation, programming and repairs on separate lines.'],
      ['How do I create my own smart-home app or IoT platform?', 'That is software work: an app for the user, a platform that receives the measurements, alerts, access rights. Symloop builds these tools from Algiers and Sétif for manufacturers, developers, hotels or installers, with a written scope before starting, a demo every two weeks, and the code and accounts in your name.'],
      ['How do I add my company to this list?', 'Write to contact@symloop.com with the link to the page that describes your activity. Listing is free.'],
    ],
    related: [['Connected objects: what Symloop builds', '/services/iot/'], ['Choosing an IoT integrator (guide)', CHOOSE], ['Tracking electricity consumption (guide)', POWER], ['Industrial automation and industrial IT companies', '/automatisme-industriel-algerie/'], ['Cybersecurity companies', '/entreprises-cybersecurite-algerie/'], ['Time clocks and access control', '/pointeuse-controle-acces-algerie/'], ['Hotel management software', '/logiciels-gestion-hoteliere-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `المنزل الذكي في الجزائر 2027: ${TOTAL} شركة موثقة، من أتمتة المنازل إلى الأجهزة المتصلة (IoT)`,
    seoTitle: `المنزل الذكي في الجزائر 2027: ${TOTAL} شركة موثقة (KNX و IoT)`,
    seoDescription: `المنزل الذكي في الجزائر: ${TOTAL} شركة موثقة في العاصمة ووهران وقسنطينة وباتنة وغيرها. التركيب، KNX، العتاد، تسيير المباني والأجهزة المتصلة.`,
    keywords: 'المنزل الذكي الجزائر, منزل ذكي الجزائر, أنظمة المنزل الذكي, شركات المنزل الذكي في الجزائر, دوموتيك الجزائر, إنترنت الأشياء الجزائر, KNX الجزائر, domotique algérie',
    colCompany: 'الشركة', colDoes: 'الأنشطة المعلنة', colFact: 'ما يقوله موقعها', countLabel: 'مدخلاً (مع Symloop)',
    lead: `يضم مجال المنزل الذكي في الجزائر شركات تركيب وبائعي عتاد ومصمّمي أجهزة متصلة: تحققنا من ${TOTAL} شركة في مواقعها الخاصة. لتجهيز منزل، في الجزائر العاصمة: ${joinAr(homeIn('alger'))}. وفي وهران: ${joinAr(homeIn('oran'))}. وفي قسنطينة: ${joinAr(homeIn('constantine'))}. وفي باتنة: ${joinAr(homeIn('batna'))}. وفي تيزي وزو: ${joinAr(homeIn('tizi-ouzou'))}. وتُذكر Symloop، التي تنشر هذه الصفحة، إضافةً إليها وغير محسوبة.`,
    byService: [['KNX', 'knx'], ['الإنارة', 'lighting'], ['الستائر', 'blinds'], ['التدفئة والتكييف', 'hvac'], ['متابعة الطاقة', 'energy'], ['التسيير التقني للمباني', 'bms'], ['التحكم في الدخول', 'access'], ['الحساسات', 'sensors'], ['الفلاحة والري', 'agriculture'], ['بيع العتاد', 'equipment'], ['التكوينات المقترحة', 'training']],
    method: [
      'بحثنا بكلمات بسيطة مثل «domotique Alger» و«maison intelligente Algérie» و«intégrateur KNX» و«entreprise IoT Algérie» و«منزل ذكي الجزائر». واستُعملت الأدلة وشبكات التواصل والإعلانات المبوبة لإيجاد الأسماء فقط، لا لإثبات معلومة. وقرأنا صفحات كل شركة في 28 ديسمبر 2026.',
      'الأنشطة هي التي يصفها الموقع. ولا ننقل أسعاراً ولا أسماء زبائن ولا عدد مشاريع ولا عدد موظفين ولا جوائز ولا اسم أي شخص. ورابط كل اسم يقود إلى الموقع المقروء.',
      'لم نحتفظ بالمواقع التي لا يظهر فيها تاريخ من سنة 2025 أو بعدها، ولا بالتي لم تُفتح بشكل عادي، ولا بالتي لا تذكر المنزل الذكي أو الأجهزة المتصلة إلا مرة واحدة، ولا بالشركات الظاهرة في دليل أو شبكة تواصل فقط.',
    ],
    limits: [
      'لم نتعامل مع أي من هذه الشركات: المذكور هو ما تعلنه كل واحدة. اطلبوا رؤية تركيب يعمل منذ سنة.',
      'النشاط الغائب عن الجدول لم يكن مكتوباً في الصفحات المقروءة؛ وقد تقترحه الشركة. اسألوها.',
      `عدد الشركات التي لا يظهر لها تاريخ حديث إلا في سنة أسفل الصفحة: ${FOOTER}. وقد تتغير هذه السنة تلقائياً، فتحققوا بالهاتف من أن الشركة نشطة.`,
      `عدد الشركات التي لا تذكر اسم الشارع في الصفحات المقروءة: ${NO_STREET}. ولا تذكر Innovat Electra Tech سوى الجزائر.`,
      'هناك شركات ناقصة بالتأكيد: كثير من شركات التركيب لها صفحة Facebook فقط. ولم نتحقق من كلمات مثل «معتمد» أو «حصري» التي تستعملها بعض المواقع، ولا ننقلها.',
    ],
    fix: 'معلومة خاطئة أو شركتكم غير مدرجة؟ راسلونا مع رابط الصفحة التي تصف نشاطكم، ونصحّح:',
    faq: [
      ['ما هي أفضل شركة للمنزل الذكي في الجزائر؟', `لم نجد أي ترتيب مستقل، وهذه الصفحة لا تضع ترتيباً. اختاروا حسب المشروع. شركات تضع تركيب المنزل الذكي في المقدمة: ${joinAr(kind('home'))}. وشركات للتسيير التقني للمباني الكبيرة: ${joinAr(kind('building'))}. قابلوا شركتين بالقائمة المكتوبة نفسها للغرف والتجهيزات.`],
      ['من يركّب المنزل الذكي في الجزائر العاصمة؟', `تعلن هذه الشركات التركيب انطلاقاً من العاصمة: ${joinAr(homeIn('alger'))}. وتعلن SMART X، وهي صانع في العاصمة، تركيب منتجاتها أيضاً.`],
      ['وفي وهران وقسنطينة وباتنة وتيزي وزو؟', `في وهران: ${joinAr(homeIn('oran'))}. وفي قسنطينة: ${joinAr(homeIn('constantine'))}. وفي باتنة: ${joinAr(homeIn('batna'))}. وفي تيزي وزو: ${joinAr(homeIn('tizi-ouzou'))}.`],
      ['من يعمل بنظام KNX في الجزائر؟', `KNX معيار مفتوح، سلكي في أغلب الأحيان، تتخاطب به تجهيزات من علامات مختلفة. تذكره في مواقعها: ${joinAr(brand('KNX'))}. ويجب التخطيط له قبل إغلاق الجدران.`],
      ['أين أتكوّن في KNX أو في المنزل الذكي في الجزائر؟', `يعرض موقع KNX الرسمي، كما قرأناه في 28 ديسمبر 2026، ستة مراكز تكوين في الجزائر: ${joinAr(KNX_CENTRES)}. وخارج هذه القائمة، تقترح SONELTECH درساً حول المنزل الذكي، وتقترح Almikatro دروساً عبر الإنترنت حول الأجهزة المتصلة.`],
      ['هل يمكن جعل المنزل ذكياً دون إعادة الأسلاك؟', `نعم في كثير من الحالات، بتجهيزات لاسلكية. تذكر هذه الشركات Zigbee أو Z-Wave أو Wi-Fi: ${joinAr(wireless)}. اطلبوا أولاً تجربة الإشارة في أبعد غرفة، فالجدار الخرساني يضعفها.`],
      ['أين أشتري عتاد المنزل الذكي في الجزائر؟', `تبيع العتاد أو توزّعه: ${joinAr(kind('supplier'))}. اسألوا من يستبدل القطعة المعطلة، وهل تبقى تعمل إذا أوقف الصانع خدمته على الإنترنت.`],
      ['هل توجد منتجات للمنزل الذكي مصنوعة في الجزائر؟', 'تذكر SMART X أنها تصمّم وتصنع في الجزائر علبة تحكم ووحدة للستائر والتكييف، مع تحكم صوتي بالفرنسية والدارجة. ننقل ما يقوله موقعها، ولم نختبر هذه المنتجات.'],
      ['من يتولى التسيير التقني لعمارة أو فندق أو عيادة؟', `تعلن التسيير التقني للمباني: ${joinAr(has('bms'))}. اسألوا بأي صيغة تخرج البيانات، وهل تستطيع شركة أخرى أن تتولى النظام بعدها.`],
      ['ما هي الشركات التي تصمّم الأجهزة المتصلة (IoT) في الجزائر؟', `${joinAr(kind('iot'))}. ومنها ما يعلن تصميم البطاقات أو الأجهزة: ${joinAr(has('hardware').filter((n) => kind('iot').includes(n)))}.`],
      ['من يقترح حساسات أو رياً متصلاً للفلاحة؟', `تذكر الفلاحة أو الري: ${joinAr(farm)}. ابدؤوا بقطعة أرض واحدة، وتحققوا من تغطية الهاتف في المكان قبل اختيار الحساسات.`],
      ['كيف نربط الحساسات بشبكة الهاتف في الجزائر؟', `لكل من ${joinAr(M2M)} صفحة عن شرائح SIM المخصصة للآلات (M2M). ولم نجد صفحة لمتعامل جزائري تذكر LoRaWAN أو NB-IoT؛ وهذا لا يثبت أن هذه الشبكات غير موجودة.`],
      ['هل يلزم اعتماد أو ترخيص؟', 'حسب arpce.dz، تخضع التجهيزات الراديوية الموجّهة للربط بشبكة مفتوحة للجمهور للمصادقة. وحسب mpt.gov.dz، يتطلب بيع التجهيزات المسماة حساسة وتركيبها اعتماداً. لا نفسّر هذه القواعد: اطلبوا جواباً مكتوباً قبل استيراد جهاز أو تركيب كاميرات.'],
      ['ماذا أسأل قبل توقيع عقد تركيب منزل ذكي؟', 'خمسة أجوبة مكتوبة: هل يبقى الضوء يعمل من القاطع إذا تعطلت علبة التحكم؟ ماذا يحدث دون إنترنت؟ من يسلّمكم ملف الإعدادات وكلمات المرور؟ إلى أين تذهب الصور والبيانات؟ من يأتي للإصلاح، وبأي قطعة؟'],
      ['كم يكلف تركيب منزل ذكي؟', 'لا تنقل هذه الصفحة أي سعر. اطلبوا عرضاً مفصلاً غرفةً غرفة، مع سطر مستقل لكل من العتاد والتركيب والبرمجة والإصلاح.'],
      ['كيف أنشئ تطبيقي للمنزل الذكي أو منصتي لإنترنت الأشياء؟', 'هذا عمل برمجي: تطبيق للمستعمل، ومنصة تستقبل القياسات، وتنبيهات، وصلاحيات دخول. تبني Symloop هذه الأدوات من الجزائر العاصمة وسطيف للصانعين والمرقّين العقاريين والفنادق وشركات التركيب، بنطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمكم.'],
      ['كيف أضيف شركتي إلى هذه القائمة؟', 'اكتبوا إلى contact@symloop.com مع رابط الصفحة التي تصف نشاطكم. الإدراج مجاني.'],
    ],
    related: [['الأجهزة المتصلة: ما تبنيه Symloop', '/services/iot/'], ['اختيار مُدمِج إنترنت الأشياء (دليل)', CHOOSE], ['متابعة استهلاك الكهرباء (دليل)', POWER], ['شركات الأتمتة والمعلوماتية الصناعية', '/automatisme-industriel-algerie/'], ['شركات الأمن المعلوماتي', '/entreprises-cybersecurite-algerie/'], ['أجهزة الحضور والتحكم في الدخول', '/pointeuse-controle-acces-algerie/'], ['برامج تسيير الفنادق', '/logiciels-gestion-hoteliere-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['حدّثونا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = CONTENT[locale] ? locale : 'fr';
  const items = SMART_HOME.map((x) => (x.self ? { ...x, city: SELF_CITY[L] } : x));
  return <SourceList locale={locale} slug="entreprises-domotique-iot-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus', 'city']} hideFounded wrapNames />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
