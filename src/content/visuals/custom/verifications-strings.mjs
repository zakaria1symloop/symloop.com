// Words drawn inside the figures of verifications.mjs (DRAWN) and the reader controls shown above them (CONTROLS),
// in French, English and Arabic. Everything here is a constructed example: "Studio X" (a provider), clients A to H,
// apps A to H, the certificate number EX-0000-000 and "organisme X" are invented for the drawings. No real company,
// certificate, product or person is named or described; a claim that is not found is never called false.
const iso = (x) => '⁦' + x + '⁩';
const pl = (n, one, many) => (n > 1 ? many : one);
const lc = (x) => x.charAt(0).toLowerCase() + x.slice(1);
const count = (st, keys) => keys.filter((k) => st[k]).length;

export const CONTROLS = {
  fr: {
    montre: { label: 'Le site montre',
      say: (r) => `${r[0]} Signal à éviter : ${lc(r[1])} Où vérifier : ${lc(r[2])} Une bonne réponse : ${lc(r[3])} Tant que ce n’est pas vérifié hors du site, c’est une affirmation, ni vraie ni fausse. Exemple construit.` },
    preuves: { label: 'Preuves obtenues',
      unknown: ['si le certificat est confirmé par l’organisme qui l’aurait délivré', 'à qui appartiennent les applications du portfolio', 'si les projets montrés existent et vivent encore', 'ce qui a été construit pour les clients dont le logo est affiché', 'qui a écrit les avis', 'si le badge de partenaire figure dans l’annuaire de l’éditeur', 'qui travaillera sur votre projet, et quelle société signera le contrat', 'ce que le devis comprend, et ce qu’il exclut', 'si vous verrez le produit marcher avant la livraison', 'au nom de qui seront le code, les comptes des stores, le domaine et l’hébergement'],
      say(st, keys) {
        const n = count(st, keys);
        if (n === keys.length) return 'Dix preuves sur dix, obtenues hors du site. Il reste une question qu’aucune vérification ne règle : cette société convient-elle à votre projet ? Exemple construit.';
        const miss = keys.map((k, i) => (st[k] ? null : this.unknown[i])).filter(Boolean);
        return `${n ? `${n} preuve${pl(n, '', 's')} sur 10, obtenue${pl(n, '', 's')} hors du site.` : 'Aucune preuve obtenue hors du site : tout ce que vous savez vient du site lui-même.'} Vous ne savez pas encore : ${miss.join(' ; ')}. Exemple construit : la liste suit les dix vérifications de cette page.`;
      } },
    portfolio: { label: 'Apps sous le compte du prestataire', format: (v, n) => `${v} / ${n}`,
      say: (v, n) => {
        const k = n - v;
        if (v === 0) return `Les ${n} applications sont publiées chacune sous le compte de son client ; le prestataire y a été invité comme membre, avec un rôle. C’est la bonne réponse : chaque client possède la fiche, les utilisateurs et les mises à jour de son application. Exemple construit : applications, clients et « Studio X » inventés.`;
        if (v === n) return `Les ${n} applications sont sous un seul compte, celui du prestataire. Cela veut dire l’une de deux choses : les clients ne possèdent pas leurs applications, ou ce sont des produits ou des démonstrations du prestataire présentés comme des travaux de clients. Demandez par écrit laquelle est vraie, et ne concluez rien avant la réponse. Exemple construit : applications, clients et « Studio X » inventés.`;
        return `${v} application${pl(v, '', 's')} sur ${n} ${pl(v, 'est', 'sont')} sous le compte du prestataire, ${k} sous le compte de leur client. Pour ${pl(v, 'celle', 'les ' + v)} du prestataire, demandez par écrit à qui appartient le compte, et si l’application a été faite pour un client. ${pl(k, 'Celle', 'Les ' + k)} sous le compte du client ${pl(k, 'montre', 'montrent')} la bonne pratique. Exemple construit : applications, clients et « Studio X » inventés.`;
      } },
  },
  en: {
    montre: { label: 'The site shows',
      say: (r) => `${r[0]} Signal to avoid: ${lc(r[1])} Where to check: ${lc(r[2])} A good answer: ${lc(r[3])} Until it is checked outside the site, it is a claim, neither true nor false. Constructed example.` },
    preuves: { label: 'Proofs obtained',
      unknown: ['whether the certificate is confirmed by the body said to have issued it', 'who owns the apps in the portfolio', 'whether the projects shown exist and are still live', 'what was built for the clients whose logos are shown', 'who wrote the reviews', 'whether the partner badge appears in the vendor’s directory', 'who will work on your project, and which company will sign the contract', 'what the quote includes, and what it leaves out', 'whether you will see the product working before delivery', 'in whose name the code, the store accounts, the domain and the hosting will be'],
      say(st, keys) {
        const n = count(st, keys);
        if (n === keys.length) return 'Ten proofs out of ten, obtained outside the site. One question remains that no check settles: does this company fit your project? Constructed example.';
        const miss = keys.map((k, i) => (st[k] ? null : this.unknown[i])).filter(Boolean);
        return `${n ? `${n} proof${pl(n, '', 's')} out of 10, obtained outside the site.` : 'No proof obtained outside the site: everything you know comes from the site itself.'} You do not know yet: ${miss.join('; ')}. Constructed example: the list follows the ten checks on this page.`;
      } },
    portfolio: { label: 'Apps under the provider’s account', format: (v, n) => `${v} / ${n}`,
      say: (v, n) => {
        const k = n - v;
        if (v === 0) return `All ${n} apps are published each under its client’s own account; the provider was invited as a member, with a role. That is the good answer: each client owns the listing, the users and the updates of its app. Constructed example: apps, clients and “Studio X” invented.`;
        if (v === n) return `All ${n} apps sit under one account, the provider’s. That means one of two things: the clients do not own their apps, or these are the provider’s own products or demos presented as client work. Ask in writing which is true, and conclude nothing before the answer. Constructed example: apps, clients and “Studio X” invented.`;
        return `${v} app${pl(v, '', 's')} out of ${n} ${pl(v, 'is', 'are')} under the provider’s account, ${k} under their client’s account. For ${pl(v, 'the one', 'the ' + v)} under the provider, ask in writing who owns the account, and whether the app was built for a client. ${pl(k, 'The one', 'The ' + k)} under the client’s account ${pl(k, 'shows', 'show')} good practice. Constructed example: apps, clients and “Studio X” invented.`;
      } },
  },
  ar: {
    montre: { label: 'ما يعرضه الموقع',
      say: (r) => `${r[0]} الإشارة التي يجب تجنّبها: ${r[1]} أين تتحقّقون: ${r[2]} الجواب الجيّد: ${r[3]} ما لم يُتحقَّق منه خارج الموقع، فهو ادّعاء، لا صادق ولا كاذب. مثال مركّب.` },
    preuves: { label: 'الأدلّة المحصَّلة',
      unknown: ['هل تؤكّد الهيئة التي يُقال إنها أصدرت الشهادة صحّتها', 'لمن تعود تطبيقات معرض الأعمال', 'هل المشاريع المعروضة موجودة وما تزال حيّة', 'ما الذي بُني للزبائن الذين تُعرض شعاراتهم', 'من كتب التقييمات', 'هل شارة الشراكة موجودة في دليل الناشر', 'من سيعمل على مشروعكم، وأي شركة ستوقّع العقد', 'ما الذي يشمله عرض السعر، وما الذي يستثنيه', 'هل سترون المنتج يعمل قبل التسليم', 'باسم من سيكون الكود وحسابات المتاجر والنطاق والاستضافة'],
      say(st, keys) {
        const n = count(st, keys);
        if (n === keys.length) return 'عشرة أدلّة من عشرة، حُصّلت خارج الموقع. يبقى سؤال لا يحسمه أي تحقّق: هل تناسب هذه الشركة مشروعكم؟ مثال مركّب.';
        const miss = keys.map((k, i) => (st[k] ? null : this.unknown[i])).filter(Boolean);
        return `${n ? `عدد الأدلّة المحصَّلة خارج الموقع: ${iso(n)} من ${iso(10)}.` : 'لا دليل محصَّل خارج الموقع: كل ما تعرفونه يأتي من الموقع نفسه.'} ما لا تعرفونه بعد: ${miss.join('؛ ')}. مثال مركّب: القائمة تتبع التحقّقات العشرة في هذه الصفحة.`;
      } },
    portfolio: { label: 'تطبيقات تحت حساب المزوّد', format: (v, n) => `${iso(v)} / ${iso(n)}`,
      say: (v, n) => {
        const k = n - v;
        if (v === 0) return `التطبيقات الـ${iso(n)} منشورة كلٌّ منها تحت حساب زبونه؛ والمزوّد مدعوّ إليه كعضو، بدور محدّد. هذا هو الجواب الجيّد: كل زبون يملك صفحة تطبيقه ومستخدميه وتحديثاته. مثال مركّب: التطبيقات والزبائن و${iso('«Studio X»')} مخترَعة.`;
        if (v === n) return `التطبيقات الـ${iso(n)} كلها تحت حساب واحد، هو حساب المزوّد. وهذا يعني أحد أمرين: إما أن الزبائن لا يملكون تطبيقاتهم، وإما أنها منتجات المزوّد أو عروضه التجريبية معروضةً كأعمال زبائن. اسألوا كتابياً أيّهما الصحيح، ولا تستنتجوا شيئاً قبل الجواب. مثال مركّب: التطبيقات والزبائن و${iso('«Studio X»')} مخترَعة.`;
        return `عدد التطبيقات تحت حساب المزوّد: ${iso(v)} من ${iso(n)}، وتحت حساب زبونها: ${iso(k)}. عن التي تحت حساب المزوّد، اسألوا كتابياً لمن الحساب، وهل صُنع التطبيق لزبون. والتي تحت حساب الزبون تُظهر الممارسة الجيّدة. مثال مركّب: التطبيقات والزبائن و${iso('«Studio X»')} مخترَعة.`;
      } },
  },
};

export const DRAWN = {
  fr: {
    cover: { eyebrow: 'Société de développement · Algérie · 2027', title: ['Meilleure société de développement', 'en Algérie : 10 vérifications'], titleSize: 54, subtitle: ['Ce que montre un site est une affirmation.', 'La preuve se vérifie ailleurs, en deux minutes.'], site: 'Le site', claims: ['Certifié ISO 9001', '12 applications', '5 étoiles', 'Badge partenaire'], placesTitle: 'Où vérifier', places: ['Registre, organisme', 'Nom du développeur', 'Plateforme d’avis tierce', 'Annuaire de l’éditeur'] },
    montre: {
      title: 'Ce que montre le site, et où le vérifier',
      alt: 'En haut, six tuiles dessinées, une par chose qu’un site de société de développement peut montrer : certificat (un sceau), portfolio (un téléphone), logos (quatre logos), avis (une étoile), badge (un écusson), équipe (deux personnes). La tuile choisie s’allume. En dessous, quatre cartes : ce que le site montre ; le signal à éviter ; où vérifier, en deux minutes ; une bonne réponse. Pour le certificat : un logo ISO sans numéro, sans organisme, sans périmètre ni dates est le signal ; on demande le PDF, on cherche dans IAF CertSearch, puis on écrit à l’organisme ; la bonne réponse est un numéro, un organisme, un périmètre qui couvre le développement de logiciels, une validité et une confirmation obtenue par soi-même. Pour le portfolio : toutes les applications sous un seul compte développeur, celui du prestataire, est le signal ; on lit le nom du développeur sur Google Play et l’App Store ; la bonne réponse est une application sous le compte de chaque client, le prestataire invité comme membre. Pour les logos, les avis, le badge et l’équipe, le même schéma. Exemple construit : textes inventés, aucune société visée.',
      header: 'Choisissez ce que le site affiche · exemple construit',
      lead: 'Une même méthode pour tout : montré, signal, où vérifier, bonne réponse.',
      opts: ['Certificat', 'Portfolio', 'Logos', 'Avis', 'Badge', 'Équipe'],
      cardLabels: ['Ce que le site montre', 'Le signal à éviter', 'Où vérifier, en deux minutes', 'Une bonne réponse'],
      rows: {
        certificat: ['Un logo ISO 9001 ou ISO 27001, ou les mots « société certifiée ISO ».', 'Pas de numéro, pas d’organisme de certification, pas de périmètre, pas de dates.', 'Demandez le certificat en PDF ; cherchez le nom ou le numéro dans IAF CertSearch ; s’il n’y est pas, écrivez à l’organisme nommé sur le certificat.', 'Un numéro, un organisme, un périmètre qui couvre le logiciel, une validité, et une confirmation obtenue par vous.'],
        portfolio: ['Des captures d’applications mobiles, avec des liens vers les stores.', 'Toutes les applications sont sous un seul compte développeur : le sien.', 'Ouvrez chaque app sur Google Play et l’App Store ; lisez le nom du développeur ; ouvrez sa page ; regardez la date de mise à jour.', 'Chaque application est sous le compte de son client ; le prestataire y est membre invité, avec un rôle.'],
        logos: ['Un mur de logos de clients, parfois très connus.', 'Aucun lien, aucune histoire : on ne sait pas ce qui a été construit.', 'Choisissez un logo ; demandez ce qui a été construit pour ce client, et si une référence peut être contactée, avec son accord.', 'Un projet décrit, une période, et une personne chez le client qui accepte de parler.'],
        avis: ['Des avis cinq étoiles, signés d’un prénom, parfois avec une photo.', 'Des avis présents seulement sur le site, sans savoir qui les a écrits.', 'Cherchez la société sur une plateforme tierce qui vérifie l’auteur des avis ; lisez ce qui a été construit, quand, et par qui.', 'Des avis vérifiés par un tiers, avec un projet, une période et le rôle de l’auteur.'],
        badge: ['Un badge « partenaire » d’un éditeur de logiciel ou d’un fournisseur cloud.', 'Une image de badge, sans lien vers l’éditeur.', 'Ouvrez l’annuaire public des partenaires tenu par l’éditeur lui-même, et cherchez-y le nom exact de la société.', 'La société figure dans l’annuaire de l’éditeur, sous le nom qui sera sur le contrat.'],
        equipe: ['« 50 experts », « 10 ans d’expérience », des centaines de projets.', 'De grands chiffres, sans un nom ni un visage derrière.', 'Demandez qui travaillera sur votre projet et rencontrez ces personnes en appel avant de signer ; demandez quel nom de société sera sur le contrat.', 'Des personnes nommées et rencontrées, et le même nom de société sur le site, le devis et le contrat.'],
      },
      line1: 'Ce qui est montré reste une affirmation jusqu’à la vérification.', note: 'Exemple construit : textes inventés, aucune société visée.',
    },
    certificat: {
      title: 'Vérifier un certificat affiché sur un site',
      alt: 'Quatre étapes empilées, reliées par une ligne sur laquelle descend un cercle doré. Étape 1 : le site affiche « certifié ISO 9001 » ; dessin d’un sceau et d’un point d’interrogation ; sans numéro, sans organisme, sans périmètre ni dates, c’est une affirmation. Étape 2 : demander le certificat en PDF ; dessin d’un document avec un sceau ; il porte un numéro, l’organisme qui l’a délivré, le périmètre et les dates, ici le numéro EX-0000-000 et l’organisme X, inventés. Étape 3 : chercher dans IAF CertSearch ; dessin d’une barre de recherche et de deux issues, trouvé (une coche verte) ou non trouvé (une flèche jaune vers l’étape suivante) ; non trouvé ne prouve rien de faux. Étape 4 : écrire à l’organisme de certification ; dessin d’une enveloppe et d’une réponse cochée ; sa réponse est une preuve obtenue par vous, hors du site. Exemple construit : numéro et organisme inventés.',
      header: 'Du logo au registre public, puis à l’organisme · exemple construit',
      lead: 'Quatre étapes ; la quatrième est une preuve que vous obtenez vous-même.',
      steps: [
        { t: 'Le site affiche « certifié ISO 9001 »', d: 'Un logo ou ces mots, sans numéro, sans organisme, sans périmètre ni dates : c’est une affirmation, pas encore une preuve.' },
        { t: 'Demander le certificat en PDF', d: 'Il porte un numéro, l’organisme qui l’a délivré, le périmètre et les dates. Ici : n° EX-0000-000, organisme X, inventés.' },
        { t: 'Chercher dans IAF CertSearch', d: 'Par nom ou par numéro. Trouvé : lire statut, norme, périmètre, organisme. Non trouvé : rien n’est faux, on continue.' },
        { t: 'Écrire à l’organisme de certification', d: 'Lui demander de confirmer le numéro, le périmètre et la validité. Sa réponse est une preuve obtenue par vous.' },
      ],
      line1: 'Le logo dit « certifié ». L’organisme dit si c’est confirmé.', note: 'Exemple construit : numéro et organisme inventés.',
    },
    comptes: {
      title: 'Deux comptes développeur, côte à côte',
      alt: 'Deux colonnes. À gauche, « Un seul compte : le prestataire » : une carte « Compte : Studio X » avec une clé, puis quatre applications (appli du client A à D) ; sous chacune, le nom du développeur affiché sur le store est Studio X, souligné tour à tour. À droite, « Un compte par client » : quatre cartes, chacune avec sa clé ; sous chaque application, le développeur est le client lui-même (client A à D), et une ligne dit « Studio X : membre invité ». En bas : qui détient le compte détient l’application ; à gauche, la fiche, les utilisateurs et les mises à jour des quatre applications sont chez Studio X ; à droite, chaque client les détient, et Studio X travaille dans son compte comme membre invité, avec un rôle. Exemple construit : Studio X et les clients A à D sont inventés.',
      header: 'Le nom du développeur est public sur les stores · exemple construit',
      leftTitle: 'Un seul compte : le prestataire', rightTitle: 'Un compte par client',
      provider: 'Compte : Studio X', providerName: 'Studio X', dev: 'Développeur :',
      letters: ['A', 'B', 'C', 'D'],
      apps: ['Appli du client A', 'Appli du client B', 'Appli du client C', 'Appli du client D'],
      clients: ['Client A', 'Client B', 'Client C', 'Client D'],
      member: 'Studio X : membre invité',
      ownLabel: 'Qui détient le compte détient l’application',
      ownLeft: 'Ici, la fiche, les utilisateurs et les mises à jour des quatre apps sont chez Studio X.',
      ownRight: 'Ici, chaque client les détient ; Studio X y travaille comme membre invité, avec un rôle.',
      line1: 'Lisez le nom du développeur sous chaque application.', note: 'Exemple construit : Studio X et les clients A à D sont inventés.',
    },
    portfolio: {
      title: 'Huit applications : sous quel compte ?',
      alt: 'Un portfolio de huit applications dessinées comme des fiches de store, appli A à appli H, chacune avec la mention « Développeur : ». Selon le curseur, de 0 à 8 applications portent le nom du prestataire, Studio X, en rouge avec une clé, et les autres portent le nom de leur client (client A à H), en vert avec une coche. Une barre partagée montre la part rouge et la part verte ; deux compteurs donnent le nombre d’applications sous le compte du prestataire et sous le compte de leur client. En bas, ce que cela dit à l’acheteur : à 0, chaque client possède le compte de son application ; entre 1 et 7, pour les applications sous le compte du prestataire, demander par écrit à qui est le compte et si l’application a été faite pour un client ; à 8, tout est sous un seul compte, ce qui veut dire que les clients ne possèdent pas leurs applications, ou que ce sont des produits ou des démonstrations du prestataire présentés comme des travaux de clients. Exemple construit : applications, clients et Studio X inventés.',
      header: 'Déplacez le curseur · exemple construit, noms inventés',
      lead: (v) => `${v} sur 8 sous le compte du prestataire · ${8 - v} sous le compte de leur client`,
      letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      apps: ['Appli A', 'Appli B', 'Appli C', 'Appli D', 'Appli E', 'Appli F', 'Appli G', 'Appli H'],
      dev: 'Développeur :', provider: 'Studio X',
      clients: ['Client A', 'Client B', 'Client C', 'Client D', 'Client E', 'Client F', 'Client G', 'Client H'],
      kinds: ['sous le compte du prestataire', 'sous le compte de leur client'],
      memLabel: 'Ce que cela dit à l’acheteur',
      mem: (v) => (v === 0 ? 'Chaque client possède le compte de son application : la fiche, les utilisateurs et les mises à jour sont à lui.'
        : v === 8 ? 'Un seul compte : les clients ne possèdent pas leurs apps, ou ce sont des démos présentées comme des travaux de clients.'
          : `Pour ${pl(v, 'l’application', `les ${v} applications`)} du prestataire, demandez par écrit à qui est le compte, et pour quel client.`),
      line1: 'Le nom du développeur se lit en deux minutes sur chaque store.', note: 'Exemple construit : Studio X, applications et clients inventés.',
    },
    preuves: {
      title: 'Ce que vous savez vraiment, avant de signer',
      alt: 'En haut, une barre de dix cases numérotées, une par vérification ; une case se remplit en vert quand la preuve est obtenue. En dessous, dix cartes en deux colonnes : certificat, comptes des apps, projets ouverts, logos clients, avis, badge partenaire, équipe, devis, démonstrations, propriété. Une carte allumée est verte et dit ce que vous savez (par exemple : confirmé par l’organisme ou le registre ; chaque app sous le compte de son client ; périmètre écrit, avec ce qui est exclu). Une carte éteinte est en pointillés et dit ce qui reste inconnu (par exemple : le certificat est-il confirmé ? à qui sont les applications ? qui fera votre projet ?). Au départ, deux preuves sont allumées : projets ouverts et devis. Exemple construit.',
      header: 'Allumez les preuves obtenues hors du site · exemple construit',
      lead: 'Chaque case allumée est une preuve que vous avez obtenue vous-même.',
      names: ['Certificat', 'Comptes des apps', 'Projets ouverts', 'Logos clients', 'Avis', 'Badge partenaire', 'Équipe', 'Devis', 'Démonstrations', 'Propriété'],
      on: ['Confirmé par l’organisme ou le registre.', 'Chaque app sous le compte de son client.', 'Ouverts par vous, mis à jour récemment.', 'Une référence a accepté de parler.', 'Vérifiés par une plateforme tierce.', 'Trouvé dans l’annuaire de l’éditeur.', 'Rencontrée ; la société du contrat est connue.', 'Périmètre écrit, avec ce qui est exclu.', 'Vues sur un test que vous ouvrez.', 'Code, stores, domaine : à votre nom.'],
      off: ['Inconnu : le certificat est-il confirmé ?', 'Inconnu : à qui sont les applications ?', 'Inconnu : les projets existent-ils ?', 'Inconnu : qu’a-t-on construit pour eux ?', 'Inconnu : qui a écrit ces avis ?', 'Inconnu : figure-t-il dans l’annuaire ?', 'Inconnu : qui fera votre projet ?', 'Inconnu : ce qui est inclus ou non.', 'Inconnu : verrez-vous avant la fin ?', 'Inconnu : à qui seront les comptes ?'],
      line1: 'Même dix sur dix ne dit pas si la société convient à votre projet.', note: 'Exemple construit : la liste suit les dix vérifications de la page.',
    },
  },
  en: {
    cover: { eyebrow: 'Development company · Algeria · 2027', title: ['Best software development', 'company in Algeria: 10 checks'], titleSize: 54, subtitle: ['What a company’s site shows is a claim.', 'The proof is checked elsewhere, in two minutes.'], site: 'The site', claims: ['ISO 9001 certified', '12 apps', '5 stars', 'Partner badge'], placesTitle: 'Where to check', places: ['Registry, certifier', 'Developer name, stores', 'Third-party reviews', 'Vendor’s directory'] },
    montre: {
      title: 'What the site shows, and where to check it',
      alt: 'At the top, six drawn tiles, one per thing a development company’s site can show: certificate (a seal), portfolio (a phone), logos (four logos), reviews (a star), badge (a shield), team (two people). The chosen tile lights up. Below, four cards: what the site shows; the signal to avoid; where to check, in two minutes; a good answer. For the certificate: an ISO logo with no number, no certification body, no scope and no dates is the signal; you ask for the PDF, search IAF CertSearch, then write to the certification body; the good answer is a number, a body, a scope that covers software development, a validity date and a confirmation you obtained yourself. For the portfolio: every app under one developer account, the provider’s, is the signal; you read the developer name on Google Play and the App Store; the good answer is each app under its client’s own account, the provider invited as a member. Logos, reviews, badge and team follow the same pattern. Constructed example: texts invented, no company targeted.',
      header: 'Choose what the site displays · constructed example',
      lead: 'One method for everything: shown, signal, where to check, good answer.',
      opts: ['Certificate', 'Portfolio', 'Logos', 'Reviews', 'Badge', 'Team'],
      cardLabels: ['What the site shows', 'The signal to avoid', 'Where to check, in two minutes', 'A good answer'],
      rows: {
        certificat: ['An ISO 9001 or ISO 27001 logo, or the words “ISO certified company”.', 'No number, no certification body, no scope, no dates.', 'Ask for the certificate as a PDF; search the name or number in IAF CertSearch; if it is not there, write to the body named on the certificate.', 'A number, a body, a scope that covers software, a validity date, and a confirmation you obtained yourself.'],
        portfolio: ['Screenshots of mobile apps, with links to the stores.', 'Every app sits under one single developer account: the provider’s.', 'Open each app on Google Play and the App Store; read the developer name; open their page; look at the update date.', 'Each app is under its client’s own account; the provider is an invited member, with a role.'],
        logos: ['A wall of client logos, sometimes very well known.', 'No link, no story: nobody knows what was built.', 'Pick one logo; ask what was built for that client, and whether a reference can be contacted, with the client’s agreement.', 'A described project, a period, and a person at the client who agrees to talk.'],
        avis: ['Five-star reviews, signed with a first name, sometimes a photo.', 'Reviews only on the company’s own site, with no way to know who wrote them.', 'Look the company up on a third-party platform that verifies reviewers; read what was built, when, and by whom.', 'Reviews verified by a third party, with a project, a period and the reviewer’s role.'],
        badge: ['A “partner” badge from a software vendor or a cloud provider.', 'A badge image, with no link to the vendor.', 'Open the public partner directory run by the vendor itself, and search for the company’s exact name.', 'The company appears in the vendor’s directory, under the name that will be on the contract.'],
        equipe: ['“50 experts”, “10 years of experience”, hundreds of projects.', 'Big numbers, with no name and no face behind them.', 'Ask who will work on your project and meet them on a call before signing; ask which company name will be on the contract.', 'Named people you have met, and the same company name on the site, the quote and the contract.'],
      },
      line1: 'Everything shown stays a claim until it is checked.', note: 'Constructed example: texts invented, no company targeted.',
    },
    certificat: {
      title: 'Checking a certificate shown on a site',
      alt: 'Four stacked steps, linked by a line down which a gold circle moves. Step 1: the site shows “ISO 9001 certified”; drawing of a seal and a question mark; with no number, no body, no scope and no dates, it is a claim. Step 2: ask for the certificate as a PDF; drawing of a document with a seal; it carries a number, the body that issued it, the scope and the dates, here number EX-0000-000 and body X, invented. Step 3: search IAF CertSearch; drawing of a search bar and two outcomes, found (a green tick) or not found (a yellow arrow to the next step); not found proves nothing false. Step 4: write to the certification body; drawing of an envelope and a ticked reply; its answer is a proof you obtained yourself, outside the site. Constructed example: number and body invented.',
      header: 'From the logo to the public registry, then to the body · constructed',
      lead: 'Four steps; the fourth is a proof you obtain yourself.',
      steps: [
        { t: 'The site shows “ISO 9001 certified”', d: 'A logo or those words, with no number, no body, no scope and no dates: a claim, not yet a proof.' },
        { t: 'Ask for the certificate as a PDF', d: 'It carries a number, the body that issued it, the scope and the dates. Here: no. EX-0000-000, body X, invented.' },
        { t: 'Search IAF CertSearch', d: 'By name or by number. Found: read status, standard, scope, body. Not found: nothing is false, the check goes on.' },
        { t: 'Write to the certification body', d: 'Ask it to confirm the number, the scope and the validity. Its answer is a proof you obtained yourself.' },
      ],
      line1: 'The logo says “certified”. The body says whether it is confirmed.', note: 'Constructed example: number and body invented.',
    },
    comptes: {
      title: 'Two developer accounts, side by side',
      alt: 'Two columns. On the left, “One account: the provider’s”: a card “Account: Studio X” with a key, then four apps (client A’s app to client D’s app); under each one, the developer name shown on the store is Studio X, underlined in turn. On the right, “One account per client”: four cards, each with its own key; under each app, the developer is the client itself (client A to D), and a line says “Studio X: invited member”. At the bottom: whoever holds the account holds the app; on the left, the listing, the users and the updates of the four apps are with Studio X; on the right, each client holds them, and Studio X works in its account as an invited member, with a role. Constructed example: Studio X and clients A to D are invented.',
      header: 'The developer name is public on the stores · constructed example',
      leftTitle: 'One account: the provider’s', rightTitle: 'One account per client',
      provider: 'Account: Studio X', providerName: 'Studio X', dev: 'Developer:',
      letters: ['A', 'B', 'C', 'D'],
      apps: ['Client A’s app', 'Client B’s app', 'Client C’s app', 'Client D’s app'],
      clients: ['Client A', 'Client B', 'Client C', 'Client D'],
      member: 'Studio X: invited member',
      ownLabel: 'Whoever holds the account holds the app',
      ownLeft: 'Here, the listing, the users and the updates of all four apps sit with Studio X.',
      ownRight: 'Here, each client holds them; Studio X works in each account as an invited member, with a role.',
      line1: 'Read the developer name under every app.', note: 'Constructed example: Studio X and clients A to D are invented.',
    },
    portfolio: {
      title: 'Eight apps: under whose account?',
      alt: 'A portfolio of eight apps drawn as store listings, app A to app H, each with the label “Developer:”. Depending on the slider, from 0 to 8 apps carry the provider’s name, Studio X, in red with a key, and the others carry their client’s name (client A to H), in green with a tick. A split bar shows the red part and the green part; two counters give the number of apps under the provider’s account and under their client’s account. At the bottom, what it tells the buyer: at 0, each client owns its app’s account; from 1 to 7, for the apps under the provider’s account, ask in writing who owns the account and whether the app was built for a client; at 8, everything sits under one account, which means the clients do not own their apps, or these are the provider’s own products or demos presented as client work. Constructed example: apps, clients and Studio X invented.',
      header: 'Move the slider · constructed example, names invented',
      lead: (v) => `${v} of 8 under the provider’s account · ${8 - v} under their client’s account`,
      letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      apps: ['App A', 'App B', 'App C', 'App D', 'App E', 'App F', 'App G', 'App H'],
      dev: 'Developer:', provider: 'Studio X',
      clients: ['Client A', 'Client B', 'Client C', 'Client D', 'Client E', 'Client F', 'Client G', 'Client H'],
      kinds: ['under the provider’s account', 'under their client’s account'],
      memLabel: 'What it tells the buyer',
      mem: (v) => (v === 0 ? 'Each client owns its app’s account: the listing, the users and the updates belong to the client.'
        : v === 8 ? 'One account: the clients do not own their apps, or these are demos presented as client work.'
          : `For the provider’s ${pl(v, 'app', `${v} apps`)}, ask in writing who owns the account, and for which client it was built.`),
      line1: 'The developer name takes two minutes to read on each store.', note: 'Constructed example: Studio X, apps and clients invented.',
    },
    preuves: {
      title: 'What you really know, before signing',
      alt: 'At the top, a bar of ten numbered boxes, one per check; a box turns green when the proof is obtained. Below, ten cards in two columns: certificate, app accounts, projects opened, client logos, reviews, partner badge, team, quote, demos, ownership. A card that is on is green and says what you know (for example: confirmed by the body or the registry; each app under its client’s account; written scope, with what is excluded). A card that is off is dotted and says what remains unknown (for example: is the certificate confirmed? who owns the apps? who will do your project?). At the start, two proofs are on: projects opened and quote. Constructed example.',
      header: 'Switch on the proofs obtained outside the site · constructed example',
      lead: 'Each box switched on is a proof you obtained yourself.',
      names: ['Certificate', 'App accounts', 'Projects opened', 'Client logos', 'Reviews', 'Partner badge', 'Team', 'Quote', 'Demos', 'Ownership'],
      on: ['Confirmed by the body or registry.', 'Each app under its client’s account.', 'Opened by you, recently updated.', 'A reference agreed to talk.', 'Verified by a third-party platform.', 'Found in the vendor’s directory.', 'Met; the contracting company known.', 'Written scope, with what is excluded.', 'Seen on a test you open yourself.', 'Code, stores, domain: in your name.'],
      off: ['Unknown: is the certificate confirmed?', 'Unknown: who owns the apps?', 'Unknown: do the projects exist?', 'Unknown: what was built for them?', 'Unknown: who wrote the reviews?', 'Unknown: is it in the directory?', 'Unknown: who will do your project?', 'Unknown: what is in or out.', 'Unknown: will you see it before the end?', 'Unknown: whose name on the accounts?'],
      line1: 'Ten out of ten does not say if the company fits your project.', note: 'Constructed example: the list follows the ten checks on this page.',
    },
  },
  ar: {
    cover: { eyebrow: `شركة تطوير · الجزائر · ${iso(2027)}`, title: ['أفضل شركة تطوير برمجيات', `في الجزائر: ${iso(10)} تحقّقات`], titleSize: 54, subtitle: ['ما يعرضه موقع الشركة ادّعاء.', 'والدليل يُتحقَّق منه في مكان آخر، في دقيقتين.'], site: 'الموقع', claims: [`حاصلة على ${iso('ISO 9001')}`, `${iso(12)} تطبيقاً`, `${iso(5)} نجوم`, 'شارة شريك'], placesTitle: 'أين تتحقّقون', places: ['السجلّ، هيئة الإشهاد', 'اسم المطوّر في المتجر', 'منصّة تقييمات مستقلّة', 'دليل الناشر'] },
    montre: {
      title: 'ما يعرضه الموقع، وأين تتحقّقون منه',
      alt: `في الأعلى، ست بطاقات مرسومة، واحدة لكل ما يمكن أن يعرضه موقع شركة تطوير: الشهادة (ختم)، ومعرض الأعمال (هاتف)، والشعارات (أربعة شعارات)، والتقييمات (نجمة)، والشارة (درع)، والفريق (شخصان). البطاقة المختارة تضيء. وتحتها أربع بطاقات: ما يعرضه الموقع؛ والإشارة التي يجب تجنّبها؛ وأين تتحقّقون، في دقيقتين؛ والجواب الجيّد. للشهادة: شعار ${iso('ISO')} دون رقم ولا هيئة إشهاد ولا نطاق ولا تواريخ هو الإشارة؛ تطلبون الملف ${iso('PDF')}، وتبحثون في ${iso('IAF CertSearch')}، ثم تكتبون إلى الهيئة؛ والجواب الجيّد رقم، وهيئة، ونطاق يشمل تطوير البرمجيات، وتاريخ صلاحية، وتأكيد حصّلتموه بأنفسكم. لمعرض الأعمال: كل التطبيقات تحت حساب مطوّر واحد، هو حساب المزوّد، هي الإشارة؛ تقرؤون اسم المطوّر في ${iso('Google Play')} و${iso('App Store')}؛ والجواب الجيّد كل تطبيق تحت حساب زبونه، والمزوّد مدعوّ كعضو. والشعارات والتقييمات والشارة والفريق على النمط نفسه. مثال مركّب: نصوص مخترَعة، ولا شركة مقصودة.`,
      header: 'اختاروا ما يعرضه الموقع · مثال مركّب',
      lead: 'طريقة واحدة لكل شيء: المعروض، والإشارة، وأين تتحقّقون، والجواب الجيّد.',
      opts: ['الشهادة', 'الأعمال', 'الشعارات', 'التقييمات', 'الشارة', 'الفريق'],
      cardLabels: ['ما يعرضه الموقع', 'الإشارة التي يجب تجنّبها', 'أين تتحقّقون، في دقيقتين', 'الجواب الجيّد'],
      rows: {
        certificat: [`شعار ${iso('ISO 9001')} أو ${iso('ISO 27001')}، أو عبارة «شركة حاصلة على شهادة ${iso('ISO')}».`, 'لا رقم، ولا هيئة إشهاد، ولا نطاق، ولا تواريخ.', `اطلبوا الشهادة بصيغة ${iso('PDF')}؛ ابحثوا عن الاسم أو الرقم في ${iso('IAF CertSearch')}؛ وإن لم تكن هناك، اكتبوا إلى الهيئة المذكورة على الشهادة.`, 'رقم، وهيئة، ونطاق يشمل البرمجيات، وتاريخ صلاحية، وتأكيد حصّلتموه بأنفسكم.'],
        portfolio: ['صور شاشات لتطبيقات الهاتف، مع روابط إلى المتاجر.', 'كل التطبيقات تحت حساب مطوّر واحد: حساب المزوّد نفسه.', `افتحوا كل تطبيق في ${iso('Google Play')} و${iso('App Store')}؛ اقرؤوا اسم المطوّر؛ افتحوا صفحته؛ وانظروا تاريخ آخر تحديث.`, 'كل تطبيق تحت حساب زبونه؛ والمزوّد عضو مدعوّ فيه، بدور محدّد.'],
        logos: ['جدار من شعارات الزبائن، بعضها معروف جداً.', 'لا رابط ولا قصة: لا أحد يعرف ما الذي بُني.', 'اختاروا شعاراً؛ واسألوا ما الذي بُني لهذا الزبون، وهل يمكن الاتصال بمرجع، بموافقة الزبون.', 'مشروع موصوف، وفترة، وشخص عند الزبون يقبل الحديث.'],
        avis: ['تقييمات بخمس نجوم، موقَّعة باسم أول، وأحياناً بصورة.', 'تقييمات لا توجد إلا في موقع الشركة، دون معرفة من كتبها.', 'ابحثوا عن الشركة في منصّة مستقلّة تتحقّق من هوية كاتب التقييم؛ واقرؤوا ما الذي بُني، ومتى، ومن طرف من.', 'تقييمات تحقّق منها طرف ثالث، فيها مشروع وفترة ودور الكاتب.'],
        badge: ['شارة «شريك» لناشر برمجيات أو لمزوّد سحابي.', 'صورة شارة، دون رابط إلى الناشر.', 'افتحوا الدليل العمومي للشركاء الذي يديره الناشر نفسه، وابحثوا فيه عن الاسم الدقيق للشركة.', 'الشركة موجودة في دليل الناشر، بالاسم الذي سيكون على العقد.'],
        equipe: [`«${iso(50)} خبيراً»، و«${iso(10)} سنوات خبرة»، ومئات المشاريع.`, 'أرقام كبيرة، دون اسم ولا وجه وراءها.', 'اسألوا من سيعمل على مشروعكم والتقوا بهؤلاء الأشخاص في مكالمة قبل التوقيع؛ واسألوا أي اسم شركة سيكون على العقد.', 'أشخاص مسمَّون التقيتم بهم، واسم الشركة نفسه على الموقع وعرض السعر والعقد.'],
      },
      line1: 'كل ما يُعرض يبقى ادّعاءً حتى يُتحقَّق منه.', note: 'مثال مركّب: نصوص مخترَعة، ولا شركة مقصودة.',
    },
    certificat: {
      title: 'التحقّق من شهادة معروضة على موقع',
      alt: `أربع مراحل متراصّة، يربطها خطّ تنزل عليه دائرة ذهبية. المرحلة ${iso(1)}: الموقع يعرض «حاصلة على ${iso('ISO 9001')}»؛ رسم ختم وعلامة استفهام؛ دون رقم ولا هيئة ولا نطاق ولا تواريخ، إنه ادّعاء. المرحلة ${iso(2)}: طلب الشهادة بصيغة ${iso('PDF')}؛ رسم وثيقة بختم؛ تحمل رقماً، والهيئة التي أصدرتها، والنطاق، والتواريخ، وهنا الرقم ${iso('EX-0000-000')} والهيئة ${iso('X')}، مخترَعان. المرحلة ${iso(3)}: البحث في ${iso('IAF CertSearch')}؛ رسم شريط بحث ونتيجتين، موجودة (علامة خضراء) أو غير موجودة (سهم أصفر نحو المرحلة التالية)؛ وعدم الوجود لا يُثبت أي كذب. المرحلة ${iso(4)}: الكتابة إلى هيئة الإشهاد؛ رسم ظرف وردّ مؤشَّر عليه؛ وجوابها دليل حصّلتموه بأنفسكم، خارج الموقع. مثال مركّب: الرقم والهيئة مخترَعان.`,
      header: 'من الشعار إلى السجلّ العمومي، ثم إلى الهيئة · مثال مركّب',
      lead: 'أربع مراحل؛ والرابعة دليل تحصّلونه بأنفسكم.',
      steps: [
        { t: `الموقع يعرض «حاصلة على ${iso('ISO 9001')}»`, d: 'شعار أو هذه العبارة، دون رقم ولا هيئة ولا نطاق ولا تواريخ: إنه ادّعاء، وليس دليلاً بعد.' },
        { t: `طلب الشهادة بصيغة ${iso('PDF')}`, d: `تحمل رقماً، والهيئة التي أصدرتها، والنطاق، والتواريخ. هنا: الرقم ${iso('EX-0000-000')} والهيئة ${iso('X')}، مخترَعان.` },
        { t: `البحث في ${iso('IAF CertSearch')}`, d: 'بالاسم أو بالرقم. موجودة: اقرؤوا الحالة والمعيار والنطاق والهيئة. غير موجودة: لا شيء كاذب، ويستمرّ التحقّق.' },
        { t: 'الكتابة إلى هيئة الإشهاد', d: 'اطلبوا منها تأكيد الرقم والنطاق والصلاحية. وجوابها دليل حصّلتموه بأنفسكم.' },
      ],
      line1: 'الشعار يقول «حاصلة على الشهادة». والهيئة تقول هل هذا مؤكَّد.', note: 'مثال مركّب: الرقم والهيئة مخترَعان.',
    },
    comptes: {
      title: 'حسابا مطوّر، جنباً إلى جنب',
      alt: `عمودان. على اليمين، «حساب واحد: حساب المزوّد»: بطاقة «الحساب: ${iso('Studio X')}» بمفتاح، ثم أربعة تطبيقات (تطبيق الزبون أ إلى د)؛ تحت كل واحد، اسم المطوّر الظاهر في المتجر هو ${iso('Studio X')}، يُسطَّر تباعاً. وعلى اليسار، «حساب لكل زبون»: أربع بطاقات، لكل منها مفتاحها؛ تحت كل تطبيق، المطوّر هو الزبون نفسه (الزبون أ إلى د)، وسطر يقول «${iso('Studio X')}: عضو مدعوّ». وفي الأسفل: من يملك الحساب يملك التطبيق؛ على اليمين، صفحة التطبيقات الأربعة ومستخدموها وتحديثاتها عند ${iso('Studio X')}؛ وعلى اليسار، كل زبون يملكها، و${iso('Studio X')} يعمل في حسابه كعضو مدعوّ، بدور محدّد. مثال مركّب: ${iso('Studio X')} والزبائن أ إلى د مخترَعون.`,
      header: 'اسم المطوّر علنيّ في المتاجر · مثال مركّب',
      leftTitle: 'حساب واحد: حساب المزوّد', rightTitle: 'حساب لكل زبون',
      provider: `الحساب: ${iso('Studio X')}`, providerName: iso('Studio X'), dev: 'المطوّر:',
      letters: ['أ', 'ب', 'ج', 'د'],
      apps: ['تطبيق الزبون أ', 'تطبيق الزبون ب', 'تطبيق الزبون ج', 'تطبيق الزبون د'],
      clients: ['الزبون أ', 'الزبون ب', 'الزبون ج', 'الزبون د'],
      member: `${iso('Studio X')}: عضو مدعوّ`,
      ownLabel: 'من يملك الحساب يملك التطبيق',
      ownLeft: `هنا، عند ${iso('Studio X')} صفحة التطبيقات الأربعة ومستخدموها وتحديثاتها.`,
      ownRight: `هنا، كل زبون يملكها؛ و${iso('Studio X')} يعمل في حسابه كعضو مدعوّ، بدور محدّد.`,
      line1: 'اقرؤوا اسم المطوّر تحت كل تطبيق.', note: `مثال مركّب: ${iso('Studio X')} والزبائن أ إلى د مخترَعون.`,
    },
    portfolio: {
      title: 'ثمانية تطبيقات: تحت أي حساب؟',
      alt: `معرض أعمال من ثمانية تطبيقات مرسومة كصفحات متجر، من التطبيق أ إلى التطبيق ح، على كل منها عبارة «المطوّر:». حسب المؤشّر، من ${iso(0)} إلى ${iso(8)} تطبيقات تحمل اسم المزوّد، ${iso('Studio X')}، بالأحمر مع مفتاح، والبقية تحمل اسم زبونها (الزبون أ إلى ح)، بالأخضر مع علامة. شريط مقسوم يُظهر الجزء الأحمر والجزء الأخضر؛ وعدّادان يعطيان عدد التطبيقات تحت حساب المزوّد وتحت حساب زبونها. وفي الأسفل، ما يقوله ذلك للمشتري: عند ${iso(0)}، كل زبون يملك حساب تطبيقه؛ ومن ${iso(1)} إلى ${iso(7)}، عن التطبيقات التي تحت حساب المزوّد، اسألوا كتابياً لمن الحساب وهل صُنع التطبيق لزبون؛ وعند ${iso(8)}، كل شيء تحت حساب واحد، ما يعني أن الزبائن لا يملكون تطبيقاتهم، أو أنها منتجات المزوّد أو عروضه التجريبية معروضةً كأعمال زبائن. مثال مركّب: التطبيقات والزبائن و${iso('Studio X')} مخترَعة.`,
      header: 'حرّكوا المؤشّر · مثال مركّب، الأسماء مخترَعة',
      lead: (v) => `تحت حساب المزوّد: ${iso(v)} من ${iso(8)} · تحت حساب زبونها: ${iso(8 - v)}`,
      letters: ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح'],
      apps: ['تطبيق أ', 'تطبيق ب', 'تطبيق ج', 'تطبيق د', 'تطبيق هـ', 'تطبيق و', 'تطبيق ز', 'تطبيق ح'],
      dev: 'المطوّر:', provider: iso('Studio X'),
      clients: ['الزبون أ', 'الزبون ب', 'الزبون ج', 'الزبون د', 'الزبون هـ', 'الزبون و', 'الزبون ز', 'الزبون ح'],
      kinds: ['تحت حساب المزوّد', 'تحت حساب زبونها'],
      memLabel: 'ما يقوله ذلك للمشتري',
      mem: (v) => (v === 0 ? 'كل زبون يملك حساب تطبيقه: صفحة التطبيق ومستخدموه وتحديثاته له.'
        : v === 8 ? 'حساب واحد: إما أن الزبائن لا يملكون تطبيقاتهم، وإما أنها عروض تجريبية معروضة كأعمال زبائن.'
          : `عن التطبيقات التي تحت حساب المزوّد (${iso(v)})، اسألوا كتابياً لمن الحساب، ولأي زبون صُنع التطبيق.`),
      line1: 'اسم المطوّر يُقرأ في دقيقتين في كل متجر.', note: `مثال مركّب: ${iso('Studio X')} والتطبيقات والزبائن مخترَعون.`,
    },
    preuves: {
      title: 'ما تعرفونه حقاً، قبل التوقيع',
      alt: 'في الأعلى، شريط من عشر خانات مرقَّمة، واحدة لكل تحقّق؛ تمتلئ الخانة بالأخضر حين يُحصَّل الدليل. وتحته، عشر بطاقات في عمودين: الشهادة، وحسابات التطبيقات، والمشاريع المفتوحة، وشعارات الزبائن، والتقييمات، وشارة الشريك، والفريق، وعرض السعر، والعروض التجريبية، والملكية. البطاقة المفعَّلة خضراء وتقول ما تعرفونه (مثلاً: أكّدتها الهيئة أو السجلّ؛ كل تطبيق تحت حساب زبونه؛ نطاق مكتوب، مع ما هو مستثنى). والبطاقة المطفأة منقَّطة وتقول ما يبقى مجهولاً (مثلاً: هل الشهادة مؤكَّدة؟ لمن التطبيقات؟ من سيُنجز مشروعكم؟). في البداية، دليلان مفعَّلان: المشاريع المفتوحة وعرض السعر. مثال مركّب.',
      header: 'فعّلوا الأدلّة المحصَّلة خارج الموقع · مثال مركّب',
      lead: 'كل خانة مفعَّلة دليل حصّلتموه بأنفسكم.',
      names: ['الشهادة', 'حسابات التطبيقات', 'مشاريع مفتوحة', 'شعارات الزبائن', 'التقييمات', 'شارة الشريك', 'الفريق', 'عرض السعر', 'العروض التجريبية', 'الملكية'],
      on: ['أكّدتها الهيئة أو السجلّ.', 'كل تطبيق تحت حساب زبونه.', 'فتحتموها بأنفسكم، ومحدَّثة حديثاً.', 'مرجع قبِل الحديث.', 'تحقّقت منها منصّة مستقلّة.', 'موجودة في دليل الناشر.', 'التقيتم به؛ والشركة المتعاقدة معروفة.', 'نطاق مكتوب، مع ما هو مستثنى.', 'رأيتموه على بيئة اختبار تفتحونها.', 'الكود والمتاجر والنطاق: باسمكم.'],
      off: ['مجهول: هل الشهادة مؤكَّدة؟', 'مجهول: لمن التطبيقات؟', 'مجهول: هل المشاريع موجودة؟', 'مجهول: ماذا بُني لهم؟', 'مجهول: من كتب التقييمات؟', 'مجهول: هل هي في الدليل؟', 'مجهول: من سيُنجز مشروعكم؟', 'مجهول: ما يدخل وما لا يدخل.', 'مجهول: هل سترون قبل النهاية؟', 'مجهول: باسم من الحسابات؟'],
      line1: 'حتى عشرة من عشرة لا تقول هل تناسب الشركة مشروعكم.', note: 'مثال مركّب: القائمة تتبع التحقّقات العشرة في الصفحة.',
    },
  },
};
