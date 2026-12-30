// /liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json/ — source page: the 34 ministries of Algeria, names in French, Arabic and English, official website,
// a search that also recognises an address in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-ministries-2026.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { MINISTRIES, VERIFIED_ON } from '../data/sources/algeria-ministries-2026';

const SLUG = 'liste-ministeres-algerie-sites-officiels-noms-arabe-francais-anglais-excel-json';
const DIGITAL = '/blog/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter/';
const PORTAL = '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/';
const TENDER = '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/';
const MAIL = '/blog/logiciel-gestion-de-courrier-bureau-d-ordre-algerie-2027-courrier-arrivee-depart-enregistrement-numerisation-affectation-delai-de-reponse/';
const F = '/data/ministeres-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = {
  fr: 'https://premier-ministre.gov.dz/fr/gouvernement/composition', ar: 'https://premier-ministre.gov.dz/ar/gouvernement/composition',
  s25: 'https://www.algerie360.com/reorganisation-du-gouvernement-deux-ministeres-fusionnes-un-scinde-en-deux/',
  a26: 'https://www.aps.dz/fr/presidence-news/mnrsr3ow-le-president-de-la-republique-opere-un-remaniement-ministeriel-touchant-le-secteur-des-hydrocarbures-et-des-mines',
  o26: 'https://algerie-eco.com/2026/10/13/gouvernement-brahim-merad-nomme-ministre-de-linterieur-said-sayoud-ministre-des-transports/',
  ch: 'https://www.algerie360.com/charte-de-nommage-du-dz-cest-le-grand-bazar-dans-ladressage-des-sites-web-gouvernementaux/',
};
// websites that opened on the day of reading
const OPEN = MINISTRIES.filter((m) => m.url && m.id !== 'finances');
const offers = (l) => OPEN.filter((m) => m.langs.includes(l)).length;
const SKIP = new Set(['of', 'the', 'de', 'du', 'des', 'd', 'la', 'le', 'les', 'l', 'et', 'and', 'up', 'ministere', 'ministeres', 'ministry', 'site', 'officiel', 'website', 'algerie', 'algeria', 'وزاره']);
const words = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((x) => x && !SKIP.has(x)).map((x) => x.replace(/^(وال|ال|لل)(?=.{3})/, '').replace(/^([a-z]{3,})s$/, '$1'));
const HAY = MINISTRIES.map((m) => words(`${m.n.fr} ${m.n.ar} ${m.n.en} ${m.s.fr} ${m.s.en} ${m.s.ar} ${m.ac}`));
// "name@x.gov.dz", "https://www.x.gov.dz/page" or "x.gov.dz" gives a domain; anything else is a name or a topic
const hostOf = (raw) => {
  const s = raw.trim().toLowerCase();
  const h = s.includes('@') ? s.split('@').pop() : s.replace(/^[a-z]+:\/\//, '').split(/[/?#]/)[0].replace(/^www\./, '');
  const c = h.replace(/:\d+$/, '').replace(/[>.,;\s]+$/, '');
  return /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(c) ? c : null;
};
const ends = (h, d) => h === d || h.endsWith(`.${d}`);
const search = (raw) => {
  const h = hostOf(raw); const mail = !h && raw.includes('@');
  if (h) return { host: h, mail, list: MINISTRIES.filter((m) => [m.dom, ...m.other].some((d) => ends(h, d))) };
  if (mail) return { host: h, mail, list: [] };
  const q = words(raw); const by = (f) => MINISTRIES.filter((_, i) => q.every((x) => HAY[i].some((y) => f(x, y))));
  const whole = by((x, y) => y === x);
  if (raw.trim() && !q.length) return { host: h, mail, list: MINISTRIES };
  return { host: h, mail, list: whole.length ? whole : by((x, y) => y.startsWith(x)) };
};
// a ministry's address placed in front of another domain, as in interieur.gov.dz.example.com
const mimic = (h) => MINISTRIES.flatMap((m) => [m.dom, ...m.other]).find((d) => `.${h}`.includes(`.${d}.`));
const JS = `// LIST = the "ministries" array of ministeres-algerie.json
function ministriesOf(address) {
  const host = address.trim().toLowerCase().split('@').pop();
  const same = d => host === d || host.endsWith('.' + d);
  return LIST.filter(m => [m.domain, ...m.other_domains].some(same));
}`;
const DATE = { fr: '30 décembre 2026', en: '30 December 2026', ar: '30 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Liste des ministères en Algérie : 34 noms et sites officiels',
    seoDescription: 'Liste des ministères en Algérie : les 34 ministères du gouvernement, nom en français, en arabe et en anglais, site officiel et langues. Fichiers Excel, CSV et JSON.',
    keywords: 'liste des ministères algérie, site ministère algérie, ministères algériens, site officiel ministère algérie, nombre de ministères en algérie, قائمة الوزارات في الجزائر, ministries of algeria',
    title: 'Liste des ministères en Algérie : les 34 ministères et leurs sites officiels',
    lead: 'Le gouvernement algérien compte 34 ministères, d’après la page du Premier ministère lue le 30 décembre 2026. Les voici avec leur nom en français, en arabe et en anglais, et l’adresse de leur site officiel.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop, société privée', nb: '34 ministères',
    search: 'Nom, sujet, sigle, ou adresse d’un site à vérifier', try: ['passeport', 'start-up', 'demande12s.interieur.gov.dz'],
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    count: (n) => (n === 0 ? 'Aucun ministère ne correspond.' : n === 1 ? '1 ministère.' : `${n} ministères.`),
    dom: (d, n) => `L’adresse ${d} dépend du site de : ${n}. Un courriel peut afficher ce domaine sans venir de lui.`, gov: (d) => `${d} se termine par gov.dz, mais n’est le site d’aucun ministère de la liste. Il peut s’agir d’un autre organisme public.`, noDom: (d) => `${d} n’est le site d’aucun ministère de la liste. Cela ne suffit pas à dire que le site est faux : cherchez un lien depuis le site du ministère concerné.`, fake: (d, o, e) => `Attention : ${d} contient ${o}, mais finit par ${e}. Cette adresse n’appartient pas au ministère.`, sub: 'Une adresse complète contient un nom de domaine, par exemple interieur.gov.dz.',
    lg: { ar: 'arabe', fr: 'français', en: 'anglais', zgh: 'tamazight' }, lgT: 'Langues',
    note: { moudjahidine: 'Certificat de sécurité expiré le 9 mars 2026 : nous n’avons pas ouvert ce site.', finances: 'En maintenance le 30 décembre 2026.', mines: 'Même adresse que les Hydrocarbures.', hydrocarbures: 'Même adresse que les Mines.', 'economie-connaissance': 'Le lien officiel mène au portail national des start-up.' },
    download: 'Télécharger la liste', free: 'Noms en trois langues, site, domaine, langues, date de la forme actuelle quand nous l’avons vérifiée. Libre de réutilisation, avec un lien vers cette page.',
    hNum: 'Pourquoi 34 ministères ?', pNum: [
      ['Nous avons compté les ministères de la page « Composition du Gouvernement », en ', ['français', U.fr], ' et en ', ['arabe', U.ar], '. Les deux versions donnent les mêmes 34.'],
      ['Cette page nomme aussi des membres du gouvernement qui ne dirigent pas un ministère : le wali d’Alger, qui a rang de ministre, une ministre déléguée, deux secrétaires d’État et le secrétaire général du gouvernement. Ils ne sont pas dans les 34. Pour la Défense nationale, la page nomme un ministre délégué ; nous avons compté le ministère.'],
      ['Nous ne recopions pas les noms des ministres : ils changent plus vite que cette page. La ', ['composition officielle', U.fr], ' les donne tous.'],
    ],
    hChg: 'Trois changements en treize mois', pChg: 'Un ministère se divise, un autre en absorbe un voisin. Une liste copiée en 2025 est déjà fausse. Voici les changements que nous avons vérifiés ; il peut y en avoir d’autres avant.', cChg: ['Date', 'Ce qui a changé', 'Source'],
    chg: [
      ['14 septembre 2025', 'L’Énergie est séparée en deux : Énergie et Énergies renouvelables d’un côté, Hydrocarbures et Mines de l’autre. Les Transports rejoignent l’Intérieur.', 'Algérie360', U.s25],
      ['9 avril 2026', 'Hydrocarbures d’un côté, Mines et Industries minières de l’autre.', 'Algérie Presse Service', U.a26],
      ['13 octobre 2026', 'Les Transports quittent l’Intérieur et redeviennent un ministère.', 'Algérie Eco', U.o26],
    ],
    pTrace: 'Les sites suivent avec retard. Le 30 décembre 2026, le titre du site oilmines.gov.dz disait encore « Hydrocarbures et Mines », et la page française du Premier ministère gardait « et des Transports » dans le titre de la ministre déléguée.',
    hSite: 'Reconnaître le site officiel d’un ministère', pSite: [
      ['Le plus sûr est de partir du site du Premier ministère et de suivre son lien. La fin de l’adresse aide, mais ne suffit pas : 29 ministères sur 34 ont un site en gov.dz. Les autres sont mdn.dz, mesrs.dz, m-moudjahidine.dz, mtpib.dz et startup.dz.'],
      ['Le sous-domaine gov.dz est prévu pour les « entités gouvernementales », selon ', ['un article d’Algérie360', U.ch], ' sur la charte du registre, publié en 2016. Nous n’avons pas pu lire la charte elle-même.'],
      ['Trois liens de la page officielle mènent à une autre adresse : mjustice.dz vers mjustice.gov.dz, marw.dz vers marw.gov.dz, et ministerecommunication.gov.dz vers mcomm.gov.dz. Les deux formes sont dans les fichiers. Pour le Commerce extérieur, le lien officiel répondait « introuvable » ; l’accueil du site s’ouvre normalement.'],
      ['Lisez l’adresse depuis la droite. interieur.gov.dz.exemple.com n’appartient pas au ministère : son domaine est exemple.com.'],
    ],
    hLang: 'Dans quelle langue sont ces sites ?', pLang: (n, a, f, e, z) => `Sur les ${n} ministères dont le site s’est ouvert, l’arabe est proposé pour ${a}, le français pour ${f} et l’anglais pour ${e}. ${z} proposent les trois. Nous avons regardé la page d’accueil et ses liens de langue, sans vérifier que tout est traduit. Le site de l’Intérieur propose aussi le tamazight.`,
    hDev: 'Mettre cette liste dans un logiciel', pDev: 'Courrier, conventions, marchés, formulaires : beaucoup d’applications demandent « quel ministère ? ». Voici ce que nous prévoyons.',
    dev: [
      ['Un identifiant stable', 'Le nom complet peut changer à chaque remaniement. Rangez un identifiant dans vos dossiers, et le nom dans une table à part.'],
      ['Une date de début et une date de fin', 'Un courrier de mars 2026 est parti au ministère des Hydrocarbures et des Mines. En mai, ce nom n’existe plus, mais le courrier doit le garder.'],
      ['Un lien vers le successeur', 'Quand un ministère se divise, une personne décide où vont les dossiers ouverts. Le logiciel ne peut pas le deviner.'],
      ['Trois noms, et un nom court', 'Le nom complet de l’Habitat ne tient pas dans un menu. Un menu a besoin de « Habitat », un courrier a besoin du nom entier.'],
      ['Une adresse peut servir à deux ministères', 'oilmines.gov.dz mène aux Hydrocarbures et aux Mines. N’utilisez pas le domaine comme clé unique.'],
      ['Comparer la fin du domaine, avec le point', 'import.mcepe.gov.dz convient pour mcepe.gov.dz. fauxmcepe.gov.dz ne convient pas.'],
      ['Le rang à part', 'Ministre, ministre délégué, secrétaire d’État : si vous en avez besoin, mettez-les dans une autre table, avec leurs dates.'],
      ['Une relecture après chaque remaniement', 'Notez la date de votre dernière lecture à côté de la liste, et qui en est chargé.'],
    ],
    js: 'Trouver le ministère d’une adresse en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page. Elle renvoie une liste, parce que deux ministères partagent une adresse.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    pub: ['Vous préparez le portail d’un organisme public ? Lisez ', ['ce qu’il faut écrire dans le cahier des charges technique', PORTAL], '.'],
    faqT: 'Questions fréquentes',
    faq: [
      ['Combien y a-t-il de ministères en Algérie ?', '34, d’après la page « Composition du Gouvernement » du Premier ministère, lue le 30 décembre 2026. Les secrétariats d’État et les ministres délégués ne sont pas comptés.'],
      ['Où trouver la liste des ministres algériens en 2026 ?', 'Sur le site du Premier ministère, rubrique Gouvernement, page « Composition du Gouvernement ». Elle existe en français et en arabe. Nous mettons le lien plutôt que les noms, qui changent à chaque remaniement.'],
      ['Quel est le site officiel du ministère de l’Intérieur ?', 'interieur.gov.dz. Ses services en ligne ont des adresses qui finissent de la même façon, par exemple demande12s.interieur.gov.dz.'],
      ['Quel ministère s’occupe des start-up ?', 'Le ministère de l’Économie de la connaissance, des Start-up et des Micro-entreprises. Le lien du Premier ministère mène à startup.dz, où se demandent les labels.'],
      ['Y a-t-il un ministère du numérique ?', 'Aucun des 34 ministères ne porte ce mot dans son nom. Les télécommunications sont avec la Poste, et les start-up avec l’Économie de la connaissance.'],
      ['Un site de ministère finit-il toujours par gov.dz ?', 'Non. C’est le cas pour 29 ministères sur 34. La Défense, l’Enseignement supérieur, les Moudjahidine, les Travaux publics et les Start-up ont une autre fin d’adresse.'],
      ['Existe-t-il un fichier Excel des ministères ?', 'Oui, sur cette page, avec le nom en français, en arabe et en anglais, le site et le domaine. Les mêmes lignes existent en CSV et en JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['Un ministère est retenu s’il figure sur la page « Composition du Gouvernement » du Premier ministère, lue en ', ['français', U.fr], ' et en ', ['arabe', U.ar], ' le 30 décembre 2026. Les noms viennent de là, avec les majuscules et la ponctuation harmonisées. Les noms anglais sont notre traduction.'],
      ['Nous avons ouvert une fois chaque lien donné par cette page. 32 ministères sur 34 avaient un site ouvert. Les Finances affichaient une page de maintenance, et le certificat des Moudjahidine avait expiré.'],
      ['Les mots de recherche comme « passeport » ou « impôts » sont ajoutés par nous pour vous guider. Ils ne décrivent pas les attributions officielles.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel, et aucun ministère ne l’a commandée ni relue. Un remaniement peut la rendre fausse du jour au lendemain : regardez la date.'], ['L’état d’un site est celui d’un seul jour. Une maintenance ou un certificat expiré peuvent être réglés depuis.'], ['Nous ne donnons ni téléphone, ni adresse électronique, ni adresse postale. Les autres organismes publics ne sont pas dans cette liste.']],
    fix: 'Signaler une erreur', fixP: 'Un nom ou une adresse a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Services publics en ligne en Algérie', '/services-publics-en-ligne-algerie/'], ['Digitalisation des services publics (guide)', DIGITAL], ['Appel d’offres logiciel : le cahier des charges technique (guide)', TENDER], ['Logiciel de courrier et bureau d’ordre (guide)', MAIL], ['Universités en Algérie : 116 établissements', '/liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/'], ['Les 69 wilayas : codes et fichiers', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Ministries of Algeria: list of 34, with official websites',
    seoDescription: 'Ministries of Algeria: the 34 ministries of the government, with their names in English, French and Arabic, official website and languages. Excel, CSV and JSON files.',
    keywords: 'ministries of algeria, list of ministries in algeria, algeria government ministries, algerian ministry website, ministry of interior algeria website, algeria government website list',
    title: 'Ministries of Algeria: the 34 ministries and their official websites',
    lead: 'Algeria’s government has 34 ministries, according to the Prime Minister’s page read on 30 December 2026. Here they are, with their names in English, French and Arabic and the address of their official website.',
    verified: 'Verified on', by: 'Page published by Symloop, a private company', nb: '34 ministries',
    search: 'Name, topic, acronym, or the address of a website to check', try: ['passport', 'start-up', 'demande12s.interieur.gov.dz'],
    local: 'The search runs in your browser. Nothing is sent.',
    count: (n) => (n === 0 ? 'No ministry matches.' : n === 1 ? '1 ministry.' : `${n} ministries.`),
    dom: (d, n) => `The address ${d} is under the website of: ${n}. An email can show this domain without coming from it.`, gov: (d) => `${d} ends in gov.dz, but it is not the website of any ministry in the list. It may belong to another public body.`, noDom: (d) => `${d} is not the website of any ministry in the list. That alone does not mean the site is false: look for a link from the website of the ministry concerned.`, fake: (d, o, e) => `Careful: ${d} contains ${o}, but ends in ${e}. This address does not belong to the ministry.`, sub: 'A full address contains a domain name, for example interieur.gov.dz.',
    lg: { ar: 'Arabic', fr: 'French', en: 'English', zgh: 'Tamazight' }, lgT: 'Languages',
    note: { moudjahidine: 'Security certificate expired on 9 March 2026: we did not open this website.', finances: 'Under maintenance on 30 December 2026.', mines: 'Same address as Hydrocarbons.', hydrocarbures: 'Same address as Mining.', 'economie-connaissance': 'The official link leads to the national start-up portal.' },
    download: 'Download the list', free: 'Names in three languages, website, domain, languages, and the date of the present form where we checked it. Free to reuse, with a link to this page.',
    hNum: 'Why 34 ministries?', pNum: [
      ['We counted the ministries on the “Composition of the Government” page, in ', ['French', U.fr], ' and in ', ['Arabic', U.ar], '. Both versions give the same 34.'],
      ['That page also names members of the government who do not head a ministry: the wali (governor) of Algiers, who has the rank of minister, one minister delegate, two secretaries of state and the secretary general of the government. They are not among the 34. For National Defence, the page names a minister delegate; we counted the ministry.'],
      ['We do not copy the ministers’ names: they change faster than this page. The ', ['official composition', U.fr], ' gives them all.'],
    ],
    hChg: 'Three changes in thirteen months', pChg: 'One ministry splits, another absorbs its neighbour. A list copied in 2025 is already wrong. These are the changes we checked; there may be others before them.', cChg: ['Date', 'What changed', 'Source'],
    chg: [
      ['14 September 2025', 'Energy is split in two: Energy and Renewable Energies on one side, Hydrocarbons and Mines on the other. Transport joins the Interior.', 'Algérie360', U.s25],
      ['9 April 2026', 'Hydrocarbons on one side, Mines and Mining Industries on the other.', 'Algérie Presse Service', U.a26],
      ['13 October 2026', 'Transport leaves the Interior and becomes a ministry again.', 'Algérie Eco', U.o26],
    ],
    pTrace: 'The websites follow later. On 30 December 2026, the title of oilmines.gov.dz still said “Hydrocarbons and Mines”, and the French page of the Prime Minister’s website kept “and Transport” in the title of the minister delegate.',
    hSite: 'Recognising a ministry’s official website', pSite: [
      ['The safest way is to start from the Prime Minister’s website and follow its link. The end of the address helps, but is not enough: 29 ministries out of 34 have a website in gov.dz. The others are mdn.dz, mesrs.dz, m-moudjahidine.dz, mtpib.dz and startup.dz.'],
      ['The gov.dz subdomain is meant for government entities, according to ', ['an Algérie360 article', U.ch], ' about the registry’s charter, published in 2016. We could not read the charter itself.'],
      ['Three links on the official page lead to another address: mjustice.dz to mjustice.gov.dz, marw.dz to marw.gov.dz, and ministerecommunication.gov.dz to mcomm.gov.dz. Both forms are in the files. For Foreign Trade, the official link answered “not found”; the home page of the website opens normally.'],
      ['Read an address from the right. interieur.gov.dz.example.com does not belong to the ministry: its domain is example.com.'],
    ],
    hLang: 'Which languages do these websites offer?', pLang: (n, a, f, e, z) => `For the ${n} ministries whose website opened, Arabic is offered for ${a}, French for ${f} and English for ${e}. ${z} offer all three. We looked at the home page and its language links, without checking that everything is translated. The Interior website also offers Tamazight.`,
    hDev: 'Putting this list into software', pDev: 'Mail, agreements, contracts, forms: many applications ask “which ministry?”. Here is what we plan for.',
    dev: [
      ['A stable identifier', 'The full name can change with every reshuffle. Keep an identifier in your records, and the name in a separate table.'],
      ['A start date and an end date', 'A letter of March 2026 went to the Ministry of Hydrocarbons and Mines. In May that name no longer exists, but the letter must keep it.'],
      ['A link to the successor', 'When a ministry splits, a person decides where the open files go. Software cannot guess it.'],
      ['Three names, and a short one', 'The full name of the housing ministry does not fit in a menu. A menu needs “Housing”; a letter needs the whole name.'],
      ['One address can serve two ministries', 'oilmines.gov.dz leads to both Hydrocarbons and Mining. Do not use the domain as a unique key.'],
      ['Compare the end of the domain, with the dot', 'import.mcepe.gov.dz is fine for mcepe.gov.dz. fakemcepe.gov.dz is not.'],
      ['The rank kept apart', 'Minister, minister delegate, secretary of state: if you need them, put them in another table, with their dates.'],
      ['A review after each reshuffle', 'Write the date of your last reading beside the list, and who is in charge of it.'],
    ],
    js: 'Finding the ministry of an address in JavaScript', jsP: 'The function uses the JSON file of this page. It returns a list, because two ministries share one address.',
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems from Algiers and Sétif. You approve a written scope before work starts, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    pub: ['Preparing the portal of a public body? Read ', ['what to write in the technical specification', PORTAL], '.'],
    faqT: 'Frequently asked questions',
    faq: [
      ['How many ministries are there in Algeria?', '34, according to the “Composition of the Government” page of the Prime Minister’s website, read on 30 December 2026. Secretaries of state and ministers delegate are not counted.'],
      ['Where is the list of Algerian ministers in 2026?', 'On the Prime Minister’s website, under Government, on the page called “Composition du Gouvernement”. It exists in French and Arabic. We give the link rather than the names, which change with every reshuffle.'],
      ['What is the official website of the Ministry of the Interior?', 'interieur.gov.dz. Its online services have addresses with the same ending, for example demande12s.interieur.gov.dz.'],
      ['Which ministry deals with start-ups?', 'The Ministry of the Knowledge Economy, Start-ups and Micro-enterprises. The link on the Prime Minister’s page leads to startup.dz, where labels are requested.'],
      ['Is there a digital ministry in Algeria?', 'None of the 34 ministries has that word in its name. Telecommunications are with the Post, and start-ups with the Knowledge Economy.'],
      ['Does a ministry website always end in gov.dz?', 'No. It does for 29 ministries out of 34. Defence, Higher Education, the Mujahideen, Public Works and Start-ups have another ending.'],
      ['Are the English names official?', 'They are our translation of the French and Arabic names on the Prime Minister’s page. A ministry may use a slightly different English name on its own website.'],
    ],
    method: 'Method', methodP: [
      ['A ministry is included if it appears on the “Composition du Gouvernement” page of the Prime Minister’s website, read in ', ['French', U.fr], ' and ', ['Arabic', U.ar], ' on 30 December 2026. The names come from there, with capitals and punctuation made uniform. The English names are our translation.'],
      ['We opened each link given by that page once. 32 ministries out of 34 had a website that opened. Finance showed a maintenance page, and the certificate of the Mujahideen ministry had expired.'],
      ['Search words such as “passport” or “tax” are added by us to guide you. They do not describe official responsibilities.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document, and no ministry ordered or reviewed it. A reshuffle can make it wrong overnight: look at the date.'], ['The status of a website is that of a single day. Maintenance or an expired certificate may have been fixed since.'], ['We give no telephone number, email or postal address. Other public bodies are not in this list.']],
    fix: 'Report an error', fixP: 'Has a name or an address changed? Write to us with the link to the official page.',
    related: [['Online public services in Algeria', '/services-publics-en-ligne-algerie/'], ['Digitalisation of public services (guide)', DIGITAL], ['Software tender: the technical specification (guide)', TENDER], ['Mail and registry office software (guide)', MAIL], ['Universities in Algeria: 116 institutions', '/liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/'], ['The 69 wilayas: codes and files', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'قائمة الوزارات في الجزائر: 34 وزارة ومواقعها الرسمية',
    seoDescription: 'قائمة الوزارات في الجزائر: وزارات الحكومة وعددها 34، بأسمائها بالعربية والفرنسية والإنجليزية، مع الموقع الرسمي واللغات. ملفات Excel وCSV وJSON.',
    keywords: 'قائمة الوزارات في الجزائر, الوزارات الجزائرية, مواقع الوزارات الجزائرية, اسماء الوزارات في الجزائر, اسماء الوزارات في الجزائر بالفرنسية, عدد الوزارات في الجزائر, liste des ministères algérie',
    title: 'قائمة الوزارات في الجزائر: 34 وزارة ومواقعها الرسمية',
    lead: 'تضم الحكومة الجزائرية 34 وزارة، حسب صفحة مصالح الوزير الأول التي قرأناها في 30 ديسمبر 2026. هذه أسماؤها بالعربية والفرنسية والإنجليزية، مع عنوان الموقع الرسمي لكل وزارة.',
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop، وهي شركة خاصة', nb: '34 وزارة',
    search: 'اسم أو موضوع أو اختصار، أو عنوان موقع تريد التحقق منه', try: ['جواز', 'المؤسسات الناشئة', 'demande12s.interieur.gov.dz'],
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    count: (n) => (n === 0 ? 'لا توجد وزارة مطابقة.' : n === 1 ? 'وزارة واحدة.' : n === 2 ? 'وزارتان.' : n <= 10 ? `${n} وزارات.` : `${n} وزارة.`),
    dom: (d, n) => `العنوان ${d} تابع لموقع: ${n}. وقد تُظهر رسالة إلكترونية هذا النطاق دون أن تأتي منه.`, gov: (d) => `ينتهي ${d} بـ gov.dz، لكنه ليس موقع أي وزارة في القائمة. وقد يكون لهيئة عمومية أخرى.`, noDom: (d) => `ليس ${d} موقع أي وزارة في القائمة. وهذا وحده لا يعني أن الموقع مزيّف: ابحث عن رابط إليه في موقع الوزارة المعنية.`, fake: (d, o, e) => `انتبه: يحتوي ${d} على ${o}، لكنه ينتهي بـ ${e}. هذا العنوان ليس للوزارة.`, sub: 'العنوان الكامل فيه اسم نطاق، مثل interieur.gov.dz.',
    lg: { ar: 'العربية', fr: 'الفرنسية', en: 'الإنجليزية', zgh: 'الأمازيغية' }, lgT: 'اللغات',
    note: { moudjahidine: 'انتهت صلاحية شهادة الأمان في 9 مارس 2026، ولم نفتح هذا الموقع.', finances: 'كان في صيانة يوم 30 ديسمبر 2026.', mines: 'العنوان نفسه لوزارة المحروقات.', hydrocarbures: 'العنوان نفسه لوزارة المناجم.', 'economie-connaissance': 'يؤدي الرابط الرسمي إلى البوابة الوطنية للمؤسسات الناشئة.' },
    download: 'تحميل القائمة', free: 'الأسماء بثلاث لغات، والموقع والنطاق واللغات، وتاريخ الشكل الحالي للوزارة حين تحققنا منه. يمكن إعادة الاستعمال بحرية مع رابط إلى هذه الصفحة.',
    hNum: 'لماذا 34 وزارة؟', pNum: [
      ['عددنا الوزارات في صفحة «تشكيلة الحكومة» ', ['بالعربية', U.ar], ' و', ['بالفرنسية', U.fr], '. وتعطي النسختان الوزارات نفسها، وعددها 34.'],
      ['تذكر هذه الصفحة أيضاً أعضاء في الحكومة لا يرأسون وزارة: والي الجزائر وله رتبة وزير، ووزيرة منتدبة، وكاتبي دولة، والأمين العام للحكومة. وهم غير محسوبين ضمن العدد 34. أما الدفاع الوطني، فتذكر الصفحة وزيراً منتدباً، وقد حسبنا الوزارة.'],
      ['لا ننسخ أسماء الوزراء لأنها تتغير أسرع من هذه الصفحة. تجدها كلها في ', ['التشكيلة الرسمية', U.ar], '.'],
    ],
    hChg: 'ثلاثة تغييرات في ثلاثة عشر شهراً', pChg: 'وزارة تنقسم، وأخرى تضم قطاعاً مجاوراً. والقائمة المنسوخة سنة 2025 صارت خاطئة. هذه هي التغييرات التي تحققنا منها، وقد توجد تغييرات أخرى قبلها.', cChg: ['التاريخ', 'ما الذي تغيّر', 'المصدر'],
    chg: [
      ['14 سبتمبر 2025', 'انقسمت الطاقة إلى وزارتين: الطاقة والطاقات المتجددة من جهة، والمحروقات والمناجم من جهة أخرى. وضُمّ النقل إلى الداخلية.', 'Algérie360', U.s25],
      ['9 أفريل 2026', 'المحروقات من جهة، والمناجم والصناعات المنجمية من جهة أخرى.', 'وكالة الأنباء الجزائرية', U.a26],
      ['13 أكتوبر 2026', 'خرج النقل من الداخلية وعاد وزارة قائمة بذاتها.', 'Algérie Eco', U.o26],
    ],
    pTrace: 'تلحق المواقع بالتغيير متأخرة. ففي 30 ديسمبر 2026 كان عنوان صفحة oilmines.gov.dz ما زال يذكر «المحروقات والمناجم» معاً، وكانت الصفحة الرسمية تحتفظ بكلمة «النقل» في صفة الوزيرة المنتدبة.',
    hSite: 'كيف تعرف الموقع الرسمي لوزارة؟', pSite: [
      ['الطريقة الأكثر أماناً أن تنطلق من موقع الوزير الأول وتتبع رابطه. نهاية العنوان تساعد لكنها لا تكفي: فموقع 29 وزارة من أصل 34 ينتهي بـ gov.dz. أما البقية فهي mdn.dz وmesrs.dz وm-moudjahidine.dz وmtpib.dz وstartup.dz.'],
      ['خُصص النطاق gov.dz للهيئات الحكومية، حسب ', ['مقال في Algérie360', U.ch], ' عن ميثاق التسمية نُشر سنة 2016. ولم نتمكن من قراءة الميثاق نفسه.'],
      ['ثلاثة روابط في الصفحة الرسمية تؤدي إلى عنوان آخر: من mjustice.dz إلى mjustice.gov.dz، ومن marw.dz إلى marw.gov.dz، ومن ministerecommunication.gov.dz إلى mcomm.gov.dz. والعنوانان موجودان في الملفات. أما التجارة الخارجية، فكان رابطها الرسمي يجيب بأن الصفحة غير موجودة، بينما تُفتح الصفحة الرئيسية للموقع بشكل عادي.'],
      ['اقرأ نهاية العنوان أولاً. فالعنوان interieur.gov.dz.example.com ليس للوزارة، لأن نطاقه هو example.com.'],
    ],
    hLang: 'بأي لغة هذه المواقع؟', pLang: (n, a, f, e, z) => `من بين ${n} وزارة فُتح موقعها، تتوفر العربية في ${a}، والفرنسية في ${f}، والإنجليزية في ${e}. وتتوفر اللغات الثلاث في ${z}. نظرنا إلى الصفحة الرئيسية وروابط اللغات فيها، ولم نتحقق من ترجمة كل المحتوى. ويعرض موقع الداخلية الأمازيغية أيضاً.`,
    hDev: 'إدخال هذه القائمة في برنامج', pDev: 'البريد والاتفاقيات والصفقات والاستمارات: تطبيقات كثيرة تسأل «أي وزارة؟». هذا ما نحسب حسابه.',
    dev: [
      ['معرّف ثابت', 'قد يتغير الاسم الكامل مع كل تعديل حكومي. احفظ معرّفاً في ملفاتك، والاسم في جدول منفصل.'],
      ['تاريخ بداية وتاريخ نهاية', 'رسالة مؤرخة في مارس 2026 أُرسلت إلى وزارة المحروقات والمناجم. وفي ماي لم يعد هذا الاسم موجوداً، لكن الرسالة يجب أن تحتفظ به.'],
      ['رابط إلى الوزارة التي خلفتها', 'حين تنقسم وزارة، يقرر شخص أين تذهب الملفات المفتوحة. ولا يستطيع البرنامج أن يخمّن ذلك.'],
      ['ثلاثة أسماء واسم قصير', 'اسم وزارة السكن الكامل طويل. القائمة المنسدلة تحتاج إلى «السكن»، والرسالة تحتاج إلى الاسم كاملاً.'],
      ['عنوان واحد قد يخدم وزارتين', 'يؤدي oilmines.gov.dz إلى المحروقات والمناجم. فلا تجعل النطاق مفتاحاً وحيداً.'],
      ['قارن نهاية النطاق مع النقطة', 'العنوان import.mcepe.gov.dz مقبول لنطاق mcepe.gov.dz. أما fakemcepe.gov.dz فلا.'],
      ['الرتبة في مكان منفصل', 'وزير، ووزير منتدب، وكاتب دولة: إذا احتجت إليها فضعها في جدول آخر مع تواريخها.'],
      ['مراجعة بعد كل تعديل حكومي', 'اكتب تاريخ آخر قراءة بجانب القائمة، واسم المكلف بها.'],
    ],
    js: 'إيجاد الوزارة من عنوان بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الموجود في هذه الصفحة. وتعيد قائمة لأن وزارتين تشتركان في عنوان واحد.',
    sym: 'تبني Symloop برامج حسب الطلب ومنصات ويب وتطبيقات iOS وAndroid وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً للتقدم كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'تحدث معنا عن مشروعك',
    pub: ['هل تحضّر بوابة هيئة عمومية؟ اقرأ ', ['ما يجب كتابته في دفتر الشروط التقني', PORTAL], '.'],
    faqT: 'أسئلة شائعة',
    faq: [
      ['كم عدد الوزارات في الجزائر؟', '34 وزارة، حسب صفحة «تشكيلة الحكومة» في موقع الوزير الأول، التي قرأناها في 30 ديسمبر 2026. ولا يشمل العدد كتاب الدولة والوزراء المنتدبين.'],
      ['أين أجد قائمة الوزراء الجزائريين لسنة 2026؟', 'في موقع الوزير الأول، قسم الحكومة، صفحة «تشكيلة الحكومة»، بالعربية والفرنسية. نضع الرابط بدل الأسماء لأنها تتغير مع كل تعديل حكومي.'],
      ['ما هو الموقع الرسمي لوزارة الداخلية؟', 'interieur.gov.dz. ولخدماتها عبر الإنترنت عناوين تنتهي بالطريقة نفسها، مثل demande12s.interieur.gov.dz.'],
      ['أي وزارة تهتم بالمؤسسات الناشئة؟', 'وزارة اقتصاد المعرفة والمؤسسات الناشئة والمؤسسات المصغرة. ويؤدي رابط موقع الوزير الأول إلى startup.dz، وفيه تُطلب العلامات.'],
      ['هل توجد وزارة للرقمنة في الجزائر؟', 'لا تحمل أي من الوزارات الأربع والثلاثين هذه الكلمة في اسمها. المواصلات السلكية واللاسلكية مع البريد، والمؤسسات الناشئة مع اقتصاد المعرفة.'],
      ['هل ينتهي موقع الوزارة دائماً بـ gov.dz؟', 'لا. هذا حال 29 وزارة من أصل 34. أما الدفاع والتعليم العالي والمجاهدين والأشغال العمومية والمؤسسات الناشئة فلمواقعها نهاية أخرى.'],
      ['ما أسماء الوزارات بالفرنسية؟', 'يظهر الاسم الفرنسي الكامل تحت كل وزارة في القائمة أعلاه، وهو في ملف Excel أيضاً مع الاسم الإنجليزي.'],
    ],
    method: 'المنهجية', methodP: [
      ['ندرج الوزارة إذا كانت في صفحة «تشكيلة الحكومة» بموقع الوزير الأول، التي قرأناها ', ['بالعربية', U.ar], ' و', ['بالفرنسية', U.fr], ' في 30 ديسمبر 2026. ومن هناك تأتي الأسماء مع توحيد الكتابة. أما الأسماء الإنجليزية فهي من ترجمتنا.'],
      ['فتحنا مرة واحدة كل رابط في هذه الصفحة. وكان موقع 32 وزارة من أصل 34 مفتوحاً. كانت المالية تعرض صفحة صيانة، وكانت شهادة موقع المجاهدين منتهية الصلاحية.'],
      ['كلمات البحث مثل «جواز» أو «الضرائب» أضفناها نحن لإرشادك، ولا تصف الصلاحيات الرسمية.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية، ولم تطلبها أي وزارة ولم تراجعها. وقد يجعلها تعديل حكومي خاطئة بين يوم وآخر، فانظر إلى التاريخ.'], ['حالة الموقع هي حالته في يوم واحد. وقد تكون الصيانة أو الشهادة المنتهية قد عولجت بعد ذلك.'], ['لا نعطي أرقام هاتف ولا بريداً إلكترونياً ولا عناوين بريدية. والهيئات العمومية الأخرى ليست في هذه القائمة.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تغيّر اسم أو عنوان؟ اكتب إلينا مع رابط الصفحة الرسمية.',
    related: [['الخدمات العمومية عبر الإنترنت في الجزائر', '/services-publics-en-ligne-algerie/'], ['رقمنة الخدمات العمومية (دليل)', DIGITAL], ['مناقصة برمجيات: دفتر الشروط التقني (دليل)', TENDER], ['برنامج البريد ومكتب التنظيم (دليل)', MAIL], ['الجامعات الجزائرية: 116 مؤسسة', '/liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/'], ['الولايات التسع والستون: الرموز والملفات', '/liste-69-wilayas-algerie-codes-excel-json/'], ['البرامج والتطبيقات: ما تبنيه Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
  },
};

const GOLD = '#E9CD86';
const S = {
  main: { background: '#000', color: '#fff', minHeight: '100vh', padding: '132px 20px 96px' },
  wrap: { maxWidth: 1080, margin: '0 auto' },
  h1: { fontSize: 'clamp(30px,4.4vw,46px)', fontWeight: 300, lineHeight: 1.15, margin: '0 0 20px', maxWidth: 900 },
  lead: { fontSize: 19, lineHeight: 1.65, color: 'rgba(255,255,255,.88)', maxWidth: 860, margin: 0 },
  meta: { display: 'flex', flexWrap: 'wrap', gap: '8px 26px', margin: '26px 0 0', padding: '14px 0', borderTop: '1px solid rgba(255,255,255,.16)', borderBottom: '1px solid rgba(255,255,255,.16)', fontSize: 14, color: 'rgba(255,255,255,.7)' },
  h2: { fontSize: 26, fontWeight: 400, lineHeight: 1.3, margin: '64px 0 14px' },
  p: { fontSize: 16.5, lineHeight: 1.7, color: 'rgba(255,255,255,.78)', maxWidth: 860, margin: '0 0 12px' },
  th: { textAlign: 'start', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,.6)', padding: '12px 10px', borderBottom: '1px solid rgba(255,255,255,.22)' },
  td: { fontSize: 16, lineHeight: 1.5, color: 'rgba(255,255,255,.86)', padding: '11px 10px', borderBottom: '1px solid rgba(255,255,255,.1)', verticalAlign: 'top' },
  num: { fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: GOLD, whiteSpace: 'nowrap' },
  small: { fontSize: 13, lineHeight: 1.5, color: 'rgba(255,255,255,.58)', marginTop: 3 },
  btn: { display: 'inline-flex', alignItems: 'center', minHeight: 46, padding: '0 22px', borderRadius: 6, border: `1px solid ${GOLD}`, color: GOLD, textDecoration: 'none', fontSize: 16 },
};
const CSS = `.un-f,.un-s{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-s:focus-visible,.un-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.un-l{list-style:none;margin:0;padding:0}.un-l li{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:4px 32px;align-items:baseline;padding:16px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16.5px;line-height:1.5}.un-l span{color:rgba(255,255,255,.7);font-size:15px}.un-l a{font-size:15px;text-decoration:underline;overflow-wrap:anywhere}.un-l p{margin:3px 0 0;font-size:14.5px;line-height:1.55;color:rgba(255,255,255,.7)}@media(max-width:760px){.un-l li{grid-template-columns:minmax(0,1fr);padding:14px 0}}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse', maxWidth: 760 };
// domains inside Arabic sentences stay left to right
const ltr = (s) => s.split(/((?:[a-z0-9-]+\.)+[a-z]{2,}|Symloop|Excel|JSON|CSV|Algérie360)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: x.length < 24 ? 'nowrap' : 'normal' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState('');
  const r = useMemo(() => search(q), [q]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y) => (typeof y === 'string' ? ltr(y) : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{ltr(y[0])}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const sep = rtl ? '، ' : ', ';
  const others = { fr: ['ar', 'en'], en: ['fr', 'ar'], ar: ['fr', 'en'] }[L];
  const copy = r.host && !r.list.length ? mimic(r.host) : null;
  const say = r.mail ? t.sub : r.host ? (r.list.length ? t.dom(r.host, r.list.map((m) => m.n[L]).join(sep)) : copy ? t.fake(r.host, copy, r.host.split('.').slice(-2).join('.')) : /(^|\.)gov\.dz$/.test(r.host) ? t.gov(r.host) : t.noDom(r.host)) : t.count(r.list.length);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.fr, U.ar], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.title, numberOfItems: MINISTRIES.length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: MINISTRIES.map((m, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'GovernmentOrganization', name: m.n[L], alternateName: others.map((x) => m.n[x]), ...(m.url ? { url: m.url } : {}), address: { '@type': 'PostalAddress', addressCountry: 'DZ' } } })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } })) },
  ];
  return (
    <>
      <SEO title={t.seoTitle} description={t.seoDescription} keywords={t.keywords} type="article" structuredData={structuredData} localBusiness={false} breadcrumbs={[{ name: t.home, url: 'https://symloop.com/' }, { name: t.title, url: base }]} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main dir={rtl ? 'rtl' : 'ltr'} style={S.main}>
        <article style={S.wrap}>
          <h1 style={S.h1}>{t.title}</h1>
          <p style={S.lead}>{t.lead}</p>
          <div style={S.meta}><span>{t.verified} <time dateTime={VERIFIED_ON}>{DATE[L]}</time></span><span>{t.nb}</span><span>{t.by}</span></div>

          <section id="chercher" style={{ margin: '36px 0 0', maxWidth: 760 }}>
            <label htmlFor="uq" style={{ display: 'block', margin: '0 0 8px', fontSize: 17 }}>{t.search}</label>
            <input id="uq" className="un-f" type="search" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => setQ(x)}><bdi>{x}</bdi></button>))}</div>
            <p role="status" style={{ ...S.p, margin: '18px 0 4px' }}>{ltr(say)}</p>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <div id="liste" style={{ marginTop: 22 }}><ul className="un-l">{r.list.map((m) => (<li key={m.id} id={`m-${m.id}`}><div>{m.n[L]}{others.map((x) => (<p key={x} lang={x} dir={x === 'ar' ? 'rtl' : 'ltr'} style={{ textAlign: rtl ? 'right' : 'left' }}>{m.n[x]}</p>))}</div><div>{m.url ? <a href={m.url} rel="noopener" target="_blank" style={A}><bdi dir="ltr">{m.dom}</bdi></a> : <bdi dir="ltr" style={{ fontSize: 15 }}>{m.dom}</bdi>}{m.langs.length ? <p><span className="sr-only">{t.lgT} </span>{m.langs.map((x) => t.lg[x]).join(sep)}</p> : null}{t.note[m.id] ? <p>{t.note[m.id]}</p> : null}</div></li>))}</ul></div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="combien"><h2 style={S.h2}>{t.hNum}</h2>{t.pNum.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="changements"><h2 style={S.h2}>{t.hChg}</h2><p style={S.p}>{t.pChg}</p>
            <table style={TB}><thead><tr>{t.cChg.slice(0, 2).map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{t.chg.map(([d, x, n, u]) => (<tr key={d}><td style={{ ...S.td, color: '#fff', minWidth: 104 }}>{d}</td><td style={S.td}>{x}<br /><span style={{ fontSize: 14 }}>{t.cChg[2]}{L === 'fr' ? '\u00a0' : ''}: </span><a href={u} rel="noopener" target="_blank" style={A}>{n}</a></td></tr>))}</tbody></table>
            <p style={{ ...S.p, marginTop: 20 }}>{ltr(t.pTrace)}</p></section>

          <section id="site-officiel"><h2 style={S.h2}>{t.hSite}</h2>{t.pSite.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="langues"><h2 style={S.h2}>{t.hLang}</h2><p style={S.p}>{t.pLang(OPEN.length, offers('ar'), offers('fr'), offers('en'), OPEN.filter((m) => ['ar', 'fr', 'en'].every((x) => m.langs.includes(x))).length)}</p></section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{flat(t.pub)}</p><p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{ltr(b)}</p></div>))}</section>

          <section id="methode"><h2 style={S.h2}>{t.method}</h2>{t.methodP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.limits}</h2>{t.limitsP.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>
          <section><h2 style={S.h2}>{t.fix}</h2><p style={S.p}>{t.fixP} <a href="mailto:contact@symloop.com" style={{ color: '#fff' }}><bdi dir="ltr">contact@symloop.com</bdi></a></p></section>

          <p style={{ ...S.p, marginTop: 44, maxWidth: 'none' }}>{t.related.map(([x, href], i) => (<span key={href}>{i ? ' · ' : ''}<Link href={href} style={{ color: '#fff' }}>{x}</Link></span>))}</p>
        </article>
      </main>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return { props: { locale: locale || 'fr', ...(await serverSideTranslations(locale || 'fr', ['common'])) } };
}
