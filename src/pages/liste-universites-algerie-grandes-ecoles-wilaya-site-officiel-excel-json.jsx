// /liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/ — source page: the 116 public higher-education institutions of Algeria with wilaya and
// official website, a search that also recognises a university e-mail address in the browser, Excel, CSV and JSON files. FR / EN / AR. Data: src/data/sources/algeria-universities-2026.js.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import SEO from '../components/SEO';
import { WILAYAS } from '../data/sources/algeria-wilayas';
import { UNIS, PRIVATE, VERIFIED_ON } from '../data/sources/algeria-universities-2026';

const SLUG = 'liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json';
const ELEARN = '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/';
const EXAM = '/blog/plateforme-d-examen-en-ligne-algerie-2027-creer-un-examen-en-ligne-banque-de-questions-correction/';
const BIB = '/blog/logiciel-gestion-bibliotheque-algerie-2027-catalogue-prets-retours-inventaire-ecole-universite/';
const CENTRE = '/blog/logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations/';
const F = '/data/universites-algerie';
const FILES = [['Excel', `${F}.xlsx`, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'], ['CSV', `${F}.csv`, 'text/csv'], ['JSON', `${F}.json`, 'application/json']];
const U = {
  ar: 'https://www.mesrs.dz/reseau-universitaire-ar/', fr: 'https://www.mesrs.dz/fr/reseau-universitaire/', en: 'https://www.mesrs.dz/en/university-network/', agr: 'https://www.mesrs.dz/index.php/fr/agregats-2024-2025-3/',
  hor: 'https://www.horizons.dz/2025/05/horizons-dz-nation-une-reconnaissance-europeenne-pour-lelite-algerienne/', rad: 'https://news.radioalgerie.dz/ar/node/48636', nano: 'https://news.radioalgerie.dz/fr/node/24292',
};
const TYPES = ['univ', 'school', 'ens', 'centre'];
const BY = Object.fromEntries(WILAYAS.map((w) => [w.code, w]));
const COUNT = UNIS.reduce((a, u) => ({ ...a, [u.w]: (a[u.w] || 0) + 1 }), {});
const WITH = WILAYAS.filter((w) => COUNT[w.code]).sort((a, b) => COUNT[b.code] - COUNT[a.code] || a.code.localeCompare(b.code));
const WITHOUT = WILAYAS.filter((w) => !COUNT[w.code]);
const SAME = { university: 'universite', universities: 'universite', universites: 'universite', school: 'ecole', schools: 'ecole', ecoles: 'ecole', algiers: 'alger', higher: 'superieure', national: 'nationale', center: 'centre', science: 'sciences' };
const SKIP = new Set(['of', 'the', 'de', 'du', 'des', 'd', 'la', 'le', 'les', 'l', 'et', 'and', 'في']);
const words = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((x) => x && !SKIP.has(x)).map((x) => SAME[x] || x.replace(/^(ال|بال|لل|ل(?=ا))(?=.{3})/, ''));
const HAY = UNIS.map((u) => words(`${u.fr} ${u.ar} ${u.ac} ${BY[u.w].fr} ${BY[u.w].ar} ${u.type === 'ens' ? 'ENS' : ''}`));
// "name@etu.univ-x.dz", "https://www.univ-x.dz/page" or "univ-x.dz" gives a domain; anything else is a name
const hostOf = (raw) => {
  const s = raw.trim().toLowerCase();
  const h = s.includes('@') ? s.split('@').pop() : s.replace(/^[a-z]+:\/\//, '').split(/[/?#]/)[0].replace(/^www\./, '');
  const c = h.replace(/[>.,;\s]+$/, '');
  return /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(c) ? c : null;
};
const ends = (h, d) => !!d && (h === d || h.endsWith(`.${d}`));
const search = (raw, type, wil) => {
  const h = hostOf(raw); const q = h ? [] : words(raw); const mail = !h && raw.includes('@');
  const pool = UNIS.map((u, i) => [u, HAY[i]]).filter(([u]) => (!type || u.type === type) && (!wil || u.w === wil));
  const by = (f) => pool.filter(([, w]) => q.every((x) => w.some((y) => f(x, y)))).map(([u]) => u);
  if (h) return { host: h, mail, list: pool.map(([u]) => u).filter((u) => ends(h, u.dom) || ends(h, u.old)) };
  if (mail) return { host: h, mail, list: [] };
  const whole = by((x, y) => y === x); // whole words first: "ENS" must not list every ENSA or ENSV
  const list = whole.length ? whole : by((x, y) => y.startsWith(x));
  return { host: h, mail, list };
};
const JS = `// LIST = the "institutions" array of universites-algerie.json
function institutionOf(address) {
  const host = address.trim().toLowerCase().split('@').pop();
  const same = d => d && (host === d || host.endsWith('.' + d));
  return LIST.find(x => same(x.domain) || same(x.earlier_domain)) || null;
}`;
const DATE = { fr: '29 décembre 2026', en: '29 December 2026', ar: '29 ديسمبر 2026' };

const T = {
  fr: {
    seoTitle: 'Liste des universités en Algérie : 116 établissements publics',
    seoDescription: 'Liste des universités en Algérie : 58 universités, 40 écoles nationales et supérieures, 13 ENS et 5 centres universitaires, avec wilaya et site officiel. Excel, CSV et JSON.',
    keywords: 'liste des universités en algérie, université algérie, liste des universités algériennes, liste des écoles supérieures en algérie, liste des universités privées en algérie, universities in algeria, الجامعات الجزائرية, جامعات الجزائر',
    title: 'Liste des universités en Algérie : 116 établissements publics, avec wilaya et site officiel',
    lead: 'Le ministère de l’Enseignement supérieur liste 116 établissements publics : 58 universités, 40 écoles nationales et supérieures, 13 écoles normales supérieures et 5 centres universitaires. Les voici avec leur wilaya et leur site officiel. Cette page ne classe personne.',
    verified: 'Vérifié le', by: 'Page publiée par Symloop', nb: '116 établissements',
    search: 'Nom, sigle, wilaya, site ou adresse électronique', try: ['USTHB', 'Oran', 'nom@univ-alger2.dz'], allTypes: 'Tous les types', allWil: 'Toutes les wilayas', type: 'Type', wil: 'Wilaya',
    local: 'La recherche se fait dans votre navigateur. Rien n’est envoyé.',
    count: (n) => (n === 0 ? 'Aucun établissement de la liste ne correspond.' : n === 1 ? '1 établissement.' : `${n} établissements.`),
    dom: (d, n) => `Le domaine ${d} est celui de : ${n}. Cela ne prouve pas que la personne y est inscrite.`, noDom: (d) => `Le domaine ${d} n’est celui d’aucun des 116 établissements de la liste.`, sub: 'Une adresse complète contient un nom de domaine, par exemple univ-alger2.dz.',
    types: { univ: 'Universités', school: 'Écoles nationales et supérieures', ens: 'Écoles normales supérieures', centre: 'Centres universitaires' },
    noSite: 'Aucune page n’a répondu le jour de la lecture',
    download: 'Télécharger la liste', free: 'Noms en français et en arabe, type, wilaya, site et domaine. Libre de réutilisation, avec un lien vers cette page.',
    hNum: 'Pourquoi 116, et pas 117 ?', pNum: [
      ['La ', ['page en arabe du ministère', U.ar], ' affiche 58 universités, 5 centres, 40 écoles et 13 écoles normales. Ses listes donnent exactement ces nombres, soit 116.'],
      ['Sa page de ', ['statistiques 2024-2025', U.agr], ' en compte 117, avec 55 universités et 9 centres universitaires. Naâma, Tipaza et Tindouf figurent maintenant parmi les universités.'],
      ['Les trois versions du site ne disent pas la même chose. La ', ['page française', U.fr], ' oublie le centre universitaire de Maghnia. La ', ['page anglaise', U.en], ' garde quatre écoles qui ne sont plus sur les deux autres, à Alger et à Annaba, et il lui en manque quatre plus récentes, dont la cybersécurité et les nanosciences. Nous avons suivi la page arabe.'],
    ],
    hWil: 'Combien d’établissements par wilaya ?', pWil: (a, n) => `${a} wilayas sur 69 ont au moins un siège. Les 48 wilayas d’avant 2019 en ont toutes un. Parmi les plus récentes, seules Aflou, Barika et Bou Saâda en ont un. Sans siège dans la liste : ${n}. Une annexe peut y exister : nous ne les avons pas comptées.`, cWil: ['Wilaya', 'Établissements'],
    pKolea: 'Attention à cinq écoles que l’on croit souvent à Alger : EHEC, ENSSEA, ESC, ENSM et ESGEN sont au pôle universitaire de Koléa, dans la wilaya de Tipaza.',
    hPriv: 'Les établissements privés agréés', pPriv: [['Le ministère publie aussi une liste d’établissements privés agréés : 24 noms sur sa page française, 28 sur sa page arabe. Voici la liste française, telle qu’elle est publiée. Avant une inscription, demandez au ministère si l’agrément est toujours valable et quels diplômes il couvre.'], ['Les 28 noms de la page arabe sont dans le fichier Excel et sur la ', ['version arabe de cette page', '/ar/liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/#prives'], '.']],
    hOther: 'Les écoles des autres ministères', pOther: ['La ', ['page arabe', U.ar], ' nomme aussi 54 établissements d’autres ministères, dont le ministère de l’Enseignement supérieur suit la partie pédagogique. Ils ne sont pas dans les 116.'], cOther: ['Tutelle et exemples (noms traduits)', 'Nombre'],
    other: [['Santé', 26, 'Instituts nationaux de formation supérieure paramédicale et de sages-femmes. La page a 27 lignes, dont une répétée.'], ['Défense nationale', 16, 'Écoles et académies militaires.'], ['Culture et arts', 5, 'Beaux-arts, musique, arts du spectacle et audiovisuel, cinéma, conservation des biens culturels.'], ['Poste et télécommunications', 2, 'Écoles d’Alger et d’Oran.'], ['Transports', 1, 'École nationale supérieure maritime, Bou Ismaïl.'], ['Jeunesse et sports', 1, 'École supérieure des sciences et technologies du sport, Alger.'], ['Tourisme', 1, 'École nationale supérieure du tourisme, Alger.'], ['Travail et sécurité sociale', 1, 'École supérieure de la sécurité sociale, Ben Aknoun.'], ['Premier ministère, agence spatiale', 1, 'Sciences géodésiques et techniques spatiales, Arzew.']],
    hMail: 'Reconnaître une adresse universitaire', pMail: ['Une plateforme de cours, une offre étudiante ou un concours demande souvent une adresse d’université. Il n’y a pas de terminaison commune : 52 universités sur 58 ont un domaine qui commence par « univ- », et 20 établissements de la liste ont un domaine en .edu.dz. Il faut donc une liste.', 'Le domaine dit quel établissement a créé l’adresse. Il ne dit pas si la personne est étudiante, enseignante ou partie depuis longtemps. Pour un droit réservé aux étudiants, demandez aussi une preuve de l’année en cours, et ne la gardez pas plus longtemps que nécessaire.'],
    hDev: 'Mettre cette liste dans un logiciel', pDev: 'E-learning, bibliothèque, stages, recrutement : voici ce que nous prévoyons quand une application demande « votre université ».',
    dev: [
      ['Un identifiant, pas le nom', 'Un centre devient une université, une école change de nom. Le dossier de l’étudiant doit suivre sans être modifié.'],
      ['Des dates de début et de fin', 'Un diplôme garde le nom de l’établissement qui l’a délivré, même si celui-ci n’existe plus.'],
      ['Deux langues et des sigles', 'Les gens tapent USTHB, « Bab Ezzouar » ou « هواري بومدين ». Les trois doivent trouver la même ligne.'],
      ['Le type à part', 'Université, école, école normale et centre n’ont pas les mêmes règles. Une colonne évite de les deviner dans le nom.'],
      ['Plusieurs domaines par établissement', 'Cinq anciens domaines mènent encore au site actuel, par exemple cu-tipaza.dz. Des adresses anciennes peuvent rester en usage.'],
      ['Comparer la fin du domaine, avec le point', 'etu.univ-alger2.dz convient. fauxuniv-alger2.dz ne convient pas, et finit pourtant par les mêmes lettres.'],
      ['Ne pas se fier à une seule réponse DNS', 'Le jour du contrôle, un serveur DNS ne trouvait pas de messagerie pour des domaines où deux autres en trouvaient. Redemandez avant de refuser une adresse.'],
      ['Un choix « autre établissement »', 'Privé, étranger, autre ministère : laissez écrire le nom, et faites-le vérifier par une personne.'],
    ],
    js: 'Trouver l’établissement d’une adresse en JavaScript', jsP: 'La fonction utilise le fichier JSON de cette page. Elle lit le domaine, sans vérifier que l’adresse existe.',
    sym: 'Symloop construit des logiciels sur mesure, des plateformes web, des applications iOS et Android et des systèmes d’IA, depuis Alger et Sétif. Vous validez un périmètre écrit avant le départ, vous voyez une démonstration toutes les deux semaines, et le code comme les comptes sont à votre nom.', cta: 'Parler de votre projet',
    faqT: 'Questions fréquentes',
    faq: [
      ['Combien y a-t-il d’universités en Algérie ?', '58 universités publiques selon la page du ministère lue le 29 décembre 2026, dont l’Université de la formation continue. Avec les écoles, les écoles normales et les centres universitaires, on arrive à 116 établissements.'],
      ['Quelles sont les universités d’Alger ?', 'Alger 1, Alger 2, Alger 3, l’USTHB à Bab Ezzouar et l’Université de la formation continue. La wilaya d’Alger accueille aussi 16 écoles nationales et supérieures et 3 écoles normales supérieures.'],
      ['Quelle est la différence entre une université et un centre universitaire ?', 'Ce sont deux statuts différents, fixés par deux textes différents. Un centre peut devenir une université : c’est ce que montre la comparaison des listes pour Naâma, Tipaza et Tindouf. La page du ministère garde cinq centres : Illizi, Aflou, Barika, El Bayadh et Maghnia.'],
      ['Quelles sont les écoles d’informatique et d’IA ?', 'La liste contient l’ESI à Oued Smar, l’ESI de Sidi Bel Abbès, l’ESTIN à Béjaïa, l’École d’intelligence artificielle, l’École de cybersécurité et l’École des systèmes autonomes à Sidi Abdallah. Les universités ont aussi leurs formations.'],
      ['Où trouver la liste des universités privées en Algérie ?', 'Sur la page « Réseau universitaire » du ministère, tout en bas. Sa version arabe a 28 noms et sa version française 24. Vérifiez l’agrément auprès du ministère avant de payer une inscription.'],
      ['Quelle est la meilleure université algérienne ?', 'Cette page ne répond pas à cette question. Les classements internationaux mesurent surtout la recherche. Pour choisir, regardez la spécialité, la moyenne demandée, la ville et le programme sur le site de l’établissement.'],
      ['Existe-t-il un fichier Excel des universités ?', 'Oui, sur cette page : nom en français et en arabe, type, wilaya, site et domaine, en Excel, CSV et JSON.'],
    ],
    method: 'Méthode', methodP: [
      ['La liste vient de la page « Réseau universitaire » du ministère, lue en ', ['arabe', U.ar], ', en ', ['français', U.fr], ' et en ', ['anglais', U.en], ' le 29 décembre 2026. Un établissement est retenu s’il figure sur la version arabe parmi les universités, les écoles, les écoles normales ou les centres.'],
      ['Nous avons ensuite ouvert le site de chaque établissement et vérifié qu’il porte bien son nom : 113 sur 116. La wilaya est celle du nom ou de l’adresse publiée sur le site, avec le ', ['découpage en 69 wilayas', '/liste-69-wilayas-algerie-codes-excel-json/'], '.'],
      ['Le siège de l’École de mathématique, qui n’a pas répondu, vient d’', ['un article d’Horizons', U.hor], ', et celui de l’École de sourds-muets d’', ['un article de la Radio algérienne', U.rad], '. L’École des nanosciences est placée à Sidi Abdallah d’après ', ['l’annonce de sa création', U.nano], '. Nous avons cherché un serveur de messagerie pour chaque domaine, avec trois serveurs DNS.'],
    ],
    limits: 'Limites', limitsP: [['Cette page n’est pas un document officiel. Trois écoles n’ont pas de lien : mathématique, nanosciences et forêts. Leur site n’a pas répondu, ce qui peut être passager.'], ['Les noms sont ceux du ministère, avec les fautes de frappe corrigées. Certains établissements écrivent le leur autrement. Nous n’avons pas relu les décrets de création.'], ['Un établissement peut avoir plusieurs campus dans plusieurs wilayas. Seul le siège est indiqué.']],
    fix: 'Signaler une erreur', fixP: 'Un nom, un site ou un statut a changé ? Écrivez-nous avec le lien de la page officielle.',
    related: [['Créer une plateforme de formation en ligne (guide)', ELEARN], ['Plateforme d’examen en ligne (guide)', EXAM], ['Logiciel de gestion de bibliothèque (guide)', BIB], ['Logiciel pour centre de formation (guide)', CENTRE], ['Cours en ligne en Algérie', '/cours-en-ligne-algerie/'], ['Sites éducatifs algériens', '/sites-educatifs-algeriens/'], ['Les 69 wilayas : codes et fichiers', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Logiciels et applications : ce que Symloop construit', '/services/software-engineering/'], ['Toutes nos listes vérifiées', '/tech-algerie/']], home: 'Accueil',
  },
  en: {
    seoTitle: 'Universities in Algeria: list of 116 public institutions',
    seoDescription: 'Universities in Algeria: 58 universities, 40 national and higher schools, 13 teacher-training schools and 5 university centres, with province and official website. Excel, CSV, JSON.',
    keywords: 'universities in algeria, list of universities in algeria, algerian universities, public universities algeria, private universities in algeria, higher schools algeria, algeria university email domains',
    title: 'Universities in Algeria: the 116 public institutions, with province and official website',
    lead: 'Algeria’s ministry of higher education lists 116 public institutions: 58 universities, 40 national and higher schools, 13 teacher-training schools and 5 university centres. Here they are, with their wilaya (province) and official website. This page ranks nobody.',
    verified: 'Verified on', by: 'Page published by Symloop', nb: '116 institutions',
    search: 'Name, acronym, wilaya, website or email address', try: ['USTHB', 'Oran', 'name@univ-alger2.dz'], allTypes: 'All types', allWil: 'All wilayas', type: 'Type', wil: 'Wilaya',
    local: 'The search runs in your browser. Nothing is sent.',
    count: (n) => (n === 0 ? 'No institution in the list matches.' : n === 1 ? '1 institution.' : `${n} institutions.`),
    dom: (d, n) => `The domain ${d} belongs to: ${n}. It does not prove that the person is enrolled there.`, noDom: (d) => `The domain ${d} belongs to none of the 116 institutions in the list.`, sub: 'A full address contains a domain name, for example univ-alger2.dz.',
    types: { univ: 'Universities', school: 'National and higher schools', ens: 'Teacher-training schools (ENS)', centre: 'University centres' },
    noSite: 'No page answered on the day we read it',
    download: 'Download the list', free: 'Names in French and Arabic, type, wilaya, website and domain. Free to reuse, with a link to this page.',
    hNum: 'Why 116, and not 117?', pNum: [
      ['The ', ['ministry’s Arabic page', U.ar], ' shows 58 universities, 5 centres, 40 schools and 13 teacher-training schools. Its lists give exactly these numbers, 116 in all.'],
      ['Its ', ['2024–2025 statistics page', U.agr], ' counts 117, with 55 universities and 9 university centres. Naâma, Tipaza and Tindouf now appear among the universities.'],
      ['The three versions of the site do not say the same thing. The ', ['French page', U.fr], ' leaves out the university centre of Maghnia. The ', ['English page', U.en], ' keeps four schools that are no longer on the other two, in Algiers and Annaba, and lacks four newer ones, including cybersecurity and nanoscience. We followed the Arabic page.'],
    ],
    hWil: 'How many institutions in each wilaya?', pWil: (a, n) => `${a} wilayas out of 69 have at least one seat. All 48 wilayas that existed before 2019 have one. Among the newer ones, only Aflou, Barika and Bou Saâda do. With no seat in the list: ${n}. A branch may exist there: we did not count branches.`, cWil: ['Wilaya', 'Institutions'],
    pKolea: 'Five schools often thought to be in Algiers are not: EHEC, ENSSEA, ESC, ENSM and ESGEN are on the Koléa university campus, in the wilaya of Tipaza.',
    hPriv: 'Licensed private institutions', pPriv: [['The ministry also publishes a list of licensed private institutions: 24 names on its French page, 28 on its Arabic page. Here is the French list, as published. Before enrolling, ask the ministry whether the licence is still valid and which degrees it covers.'], ['The 28 names of the Arabic page are in the Excel file and on the ', ['Arabic version of this page', '/ar/liste-universites-algerie-grandes-ecoles-wilaya-site-officiel-excel-json/#prives'], '.']],
    hOther: 'Schools run by other ministries', pOther: ['The ', ['Arabic page', U.ar], ' also names 54 institutions of other ministries, whose teaching is supervised by the ministry of higher education. They are not among the 116.'], cOther: ['Run by, with examples (translated names)', 'Number'],
    other: [['Health', 26, 'National institutes for paramedical and midwifery training. The page has 27 lines, one of them repeated.'], ['National defence', 16, 'Military schools and academies.'], ['Culture and arts', 5, 'Fine arts, music, performing arts and audiovisual, cinema, conservation of cultural property.'], ['Post and telecommunications', 2, 'Schools in Algiers and Oran.'], ['Transport', 1, 'Higher national maritime school, Bou Ismaïl.'], ['Youth and sports', 1, 'Higher school of sports sciences and technologies, Algiers.'], ['Tourism', 1, 'Higher national school of tourism, Algiers.'], ['Labour and social security', 1, 'Higher school of social security, Ben Aknoun.'], ['Prime ministry, space agency', 1, 'Geodetic sciences and space techniques, Arzew.']],
    hMail: 'Recognising a university email address', pMail: ['A course platform, a student offer or a competition often asks for a university address. There is no common ending: 52 universities out of 58 have a domain that starts with “univ-”, and 20 institutions in the list have a domain in .edu.dz. So a list is needed.', 'The domain tells you which institution created the address. It does not tell you whether the person is a student, a teacher or someone who left long ago. For anything reserved for students, also ask for proof for the current year, and do not keep it longer than necessary.'],
    hDev: 'Putting this list into software', pDev: 'E-learning, library, internships, recruitment: here is what we plan for when an application asks for “your university”.',
    dev: [
      ['An identifier, not the name', 'A centre becomes a university, a school changes its name. The student’s record must follow without being edited.'],
      ['Start and end dates', 'A degree keeps the name of the institution that awarded it, even if that institution no longer exists.'],
      ['Two languages, and acronyms', 'People type USTHB, “Bab Ezzouar” or “هواري بومدين”. All three must find the same row.'],
      ['The type in its own column', 'University, school, teacher-training school and centre follow different rules. A column avoids guessing from the name.'],
      ['Several domains per institution', 'Five earlier domains still lead to the present website, for example cu-tipaza.dz. Old addresses may still be in use.'],
      ['Compare the end of the domain, with the dot', 'etu.univ-alger2.dz is fine. fakeuniv-alger2.dz is not, although it ends with the same letters.'],
      ['Do not trust a single DNS answer', 'On the day of the check, one DNS server found no mail server for domains where two others did. Ask again before refusing an address.'],
      ['An “other institution” choice', 'Private, foreign, another ministry: let people type the name, and have a person check it.'],
    ],
    js: 'Finding the institution of an address in JavaScript', jsP: 'The function uses the JSON file of this page. It reads the domain, without checking that the address exists.',
    sym: 'Symloop builds custom software, web platforms, iOS and Android apps and AI systems from Algiers and Sétif. You approve a written scope before work starts, you see a demo every two weeks, and the code and accounts are in your name.', cta: 'Talk about your project',
    faqT: 'Frequently asked questions',
    faq: [
      ['How many universities are there in Algeria?', '58 public universities according to the ministry’s page read on 29 December 2026, including the University of Continuing Education. With the schools, the teacher-training schools and the university centres, the total is 116 institutions.'],
      ['Which universities are in Algiers?', 'Algiers 1, Algiers 2, Algiers 3, USTHB in Bab Ezzouar and the University of Continuing Education. The wilaya of Algiers also has 16 national and higher schools and 3 teacher-training schools.'],
      ['What is the difference between a university and a university centre?', 'They are two different legal forms, set by two different texts. A centre can become a university, as comparing the lists shows for Naâma, Tipaza and Tindouf. The ministry’s page keeps five centres: Illizi, Aflou, Barika, El Bayadh and Maghnia.'],
      ['Which schools teach computing and AI?', 'The list contains ESI in Oued Smar, ESI in Sidi Bel Abbès, ESTIN in Béjaïa, and the schools of artificial intelligence, cybersecurity and autonomous systems in Sidi Abdallah. The universities have their own programmes too.'],
      ['Where is the list of private universities in Algeria?', 'At the bottom of the ministry’s “University network” page. The Arabic version has 28 names and the French version 24. Check the licence with the ministry before paying for a place.'],
      ['What is the best university in Algeria?', 'This page does not answer that question. International rankings mainly measure research. To choose, look at the field, the grade required, the town and the programme on the institution’s own website.'],
      ['Why are the names in French?', 'The ministry’s English page also gives most names in French, and many institutions use several English names. The Arabic names are in the files.'],
    ],
    method: 'Method', methodP: [
      ['The list comes from the ministry’s “University network” page, read in ', ['Arabic', U.ar], ', ', ['French', U.fr], ' and ', ['English', U.en], ' on 29 December 2026. An institution is included if the Arabic version lists it among the universities, schools, teacher-training schools or centres.'],
      ['We then opened each institution’s website and checked that it carries its name: 113 out of 116. The wilaya comes from the name or from the address published on the site, using the ', ['69-wilaya division', '/liste-69-wilayas-algerie-codes-excel-json/'], '.'],
      ['The seat of the school of mathematics, which did not answer, comes from ', ['an article in Horizons', U.hor], ', and that of the school for teachers of the deaf from ', ['an Algerian Radio article', U.rad], '. The nanoscience school is placed in Sidi Abdallah on the basis of ', ['the announcement of its creation', U.nano], '. We looked for a mail server for each domain, using three DNS servers.'],
    ],
    limits: 'Limits', limitsP: [['This page is not an official document. Three schools have no link: mathematics, nanoscience and forestry. Their websites did not answer, which may be temporary.'], ['The names are the ministry’s, with typing errors corrected. Some institutions write theirs differently. We did not reread the decrees that created them.'], ['An institution may have several campuses in several wilayas. Only the seat is given.']],
    fix: 'Report an error', fixP: 'Has a name, a website or a status changed? Write to us with the link to the official page.',
    related: [['Creating an online training platform (guide)', ELEARN], ['Online exam platform (guide)', EXAM], ['Library management software (guide)', BIB], ['Training centre software (guide)', CENTRE], ['Online courses in Algeria', '/cours-en-ligne-algerie/'], ['Algerian educational websites', '/sites-educatifs-algeriens/'], ['The 69 wilayas: codes and files', '/liste-69-wilayas-algerie-codes-excel-json/'], ['Software and apps: what Symloop builds', '/services/software-engineering/'], ['All our verified lists', '/tech-algerie/']], home: 'Home',
  },
  ar: {
    seoTitle: 'الجامعات الجزائرية: قائمة 116 مؤسسة عمومية',
    seoDescription: 'قائمة الجامعات الجزائرية: 58 جامعة و40 مدرسة وطنية وعليا و13 مدرسة عليا للأساتذة وخمسة مراكز جامعية، مع الولاية والموقع الرسمي. ملفات Excel وCSV وJSON.',
    keywords: 'الجامعات الجزائرية, جامعات الجزائر, قائمة الجامعات الجزائرية, أسماء الجامعات الجزائرية, المدارس العليا في الجزائر, الجامعات الخاصة في الجزائر, المراكز الجامعية',
    title: 'الجامعات الجزائرية: قائمة 116 مؤسسة عمومية مع الولاية والموقع الرسمي',
    lead: 'تذكر وزارة التعليم العالي والبحث العلمي 116 مؤسسة عمومية: 58 جامعة، و40 مدرسة وطنية وعليا، و13 مدرسة عليا للأساتذة، وخمسة مراكز جامعية. إليك أسماءها مع الولاية والموقع الرسمي. وهذه الصفحة لا ترتّب أحداً.',
    verified: 'تاريخ التحقق', by: 'صفحة تنشرها Symloop', nb: '116 مؤسسة',
    search: 'اسم أو ولاية أو موقع أو عنوان بريد إلكتروني', try: ['هواري بومدين', 'وهران', 'name@univ-alger2.dz'], allTypes: 'كل الأنواع', allWil: 'كل الولايات', type: 'النوع', wil: 'الولاية',
    local: 'يجري البحث داخل متصفحك، ولا يُرسل أي شيء.',
    count: (n) => (n === 0 ? 'لا توجد في القائمة مؤسسة مطابقة.' : n === 1 ? 'مؤسسة واحدة.' : n === 2 ? 'مؤسستان.' : n < 11 ? `${n} مؤسسات.` : `${n} مؤسسة.`),
    dom: (d, n) => `النطاق ${d} تابع لـ: ${n}. وهذا لا يثبت أن الشخص مسجّل فيها.`, noDom: (d) => `النطاق ${d} لا يتبع أي مؤسسة من المؤسسات الـ 116.`, sub: 'العنوان الكامل يحتوي على اسم نطاق، مثل univ-alger2.dz.',
    types: { univ: 'الجامعات', school: 'المدارس الوطنية والعليا', ens: 'المدارس العليا للأساتذة', centre: 'المراكز الجامعية' },
    noSite: 'لم تُجب أي صفحة يوم القراءة',
    download: 'تنزيل القائمة', free: 'الأسماء بالعربية والفرنسية، والنوع، والولاية، والموقع، والنطاق. إعادة الاستعمال حرة مع رابط إلى هذه الصفحة.',
    hNum: 'لماذا 116 وليس 117؟', pNum: [
      ['تعرض ', ['صفحة الوزارة بالعربية', U.ar], ' 58 جامعة وخمسة مراكز و40 مدرسة و13 مدرسة عليا للأساتذة. وقوائمها تعطي هذه الأعداد بالضبط، أي 116 مؤسسة.'],
      ['أما ', ['صفحة إحصاءات 2024-2025', U.agr], ' فتعدّ 117 مؤسسة، منها 55 جامعة وتسعة مراكز جامعية. وقد صارت النعامة وتيبازة وتندوف الآن ضمن الجامعات.'],
      ['ولا تقول النسخ الثلاث من الموقع الشيء نفسه. فـ', ['الصفحة الفرنسية', U.fr], ' لا تذكر المركز الجامعي لمغنية. و', ['الصفحة الإنجليزية', U.en], ' ما زالت تذكر أربع مدارس في الجزائر وعنابة غابت عن الصفحتين الأخريين، وتنقصها أربع مدارس أحدث، منها الأمن السيبراني وعلم النانو. وقد اعتمدنا الصفحة العربية.'],
    ],
    hWil: 'كم مؤسسة في كل ولاية؟', pWil: (a, n) => `يوجد مقر واحد على الأقل في ${a} ولاية من أصل 69. وكل الولايات الـ 48 السابقة لسنة 2019 فيها مقر. ومن بين الولايات الأحدث، يوجد مقر في أفلو وبريكة وبوسعادة فقط. أما الولايات التي لا مقر فيها ضمن القائمة فهي: ${n}. وقد توجد فيها ملحقة، ولم نحسب الملحقات.`, cWil: ['الولاية', 'عدد المؤسسات'],
    pKolea: 'انتبه إلى خمس مدارس يُظن كثيراً أنها في الجزائر العاصمة: مدرسة الدراسات العليا التجارية، والمدرسة العليا للتجارة، ومدرسة الإحصاء والاقتصاد التطبيقي، ومدرسة المناجمنت، ومدرسة التسيير والاقتصاد الرقمي. فهي في القطب الجامعي بالقليعة، ولاية تيبازة.',
    hPriv: 'المؤسسات الخاصة المرخّصة', pPriv: [['تنشر الوزارة أيضاً قائمة بالمؤسسات الخاصة المرخّصة: 28 اسماً في صفحتها العربية و24 في صفحتها الفرنسية. إليك القائمة العربية كما نُشرت. وقبل التسجيل، اسأل الوزارة هل ما زالت الرخصة سارية، وأي شهادات تشملها.']],
    hOther: 'مدارس الوزارات الأخرى', pOther: ['تذكر ', ['الصفحة العربية', U.ar], ' أيضاً 54 مؤسسة تابعة لوزارات أخرى، وتخضع للوصاية البيداغوجية لوزارة التعليم العالي. وهي ليست ضمن المؤسسات الـ 116.'], cOther: ['الجهة الوصية وأمثلة', 'العدد'],
    other: [['الصحة', 26, 'المعاهد الوطنية للتكوين العالي شبه الطبي وللقابلات. في الصفحة 27 سطراً، أحدها مكرر.'], ['الدفاع الوطني', 16, 'مدارس وأكاديميات عسكرية.'], ['الثقافة والفنون', 5, 'الفنون الجميلة، والموسيقى، وفنون العرض والسمعي البصري، والسينما، وحفظ الممتلكات الثقافية.'], ['البريد والاتصالات', 2, 'مدرسة في الجزائر ومدرسة في وهران.'], ['النقل', 1, 'المدرسة الوطنية العليا البحرية، بوإسماعيل.'], ['الشباب والرياضة', 1, 'المدرسة العليا لعلوم الرياضة وتكنولوجياتها، الجزائر.'], ['السياحة', 1, 'المدرسة الوطنية العليا للسياحة، الجزائر.'], ['العمل والضمان الاجتماعي', 1, 'المدرسة العليا للضمان الاجتماعي، بن عكنون.'], ['الوزارة الأولى، الوكالة الفضائية', 1, 'المدرسة الوطنية العليا للعلوم الجيوديزية والتقنيات الفضائية، أرزيو.']],
    hMail: 'كيف تتعرف على عنوان بريد جامعي؟', pMail: ['كثيراً ما تطلب منصة دروس أو عرض للطلبة أو مسابقة عنواناً جامعياً. ولا توجد نهاية مشتركة: 52 جامعة من أصل 58 يبدأ نطاقها بـ «univ-»، و20 مؤسسة من القائمة ينتهي نطاقها بـ «edu.dz». ولهذا تلزم قائمة.', 'يدل النطاق على المؤسسة التي أنشأت العنوان. ولا يدل على أن الشخص طالب أو أستاذ أو أنه غادرها منذ زمن. وإذا كان الحق خاصاً بالطلبة، فاطلب أيضاً ما يثبت السنة الجارية، ولا تحتفظ به أكثر من اللازم.'],
    hDev: 'إدخال هذه القائمة في برنامج', pDev: 'التعليم عن بعد، والمكتبة، والتربصات، والتوظيف: هذا ما نخطط له حين يطلب تطبيق «جامعتك».',
    dev: [
      ['معرّف لا اسم', 'المركز يصير جامعة، والمدرسة يتغير اسمها. ويجب أن يتبعها ملف الطالب دون تعديل.'],
      ['تاريخ بداية وتاريخ نهاية', 'تحتفظ الشهادة باسم المؤسسة التي منحتها، حتى إن لم تعد موجودة.'],
      ['لغتان ومختصرات', 'يكتب الناس USTHB أو «باب الزوار» أو «هواري بومدين». ويجب أن تقود كلها إلى السطر نفسه.'],
      ['النوع في خانة مستقلة', 'الجامعة والمدرسة ومدرسة الأساتذة والمركز لا تخضع للقواعد نفسها. والخانة تغني عن استنتاج النوع من الاسم.'],
      ['عدة نطاقات للمؤسسة الواحدة', 'خمسة نطاقات قديمة ما زالت تقود إلى الموقع الحالي، مثل cu-tipaza.dz. وقد تبقى عناوين قديمة مستعملة.'],
      ['قارن نهاية النطاق مع النقطة', 'العنوان etu.univ-alger2.dz مقبول. أما fakeuniv-alger2.dz فغير مقبول، مع أنه ينتهي بالحروف نفسها.'],
      ['لا تكتفِ بجواب واحد من DNS', 'يوم الفحص، لم يجد أحد خوادم DNS خادم بريد لنطاقات وجده فيها خادمان آخران. أعد السؤال قبل رفض عنوان.'],
      ['خيار «مؤسسة أخرى»', 'مؤسسة خاصة أو أجنبية أو تابعة لوزارة أخرى: اترك كتابة الاسم ممكنة، وليتحقق منه شخص.'],
    ],
    js: 'معرفة المؤسسة من عنوان البريد بلغة JavaScript', jsP: 'تستعمل الدالة ملف JSON الخاص بهذه الصفحة. وهي تقرأ النطاق ولا تتحقق من وجود العنوان.',
    sym: 'تبني Symloop برامج حسب الطلب ومنصات ويب وتطبيقات iOS وAndroid وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. توافق على نطاق عمل مكتوب قبل البدء، وترى عرضاً للتقدم كل أسبوعين، وتكون الشيفرة والحسابات باسمك.', cta: 'تحدث معنا عن مشروعك',
    faqT: 'أسئلة متكررة',
    faq: [
      ['كم عدد الجامعات في الجزائر؟', '58 جامعة عمومية حسب صفحة الوزارة التي قُرئت في 29 ديسمبر 2026، ومنها جامعة التكوين المتواصل. ومع المدارس والمدارس العليا للأساتذة والمراكز الجامعية يصل العدد إلى 116 مؤسسة.'],
      ['ما هي جامعات الجزائر العاصمة؟', 'جامعة الجزائر 1، وجامعة الجزائر 2، وجامعة الجزائر 3، وجامعة هواري بومدين للعلوم والتكنولوجيا في باب الزوار، وجامعة التكوين المتواصل. وتضم ولاية الجزائر أيضاً 16 مدرسة وطنية وعليا وثلاث مدارس عليا للأساتذة.'],
      ['ما الفرق بين الجامعة والمركز الجامعي؟', 'هما صفتان قانونيتان مختلفتان، يحددهما نصان مختلفان. ويمكن أن يصير المركز جامعة، وهذا ما تبيّنه مقارنة القوائم في النعامة وتيبازة وتندوف. وتذكر صفحة الوزارة خمسة مراكز: إليزي وآفلو وبريكة والبيض ومغنية.'],
      ['ما هي مدارس الإعلام الآلي والذكاء الاصطناعي؟', 'تضم القائمة المدرسة الوطنية العليا للإعلام الآلي بوادي السمار، ومدرسة سيدي بلعباس، ومدرسة بجاية، ومدارس الذكاء الاصطناعي والأمن السيبراني والأنظمة المستقلة بسيدي عبد الله. وللجامعات أيضاً تخصصاتها.'],
      ['أين أجد قائمة الجامعات الخاصة في الجزائر؟', 'في أسفل صفحة «الشبكة الجامعية» على موقع الوزارة. في النسخة العربية 28 اسماً وفي الفرنسية 24. وتحقق من الرخصة لدى الوزارة قبل دفع رسوم التسجيل.'],
      ['ما هي أفضل جامعة في الجزائر؟', 'لا تجيب هذه الصفحة عن هذا السؤال. فالتصنيفات الدولية تقيس البحث العلمي في المقام الأول. وللاختيار، انظر إلى التخصص والمعدل المطلوب والمدينة والبرنامج على موقع المؤسسة.'],
      ['هل يوجد ملف Excel لقائمة الجامعات؟', 'نعم، في هذه الصفحة: الاسم بالعربية والفرنسية، والنوع، والولاية، والموقع، والنطاق، بصيغ Excel وCSV وJSON.'],
    ],
    method: 'المنهجية', methodP: [
      ['أُخذت القائمة من صفحة «الشبكة الجامعية» على موقع الوزارة، وقُرئت بـ', ['العربية', U.ar], ' و', ['الفرنسية', U.fr], ' و', ['الإنجليزية', U.en], ' في 29 ديسمبر 2026. وتُدرج المؤسسة إذا ذكرتها النسخة العربية ضمن الجامعات أو المدارس أو المدارس العليا للأساتذة أو المراكز.'],
      ['ثم فتحنا موقع كل مؤسسة وتأكدنا من أنه يحمل اسمها: 113 من أصل 116. أما الولاية فمأخوذة من الاسم أو من العنوان المنشور على الموقع، حسب ', ['التقسيم إلى 69 ولاية', '/liste-69-wilayas-algerie-codes-excel-json/'], '.'],
      ['ومقر مدرسة الرياضيات، التي لم يُجب موقعها، مأخوذ من ', ['مقال في جريدة Horizons', U.hor], '، ومقر مدرسة أساتذة الصم والبكم من ', ['خبر للإذاعة الجزائرية', U.rad], '. ووُضعت مدرسة النانو في سيدي عبد الله اعتماداً على ', ['إعلان إنشائها', U.nano], '. وبحثنا عن خادم بريد لكل نطاق باستعمال ثلاثة خوادم DNS.'],
    ],
    limits: 'الحدود', limitsP: [['هذه الصفحة ليست وثيقة رسمية. وثلاث مدارس بلا رابط: الرياضيات والنانو والغابات. فمواقعها لم تُجب، وقد يكون ذلك مؤقتاً.'], ['الأسماء هي أسماء الوزارة مع تصحيح الأخطاء المطبعية. وبعض المؤسسات تكتب اسمها بصيغة أخرى. ولم نراجع مراسيم الإنشاء.'], ['قد يكون للمؤسسة عدة أقطاب في عدة ولايات. ولا يُذكر هنا إلا المقر.']],
    fix: 'الإبلاغ عن خطأ', fixP: 'هل تغيّر اسم أو موقع أو صفة؟ راسلنا مع رابط الصفحة الرسمية.',
    related: [['إنشاء منصة تكوين عبر الإنترنت (دليل)', ELEARN], ['منصة امتحانات عبر الإنترنت (دليل)', EXAM], ['برنامج تسيير المكتبة (دليل)', BIB], ['برنامج مركز التكوين (دليل)', CENTRE], ['الدروس عبر الإنترنت في الجزائر', '/cours-en-ligne-algerie/'], ['المواقع التعليمية الجزائرية', '/sites-educatifs-algeriens/'], ['الولايات الـ 69: الرموز والملفات', '/liste-69-wilayas-algerie-codes-excel-json/'], ['البرامج والتطبيقات التي تبنيها Symloop', '/services/software-engineering/'], ['كل قوائمنا الموثقة', '/tech-algerie/']], home: 'الرئيسية',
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
const CSS = `.un-f,.un-s{min-height:52px;padding:0 14px;font-size:17px;color:#fff;background:#0f0f0f;border:1px solid rgba(255,255,255,.4);border-radius:6px;width:100%;font-family:inherit}.un-f:focus-visible,.un-s:focus-visible,.un-b:focus-visible{outline:2px solid #E9CD86;outline-offset:2px}.un-b{min-height:46px;padding:0 16px;border-radius:6px;border:1px solid rgba(255,255,255,.4);background:none;color:#fff;font:inherit;font-size:16px;cursor:pointer}.un-l{list-style:none;margin:0;padding:0}.un-l li{display:grid;grid-template-columns:minmax(0,1fr) 190px 230px;gap:4px 24px;align-items:baseline;padding:13px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16.5px;line-height:1.5}.un-l span{color:rgba(255,255,255,.7);font-size:15px}.un-l a{font-size:15px;overflow-wrap:anywhere}.un-w{columns:230px;column-gap:40px;list-style:none;margin:0;padding:0}.un-w li{break-inside:avoid;display:flex;justify-content:space-between;gap:14px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px}.un-w b{font-weight:600;color:#E9CD86;font-variant-numeric:tabular-nums}.un-p{columns:320px;column-gap:44px;margin:16px 0 0;padding:0;list-style:none}.un-p li{break-inside:avoid;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:15.5px;line-height:1.5}@media(max-width:760px){.un-l li{grid-template-columns:minmax(0,1fr) auto;padding:11px 0}.un-l li div{grid-column:1/-1}.un-l a{text-align:end}}`;
const A = { color: '#fff', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 3 };
const PRE = { margin: '12px 0 26px', padding: 18, background: '#0f0f0f', border: '1px solid rgba(255,255,255,.16)', borderRadius: 6, overflowX: 'auto', fontSize: 14, lineHeight: 1.7, textAlign: 'left' };
const H3 = { fontSize: 19, fontWeight: 500, margin: '28px 0 8px' };
const TB = { width: '100%', borderCollapse: 'collapse', maxWidth: 760 };
// domains inside Arabic sentences stay left to right
const ltr = (s) => s.split(/((?:[a-z0-9-]+\.)+[a-z]{2,}|USTHB|«univ-»)/).map((x, i) => (i % 2 ? <bdi key={i} dir="ltr" style={{ whiteSpace: x.length < 24 ? 'nowrap' : 'normal' }}>{x}</bdi> : x));

export default function Page({ locale }) {
  const L = ['fr', 'en', 'ar'].includes(locale) ? locale : 'fr';
  const t = T[L]; const rtl = L === 'ar';
  const [q, setQ] = useState(''); const [type, setType] = useState(''); const [wil, setWil] = useState('');
  const r = useMemo(() => search(q, type, wil), [q, type, wil]);
  const base = `https://symloop.com${L === 'en' ? '' : `/${L}`}/${SLUG}/`;
  const flat = (x) => x.map((y) => (typeof y === 'string' ? y : y[1][0] !== '/' ? <a key={y[1]} href={y[1]} rel="noopener" target="_blank" style={A}>{y[0]}</a> : y[1].startsWith('/ar/') ? <a key={y[1]} href={y[1]} hrefLang="ar" style={A}>{y[0]}</a> : <Link key={y[1]} href={y[1]} style={A}>{y[0]}</Link>));
  const place = (w) => (rtl ? w.ar : L === 'en' && w.code === '16' ? 'Algiers' : w.fr);
  const label = (u) => (rtl ? u.ar : u.fr);
  const sep = rtl ? '، ' : ', ';
  const all = r.host ? search(q, '', '').list : [];
  const say = r.mail ? t.sub : r.host ? (all.length ? t.dom(r.host, all.map(label).join(sep)) : t.noDom(r.host)) : t.count(r.list.length);
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Dataset', name: t.title, description: t.seoDescription, url: base, inLanguage: ['fr', 'en', 'ar'], dateModified: VERIFIED_ON, isAccessibleForFree: true, license: `https://symloop.com/fr/${SLUG}/`, spatialCoverage: { '@type': 'Country', name: 'Algeria' }, creator: { '@type': 'Organization', name: 'Symloop', url: 'https://symloop.com/' }, isBasedOn: [U.ar, U.fr, U.en], distribution: FILES.map(([n, f, k]) => ({ '@type': 'DataDownload', name: n, encodingFormat: k, contentUrl: `https://symloop.com${f}` })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: t.types.univ, numberOfItems: UNIS.filter((u) => u.type === 'univ').length, itemListOrder: 'https://schema.org/ItemListUnordered', itemListElement: UNIS.filter((u) => u.type === 'univ').map((u, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CollegeOrUniversity', name: label(u), alternateName: rtl ? u.fr : u.ar, url: u.url, address: { '@type': 'PostalAddress', addressRegion: place(BY[u.w]), addressCountry: 'DZ' } } })) },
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
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, margin: '10px 0 0' }}>{t.try.map((x) => (<button key={x} type="button" className="un-b" onClick={() => { setQ(x); setType(''); setWil(''); }}><bdi>{x}</bdi></button>))}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 12, margin: '16px 0 0' }}>
              <label style={{ fontSize: 15 }}>{t.type}<select id="ut" className="un-s" style={{ marginTop: 6 }} value={type} onChange={(e) => setType(e.target.value)}><option value="">{t.allTypes}</option>{TYPES.map((x) => (<option key={x} value={x}>{t.types[x]}</option>))}</select></label>
              <label style={{ fontSize: 15 }}>{t.wil}<select id="uw" className="un-s" style={{ marginTop: 6 }} value={wil} onChange={(e) => setWil(e.target.value)}><option value="">{t.allWil}</option>{WILAYAS.filter((w) => COUNT[w.code]).map((w) => (<option key={w.code} value={w.code}>{w.code} {place(w)}</option>))}</select></label>
            </div>
            <p role="status" style={{ ...S.p, margin: '18px 0 4px' }}>{ltr(say)}</p>
            <p style={{ ...S.small, fontSize: 14 }}>{t.local}</p>
          </section>

          <div id="liste">{TYPES.map((k) => { const x = r.list.filter((u) => u.type === k); return x.length ? (<section key={k} id={k}><h2 style={{ ...S.h2, marginTop: 40 }}>{t.types[k]} <span style={{ color: GOLD, fontWeight: 400 }}>{x.length}</span></h2>
            <ul className="un-l">{x.map((u) => (<li key={u.id} id={`u-${u.id}`}><div>{label(u)}</div><span>{u.w} {place(BY[u.w])}</span>{u.url ? <a href={u.url} rel="noopener" target="_blank" style={A}><bdi dir="ltr">{u.dom}</bdi></a> : <span>{t.noSite}</span>}</li>))}</ul></section>) : null; })}</div>

          <div style={{ margin: '40px 0 0' }}>
            <strong style={{ fontWeight: 500, fontSize: 17 }}>{t.download}</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0 10px' }}>{FILES.map(([n, f]) => (<a key={f} href={f} download style={S.btn}>{n}</a>))}</div>
            <p style={{ ...S.small, fontSize: 14.5, maxWidth: 720 }}>{t.free}</p>
          </div>

          <section id="combien"><h2 style={S.h2}>{t.hNum}</h2>{t.pNum.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}</section>

          <section id="wilayas"><h2 style={S.h2}>{t.hWil}</h2><p style={S.p}>{t.pWil(WITH.length, WITHOUT.map(place).join(sep))}</p><p style={{ ...S.p, marginBottom: 18 }}>{t.pKolea}</p>
            <ul className="un-w">{WITH.map((w) => (<li key={w.code}><span>{w.code} {place(w)}</span><b>{COUNT[w.code]}</b></li>))}</ul></section>

          <section id="prives"><h2 style={S.h2}>{t.hPriv}</h2>{t.pPriv.map((x, i) => (<p key={i} style={S.p}>{flat(x)}</p>))}<ul className="un-p">{PRIVATE[rtl ? 'ar' : 'fr'].map((x) => (<li key={x}>{x}</li>))}</ul></section>

          <section id="autres-ministeres"><h2 style={S.h2}>{t.hOther}</h2><p style={S.p}>{flat(t.pOther)}</p>
            <table style={TB}><thead><tr>{t.cOther.map((x) => (<th key={x} scope="col" style={S.th}>{x}</th>))}</tr></thead><tbody>{t.other.map(([a, n, b]) => (<tr key={a}><td style={S.td}><span style={{ display: 'block', color: '#fff' }}>{a}</span>{b}</td><td style={{ ...S.td, ...S.num, fontSize: 18 }}>{n}</td></tr>))}</tbody></table></section>

          <section id="adresse-universitaire"><h2 style={S.h2}>{t.hMail}</h2>{t.pMail.map((x) => (<p key={x} style={S.p}>{ltr(x)}</p>))}</section>

          <section id="logiciel-ou-application"><h2 style={S.h2}>{t.hDev}</h2><p style={S.p}>{t.pDev}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap: '22px 40px', margin: '22px 0 28px' }}>{t.dev.map(([a, b]) => (<div key={a}><dt style={{ fontSize: 17, fontWeight: 500, margin: '0 0 5px' }}>{a}</dt><dd style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(255,255,255,.78)' }}>{ltr(b)}</dd></div>))}</dl>
            <h3 style={H3}>{t.js}</h3><p style={S.p}>{t.jsP}</p><pre dir="ltr" tabIndex={0} style={PRE}><code>{JS}</code></pre>
            <p style={S.p}>{t.sym}</p><p style={{ margin: '20px 0 0' }}><Link href="/contact/" style={{ ...S.btn, background: GOLD, color: '#000' }}>{t.cta}</Link></p></section>

          <section><h2 style={S.h2}>{t.faqT}</h2>{t.faq.map(([a, b]) => (<div key={a} style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '18px 0' }}><h3 style={{ fontSize: 18, fontWeight: 500, margin: '0 0 8px' }}>{a}</h3><p style={{ ...S.p, margin: 0 }}>{b}</p></div>))}</section>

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
