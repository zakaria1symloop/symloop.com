import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours.mjs';

const SLUG = 'logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours';
const FIGURES = ['dossier', 'lits', 'facture'];
const DATE = '2026-12-21';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listMed: '/logiciels-cabinet-medical-algerie/',
  listPharma: '/logiciels-pharmacie-algerie/',
  listIt: '/entreprises-informatiques-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listTop: '/top-entreprises-informatiques-algerie/',
  listIa: '/entreprises-ia-algerie/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  clinique: '/blog/digitaliser-clinique-medecins-refusent-adoption-logiciel-medical-algerie-2026/',
  labo: '/blog/logiciel-laboratoire-analyses-medicales-algerie-2027-tubes-code-barres-automates-validation-compte-rendu-whatsapp/',
  dentaire: '/blog/cabinet-dentaire-algerie-2027-patients-diaspora-ete-plan-de-traitement-a-distance-devis-radios-suivi/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  datacenter: '/blog/data-center-algerie-2027-serveur-d-entreprise-dans-un-placard-colocation-housing-serveur-loue-ou-virtuel-disponibilite-second-lien-internet/',
  stock: '/blog/stock-faux-dans-l-application-algerie-2027-journal-de-mouvements-reservations-inventaire-tournant-multi-depots-hors-ligne-ce-qu-on-construit/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel hôpital · Clinique · Dossier patient, lits, bloc · Algérie · 2027', title: 'Logiciel hôpital et clinique en Algérie (2027) : dossier patient, admissions, lits, bloc opératoire et facturation des séjours, et comment il est construit',
    dek: 'Logiciel hôpital et clinique en Algérie : ce que fait un système d’information hospitalier quand l’admission se fait sur une fiche papier, que le dossier du patient est éparpillé entre plusieurs services, que personne ne sait dire combien de lits sont libres, et que la facture se monte à la sortie à partir de bons papier. Un patient, un dossier ; admission, transfert, sortie ; le plan des lits ; les consultations ; le dossier de soins ; le laboratoire et l’imagerie ; le programme du bloc ; la pharmacie ; la facturation du séjour ; le tableau de bord du directeur ; les accès et le journal ; les coupures ; l’IA ; l’hébergement ; la mise en service, service par service ; logiciel du marché ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel hôpital', 'Système d’information hospitalier', 'Logiciel de gestion hospitalière', 'Logiciel de gestion de clinique', 'Logiciel gestion clinique', 'Logiciel de gestion clinique privée', 'Logiciel hôpital dossier patient', 'Système de gestion hospitalière'],
    intro: [
      `**Logiciel hôpital : un logiciel d’hôpital ou de clinique, appelé aussi système d’information hospitalier, tient dans un seul système tout ce qui arrive à un patient entre son admission et sa sortie : son identité, son lit, ses soins, ses examens, son passage au bloc, ce qu’il a consommé et la facture de son séjour.** Chaque information y est saisie une fois, par la personne qui la connaît. Les autres services la lisent au lieu de la recopier.`,
      `Cette page s’adresse au directeur ou au propriétaire d’une clinique privée ou d’un hôpital en Algérie, et à ses responsables administratifs et informatiques. Elle répond à ceux qui cherchent « logiciel hôpital », « système d’information hospitalier », « logiciel de gestion hospitalière », « logiciel de gestion de clinique » ou « logiciel hôpital dossier patient », et qui veulent savoir ce que fait un tel logiciel et comment il est construit.`,
      `**Elle ne donne aucun conseil médical. Elle ne dit pas ce que la loi ou une autorité demande à une clinique, à un hôpital ou à un dossier médical : les questions réglementaires et juridiques sont en dehors de cette page, et le logiciel se règle avec les règles de l’établissement. Elle ne nomme aucun produit ni aucun établissement, ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'Une matinée dans une clinique qui tourne au papier : sept scènes', body: [
        `Voici une clinique construite pour l’exemple : des lits répartis dans quelques services, un bloc opératoire, un laboratoire, une pharmacie, un bureau des entrées. Tout y est inventé, y compris les heures et les nombres : c’est un exemple construit. Ceux qui dirigent un établissement y reconnaîtront leur matinée.`,
      ], list: [
        `**L’admission.** Le patient remplit une fiche papier au bureau des entrées. Son identité est retapée dans le service, puis au laboratoire, puis à la facturation. À chaque recopie, une lettre du nom ou un chiffre de la date de naissance peut changer.`,
        `**Le dossier.** Il est en trois morceaux : la chemise du service, les notes du chirurgien, les feuilles imprimées du laboratoire. Pour tout lire, il faut aller à trois endroits.`,
        `**Les lits.** À 10 heures, une admission arrive. Personne ne peut dire combien de lits sont libres sans appeler chaque service.`,
        `**Le bloc.** Le programme opératoire est écrit sur un tableau blanc. Un changement de dernière minute est effacé et réécrit. L’équipe qui n’était pas devant le tableau ne le sait pas.`,
        `**La pharmacie.** Ce qu’elle a donné au service est noté sur un bon. Le bon n’arrive pas toujours jusqu’à la facturation, et le produit n’est pas imputé au séjour.`,
        `**Les résultats.** Le laboratoire a fini. Le résultat est lu au téléphone à une infirmière, qui le note sur une feuille volante.`,
        `**La facture.** Le jour de la sortie, elle est montée à partir des bons papier. Le patient attend, et des lignes sont oubliées.`,
      ], after: [
        `Aucune de ces scènes ne vient de la faute de quelqu’un. Elles viennent toutes du même manque : l’information n’est pas au même endroit pour tout le monde. C’est ce que règle un logiciel d’hôpital.`,
      ] },
      { heading: 'Ce que fait un logiciel d’hôpital ou de clinique : un système d’information hospitalier en douze lignes', body: [
        `Logiciel d’hôpital, logiciel de gestion hospitalière, logiciel de gestion de clinique, système d’information hospitalier, système de gestion hospitalière : ces noms désignent la même chose. Un seul système, partagé par tous les services, organisé autour du patient et de son séjour.`,
      ], list: [
        `**Un patient, un dossier.** Une identité unique, un numéro de dossier, pas de doublon.`,
        `**Les mouvements.** Admission, transfert d’un service à l’autre, sortie.`,
        `**Le plan des lits.** Libre, occupé, sortie prévue, en nettoyage.`,
        `**Les consultations externes.** L’agenda, et le lien avec l’hospitalisation.`,
        `**Le dossier de soins.** Observations, prescriptions, plan de soins, et ce qui a été fait.`,
        `**Le laboratoire et l’imagerie.** La demande part du dossier, le résultat y revient.`,
        `**Le bloc opératoire.** Le programme, les salles, les équipes, les durées.`,
        `**La pharmacie et les consommables.** Ce qui sort du stock va sur le séjour.`,
        `**La facturation du séjour.** Assemblée depuis le dossier.`,
        `**Le tableau de bord du directeur.** Une définition par chiffre.`,
        `**Les accès.** Qui voit quoi, et un journal de qui a ouvert quel dossier.`,
        `**La continuité.** Ce qui se passe pendant une coupure, et après.`,
      ], after: [
        `Ce n’est pas un logiciel de cabinet en plus grand. Un cabinet a un agenda, des consultations et des ordonnances : c’est le sujet d’une autre page, [le logiciel de gestion de cabinet médical](${L.cabinet}). Un établissement a en plus des lits, des services, un bloc et des séjours de plusieurs jours, avec plusieurs équipes autour du même patient. Pour un cabinet dentaire, voir [le plan de traitement et le suivi à distance](${L.dentaire}).`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre établissement se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Que vous ayez cherché « logiciel gestion clinique », « logiciel de gestion clinique privée » ou « système de gestion hospitalière », la suite détaille chaque partie, en commençant par ce qui tient tout le reste : l’identité du patient.`,
      ] },
      { heading: 'Un patient, un dossier : l’identité, les doublons, le numéro de dossier et le bracelet', body: [
        `Tout commence par une règle simple : un patient n’existe qu’une fois dans le système. Avant de créer une fiche, l’agent des entrées cherche. Le logiciel l’y oblige, et lui propose les fiches qui ressemblent : le même nom écrit autrement, la même date de naissance, le même téléphone.`,
        `Un doublon n’est pas un détail. C’est un patient dont une partie de l’histoire est dans une fiche, et le reste dans une autre. Le logiciel doit donc savoir fusionner deux fiches, sans rien perdre, avec la trace de qui l’a fait et quand.`,
        `Chaque patient reçoit un numéro de dossier, et chaque séjour un numéro de séjour. Ce numéro est imprimé sur le bracelet et sur les étiquettes, en clair et en code à barres. Dans le service, au laboratoire, au bloc, on lit le bracelet au lieu de retaper un nom.`,
        `**Choisissez un moment du séjour : le bracelet avance, et le même dossier gagne les pages que chaque service ajoute.**`,
      ], visual: 'dossier', after: [
        `Dans cet exemple construit, le dossier n° 4127 a 2 pages à l’admission, 6 dans le service, 8 après le bloc et 10 à la sortie. Chaque page porte le nom de celui qui l’écrit : les admissions, le médecin, l’infirmier, le laboratoire, le bloc, la pharmacie, la facturation.`,
        `Regardez le cadre du bas. Dans le logiciel, l’identité est saisie une fois. Sur papier, dans le même exemple construit, elle est recopiée à chaque étape, et les feuilles se retrouvent dans 3, 5 puis 6 endroits. Ces nombres sont inventés pour le dessin : un repère, pas une mesure.`,
        `Ce que le dossier doit contenir, et combien de temps il se garde, ne relève pas de cette page. Le logiciel se règle avec les règles de l’établissement.`,
      ] },
      { heading: 'Admission, transfert, sortie : les trois mouvements qui tiennent tout le reste', body: [
        `Un séjour est une suite de mouvements. Le logiciel les enregistre un par un, avec l’heure et la personne. Tout le reste s’y accroche : le lit, les soins, la facture.`,
      ], list: [
        `**L’admission.** L’agent retrouve ou crée le patient, ouvre le séjour, choisit le service et le lit, note le médecin responsable et qui prend en charge les frais. Le bracelet et les étiquettes s’impriment. Une admission prévue, pour une intervention programmée, se prépare la veille.`,
        `**Le transfert.** Le patient change de lit ou de service. Un seul geste libère l’ancien lit, occupe le nouveau, et prévient les deux équipes. Le dossier suit, puisqu’il n’a jamais été ailleurs.`,
        `**La sortie.** Elle se prépare : sortie prévue demain, documents à remettre, facture à clore. Le jour même, un geste ferme le séjour, passe le lit en nettoyage et ouvre la facture finale.`,
        `**L’urgence.** Un patient peut arriver sans papiers. Le logiciel permet d’ouvrir un séjour avec une identité provisoire, à compléter ensuite, puis à rattacher à la bonne fiche.`,
      ], after: [
        `Ces mouvements sont la colonne du système. Si une sortie n’est pas saisie, le lit reste « occupé » pour tout le monde, et les journées continuent de s’ajouter au séjour. Ils doivent donc être rapides à saisir : quelques secondes, sur un poste ou une tablette, là où le mouvement a lieu.`,
      ] },
      { heading: 'Le plan des lits : savoir à tout moment combien de lits sont libres', body: [
        `Le plan des lits n’est pas un écran de plus à remplir. Il se déduit des mouvements : une admission occupe un lit, une sortie le libère, un transfert fait les deux.`,
        `Un lit a au moins quatre états : libre, occupé, sortie prévue aujourd’hui, en nettoyage. Certains établissements en ajoutent : réservé pour une admission programmée, hors service. Ces états se règlent.`,
        `**Faites varier le nombre de lits : les compteurs changent, et le tableau blanc dit ce qu’il sait encore à cette taille.**`,
      ], visual: 'lits', after: [
        `Dans cet exemple construit, un établissement de 60 lits en trois services a, à cet instant, 8 lits libres, 44 occupés, 5 sorties prévues dans la journée et 3 lits en nettoyage. Avec 120 lits en six services, dans le même exemple construit : 15 libres, 89 occupés, 9 sorties prévues, 7 en nettoyage.`,
        `Avec un seul service, un tableau blanc suffit. À mesure que les services s’ajoutent, il prend du retard, puis plus personne ne le regarde. Le logiciel, lui, n’a pas à être tenu à jour : il l’est par construction.`,
        `Le plan répond à trois questions que le bureau des entrées pose toute la journée : où mettre l’admission qui arrive, quels lits se libèrent d’ici ce soir, et quel lit attend le nettoyage. L’équipe de nettoyage a sa liste sur un téléphone, et marque le lit « prêt » d’un geste.`,
        `Ces lits et ces états sont inventés pour le dessin : un repère, pas une mesure.`,
      ] },
      { heading: 'Les consultations externes, et le lien avec l’hospitalisation', body: [
        `Beaucoup de cliniques reçoivent aussi des patients en consultation, sans les hospitaliser. Le logiciel tient donc un agenda par médecin, avec les rendez-vous, la salle d’attente et l’encaissement de la consultation.`,
        `Ce qui compte ici, c’est le lien. Le patient vu en consultation un jour et hospitalisé quelques jours plus tard est le même patient, avec le même dossier. Le chirurgien retrouve à l’admission ce qu’il a écrit en consultation, et l’admission programmée se prépare depuis le rendez-vous.`,
      ], list: [
        `**Un agenda sans double réservation.** Deux secrétaires ne peuvent pas donner le même créneau : la mécanique est décrite dans [le même créneau réservé deux fois](${L.creneau}).`,
        `**Une consultation qui devient un séjour.** La demande d’hospitalisation part de la consultation : date souhaitée, service, intervention prévue.`,
        `**Un suivi après la sortie.** Le rendez-vous de contrôle se prend avant de quitter l’établissement.`,
      ], after: [
        `L’agenda, la salle d’attente et l’ordonnance imprimée d’une consultation sont traités en détail dans [le logiciel de gestion de cabinet médical](${L.cabinet}). Ici, on retient une seule exigence : une seule fiche patient pour la consultation et pour l’hospitalisation.`,
      ] },
      { heading: 'Le dossier de soins : observations, prescriptions, plan de soins, et ce qui a été réellement fait', body: [
        `C’est la partie que les soignants utilisent toute la journée, donc celle qui décide si le logiciel sera adopté. Elle doit aller plus vite que le papier. Sinon, le papier revient.`,
      ], list: [
        `**Les observations.** Le médecin et l’infirmier écrivent dans le même dossier. Chaque note est datée et signée par son auteur. On ne l’efface pas : on la corrige par une nouvelle note.`,
        `**Les prescriptions.** Le médecin prescrit une fois, dans le dossier. L’infirmier lit la prescription telle qu’elle a été écrite, sans la recopier sur une autre feuille.`,
        `**Le plan de soins.** À partir des prescriptions, le logiciel dresse la liste de ce qui est à faire, patient par patient, heure par heure.`,
        `**Ce qui a été fait.** L’infirmier coche chaque soin : fait, par qui, à quelle heure. Un soin non fait reste visible, avec sa raison.`,
        `**La relève.** L’équipe suivante ouvre le service et voit ce qui a été fait, ce qui reste à faire, et ce qui a changé depuis la veille.`,
      ], after: [
        `Cette page ne dit pas comment soigner, ni ce qu’un dossier de soins doit contenir : cela appartient aux médecins et aux règles de l’établissement. Le logiciel ne prescrit rien. Il garde ce qui a été décidé, par qui et quand, et le montre à ceux qui doivent le voir.`,
        `Un logiciel dessiné sans les médecins et les infirmiers est un logiciel qu’ils contournent. Les raisons pour lesquelles une équipe médicale refuse un outil, et ce qui la fait changer d’avis, ont leur propre page : [quand les médecins refusent le logiciel](${L.clinique}).`,
      ] },
      { heading: 'Le laboratoire et l’imagerie : la demande part du dossier, le résultat y revient', body: [
        `Sur papier, une demande d’analyse est un bon, un tube, un appel téléphonique et une feuille imprimée. Dans le logiciel, c’est une ligne du dossier qui change d’état.`,
      ], list: [
        `**La demande.** Le médecin la fait depuis le dossier du patient. L’étiquette du tube porte le numéro du séjour.`,
        `**Le suivi.** Le service voit où en est la demande : prélevé, reçu au laboratoire, en cours, validé.`,
        `**Le résultat.** Une fois validé par le laboratoire, il apparaît dans le dossier, et le médecin demandeur est prévenu. Personne ne le dicte au téléphone.`,
        `**L’imagerie.** La demande suit le même chemin. Le compte rendu revient dans le dossier, avec un lien vers les images.`,
        `**L’imputation.** Chaque demande réalisée s’ajoute au séjour, pour la facture.`,
      ], after: [
        `**Les connexions.** Un automate d’analyses envoie ses résultats au logiciel du laboratoire ; l’archive d’images garde les examens d’imagerie. Le logiciel de l’établissement s’y relie : il envoie l’identité et la demande, et reçoit le résultat ou le lien vers l’image. Ce qui est possible dépend de ce que chaque machine et chaque logiciel savent échanger. Cela se vérifie machine par machine, avant de promettre quoi que ce soit.`,
        `Le fonctionnement interne d’un laboratoire, du tube au compte rendu validé, est décrit dans [le logiciel de laboratoire d’analyses médicales](${L.labo}). Relier deux logiciels qui existent déjà est traité dans [intégrer un logiciel existant](${L.api}).`,
      ] },
      { heading: 'Le programme du bloc opératoire : salle, équipe, matériel, durée prévue et durée réelle', body: [
        `Le bloc est l’endroit qui coûte le plus quand il attend. Son programme tient sur un tableau blanc tant qu’il y a une salle et peu de changements. Au-delà, il lui faut un planning partagé.`,
      ], list: [
        `**La demande d’intervention.** Elle part de la consultation ou du service : patient, intervention, chirurgien, durée prévue, matériel particulier.`,
        `**Le programme.** Chaque intervention a une salle, une heure, une équipe. Une salle, un chirurgien ou un équipement ne peuvent pas être pris deux fois à la même heure : le logiciel le refuse.`,
        `**Les changements.** Une urgence décale le programme. Tous ceux qui sont concernés voient le nouveau programme au même instant, dans le service comme au bloc.`,
        `**Les heures réelles.** Entrée en salle, début, fin, sortie de salle : quatre heures, saisies d’un geste chacune.`,
        `**Ce qui a été utilisé.** Les consommables et le matériel posé sont notés pendant l’intervention ou juste après, et vont sur le séjour.`,
      ], after: [
        `La durée prévue et la durée réelle, mises côte à côte dans le temps, disent ce qu’aucun tableau blanc ne garde : les interventions qui dépassent toujours, les salles qui commencent en retard, les créneaux vides. Ce sont des faits pour discuter avec les équipes, pas un classement des chirurgiens.`,
      ] },
      { heading: 'La pharmacie et les consommables : ce qui sort du stock va sur le séjour', body: [
        `La pharmacie d’un établissement a deux problèmes à la fois : un stock à tenir (les quantités, les lots, les dates de péremption) et une imputation à faire (ce produit, pour quel patient).`,
      ], list: [
        `**Le stock central et les stocks des services.** Chaque sortie de la pharmacie vers un service est un mouvement, avec la quantité et le lot.`,
        `**La dispensation au patient.** Ce qui est donné à un patient est rattaché à son séjour, au moment où c’est donné.`,
        `**Les consommables du bloc.** Ils sont notés par intervention, donc par séjour.`,
        `**Les alertes.** Stock bas, lot qui approche de sa date : la pharmacie est prévenue avant la rupture.`,
        `**L’inventaire.** L’écart entre ce que dit le logiciel et ce qui est sur l’étagère se mesure service par service.`,
      ], after: [
        `Le point qui compte pour le directeur : sans ce lien, la pharmacie est un coût que personne ne sait répartir, et une partie de ce qui est consommé n’est jamais facturée. Avec lui, chaque produit a une destination.`,
        `Tenir un stock juste repose sur un journal de mouvements qui ne s’efface pas : [le stock faux dans l’application](${L.stock}). Ce que la pharmacie a le droit de délivrer, et comment, relève de ses propres règles, en dehors de cette page.`,
      ] },
      { heading: 'La facturation du séjour : assemblée depuis le dossier, pas depuis des bons papier', body: [
        `La facture d’un séjour additionne des choses qui viennent de partout : les journées, les actes, le temps de bloc, les consommables, le laboratoire, l’imagerie. Sur papier, chacune arrive par un bon. Dans le logiciel, chacune est déjà dans le dossier.`,
        `**Activez ce qui est imputé au séjour automatiquement : la ligne arrive seule sur la facture, ou reste sur un bon papier.**`,
      ], visual: 'facture', after: [
        `Dans cet exemple construit, le séjour vaut 164 unités, sans monnaie. Avec trois sources imputées automatiquement (les journées, les actes et le bloc), 125 unités arrivent sur la facture. Les 39 autres, celles de la pharmacie, du laboratoire et de l’imagerie, dépendent de bons papier à retrouver le jour de la sortie. Ces unités sont inventées pour le dessin.`,
        `**Les tarifs et les conventions sont des réglages.** L’établissement saisit ses propres tarifs, et les accords qu’il a avec des organismes payeurs : qui prend en charge quoi, et ce qui reste au patient. Le logiciel applique ce qui a été saisi ; il ne contient aucun tarif à lui. Ce que ces accords doivent prévoir est en dehors de cette page.`,
        `**La facture se suit pendant le séjour.** L’administration voit à tout moment ce que le séjour totalise déjà, et prépare la sortie la veille.`,
        `**Les contrôles avant de clore.** Un passage au bloc sans aucun consommable, une journée sans lit, un acte sans auteur : le logiciel les signale avant la sortie, pas longtemps après.`,
        `**La comptabilité.** Les factures et les encaissements partent vers le logiciel comptable par un export ou une connexion. La comptabilité elle-même reste dans son outil, et n’est pas le sujet de cette page.`,
      ] },
      { heading: 'Le tableau de bord du directeur : une définition par chiffre', body: [
        `Le directeur n’a pas besoin de dizaines de chiffres. Il en veut quelques-uns, justes, le matin.`,
      ], list: [
        `**L’occupation.** Les lits occupés sur les lits ouverts, par service, aujourd’hui et sur la période.`,
        `**La durée de séjour.** De l’admission à la sortie, par service et par type de séjour.`,
        `**L’utilisation du bloc.** Le temps où les salles sont occupées sur le temps où elles sont ouvertes, et les retards de démarrage.`,
        `**Les non-facturés.** Les séjours clos sans facture, et les éléments saisis qui ne sont sur aucune facture.`,
        `**Les sorties prévues.** Aujourd’hui et demain, pour préparer les admissions.`,
      ], after: [
        `Chaque chiffre a une seule définition, écrite. « Occupation » compte-t-elle les lits en nettoyage ? Un patient sorti à midi compte-t-il pour la journée ? Tant que ce n’est pas écrit, deux personnes sortent deux chiffres différents du même système, et plus personne ne croit le chiffre.`,
        `Cette page ne donne aucune valeur cible : elle dépend de l’établissement. La façon de construire des chiffres qui restent justes est décrite dans [le tableau de bord en temps réel du gérant](${L.tableau}).`,
      ] },
      { heading: 'Qui voit quoi, et le journal de qui a ouvert quel dossier', body: [
        `Un dossier médical n’est pas une fiche client. Tout le monde ne doit pas tout voir, et l’établissement doit pouvoir dire qui a regardé quoi.`,
      ], list: [
        `**Des rôles.** Agent des entrées, infirmier, médecin, pharmacien, technicien de laboratoire, agent de facturation, direction : chacun voit ce dont son travail a besoin.`,
        `**Un périmètre.** Un infirmier voit les patients de son service. Un médecin voit ses patients et ceux qu’on lui adresse.`,
        `**Un accès exceptionnel.** En cas de besoin, un soignant peut ouvrir un dossier hors de son périmètre, en donnant une raison. L’ouverture est tracée et revue.`,
        `**Un journal.** Chaque ouverture, chaque modification, chaque impression est enregistrée : qui, quand, quel dossier. Le journal ne se modifie pas.`,
        `**Des comptes personnels.** Pas de mot de passe partagé au poste de soins : sinon, le journal ne dit plus rien.`,
      ], after: [
        `Quels rôles créer, et qui a droit à quoi : c’est l’établissement qui le décide, selon ses propres règles. Le logiciel applique la décision et en garde la trace. Ce que les règles en vigueur demandent pour des données de santé est une question juridique, en dehors de cette page.`,
        `La mécanique des rôles et du journal est détaillée dans [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Coupure de réseau ou de courant : le mode dégradé dans le service, puis le rattrapage', body: [
        `Un établissement de soins ne s’arrête pas quand le réseau tombe. La question n’est pas de savoir si une coupure arrivera, mais ce que fait chaque service pendant qu’elle dure.`,
      ], list: [
        `**Avant.** Les postes et les tablettes des services gardent en local ce dont l’équipe a besoin pour les heures qui viennent : la liste des patients, les prescriptions en cours, le plan de soins.`,
        `**Pendant.** L’équipe continue de lire, et de saisir ce qui est fait. Les saisies attendent dans l’appareil. Si tout est éteint, une procédure papier courte, préparée à l’avance, prend le relais : une feuille par patient, imprimée chaque jour ou à la demande.`,
        `**Après.** Les saisies en attente partent vers le serveur, dans l’ordre. Ce qui a été noté sur papier est ressaisi par une personne désignée, avec l’heure réelle. Deux saisies qui se contredisent sont montrées à quelqu’un, pas tranchées en silence.`,
        `**Le matériel.** Des onduleurs pour le serveur et le réseau, un second lien internet si le système est hébergé ailleurs, et un essai de coupure fait exprès, un jour calme.`,
      ], after: [
        `Le mode dégradé se décide service par service, avec ceux qui y travaillent, et s’écrit avant la mise en service. La mécanique d’une application qui continue sans réseau est décrite dans [l’application hors ligne et la synchronisation](${L.horsligne}). Les sauvegardes et l’essai de restauration ont leur page : [si le serveur meurt demain](${L.sauvegarde}).`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne doit pas décider', body: [
        `L’IA a une place dans un établissement de soins, à condition de la tenir à cette place : elle prépare, un médecin valide.`,
      ], list: [
        `**La dictée.** Le médecin dicte son compte rendu ; le texte apparaît, il le relit, le corrige et le signe. Le gain est du temps de frappe.`,
        `**Le résumé d’un long dossier.** Avant une consultation ou une relève, l’IA propose un résumé de ce qui est déjà écrit, avec un renvoi vers chaque note d’origine. Le médecin vérifie avant de s’y fier.`,
        `**La recherche.** Retrouver, dans des années de dossiers, une note, un compte rendu, un document scanné.`,
        `**L’administratif.** Préparer un courrier de sortie à partir du dossier, repérer une ligne de facturation qui manque.`,
      ], after: [
        `**Ce qu’elle ne doit pas faire :** poser un diagnostic, choisir un traitement, modifier une prescription, valider un résultat, ou écrire dans le dossier sans qu’un soignant ait relu et signé. Un texte produit par l’IA reste marqué comme tel jusqu’à sa validation.`,
        `**Où tournent les données.** Un dossier médical envoyé à un service en ligne quitte l’établissement. L’autre voie est un modèle de langage privé, installé sur les serveurs de la clinique : [déployer un modèle d’IA sur ses serveurs](${L.llm}). Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe : voir [la page intelligence artificielle](${L.ai}).`,
      ] },
      { heading: 'Où tourne le logiciel : sur les serveurs de la clinique, ou dans un montage privé', body: [
        `Trois montages existent. Aucun n’est le bon pour tout le monde.`,
      ], list: [
        `**Sur place.** Les serveurs sont dans l’établissement. Les données ne sortent pas, et le système marche même sans internet. En échange, il faut une salle, une alimentation secourue, des sauvegardes et quelqu’un qui s’en occupe.`,
        `**Dans un centre de données, en privé.** Les serveurs sont loués ou hébergés chez un prestataire, pour vous seul. Le matériel n’est plus votre souci, mais tout dépend du lien réseau : il en faut un second.`,
        `**Un montage mixte.** Le système principal sur place, une copie chiffrée et les sauvegardes ailleurs.`,
      ], after: [
        `Dans les trois cas, quatre questions se posent par écrit : qui a accès aux serveurs, où sont les sauvegardes, en combien de temps on redémarre après une panne, et quand la restauration a été essayée pour la dernière fois.`,
        `Où des données de santé peuvent être hébergées est une question réglementaire, en dehors de cette page : posez-la à votre conseil avant de choisir. Pour le côté technique : [un serveur d’entreprise, dans un placard ou dans un centre de données](${L.datacenter}) et [héberger en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Mettre en service, service par service, et reprendre les données existantes', body: [
        `Un établissement ne bascule pas en un jour. Il ne peut pas fermer pour l’installation, et une équipe qui découvre un outil un matin, avec des patients dans les lits, le rejettera. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Les identités et les admissions d’abord.** C’est le socle : sans patient unique et sans mouvements, rien d’autre ne tient.`,
        `**Le plan des lits.** Il vient presque seul avec les mouvements, et il rend service dès le premier jour.`,
        `**Un service pilote pour le dossier de soins.** Un service volontaire, un médecin et un cadre infirmier qui y croient, et des corrections chaque semaine.`,
        `**Le laboratoire et l’imagerie.** Les demandes et les résultats, puis les connexions aux machines.`,
        `**Le bloc et la pharmacie.** Le programme, puis les consommables imputés.`,
        `**La facturation.** Elle se dessine au début, avec le reste, et se met en service quand les sources sont branchées.`,
        `**Les autres services, un par un.** Avec ce que le service pilote a appris.`,
      ], after: [
        `**La reprise des données.** Il y a presque toujours un existant : un fichier Excel des patients, un ancien logiciel d’admission, des registres. On reprend d’abord les identités, nettoyées et sans doublons, puis les séjours en cours le jour de la bascule. Les anciens dossiers papier ne se ressaisissent pas : on les numérise à la demande, quand le patient revient. La méthode est décrite dans [reprendre ses données d’Excel ou d’un ancien logiciel](${L.reprise}).`,
        `**Le papier s’arrête à une date.** Pour chaque service, une date est annoncée, après laquelle le papier ne fait plus foi. Sans cette date, les deux vivent côte à côte, et c’est le papier qui gagne.`,
      ] },
      { heading: 'Logiciel d’hôpital du marché ou sur mesure : comment décider', body: [
        `Il existe des logiciels d’hôpital tout faits, et il est possible d’en faire construire un. Cette page n’en nomme aucun : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un logiciel du marché convient pour le cœur** quand votre établissement fonctionne comme il le prévoit : ses admissions, son dossier de soins, sa facturation. Un produit déjà en service ailleurs a rencontré des cas que vous n’avez pas encore eus.`,
        `**Il convient moins** quand il faut le contourner chaque jour : une langue qui manque sur certains postes, une facturation qui ne connaît pas vos conventions, des écrans pensés pour un autre pays, des connexions impossibles avec vos machines.`,
        `**Le sur-mesure se justifie pour ce qui vous est propre :** un parcours particulier, un portail pour les patients ou pour les médecins correspondants, un tableau de bord de direction, un lien entre des logiciels qui ne se parlent pas.`,
        `**Le cas le plus fréquent est un mélange :** un produit pour le cœur et du sur-mesure pour ce qui est spécifique, ou une couche sur mesure posée au-dessus de ce qui existe.`,
        `**Un système entièrement sur mesure** est un projet long, à mener par étapes. Il se justifie quand aucun produit ne convient, ou quand l’établissement veut posséder son outil.`,
      ], after: [
        `Avant de choisir, faites dérouler devant vous un séjour complet, avec vos vraies règles : une admission, un transfert, une demande d’analyse, un passage au bloc, une sortie, une facture avec une convention. Ce que le produit ne sait pas faire est la liste de vos besoins particuliers.`,
        `Demandez aussi à qui appartiennent les données, dans quel format on les récupère, et ce qui se passe si l’éditeur arrête le produit. La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui tourne mal : sept erreurs', body: [
        `Les projets de logiciel d’hôpital qui échouent se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**La double saisie gardée « par sécurité ».** Le papier continue à côté du logiciel. Les équipes font deux fois le travail, puis lâchent l’un des deux, et c’est le logiciel.`,
        `**Les médecins tenus à l’écart de la conception.** Les écrans sont dessinés par l’administration et l’informatique. Le jour de la mise en service, ils ne correspondent pas à une visite réelle.`,
        `**La facturation pensée en dernier.** Les sources ne sont pas imputées au séjour, et la facture reste montée à la main. Le directeur ne voit pas ce que le projet lui a apporté.`,
        `**Tout mettre en service le même jour.** Chaque service a ses problèmes en même temps, et personne ne peut aider personne.`,
        `**Des doublons dès le début.** La recherche avant création n’est pas imposée. Quelques mois plus tard, le même patient a plusieurs fiches.`,
        `**Des comptes partagés.** Un mot de passe collé sur l’écran du poste de soins. Le journal ne sait plus qui a fait quoi.`,
        `**Aucun essai de coupure.** Le mode dégradé existe sur le papier. La première vraie coupure montre que personne ne sait où sont les feuilles.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se décident avant la première ligne de code, dans le périmètre et dans le calendrier.`,
      ] },
      { heading: 'Les meilleurs logiciels d’hôpital et de clinique et les meilleures entreprises pour en développer un : comment juger', body: [
        `Quel est le meilleur logiciel d’hôpital ou de clinique en Algérie, et quelle est la meilleure entreprise pour en développer un ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de vos services, de vos règles et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les logiciels de cabinet médical, dentaire et de clinique en Algérie](${L.listMed}) : une liste sourcée de logiciels médicaux.`,
        `[Les logiciels de pharmacie en Algérie](${L.listPharma}) : une liste sourcée de logiciels de pharmacie.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les entreprises informatiques en Algérie](${L.listIt}) : pour situer les sociétés de logiciel du pays.`,
        `[Le top des entreprises informatiques en Algérie](${L.listTop}) : une sélection dont les critères sont publiés.`,
        `[Les entreprises d’IA en Algérie](${L.listIa}) : pour la dictée, le résumé et la recherche.`,
      ], after: [
        `Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Le logiciel empêche-t-il de créer deux fois le même patient ?** Et sait-il fusionner deux fiches sans rien perdre ?`,
        `**Un transfert libère-t-il l’ancien lit et occupe-t-il le nouveau en un geste ?** Faites-le faire devant vous.`,
        `**Qui, dans vos équipes soignantes, a essayé le dossier de soins ?** Un écran validé par l’informatique seule ne prouve rien.`,
        `**Le résultat du laboratoire revient-il dans le dossier ?** Et avec quelles machines la connexion a-t-elle déjà été faite ?`,
        `**Ce qui sort de la pharmacie et du bloc va-t-il sur le séjour sans ressaisie ?** Suivez un produit, de l’étagère à la facture.`,
        `**Vos tarifs et vos conventions se saisissent-ils sans développement ?** Demandez à en créer une.`,
        `**Que fait un service pendant une coupure ?** Demandez à le voir, câble débranché.`,
        `**Peut-on savoir qui a ouvert un dossier donné ?** Demandez le journal d’un dossier.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre logiciel de clinique ou d’hôpital', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les services, les écrans, les connexions, l’hébergement et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel d’hôpital du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de lits et de services, les logiciels déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel d’hôpital, ou système d’information hospitalier ?', a: `C’est un seul système, partagé par tous les services d’un hôpital ou d’une clinique, qui tient ce qui arrive à un patient entre son admission et sa sortie : son identité, son lit, ses soins, ses examens, son passage au bloc, ce qu’il a consommé et la facture de son séjour. On l’appelle aussi logiciel de gestion hospitalière, logiciel de gestion de clinique ou système de gestion hospitalière. Chaque information y est saisie une fois, et lue par les services qui en ont besoin.` },
        { q: 'Quelle différence entre un logiciel d’hôpital, un logiciel de clinique et un logiciel de cabinet médical ?', a: `Un logiciel de cabinet tient un agenda, des consultations, des ordonnances et les recettes du jour. Un logiciel d’hôpital ou de clinique ajoute tout ce qui vient avec des lits : les admissions, les transferts et les sorties, le plan des lits, le dossier de soins tenu par plusieurs équipes, le bloc opératoire, la pharmacie et la facturation d’un séjour de plusieurs jours. Entre un hôpital et une clinique, le logiciel est de même nature ; ce qui change, ce sont la taille, les services et les règles de facturation, qui se règlent.` },
        { q: 'Comment le logiciel évite-t-il les doublons de patients ?', a: `En obligeant à chercher avant de créer. Quand l’agent des entrées saisit un nom, le logiciel propose les fiches qui ressemblent : le même nom écrit autrement, la même date de naissance, le même téléphone. Si un doublon existe malgré tout, deux fiches se fusionnent sans rien perdre, avec la trace de qui l’a fait. Le numéro de dossier, imprimé sur le bracelet et les étiquettes, évite ensuite de retaper l’identité dans chaque service.` },
        { q: 'Comment savoir à tout moment combien de lits sont libres ?', a: `Par le plan des lits, qui se déduit des mouvements : une admission occupe un lit, une sortie le libère, un transfert fait les deux. Chaque lit a un état : libre, occupé, sortie prévue aujourd’hui, en nettoyage. Le bureau des entrées voit le total par service sans appeler personne. Dans l’exemple construit de cette page, un établissement fictif de 60 lits a 8 lits libres et 5 sorties prévues dans la journée.` },
        { q: 'Que contient le dossier patient informatisé d’un établissement ?', a: `Dans le logiciel décrit ici : l’identité et le numéro de dossier, les séjours et leurs mouvements, les observations, les prescriptions, le plan de soins avec ce qui a été fait, par qui et à quelle heure, les demandes au laboratoire et à l’imagerie avec leurs résultats, le passage au bloc, ce qui a été consommé, les comptes rendus et la facture. Ce qu’un dossier médical doit contenir et combien de temps il se garde ne relève pas de cette page : le logiciel se règle avec les règles de l’établissement.` },
        { q: 'Comment les résultats du laboratoire et de l’imagerie arrivent-ils dans le dossier ?', a: `Le médecin fait la demande depuis le dossier. L’étiquette du tube ou de l’examen porte le numéro du séjour. Quand le laboratoire valide le résultat, il apparaît dans le dossier et le médecin demandeur est prévenu ; pour l’imagerie, le compte rendu revient avec un lien vers les images. Si le laboratoire a ses automates et son propre logiciel, une connexion est construite entre les deux. Ce qui est possible se vérifie machine par machine.` },
        { q: 'Comment le logiciel gère-t-il le programme du bloc opératoire ?', a: `Chaque intervention a une salle, une heure, une équipe, une durée prévue et le matériel particulier qu’elle demande. Le logiciel refuse qu’une salle, un chirurgien ou un équipement soient pris deux fois à la même heure. Un changement est vu par tous au même instant. Les heures réelles sont saisies d’un geste, et les consommables utilisés vont sur le séjour. La durée prévue et la durée réelle se comparent ensuite, salle par salle.` },
        { q: 'Comment la facture d’un séjour est-elle établie ?', a: `Elle s’assemble depuis le dossier : les journées viennent des mouvements, les actes du dossier de soins, le temps de bloc du programme opératoire, les consommables de la pharmacie, les examens du laboratoire et de l’imagerie. L’établissement saisit ses propres tarifs et les accords qu’il a avec des organismes payeurs ; le logiciel les applique. Dans l’exemple construit de cette page, en unités sans monnaie, trois sources imputées automatiquement donnent 125 unités sur 164, et les 39 autres dépendent de bons papier.` },
        { q: 'Que se passe-t-il pendant une coupure de réseau ou de courant ?', a: `Chaque service a un mode dégradé, décidé à l’avance. Les postes et les tablettes gardent en local la liste des patients, les prescriptions en cours et le plan de soins ; l’équipe continue de lire et de saisir, et les saisies partent vers le serveur quand le réseau revient. Si tout est éteint, une procédure papier courte prend le relais, puis une personne désignée ressaisit ce qui a été noté. Un essai de coupure se fait exprès, un jour calme.` },
        { q: 'L’IA peut-elle être utilisée dans un logiciel d’hôpital ?', a: `Oui, pour préparer, pas pour décider. Elle sert à la dictée d’un compte rendu, au résumé d’un long dossier avec un renvoi vers chaque note d’origine, à la recherche dans les dossiers et à des tâches administratives. Un médecin relit et valide tout ce qu’elle produit. Elle ne doit ni poser un diagnostic, ni choisir un traitement, ni modifier une prescription. Pour que les dossiers ne quittent pas l’établissement, un modèle de langage privé peut être installé sur ses serveurs.` },
        { q: 'Faut-il un logiciel d’hôpital du marché ou un logiciel sur mesure ?', a: `Le plus souvent, un mélange. Un produit du marché convient pour le cœur quand l’établissement fonctionne comme il le prévoit. Le sur-mesure se justifie pour ce qui vous est propre : un parcours particulier, un portail, un tableau de bord, un lien entre des logiciels qui ne se parlent pas, ou une couche posée au-dessus de ce qui existe. Avant de choisir, faites dérouler un séjour complet avec vos vraies règles : ce que le produit ne sait pas faire est la liste de vos besoins particuliers.` },
        { q: 'Qui peut développer un logiciel d’hôpital ou de clinique en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre établissement se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA. Cette page ne donne aucun prix : il dépend du nombre de services, des connexions à construire et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Sept scènes, un seul manque : l’information n’est pas au même endroit pour tout le monde.' },
      { after: 4, text: 'Le plan des lits n’a pas à être tenu à jour : il l’est par construction.' },
    ],
    cta: { eyebrow: 'Votre logiciel de clinique ou d’hôpital', title: 'Parlons de vos services, de vos lits et de vos séjours', body: 'Envoyez trois lignes : le nombre de lits et de services, les logiciels déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.cabinet, kind: 'Cabinet médical', name: 'Logiciel de gestion de cabinet médical : agenda, dossier patient, ordonnances' },
      { href: L.clinique, kind: 'Adoption', name: 'Digitaliser une clinique : quand les médecins refusent le logiciel' },
      { href: L.labo, kind: 'Laboratoire', name: 'Logiciel de laboratoire d’analyses : tubes, automates, validation, compte rendu' },
      { href: L.dentaire, kind: 'Cabinet dentaire', name: 'Cabinet dentaire : plan de traitement à distance, devis, radios, suivi' },
      { href: L.tableau, kind: 'Tableau de bord', name: 'Tableau de bord en temps réel : une définition par chiffre' },
      { href: L.droits, kind: 'Accès', name: 'Rôles, droits et journal d’audit : qui voit quoi' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne et synchronisation' },
      { href: L.llm, kind: 'IA privée', name: 'Déployer un modèle d’IA sur ses serveurs' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre logiciel de clinique ou d’hôpital' },
    ] },
  },

  en: {
    kind: 'Hospital software · Clinic · Patient file, beds, theatre · Algeria · 2027', title: 'Hospital and clinic software in Algeria (2027): patient file, admissions, beds, operating theatre and billing of stays, and how it is built',
    dek: 'Hospital and clinic software in Algeria (“logiciel hôpital”): what a hospital information system does when admission happens on a paper form, the patient’s file is scattered across several services, nobody can say how many beds are free, and the invoice is put together at discharge from paper slips. One patient, one file; admission, transfer, discharge; the bed map; outpatient appointments; the care record; laboratory and imaging; the theatre schedule; the pharmacy; billing of the stay; the director’s dashboard; access and the log; outages; AI; hosting; going live ward by ward; off-the-shelf product or custom build, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Hospital software', 'Hospital information system', 'Hospital management software', 'Clinic management software', 'Private clinic software', 'Electronic patient record', 'Bed management', 'Operating theatre scheduling'],
    intro: [
      `**Hospital software (“logiciel hôpital” in French), also called a hospital information system, keeps in one system everything that happens to a patient between admission and discharge: identity, bed, care, examinations, the operating theatre, what was consumed and the invoice of the stay.** Each piece of information is typed once, by the person who knows it. The other services read it instead of copying it.`,
      `This page is for the director or owner of a private clinic or a hospital in Algeria, and for the administrative and IT managers. It answers those who search for “logiciel hôpital”, “hospital information system”, “hospital management software”, “clinic management software” or “hospital software patient file”, and who want to know what such software does and how it is built.`,
      `**It gives no medical advice. It does not say what the law or any authority requires of a clinic, a hospital or a medical record: regulatory and legal questions are outside this page, and the software is configured with the establishment’s own rules. It names no product and no establishment, gives no price and promises no result; every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'A morning in a clinic that runs on paper: seven scenes', body: [
        `Here is a clinic built for the example: beds spread over a few wards, an operating theatre, a laboratory, a pharmacy, an admissions desk. Everything in it is invented, including the times and the numbers: it is a constructed example. Those who run an establishment will recognise their morning.`,
      ], list: [
        `**Admission.** The patient fills in a paper form at the admissions desk. The identity is typed again on the ward, then at the laboratory, then at billing. At each copy, a letter of the name or a digit of the date of birth can change.`,
        `**The file.** It is in three pieces: the ward’s folder, the surgeon’s notes, the laboratory’s printouts. To read all of it, you have to go to three places.`,
        `**The beds.** At 10 a.m., an admission arrives. Nobody can say how many beds are free without phoning each ward.`,
        `**The theatre.** The operating schedule is written on a whiteboard. A last-minute change is wiped and rewritten. The team that was not standing in front of the board does not know.`,
        `**The pharmacy.** What it gave to the ward is noted on a slip. The slip does not always reach billing, and the product is not charged to the stay.`,
        `**The results.** The laboratory has finished. The result is read over the phone to a nurse, who writes it on a loose sheet.`,
        `**The invoice.** On the day of discharge, it is put together from the paper slips. The patient waits, and lines are forgotten.`,
      ], after: [
        `None of these scenes is anybody’s fault. They all come from the same gap: the information is not in the same place for everyone. That is what hospital software fixes.`,
      ] },
      { heading: 'What hospital or clinic software does: a hospital information system in twelve lines', body: [
        `Hospital software, hospital management software, clinic management software, hospital information system: these names mean the same thing. One system, shared by all the services, organised around the patient and the stay.`,
      ], list: [
        `**One patient, one file.** A single identity, a file number, no duplicate.`,
        `**Movements.** Admission, transfer from one ward to another, discharge.`,
        `**The bed map.** Free, occupied, leaving today, being cleaned.`,
        `**Outpatient appointments.** The diary, and the link with hospital stays.`,
        `**The care record.** Observations, prescriptions, the care plan, and what was done.`,
        `**Laboratory and imaging.** The request leaves from the file, the result comes back into it.`,
        `**The operating theatre.** The schedule, the rooms, the teams, the durations.`,
        `**The pharmacy and consumables.** What leaves the stock goes onto the stay.`,
        `**Billing of the stay.** Assembled from the file.`,
        `**The director’s dashboard.** One definition per figure.`,
        `**Access.** Who sees what, and a log of who opened which file.`,
        `**Continuity.** What happens during an outage, and after it.`,
      ], after: [
        `It is not practice software made bigger. A medical practice has a diary, consultations and prescriptions: that is the subject of another page, [medical practice management software](${L.cabinet}). An establishment also has beds, wards, a theatre and stays of several days, with several teams around the same patient. For a dental practice, see [the remote treatment plan and follow-up](${L.dentaire}).`,
        `**Who can build it in Algeria?** An off-the-shelf product is requested from its publisher. Software made for your establishment is requested from a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a mobile app, a web platform or an AI system; this page also points to sourced lists of companies, with no ranking.`,
        `Whether you searched for “clinic management software”, “private clinic software” or “hospital management system”, what follows details each part, starting with what holds everything else: the patient’s identity.`,
      ] },
      { heading: 'One patient, one file: identity, duplicates, the file number and the wristband', body: [
        `Everything starts with a simple rule: a patient exists only once in the system. Before creating a record, the admissions clerk searches. The software makes it compulsory, and suggests the records that look alike: the same name spelled differently, the same date of birth, the same phone number.`,
        `A duplicate is not a detail. It is a patient with part of the history in one record and the rest in another. So the software must be able to merge two records, without losing anything, with a trace of who did it and when.`,
        `Each patient receives a file number, and each stay a stay number. That number is printed on the wristband and on the labels, in plain text and as a barcode. On the ward, at the laboratory, in theatre, people read the wristband instead of typing a name again.`,
        `**Choose a moment of the stay: the wristband moves on, and the same file gains the pages each service adds.**`,
      ], visual: 'dossier', after: [
        `In this constructed example, file no. 4127 has 2 pages at admission, 6 on the ward, 8 after theatre and 10 at discharge. Each page carries the name of whoever writes it: admissions, the doctor, the nurse, the laboratory, the theatre, the pharmacy, billing.`,
        `Look at the box at the bottom. In the software, the identity is typed once. On paper, in the same constructed example, it is copied at every step, and the sheets end up in 3, 5 then 6 places. These numbers are invented for the drawing: a marker, not a measurement.`,
        `What the file must contain, and how long it is kept, is not for this page. The software is configured with the establishment’s own rules.`,
      ] },
      { heading: 'Admission, transfer, discharge: the three movements that hold everything else', body: [
        `A stay is a series of movements. The software records them one by one, with the time and the person. Everything else hangs on them: the bed, the care, the invoice.`,
      ], list: [
        `**Admission.** The clerk finds or creates the patient, opens the stay, chooses the ward and the bed, notes the doctor in charge and who pays the costs. The wristband and the labels are printed. A planned admission, for a scheduled operation, is prepared the day before.`,
        `**Transfer.** The patient changes bed or ward. One action frees the old bed, occupies the new one, and tells both teams. The file follows, since it was never anywhere else.`,
        `**Discharge.** It is prepared: discharge planned for tomorrow, documents to hand over, invoice to close. On the day, one action closes the stay, sets the bed to cleaning and opens the final invoice.`,
        `**Emergency.** A patient may arrive without papers. The software lets you open a stay with a provisional identity, to be completed later, then attached to the right record.`,
      ], after: [
        `These movements are the backbone of the system. If a discharge is not recorded, the bed stays “occupied” for everyone, and days keep being added to the stay. So they must be quick to record: a few seconds, on a workstation or a tablet, where the movement happens.`,
      ] },
      { heading: 'The bed map: knowing at any moment how many beds are free', body: [
        `The bed map is not one more screen to fill in. It is derived from the movements: an admission occupies a bed, a discharge frees it, a transfer does both.`,
        `A bed has at least four states: free, occupied, leaving today, being cleaned. Some establishments add more: reserved for a planned admission, out of service. These states are settings.`,
        `**Change the number of beds: the counters change, and the whiteboard says what it still knows at that size.**`,
      ], visual: 'lits', after: [
        `In this constructed example, an establishment with 60 beds in three wards has, at this moment, 8 beds free, 44 occupied, 5 discharges planned for the day and 3 beds being cleaned. With 120 beds in six wards, in the same constructed example: 15 free, 89 occupied, 9 planned discharges, 7 being cleaned.`,
        `With a single ward, a whiteboard is enough. As wards are added, it falls behind, then nobody looks at it any more. The software does not have to be kept up to date: it is up to date by construction.`,
        `The map answers three questions the admissions desk asks all day: where to put the admission that is arriving, which beds will be free by this evening, and which bed is waiting for cleaning. The cleaning team has its list on a phone, and marks the bed “ready” with one action.`,
        `These beds and these states are invented for the drawing: a marker, not a measurement.`,
      ] },
      { heading: 'Outpatient appointments, and the link with hospital stays', body: [
        `Many clinics also see patients for a consultation, without admitting them. So the software keeps a diary per doctor, with the appointments, the waiting room and the payment of the consultation.`,
        `What matters here is the link. The patient seen in consultation one day and admitted a few days later is the same patient, with the same file. At admission the surgeon finds what was written in consultation, and the planned admission is prepared from the appointment.`,
      ], list: [
        `**A diary with no double booking.** Two secretaries cannot give the same slot: the mechanics are described in [the same slot booked twice](${L.creneau}).`,
        `**A consultation that becomes a stay.** The request for admission leaves from the consultation: wished date, ward, planned operation.`,
        `**Follow-up after discharge.** The check-up appointment is made before leaving the establishment.`,
      ], after: [
        `The diary, the waiting room and the printed prescription of a consultation are covered in detail in [medical practice management software](${L.cabinet}). Here, one requirement is kept: one patient record for the consultation and for the hospital stay.`,
      ] },
      { heading: 'The care record: observations, prescriptions, the care plan, and what was actually done', body: [
        `This is the part the care teams use all day, so it is the part that decides whether the software is adopted. It has to be faster than paper. Otherwise, paper comes back.`,
      ], list: [
        `**Observations.** The doctor and the nurse write in the same file. Each note is dated and signed by its author. It is not erased: it is corrected by a new note.`,
        `**Prescriptions.** The doctor prescribes once, in the file. The nurse reads the prescription as it was written, without copying it onto another sheet.`,
        `**The care plan.** From the prescriptions, the software draws up the list of what is to be done, patient by patient, hour by hour.`,
        `**What was done.** The nurse ticks each task: done, by whom, at what time. A task not done stays visible, with its reason.`,
        `**Handover.** The next team opens the ward and sees what was done, what remains to be done, and what has changed since the day before.`,
      ], after: [
        `This page does not say how to treat patients, nor what a care record must contain: that belongs to the doctors and to the establishment’s rules. The software prescribes nothing. It keeps what was decided, by whom and when, and shows it to those who need to see it.`,
        `Software designed without the doctors and the nurses is software they work around. Why a medical team refuses a tool, and what changes its mind, has its own page: [when doctors refuse the software](${L.clinique}).`,
      ] },
      { heading: 'Laboratory and imaging: the request leaves from the file, the result comes back into it', body: [
        `On paper, a test request is a slip, a tube, a phone call and a printed sheet. In the software, it is a line of the file that changes state.`,
      ], list: [
        `**The request.** The doctor makes it from the patient’s file. The label on the tube carries the stay number.`,
        `**Tracking.** The ward sees where the request stands: sample taken, received at the laboratory, in progress, validated.`,
        `**The result.** Once validated by the laboratory, it appears in the file, and the requesting doctor is notified. Nobody dictates it over the phone.`,
        `**Imaging.** The request follows the same route. The report comes back into the file, with a link to the images.`,
        `**Charging.** Each request carried out is added to the stay, for the invoice.`,
      ], after: [
        `**Connections.** A laboratory analyser sends its results to the laboratory’s software; the imaging archive keeps the imaging examinations. The establishment’s software connects to them: it sends the identity and the request, and receives the result or the link to the image. What is possible depends on what each machine and each piece of software can exchange. It is checked machine by machine, before anything is promised.`,
        `How a laboratory works inside, from the tube to the validated report, is described in [medical laboratory software](${L.labo}). Connecting two pieces of software that already exist is covered in [integrating existing software](${L.api}).`,
      ] },
      { heading: 'The operating theatre schedule: room, team, equipment, planned and real duration', body: [
        `The theatre is the place that costs most when it waits. Its schedule fits on a whiteboard as long as there is one room and few changes. Beyond that, it needs a shared plan.`,
      ], list: [
        `**The request for an operation.** It leaves from the consultation or from the ward: patient, operation, surgeon, planned duration, special equipment.`,
        `**The schedule.** Each operation has a room, a time, a team. A room, a surgeon or a piece of equipment cannot be taken twice at the same time: the software refuses it.`,
        `**Changes.** An emergency shifts the schedule. Everyone concerned sees the new schedule at the same moment, on the ward and in theatre.`,
        `**Real times.** Entry into the room, start, end, exit from the room: four times, each recorded with one action.`,
        `**What was used.** The consumables and the equipment fitted are noted during the operation or just after, and go onto the stay.`,
      ], after: [
        `The planned duration and the real duration, put side by side over time, say what no whiteboard keeps: the operations that always overrun, the rooms that start late, the empty slots. These are facts to discuss with the teams, not a ranking of surgeons.`,
      ] },
      { heading: 'The pharmacy and consumables: what leaves the stock goes onto the stay', body: [
        `The pharmacy of an establishment has two problems at once: a stock to keep (quantities, batches, expiry dates) and a charge to make (this product, for which patient).`,
      ], list: [
        `**The central stock and the ward stocks.** Each issue from the pharmacy to a ward is a movement, with the quantity and the batch.`,
        `**Dispensing to the patient.** What is given to a patient is attached to the stay, at the moment it is given.`,
        `**Theatre consumables.** They are noted per operation, so per stay.`,
        `**Alerts.** Low stock, a batch nearing its date: the pharmacy is warned before it runs out.`,
        `**Stocktaking.** The gap between what the software says and what is on the shelf is measured ward by ward.`,
      ], after: [
        `The point that matters to the director: without this link, the pharmacy is a cost nobody can allocate, and part of what is consumed is never invoiced. With it, every product has a destination.`,
        `Keeping a stock right rests on a ledger of movements that is never erased: [wrong stock in the application](${L.stock}). What the pharmacy is allowed to dispense, and how, is a matter for its own rules, outside this page.`,
      ] },
      { heading: 'Billing of the stay: assembled from the file, not from paper slips', body: [
        `The invoice of a stay adds up things that come from everywhere: the days, the acts, the theatre time, the consumables, the laboratory, the imaging. On paper, each one arrives on a slip. In the software, each one is already in the file.`,
        `**Switch on what is charged to the stay automatically: the line reaches the invoice by itself, or stays on a paper slip.**`,
      ], visual: 'facture', after: [
        `In this constructed example, the stay is worth 164 units, with no currency. With three sources charged automatically (the days, the acts and the theatre), 125 units reach the invoice. The other 39, those of the pharmacy, the laboratory and the imaging, depend on paper slips to be tracked down on the day of discharge. These units are invented for the drawing.`,
        `**Tariffs and agreements are settings.** The establishment enters its own tariffs, and the agreements it has with paying organisations: who covers what, and what is left to the patient. The software applies what was entered; it contains no tariff of its own. What those agreements must provide is outside this page.`,
        `**The invoice is followed during the stay.** The administration sees at any time what the stay already adds up to, and prepares the discharge the day before.`,
        `**Checks before closing.** A theatre session with no consumable at all, a day with no bed, an act with no author: the software flags them before discharge, not long afterwards.`,
        `**Accounting.** Invoices and payments go to the accounting software through an export or a connection. Accounting itself stays in its own tool, and is not the subject of this page.`,
      ] },
      { heading: 'The director’s dashboard: one definition per figure', body: [
        `The director does not need dozens of figures. A few are enough, if they are right, in the morning.`,
      ], list: [
        `**Occupancy.** Beds occupied out of beds open, by ward, today and over the period.`,
        `**Length of stay.** From admission to discharge, by ward and by type of stay.`,
        `**Theatre use.** The time the rooms are occupied out of the time they are open, and late starts.`,
        `**Unbilled items.** Stays closed without an invoice, and items recorded that are on no invoice.`,
        `**Planned discharges.** Today and tomorrow, to prepare the admissions.`,
      ], after: [
        `Each figure has one definition, written down. Does “occupancy” count the beds being cleaned? Does a patient discharged at noon count for the day? Until that is written, two people get two different figures out of the same system, and nobody believes the figure any more.`,
        `This page gives no target value: it depends on the establishment. How to build figures that stay right is described in [the manager’s real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'Who sees what, and the log of who opened which file', body: [
        `A medical file is not a customer record. Not everybody should see everything, and the establishment must be able to say who looked at what.`,
      ], list: [
        `**Roles.** Admissions clerk, nurse, doctor, pharmacist, laboratory technician, billing clerk, management: each sees what the job needs.`,
        `**A scope.** A nurse sees the patients of the ward. A doctor sees his or her patients and those referred.`,
        `**Exceptional access.** When needed, a member of the care team can open a file outside that scope, by giving a reason. The opening is logged and reviewed.`,
        `**A log.** Every opening, every change, every printout is recorded: who, when, which file. The log cannot be modified.`,
        `**Personal accounts.** No shared password at the nurses’ station: otherwise the log says nothing.`,
      ], after: [
        `Which roles to create, and who is entitled to what: the establishment decides, according to its own rules. The software applies the decision and keeps the trace. What the rules in force require for health data is a legal question, outside this page.`,
        `How roles and the log work is detailed in [roles, rights and the audit log](${L.droits}).`,
      ] },
      { heading: 'Network or power outage: degraded mode on the ward, then catching up', body: [
        `A care establishment does not stop when the network goes down. The question is not whether an outage will happen, but what each ward does while it lasts.`,
      ], list: [
        `**Before.** The workstations and tablets on the wards keep locally what the team needs for the coming hours: the list of patients, the current prescriptions, the care plan.`,
        `**During.** The team goes on reading, and recording what is done. The entries wait in the device. If everything is off, a short paper procedure, prepared in advance, takes over: one sheet per patient, printed every day or on demand.`,
        `**After.** The waiting entries go to the server, in order. What was noted on paper is typed in by a designated person, with the real time. Two entries that contradict each other are shown to somebody, not settled in silence.`,
        `**Equipment.** Battery backup for the server and the network, a second internet link if the system is hosted elsewhere, and an outage test done on purpose, on a quiet day.`,
      ], after: [
        `Degraded mode is decided ward by ward, with those who work there, and written down before going live. How an application keeps working without network is described in [the offline application and synchronisation](${L.horsligne}). Backups and the restore test have their page: [if the server dies tomorrow](${L.sauvegarde}).`,
      ] },
      { heading: 'Where AI helps, and where it must not decide', body: [
        `AI has a place in a care establishment, provided it is kept in that place: it prepares, a doctor validates.`,
      ], list: [
        `**Dictation.** The doctor dictates the report; the text appears, the doctor reads it again, corrects it and signs it. The gain is typing time.`,
        `**A summary of a long file.** Before a consultation or a handover, AI proposes a summary of what is already written, with a pointer to each original note. The doctor checks before relying on it.`,
        `**Search.** Finding, in years of files, a note, a report, a scanned document.`,
        `**Administrative work.** Preparing a discharge letter from the file, spotting a billing line that is missing.`,
      ], after: [
        `**What it must not do:** make a diagnosis, choose a treatment, change a prescription, validate a result, or write in the file without a member of the care team having read and signed. A text produced by AI stays marked as such until it is validated.`,
        `**Where the data runs.** A medical file sent to an online service leaves the establishment. The other route is a private language model, installed on the clinic’s own servers: [deploying an AI model on your own servers](${L.llm}). For sensitive data, Symloop deploys a private language model, on your servers or in Europe: see [the artificial intelligence page](${L.ai}).`,
      ] },
      { heading: 'Where the software runs: on the clinic’s own servers, or in a private setup', body: [
        `There are three setups. None is right for everybody.`,
      ], list: [
        `**On site.** The servers are in the establishment. The data does not leave, and the system works even without internet. In return, it takes a room, backed-up power, backups and somebody who looks after it.`,
        `**In a data centre, privately.** The servers are rented or housed at a provider, for you alone. The hardware is no longer your concern, but everything depends on the network link: a second one is needed.`,
        `**A mixed setup.** The main system on site, an encrypted copy and the backups elsewhere.`,
      ], after: [
        `In all three cases, four questions are put in writing: who has access to the servers, where the backups are, how long it takes to restart after a failure, and when the restore was last tested.`,
        `Where health data may be hosted is a regulatory question, outside this page: put it to your adviser before choosing. For the technical side: [a company server, in a cupboard or in a data centre](${L.datacenter}) and [hosting in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'Going live, ward by ward, and taking over existing data', body: [
        `An establishment does not switch over in one day. It cannot close for the installation, and a team that discovers a tool one morning, with patients in the beds, will reject it. Here is an order that holds.`,
      ], preOrdered: [
        `**Identities and admissions first.** This is the base: without a single patient record and without movements, nothing else holds.`,
        `**The bed map.** It comes almost by itself with the movements, and it is useful from the first day.`,
        `**A pilot ward for the care record.** A willing ward, a doctor and a head nurse who believe in it, and corrections every week.`,
        `**Laboratory and imaging.** Requests and results, then the connections to the machines.`,
        `**Theatre and pharmacy.** The schedule, then the consumables charged.`,
        `**Billing.** It is designed at the start, with the rest, and goes live when the sources are connected.`,
        `**The other wards, one by one.** With what the pilot ward has learned.`,
      ], after: [
        `**Taking over data.** There is almost always something in place: an Excel file of patients, an old admissions program, registers. Identities are taken over first, cleaned and without duplicates, then the stays in progress on the day of the switch. Old paper files are not typed in again: they are scanned on demand, when the patient comes back. The method is described in [moving your data out of Excel or an old program](${L.reprise}).`,
        `**Paper stops on a date.** For each ward, a date is announced after which paper is no longer the reference. Without that date, the two live side by side, and paper wins.`,
      ] },
      { heading: 'Off-the-shelf hospital software or a custom build: how to decide', body: [
        `There are ready-made hospital software products, and it is possible to have one built. This page names none: we cannot verify them for you. Here is how to decide.`,
      ], list: [
        `**An off-the-shelf product suits the core** when your establishment works the way it expects: its admissions, its care record, its billing. A product already in service elsewhere has met cases you have not had yet.`,
        `**It suits less well** when you have to work around it every day: a language missing on some workstations, billing that does not know your agreements, screens designed for another country, connections that are impossible with your machines.`,
        `**Custom work is justified for what is specific to you:** a particular pathway, a portal for patients or for referring doctors, a management dashboard, a link between programs that do not talk to each other.`,
        `**The most frequent case is a mix:** a product for the core and custom work for what is specific, or a custom layer placed on top of what exists.`,
        `**A fully custom system** is a long project, to be carried out in stages. It is justified when no product fits, or when the establishment wants to own its tool.`,
      ], after: [
        `Before choosing, have a complete stay run in front of you, with your real rules: an admission, a transfer, a test request, a theatre session, a discharge, an invoice with an agreement. What the product cannot do is the list of your specific needs.`,
        `Also ask who owns the data, in what format it is handed back, and what happens if the publisher stops the product. The question is covered in full here: [custom or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: seven mistakes', body: [
        `Hospital software projects that fail look alike. Here is what comes back.`,
      ], list: [
        `**Double entry kept “for safety”.** Paper carries on beside the software. The teams do the work twice, then drop one of the two, and it is the software.`,
        `**Doctors left out of the design.** The screens are designed by administration and IT. On the day it goes live, they do not match a real ward round.`,
        `**Billing designed last.** The sources are not charged to the stay, and the invoice is still put together by hand. The director does not see what the project brought.`,
        `**Everything going live on the same day.** Every ward has its problems at the same time, and nobody can help anybody.`,
        `**Duplicates from the start.** Searching before creating is not compulsory. A few months later, the same patient has several records.`,
        `**Shared accounts.** A password stuck on the screen at the nurses’ station. The log no longer knows who did what.`,
        `**No outage test.** Degraded mode exists on paper. The first real outage shows that nobody knows where the sheets are.`,
      ], after: [
        `None of these mistakes is technical. They are decided before the first line of code, in the scope and in the calendar.`,
      ] },
      { heading: 'The best hospital and clinic software and the best companies to build one: how to judge', body: [
        `Which is the best hospital or clinic software in Algeria, and which is the best company to build one? We rank nobody here, and we name no product: the answer depends on your wards, your rules and what you already have. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Medical, dental and clinic software in Algeria](${L.listMed}): a sourced list of medical software.`,
        `[Pharmacy software in Algeria](${L.listPharma}): a sourced list of pharmacy software.`,
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[IT companies in Algeria](${L.listIt}): to get a picture of the country’s software companies.`,
        `[Top IT companies in Algeria](${L.listTop}): a selection whose criteria are published.`,
        `[AI companies in Algeria](${L.listIa}): for dictation, summaries and search.`,
      ], after: [
        `To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the software prevent the same patient from being created twice?** And can it merge two records without losing anything?`,
        `**Does a transfer free the old bed and occupy the new one in one action?** Have it done in front of you.`,
        `**Who, in your care teams, has tried the care record?** A screen approved by IT alone proves nothing.`,
        `**Does the laboratory result come back into the file?** And with which machines has the connection already been made?`,
        `**Does what leaves the pharmacy and the theatre go onto the stay without retyping?** Follow one product, from the shelf to the invoice.`,
        `**Can your tariffs and agreements be entered without development?** Ask to create one.`,
        `**What does a ward do during an outage?** Ask to see it, with the cable unplugged.`,
        `**Can you find out who opened a given file?** Ask for the log of one file.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your clinic or hospital software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The wards, the screens, the connections, the hosting and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If an off-the-shelf hospital product already covers your need, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of beds and wards, the software already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is hospital software, or a hospital information system?', a: `It is one system, shared by all the services of a hospital or a clinic, that keeps what happens to a patient between admission and discharge: identity, bed, care, examinations, the operating theatre, what was consumed and the invoice of the stay. It is also called hospital management software or clinic management software. Each piece of information is typed once, and read by the services that need it.` },
        { q: 'What is the difference between hospital software, clinic software and medical practice software?', a: `Practice software keeps a diary, consultations, prescriptions and the day’s takings. Hospital or clinic software adds everything that comes with beds: admissions, transfers and discharges, the bed map, a care record kept by several teams, the operating theatre, the pharmacy and the billing of a stay of several days. Between a hospital and a clinic, the software is of the same kind; what changes is the size, the wards and the billing rules, which are settings.` },
        { q: 'How does the software avoid duplicate patients?', a: `By making people search before they create. When the admissions clerk types a name, the software suggests the records that look alike: the same name spelled differently, the same date of birth, the same phone number. If a duplicate exists all the same, two records are merged without losing anything, with a trace of who did it. The file number, printed on the wristband and the labels, then avoids typing the identity again in each service.` },
        { q: 'How do you know at any moment how many beds are free?', a: `Through the bed map, which is derived from the movements: an admission occupies a bed, a discharge frees it, a transfer does both. Each bed has a state: free, occupied, leaving today, being cleaned. The admissions desk sees the total per ward without phoning anybody. In the constructed example on this page, a fictional establishment with 60 beds has 8 beds free and 5 discharges planned for the day.` },
        { q: 'What does an establishment’s electronic patient file contain?', a: `In the software described here: the identity and the file number, the stays and their movements, the observations, the prescriptions, the care plan with what was done, by whom and at what time, the requests to the laboratory and to imaging with their results, the theatre session, what was consumed, the reports and the invoice. What a medical record must contain and how long it is kept is not for this page: the software is configured with the establishment’s own rules.` },
        { q: 'How do laboratory and imaging results reach the file?', a: `The doctor makes the request from the file. The label on the tube or the examination carries the stay number. When the laboratory validates the result, it appears in the file and the requesting doctor is notified; for imaging, the report comes back with a link to the images. If the laboratory has its analysers and its own software, a connection is built between the two. What is possible is checked machine by machine.` },
        { q: 'How does the software handle the operating theatre schedule?', a: `Each operation has a room, a time, a team, a planned duration and the special equipment it needs. The software refuses to let a room, a surgeon or a piece of equipment be taken twice at the same time. A change is seen by everyone at the same moment. Real times are recorded with one action, and the consumables used go onto the stay. The planned duration and the real duration are then compared, room by room.` },
        { q: 'How is the invoice of a stay drawn up?', a: `It is assembled from the file: the days come from the movements, the acts from the care record, the theatre time from the theatre schedule, the consumables from the pharmacy, the examinations from the laboratory and imaging. The establishment enters its own tariffs and the agreements it has with paying organisations; the software applies them. In the constructed example on this page, in units with no currency, three sources charged automatically give 125 units out of 164, and the other 39 depend on paper slips.` },
        { q: 'What happens during a network or power outage?', a: `Each ward has a degraded mode, decided in advance. The workstations and tablets keep locally the list of patients, the current prescriptions and the care plan; the team goes on reading and recording, and the entries go to the server when the network comes back. If everything is off, a short paper procedure takes over, then a designated person types in what was noted. An outage test is done on purpose, on a quiet day.` },
        { q: 'Can AI be used in hospital software?', a: `Yes, to prepare, not to decide. It is used for dictating a report, for summarising a long file with a pointer to each original note, for searching the files and for administrative tasks. A doctor reads and validates everything it produces. It must not make a diagnosis, choose a treatment or change a prescription. So that files do not leave the establishment, a private language model can be installed on its own servers.` },
        { q: 'Should you take off-the-shelf hospital software or a custom build?', a: `Most often, a mix. An off-the-shelf product suits the core when the establishment works the way it expects. Custom work is justified for what is specific to you: a particular pathway, a portal, a dashboard, a link between programs that do not talk to each other, or a layer placed on top of what exists. Before choosing, have a complete stay run with your real rules: what the product cannot do is the list of your specific needs.` },
        { q: 'Who can build hospital or clinic software in Algeria, and how much does it cost?', a: `An off-the-shelf product is requested from its publisher. Software made for your establishment is requested from a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app, a web platform or an AI system. This page gives no price: it depends on the number of wards, the connections to build and the hosting, and it is written down before signing, beside the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Seven scenes, one gap: the information is not in the same place for everyone.' },
      { after: 4, text: 'The bed map does not have to be kept up to date: it is up to date by construction.' },
    ],
    cta: { eyebrow: 'Your clinic or hospital software', title: 'Let’s talk about your wards, your beds and your stays', body: 'Send three lines: the number of beds and wards, the software already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.cabinet, kind: 'Medical practice', name: 'Medical practice management software: diary, patient file, prescriptions' },
      { href: L.clinique, kind: 'Adoption', name: 'Digitising a clinic: when doctors refuse the software' },
      { href: L.labo, kind: 'Laboratory', name: 'Medical laboratory software: tubes, analysers, validation, report' },
      { href: L.dentaire, kind: 'Dental practice', name: 'Dental practice: remote treatment plan, quotes, X-rays, follow-up' },
      { href: L.tableau, kind: 'Dashboard', name: 'Real-time dashboard: one definition per figure' },
      { href: L.droits, kind: 'Access', name: 'Roles, rights and the audit log: who sees what' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline application and synchronisation' },
      { href: L.llm, kind: 'Private AI', name: 'Deploying an AI model on your own servers' },
      { href: L.choisir, kind: 'Custom software', name: 'Custom or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your clinic or hospital software' },
    ] },
  },

  ar: {
    kind: `برنامج المستشفى · المصحّة · ملف المريض، الأسرّة، قاعة العمليات · الجزائر · ${I(2027)}`, title: 'برنامج المستشفى والمصحّة في الجزائر (2027): ملف المريض، والقبول، والأسرّة، وقاعة العمليات، وفوترة الإقامات، وكيف يُبنى',
    dek: 'برنامج المستشفى والمصحّة في الجزائر: ماذا يفعل نظام المعلومات الاستشفائي حين يتمّ القبول على استمارة ورقية، ويتوزّع ملف المريض بين عدة مصالح، ولا يعرف أحد كم سريراً شاغراً، وتُجمَع الفاتورة عند الخروج من وصولات ورقية. مريض واحد وملف واحد؛ القبول والتحويل والخروج؛ مخطط الأسرّة؛ الفحوص الخارجية؛ ملف العلاج؛ المخبر والتصوير؛ برنامج قاعة العمليات؛ الصيدلية؛ فوترة الإقامة؛ لوحة قيادة المدير؛ الصلاحيات والسجلّ؛ الانقطاعات؛ الذكاء الاصطناعي؛ الاستضافة؛ التشغيل مصلحة بمصلحة؛ برنامج جاهز أم على المقاس، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج المستشفى', 'نظام المعلومات الاستشفائي', 'برنامج تسيير المستشفى', 'برنامج تسيير المصحّة', 'برنامج تسيير العيادة الخاصة', 'ملف المريض الإلكتروني', 'تسيير الأسرّة', 'برنامج قاعة العمليات'],
    intro: [
      `**برنامج المستشفى: برنامج المستشفى أو المصحّة، ويُسمّى أيضاً نظام المعلومات الاستشفائي، يحفظ في نظام واحد كل ما يحدث للمريض بين قبوله وخروجه: هويته، وسريره، وعلاجاته، وفحوصه، ومروره بقاعة العمليات، وما استهلكه، وفاتورة إقامته.** كل معلومة تُدخَل فيه مرة واحدة، ويُدخلها من يعرفها. وباقي المصالح تقرؤها بدل أن تنسخها.`,
      `هذه الصفحة موجّهة إلى مدير أو مالك مصحّة خاصة أو مستشفى في الجزائر، وإلى مسؤوليه الإداريين ومسؤولي المعلوماتية عنده. وهي تجيب من يبحث عن «برنامج المستشفى» أو «نظام المعلومات الاستشفائي» أو «برنامج تسيير المصحّة» أو «برنامج تسيير العيادة الخاصة» أو ${I('« logiciel hôpital »')}، ويريد أن يعرف ماذا يفعل برنامج كهذا وكيف يُبنى.`,
      `**وهي لا تقدّم أي نصيحة طبية. ولا تقول ما الذي يطلبه القانون أو أي سلطة من مصحّة أو مستشفى أو ملف طبي: المسائل التنظيمية والقانونية خارج هذه الصفحة، والبرنامج يُضبط بقواعد المؤسسة نفسها. ولا تسمّي أي منتَج ولا أي مؤسسة، ولا تعطي أي سعر، ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'صباح في مصحّة تعمل بالورق: سبعة مشاهد', body: [
        `هذه مصحّة مركّبة للمثال: أسرّة موزّعة على بضع مصالح، وقاعة عمليات، ومخبر، وصيدلية، ومكتب دخول. كل ما فيها مخترَع، حتى الساعات والأعداد: هي مثال مركّب. ومن يدير مؤسسة سيعرف فيها صباحه.`,
      ], list: [
        `**القبول.** يملأ المريض استمارة ورقية في مكتب الدخول. ثم تُعاد كتابة هويته في المصلحة، ثم في المخبر، ثم في الفوترة. ومع كل نسخ، قد يتغيّر حرف من الاسم أو رقم من تاريخ الميلاد.`,
        `**الملف.** هو في ثلاث قطع: حافظة المصلحة، وملاحظات الجرّاح، وأوراق المخبر المطبوعة. ولقراءته كله، يجب الذهاب إلى ثلاثة أماكن.`,
        `**الأسرّة.** في العاشرة صباحاً، يصل مريض للقبول. ولا يستطيع أحد أن يقول كم سريراً شاغراً دون الاتصال بكل مصلحة.`,
        `**قاعة العمليات.** برنامج العمليات مكتوب على سبّورة بيضاء. وتغيير اللحظة الأخيرة يُمسح ويُعاد كتابته. والفريق الذي لم يكن أمام السبّورة لا يعلم به.`,
        `**الصيدلية.** ما أعطته للمصلحة مدوَّن في وصل. والوصل لا يصل دائماً إلى الفوترة، فلا يُحمَّل المنتَج على الإقامة.`,
        `**النتائج.** انتهى المخبر. تُقرأ النتيجة في الهاتف لممرّضة، فتكتبها على ورقة منفردة.`,
        `**الفاتورة.** يوم الخروج، تُجمَع من الوصولات الورقية. ينتظر المريض، وتُنسى أسطر.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه خطأ شخص. كلها تأتي من نقص واحد: المعلومة ليست في المكان نفسه للجميع. وهذا ما يعالجه برنامج المستشفى.`,
      ] },
      { heading: 'ماذا يفعل برنامج المستشفى أو المصحّة: نظام المعلومات الاستشفائي في اثني عشر سطراً', body: [
        `برنامج المستشفى، وبرنامج تسيير المستشفى، وبرنامج تسيير المصحّة، ونظام المعلومات الاستشفائي: هذه الأسماء تعني الشيء نفسه. نظام واحد، تتقاسمه كل المصالح، ومنظَّم حول المريض وإقامته.`,
      ], list: [
        `**مريض واحد، وملف واحد.** هوية واحدة، ورقم ملف، ولا تكرار.`,
        `**الحركات.** القبول، والتحويل من مصلحة إلى أخرى، والخروج.`,
        `**مخطط الأسرّة.** شاغر، مشغول، خروج مقرَّر، قيد التنظيف.`,
        `**الفحوص الخارجية.** المواعيد، والربط بالاستشفاء.`,
        `**ملف العلاج.** الملاحظات، والوصفات، ومخطط العلاجات، وما أُنجز منها.`,
        `**المخبر والتصوير.** الطلب ينطلق من الملف، والنتيجة تعود إليه.`,
        `**قاعة العمليات.** البرنامج، والقاعات، والفرق، والمُدد.`,
        `**الصيدلية والمستهلكات.** ما يخرج من المخزون يُحمَّل على الإقامة.`,
        `**فوترة الإقامة.** تُجمَع من الملف.`,
        `**لوحة قيادة المدير.** تعريف واحد لكل رقم.`,
        `**الصلاحيات.** من يرى ماذا، وسجلّ يحفظ من فتح أي ملف.`,
        `**الاستمرارية.** ما يحدث أثناء الانقطاع، وبعده.`,
      ], after: [
        `وهو ليس برنامج عيادة مكبَّراً. للعيادة الطبية مواعيد وفحوص ووصفات: وذلك موضوع صفحة أخرى، [برنامج تسيير العيادة الطبية](${L.cabinet}). أما المؤسسة ففيها زيادة على ذلك أسرّة، ومصالح، وقاعة عمليات، وإقامات تدوم عدة أيام، مع عدة فرق حول المريض نفسه. ولعيادة الأسنان، انظروا [مخطط العلاج والمتابعة عن بعد](${L.dentaire}).`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمؤسستكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي؛ وهذه الصفحة تحيل أيضاً إلى قوائم شركات موثَّقة المصادر، دون ترتيب.`,
        `وسواء بحثتم عن «برنامج تسيير المصحّة» أو «برنامج تسيير العيادة الخاصة» أو «نظام تسيير المستشفى»، فما يلي يفصّل كل جزء، بدءاً بما يمسك كل الباقي: هوية المريض.`,
      ] },
      { heading: 'مريض واحد، وملف واحد: الهوية، والتكرار، ورقم الملف، والسوار', body: [
        `كل شيء يبدأ بقاعدة بسيطة: المريض لا يوجد في النظام إلا مرة واحدة. قبل إنشاء بطاقة، يبحث عون القبول. والبرنامج يُلزمه بذلك، ويقترح عليه البطاقات المتشابهة: الاسم نفسه مكتوباً بشكل آخر، وتاريخ الميلاد نفسه، والهاتف نفسه.`,
        `والتكرار ليس تفصيلاً. هو مريض جزء من تاريخه في بطاقة، والباقي في بطاقة أخرى. لذلك يجب أن يعرف البرنامج كيف يدمج بطاقتين، دون ضياع شيء، مع أثر يحفظ من فعل ذلك ومتى.`,
        `يحصل كل مريض على رقم ملف، وكل إقامة على رقم إقامة. ويُطبع هذا الرقم على السوار وعلى الملصقات، مكتوباً وفي شكل رمز شريطي. وفي المصلحة، وفي المخبر، وفي قاعة العمليات، يُقرأ السوار بدل إعادة كتابة اسم.`,
        `**اختاروا لحظة من الإقامة: يتقدّم السوار، ويكسب الملف نفسه الصفحات التي تضيفها كل مصلحة.**`,
      ], visual: 'dossier', after: [
        `في هذا المثال المركّب، في الملف رقم ${I(4127)} صفحتان عند القبول، و${I(6)} في المصلحة، و${I(8)} بعد قاعة العمليات، و${I(10)} عند الخروج. وكل صفحة تحمل اسم من يكتبها: القبول، والطبيب، والممرّض، والمخبر، وقاعة العمليات، والصيدلية، والفوترة.`,
        `انظروا إلى الإطار في الأسفل. في البرنامج، تُدخَل الهوية مرة واحدة. وعلى الورق، في المثال المركّب نفسه، تُنسخ عند كل مرحلة، وتصير الأوراق في ${I(3)} ثم ${I(5)} ثم ${I(6)} أماكن. هذه الأعداد مخترَعة للرسم: هي علامة، لا قياس.`,
        `أما ما يجب أن يتضمّنه الملف، وكم يُحفظ، فليس من موضوع هذه الصفحة. البرنامج يُضبط بقواعد المؤسسة.`,
      ] },
      { heading: 'القبول، والتحويل، والخروج: الحركات الثلاث التي تمسك كل الباقي', body: [
        `الإقامة سلسلة من الحركات. والبرنامج يسجّلها واحدة واحدة، مع الساعة والشخص. وكل الباقي معلَّق بها: السرير، والعلاجات، والفاتورة.`,
      ], list: [
        `**القبول.** يجد العون المريض أو ينشئه، ويفتح الإقامة، ويختار المصلحة والسرير، ويدوّن الطبيب المسؤول ومن يتكفّل بالمصاريف. ويُطبع السوار والملصقات. والقبول المقرَّر، لعملية مبرمجة، يُحضَّر في اليوم السابق.`,
        `**التحويل.** يغيّر المريض سريره أو مصلحته. حركة واحدة تحرّر السرير القديم، وتشغل الجديد، وتُعلم الفريقين. والملف يتبعه، لأنه لم يكن يوماً في مكان آخر.`,
        `**الخروج.** يُحضَّر: خروج مقرَّر غداً، ووثائق تُسلَّم، وفاتورة تُغلق. وفي اليوم نفسه، حركة واحدة تغلق الإقامة، وتضع السرير قيد التنظيف، وتفتح الفاتورة النهائية.`,
        `**الاستعجال.** قد يصل مريض بلا وثائق. فيسمح البرنامج بفتح إقامة بهوية مؤقتة، تُكمَل لاحقاً، ثم تُربط بالبطاقة الصحيحة.`,
      ], after: [
        `هذه الحركات هي عمود النظام. فإذا لم يُسجَّل خروج، بقي السرير «مشغولاً» عند الجميع، وبقيت الأيام تُضاف إلى الإقامة. لذلك يجب أن يكون تسجيلها سريعاً: بضع ثوانٍ، على حاسوب أو لوحة، في المكان الذي تقع فيه الحركة.`,
      ] },
      { heading: 'مخطط الأسرّة: معرفة عدد الأسرّة الشاغرة في أي لحظة', body: [
        `مخطط الأسرّة ليس شاشة إضافية تُملأ. هو يُستنتَج من الحركات: القبول يشغل سريراً، والخروج يحرّره، والتحويل يفعل الأمرين.`,
        `وللسرير أربع حالات على الأقل: شاغر، مشغول، خروج مقرَّر اليوم، قيد التنظيف. وبعض المؤسسات تضيف حالات: محجوز لقبول مبرمج، خارج الخدمة. وهذه الحالات تُضبط.`,
        `**غيّروا عدد الأسرّة: تتغيّر العدّادات، وتقول السبّورة البيضاء ما تزال تعرفه عند هذا الحجم.**`,
      ], visual: 'lits', after: [
        `في هذا المثال المركّب، مؤسسة فيها ${I(60)} سريراً في ثلاث مصالح، عندها في هذه اللحظة ${I(8)} أسرّة شاغرة، و${I(44)} مشغولاً، و${I(5)} حالات خروج مقرَّرة خلال اليوم، و${I(3)} أسرّة قيد التنظيف. ومع ${I(120)} سريراً في ست مصالح، في المثال المركّب نفسه: ${I(15)} شاغراً، و${I(89)} مشغولاً، و${I(9)} حالات خروج مقرَّرة، و${I(7)} قيد التنظيف.`,
        `مع مصلحة واحدة، تكفي سبّورة بيضاء. وكلما زادت المصالح، تأخّرت السبّورة، ثم لم يعد أحد ينظر إليها. أما البرنامج فلا يحتاج إلى من يحدّثه: هو محدَّث بطبيعة بنائه.`,
        `ويجيب المخطط عن ثلاثة أسئلة يطرحها مكتب الدخول طوال اليوم: أين نضع المريض الذي وصل، وأي الأسرّة تتحرّر قبل المساء، وأي سرير ينتظر التنظيف. ولفريق التنظيف قائمته على الهاتف، ويؤشّر على السرير «جاهز» بحركة واحدة.`,
        `هذه الأسرّة وهذه الحالات مخترَعة للرسم: هي علامة، لا قياس.`,
      ] },
      { heading: 'الفحوص الخارجية، والربط بالاستشفاء', body: [
        `كثير من المصحّات تستقبل أيضاً مرضى للفحص، دون إقامة. لذلك يمسك البرنامج جدول مواعيد لكل طبيب، مع المواعيد، وقاعة الانتظار، وتحصيل ثمن الفحص.`,
        `والمهم هنا هو الربط. المريض الذي فُحص في يوم ثم أُدخل بعد أيام هو المريض نفسه، بالملف نفسه. فيجد الجرّاح عند القبول ما كتبه في الفحص، ويُحضَّر القبول المبرمج انطلاقاً من الموعد.`,
      ], list: [
        `**جدول مواعيد بلا حجز مزدوج.** لا تستطيع سكرتيرتان إعطاء الموعد نفسه: والآلية مشروحة في [الموعد نفسه المحجوز مرتين](${L.creneau}).`,
        `**فحص يتحوّل إلى إقامة.** طلب الاستشفاء ينطلق من الفحص: التاريخ المرغوب، والمصلحة، والعملية المقرَّرة.`,
        `**متابعة بعد الخروج.** موعد المراقبة يُؤخذ قبل مغادرة المؤسسة.`,
      ], after: [
        `جدول المواعيد، وقاعة الانتظار، والوصفة المطبوعة في الفحص مفصَّلة في [برنامج تسيير العيادة الطبية](${L.cabinet}). وهنا نحتفظ بشرط واحد: بطاقة مريض واحدة للفحص وللاستشفاء.`,
      ] },
      { heading: 'ملف العلاج: الملاحظات، والوصفات، ومخطط العلاجات، وما أُنجز فعلاً', body: [
        `هذا هو الجزء الذي يستعمله الطاقم الطبي وشبه الطبي طوال اليوم، فهو الذي يقرّر هل يُقبَل البرنامج. يجب أن يكون أسرع من الورق. وإلا عاد الورق.`,
      ], list: [
        `**الملاحظات.** الطبيب والممرّض يكتبان في الملف نفسه. وكل ملاحظة مؤرَّخة وموقَّعة باسم كاتبها. ولا تُمحى: تُصحَّح بملاحظة جديدة.`,
        `**الوصفات.** يكتب الطبيب وصفته مرة واحدة، في الملف. ويقرؤها الممرّض كما كُتبت، دون نسخها على ورقة أخرى.`,
        `**مخطط العلاجات.** انطلاقاً من الوصفات، يُعدّ البرنامج قائمة ما يجب إنجازه، مريضاً بمريض، وساعة بساعة.`,
        `**ما أُنجز.** يؤشّر الممرّض على كل علاج: أُنجز، ومن أنجزه، وفي أي ساعة. والعلاج غير المنجَز يبقى ظاهراً، مع سببه.`,
        `**تسليم المناوبة.** يفتح الفريق الموالي المصلحة فيرى ما أُنجز، وما بقي، وما تغيّر منذ الأمس.`,
      ], after: [
        `هذه الصفحة لا تقول كيف يُعالَج المريض، ولا ما يجب أن يتضمّنه ملف العلاج: ذلك شأن الأطباء وقواعد المؤسسة. والبرنامج لا يصف شيئاً. هو يحفظ ما تقرَّر، ومن قرّره ومتى، ويُظهره لمن يجب أن يراه.`,
        `والبرنامج الذي يُصمَّم دون الأطباء والممرّضين برنامج يتجاوزونه. ولماذا يرفض فريق طبي أداة، وما الذي يغيّر رأيه، موضوع له صفحته: [حين يرفض الأطباء البرنامج](${L.clinique}).`,
      ] },
      { heading: 'المخبر والتصوير: الطلب ينطلق من الملف، والنتيجة تعود إليه', body: [
        `على الورق، طلب التحليل وصل، وأنبوب، ومكالمة هاتفية، وورقة مطبوعة. وفي البرنامج، هو سطر في الملف تتغيّر حالته.`,
      ], list: [
        `**الطلب.** يحرّره الطبيب من ملف المريض. وملصق الأنبوب يحمل رقم الإقامة.`,
        `**المتابعة.** ترى المصلحة أين وصل الطلب: أُخذت العيّنة، استُلمت في المخبر، قيد الإنجاز، مصادَق عليها.`,
        `**النتيجة.** بعد أن يصادق عليها المخبر، تظهر في الملف، ويُعلَم الطبيب صاحب الطلب. ولا يمليها أحد في الهاتف.`,
        `**التصوير.** يسلك الطلب الطريق نفسه. ويعود التقرير إلى الملف، مع رابط إلى الصور.`,
        `**التحميل.** كل طلب منجَز يُضاف إلى الإقامة، من أجل الفاتورة.`,
      ], after: [
        `**الربط بالأجهزة.** جهاز التحليل الآلي يرسل نتائجه إلى برنامج المخبر؛ وأرشيف الصور يحفظ فحوص التصوير. وبرنامج المؤسسة يرتبط بهما: يرسل الهوية والطلب، ويستقبل النتيجة أو الرابط إلى الصورة. وما هو ممكن يتوقف على ما يستطيع كل جهاز وكل برنامج تبادله. ويُتحقَّق من ذلك جهازاً بجهاز، قبل الوعد بأي شيء.`,
        `وطريقة عمل المخبر من الداخل، من الأنبوب إلى التقرير المصادَق عليه، مشروحة في [برنامج مخبر التحاليل الطبية](${L.labo}). وربط برنامجين موجودين مشروح في [الربط ببرنامج موجود](${L.api}).`,
      ] },
      { heading: 'برنامج قاعة العمليات: القاعة، والفريق، والعتاد، والمدة المقرَّرة والمدة الفعلية', body: [
        `قاعة العمليات هي المكان الذي يكلّف أكثر حين ينتظر. وبرنامجها يسعه سبّورة بيضاء ما دامت هناك قاعة واحدة وتغييرات قليلة. وبعد ذلك، يحتاج إلى مخطط مشترك.`,
      ], list: [
        `**طلب العملية.** ينطلق من الفحص أو من المصلحة: المريض، والعملية، والجرّاح، والمدة المقرَّرة، والعتاد الخاص.`,
        `**البرنامج.** لكل عملية قاعة، وساعة، وفريق. ولا يمكن أخذ قاعة أو جرّاح أو تجهيز مرتين في الساعة نفسها: البرنامج يرفض ذلك.`,
        `**التغييرات.** حالة استعجالية تؤخّر البرنامج. فيرى كل المعنيين البرنامج الجديد في اللحظة نفسها، في المصلحة كما في قاعة العمليات.`,
        `**الساعات الفعلية.** الدخول إلى القاعة، والبداية، والنهاية، والخروج من القاعة: أربع ساعات، تُسجَّل كل واحدة بحركة.`,
        `**ما استُعمل.** المستهلكات والعتاد الموضوع تُدوَّن أثناء العملية أو بعدها مباشرة، وتُحمَّل على الإقامة.`,
      ], after: [
        `والمدة المقرَّرة والمدة الفعلية، حين توضعان جنباً إلى جنب مع مرور الوقت، تقولان ما لا تحفظه أي سبّورة: العمليات التي تتجاوز وقتها دائماً، والقاعات التي تبدأ متأخرة، والأوقات الفارغة. هي وقائع للنقاش مع الفرق، لا ترتيب للجرّاحين.`,
      ] },
      { heading: 'الصيدلية والمستهلكات: ما يخرج من المخزون يُحمَّل على الإقامة', body: [
        `لصيدلية المؤسسة مشكلتان في آن واحد: مخزون يُمسك (الكميات، والحصص، وتواريخ انتهاء الصلاحية) وتحميل يُنجَز (هذا المنتَج، لأي مريض).`,
      ], list: [
        `**المخزون المركزي ومخزونات المصالح.** كل خروج من الصيدلية نحو مصلحة حركة، مع الكمية والحصة.`,
        `**ما يُعطى للمريض.** يُربط بإقامته، لحظة إعطائه.`,
        `**مستهلكات قاعة العمليات.** تُدوَّن عملية بعملية، أي إقامة بإقامة.`,
        `**التنبيهات.** مخزون منخفض، أو حصة تقترب من تاريخها: تُنبَّه الصيدلية قبل النفاد.`,
        `**الجرد.** الفرق بين ما يقوله البرنامج وما هو على الرف يُقاس مصلحة بمصلحة.`,
      ], after: [
        `والنقطة التي تهمّ المدير: دون هذا الربط، الصيدلية تكلفة لا يعرف أحد كيف يوزّعها، وجزء ممّا يُستهلك لا يُفوتَر أبداً. ومعه، لكل منتَج وجهة.`,
        `ومسك مخزون صحيح يقوم على سجلّ حركات لا يُمحى: [المخزون الخاطئ في التطبيق](${L.stock}). أما ما يحقّ للصيدلية تسليمه، وكيف، فيخضع لقواعدها هي، خارج هذه الصفحة.`,
      ] },
      { heading: 'فوترة الإقامة: تُجمَع من الملف، لا من وصولات ورقية', body: [
        `فاتورة الإقامة تجمع أشياء تأتي من كل مكان: أيام الإقامة، والأعمال الطبية، ووقت قاعة العمليات، والمستهلكات، والمخبر، والتصوير. على الورق، يصل كل واحد منها في وصل. وفي البرنامج، كل واحد منها موجود في الملف من قبل.`,
        `**فعّلوا ما يُحمَّل على الإقامة آلياً: يصل السطر وحده إلى الفاتورة، أو يبقى في وصل ورقي.**`,
      ], visual: 'facture', after: [
        `في هذا المثال المركّب، تساوي الإقامة ${I(164)} وحدة، دون عملة. ومع ثلاثة مصادر تُحمَّل آلياً (أيام الإقامة، والأعمال الطبية، وقاعة العمليات)، تصل ${I(125)} وحدة إلى الفاتورة. والوحدات الـ${I(39)} الباقية، وهي وحدات الصيدلية والمخبر والتصوير، تتوقف على وصولات ورقية يُبحث عنها يوم الخروج. هذه الوحدات مخترَعة للرسم.`,
        `**التسعيرات والاتفاقيات إعدادات.** تُدخل المؤسسة تسعيراتها هي، والاتفاقيات التي تربطها بهيئات دافعة: من يتكفّل بماذا، وما يبقى على المريض. والبرنامج يطبّق ما أُدخل؛ وليس فيه أي تسعيرة من عنده. وما يجب أن تنصّ عليه هذه الاتفاقيات خارج هذه الصفحة.`,
        `**الفاتورة تُتابَع خلال الإقامة.** ترى الإدارة في أي لحظة مجموع ما بلغته الإقامة، وتحضّر الخروج في اليوم السابق.`,
        `**المراجعات قبل الإغلاق.** مرور بقاعة العمليات بلا أي مستهلك، أو يوم بلا سرير، أو عمل بلا صاحب: ينبّه البرنامج إليها قبل الخروج، لا بعده بوقت طويل.`,
        `**المحاسبة.** الفواتير والمقبوضات تذهب إلى برنامج المحاسبة بتصدير أو بربط. والمحاسبة نفسها تبقى في أداتها، وليست موضوع هذه الصفحة.`,
      ] },
      { heading: 'لوحة قيادة المدير: تعريف واحد لكل رقم', body: [
        `لا يحتاج المدير إلى عشرات الأرقام. يريد بضعة أرقام، صحيحة، في الصباح.`,
      ], list: [
        `**الإشغال.** الأسرّة المشغولة من الأسرّة المفتوحة، حسب المصلحة، اليوم وعلى الفترة.`,
        `**مدة الإقامة.** من القبول إلى الخروج، حسب المصلحة ونوع الإقامة.`,
        `**استعمال قاعة العمليات.** الوقت الذي تكون فيه القاعات مشغولة من الوقت الذي تكون فيه مفتوحة، وتأخرات البداية.`,
        `**غير المفوتَر.** الإقامات المغلقة بلا فاتورة، والعناصر المسجَّلة التي ليست في أي فاتورة.`,
        `**الخروج المقرَّر.** اليوم وغداً، لتحضير القبول.`,
      ], after: [
        `لكل رقم تعريف واحد، مكتوب. هل يحسب «الإشغال» الأسرّة التي هي قيد التنظيف؟ وهل يُحسب اليوم لمريض خرج في منتصف النهار؟ ما دام ذلك غير مكتوب، يُخرج شخصان رقمين مختلفين من النظام نفسه، ولا يبقى أحد يصدّق الرقم.`,
        `وهذه الصفحة لا تعطي أي قيمة مستهدَفة: هي تتوقف على المؤسسة. وطريقة بناء أرقام تبقى صحيحة مشروحة في [لوحة القيادة الآنية للمسيّر](${L.tableau}).`,
      ] },
      { heading: 'من يرى ماذا، وسجلّ من فتح أي ملف', body: [
        `الملف الطبي ليس بطاقة زبون. لا يجب أن يرى الجميع كل شيء، ويجب أن تستطيع المؤسسة أن تقول من نظر إلى ماذا.`,
      ], list: [
        `**أدوار.** عون القبول، والممرّض، والطبيب، والصيدلي، وتقني المخبر، وعون الفوترة، والإدارة: كل واحد يرى ما يحتاجه عمله.`,
        `**نطاق.** الممرّض يرى مرضى مصلحته. والطبيب يرى مرضاه ومن يُوجَّهون إليه.`,
        `**دخول استثنائي.** عند الحاجة، يستطيع أحد أفراد الطاقم فتح ملف خارج نطاقه، مع ذكر السبب. ويُسجَّل الفتح ويُراجَع.`,
        `**سجلّ.** كل فتح، وكل تعديل، وكل طباعة تُسجَّل: من، ومتى، وأي ملف. والسجلّ لا يُعدَّل.`,
        `**حسابات شخصية.** لا كلمة مرور مشتركة في مكتب التمريض: وإلا لم يعد السجلّ يقول شيئاً.`,
      ], after: [
        `أي أدوار تُنشأ، ومن له الحق في ماذا: المؤسسة هي التي تقرّر، حسب قواعدها. والبرنامج يطبّق القرار ويحفظ أثره. وما تطلبه القواعد السارية بخصوص البيانات الصحية مسألة قانونية، خارج هذه الصفحة.`,
        `وآلية الأدوار والسجلّ مفصَّلة في [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'انقطاع الشبكة أو الكهرباء: الوضع الاحتياطي في المصلحة، ثم الاستدراك', body: [
        `مؤسسة العلاج لا تتوقف حين تسقط الشبكة. والسؤال ليس هل سيقع انقطاع، بل ماذا تفعل كل مصلحة ما دام قائماً.`,
      ], list: [
        `**قبله.** حواسيب المصالح ولوحاتها تحفظ محلياً ما يحتاجه الفريق للساعات القادمة: قائمة المرضى، والوصفات الجارية، ومخطط العلاجات.`,
        `**أثناءه.** يواصل الفريق القراءة، وتسجيل ما يُنجَز. وتنتظر التسجيلات في الجهاز. وإذا انطفأ كل شيء، يتولّى الأمر إجراء ورقي قصير، محضَّر مسبقاً: ورقة لكل مريض، تُطبع كل يوم أو عند الطلب.`,
        `**بعده.** تذهب التسجيلات المنتظِرة إلى الخادم، بالترتيب. وما دُوّن على الورق يعيد إدخاله شخص معيَّن، بالساعة الحقيقية. والتسجيلان المتناقضان يُعرضان على شخص، ولا يُحسم بينهما في صمت.`,
        `**العتاد.** مموّنات كهرباء احتياطية للخادم والشبكة، وخط إنترنت ثانٍ إذا كان النظام مستضافاً في مكان آخر، وتجربة انقطاع مقصودة، في يوم هادئ.`,
      ], after: [
        `الوضع الاحتياطي يُقرَّر مصلحة بمصلحة، مع من يعملون فيها، ويُكتب قبل التشغيل. وآلية التطبيق الذي يواصل العمل بلا شبكة مشروحة في [التطبيق دون اتصال والمزامنة](${L.horsligne}). وللنسخ الاحتياطية وتجربة الاسترجاع صفحتها: [إذا مات الخادم غداً](${L.sauvegarde}).`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يجب أن يقرّر', body: [
        `للذكاء الاصطناعي مكان في مؤسسة علاج، بشرط أن يبقى في هذا المكان: هو يحضّر، والطبيب يصادق.`,
      ], list: [
        `**الإملاء.** يملي الطبيب تقريره؛ فيظهر النص، فيعيد قراءته ويصحّحه ويوقّعه. والربح هو وقت الكتابة.`,
        `**ملخّص ملف طويل.** قبل فحص أو تسليم مناوبة، يقترح الذكاء الاصطناعي ملخّصاً لما هو مكتوب، مع إحالة إلى كل ملاحظة أصلية. ويتحقّق الطبيب قبل الاعتماد عليه.`,
        `**البحث.** العثور، في سنوات من الملفات، على ملاحظة، أو تقرير، أو وثيقة ممسوحة.`,
        `**العمل الإداري.** تحضير رسالة خروج من الملف، أو اكتشاف سطر فوترة ناقص.`,
      ], after: [
        `**ما لا يجب أن يفعله:** أن يضع تشخيصاً، أو يختار علاجاً، أو يعدّل وصفة، أو يصادق على نتيجة، أو يكتب في الملف دون أن يقرأ أحد أفراد الطاقم ويوقّع. والنص الذي ينتجه الذكاء الاصطناعي يبقى موسوماً بذلك إلى أن يُصادَق عليه.`,
        `**أين تُعالَج البيانات.** الملف الطبي الذي يُرسَل إلى خدمة على الإنترنت يغادر المؤسسة. والطريق الآخر نموذج لغوي خاص، يُثبَّت على خوادم المصحّة: [نشر نموذج ذكاء اصطناعي على خوادمكم](${L.llm}). وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا: انظروا [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'أين يعمل البرنامج: على خوادم المصحّة، أو في تركيب خاص', body: [
        `توجد ثلاثة تراكيب. ولا واحد منها يصلح للجميع.`,
      ], list: [
        `**في عين المكان.** الخوادم داخل المؤسسة. البيانات لا تخرج، والنظام يعمل حتى بلا إنترنت. وفي المقابل، يلزم قاعة، وتغذية كهربائية مؤمَّنة، ونسخ احتياطية، وشخص يهتمّ بذلك.`,
        `**في مركز بيانات، بشكل خاص.** الخوادم مؤجَّرة أو مستضافة عند مزوّد، لكم وحدكم. العتاد لم يعد همّكم، لكن كل شيء يتوقف على خط الشبكة: يلزم خط ثانٍ.`,
        `**تركيب مزدوج.** النظام الرئيسي في عين المكان، ونسخة مشفَّرة والنسخ الاحتياطية في مكان آخر.`,
      ], after: [
        `وفي الحالات الثلاث، أربعة أسئلة تُطرح كتابياً: من يدخل إلى الخوادم، وأين النسخ الاحتياطية، وفي كم من الوقت يُعاد التشغيل بعد عطب، ومتى جُرّب الاسترجاع آخر مرة.`,
        `أما أين يجوز استضافة بيانات صحية فمسألة تنظيمية، خارج هذه الصفحة: اطرحوها على مستشاركم قبل الاختيار. وللجانب التقني: [خادم المؤسسة، في خزانة أو في مركز بيانات](${L.datacenter}) و[الاستضافة في الجزائر أو في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'التشغيل، مصلحة بمصلحة، واستعادة البيانات الموجودة', body: [
        `المؤسسة لا تنتقل في يوم واحد. لا تستطيع أن تغلق من أجل التثبيت، والفريق الذي يكتشف أداة ذات صباح، والمرضى في الأسرّة، سيرفضها. وهذا ترتيب يصمد.`,
      ], preOrdered: [
        `**الهويات والقبول أولاً.** هذا هو الأساس: دون مريض واحد ودون حركات، لا يصمد شيء آخر.`,
        `**مخطط الأسرّة.** يأتي شبه وحده مع الحركات، وينفع من اليوم الأول.`,
        `**مصلحة نموذجية لملف العلاج.** مصلحة متطوّعة، وطبيب ورئيس ممرّضين مقتنعان، وتصحيحات كل أسبوع.`,
        `**المخبر والتصوير.** الطلبات والنتائج، ثم الربط بالأجهزة.`,
        `**قاعة العمليات والصيدلية.** البرنامج، ثم المستهلكات المحمَّلة.`,
        `**الفوترة.** تُصمَّم في البداية، مع الباقي، وتُشغَّل حين تُربط المصادر.`,
        `**باقي المصالح، واحدة واحدة.** بما تعلّمته المصلحة النموذجية.`,
      ], after: [
        `**استعادة البيانات.** هناك دائماً تقريباً شيء موجود: ملف ${I('Excel')} للمرضى، أو برنامج قبول قديم، أو سجلات. تُستعاد أولاً الهويات، منظَّفة وبلا تكرار، ثم الإقامات الجارية يوم الانتقال. والملفات الورقية القديمة لا يُعاد إدخالها: تُمسح ضوئياً عند الطلب، حين يعود المريض. والطريقة مشروحة في [نقل بياناتكم من ${I('Excel')} أو من برنامج قديم](${L.reprise}).`,
        `**الورق يتوقف في تاريخ.** لكل مصلحة، يُعلَن تاريخ لا يبقى الورق بعده مرجعاً. ودون هذا التاريخ، يعيش الاثنان جنباً إلى جنب، والورق هو الذي يغلب.`,
      ] },
      { heading: 'برنامج مستشفى جاهز أم برنامج على المقاس: كيف تقرّرون', body: [
        `توجد برامج مستشفيات جاهزة، ويمكن أيضاً طلب بناء برنامج. وهذه الصفحة لا تسمّي أي واحد منها: لا نستطيع التحقق منها لكم. وهذه طريقة الحسم.`,
      ], list: [
        `**البرنامج الجاهز يناسب القلب** حين تعمل مؤسستكم كما يتوقّع: قبوله، وملف علاجه، وفوترته. والمنتَج المستعمَل في أماكن أخرى لاقى حالات لم تلاقوها بعد.`,
        `**ويناسب أقل** حين تضطرون إلى تجاوزه كل يوم: لغة ناقصة في بعض المكاتب، وفوترة لا تعرف اتفاقياتكم، وشاشات صُمّمت لبلد آخر، وربط مستحيل بأجهزتكم.`,
        `**والعمل على المقاس مبرَّر لما هو خاص بكم:** مسار خاص، أو بوابة للمرضى أو للأطباء المراسلين، أو لوحة قيادة للإدارة، أو ربط بين برامج لا تتخاطب.`,
        `**والحالة الأكثر تكراراً مزيج:** منتَج للقلب وعمل على المقاس لما هو خاص، أو طبقة على المقاس فوق ما هو موجود.`,
        `**والنظام المبني كله على المقاس** مشروع طويل، يُنجَز على مراحل. وهو مبرَّر حين لا يناسب أي منتَج، أو حين تريد المؤسسة أن تملك أداتها.`,
      ], after: [
        `قبل الاختيار، اطلبوا أن تُعرض أمامكم إقامة كاملة، بقواعدكم الحقيقية: قبول، وتحويل، وطلب تحليل، ومرور بقاعة العمليات، وخروج، وفاتورة فيها اتفاقية. وما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.`,
        `واسألوا أيضاً لمن البيانات، وبأي صيغة تُسترجَع، وماذا يحدث إذا أوقف الناشر المنتَج. والمسألة معالَجة كاملة هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يفسد الأمر: سبعة أخطاء', body: [
        `مشاريع برامج المستشفيات التي تفشل متشابهة. وهذا ما يتكرّر.`,
      ], list: [
        `**الإدخال المزدوج المحتفَظ به «احتياطاً».** يستمر الورق بجانب البرنامج. فتنجز الفرق العمل مرتين، ثم تترك أحدهما، وهو البرنامج.`,
        `**إبعاد الأطباء عن التصميم.** الشاشات ترسمها الإدارة والمعلوماتية. ويوم التشغيل، لا تطابق جولة حقيقية على المرضى.`,
        `**التفكير في الفوترة آخراً.** المصادر لا تُحمَّل على الإقامة، وتبقى الفاتورة تُجمَع باليد. فلا يرى المدير ما الذي جلبه المشروع.`,
        `**تشغيل كل شيء في اليوم نفسه.** لكل مصلحة مشاكلها في الوقت نفسه، ولا يستطيع أحد مساعدة أحد.`,
        `**تكرار منذ البداية.** البحث قبل الإنشاء غير إلزامي. وبعد بضعة أشهر، يكون للمريض نفسه عدة بطاقات.`,
        `**حسابات مشتركة.** كلمة مرور ملصقة على شاشة مكتب التمريض. فلا يعرف السجلّ من فعل ماذا.`,
        `**لا تجربة انقطاع.** الوضع الاحتياطي موجود على الورق. وأول انقطاع حقيقي يُظهر أن لا أحد يعرف أين الأوراق.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. كلها تُقرَّر قبل أول سطر من الكود، في النطاق وفي الرزنامة.`,
      ] },
      { heading: 'أفضل برامج المستشفيات والمصحّات وأفضل الشركات لتطوير برنامج: كيف تحكمون', body: [
        `ما أفضل برنامج مستشفى أو مصحّة في الجزائر، وما أفضل شركة لتطوير واحد؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على مصالحكم وقواعدكم وما هو موجود عندكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[برامج العيادات الطبية وعيادات الأسنان في الجزائر](${L.listMed}): قائمة موثَّقة المصادر لبرامج طبية.`,
        `[برامج الصيدليات في الجزائر](${L.listPharma}): قائمة موثَّقة المصادر لبرامج الصيدليات.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[شركات المعلوماتية في الجزائر](${L.listIt}): لمعرفة شركات البرمجيات في البلد.`,
        `[أفضل شركات المعلوماتية في الجزائر](${L.listTop}): اختيار معاييره منشورة.`,
        `[شركات الذكاء الاصطناعي في الجزائر](${L.listIa}): للإملاء والتلخيص والبحث.`,
      ], after: [
        `وللحكم على منتَج أو مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يمنع البرنامج إنشاء المريض نفسه مرتين؟** وهل يعرف دمج بطاقتين دون ضياع شيء؟`,
        `**هل يحرّر التحويل السرير القديم ويشغل الجديد بحركة واحدة؟** اطلبوا إنجازه أمامكم.`,
        `**من جرّب ملف العلاج من طاقمكم الطبي وشبه الطبي؟** الشاشة التي صادقت عليها المعلوماتية وحدها لا تثبت شيئاً.`,
        `**هل تعود نتيجة المخبر إلى الملف؟** ومع أي أجهزة أُنجز الربط من قبل؟`,
        `**هل يُحمَّل ما يخرج من الصيدلية وقاعة العمليات على الإقامة دون إعادة إدخال؟** تتبّعوا منتَجاً واحداً، من الرف إلى الفاتورة.`,
        `**هل تُدخَل تسعيراتكم واتفاقياتكم دون تطوير؟** اطلبوا إنشاء واحدة.`,
        `**ماذا تفعل مصلحة أثناء انقطاع؟** اطلبوا رؤية ذلك، والكابل مفصول.`,
        `**هل يمكن معرفة من فتح ملفاً معيَّناً؟** اطلبوا سجلّ ملف واحد.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج مصحّتكم أو مستشفاكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `المصالح، والشاشات، والربط، والاستضافة، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج مستشفى جاهز يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد الأسرّة والمصالح، والبرامج الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج المستشفى، أو نظام المعلومات الاستشفائي؟', a: `هو نظام واحد، تتقاسمه كل مصالح المستشفى أو المصحّة، يحفظ ما يحدث للمريض بين قبوله وخروجه: هويته، وسريره، وعلاجاته، وفحوصه، ومروره بقاعة العمليات، وما استهلكه، وفاتورة إقامته. ويُسمّى أيضاً برنامج تسيير المستشفى أو برنامج تسيير المصحّة. كل معلومة تُدخَل فيه مرة واحدة، وتقرؤها المصالح التي تحتاجها.` },
        { q: 'ما الفرق بين برنامج المستشفى، وبرنامج المصحّة، وبرنامج العيادة الطبية؟', a: `برنامج العيادة يمسك المواعيد، والفحوص، والوصفات، ومداخيل اليوم. وبرنامج المستشفى أو المصحّة يضيف كل ما يأتي مع الأسرّة: القبول والتحويل والخروج، ومخطط الأسرّة، وملف علاج تمسكه عدة فرق، وقاعة العمليات، والصيدلية، وفوترة إقامة تدوم عدة أيام. وبين المستشفى والمصحّة، البرنامج من الطبيعة نفسها؛ والذي يتغيّر هو الحجم، والمصالح، وقواعد الفوترة، وهذه تُضبط.` },
        { q: 'كيف يتفادى البرنامج تكرار المرضى؟', a: `بإلزام البحث قبل الإنشاء. حين يُدخل عون القبول اسماً، يقترح البرنامج البطاقات المتشابهة: الاسم نفسه مكتوباً بشكل آخر، وتاريخ الميلاد نفسه، والهاتف نفسه. وإذا وُجد تكرار مع ذلك، تُدمَج البطاقتان دون ضياع شيء، مع أثر يحفظ من فعل ذلك. ورقم الملف، المطبوع على السوار والملصقات، يُغني بعد ذلك عن إعادة كتابة الهوية في كل مصلحة.` },
        { q: 'كيف نعرف في أي لحظة عدد الأسرّة الشاغرة؟', a: `بمخطط الأسرّة، وهو يُستنتَج من الحركات: القبول يشغل سريراً، والخروج يحرّره، والتحويل يفعل الأمرين. ولكل سرير حالة: شاغر، مشغول، خروج مقرَّر اليوم، قيد التنظيف. فيرى مكتب الدخول المجموع حسب المصلحة دون الاتصال بأحد. وفي المثال المركّب في هذه الصفحة، مؤسسة متخيَّلة فيها ${I(60)} سريراً عندها ${I(8)} أسرّة شاغرة و${I(5)} حالات خروج مقرَّرة خلال اليوم.` },
        { q: 'ماذا يتضمّن ملف المريض الإلكتروني في مؤسسة؟', a: `في البرنامج الموصوف هنا: الهوية ورقم الملف، والإقامات وحركاتها، والملاحظات، والوصفات، ومخطط العلاجات مع ما أُنجز ومن أنجزه ومتى، والطلبات إلى المخبر والتصوير مع نتائجها، والمرور بقاعة العمليات، وما استُهلك، والتقارير، والفاتورة. أما ما يجب أن يتضمّنه الملف الطبي وكم يُحفظ فليس من موضوع هذه الصفحة: البرنامج يُضبط بقواعد المؤسسة.` },
        { q: 'كيف تصل نتائج المخبر والتصوير إلى الملف؟', a: `يحرّر الطبيب الطلب من الملف. وملصق الأنبوب أو الفحص يحمل رقم الإقامة. وحين يصادق المخبر على النتيجة، تظهر في الملف ويُعلَم الطبيب صاحب الطلب؛ وفي التصوير، يعود التقرير مع رابط إلى الصور. وإذا كان للمخبر أجهزته وبرنامجه، يُبنى ربط بين الاثنين. وما هو ممكن يُتحقَّق منه جهازاً بجهاز.` },
        { q: 'كيف يسيّر البرنامج برنامج قاعة العمليات؟', a: `لكل عملية قاعة، وساعة، وفريق، ومدة مقرَّرة، والعتاد الخاص الذي تحتاجه. ويرفض البرنامج أن تُؤخذ قاعة أو جرّاح أو تجهيز مرتين في الساعة نفسها. والتغيير يراه الجميع في اللحظة نفسها. وتُسجَّل الساعات الفعلية بحركة، والمستهلكات المستعمَلة تُحمَّل على الإقامة. ثم تُقارَن المدة المقرَّرة بالمدة الفعلية، قاعة بقاعة.` },
        { q: 'كيف تُعَدّ فاتورة الإقامة؟', a: `تُجمَع من الملف: أيام الإقامة تأتي من الحركات، والأعمال الطبية من ملف العلاج، ووقت قاعة العمليات من برنامج العمليات، والمستهلكات من الصيدلية، والفحوص من المخبر والتصوير. وتُدخل المؤسسة تسعيراتها والاتفاقيات التي تربطها بهيئات دافعة؛ والبرنامج يطبّقها. وفي المثال المركّب في هذه الصفحة، بوحدات دون عملة، ثلاثة مصادر تُحمَّل آلياً تعطي ${I(125)} وحدة من ${I(164)}، والوحدات الـ${I(39)} الباقية تتوقف على وصولات ورقية.` },
        { q: 'ماذا يحدث أثناء انقطاع الشبكة أو الكهرباء؟', a: `لكل مصلحة وضع احتياطي، مقرَّر مسبقاً. الحواسيب واللوحات تحفظ محلياً قائمة المرضى، والوصفات الجارية، ومخطط العلاجات؛ فيواصل الفريق القراءة والتسجيل، وتذهب التسجيلات إلى الخادم حين تعود الشبكة. وإذا انطفأ كل شيء، يتولّى الأمر إجراء ورقي قصير، ثم يعيد شخص معيَّن إدخال ما دُوّن. وتُجرى تجربة انقطاع مقصودة، في يوم هادئ.` },
        { q: 'هل يمكن استعمال الذكاء الاصطناعي في برنامج مستشفى؟', a: `نعم، للتحضير، لا للقرار. يُستعمل في إملاء تقرير، وفي تلخيص ملف طويل مع إحالة إلى كل ملاحظة أصلية، وفي البحث في الملفات، وفي مهام إدارية. ويقرأ طبيب كل ما ينتجه ويصادق عليه. ولا يجب أن يضع تشخيصاً، ولا أن يختار علاجاً، ولا أن يعدّل وصفة. وحتى لا تغادر الملفات المؤسسة، يمكن تثبيت نموذج لغوي خاص على خوادمها.` },
        { q: 'برنامج مستشفى جاهز أم برنامج على المقاس؟', a: `في الغالب، مزيج. المنتَج الجاهز يناسب القلب حين تعمل المؤسسة كما يتوقّع. والعمل على المقاس مبرَّر لما هو خاص بكم: مسار خاص، أو بوابة، أو لوحة قيادة، أو ربط بين برامج لا تتخاطب، أو طبقة فوق ما هو موجود. وقبل الاختيار، اطلبوا عرض إقامة كاملة بقواعدكم الحقيقية: ما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.` },
        { q: 'من يستطيع تطوير برنامج مستشفى أو مصحّة في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمؤسستكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على عدد المصالح، والربط الذي يُبنى، والاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'سبعة مشاهد، ونقص واحد: المعلومة ليست في المكان نفسه للجميع.' },
      { after: 4, text: 'مخطط الأسرّة لا يحتاج إلى من يحدّثه: هو محدَّث بطبيعة بنائه.' },
    ],
    cta: { eyebrow: 'برنامج مصحّتكم أو مستشفاكم', title: 'لنتحدث عن مصالحكم وأسرّتكم وإقاماتكم', body: `أرسلوا ثلاثة أسطر: عدد الأسرّة والمصالح، والبرامج الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.cabinet, kind: 'العيادة الطبية', name: 'برنامج تسيير العيادة الطبية: المواعيد، وملف المريض، والوصفات' },
      { href: L.clinique, kind: 'القبول بالأداة', name: 'رقمنة مصحّة: حين يرفض الأطباء البرنامج' },
      { href: L.labo, kind: 'المخبر', name: 'برنامج مخبر التحاليل: الأنابيب، والأجهزة، والمصادقة، والتقرير' },
      { href: L.dentaire, kind: 'عيادة الأسنان', name: 'عيادة الأسنان: مخطط علاج عن بعد، وكشف تقديري، وأشعة، ومتابعة' },
      { href: L.tableau, kind: 'لوحة القيادة', name: 'لوحة القيادة الآنية: تعريف واحد لكل رقم' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال والمزامنة' },
      { href: L.llm, kind: 'ذكاء اصطناعي خاص', name: 'نشر نموذج ذكاء اصطناعي على خوادمكم' },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن برنامج مصحّتكم أو مستشفاكم' },
    ] },
  },
};

const KEYWORDS = "logiciel hôpital, logiciel hôpital algérie, logiciel hôpital dossier patient, logiciel hôpital et clinique, système d'information hospitalier, logiciel de gestion hospitalière, logiciel de gestion de clinique, logiciel gestion clinique, logiciel de gestion clinique privée, système de gestion hospitalière, dossier patient informatisé, gestion des lits, gestion des admissions, programme opératoire, planning bloc opératoire, facturation des séjours, logiciel hôpital sur mesure, meilleur logiciel hôpital Algérie, qui peut développer un logiciel d'hôpital ou de clinique en Algérie, hospital software Algeria, hospital information system, hospital management software, clinic management software, private clinic software, bed management software, electronic patient record, operating theatre scheduling, برنامج المستشفى, برنامج تسيير المستشفى, نظام المعلومات الاستشفائي, برنامج تسيير المصحّة, برنامج تسيير العيادة الخاصة, ملف المريض الإلكتروني, تسيير الأسرّة, فوترة الإقامات";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
