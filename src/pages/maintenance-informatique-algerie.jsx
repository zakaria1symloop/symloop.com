// /maintenance-informatique-algerie/ — source page: verified list of companies that state IT maintenance or managed
// IT services for businesses in Algeria (FR / EN / AR). Data: src/data/sources/algeria-it-maintenance.js.
// Every count covers only the companies checked against the criteria; Symloop is listed in addition and not counted.
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SourceList from '../components/source/SourceList';
import { IT_MAINTENANCE, NAAMA, SELF_CITY, VERIFIED_ON } from '../data/sources/algeria-it-maintenance';

const GUIDE = '/blog/infogerance-maintenance-informatique-entreprise-algerie-2027-contrat-delais-inventaire-supervision-rapport-mensuel/';
const CHECKED = IT_MAINTENANCE.filter((x) => !x.self);
const TOTAL = CHECKED.length;
const names = (list) => list.map((x) => x.name);
const join = (list, and) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list[list.length - 1]}` : list[0]);
const joinAr = (list) => (list.length > 1 ? `${list.slice(0, -1).join('، ')} و${/^[\u0600-\u06FF]/.test(list[list.length - 1]) ? '' : ' '}${list[list.length - 1]}` : list[0]);
const has = (key) => names(CHECKED.filter((x) => x.services.includes(key)));
const kind = (key) => names(CHECKED.filter((x) => x.focus === key));
const inCity = (city) => names(CHECKED.filter((x) => x.city === city));
const CONTRACT = has('contract');
const MANAGED = kind('managed');
const ALGER = inCity('alger').length;
const BOTH = CHECKED.filter((x) => x.services.includes('onsite') && x.services.includes('remote')).length;
const FOOTER = CHECKED.filter((x) => x.footer).length;
const NO_STREET = names(CHECKED.filter((x) => x.noStreet));

const KIND_LABELS = {
  fr: { builder: 'Logiciels et applications sur mesure', managed: 'Infogérance ou services managés', contract: 'Contrat de maintenance annoncé', support: 'Maintenance ou assistance décrite, sans contrat lu sur le site' },
  en: { builder: 'Custom software and apps', managed: 'Managed IT services', contract: 'Maintenance contract stated', support: 'Maintenance or support described, no contract read on the site' },
  ar: { builder: 'برمجيات وتطبيقات على المقاس', managed: 'التسيير المعلوماتي أو الخدمات المُدارة', contract: 'عقد صيانة معلن', support: 'صيانة أو مساعدة موصوفة، دون عقد مقروء في الموقع' },
};
const FEATURE_LABELS = {
  fr: { custom: 'logiciels métier et applications', contract: 'contrat', helpdesk: 'aide aux utilisateurs', onsite: 'sur site', remote: 'à distance', preventive: 'maintenance préventive', monitoring: 'supervision', network: 'réseau', servers: 'serveurs', backup: 'sauvegardes', security: 'sécurité informatique', telephony: 'téléphonie IP', video: 'caméras', repair: 'atelier de réparation', hardware: 'fourniture de matériel' },
  en: { custom: 'business software and apps', contract: 'contract', helpdesk: 'user support', onsite: 'on site', remote: 'remote', preventive: 'preventive maintenance', monitoring: 'monitoring', network: 'network', servers: 'servers', backup: 'backups', security: 'IT security', telephony: 'IP telephony', video: 'cameras', repair: 'repair workshop', hardware: 'hardware supply' },
  ar: { custom: 'برامج مهنية وتطبيقات', contract: 'عقد', helpdesk: 'مساعدة المستعملين', onsite: 'في الموقع', remote: 'عن بعد', preventive: 'صيانة وقائية', monitoring: 'مراقبة', network: 'شبكة', servers: 'خوادم', backup: 'نسخ احتياطي', security: 'أمن معلوماتي', telephony: 'هاتف عبر الإنترنت', video: 'كاميرات', repair: 'ورشة إصلاح', hardware: 'توريد العتاد' },
};
const SELECTION = {
  fr: `Nous retenons ${TOTAL} entreprises qui remplissent quatre conditions le 28 décembre 2026 : leur propre site s’ouvre en connexion sécurisée ; il indique une implantation en Algérie ; il décrit une maintenance, une assistance ou une infogérance informatique destinée aux entreprises ; il montre une date de 2025 ou plus récente. Symloop, qui publie cette page, y figure en plus : elle construit des logiciels et n’est pas comptée.`,
  en: `We keep ${TOTAL} companies that meet four conditions on 28 December 2026: their own site loads over a secure connection; it states a location in Algeria; it describes IT maintenance, support or managed services for businesses; it shows a date of 2025 or later. Symloop, which publishes this page, is listed in addition: it builds software and is not counted.`,
  ar: `نحتفظ بـ ${TOTAL} شركة تستوفي أربعة شروط في 28 ديسمبر 2026: موقعها الخاص يُفتح باتصال آمن؛ ويذكر وجوداً في الجزائر؛ ويصف صيانة أو مساعدة أو تسييراً معلوماتياً موجهاً للمؤسسات؛ ويُظهر تاريخاً من سنة 2025 أو بعدها. وتُذكر Symloop، التي تنشر هذه الصفحة، إضافةً إليها: فهي تبني البرمجيات وغير محسوبة.`,
};
const ORDER = {
  fr: 'Les entreprises suivent par ordre alphabétique, sans note ni classement. Nous n’avons testé le travail d’aucune d’entre elles.',
  en: 'The companies follow in alphabetical order, with no score and no ranking. We have not tested the work of any of them.',
  ar: 'ترد الشركات بالترتيب الأبجدي، دون تنقيط ولا تصنيف. ولم نختبر عمل أي واحدة منها.',
};

const CONTENT = {
  fr: {
    title: `Maintenance informatique en Algérie 2027 : ${TOTAL} entreprises vérifiées, du contrat de maintenance à l’infogérance`,
    seoTitle: `Maintenance informatique en Algérie 2027 : ${TOTAL} entreprises vérifiées`,
    seoDescription: `Maintenance informatique pour entreprises en Algérie : ${TOTAL} sociétés vérifiées à Alger, Oran, Blida, Tlemcen et ailleurs. Contrat, infogérance, réseau.`,
    keywords: 'maintenance informatique algérie, maintenance informatique alger, maintenance informatique oran, maintenance informatique entreprise, contrat maintenance informatique, infogérance informatique, infogérance algérie, société informatique alger, installation réseau informatique alger, service informatique alger, it support algeria, صيانة الحواسيب الجزائر',
    colCompany: 'Entreprise', colDoes: 'Services annoncés', colFact: 'Ce que son site en dit', countLabel: 'entrées (Symloop comprise)',
    lead: `Pour la maintenance informatique d’une entreprise en Algérie, nous avons vérifié ${TOTAL} sociétés sur leur propre site : ${CONTRACT.length} annoncent un contrat de maintenance et ${MANAGED.length} parlent d’infogérance ou de services managés. ${ALGER} sont dans la wilaya d’Alger ; hors de la capitale, ${join(inCity('oran'), 'et')} à Oran, ${join(inCity('blida'), 'et')} à Blida, ${join(inCity('tizi-ouzou'), 'et')} à Tizi Ouzou, ${join(inCity('tlemcen'), 'et')} à Tlemcen et ${join(inCity('naama'), 'et')} à Naâma. Symloop, qui publie cette page, y figure en plus et n’est pas comptée.`,
    groupTitle: 'Par type d’engagement et par service',
    byService: [['Aide aux utilisateurs', 'helpdesk'], ['Intervention sur site', 'onsite'], ['Assistance à distance', 'remote'], ['Supervision', 'monitoring'], ['Téléphonie IP', 'telephony'], ['Caméras', 'video'], ['Atelier de réparation', 'repair'], ['Fourniture de matériel', 'hardware']],
    method: [
      'Nous avons cherché avec des mots simples, comme « maintenance informatique Alger », « contrat maintenance informatique Algérie », « infogérance Algérie », « installation réseau informatique Oran » et « صيانة الحواسيب الجزائر », ville par ville. Les annuaires et les réseaux sociaux ont servi à trouver des noms, jamais à établir un fait. Nous avons lu les pages de chaque entreprise le 28 décembre 2026.',
      'Les services sont ceux que le site écrit. Nous ne reprenons ni tarif, ni délai chiffré, ni nom de client, ni effectif, ni distinction, ni statut de partenaire, ni nom de personne. Le lien de chaque nom mène à la page lue.',
      'Ne sont pas retenus : les sites sans date visible de 2025 ou plus récente, ceux qui ne s’ouvraient pas normalement, ceux où la maintenance tient en une ligne sans description, les magasins sans service décrit, et les sociétés dont la maintenance concerne seulement les sites web ou les logiciels de gestion.',
    ],
    limits: [
      'Nous n’avons travaillé avec aucune de ces entreprises : ce qui est indiqué est ce que chacune annonce. Demandez à parler à un client qui a le même nombre de postes que vous.',
      'Un service absent du tableau n’était pas écrit sur les pages lues ; l’entreprise peut le proposer. Demandez-le-lui.',
      `Pour ${FOOTER} entreprises, la date de 2025 ou plus récente est seulement l’année en bas de page, qui peut changer toute seule. Vérifiez au téléphone que l’entreprise est active.`,
      `${NO_STREET.length} entreprises n’indiquent pas de rue sur les pages lues : ${join(NO_STREET, 'et')}.`,
      'Aucune entreprise installée à Constantine, Sétif, Annaba, Béjaïa, Batna ou Ouargla n’a rempli les quatre conditions. Cela ne prouve pas qu’il n’y en a pas : beaucoup n’ont qu’une page Facebook, ou un site sans date récente.',
    ],
    fix: 'Une information est fausse, ou votre entreprise manque ? Écrivez-nous avec le lien de la page qui décrit votre service, nous corrigeons :',
    faq: [
      ['Quelle est la meilleure société de maintenance informatique en Algérie ?', 'Nous n’avons trouvé aucun classement indépendant, et cette page n’en fait pas. Choisissez selon ce qui vous arrête le plus souvent : les postes, le réseau ou le serveur. Donnez la même liste écrite de matériel à deux ou trois sociétés, et comparez leurs réponses ligne par ligne.'],
      ['Qui propose un contrat de maintenance informatique à Alger ?', `Ces sociétés de la wilaya d’Alger l’écrivent sur leur site : ${join(CHECKED.filter((x) => x.city === 'alger' && x.services.includes('contract')).map((x) => x.name), 'et')}.`],
      ['Quelles entreprises font de l’infogérance en Algérie ?', `Le site de ${MANAGED.length} entreprises emploie le mot infogérance ou services managés : ${join(MANAGED, 'et')}. OK CONSULTING la centre sur les serveurs, et Best IS Solutions sur le système d’information et le logiciel de gestion.`],
      ['Quelle différence entre maintenance informatique et infogérance ?', 'La maintenance répare et entretient ce que vous avez. L’infogérance va plus loin : le prestataire gère tout ou partie de votre informatique au quotidien, avec un périmètre et des comptes rendus. Les deux mots se mélangent sur les sites ; seule la liste écrite des tâches fait la différence.'],
      ['Et à Oran, Blida, Tizi Ouzou, Tlemcen ou Naâma ?', `À Oran : ${join(inCity('oran'), 'et')} ; Robotix y indique un bureau, et NGS TECH décrit des interventions à Oran depuis Alger. À Blida : ${join(inCity('blida'), 'et')}. À Tizi Ouzou : ${join(inCity('tizi-ouzou'), 'et')}. À Tlemcen : ${join(inCity('tlemcen'), 'et')}. À Mecheria, dans la wilaya de Naâma : ${join(inCity('naama'), 'et')}.`],
      ['Qui intervient à Constantine, Sétif, Annaba ou Béjaïa ?', 'Aucune société installée dans ces villes n’a rempli nos quatre conditions. Full IT DZ indique étudier des projets à Constantine, Sétif, Annaba, Béjaïa et ailleurs, et Plexus Maze annonce des interventions dans toutes les wilayas. Demandez qui se déplace vraiment, et sous quel délai dans votre ville.'],
      ['La maintenance se fait-elle à distance ou sur place ?', `Les deux : ${BOTH} des ${TOTAL} entreprises annoncent à la fois l’assistance à distance et l’intervention sur site. À distance, on règle surtout les logiciels, les comptes et les réglages. Une panne de disque, d’alimentation ou de câble demande un déplacement.`],
      ['Quel délai d’intervention demander ?', 'NGS TECH et solution4all annoncent un délai sur leur site ; Soltic Algérie écrit qu’il dépend du contrat de service. Demandez deux chiffres et non un seul : le temps avant la première réponse, et le temps avant que vous puissiez retravailler. Faites préciser ce qui se passe le soir et le vendredi.'],
      ['Que faut-il faire écrire dans un contrat de maintenance informatique ?', 'La liste des appareils couverts, les tâches et leur fréquence, les deux délais, ce qui n’est pas compris, qui paie les pièces, et la façon de se quitter. Ajoutez un essai de restauration des sauvegardes, avec sa date. Notre guide sur l’infogérance détaille chaque point.'],
      ['Comment garder la main sur son informatique ?', 'Gardez trois choses dans l’entreprise : les mots de passe d’administrateur, l’inventaire à jour et une copie des sauvegardes. Les noms de domaine et les comptes de messagerie doivent être ouverts au nom de l’entreprise. Si le prestataire s’arrête demain, un autre doit pouvoir continuer.'],
      ['Qui installe un réseau informatique d’entreprise en Algérie ?', `${has('network').length} des ${TOTAL} entreprises décrivent des travaux de réseau : câblage, Wi-Fi ou pare-feu, par exemple ${join(has('network').filter((n) => ['VOLTNET', 'WEBMINDS', 'DIGISYS', 'NetBeOpen', 'IT Evolution'].includes(n)), 'et')}. Demandez le plan du câblage et l’étiquette de chaque prise à la livraison.`],
      ['Qui répare les ordinateurs d’une entreprise ?', `${join(has('repair'), 'et')} annoncent une réparation de machines ou un atelier. Avant de confier un ordinateur, sauvegardez les données et demandez ce que devient le disque remplacé.`],
      ['Combien coûte un contrat de maintenance informatique ?', 'Cette page ne reprend aucun prix. Il dépend surtout du nombre de postes et de serveurs, du nombre de sites, des délais demandés et des pièces comprises ou non. Demandez un devis avec une ligne par élément.'],
      ['Qui s’occupe de notre logiciel de gestion ou de notre application ?', 'C’est un autre métier que la maintenance des ordinateurs : il faut accéder au code et le faire évoluer. Symloop construit des logiciels métier, des applications mobiles et des plateformes à Alger et à Sétif, avec un périmètre écrit avant de commencer, une démonstration toutes les deux semaines, et le code et les comptes à votre nom.'],
      ['Comment ajouter mon entreprise à cette liste ?', 'Écrivez à contact@symloop.com avec le lien de la page qui décrit votre service. L’ajout est gratuit.'],
    ],
    related: [['Choisir son contrat d’infogérance (guide)', GUIDE], ['Logiciels sur mesure : ce que Symloop construit', '/services/software-engineering/'], ['Entreprises informatiques en Algérie', '/entreprises-informatiques-algerie/'], ['Entreprises de cybersécurité', '/entreprises-cybersecurite-algerie/'], ['Hébergeurs web', '/hebergeurs-web-algerie/'], ['Téléphonie IP et standards', '/voip-algerie/'], ['La tech en Algérie : toutes nos listes', '/tech-algerie/'], ['Parler de votre projet', '/contact/']],
  },
  en: {
    title: `IT support and maintenance in Algeria 2027: ${TOTAL} verified companies, from maintenance contracts to managed services`,
    seoTitle: `IT support and maintenance in Algeria 2027: ${TOTAL} companies`,
    seoDescription: `IT support and maintenance for businesses in Algeria: ${TOTAL} companies checked in Algiers, Oran, Blida, Tlemcen and beyond. Contracts, managed IT, networks.`,
    keywords: 'it support algeria, it maintenance algeria, it companies algiers, managed it services algeria, it support algiers, it support oran, network installation algeria, it outsourcing algeria, maintenance informatique algérie, infogérance algérie',
    colCompany: 'Company', colDoes: 'Services stated', colFact: 'What its site says', countLabel: 'entries (Symloop included)',
    lead: `For IT support and maintenance of a business in Algeria, we checked ${TOTAL} companies on their own sites: ${CONTRACT.length} state a maintenance contract and ${MANAGED.length} mention managed services. ${ALGER} are in the wilaya of Algiers; outside the capital, ${join(inCity('oran'), 'and')} is in Oran, ${join(inCity('blida'), 'and')} in Blida, ${join(inCity('tizi-ouzou'), 'and')} in Tizi Ouzou, ${join(inCity('tlemcen'), 'and')} in Tlemcen and ${join(inCity('naama'), 'and')} in Naâma. Symloop, which publishes this page, is listed in addition and is not counted.`,
    groupTitle: 'By type of commitment and by service',
    byService: [['User support', 'helpdesk'], ['On-site work', 'onsite'], ['Remote support', 'remote'], ['Monitoring', 'monitoring'], ['IP telephony', 'telephony'], ['Cameras', 'video'], ['Repair workshop', 'repair'], ['Hardware supply', 'hardware']],
    method: [
      'We searched with plain words such as “maintenance informatique Alger”, “contrat maintenance informatique Algérie”, “infogérance Algérie”, “IT support Algeria” and “صيانة الحواسيب الجزائر”, city by city. Directories and social media were used to find names, never to establish a fact. We read each company’s pages on 28 December 2026.',
      'The services are the ones the site states. We do not repeat prices, response times in figures, client names, staff numbers, awards, partner status or people’s names. The link on each name leads to the page we read.',
      'Not kept: sites with no visible date of 2025 or later, sites that did not open normally, sites where maintenance is one line with no description, shops with no service described, and companies whose maintenance covers only websites or business software.',
    ],
    limits: [
      'We have not worked with any of these companies: what is shown is what each one states. Ask to speak to a client with as many computers as you have.',
      'A service missing from the table was not written on the pages we read; the company may offer it. Ask them.',
      `For ${FOOTER} companies, the date of 2025 or later is only the year in the page footer, which can change by itself. Call to check that the company is active.`,
      `${NO_STREET.length} companies do not give a street on the pages we read: ${join(NO_STREET, 'and')}.`,
      'No company based in Constantine, Sétif, Annaba, Béjaïa, Batna or Ouargla met the four conditions. That does not prove there are none: many have only a Facebook page, or a site with no recent date.',
    ],
    fix: 'Is something wrong, or is your company missing? Write to us with the link to the page that describes your service and we will correct it:',
    faq: [
      ['What is the best IT support company in Algeria?', 'We found no independent ranking, and this page does not make one. Choose by what stops your work most often: computers, network or server. Give the same written equipment list to two or three companies and compare their answers line by line.'],
      ['Who offers an IT maintenance contract in Algiers?', `These companies in the wilaya of Algiers state it on their sites: ${join(CHECKED.filter((x) => x.city === 'alger' && x.services.includes('contract')).map((x) => x.name), 'and')}.`],
      ['Which companies offer managed IT services in Algeria?', `${MANAGED.length} companies use the words managed services, or “infogérance” in French, on their sites: ${join(MANAGED, 'and')}. OK CONSULTING focuses on servers, and Best IS Solutions on the information system and business software.`],
      ['What is the difference between IT maintenance and managed services?', 'Maintenance repairs and looks after what you have. Managed services go further: the provider runs all or part of your IT day to day, with a defined scope and reports. Sites mix the two terms; only the written list of tasks tells them apart.'],
      ['What about Oran, Blida, Tizi Ouzou, Tlemcen or Naâma?', `In Oran: ${join(inCity('oran'), 'and')}; Robotix states an office there, and NGS TECH describes work in Oran from Algiers. In Blida: ${join(inCity('blida'), 'and')}. In Tizi Ouzou: ${join(inCity('tizi-ouzou'), 'and')}. In Tlemcen: ${join(inCity('tlemcen'), 'and')}. In Mecheria, in the wilaya of Naâma: ${join(inCity('naama'), 'and')}.`],
      ['Who works in Constantine, Sétif, Annaba or Béjaïa?', 'No company based in those cities met our four conditions. Full IT DZ says it considers projects in Constantine, Sétif, Annaba, Béjaïa and elsewhere, and Plexus Maze states it works in every wilaya. Ask who actually travels, and how soon they can be in your city.'],
      ['Is maintenance done remotely or on site?', `Both: ${BOTH} of the ${TOTAL} companies state remote support as well as on-site work. Software, accounts and settings are mostly fixed remotely. A failed disk, power supply or cable needs a visit.`],
      ['What response time should we ask for?', 'NGS TECH and solution4all state a response time on their sites; Soltic Algérie writes that it depends on the service contract. Ask for two figures, not one: the time before the first answer, and the time before you can work again. Have them specify evenings and Fridays.'],
      ['What should an IT maintenance contract say?', 'The list of devices covered, the tasks and how often they are done, the two response times, what is not included, who pays for parts, and how to part ways. Add a dated test of restoring the backups. Our managed IT guide covers each point.'],
      ['How do we stay in control of our own IT?', 'Keep three things inside the company: the administrator passwords, an up-to-date inventory and a copy of the backups. Domain names and email accounts should be opened in the company’s name. If the provider stops tomorrow, another one must be able to carry on.'],
      ['Who installs a company network in Algeria?', `${has('network').length} of the ${TOTAL} companies describe network work such as cabling, Wi-Fi or firewalls, for example ${join(has('network').filter((n) => ['VOLTNET', 'WEBMINDS', 'DIGISYS', 'NetBeOpen', 'IT Evolution'].includes(n)), 'and')}. Ask for the cabling plan and a label on every socket at handover.`],
      ['Who repairs a company’s computers?', `${join(has('repair'), 'and')} state that they repair machines or run a workshop. Before handing over a computer, back up the data and ask what happens to a replaced disk.`],
      ['How much does an IT maintenance contract cost?', 'This page does not repeat any price. It mostly depends on the number of computers and servers, the number of sites, the response times requested and whether parts are included. Ask for a quote with one line per item.'],
      ['Who looks after our business software or our app?', 'That is a different trade from computer maintenance: it takes access to the code and the ability to change it. Symloop builds business software, mobile apps and platforms in Algiers and Sétif, with a written scope before starting, a demo every two weeks, and the code and accounts in your name.'],
      ['How can I add my company to this list?', 'Write to contact@symloop.com with the link to the page that describes your service. Being added is free.'],
    ],
    related: [['Choosing a managed IT contract (guide)', GUIDE], ['Custom software: what Symloop builds', '/services/software-engineering/'], ['IT companies in Algeria', '/entreprises-informatiques-algerie/'], ['Cybersecurity companies', '/entreprises-cybersecurite-algerie/'], ['Web hosting providers', '/hebergeurs-web-algerie/'], ['IP telephony and phone systems', '/voip-algerie/'], ['Tech in Algeria: all our lists', '/tech-algerie/'], ['Talk about your project', '/contact/']],
  },
  ar: {
    title: `صيانة الإعلام الآلي للمؤسسات في الجزائر 2027: ${TOTAL} شركة موثقة، من عقد الصيانة إلى التسيير المعلوماتي`,
    seoTitle: `صيانة الإعلام الآلي للمؤسسات في الجزائر 2027: ${TOTAL} شركة`,
    seoDescription: `صيانة الإعلام الآلي للمؤسسات في الجزائر: ${TOTAL} شركة موثقة في العاصمة ووهران والبليدة وتلمسان وغيرها. عقود الصيانة، التسيير المعلوماتي والشبكات.`,
    keywords: 'صيانة الإعلام الآلي الجزائر, صيانة الحواسيب الجزائر, شركة صيانة الإعلام الآلي, عقد صيانة الإعلام الآلي, تركيب شبكات الجزائر, شركات الإعلام الآلي في الجزائر, صيانة الحواسيب وهران, maintenance informatique algérie, infogérance algérie',
    colCompany: 'الشركة', colDoes: 'الخدمات المعلنة', colFact: 'ما يقوله موقعها', countLabel: 'مدخلاً (مع Symloop)',
    lead: `لصيانة الإعلام الآلي في مؤسسة بالجزائر، تحققنا من ${TOTAL} شركة في مواقعها الخاصة. عدد التي تعلن عقد صيانة: ${CONTRACT.length}. وعدد التي تذكر التسيير المعلوماتي أو الخدمات المُدارة: ${MANAGED.length}. وعدد الموجودة في ولاية الجزائر: ${ALGER}. وخارج العاصمة، في وهران: ${joinAr(inCity('oran'))}. وفي البليدة: ${joinAr(inCity('blida'))}. وفي تيزي وزو: ${joinAr(inCity('tizi-ouzou'))}. وفي تلمسان: ${joinAr(inCity('tlemcen'))}. وفي النعامة: ${joinAr(inCity('naama'))}. وتُذكر Symloop، التي تنشر هذه الصفحة، إضافةً إليها وغير محسوبة.`,
    groupTitle: 'حسب نوع الالتزام وحسب الخدمة',
    byService: [['مساعدة المستعملين', 'helpdesk'], ['التدخل في الموقع', 'onsite'], ['المساعدة عن بعد', 'remote'], ['المراقبة', 'monitoring'], ['الهاتف عبر الإنترنت', 'telephony'], ['الكاميرات', 'video'], ['ورشة إصلاح', 'repair'], ['توريد العتاد', 'hardware']],
    method: [
      'بحثنا بكلمات بسيطة مثل «maintenance informatique Alger» و«contrat maintenance informatique Algérie» و«infogérance Algérie» و«صيانة الحواسيب الجزائر»، مدينةً بمدينة. واستُعملت الأدلة وشبكات التواصل لإيجاد الأسماء فقط، لا لإثبات معلومة. وقرأنا صفحات كل شركة في 28 ديسمبر 2026.',
      'الخدمات هي المكتوبة في الموقع. ولا ننقل أسعاراً ولا آجالاً بالأرقام ولا أسماء زبائن ولا عدد موظفين ولا جوائز ولا صفة شريك ولا اسم أي شخص. ورابط كل اسم يقود إلى الصفحة المقروءة.',
      'لم نحتفظ بالمواقع التي لا يظهر فيها تاريخ من سنة 2025 أو بعدها، ولا بالتي لم تُفتح بشكل عادي، ولا بالتي تذكر الصيانة في سطر واحد دون وصف، ولا بالمتاجر التي لا تصف خدمة، ولا بالشركات التي تخص صيانتها مواقع الويب أو برامج التسيير فقط.',
    ],
    limits: [
      'لم نتعامل مع أي من هذه الشركات: المذكور هو ما تعلنه كل واحدة. اطلبوا التحدث مع زبون لديه عدد أجهزة مماثل لعدد أجهزتكم.',
      'الخدمة الغائبة عن الجدول لم تكن مكتوبة في الصفحات المقروءة؛ وقد تقترحها الشركة. اسألوها.',
      `عدد الشركات التي لا يظهر لها تاريخ حديث إلا في سنة أسفل الصفحة: ${FOOTER}. وقد تتغير هذه السنة تلقائياً، فتحققوا بالهاتف من أن الشركة نشطة.`,
      `شركات لا تذكر اسم الشارع في الصفحات المقروءة: ${joinAr(NO_STREET)}.`,
      'لم تستوفِ الشروط الأربعة أي شركة مقرها قسنطينة أو سطيف أو عنابة أو بجاية أو باتنة أو ورقلة. وهذا لا يثبت عدم وجودها: فكثير منها له صفحة Facebook فقط، أو موقع دون تاريخ حديث.',
    ],
    fix: 'معلومة خاطئة أو شركتكم غير مدرجة؟ راسلونا مع رابط الصفحة التي تصف خدمتكم، ونصحّح:',
    faq: [
      ['ما هي أفضل شركة لصيانة الإعلام الآلي في الجزائر؟', 'لم نجد أي ترتيب مستقل، وهذه الصفحة لا تضع ترتيباً. اختاروا حسب ما يوقف عملكم أكثر: الأجهزة أو الشبكة أو الخادم. قدّموا قائمة العتاد المكتوبة نفسها لشركتين أو ثلاث، وقارنوا الأجوبة سطراً بسطر.'],
      ['من يقترح عقد صيانة للإعلام الآلي في الجزائر العاصمة؟', `شركات من ولاية الجزائر تكتب ذلك في مواقعها: ${joinAr(CHECKED.filter((x) => x.city === 'alger' && x.services.includes('contract')).map((x) => x.name))}.`],
      ['ما هي الشركات التي تتولى التسيير المعلوماتي (infogérance) في الجزائر؟', `تستعمل هذه الشركات في مواقعها كلمة infogérance أو الخدمات المُدارة: ${joinAr(MANAGED)}. وتركّز OK CONSULTING على الخوادم، و Best IS Solutions على نظام المعلومات وبرنامج التسيير.`],
      ['ما الفرق بين الصيانة والتسيير المعلوماتي؟', 'الصيانة تُصلح ما لديكم وتعتني به. أما التسيير المعلوماتي فيذهب أبعد: يدير مقدم الخدمة كل الإعلام الآلي عندكم أو جزءاً منه يومياً، بنطاق محدد وتقارير. وتخلط المواقع بين الكلمتين؛ ولا يفرّق بينهما إلا قائمة المهام المكتوبة.'],
      ['وفي وهران والبليدة وتيزي وزو وتلمسان والنعامة؟', `في وهران: ${joinAr(inCity('oran'))}؛ وتذكر Robotix مكتباً فيها، وتصف NGS TECH تدخلات في وهران انطلاقاً من العاصمة. وفي البليدة: ${joinAr(inCity('blida'))}. وفي تيزي وزو: ${joinAr(inCity('tizi-ouzou'))}. وفي تلمسان: ${joinAr(inCity('tlemcen'))}. وفي المشرية بولاية النعامة: ${joinAr(inCity('naama'))}.`],
      ['من يتدخل في قسنطينة أو سطيف أو عنابة أو بجاية؟', 'لم تستوفِ شروطنا الأربعة أي شركة مقرها هذه المدن. وتذكر Full IT DZ أنها تدرس مشاريع في قسنطينة وسطيف وعنابة وبجاية وغيرها، وتعلن Plexus Maze التدخل في كل الولايات. اسألوا من يتنقل فعلاً، وفي أي أجل يصل إلى مدينتكم.'],
      ['هل تتم الصيانة عن بعد أم في المكان؟', `الاثنان معاً: عدد الشركات التي تعلن المساعدة عن بعد والتدخل في الموقع معاً هو ${BOTH} من أصل ${TOTAL}. تُحل عن بعد خصوصاً مشاكل البرامج والحسابات والضبط. أما عطل القرص أو التغذية أو الكابل فيتطلب التنقل.`],
      ['أي أجل للتدخل نطلب؟', 'تعلن NGS TECH و solution4all أجلاً في موقعيهما؛ وتكتب Soltic Algérie أنه يتبع عقد الخدمة. اطلبوا رقمين لا رقماً واحداً: الوقت قبل أول رد، والوقت قبل أن تعودوا إلى العمل. واطلبوا توضيح ما يحدث مساءً ويوم الجمعة.'],
      ['ماذا يجب أن يُكتب في عقد صيانة الإعلام الآلي؟', 'قائمة الأجهزة المشمولة، والمهام وتواترها، والأجلان، وما هو غير مشمول، ومن يدفع ثمن القطع، وكيفية إنهاء العلاقة. وأضيفوا تجربة استرجاع للنسخ الاحتياطية بتاريخها. ويفصّل دليلنا حول التسيير المعلوماتي كل نقطة.'],
      ['كيف نبقى متحكمين في الإعلام الآلي عندنا؟', 'احتفظوا داخل المؤسسة بثلاثة أشياء: كلمات مرور المدير، وجرد محيّن، ونسخة من النسخ الاحتياطية. ويجب فتح أسماء النطاق وحسابات البريد باسم المؤسسة. فإذا توقف مقدم الخدمة غداً، وجب أن يستطيع غيره المواصلة.'],
      ['من يركّب شبكة معلوماتية لمؤسسة في الجزائر؟', `عدد الشركات التي تصف أشغال الشبكات، من كوابل وواي فاي وجدران حماية، هو ${has('network').length} من أصل ${TOTAL}، ومنها ${joinAr(has('network').filter((n) => ['VOLTNET', 'WEBMINDS', 'DIGISYS', 'NetBeOpen', 'IT Evolution'].includes(n)))}. اطلبوا عند التسليم مخطط الكوابل وملصقاً على كل مأخذ.`],
      ['من يُصلح حواسيب المؤسسة؟', `شركات تعلن إصلاح الأجهزة أو ورشة: ${joinAr(has('repair'))}. قبل تسليم أي حاسوب، احفظوا نسخة من البيانات واسألوا عن مصير القرص المستبدل.`],
      ['كم يكلف عقد صيانة الإعلام الآلي؟', 'لا تنقل هذه الصفحة أي سعر. يتوقف السعر خصوصاً على عدد الأجهزة والخوادم، وعدد المواقع، والآجال المطلوبة، وهل القطع مشمولة أم لا. اطلبوا عرضاً بسطر لكل عنصر.'],
      ['من يهتم ببرنامج التسيير أو بالتطبيق الخاص بنا؟', 'هذه مهنة أخرى غير صيانة الحواسيب: فهي تتطلب الوصول إلى الكود وتطويره. تبني Symloop برامج مهنية وتطبيقات هاتف ومنصات من الجزائر العاصمة وسطيف، بنطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمكم.'],
      ['كيف أضيف شركتي إلى هذه القائمة؟', 'اكتبوا إلى contact@symloop.com مع رابط الصفحة التي تصف خدمتكم. الإدراج مجاني.'],
    ],
    related: [['اختيار عقد التسيير المعلوماتي (دليل)', GUIDE], ['برمجيات على المقاس: ما تبنيه Symloop', '/services/software-engineering/'], ['شركات الإعلام الآلي في الجزائر', '/entreprises-informatiques-algerie/'], ['شركات الأمن المعلوماتي', '/entreprises-cybersecurite-algerie/'], ['شركات استضافة المواقع', '/hebergeurs-web-algerie/'], ['الهاتف عبر الإنترنت والمقاسم', '/voip-algerie/'], ['التكنولوجيا في الجزائر: كل قوائمنا', '/tech-algerie/'], ['حدّثونا عن مشروعكم', '/contact/']],
  },
};

export default function Page({ locale }) {
  const L = CONTENT[locale] ? locale : 'fr';
  const items = IT_MAINTENANCE.map((x) => (x.self ? { ...x, city: SELF_CITY[L] } : x.city === 'naama' ? { ...x, city: NAAMA[L] } : x));
  return <SourceList locale={locale} slug="maintenance-informatique-algerie" content={CONTENT} items={items} verifiedOn={VERIFIED_ON} focusLabels={KIND_LABELS} serviceLabels={FEATURE_LABELS} selectionNote={SELECTION} orderNote={ORDER} groups={['focus', 'city']} hideFounded wrapNames />;
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
