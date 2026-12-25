import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion.mjs';

const SLUG = 'site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion';
const FIGURES = ['ecran', 'registre', 'moments'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  topweb: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  listPay: '/solutions-paiement-en-ligne-algerie/',
  dz: '/nom-de-domaine-dz/',
  listSms: '/api-sms-algerie/',
  wp: '/blog/creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  multilingue: '/blog/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  billetterie: '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/',
  salle: '/blog/creer-application-salle-de-sport-algerie-2027-abonnement-acces-renouvellement/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  maintenance: '/blog/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  messagerie: '/blog/messagerie-professionnelle-entreprise-algerie-2027-nom-de-domaine-boites-spf-dkim-dmarc-depart-employe-microsoft-365/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
};

const CONTENT = {
  fr: {
    kind: 'Site web pour association · Logiciel de gestion d’association · Adhérents, cotisations, événements · Algérie · 2027', title: 'Site web pour association en Algérie (2027) : adhérents, cotisations, événements et logiciel de gestion de l’association, ce que le site contient et ce que le logiciel fait derrière',
    dek: 'Site web pour association en Algérie : ce que contient le site public, et ce que fait le logiciel de gestion derrière lui. Les pages et la question à laquelle chacune répond ; l’arabe et le français, sur un téléphone ; l’adhésion en ligne et la fiche de chaque adhérent ; les cotisations suivies une par une, en ligne comme en espèces ; l’espace adhérent ; les événements, les places et la présence le jour même ; les sections et les antennes ; les bénévoles ; les messages par groupe ; les dons et les sponsors ; la vue du trésorier ; les rôles, le journal et la passation quand le bureau change ; le nom de domaine et les boîtes mail au nom de l’association ; où un outil standard suffit, comment décider, ce qui tourne mal, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '19 min de lecture', author: 'Symloop', about: ['Site web pour association', 'Logiciel association', 'Logiciel gestion association', 'Créer un site pour une association', 'Création site web pour association', 'Site internet pour association sportive', 'Site internet association', 'Meilleur site web pour association'],
    intro: [
      `**Site web pour association : c’est d’abord l’endroit où un nouveau venu trouve seul qui vous êtes, comment adhérer, quand a lieu la prochaine activité et qui appeler.** Derrière lui, un logiciel de gestion tient ce que l’association porte aujourd’hui à bout de bras : la liste des adhérents, les cotisations, les inscriptions aux événements, et la mémoire quand le bureau change.`,
      `Cette page s’adresse au président, au secrétaire ou au trésorier d’une association en Algérie : un club sportif, une association culturelle ou professionnelle, une association de parents d’élèves, une association d’anciens élèves, une association caritative. Vous avez peut-être cherché « site web pour association », « logiciel association », « logiciel gestion association », « créer un site pour une association » ou « site internet pour association sportive ». Elle dit ce que le site contient, ce que le logiciel fait, où un outil standard suffit, et comment décider.`,
      `**Elle ne donne aucun prix, aucun montant de cotisation et aucun chiffre de marché. Elle ne traite ni de droit, ni de fiscalité, ni de comptabilité. Collecter de l’argent et publier des comptes obéissent à des règles que cette page ne couvre pas : le logiciel ne fait qu’enregistrer ce que l’association décide et fait. Tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La page sur un réseau social, la liste en trois versions, les inscriptions par message : six scènes', body: [
        `Voici six situations construites pour l’exemple. Tout y est inventé : ce sont des exemples construits. Beaucoup de bureaux y reconnaîtront pourtant leur association.`,
      ], list: [
        `**La page et le groupe.** L’association vit sur une page de réseau social et dans un groupe de discussion sur téléphone. Un nouveau venu fait défiler les publications sans trouver comment adhérer, quand a lieu la prochaine activité, ni qui appeler.`,
        `**La liste en trois versions.** La liste des adhérents est un tableur sur l’ordinateur du trésorier. Le secrétaire en a une autre copie, et celle de la saison passée circule encore. Elles ne disent plus la même chose.`,
        `**« Qui a payé cette année ? »** Personne ne peut répondre en une minute. Il faut ouvrir le fichier, le cahier du local et les messages, puis recouper.`,
        `**Les inscriptions par message.** Pour une sortie ou un tournoi, les inscriptions arrivent par message, chez plusieurs personnes. On les compte à la main la veille, et la dernière place est promise deux fois.`,
        `**Le bureau change.** Les mots de passe, la liste et l’historique sont dans le téléphone et l’ordinateur de l’ancien bureau. Rien n’est caché : c’est simplement là que tout était rangé.`,
        `**Le sponsor demande une page.** Un partenaire veut une page claire qui dise ce que fait l’association, et pour qui. Il n’y en a pas : on lui envoie des photos.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une faute. Des bénévoles ont fait au mieux, avec les outils qu’ils avaient sous la main. Ce qui manque, c’est un endroit qui appartient à l’association, et non à une personne : un site que tout le monde peut lire, et un registre que le bureau suivant retrouvera. Cette page décrit les deux.`,
      ] },
      { heading: 'La réponse courte : ce que contient un site web pour association, et ce que fait le logiciel de gestion derrière', body: [
        `Un site web pour association a deux moitiés. La première se voit : ce sont les pages publiques. La seconde ne se voit pas : c’est le logiciel de gestion de l’association, que seuls le bureau et les adhérents utilisent.`,
      ], list: [
        `**Le site public** répond aux questions d’un nouveau venu : qui nous sommes, nos activités, le calendrier, les actualités, comment adhérer, comment aider, qui contacter, et les documents que l’association choisit de publier. En arabe et en français, lisible sur un téléphone.`,
        `**L’adhésion et les cotisations.** Un formulaire en ligne, une fiche par adhérent, un numéro d’adhérent, un renouvellement à chaque saison, et pour chaque cotisation un état : appelée, payée, en retard, reçu envoyé.`,
        `**Les événements et les activités.** Une inscription, un nombre de places, une liste d’attente, et la présence pointée le jour même avec un téléphone.`,
        `**La mémoire de l’association.** Des rôles (président, secrétaire, trésorier, responsable de section, adhérent), un journal de ce qui a été fait, et des comptes ouverts au nom de l’association, pour que le bureau suivant retrouve tout.`,
        `**Dans le doute, commencez petit.** Un site simple et un tableur bien tenu suffisent à une petite association. Le logiciel se justifie quand la liste, les cotisations et les inscriptions ne tiennent plus dans un fichier.`,
      ], after: [
        `**Qui peut le faire en Algérie ?** Un site simple se demande à une agence web ou à un indépendant qui en a l’habitude. Une plateforme écrite pour l’association se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour une plateforme web, une application mobile ou un logiciel sur mesure ; cette page renvoie aussi à des listes sourcées d’agences et d’entreprises, sans classement.`,
        `Que vous ayez cherché « logiciel association », « création site web pour association » ou « site internet association », la suite détaille chaque point. Elle commence par le site public.`,
      ] },
      { heading: 'Le site public : huit pages, et la question à laquelle chacune répond', body: [
        `Un nouveau venu arrive avec des questions simples. Chaque page du site en règle une, à toute heure, sans déranger personne.`,
        `**Activez les pages : sur l’écran du téléphone, chaque page règle une question ; chaque page absente renvoie la question vers un bénévole.**`,
      ], visual: 'ecran', after: [
        `Dans cet exemple construit, six pages sont proposées et trois sont en ligne au départ : « Qui sommes-nous », « Actualités » et « Contact ». Les trois autres manquent, et leurs questions partent ailleurs : le calendrier se cherche dans le groupe de discussion, l’adhésion se demande au secrétaire, et la façon d’aider se demande au président.`,
        `Le dessin ne compte pas des visiteurs : il montre où va une question quand la page n’existe pas. Voici les pages, une par une, avec deux de plus que le dessin.`,
      ], ordered: [
        `**Qui sommes-nous.** Ce que fait l’association, pour qui, où, et qui compose le bureau. C’est aussi la page qu’un partenaire ou un sponsor lira en premier.`,
        `**Nos activités.** Une courte page par activité ou par section : à qui elle s’adresse, où et quand elle a lieu, et qui en est responsable.`,
        `**Le calendrier.** Les prochaines dates, avec le lieu et l’heure. Une date passée quitte la liste d’elle-même.`,
        `**Les actualités.** Quelques lignes et des photos après chaque activité. C’est ce qui montre que l’association est vivante.`,
        `**Adhérer.** Les conditions fixées par l’association, les étapes, et le formulaire.`,
        `**Nous aider.** Devenir bénévole, prêter du matériel, soutenir une action : ce que l’association accepte, et à qui s’adresser.`,
        `**Contact.** Une adresse, un plan, un numéro, une adresse mail de l’association, et les heures où quelqu’un répond.`,
        `**Les documents.** Ceux que l’association choisit de publier, rangés à un seul endroit, avec leur date.`,
      ] },
      { heading: 'En arabe et en français, lisible sur un téléphone', body: [
        `Beaucoup d’adhérents et de parents ouvriront le site sur un téléphone, souvent depuis un lien reçu par message. Certains lisent l’arabe, d’autres le français.`,
      ], list: [
        `**Deux langues complètes.** Chaque page existe en arabe et en français, y compris le formulaire d’adhésion, les messages d’erreur et les mails envoyés.`,
        `**Une adresse par langue.** La page en arabe et la page en français ont chacune la leur. Un lien partagé ouvre la bonne langue.`,
        `**L’arabe se lit de droite à gauche.** Le menu, les formulaires et les tableaux se retournent avec le texte. Cela se prévoit dès la maquette.`,
        `**Le téléphone d’abord.** De gros boutons, peu de texte par écran, et le bouton « Adhérer » ou « S’inscrire » toujours visible.`,
        `**Des pages légères.** Les photos sont réduites avant d’être publiées : une page lourde s’ouvre mal avec une connexion moyenne.`,
        `**Un écran d’édition simple.** Le secrétaire ou un bénévole doit pouvoir publier une actualité depuis son téléphone, sans appeler personne.`,
      ], after: [
        `Ces points ont chacun leur page : [le site multilingue, une adresse par langue](${L.multilingue}), et [le site vitrine, poids des pages et contact à chaque écran](${L.vitrine}).`,
      ] },
      { heading: 'Adhérer en ligne : un formulaire, une fiche, un numéro d’adhérent, un renouvellement', body: [
        `L’adhésion est le premier geste que le logiciel prend en charge. Elle commence par un formulaire, et finit par une fiche que tout le bureau peut retrouver.`,
      ], list: [
        `**Un formulaire court.** Seulement ce dont l’association a besoin : l’identité, un téléphone, la section ou l’activité choisie, et, pour un enfant, le parent à joindre.`,
        `**Une fiche par adhérent.** Le formulaire crée une fiche, et une seule. Si la personne existe déjà, le logiciel propose de la retrouver plutôt que d’en créer une deuxième.`,
        `**Un numéro d’adhérent.** Il reste le même d’une saison à l’autre. C’est lui qui relie la fiche, les cotisations, les reçus et les inscriptions.`,
        `**Une validation par le bureau.** L’association décide qui valide une adhésion, et à quelle étape. Le logiciel montre les demandes en attente.`,
        `**Un renouvellement à chaque saison.** L’adhérent confirme ses informations au lieu de tout ressaisir. Celui qui ne renouvelle pas reste dans l’historique, sans être compté dans la saison.`,
        `**Le papier reste possible.** Une adhésion prise au local se saisit sur le même écran. Il n’y a qu’une liste.`,
      ], after: [
        `Un formulaire bien fait évite les doublons, les demandes illisibles et les messages perdus : [faire un formulaire en ligne, des inscriptions à l’accusé de réception](${L.formulaire}). Si une liste existe déjà dans un tableur, elle se reprend : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'Les cotisations, adhérent par adhérent : appelée, payée, en retard, reçu envoyé', body: [
        `Une cotisation n’est pas une case cochée dans un tableau. Elle passe par des états, et c’est l’état qui répond à la question « qui a payé cette année ? ».`,
        `**Faites varier le nombre d’adhérents : le registre de la saison se remplit, et le dessin dit ce qu’un tableur sait encore dire à cette taille.**`,
      ], visual: 'registre', after: [
        `Dans cet exemple construit, chaque rangée de 30 fiches compte 18 cotisations payées, 6 appelées, 4 en retard et 2 non renouvelées. Cette répartition est inventée pour le dessin : ce n’est pas une mesure, et la vôtre se lit dans votre liste. Avec 120 adhérents, toujours dans cet exemple construit, cela fait 72 payées, 24 appelées, 16 en retard et 8 non renouvelées.`,
        `Ce que le dessin montre n’est pas ce partage. C’est qu’avec un état par cotisation, la réponse se lit d’un coup d’œil, quelle que soit la taille. Dans un tableur en trois copies, elle demande de recouper. Voici les états, et ce que le logiciel fait de chacun.`,
      ], ordered: [
        `**Appelée.** Au début de la saison, le logiciel prépare la cotisation de chaque adhérent, selon ce que l’association a décidé : par personne, par famille, par section.`,
        `**Payée.** Le paiement est noté avec sa date, la façon dont il a été fait et la personne qui l’a enregistré.`,
        `**Reçu envoyé.** Le reçu part par mail ou par message, et reste dans la fiche. L’adhérent le retrouve sans le redemander.`,
        `**En retard.** Passé la date fixée par l’association, la cotisation change d’état. Le logiciel prépare un rappel ; le bureau décide de l’envoyer.`,
        `**Non renouvelée.** L’adhérent de la saison passée qui n’a pas renouvelé n’est ni effacé, ni compté. Il reste dans l’historique.`,
        `**Cas particuliers.** Une cotisation offerte, réduite ou payée en plusieurs fois se note comme telle, avec la décision du bureau. Elle ne disparaît pas du compte.`,
      ] },
      { heading: 'Payer en ligne, ou en espèces au local : le même soin', body: [
        `Beaucoup de cotisations se paient en espèces, au local ou au bord du terrain. C’est normal, et le logiciel doit le traiter aussi sérieusement qu’un paiement en ligne.`,
      ], list: [
        `**En espèces.** La personne qui encaisse le note tout de suite, sur son téléphone : qui, pour quelle cotisation, quel jour. L’adhérent reçoit son reçu, et le trésorier voit le paiement.`,
        `**En ligne.** Le mécanisme est toujours le même : l’adhérent est envoyé vers une page de paiement, le prestataire de paiement confirme, et le logiciel passe la cotisation à « payée » puis envoie le reçu.`,
        `**Ce qu’une association peut utiliser.** Cela se vérifie auprès du prestataire de paiement, avant de construire quoi que ce soit. Cette page ne liste ni les moyens de paiement, ni leurs conditions.`,
        `**Une seule liste.** Les paiements en ligne et les espèces arrivent au même endroit. Sinon, le trésorier recommence à recouper deux fichiers.`,
        `**Ce qui reste à remettre.** Le logiciel dit quelles espèces ont été encaissées, par qui, et ne sont pas encore remises au trésorier.`,
      ], after: [
        `Le fonctionnement d’une page de paiement, étape par étape : [intégrer le paiement en ligne dans une application](${L.paiement}). Pour situer les acteurs, voir la liste sourcée des [solutions de paiement en ligne](${L.listPay}).`,
      ] },
      { heading: 'L’espace adhérent : ma carte, mes reçus, mes inscriptions, les documents réservés', body: [
        `Un espace adhérent évite au secrétaire de répondre sans cesse à la même demande. L’adhérent y trouve seul ce qui le concerne.`,
      ], list: [
        `**Ma carte.** Une carte d’adhérent à l’écran, avec le numéro, la saison et l’état de la cotisation. Elle se montre à l’entrée d’une activité.`,
        `**Mes reçus.** Chaque reçu de cotisation, à télécharger.`,
        `**Mes inscriptions.** Les événements auxquels l’adhérent est inscrit, ceux où il est en liste d’attente, et ceux qu’il a annulés.`,
        `**Mes informations.** Un téléphone ou une adresse se corrigent par l’adhérent lui-même. Le bureau voit la correction.`,
        `**Les documents réservés.** Ceux que l’association réserve à ses adhérents : un compte rendu, un planning, une liste de matériel.`,
        `**Une connexion simple.** Un code reçu par message ou par mail, plutôt qu’un mot de passe que personne ne retient.`,
        `**Chacun ne voit que le sien.** Un parent voit ses enfants, un adhérent voit sa fiche. C’est le serveur qui le vérifie, pas l’écran.`,
      ], after: [
        `Le même principe sert à une entreprise pour ses clients : [créer un espace client, où chacun ne voit que le sien](${L.espace}).`,
      ] },
      { heading: 'Événements et activités : inscription, places, liste d’attente, présence le jour même', body: [
        `Une sortie, un tournoi, un atelier, une soirée : chaque événement a des places, une date limite et une liste de présents.`,
      ], list: [
        `**Une page par événement.** La date, le lieu, à qui il s’adresse, et un bouton pour s’inscrire.`,
        `**Des places comptées.** Quand la dernière place est prise, l’inscription se ferme d’elle-même. Personne ne promet une place qui n’existe plus.`,
        `**Une liste d’attente.** Les suivants s’y inscrivent. Quand une place se libère, le premier de la liste est prévenu.`,
        `**Réservé ou ouvert.** L’association décide : adhérents à jour de cotisation seulement, tous les adhérents, ou tout le monde.`,
        `**La présence le jour même.** À l’entrée, un bénévole pointe les présents sur son téléphone, à partir de la liste ou de la carte d’adhérent.`,
        `**Après l’événement.** La liste des présents reste. Elle sert au bilan, et à inviter les mêmes personnes la fois suivante.`,
      ], after: [
        `Pour un événement ouvert au public avec des billets, le sujet a sa page : [créer une plateforme de billetterie en ligne, du billet à la porte](${L.billetterie}).`,
      ] },
      { heading: 'Sections, équipes et antennes : chacune sa liste, une seule base', body: [
        `Un club a des équipes et des catégories d’âge. Une association a parfois des sections, ou des antennes dans plusieurs villes. Chacune veut sa liste, et le bureau veut la liste entière.`,
      ], list: [
        `**Un adhérent, une fiche, une ou plusieurs sections.** La fiche n’est pas recopiée dans chaque section : elle y est rattachée.`,
        `**Le responsable voit sa section.** Un entraîneur voit son équipe, un responsable d’antenne voit son antenne. Ni plus, ni moins.`,
        `**Les catégories d’âge.** Le logiciel les propose à partir de la date de naissance et des tranches fixées par le club. Le responsable confirme.`,
        `**Des créneaux par section.** Qui s’entraîne où et quand, avec la présence notée à chaque séance.`,
        `**Un passage d’une section à l’autre.** L’adhérent change d’équipe ou d’antenne sans changer de fiche, ni de numéro.`,
        `**Des chiffres par section, un total pour le bureau.** Les mêmes définitions partout, sinon les totaux ne se recoupent pas.`,
      ], after: [
        `Pour un club qui gère aussi des abonnements et un accès à une salle, voir [créer une application de salle de sport : abonnement, accès, renouvellement](${L.salle}).`,
      ] },
      { heading: 'Les bénévoles et les tâches', body: [
        `Une association tient sur quelques personnes qui font beaucoup. Le logiciel ne les remplace pas : il rend visible ce qui reste à faire, et par qui.`,
      ], list: [
        `**Une liste de bénévoles.** Ce que chacun sait faire, quand il est disponible, et comment le joindre.`,
        `**Des tâches par événement.** Accueil, matériel, transport, photos : chaque tâche a un nom, une heure et une personne.`,
        `**Ce qui n’est pas encore pris.** Les tâches sans bénévole apparaissent d’abord. C’est la liste que le président regarde la veille.`,
        `**Un rappel la veille.** Chaque bénévole reçoit ce qu’il a accepté, avec l’heure et le lieu.`,
        `**Un historique.** Qui a aidé, et à quelle occasion. Cela sert à remercier, et à ne pas toujours appeler les mêmes.`,
      ] },
      { heading: 'Écrire aux adhérents : par mail ou par SMS, par groupe, avec leur accord', body: [
        `Le groupe de discussion mélange tout : l’annonce importante, les réponses, les photos. Un message envoyé par le logiciel arrive à ceux qu’il concerne, et à eux seuls.`,
      ], list: [
        `**Par groupe.** Une section, une équipe, les parents d’une catégorie, les inscrits à un événement, ceux dont la cotisation est en retard.`,
        `**Par mail ou par SMS.** Le mail pour ce qui se lit et se garde ; le SMS pour ce qui est court et urgent, comme un changement d’horaire.`,
        `**Avec leur accord.** À l’adhésion, chacun dit par quel canal il accepte d’être contacté, et peut changer d’avis.`,
        `**Un nom d’expéditeur clair.** Le message part au nom de l’association, depuis une adresse de son nom de domaine.`,
        `**Une trace.** Le logiciel garde ce qui a été envoyé, à qui et quand. Le bureau suivant sait ce qui a déjà été annoncé.`,
      ], after: [
        `Quel canal pour quel message, et pourquoi certains n’arrivent pas : [les notifications d’une application, quel canal pour quel message](${L.notifications}). Pour les envois par SMS, voir la liste sourcée [API SMS et SMS professionnel](${L.listSms}).`,
      ] },
      { heading: 'Dons et sponsors : ce qui a été donné, pour quoi, et un état simple pour le bureau', body: [
        `Quand quelqu’un soutient l’association, deux choses comptent ensuite : savoir ce qui a été donné, et pouvoir le montrer au bureau.`,
      ], list: [
        `**Une ligne par soutien.** Qui, quand, quoi : une somme, du matériel, un service, une salle prêtée.`,
        `**Pour quoi.** Le soutien est rattaché à ce pour quoi il a été donné : une action, un événement, une équipe, ou le fonctionnement de l’association.`,
        `**Ce qui a été annoncé, ce qui est arrivé.** Un sponsor annonce un soutien au début de la saison ; le logiciel montre ce qui a été reçu depuis.`,
        `**Un remerciement.** Un message part à chaque soutien reçu. Personne n’est oublié.`,
        `**Un état simple.** Par saison et par action : ce qui a été reçu, de qui, et pour quoi. Le bureau peut le montrer tel quel.`,
      ], after: [
        `Le logiciel tient cette liste ; il ne décide de rien.`,
      ] },
      { heading: 'La vue du trésorier : cotisations attendues et reçues, par saison, une définition par chiffre', body: [
        `Le trésorier n’a pas besoin d’un tableau de bord chargé. Il lui faut quelques chiffres, toujours calculés de la même façon.`,
      ], list: [
        `**Cotisations attendues.** Le total des cotisations appelées pour la saison, selon ce que l’association a décidé.`,
        `**Cotisations reçues.** Ce qui est noté « payée », en ligne et en espèces, avec la date.`,
        `**Ce qui reste.** Les cotisations appelées et non payées, avec le nom de chaque adhérent, et non un simple total.`,
        `**Par saison, par section.** Les mêmes chiffres, découpés de la même façon, d’une saison à l’autre.`,
        `**Les soutiens reçus.** Par action, comme dans la section précédente.`,
        `**Une définition par chiffre.** « Adhérent » veut-il dire inscrit, ou à jour de cotisation ? Le bureau choisit une fois, et le logiciel l’écrit à côté du chiffre.`,
        `**Un export.** Tout chiffre s’ouvre en liste, et toute liste s’exporte vers un tableur.`,
      ], after: [
        `Cette vue aide le trésorier à suivre et à présenter. Elle ne remplace pas la tenue des comptes de l’association, que cette page ne traite pas.`,
      ] },
      { heading: 'Rôles, journal et passation : ce qui reste quand le bureau change', body: [
        `Un bureau change, et c’est une bonne chose. Ce qui ne doit pas changer, c’est l’endroit où sont la liste, les reçus et les accès.`,
        `**Choisissez un moment de l’année : le dessin montre ce que fait le logiciel à ce moment, et ce qui se perd sans lui.**`,
      ], visual: 'moments', after: [
        `Ces trois moments sont des exemples construits : la rentrée et les renouvellements, le jour d’un événement, le changement de bureau. Le troisième est celui où une association perd le plus, sans que personne l’ait voulu.`,
        `Le détail des rôles et du journal a sa page : [rôles, droits et journal d’audit, qui voit quoi et qui modifie quoi](${L.roles}). Voici ce qui rend une passation simple.`,
      ], ordered: [
        `**Un compte par personne.** Pas de mot de passe partagé dans un groupe. Chacun entre avec le sien.`,
        `**Des rôles.** Le président voit tout. Le secrétaire gère les adhérents et les messages. Le trésorier gère les cotisations et les soutiens. L’entraîneur ou le responsable de section voit sa section. L’adhérent voit sa fiche.`,
        `**Un journal.** Qui a modifié une fiche, noté un paiement ou envoyé un message, et quand. Ce n’est pas de la méfiance : c’est ce qui permet de comprendre une erreur.`,
        `**Des comptes au nom de l’association.** Le site, le logiciel, le nom de domaine et les boîtes mail sont ouverts au nom de l’association, pas à celui d’un bénévole.`,
        `**Une passation en une séance.** Le bureau sortant retire ses accès, le nouveau reçoit les siens. La liste, les reçus et l’historique ne bougent pas.`,
        `**Une courte notice.** Elle dit où est quoi, et qui appeler en cas de panne.`,
      ] },
      { heading: 'Le nom de domaine, l’hébergement et les boîtes mail, au nom de l’association', body: [
        `Trois choses doivent appartenir à l’association dès le premier jour. Ce sont elles qui se perdent le plus facilement quand un bénévole s’en va.`,
      ], list: [
        `**Le nom de domaine.** L’adresse du site. Il est déposé au nom de l’association, avec une adresse mail de contact que le bureau peut lire.`,
        `**L’hébergement.** Là où vivent le site et le logiciel. Le compte est ouvert au nom de l’association ; le prestataire y travaille avec un accès que l’on peut retirer.`,
        `**Les boîtes mail.** Des adresses de fonction, au nom de domaine de l’association : le contact, la présidence, le secrétariat, la trésorerie. Elles passent d’un bureau au suivant.`,
        `**Les dates qui expirent.** Le nom de domaine et l’hébergement se renouvellent. La date est notée, et plus d’une personne est prévenue.`,
        `**Une liste des accès.** Tenue par le secrétaire : quel compte, à quel nom, qui y a accès.`,
        `**Un entretien régulier.** Les mises à jour et les sauvegardes sont le travail de quelqu’un, écrit quelque part.`,
      ], after: [
        `Chaque point a sa page : [nom de domaine et hébergement, qui possède quoi](${L.domaine}), [la messagerie professionnelle sur votre nom de domaine](${L.messagerie}) et [la maintenance d’un site web, ce qu’il faut faire chaque mois](${L.maintenance}).`,
      ] },
      { heading: 'Où un outil standard suffit, et où il s’arrête', body: [
        `Une association n’a pas toujours besoin d’un logiciel écrit pour elle. Souvent, des outils simples suffisent, et c’est une bonne nouvelle.`,
      ], list: [
        `**Un site simple, monté avec un créateur de site.** Il suffit pour présenter l’association, publier le calendrier et donner un contact. Il s’arrête quand il faut un espace adhérent, des cotisations suivies ou des inscriptions avec des places.`,
        `**Un tableur pour une petite liste.** Dans notre exemple construit, une association de trente adhérents tient très bien dans un tableur, s’il n’en existe qu’une copie et qu’une seule personne le remplit. Il s’arrête quand plusieurs personnes le modifient, ou quand il faut dire qui a payé sans recouper.`,
        `**Un formulaire en ligne.** Il suffit pour recueillir des inscriptions. Il s’arrête quand les réponses doivent devenir des fiches, des cotisations et des reçus.`,
        `**Un groupe de discussion.** Il suffit pour se parler. Il s’arrête quand une annonce doit arriver à une section seulement, ou rester lisible plus tard.`,
        `**Un outil standard pour associations.** Il existe des logiciels prêts à l’emploi qui font l’adhésion, les cotisations et les événements. Ils conviennent quand votre façon de faire ressemble à ce qu’ils prévoient. Vérifiez, sur leurs propres pages, la langue arabe, le paiement que vous pouvez utiliser, et l’export de vos données.`,
      ], after: [
        `Pour le site lui-même, le choix entre un outil standard et un site écrit pour vous est détaillé ici : [créer un site WordPress, une boutique louée ou un site sur mesure, comment choisir](${L.wp}).`,
      ] },
      { heading: 'Outil standard pour associations ou plateforme sur mesure : cinq questions pour décider', body: [
        `Le choix ne dépend pas de la taille seule. Il dépend de ce que l’association fait, et de la personne qui s’en occupera.`,
      ], list: [
        `**Combien d’adhérents, et combien de personnes touchent à la liste ?** Une petite liste tenue par une personne se contente d’un tableur. Une liste que plusieurs personnes modifient demande une fiche par adhérent.`,
        `**Avez-vous des sections, des équipes ou des catégories d’âge ?** Si chaque responsable doit voir sa liste et pas celle des autres, il faut des rôles. Un outil standard en prévoit souvent ; vérifiez qu’ils ressemblent aux vôtres.`,
        `**Voulez-vous l’adhésion en ligne, et le paiement en ligne ?** L’adhésion en ligne est simple. Le paiement dépend de ce que l’association peut utiliser : vérifiez-le auprès du prestataire de paiement avant de choisir l’outil.`,
        `**Organisez-vous des événements avec des places ?** Quelques événements par saison se gèrent avec un formulaire. Des inscriptions fréquentes, avec liste d’attente et présence, demandent un outil fait pour cela.`,
        `**Avez-vous plusieurs antennes ?** Plusieurs villes, plusieurs bureaux locaux, des chiffres à regrouper : c’est le cas où un outil standard atteint le plus vite sa limite.`,
      ], after: [
        `Si vos réponses restent simples, prenez un outil standard, et gardez ce qui rend un changement possible : le nom de domaine au nom de l’association, et un export régulier de la liste. Si vos règles ne rentrent dans aucun outil, une plateforme sur mesure se justifie.`,
      ] },
      { heading: 'Ce qui tourne mal : trois erreurs', body: [
        `Les sites et les fichiers d’association qui finissent mal se ressemblent.`,
      ], list: [
        `**Un site que personne ne met à jour.** Le calendrier affiche la saison passée. Le visiteur conclut que l’association n’existe plus. Le remède n’est pas technique : une personne nommée, et un écran d’édition qu’elle sait utiliser.`,
        `**Une liste en trois versions.** Chacun corrige la sienne. Le remède : une seule liste, en ligne, où chacun entre avec son compte.`,
        `**Tout rattaché au compte personnel d’un bénévole.** Le site, le nom de domaine, la page, le fichier. Le jour où il s’en va, tout s’en va avec lui. Le remède : des comptes au nom de l’association, dès le premier jour.`,
      ], after: [
        `Aucune de ces erreurs ne vient d’une mauvaise volonté. Si l’accès au nom de domaine est déjà perdu, voici par où commencer : [reprendre la main sur son nom de domaine et son hébergement](${L.domaine}).`,
      ] },
      { heading: 'Les meilleurs sites et logiciels pour associations, les meilleures agences pour créer le site : comment juger', body: [
        `Quel est le meilleur site web pour association, quel est le meilleur logiciel de gestion d’association, et quelle est la meilleure agence pour créer le site ? Nous ne classons personne ici : la réponse dépend du nombre d’adhérents, de vos sections, de vos événements et de la personne qui tiendra l’outil. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Top agences de création de site web en Algérie](${L.topweb}) : des agences, avec des sites livrés vérifiables.`,
        `[Les agences web en Algérie](${L.agences}) : une liste sourcée d’agences web.`,
        `[Les hébergeurs web et cloud en Algérie](${L.hebergeurs}) : une liste sourcée d’hébergeurs web et cloud.`,
        `[Le nom de domaine .dz](${L.dz}) : les registrars agréés, et des chiffres.`,
        `[Les solutions de paiement en ligne en Algérie](${L.listPay}) : une liste sourcée de solutions de paiement en ligne.`,
        `[API SMS et SMS professionnel en Algérie](${L.listSms}) : une liste sourcée d’API SMS et de SMS professionnel.`,
      ], after: [
        `Pour juger un outil ou un prestataire, huit questions valent mieux qu’un classement.`,
      ], ordered: [
        `**L’outil existe-t-il en arabe et en français, jusqu’aux mails envoyés ?** Demandez à voir un formulaire et un reçu dans les deux langues.`,
        `**Peut-on le voir sur un téléphone ?** Ouvrez vous-même la page d’adhésion, hors du bureau.`,
        `**À quel nom seront ouverts le nom de domaine, l’hébergement et les comptes ?** La réponse attendue : celui de l’association.`,
        `**Comment une cotisation en espèces est-elle notée ?** Faites-vous montrer le geste, du paiement au reçu.`,
        `**Qui voit quoi ?** Demandez à voir l’écran d’un responsable de section, puis celui d’un adhérent.`,
        `**Que se passe-t-il quand le bureau change ?** Demandez comment on retire un accès, et comment on en ouvre un.`,
        `**Comment sort-on ?** Demandez un export de la liste des adhérents, des cotisations et des inscriptions, dans un fichier que vous savez ouvrir.`,
        `**Que se passe-t-il après la mise en service ?** Qui fait les mises à jour et les sauvegardes, et où est-ce écrit.`,
      ] },
      { heading: 'Symloop : une société à consulter quand il faut à l’association une plateforme écrite pour elle', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre association. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les pages, les fonctions, les langues, l’hébergement, la reprise de la liste des adhérents et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un outil standard couvre déjà votre besoin, commencez par lui. Pour un site vitrine seul, une agence web des listes ci-dessus sera mieux placée.`,
        `Pour le détail : [plateformes web et logiciels sur mesure](${L.soft}), [applications mobiles](${L.mobile}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : ce que fait l’association, l’outil déjà en place, et ce qui vous bloque aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Site web pour association : que doit-il contenir ?', a: `Des pages publiques qui répondent aux questions d’un nouveau venu : qui nous sommes, nos activités, le calendrier, les actualités, comment adhérer, comment aider, qui contacter, et les documents que l’association choisit de publier. En arabe et en français, lisibles sur un téléphone. Derrière ces pages, quand l’association grandit, un logiciel de gestion tient les adhérents, les cotisations et les événements.` },
        { q: 'Qu’est-ce qu’un logiciel de gestion d’association ?', a: `C’est l’outil que le bureau et les adhérents utilisent derrière le site. Il tient une fiche par adhérent, l’état de chaque cotisation (appelée, payée, en retard, reçu envoyé), les inscriptions aux événements avec les places et la liste d’attente, les sections, les bénévoles, les messages par groupe, les soutiens reçus, et un journal de ce qui a été fait. On le cherche souvent sous les mots « logiciel association » ou « logiciel gestion association ».` },
        { q: 'Comment créer un site pour une association ?', a: `Commencez par la liste des questions qu’un nouveau venu se pose, et écrivez une page par question. Déposez le nom de domaine au nom de l’association, pas à celui d’un bénévole. Pour un site simple, un créateur de site ou une agence web suffit. Nommez enfin la personne qui tiendra le calendrier et les actualités à jour : un site que personne ne met à jour dessert l’association.` },
        { q: 'Une page sur un réseau social ne suffit-elle pas ?', a: `Elle est utile pour montrer la vie de l’association, et il faut la garder. Mais elle ne répond pas d’un coup à « comment adhérer », « quand est la prochaine activité » ou « qui appeler » : il faut faire défiler, ou demander. Et elle est souvent rattachée au compte personnel d’un bénévole. Le site donne les réponses à un endroit fixe, qui appartient à l’association.` },
        { q: 'Un tableur suffit-il pour gérer les adhérents ?', a: `Oui, pour une petite liste tenue par une seule personne, en une seule copie : dans notre exemple construit, une association de trente adhérents s’en contente très bien. Il s’arrête quand plusieurs personnes le modifient, quand il en existe plusieurs versions, ou quand répondre à « qui a payé cette année ? » demande de recouper le fichier, un cahier et des messages.` },
        { q: 'Comment suivre les cotisations, y compris celles payées en espèces ?', a: `Chaque cotisation a un état : appelée, payée, en retard, reçu envoyé. Un paiement en espèces se note tout de suite, sur le téléphone de la personne qui encaisse, avec la date et le nom ; l’adhérent reçoit son reçu, et le trésorier voit le paiement dans la même liste que les paiements en ligne. Le logiciel montre aussi les espèces encaissées et pas encore remises au trésorier.` },
        { q: 'Une association peut-elle encaisser ses cotisations en ligne ?', a: `Le mécanisme est connu : une page de paiement, une confirmation envoyée par le prestataire, puis un reçu. Ce qu’une association peut utiliser se vérifie auprès du prestataire de paiement, avant de construire quoi que ce soit. Cette page ne liste ni les moyens de paiement, ni leurs conditions.` },
        { q: 'Comment gérer les inscriptions à un événement ?', a: `Avec une page par événement, un nombre de places, et une inscription qui se ferme d’elle-même quand la dernière place est prise. Les suivants vont en liste d’attente, et le premier est prévenu quand une place se libère. Le jour même, un bénévole pointe les présents sur son téléphone. La liste reste ensuite, pour le bilan.` },
        { q: 'Que se passe-t-il quand le bureau change ?', a: `Rien ne doit se perdre. Si chaque personne a son propre compte, le bureau sortant retire ses accès et le nouveau reçoit les siens. La liste, les reçus, les messages envoyés et l’historique restent au même endroit. Cela suppose que le site, le logiciel, le nom de domaine et les boîtes mail soient ouverts au nom de l’association, et non à celui d’une personne.` },
        { q: 'Le site doit-il être en arabe et en français ?', a: `Souvent, oui : une partie des adhérents et des parents lit l’arabe, une autre le français. Les deux langues doivent alors être complètes, jusqu’au formulaire d’adhésion et aux mails envoyés, chacune à sa propre adresse. L’arabe se lit de droite à gauche, ce qui se prévoit dès la maquette.` },
        { q: 'Outil standard pour associations ou plateforme sur mesure : comment choisir ?', a: `Posez cinq questions : combien d’adhérents et combien de personnes touchent à la liste, avez-vous des sections ou des équipes, voulez-vous l’adhésion et le paiement en ligne, organisez-vous des événements avec des places, avez-vous plusieurs antennes. Si vos réponses restent simples, prenez un outil standard et gardez un export régulier de vos données. Si vos règles ne rentrent dans aucun outil, une plateforme sur mesure se justifie.` },
        { q: 'Qui peut créer un site web pour association ou un logiciel de gestion d’association en Algérie, et combien cela coûte-t-il ?', a: `Un site simple se demande à une agence web ou à un indépendant qui en a l’habitude. Une plateforme écrite pour l’association se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une plateforme web, une application mobile ou un logiciel sur mesure ; pour un site vitrine seul, une agence web sera mieux placée. Cette page ne donne aucun prix : il dépend de ce qui est construit, de l’outil et de l’entretien, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Ce qui manque, c’est un endroit qui appartient à l’association, et non à une personne.' },
      { after: 5, text: 'Avec un état par cotisation, « qui a payé cette année ? » se lit d’un coup d’œil.' },
    ],
    cta: { eyebrow: 'Le site et le logiciel de votre association', title: 'Parlons de ce que votre association doit pouvoir faire', body: 'Envoyez trois lignes : ce que fait l’association, l’outil déjà en place, et ce qui vous bloque aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association/', kind: 'Assemblée générale', name: 'Application de vote en ligne : la liste avant le décompte' },
      { href: L.wp, kind: 'Choisir l’outil', name: 'Site : outil standard, boutique louée ou sur mesure, comment choisir' },
      { href: L.vitrine, kind: 'Site vitrine', name: 'Le site vitrine qui ne ramène aucune demande' },
      { href: L.multilingue, kind: 'Langues', name: 'Site multilingue : arabe, français, anglais, une adresse par langue' },
      { href: L.formulaire, kind: 'Formulaire', name: 'Faire un formulaire en ligne : inscriptions, doublons, accusé de réception' },
      { href: L.billetterie, kind: 'Événements', name: 'Créer une plateforme de billetterie en ligne : du billet à la porte' },
      { href: L.salle, kind: 'Club', name: 'Application de salle de sport : abonnement, accès, renouvellement' },
      { href: '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/', kind: 'Équipes', name: 'Logiciel club de sport : équipes, convocations, matchs, terrains, dossiers des joueurs' },
      { href: L.domaine, kind: 'Comptes', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Maintenance d’un site web : ce qu’il faut faire chaque mois' },
      { href: L.roles, kind: 'Rôles', name: 'Rôles, droits et journal d’audit : qui voit quoi, qui modifie quoi' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Parler du site ou du logiciel de votre association' },
    ] },
  },
  en: {
    kind: 'Website for an association · Association management software · Members, dues, events · Algeria · 2027', title: 'Website for an association in Algeria (2027): members, dues, events and the association’s management software, what the site contains and what the software does behind it',
    dek: 'A website for an association in Algeria (“site web pour association”): what the public site contains, and what the management software does behind it. The pages and the question each one answers; Arabic and French, on a phone; joining online and one file per member; dues followed one by one, online and in cash alike; the members’ space; events, places and attendance on the day; sections and local branches; volunteers; messages by group; gifts and sponsors; the treasurer’s view; roles, the log and the hand-over when the committee changes; the domain name and the mailboxes in the association’s name; where a standard tool is enough, how to decide, what goes wrong, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '19 min read', author: 'Symloop', about: ['Website for an association', 'Association software', 'Association management software', 'Create a site for an association', 'Website creation for an association', 'Website for a sports association', 'Association website', 'Best website for an association'],
    intro: [
      `**A website for an association (“site web pour association” in French) is first of all the place where a newcomer finds, alone, who you are, how to join, when the next activity takes place and who to call.** Behind it, management software holds what the association carries by hand today: the list of members, the dues, the registrations to events, and the memory when the committee changes.`,
      `This page is for the president, the secretary or the treasurer of an association in Algeria: a sports club, a cultural or professional association, a parents’ association, an alumni association, a charity. You may have searched for “site web pour association”, “logiciel association”, “logiciel gestion association”, “créer un site pour une association” or “website for a sports association”. It says what the site contains, what the software does, where a standard tool is enough, and how to decide.`,
      `**It gives no price, no dues amount and no market figure. It covers neither law, nor tax, nor accounting. Collecting money and publishing accounts follow rules this page does not cover: the software only records what the association decides and does. Every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'The page on a social network, the list in three versions, registrations by message: six scenes', body: [
        `Here are six situations built for the example. Everything in them is invented: they are constructed examples. Many committees will still recognise their own association.`,
      ], list: [
        `**The page and the group.** The association lives on a social network page and in a group chat on the phone. A newcomer scrolls through the posts without finding how to join, when the next activity takes place, or who to call.`,
        `**The list in three versions.** The list of members is a spreadsheet on the treasurer’s computer. The secretary has another copy, and last season’s is still going round. They no longer say the same thing.`,
        `**“Who has paid this year?”** Nobody can answer in one minute. The file, the notebook kept at the office and the messages have to be opened, then cross-checked.`,
        `**Registrations by message.** For an outing or a tournament, registrations arrive by message, on several people’s phones. They are counted by hand the day before, and the last place is promised twice.`,
        `**The committee changes.** The passwords, the list and the history are in the phone and the computer of the former committee. Nothing is hidden: that is simply where everything was kept.`,
        `**The sponsor asks for a page.** A partner wants a clear page that says what the association does, and for whom. There is none: photos are sent instead.`,
      ], after: [
        `None of these scenes comes from a fault. Volunteers did their best, with the tools they had at hand. What is missing is a place that belongs to the association, and not to a person: a site everyone can read, and a register the next committee will find again. This page describes both.`,
      ] },
      { heading: 'The short answer: what a website for an association contains, and what the management software does behind it', body: [
        `A website for an association has two halves. The first can be seen: the public pages. The second cannot: it is the association’s management software, used only by the committee and the members.`,
      ], list: [
        `**The public site** answers a newcomer’s questions: who we are, our activities, the calendar, the news, how to join, how to help, who to contact, and the documents the association chooses to publish. In Arabic and in French, readable on a phone.`,
        `**Joining and dues.** An online form, one file per member, a member number, a renewal each season, and for each dues a status: called, paid, late, receipt sent.`,
        `**Events and activities.** A registration, a number of places, a waiting list, and attendance ticked on the day with a phone.`,
        `**The association’s memory.** Roles (president, secretary, treasurer, section head, member), a log of what was done, and accounts opened in the association’s name, so that the next committee finds everything.`,
        `**When in doubt, start small.** A simple site and a well-kept spreadsheet are enough for a small association. The software is justified when the list, the dues and the registrations no longer fit in one file.`,
      ], after: [
        `**Who can do it in Algeria?** A simple site is asked of a web agency or a freelancer used to it. A platform written for the association is asked of a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for a web platform, a mobile app or custom software; this page also points to sourced lists of agencies and companies, with no ranking.`,
        `Whether you searched for “logiciel association”, “création site web pour association” or “association website”, what follows details each point. It starts with the public site.`,
      ] },
      { heading: 'The public site: eight pages, and the question each one answers', body: [
        `A newcomer arrives with simple questions. Each page of the site settles one, at any hour, without disturbing anyone.`,
        `**Switch the pages on: on the phone screen, each page settles one question; each missing page sends the question to a volunteer.**`,
      ], visual: 'ecran', after: [
        `In this constructed example, six pages are offered and three are online at the start: “About us”, “News” and “Contact”. The other three are missing, and their questions go elsewhere: the calendar is looked for in the group chat, joining is asked of the secretary, and how to help is asked of the president.`,
        `The drawing does not count visitors: it shows where a question goes when the page does not exist. Here are the pages, one by one, with two more than the drawing.`,
      ], ordered: [
        `**About us.** What the association does, for whom, where, and who sits on the committee. It is also the page a partner or a sponsor will read first.`,
        `**Our activities.** One short page per activity or per section: who it is for, where and when it takes place, and who is in charge.`,
        `**The calendar.** The coming dates, with the place and the time. A past date leaves the list by itself.`,
        `**The news.** A few lines and photos after each activity. It is what shows that the association is alive.`,
        `**Join.** The conditions set by the association, the steps, and the form.`,
        `**Help us.** Becoming a volunteer, lending equipment, supporting an action: what the association accepts, and who to speak to.`,
        `**Contact.** An address, a map, a number, an email address of the association, and the hours when someone answers.`,
        `**The documents.** Those the association chooses to publish, kept in one place, with their date.`,
      ] },
      { heading: 'In Arabic and in French, readable on a phone', body: [
        `Many members and parents will open the site on a phone, often from a link received by message. Some read Arabic, others French.`,
      ], list: [
        `**Two complete languages.** Each page exists in Arabic and in French, including the joining form, the error messages and the emails sent.`,
        `**One address per language.** The Arabic page and the French page each have their own. A shared link opens the right language.`,
        `**Arabic reads from right to left.** The menu, the forms and the tables turn with the text. That is planned from the mock-up.`,
        `**The phone first.** Large buttons, little text per screen, and the “Join” or “Register” button always visible.`,
        `**Light pages.** Photos are reduced before being published: a heavy page opens badly on an average connection.`,
        `**A simple editing screen.** The secretary or a volunteer must be able to publish a piece of news from a phone, without calling anyone.`,
      ], after: [
        `Each of these points has its page: [the multilingual site, one address per language](${L.multilingue}), and [the brochure site, weight of the pages and contact on every screen](${L.vitrine}).`,
      ] },
      { heading: 'Joining online: a form, a file, a member number, a renewal', body: [
        `Joining is the first act the software takes charge of. It starts with a form, and ends with a file the whole committee can find again.`,
      ], list: [
        `**A short form.** Only what the association needs: the identity, a phone number, the section or activity chosen, and, for a child, the parent to reach.`,
        `**One file per member.** The form creates one file, and only one. If the person already exists, the software offers to find that file rather than create a second one.`,
        `**A member number.** It stays the same from one season to the next. It is what links the file, the dues, the receipts and the registrations.`,
        `**Approval by the committee.** The association decides who approves a membership, and at which step. The software shows the requests waiting.`,
        `**A renewal each season.** The member confirms the information instead of typing everything again. Someone who does not renew stays in the history, without being counted in the season.`,
        `**Paper remains possible.** A membership taken at the office is entered on the same screen. There is only one list.`,
      ], after: [
        `A well-made form avoids duplicates, unreadable requests and lost messages: [making an online form, from registrations to the acknowledgement](${L.formulaire}). If a list already exists in a spreadsheet, it can be taken over: [taking your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Dues, member by member: called, paid, late, receipt sent', body: [
        `A dues payment is not a ticked box in a table. It goes through statuses, and it is the status that answers the question “who has paid this year?”.`,
        `**Change the number of members: the season’s roll fills up, and the drawing says what a spreadsheet can still tell at that size.**`,
      ], visual: 'registre', after: [
        `In this constructed example, each row of 30 cards has 18 dues paid, 6 called, 4 late and 2 not renewed. That split is invented for the drawing: it is not a measurement, and yours is read in your own list. With 120 members, still in this constructed example, that makes 72 paid, 24 called, 16 late and 8 not renewed.`,
        `What the drawing shows is not that split. It is that with one status per dues, the answer is read at a glance, whatever the size. In a spreadsheet in three copies, it takes cross-checking. Here are the statuses, and what the software does with each.`,
      ], ordered: [
        `**Called.** At the start of the season, the software prepares each member’s dues, according to what the association has decided: per person, per family, per section.`,
        `**Paid.** The payment is recorded with its date, how it was made and the person who recorded it.`,
        `**Receipt sent.** The receipt goes by email or by message, and stays in the file. The member finds it again without asking.`,
        `**Late.** After the date set by the association, the dues change status. The software prepares a reminder; the committee decides to send it.`,
        `**Not renewed.** Last season’s member who has not renewed is neither deleted nor counted. That person stays in the history.`,
        `**Special cases.** Dues that are waived, reduced or paid in several parts are recorded as such, with the committee’s decision. They do not vanish from the count.`,
      ] },
      { heading: 'Paying online, or in cash at the office: the same care', body: [
        `Many dues are paid in cash, at the office or at the side of the pitch. That is normal, and the software must treat it as seriously as an online payment.`,
      ], list: [
        `**In cash.** The person who takes the money records it at once, on a phone: who, for which dues, on which day. The member receives a receipt, and the treasurer sees the payment.`,
        `**Online.** The mechanism is always the same: the member is sent to a payment page, the payment provider confirms, and the software sets the dues to “paid” then sends the receipt.`,
        `**What an association can use.** That is checked with the payment provider, before building anything. This page lists neither payment methods nor their conditions.`,
        `**One list.** Online payments and cash arrive in the same place. Otherwise, the treasurer goes back to cross-checking two files.`,
        `**What is still to be handed in.** The software says which cash was taken, by whom, and has not yet been handed to the treasurer.`,
      ], after: [
        `How a payment page works, step by step: [integrating online payment into an application](${L.paiement}). To place the players, see the sourced list of [online payment solutions](${L.listPay}).`,
      ] },
      { heading: 'The members’ space: my card, my receipts, my registrations, the reserved documents', body: [
        `A members’ space saves the secretary from answering the same request again and again. The member finds there, alone, what concerns them.`,
      ], list: [
        `**My card.** A member card on screen, with the number, the season and the status of the dues. It is shown at the door of an activity.`,
        `**My receipts.** Each dues receipt, to download.`,
        `**My registrations.** The events the member is registered for, those where the member is on the waiting list, and those cancelled.`,
        `**My information.** A phone number or an address is corrected by the member. The committee sees the correction.`,
        `**The reserved documents.** Those the association keeps for its members: minutes, a schedule, a list of equipment.`,
        `**A simple sign-in.** A code received by message or by email, rather than a password nobody remembers.`,
        `**Each sees only their own.** A parent sees their children, a member sees their file. The server checks it, not the screen.`,
      ], after: [
        `The same principle serves a company for its customers: [creating a customer space, where each sees only their own](${L.espace}).`,
      ] },
      { heading: 'Events and activities: registration, places, waiting list, attendance on the day', body: [
        `An outing, a tournament, a workshop, an evening: each event has places, a closing date and a list of those present.`,
      ], list: [
        `**One page per event.** The date, the place, who it is for, and a button to register.`,
        `**Counted places.** When the last place is taken, registration closes by itself. Nobody promises a place that no longer exists.`,
        `**A waiting list.** The next ones sign up on it. When a place opens up, the first on the list is told.`,
        `**Reserved or open.** The association decides: only members whose dues are up to date, all members, or everyone.`,
        `**Attendance on the day.** At the door, a volunteer ticks those present on a phone, from the list or from the member card.`,
        `**After the event.** The list of those present stays. It serves the review, and inviting the same people next time.`,
      ], after: [
        `For an event open to the public with tickets, the subject has its page: [creating an online ticketing platform, from the ticket to the door](${L.billetterie}).`,
      ] },
      { heading: 'Sections, teams and local branches: each its own list, one single base', body: [
        `A club has teams and age groups. An association sometimes has sections, or local branches in several towns. Each wants its list, and the committee wants the whole list.`,
      ], list: [
        `**One member, one file, one or several sections.** The file is not copied into each section: it is attached to it.`,
        `**The head sees their section.** A coach sees the team, a branch head sees the branch. No more, no less.`,
        `**Age groups.** The software proposes them from the date of birth and the brackets set by the club. The head confirms.`,
        `**Slots per section.** Who trains where and when, with attendance noted at each session.`,
        `**Moving from one section to another.** The member changes team or branch without changing file, or number.`,
        `**Figures per section, a total for the committee.** The same definitions everywhere, otherwise the totals do not add up.`,
      ], after: [
        `For a club that also runs subscriptions and access to a hall, see [creating a gym app: subscription, access, renewal](${L.salle}).`,
      ] },
      { heading: 'Volunteers and tasks', body: [
        `An association rests on a few people who do a lot. The software does not replace them: it makes visible what is left to do, and by whom.`,
      ], list: [
        `**A list of volunteers.** What each one can do, when they are free, and how to reach them.`,
        `**Tasks per event.** Welcome, equipment, transport, photos: each task has a name, a time and a person.`,
        `**What is not yet taken.** Tasks with no volunteer appear first. It is the list the president looks at the day before.`,
        `**A reminder the day before.** Each volunteer receives what they accepted, with the time and the place.`,
        `**A history.** Who helped, and on which occasion. It is used to say thank you, and not to call the same people every time.`,
      ] },
      { heading: 'Writing to members: by email or by SMS, by group, with their consent', body: [
        `The group chat mixes everything: the important announcement, the replies, the photos. A message sent by the software reaches those it concerns, and only them.`,
      ], list: [
        `**By group.** A section, a team, the parents of an age group, those registered for an event, those whose dues are late.`,
        `**By email or by SMS.** Email for what is read and kept; SMS for what is short and urgent, such as a change of time.`,
        `**With their consent.** On joining, each person says by which channel they accept to be contacted, and can change their mind.`,
        `**A clear sender name.** The message goes out in the association’s name, from an address on its domain name.`,
        `**A trace.** The software keeps what was sent, to whom and when. The next committee knows what has already been announced.`,
      ], after: [
        `Which channel for which message, and why some do not arrive: [an application’s notifications, which channel for which message](${L.notifications}). For sending by SMS, see the sourced list [SMS API and business SMS](${L.listSms}).`,
      ] },
      { heading: 'Gifts and sponsors: what was given, what for, and a simple statement for the committee', body: [
        `When someone supports the association, two things matter afterwards: knowing what was given, and being able to show it to the committee.`,
      ], list: [
        `**One line per support.** Who, when, what: a sum, equipment, a service, a hall lent.`,
        `**What for.** The support is attached to what it was given for: an action, an event, a team, or the running of the association.`,
        `**What was announced, what arrived.** A sponsor announces a support at the start of the season; the software shows what has been received since.`,
        `**A thank-you.** A message goes out for each support received. Nobody is forgotten.`,
        `**A simple statement.** By season and by action: what was received, from whom, and what for. The committee can show it as it is.`,
      ], after: [
        `The software keeps that list; it decides nothing.`,
      ] },
      { heading: 'The treasurer’s view: dues expected and received, by season, one definition per figure', body: [
        `The treasurer does not need a crowded dashboard. A few figures are needed, always calculated the same way.`,
      ], list: [
        `**Dues expected.** The total of dues called for the season, according to what the association has decided.`,
        `**Dues received.** What is recorded as “paid”, online and in cash, with the date.`,
        `**What is left.** Dues called and not paid, with the name of each member, and not a mere total.`,
        `**By season, by section.** The same figures, cut the same way, from one season to the next.`,
        `**Supports received.** By action, as in the previous section.`,
        `**One definition per figure.** Does “member” mean registered, or up to date with dues? The committee chooses once, and the software writes it next to the figure.`,
        `**An export.** Every figure opens as a list, and every list exports to a spreadsheet.`,
      ], after: [
        `This view helps the treasurer to follow and to present. It does not replace the keeping of the association’s accounts, which this page does not cover.`,
      ] },
      { heading: 'Roles, log and hand-over: what stays when the committee changes', body: [
        `A committee changes, and that is a good thing. What must not change is the place where the list, the receipts and the access are kept.`,
        `**Choose a moment of the year: the drawing shows what the software does at that moment, and what is lost without it.**`,
      ], visual: 'moments', after: [
        `These three moments are constructed examples: the start of the season and renewals, the day of an event, the change of committee. The third is the one where an association loses the most, without anyone having wanted it.`,
        `The detail of roles and the log has its page: [roles, rights and audit log, who sees what and who changes what](${L.roles}). Here is what makes a hand-over simple.`,
      ], ordered: [
        `**One account per person.** No password shared in a group. Each person signs in with their own.`,
        `**Roles.** The president sees everything. The secretary manages members and messages. The treasurer manages dues and supports. The coach or section head sees the section. The member sees their file.`,
        `**A log.** Who changed a file, recorded a payment or sent a message, and when. It is not distrust: it is what makes a mistake understandable.`,
        `**Accounts in the association’s name.** The site, the software, the domain name and the mailboxes are opened in the association’s name, not a volunteer’s.`,
        `**A hand-over in one session.** The outgoing committee removes its access, the new one receives its own. The list, the receipts and the history do not move.`,
        `**A short note.** It says where everything is, and who to call if something breaks.`,
      ] },
      { heading: 'The domain name, the hosting and the mailboxes, in the association’s name', body: [
        `Three things must belong to the association from the first day. They are the ones most easily lost when a volunteer leaves.`,
      ], list: [
        `**The domain name.** The site’s address. It is registered in the association’s name, with a contact email address the committee can read.`,
        `**The hosting.** Where the site and the software live. The account is opened in the association’s name; the provider works there with an access that can be removed.`,
        `**The mailboxes.** Role addresses, on the association’s domain name: contact, the president’s office, the secretariat, the treasury. They pass from one committee to the next.`,
        `**The dates that expire.** The domain name and the hosting are renewed. The date is written down, and more than one person is warned.`,
        `**A list of access.** Kept by the secretary: which account, in whose name, who has access.`,
        `**Regular upkeep.** Updates and backups are someone’s job, written down somewhere.`,
      ], after: [
        `Each point has its page: [domain name and hosting, who owns what](${L.domaine}), [professional email on your domain name](${L.messagerie}) and [website maintenance, what to do every month](${L.maintenance}).`,
      ] },
      { heading: 'Where a standard tool is enough, and where it stops', body: [
        `An association does not always need software written for it. Often, simple tools are enough, and that is good news.`,
      ], list: [
        `**A simple site, made with a site builder.** It is enough to present the association, publish the calendar and give a contact. It stops when a members’ space, followed dues or registrations with places are needed.`,
        `**A spreadsheet for a small list.** In our constructed example, an association of thirty members fits very well in a spreadsheet, if there is only one copy and only one person fills it in. It stops when several people change it, or when saying who has paid takes cross-checking.`,
        `**An online form.** It is enough to collect registrations. It stops when the answers must become files, dues and receipts.`,
        `**A group chat.** It is enough to talk to each other. It stops when an announcement must reach one section only, or stay readable later.`,
        `**A standard tool for associations.** There are ready-made software products that do joining, dues and events. They fit when your way of working looks like what they plan for. Check, on their own pages, the Arabic language, the payment you can use, and the export of your data.`,
      ], after: [
        `For the site itself, the choice between a standard tool and a site written for you is detailed here: [creating a WordPress site, a rented shop or a custom site, how to choose](${L.wp}).`,
      ] },
      { heading: 'Standard tool for associations or custom platform: five questions to decide', body: [
        `The choice does not depend on size alone. It depends on what the association does, and on the person who will look after it.`,
      ], list: [
        `**How many members, and how many people touch the list?** A small list kept by one person is content with a spreadsheet. A list several people change calls for one file per member.`,
        `**Do you have sections, teams or age groups?** If each head must see their list and not the others’, roles are needed. A standard tool often plans for some; check that they look like yours.`,
        `**Do you want online joining, and online payment?** Online joining is simple. Payment depends on what the association can use: check it with the payment provider before choosing the tool.`,
        `**Do you run events with places?** A few events per season are handled with a form. Frequent registrations, with a waiting list and attendance, call for a tool made for that.`,
        `**Do you have several branches?** Several towns, several local committees, figures to bring together: that is the case where a standard tool reaches its limit fastest.`,
      ], after: [
        `If your answers stay simple, take a standard tool, and keep what makes a change possible: the domain name in the association’s name, and a regular export of the list. If your rules fit no tool, a custom platform is justified.`,
      ] },
      { heading: 'What goes wrong: three mistakes', body: [
        `Association sites and files that end badly look alike.`,
      ], list: [
        `**A site nobody updates.** The calendar shows last season. The visitor concludes that the association no longer exists. The remedy is not technical: a named person, and an editing screen that person knows how to use.`,
        `**A list in three versions.** Each person corrects their own. The remedy: one single list, online, where each person signs in with their account.`,
        `**Everything tied to a volunteer’s personal account.** The site, the domain name, the page, the file. The day that person leaves, everything leaves too. The remedy: accounts in the association’s name, from the first day.`,
      ], after: [
        `None of these mistakes comes from ill will. If access to the domain name is already lost, here is where to start: [taking back control of your domain name and your hosting](${L.domaine}).`,
      ] },
      { heading: 'The best sites and software for associations, the best agencies to create the site: how to judge', body: [
        `Which is the best website for an association, which is the best association management software, and which is the best agency to create the site? We rank nobody here: the answer depends on the number of members, your sections, your events and the person who will run the tool. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Top website creation agencies in Algeria](${L.topweb}): agencies, with checkable delivered sites.`,
        `[Web agencies in Algeria](${L.agences}): a sourced list of web agencies.`,
        `[Web hosting and cloud in Algeria](${L.hebergeurs}): a sourced list of web hosting and cloud providers.`,
        `[.dz domain names](${L.dz}): accredited registrars, and figures.`,
        `[Online payment solutions in Algeria](${L.listPay}): a sourced list of online payment solutions.`,
        `[SMS API and business SMS in Algeria](${L.listSms}): a sourced list of SMS API and business SMS.`,
      ], after: [
        `To judge a tool or a provider, eight questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the tool exist in Arabic and in French, down to the emails sent?** Ask to see a form and a receipt in both languages.`,
        `**Can it be seen on a phone?** Open the joining page yourself, away from the office.`,
        `**In whose name will the domain name, the hosting and the accounts be opened?** The expected answer: the association’s.`,
        `**How is a cash payment of dues recorded?** Have the act shown to you, from the payment to the receipt.`,
        `**Who sees what?** Ask to see the screen of a section head, then that of a member.`,
        `**What happens when the committee changes?** Ask how an access is removed, and how one is opened.`,
        `**How do we get out?** Ask for an export of the list of members, the dues and the registrations, in a file you know how to open.`,
        `**What happens after going live?** Who does the updates and the backups, and where it is written.`,
      ] },
      { heading: 'Symloop: a company to consult when the association needs a platform written for it', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your association’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The pages, the functions, the languages, the hosting, the takeover of the list of members and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If a standard tool already covers your need, start with it. For a brochure site alone, a web agency from the lists above will be better placed.`,
        `For the detail: [web platforms and custom software](${L.soft}), [mobile apps](${L.mobile}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: what the association does, the tool already in place, and what is blocking you today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'A website for an association: what should it contain?', a: `Public pages that answer a newcomer’s questions: who we are, our activities, the calendar, the news, how to join, how to help, who to contact, and the documents the association chooses to publish. In Arabic and in French, readable on a phone. Behind those pages, when the association grows, management software holds the members, the dues and the events.` },
        { q: 'What is association management software?', a: `It is the tool the committee and the members use behind the site. It holds one file per member, the status of each dues (called, paid, late, receipt sent), registrations to events with places and the waiting list, sections, volunteers, messages by group, supports received, and a log of what was done. It is often searched for under the words “logiciel association” or “logiciel gestion association”.` },
        { q: 'How do you create a site for an association?', a: `Start with the list of questions a newcomer asks, and write one page per question. Register the domain name in the association’s name, not a volunteer’s. For a simple site, a site builder or a web agency is enough. Finally, name the person who will keep the calendar and the news up to date: a site nobody updates does the association a disservice.` },
        { q: 'Is a page on a social network not enough?', a: `It is useful to show the life of the association, and it should be kept. But it does not answer at once “how to join”, “when is the next activity” or “who to call”: one has to scroll, or ask. And it is often tied to a volunteer’s personal account. The site gives the answers in a fixed place, which belongs to the association.` },
        { q: 'Is a spreadsheet enough to manage members?', a: `Yes, for a small list kept by one person, in one copy: in our constructed example, an association of thirty members is very well served by it. It stops when several people change it, when several versions exist, or when answering “who has paid this year?” means cross-checking the file, a notebook and messages.` },
        { q: 'How do you follow dues, including those paid in cash?', a: `Each dues has a status: called, paid, late, receipt sent. A cash payment is recorded at once, on the phone of the person who takes the money, with the date and the name; the member receives a receipt, and the treasurer sees the payment in the same list as online payments. The software also shows the cash taken and not yet handed to the treasurer.` },
        { q: 'Can an association collect its dues online?', a: `The mechanism is known: a payment page, a confirmation sent by the provider, then a receipt. What an association can use is checked with the payment provider, before building anything. This page lists neither payment methods nor their conditions.` },
        { q: 'How do you manage registrations to an event?', a: `With one page per event, a number of places, and a registration that closes by itself when the last place is taken. The next ones go on the waiting list, and the first is told when a place opens up. On the day, a volunteer ticks those present on a phone. The list stays afterwards, for the review.` },
        { q: 'What happens when the committee changes?', a: `Nothing should be lost. If each person has their own account, the outgoing committee removes its access and the new one receives its own. The list, the receipts, the messages sent and the history stay in the same place. That assumes the site, the software, the domain name and the mailboxes are opened in the association’s name, and not a person’s.` },
        { q: 'Should the site be in Arabic and in French?', a: `Often, yes: some members and parents read Arabic, others French. Both languages must then be complete, down to the joining form and the emails sent, each at its own address. Arabic reads from right to left, which is planned from the mock-up.` },
        { q: 'Standard tool for associations or custom platform: how to choose?', a: `Ask five questions: how many members and how many people touch the list, do you have sections or teams, do you want online joining and online payment, do you run events with places, do you have several branches. If your answers stay simple, take a standard tool and keep a regular export of your data. If your rules fit no tool, a custom platform is justified.` },
        { q: 'Who can create a website for an association or association management software in Algeria, and how much does it cost?', a: `A simple site is asked of a web agency or a freelancer used to it. A platform written for the association is asked of a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a web platform, a mobile app or custom software; for a brochure site alone, a web agency will be better placed. This page gives no price: it depends on what is built, on the tool and on the upkeep, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'What is missing is a place that belongs to the association, and not to a person.' },
      { after: 5, text: 'With one status per dues, “who has paid this year?” is read at a glance.' },
    ],
    cta: { eyebrow: 'Your association’s site and software', title: 'Let’s talk about what your association must be able to do', body: 'Send three lines: what the association does, the tool already in place, and what is blocking you today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association/', kind: 'General meeting', name: 'Online voting app: the list before the count' },
      { href: L.wp, kind: 'Choosing the tool', name: 'Website: standard tool, rented shop or custom, how to choose' },
      { href: L.vitrine, kind: 'Brochure site', name: 'The brochure site that brings in no request' },
      { href: L.multilingue, kind: 'Languages', name: 'Multilingual site: Arabic, French, English, one address per language' },
      { href: L.formulaire, kind: 'Form', name: 'Making an online form: registrations, duplicates, acknowledgement' },
      { href: L.billetterie, kind: 'Events', name: 'Creating an online ticketing platform: from the ticket to the door' },
      { href: L.salle, kind: 'Club', name: 'Gym app: subscription, access, renewal' },
      { href: '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/', kind: 'Teams', name: 'Sports club software: teams, call-ups, matches, pitches, player files' },
      { href: L.domaine, kind: 'Accounts', name: 'Domain name and hosting: who owns what' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Website maintenance: what to do every month' },
      { href: L.roles, kind: 'Roles', name: 'Roles, rights and audit log: who sees what, who changes what' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your association’s site or software' },
    ] },
  },
  ar: {
    kind: `موقع إلكتروني للجمعية · برنامج تسيير الجمعية · المنخرطون، الاشتراكات، النشاطات · الجزائر · ${I(2027)}`, title: 'موقع إلكتروني للجمعية في الجزائر (2027): المنخرطون، الاشتراكات، النشاطات وبرنامج تسيير الجمعية، ماذا يحتوي الموقع وماذا يفعل البرنامج خلفه',
    dek: 'موقع إلكتروني للجمعية في الجزائر: ما يحتويه الموقع العمومي، وما يفعله برنامج التسيير خلفه. الصفحات والسؤال الذي تجيب عنه كل واحدة؛ العربية والفرنسية، على الهاتف؛ الانخراط عبر الإنترنت وبطاقة لكل منخرط؛ الاشتراكات متابَعة واحداً واحداً، عبر الإنترنت أو نقداً؛ فضاء المنخرط؛ النشاطات والأماكن والحضور في اليوم نفسه؛ الفروع والمكاتب المحلية؛ المتطوعون؛ الرسائل حسب المجموعة؛ التبرعات والرعاة؛ نظرة أمين المال؛ الأدوار وسجلّ العمليات وتسليم المهام حين يتغيّر المكتب؛ اسم النطاق وصناديق البريد باسم الجمعية؛ أين تكفي أداة جاهزة، وكيف تقرّرون، وما الذي يسوء، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(19)} دقيقة قراءة`, author: I('Symloop'), about: ['موقع إلكتروني للجمعية', 'برنامج الجمعية', 'برنامج تسيير الجمعية', 'إنشاء موقع لجمعية', 'إنشاء موقع إلكتروني لجمعية', 'موقع لجمعية رياضية', 'موقع جمعية', 'أفضل موقع إلكتروني للجمعية'],
    intro: [
      `**الموقع الإلكتروني للجمعية (${I('site web pour association')}) هو أولاً المكان الذي يجد فيه القادم الجديد، وحده، من أنتم، وكيف ينخرط، ومتى النشاط القادم، وبمن يتصل.** وخلفه برنامج تسيير يمسك ما تحمله الجمعية اليوم بجهد أفرادها: قائمة المنخرطين، والاشتراكات، والتسجيلات في النشاطات، والذاكرة حين يتغيّر المكتب.`,
      `هذه الصفحة موجّهة إلى رئيس جمعية في الجزائر، أو كاتبها العام، أو أمين مالها: نادٍ رياضي، أو جمعية ثقافية أو مهنية، أو جمعية أولياء التلاميذ، أو جمعية قدماء التلاميذ، أو جمعية خيرية. وربما بحثتم عن «موقع إلكتروني للجمعية» أو «برنامج تسيير الجمعية» أو ${I('« site web pour association »')} أو ${I('« logiciel association »')} أو ${I('« logiciel gestion association »')}. وهي تقول ماذا يحتوي الموقع، وماذا يفعل البرنامج، وأين تكفي أداة جاهزة، وكيف تقرّرون.`,
      `**وهي لا تعطي أي سعر، ولا أي مبلغ اشتراك، ولا أي رقم عن السوق. ولا تتناول القانون ولا الجباية ولا المحاسبة. جمع المال ونشر الحسابات يخضعان لقواعد لا تغطيها هذه الصفحة: البرنامج لا يفعل إلا تسجيل ما تقرّره الجمعية وما تفعله. وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'الصفحة في شبكة اجتماعية، والقائمة في ثلاث نسخ، والتسجيلات بالرسائل: ستة مشاهد', body: [
        `هذه ست حالات مركَّبة للمثال. كل ما فيها مخترَع: هي أمثلة مركّبة. ومع ذلك ستعرف فيها مكاتب كثيرة جمعيتها.`,
      ], list: [
        `**الصفحة والمجموعة.** الجمعية تعيش في صفحة على شبكة اجتماعية وفي مجموعة محادثة على الهاتف. والقادم الجديد يتصفح المنشورات دون أن يجد كيف ينخرط، ولا متى النشاط القادم، ولا بمن يتصل.`,
        `**القائمة في ثلاث نسخ.** قائمة المنخرطين جدول على حاسوب أمين المال. وعند الكاتب العام نسخة أخرى، ونسخة الموسم الماضي ما زالت تتداول. ولم تعد النسخ تقول الشيء نفسه.`,
        `**«من دفع هذه السنة؟»** لا أحد يستطيع الجواب في دقيقة. يجب فتح الملف، ودفتر المقر، والرسائل، ثم المقارنة بينها.`,
        `**التسجيلات بالرسائل.** لخرجة أو لدورة رياضية، تصل التسجيلات بالرسائل، عند عدة أشخاص. تُعَدّ باليد عشية النشاط، ويُوعَد بالمكان الأخير مرتين.`,
        `**المكتب يتغيّر.** كلمات المرور والقائمة والسجلّ في هاتف المكتب السابق وحاسوبه. لا شيء مخفيّ: هناك فقط كان كل شيء محفوظاً.`,
        `**الراعي يطلب صفحة.** شريك يريد صفحة واضحة تقول ما تفعله الجمعية، ولمن. ولا توجد صفحة: فتُرسَل إليه صور.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه خطأ. المتطوعون فعلوا ما استطاعوا، بالأدوات التي كانت بين أيديهم. الناقص هو مكان تملكه الجمعية، لا شخص واحد: موقع يستطيع الجميع قراءته، وسجلّ يجده المكتب القادم. وهذه الصفحة تصف الاثنين.`,
      ] },
      { heading: 'الجواب المختصر: ماذا يحتوي الموقع الإلكتروني للجمعية، وماذا يفعل برنامج التسيير خلفه', body: [
        `للموقع الإلكتروني للجمعية نصفان. الأول يُرى: هو الصفحات العمومية. والثاني لا يُرى: هو برنامج تسيير الجمعية، ولا يستعمله إلا المكتب والمنخرطون.`,
      ], list: [
        `**الموقع العمومي** يجيب عن أسئلة القادم الجديد: من نحن، ونشاطاتنا، والرزنامة، والأخبار، وكيف ينخرط، وكيف يساعد، وبمن يتصل، والوثائق التي تختار الجمعية نشرها. بالعربية والفرنسية، ومقروء على الهاتف.`,
        `**الانخراط والاشتراكات.** استمارة عبر الإنترنت، وبطاقة لكل منخرط، ورقم منخرط، وتجديد في كل موسم، ولكل اشتراك حالة: مطلوب، مدفوع، متأخر، أُرسل الوصل.`,
        `**النشاطات.** تسجيل، وعدد أماكن، وقائمة انتظار، وحضور يُسجَّل في اليوم نفسه بهاتف.`,
        `**ذاكرة الجمعية.** أدوار (الرئيس، الكاتب العام، أمين المال، مسؤول الفرع، المنخرط)، وسجلّ لما أُنجز، وحسابات مفتوحة باسم الجمعية، حتى يجد المكتب القادم كل شيء.`,
        `**عند الشك، ابدؤوا بالقليل.** موقع بسيط وجدول ممسوك جيداً يكفيان جمعية صغيرة. والبرنامج مبرَّر حين لا تعود القائمة والاشتراكات والتسجيلات تسعها ملف واحد.`,
      ], after: [
        `**من يستطيع إنجازه في الجزائر؟** الموقع البسيط يُطلب من وكالة ويب أو من مستقل متعوّد عليه. والمنصة المكتوبة للجمعية تُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لمنصة ويب أو تطبيق جوال أو برنامج على المقاس؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر لوكالات وشركات، دون ترتيب.`,
        `سواء بحثتم عن «برنامج تسيير الجمعية» أو «إنشاء موقع لجمعية» أو «موقع جمعية»، فالبقية تفصّل كل نقطة. وهي تبدأ بالموقع العمومي.`,
      ] },
      { heading: 'الموقع العمومي: ثماني صفحات، والسؤال الذي تجيب عنه كل واحدة', body: [
        `القادم الجديد يأتي بأسئلة بسيطة. وكل صفحة في الموقع تحسم سؤالاً، في أي ساعة، دون إزعاج أحد.`,
        `**فعّلوا الصفحات: على شاشة الهاتف، كل صفحة تحسم سؤالاً؛ وكل صفحة غائبة تحيل السؤال إلى متطوع.**`,
      ], visual: 'ecran', after: [
        `في هذا المثال المركّب، تُقترح ست صفحات، وثلاث منها منشورة في البداية: «من نحن» و«الأخبار» و«اتصلوا بنا». والثلاث الأخرى غائبة، وأسئلتها تذهب إلى مكان آخر: الرزنامة يُبحث عنها في مجموعة المحادثة، والانخراط يُسأل عنه الكاتب العام، وطريقة المساعدة يُسأل عنها الرئيس.`,
        `الرسم لا يَعُدّ زواراً: هو يُظهر أين يذهب السؤال حين لا توجد الصفحة. وهذه هي الصفحات، واحدة واحدة، وفيها اثنتان أكثر من الرسم.`,
      ], ordered: [
        `**من نحن.** ما تفعله الجمعية، ولمن، وأين، ومن في المكتب. وهي أيضاً الصفحة التي يقرؤها الشريك أو الراعي أولاً.`,
        `**نشاطاتنا.** صفحة قصيرة لكل نشاط أو لكل فرع: لمن هو، وأين ومتى يُقام، ومن المسؤول عنه.`,
        `**الرزنامة.** التواريخ القادمة، مع المكان والساعة. والتاريخ الذي مضى يخرج من القائمة وحده.`,
        `**الأخبار.** بضعة أسطر وصور بعد كل نشاط. هذا ما يُظهر أن الجمعية حيّة.`,
        `**الانخراط.** الشروط التي حدّدتها الجمعية، والخطوات، والاستمارة.`,
        `**ساعدونا.** التطوع، أو إعارة عتاد، أو دعم عمل: ما تقبله الجمعية، ومن يُخاطَب.`,
        `**اتصلوا بنا.** عنوان، وخريطة، ورقم، وعنوان بريد إلكتروني للجمعية، والساعات التي يجيب فيها أحد.`,
        `**الوثائق.** ما تختار الجمعية نشره، في مكان واحد، مع تاريخ كل وثيقة.`,
      ] },
      { heading: 'بالعربية والفرنسية، ومقروء على الهاتف', body: [
        `كثير من المنخرطين والأولياء سيفتحون الموقع على الهاتف، وغالباً من رابط وصلهم في رسالة. بعضهم يقرأ العربية، وبعضهم الفرنسية.`,
      ], list: [
        `**لغتان كاملتان.** كل صفحة موجودة بالعربية والفرنسية، ومعها استمارة الانخراط، ورسائل الخطأ، والرسائل الإلكترونية المرسَلة.`,
        `**عنوان لكل لغة.** للصفحة العربية عنوانها وللصفحة الفرنسية عنوانها. والرابط المشترَك يفتح اللغة الصحيحة.`,
        `**العربية تُقرأ من اليمين إلى اليسار.** القائمة والاستمارات والجداول تنقلب مع النص. وهذا يُحسَب له منذ التصميم الأول.`,
        `**الهاتف أولاً.** أزرار كبيرة، ونص قليل في كل شاشة، وزر «الانخراط» أو «التسجيل» ظاهر دائماً.`,
        `**صفحات خفيفة.** الصور تُصغَّر قبل نشرها: الصفحة الثقيلة تُفتح بصعوبة باتصال متوسط.`,
        `**شاشة تحرير بسيطة.** يجب أن يستطيع الكاتب العام أو أحد المتطوعين نشر خبر من هاتفه، دون الاتصال بأحد.`,
      ], after: [
        `ولكل نقطة من هذه صفحتها: [الموقع متعدد اللغات، عنوان لكل لغة](${L.multilingue})، و[الموقع التعريفي، وزن الصفحات والتواصل في كل شاشة](${L.vitrine}).`,
      ] },
      { heading: 'الانخراط عبر الإنترنت: استمارة، وبطاقة، ورقم منخرط، وتجديد', body: [
        `الانخراط هو أول ما يتكفّل به البرنامج. يبدأ باستمارة، وينتهي ببطاقة يستطيع كل المكتب أن يجدها.`,
      ], list: [
        `**استمارة قصيرة.** فقط ما تحتاج إليه الجمعية: الهوية، ورقم هاتف، والفرع أو النشاط المختار، وللطفل، الوليّ الذي يُتصل به.`,
        `**بطاقة لكل منخرط.** الاستمارة تُنشئ بطاقة واحدة، لا أكثر. وإذا كان الشخص موجوداً من قبل، يقترح البرنامج إيجاد بطاقته بدل إنشاء ثانية.`,
        `**رقم منخرط.** يبقى هو نفسه من موسم إلى موسم. وهو الذي يربط البطاقة بالاشتراكات والوصولات والتسجيلات.`,
        `**مصادقة من المكتب.** الجمعية تقرّر من يصادق على الانخراط، وفي أي مرحلة. والبرنامج يُظهر الطلبات التي تنتظر.`,
        `**تجديد في كل موسم.** المنخرط يؤكّد معلوماته بدل إعادة كتابة كل شيء. ومن لا يجدّد يبقى في السجلّ، دون أن يُحسَب في الموسم.`,
        `**الورق يبقى ممكناً.** الانخراط الذي يُؤخذ في المقر يُدخَل في الشاشة نفسها. ليست هناك إلا قائمة واحدة.`,
      ], after: [
        `الاستمارة المتقنة تجنّب التكرار، والطلبات غير المقروءة، والرسائل الضائعة: [إنشاء استمارة عبر الإنترنت، من التسجيلات إلى إشعار الاستلام](${L.formulaire}). وإذا كانت قائمة موجودة في جدول، فهي تُستعاد: [استعادة بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'الاشتراكات، منخرطاً بعد منخرط: مطلوب، مدفوع، متأخر، أُرسل الوصل', body: [
        `الاشتراك ليس خانة مؤشَّراً عليها في جدول. هو يمرّ بحالات، والحالة هي التي تجيب عن سؤال «من دفع هذه السنة؟».`,
        `**غيّروا عدد المنخرطين: يمتلئ سجلّ الموسم، والرسم يقول ما يستطيع الجدول أن يقوله بعدُ عند هذا الحجم.**`,
      ], visual: 'registre', after: [
        `في هذا المثال المركّب، في كل صف من ${I(30)} بطاقة: ${I(18)} اشتراكاً مدفوعاً، و${I(6)} مطلوبة، و${I(4)} متأخرة، و${I(2)} غير مجدَّدين. وهذا التوزيع مخترَع للرسم: ليس قياساً، وتوزيعكم يُقرأ في قائمتكم. ومع ${I(120)} منخرطاً، دائماً في هذا المثال المركّب، يكون العدد ${I(72)} مدفوعة، و${I(24)} مطلوبة، و${I(16)} متأخرة، و${I(8)} غير مجدَّدة.`,
        `ما يُظهره الرسم ليس هذا التوزيع. هو أنه مع حالة لكل اشتراك، يُقرأ الجواب بنظرة واحدة، مهما كان الحجم. وفي جدول من ثلاث نسخ، يتطلب الجواب مقارنة. وهذه هي الحالات، وما يفعله البرنامج بكل واحدة.`,
      ], ordered: [
        `**مطلوب.** في بداية الموسم، يحضّر البرنامج اشتراك كل منخرط، حسب ما قرّرته الجمعية: لكل شخص، أو لكل عائلة، أو لكل فرع.`,
        `**مدفوع.** الدفع يُسجَّل مع تاريخه، وطريقته، والشخص الذي سجّله.`,
        `**أُرسل الوصل.** الوصل يذهب بالبريد الإلكتروني أو برسالة، ويبقى في البطاقة. والمنخرط يجده دون أن يطلبه من جديد.`,
        `**متأخر.** بعد التاريخ الذي حدّدته الجمعية، تتغيّر حالة الاشتراك. البرنامج يحضّر تذكيراً؛ والمكتب يقرّر إرساله.`,
        `**غير مجدَّد.** منخرط الموسم الماضي الذي لم يجدّد لا يُحذف ولا يُحسَب. يبقى في السجلّ.`,
        `**حالات خاصة.** الاشتراك المعفى منه، أو المخفَّض، أو المدفوع على مرات يُسجَّل كما هو، مع قرار المكتب. ولا يختفي من الحساب.`,
      ] },
      { heading: 'الدفع عبر الإنترنت، أو نقداً في المقر: العناية نفسها', body: [
        `كثير من الاشتراكات يُدفع نقداً، في المقر أو على حافة الملعب. وهذا أمر عادي، وعلى البرنامج أن يعامله بالجدّية نفسها التي يعامل بها الدفع عبر الإنترنت.`,
      ], list: [
        `**نقداً.** من يستلم المال يسجّله فوراً، على هاتفه: من، ولأي اشتراك، وفي أي يوم. المنخرط يستلم وصله، وأمين المال يرى الدفع.`,
        `**عبر الإنترنت.** الآلية هي نفسها دائماً: يُحال المنخرط إلى صفحة دفع، ومزوّد خدمة الدفع يؤكّد، والبرنامج ينقل الاشتراك إلى «مدفوع» ثم يرسل الوصل.`,
        `**ما تستطيع الجمعية استعماله.** هذا يُتحقَّق منه عند مزوّد خدمة الدفع، قبل بناء أي شيء. وهذه الصفحة لا تسرد وسائل الدفع ولا شروطها.`,
        `**قائمة واحدة.** الدفع عبر الإنترنت والدفع نقداً يصلان إلى المكان نفسه. وإلا عاد أمين المال إلى المقارنة بين ملفين.`,
        `**ما بقي للتسليم.** البرنامج يقول أي نقد استُلم، ومن استلمه، ولم يُسلَّم بعدُ لأمين المال.`,
      ], after: [
        `طريقة عمل صفحة الدفع، خطوة خطوة: [إدماج الدفع الإلكتروني في تطبيق](${L.paiement}). ولمعرفة الفاعلين، انظروا القائمة الموثَّقة المصادر لـ[حلول الدفع الإلكتروني](${L.listPay}).`,
      ] },
      { heading: 'فضاء المنخرط: بطاقتي، وصولاتي، تسجيلاتي، والوثائق المخصَّصة', body: [
        `فضاء المنخرط يُعفي الكاتب العام من الإجابة عن الطلب نفسه مرة بعد مرة. المنخرط يجد فيه وحده ما يخصّه.`,
      ], list: [
        `**بطاقتي.** بطاقة منخرط على الشاشة، فيها الرقم والموسم وحالة الاشتراك. وتُعرَض عند مدخل النشاط.`,
        `**وصولاتي.** كل وصل اشتراك، قابل للتحميل.`,
        `**تسجيلاتي.** النشاطات التي سجّل فيها المنخرط، والتي هو فيها في قائمة الانتظار، والتي ألغاها.`,
        `**معلوماتي.** رقم الهاتف أو العنوان يصحّحه المنخرط بنفسه. والمكتب يرى التصحيح.`,
        `**الوثائق المخصَّصة.** ما تخصّصه الجمعية لمنخرطيها: محضر، أو برنامج زمني، أو قائمة عتاد.`,
        `**دخول بسيط.** رمز يصل برسالة أو بالبريد الإلكتروني، بدل كلمة مرور لا يحفظها أحد.`,
        `**كل واحد لا يرى إلا ما يخصّه.** الوليّ يرى أبناءه، والمنخرط يرى بطاقته. والخادم هو الذي يتحقق من ذلك، لا الشاشة.`,
      ], after: [
        `والمبدأ نفسه يخدم المؤسسة مع زبائنها: [إنشاء فضاء للزبائن، كل واحد لا يرى إلا ما يخصّه](${L.espace}).`,
      ] },
      { heading: 'النشاطات: التسجيل، والأماكن، وقائمة الانتظار، والحضور في اليوم نفسه', body: [
        `خرجة، أو دورة رياضية، أو ورشة، أو أمسية: لكل نشاط أماكن، وتاريخ أقصى، وقائمة حاضرين.`,
      ], list: [
        `**صفحة لكل نشاط.** التاريخ، والمكان، ولمن هو، وزر للتسجيل.`,
        `**أماكن معدودة.** حين يُحجز المكان الأخير، يُغلق التسجيل وحده. ولا أحد يَعِد بمكان لم يعد موجوداً.`,
        `**قائمة انتظار.** من يأتي بعد ذلك يسجّل فيها. وحين يتحرّر مكان، يُعلَم الأول في القائمة.`,
        `**مخصَّص أو مفتوح.** الجمعية تقرّر: للمنخرطين الذين سدّدوا اشتراكهم فقط، أو لكل المنخرطين، أو للجميع.`,
        `**الحضور في اليوم نفسه.** عند المدخل، متطوع يسجّل الحاضرين على هاتفه، من القائمة أو من بطاقة المنخرط.`,
        `**بعد النشاط.** قائمة الحاضرين تبقى. وهي تفيد في الحصيلة، وفي دعوة الأشخاص أنفسهم في المرة القادمة.`,
      ], after: [
        `وللنشاط المفتوح للجمهور بتذاكر، للموضوع صفحته: [إنشاء منصة تذاكر عبر الإنترنت، من التذكرة إلى الباب](${L.billetterie}).`,
      ] },
      { heading: 'الفروع والفرق والمكاتب المحلية: لكل واحد قائمته، وقاعدة واحدة', body: [
        `للنادي فرق وفئات عمرية. وللجمعية أحياناً فروع، أو مكاتب محلية في عدة مدن. كل واحد يريد قائمته، والمكتب يريد القائمة كلها.`,
      ], list: [
        `**منخرط واحد، بطاقة واحدة، فرع أو عدة فروع.** البطاقة لا تُنسخ في كل فرع: هي تُربَط به.`,
        `**المسؤول يرى فرعه.** المدرّب يرى فريقه، ومسؤول المكتب المحلي يرى مكتبه. لا أكثر ولا أقل.`,
        `**الفئات العمرية.** البرنامج يقترحها انطلاقاً من تاريخ الميلاد ومن الشرائح التي حدّدها النادي. والمسؤول يؤكّد.`,
        `**حصص لكل فرع.** من يتدرّب أين ومتى، مع تسجيل الحضور في كل حصة.`,
        `**الانتقال من فرع إلى آخر.** المنخرط يغيّر فريقه أو مكتبه المحلي دون تغيير بطاقته ولا رقمه.`,
        `**أرقام لكل فرع، ومجموع للمكتب.** التعريفات نفسها في كل مكان، وإلا لم تتطابق المجاميع.`,
      ], after: [
        `وللنادي الذي يسيّر أيضاً اشتراكات ودخولاً إلى قاعة، انظروا [إنشاء تطبيق قاعة رياضة: الاشتراك، الدخول، التجديد](${L.salle}).`,
      ] },
      { heading: 'المتطوعون والمهام', body: [
        `الجمعية تقوم على أشخاص قليلين يفعلون الكثير. والبرنامج لا يعوّضهم: هو يُظهر ما بقي للإنجاز، ومن ينجزه.`,
      ], list: [
        `**قائمة المتطوعين.** ما يُحسنه كل واحد، ومتى يكون متاحاً، وكيف يُتصل به.`,
        `**مهام لكل نشاط.** الاستقبال، والعتاد، والنقل، والصور: لكل مهمة اسم، وساعة، وشخص.`,
        `**ما لم يُؤخذ بعد.** المهام التي لا متطوع لها تظهر أولاً. وهي القائمة التي ينظر فيها الرئيس عشية النشاط.`,
        `**تذكير عشية النشاط.** كل متطوع يستلم ما قبِله، مع الساعة والمكان.`,
        `**سجلّ.** من ساعد، وفي أي مناسبة. وهذا يفيد في الشكر، وفي ألّا يُتصل دائماً بالأشخاص أنفسهم.`,
      ] },
      { heading: 'مراسلة المنخرطين: بالبريد الإلكتروني أو بالرسائل القصيرة، حسب المجموعة، وبموافقتهم', body: [
        `مجموعة المحادثة تخلط كل شيء: الإعلان المهم، والردود، والصور. والرسالة التي يرسلها البرنامج تصل إلى من تخصّهم، وإليهم وحدهم.`,
      ], list: [
        `**حسب المجموعة.** فرع، أو فريق، أو أولياء فئة عمرية، أو المسجَّلون في نشاط، أو من تأخّر اشتراكهم.`,
        `**بالبريد الإلكتروني أو بالرسائل القصيرة.** البريد لما يُقرأ ويُحفَظ؛ والرسالة القصيرة لما هو قصير وعاجل، مثل تغيير ساعة.`,
        `**بموافقتهم.** عند الانخراط، يقول كل واحد بأي قناة يقبل أن يُتصل به، ويستطيع تغيير رأيه.`,
        `**اسم مرسِل واضح.** الرسالة تذهب باسم الجمعية، من عنوان على اسم نطاقها.`,
        `**أثر محفوظ.** البرنامج يحفظ ما أُرسل، ولمن، ومتى. والمكتب القادم يعرف ما سبق إعلانه.`,
      ], after: [
        `أي قناة لأي رسالة، ولماذا لا تصل بعض الرسائل: [إشعارات التطبيق، أي قناة لأي رسالة](${L.notifications}). وللإرسال بالرسائل القصيرة، انظروا القائمة الموثَّقة المصادر [واجهة الرسائل القصيرة والرسائل المهنية](${L.listSms}).`,
      ] },
      { heading: 'التبرعات والرعاة: ما الذي أُعطي، ولأجل ماذا، وكشف بسيط للمكتب', body: [
        `حين يدعم أحد الجمعية، يهمّ بعد ذلك أمران: معرفة ما أُعطي، والقدرة على عرضه على المكتب.`,
      ], list: [
        `**سطر لكل دعم.** من، ومتى، وماذا: مبلغ، أو عتاد، أو خدمة، أو قاعة مُعارة.`,
        `**لأجل ماذا.** الدعم يُربَط بما أُعطي لأجله: عمل، أو نشاط، أو فريق، أو سير الجمعية.`,
        `**ما أُعلن، وما وصل.** الراعي يعلن دعماً في بداية الموسم؛ والبرنامج يُظهر ما استُلم منذ ذلك.`,
        `**شكر.** رسالة تذهب عند كل دعم مستلَم. ولا يُنسى أحد.`,
        `**كشف بسيط.** حسب الموسم وحسب العمل: ما استُلم، وممن، ولأجل ماذا. والمكتب يستطيع عرضه كما هو.`,
      ], after: [
        `البرنامج يمسك هذه القائمة؛ ولا يقرّر شيئاً.`,
      ] },
      { heading: 'نظرة أمين المال: الاشتراكات المنتظَرة والمستلَمة، حسب الموسم، وتعريف واحد لكل رقم', body: [
        `أمين المال لا يحتاج إلى لوحة مزدحمة. يحتاج إلى بضعة أرقام، تُحسَب دائماً بالطريقة نفسها.`,
      ], list: [
        `**الاشتراكات المنتظَرة.** مجموع الاشتراكات المطلوبة للموسم، حسب ما قرّرته الجمعية.`,
        `**الاشتراكات المستلَمة.** ما سُجّل «مدفوعاً»، عبر الإنترنت ونقداً، مع التاريخ.`,
        `**ما بقي.** الاشتراكات المطلوبة وغير المدفوعة، مع اسم كل منخرط، لا مجرد مجموع.`,
        `**حسب الموسم، وحسب الفرع.** الأرقام نفسها، مقسَّمة بالطريقة نفسها، من موسم إلى موسم.`,
        `**الدعم المستلَم.** حسب العمل، كما في القسم السابق.`,
        `**تعريف واحد لكل رقم.** هل «المنخرط» هو المسجَّل، أم من سدّد اشتراكه؟ المكتب يختار مرة واحدة، والبرنامج يكتب ذلك بجانب الرقم.`,
        `**تصدير.** كل رقم يُفتح في قائمة، وكل قائمة تُصدَّر إلى جدول.`,
      ], after: [
        `هذه النظرة تساعد أمين المال على المتابعة والعرض. وهي لا تعوّض مسك حسابات الجمعية، الذي لا تتناوله هذه الصفحة.`,
      ] },
      { heading: 'الأدوار، وسجلّ العمليات، وتسليم المهام: ما يبقى حين يتغيّر المكتب', body: [
        `المكتب يتغيّر، وهذا أمر جيد. ما يجب ألّا يتغيّر هو المكان الذي توجد فيه القائمة والوصولات والصلاحيات.`,
        `**اختاروا لحظة من السنة: الرسم يُظهر ما يفعله البرنامج في هذه اللحظة، وما يضيع دونه.**`,
      ], visual: 'moments', after: [
        `هذه اللحظات الثلاث أمثلة مركّبة: بداية الموسم والتجديدات، ويوم النشاط، وتغيير المكتب. والثالثة هي التي تخسر فيها الجمعية أكثر، دون أن يريد أحد ذلك.`,
        `ولتفصيل الأدوار وسجلّ العمليات صفحة: [الأدوار والصلاحيات وسجلّ التدقيق، من يرى ماذا ومن يعدّل ماذا](${L.roles}). وهذا ما يجعل تسليم المهام بسيطاً.`,
      ], ordered: [
        `**حساب لكل شخص.** لا كلمة مرور مشترَكة في مجموعة. كل واحد يدخل بحسابه.`,
        `**أدوار.** الرئيس يرى كل شيء. الكاتب العام يسيّر المنخرطين والرسائل. أمين المال يسيّر الاشتراكات والدعم. المدرّب أو مسؤول الفرع يرى فرعه. والمنخرط يرى بطاقته.`,
        `**سجلّ العمليات.** من عدّل بطاقة، أو سجّل دفعاً، أو أرسل رسالة، ومتى. ليس هذا شكّاً في أحد: هو ما يسمح بفهم الخطأ.`,
        `**حسابات باسم الجمعية.** الموقع، والبرنامج، واسم النطاق، وصناديق البريد تُفتح باسم الجمعية، لا باسم متطوع.`,
        `**تسليم في جلسة واحدة.** المكتب المنتهية عهدته يسحب صلاحياته، والجديد يستلم صلاحياته. والقائمة والوصولات والسجلّ لا تتحرك.`,
        `**مذكّرة قصيرة.** تقول أين يوجد كل شيء، وبمن يُتصل عند العطل.`,
      ] },
      { heading: 'اسم النطاق، والاستضافة، وصناديق البريد، باسم الجمعية', body: [
        `ثلاثة أشياء يجب أن تملكها الجمعية منذ اليوم الأول. وهي أسهل ما يضيع حين يغادر متطوع.`,
      ], list: [
        `**اسم النطاق.** عنوان الموقع. يُسجَّل باسم الجمعية، مع عنوان بريد إلكتروني للتواصل يستطيع المكتب قراءته.`,
        `**الاستضافة.** حيث يعيش الموقع والبرنامج. الحساب يُفتح باسم الجمعية؛ والمزوّد يعمل فيه بصلاحية يمكن سحبها.`,
        `**صناديق البريد.** عناوين وظيفية، على اسم نطاق الجمعية: التواصل، والرئاسة، والكتابة العامة، وأمانة المال. وهي تنتقل من مكتب إلى الذي بعده.`,
        `**التواريخ التي تنتهي.** اسم النطاق والاستضافة يُجدَّدان. التاريخ يُكتَب، ويُعلَم به أكثر من شخص.`,
        `**قائمة الصلاحيات.** يمسكها الكاتب العام: أي حساب، وباسم من، ومن له الدخول إليه.`,
        `**صيانة منتظمة.** التحديثات والنسخ الاحتياطية عمل شخص محدَّد، مكتوب في مكان ما.`,
      ], after: [
        `ولكل نقطة صفحتها: [اسم النطاق والاستضافة، من يملك ماذا](${L.domaine})، و[البريد المهني على اسم نطاقكم](${L.messagerie})، و[صيانة الموقع الإلكتروني، ما يجب فعله كل شهر](${L.maintenance}).`,
      ] },
      { heading: 'أين تكفي أداة جاهزة، وأين تتوقف', body: [
        `الجمعية لا تحتاج دائماً إلى برنامج مكتوب لها. كثيراً ما تكفي أدوات بسيطة، وهذا خبر جيد.`,
      ], list: [
        `**موقع بسيط، يُنشأ بأداة لإنشاء المواقع.** يكفي لتقديم الجمعية، ونشر الرزنامة، وإعطاء وسيلة اتصال. ويتوقف حين يلزم فضاء للمنخرط، أو اشتراكات متابَعة، أو تسجيلات بأماكن معدودة.`,
        `**جدول لقائمة صغيرة.** في مثالنا المركّب، جمعية من ثلاثين منخرطاً يسعها جدول تماماً، إذا لم تكن منه إلا نسخة واحدة ولم يملأه إلا شخص واحد. ويتوقف حين يعدّله عدة أشخاص، أو حين يتطلب معرفة من دفع مقارنة.`,
        `**استمارة عبر الإنترنت.** تكفي لجمع التسجيلات. وتتوقف حين يجب أن تصير الإجابات بطاقات واشتراكات ووصولات.`,
        `**مجموعة محادثة.** تكفي للحديث. وتتوقف حين يجب أن يصل إعلان إلى فرع واحد فقط، أو أن يبقى مقروءاً فيما بعد.`,
        `**أداة جاهزة للجمعيات.** توجد برامج جاهزة تتكفّل بالانخراط والاشتراكات والنشاطات. وهي تناسب حين تشبه طريقتكم ما تتوقعه. تحقّقوا، في صفحاتها هي، من اللغة العربية، ومن الدفع الذي تستطيعون استعماله، ومن تصدير بياناتكم.`,
      ], after: [
        `وأما الموقع نفسه، فالاختيار بين أداة جاهزة وموقع مكتوب لكم مفصَّل هنا: [إنشاء موقع ووردبريس، أو متجر مستأجَر، أو موقع على المقاس، كيف تختارون](${L.wp}).`,
      ] },
      { heading: 'أداة جاهزة للجمعيات أم منصة على المقاس: خمسة أسئلة لتقرّروا', body: [
        `الاختيار لا يتوقف على الحجم وحده. يتوقف على ما تفعله الجمعية، وعلى الشخص الذي سيتكفّل بالأداة.`,
      ], list: [
        `**كم عدد المنخرطين، وكم شخصاً يمسّ القائمة؟** القائمة الصغيرة التي يمسكها شخص واحد يكفيها جدول. والقائمة التي يعدّلها عدة أشخاص تتطلب بطاقة لكل منخرط.`,
        `**هل عندكم فروع، أو فرق، أو فئات عمرية؟** إذا كان على كل مسؤول أن يرى قائمته لا قوائم غيره، فتلزم أدوار. والأداة الجاهزة تتوقع بعضها غالباً؛ تحقّقوا من أنها تشبه أدواركم.`,
        `**هل تريدون الانخراط عبر الإنترنت، والدفع عبر الإنترنت؟** الانخراط عبر الإنترنت بسيط. والدفع يتوقف على ما تستطيع الجمعية استعماله: تحقّقوا منه عند مزوّد خدمة الدفع قبل اختيار الأداة.`,
        `**هل تنظّمون نشاطات بأماكن معدودة؟** بضعة نشاطات في الموسم تُسيَّر باستمارة. والتسجيلات المتكررة، مع قائمة انتظار وحضور، تتطلب أداة مصنوعة لذلك.`,
        `**هل عندكم عدة مكاتب محلية؟** عدة مدن، وعدة مكاتب، وأرقام تُجمَع: هذه هي الحالة التي تبلغ فيها الأداة الجاهزة حدّها بأسرع ما يكون.`,
      ], after: [
        `إذا بقيت أجوبتكم بسيطة، فخذوا أداة جاهزة، واحتفظوا بما يجعل التغيير ممكناً: اسم النطاق باسم الجمعية، وتصدير منتظم للقائمة. وإذا لم تدخل قواعدكم في أي أداة، فالمنصة على المقاس مبرَّرة.`,
      ] },
      { heading: 'ما الذي يسوء: ثلاثة أخطاء', body: [
        `مواقع الجمعيات وملفاتها التي تنتهي نهاية سيئة تتشابه.`,
      ], list: [
        `**موقع لا يحدّثه أحد.** الرزنامة تعرض الموسم الماضي. فيستنتج الزائر أن الجمعية لم تعد موجودة. والعلاج ليس تقنياً: شخص مسمّى، وشاشة تحرير يعرف استعمالها.`,
        `**قائمة في ثلاث نسخ.** كل واحد يصحّح نسخته. والعلاج: قائمة واحدة، على الإنترنت، يدخلها كل واحد بحسابه.`,
        `**كل شيء مربوط بالحساب الشخصي لمتطوع.** الموقع، واسم النطاق، والصفحة، والملف. ويوم يغادر، يغادر كل شيء معه. والعلاج: حسابات باسم الجمعية، منذ اليوم الأول.`,
      ], after: [
        `لا خطأ من هذه الأخطاء سببه سوء نية. وإذا كان الدخول إلى اسم النطاق قد ضاع، فمن هنا تبدؤون: [استرجاع التحكم في اسم النطاق والاستضافة](${L.domaine}).`,
      ] },
      { heading: 'أفضل المواقع والبرامج للجمعيات، وأفضل الوكالات لإنشاء الموقع: كيف تحكمون', body: [
        `ما أفضل موقع إلكتروني للجمعية، وما أفضل برنامج لتسيير الجمعية، وما أفضل وكالة لإنشاء الموقع؟ لا نرتّب أحداً هنا: الجواب يتوقف على عدد المنخرطين، وفروعكم، ونشاطاتكم، والشخص الذي سيمسك الأداة. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[أفضل وكالات إنشاء المواقع في الجزائر](${L.topweb}): وكالات، مع مواقع منجزة قابلة للتحقق.`,
        `[وكالات الويب في الجزائر](${L.agences}): قائمة موثَّقة المصادر لوكالات الويب.`,
        `[استضافة المواقع والسحابة في الجزائر](${L.hebergeurs}): قائمة موثَّقة المصادر لاستضافة المواقع والسحابة.`,
        `[اسم النطاق ${I('.dz')}](${L.dz}): المسجِّلون المعتمدون، وأرقام.`,
        `[حلول الدفع الإلكتروني في الجزائر](${L.listPay}): قائمة موثَّقة المصادر لحلول الدفع الإلكتروني.`,
        `[واجهة الرسائل القصيرة والرسائل المهنية في الجزائر](${L.listSms}): قائمة موثَّقة المصادر لواجهة الرسائل القصيرة والرسائل المهنية.`,
      ], after: [
        `وللحكم على أداة أو على مزوّد، ثمانية أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل الأداة موجودة بالعربية والفرنسية، حتى الرسائل الإلكترونية المرسَلة؟** اطلبوا رؤية استمارة ووصل باللغتين.`,
        `**هل يمكن رؤيتها على هاتف؟** افتحوا صفحة الانخراط بأنفسكم، خارج المكتب.`,
        `**باسم من سيُفتح اسم النطاق والاستضافة والحسابات؟** الجواب المنتظَر: باسم الجمعية.`,
        `**كيف يُسجَّل اشتراك مدفوع نقداً؟** اطلبوا أن تُعرَض عليكم العملية، من الدفع إلى الوصل.`,
        `**من يرى ماذا؟** اطلبوا رؤية شاشة مسؤول فرع، ثم شاشة منخرط.`,
        `**ماذا يحدث حين يتغيّر المكتب؟** اسألوا كيف تُسحَب صلاحية، وكيف تُفتح أخرى.`,
        `**كيف نخرج؟** اطلبوا تصديراً لقائمة المنخرطين والاشتراكات والتسجيلات، في ملف تعرفون فتحه.`,
        `**ماذا يحدث بعد التشغيل؟** من يُجري التحديثات والنسخ الاحتياطية، وأين ذلك مكتوب.`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار حين تلزم الجمعية منصة مكتوبة لها`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم جمعيتكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الصفحات، والوظائف، واللغات، والاستضافة، واستعادة قائمة المنخرطين، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كانت أداة جاهزة تغطي حاجتكم، فابدؤوا بها. ولموقع تعريفي وحده، وكالة ويب من القوائم أعلاه أنسب.`,
        `وللتفصيل: [منصات الويب والبرمجيات على المقاس](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: ما تفعله الجمعية، والأداة الموجودة عندكم، وما يعطّلكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'الموقع الإلكتروني للجمعية: ماذا يجب أن يحتوي؟', a: `صفحات عمومية تجيب عن أسئلة القادم الجديد: من نحن، ونشاطاتنا، والرزنامة، والأخبار، وكيف ينخرط، وكيف يساعد، وبمن يتصل، والوثائق التي تختار الجمعية نشرها. بالعربية والفرنسية، ومقروءة على الهاتف. وخلف هذه الصفحات، حين تكبر الجمعية، برنامج تسيير يمسك المنخرطين والاشتراكات والنشاطات.` },
        { q: 'ما هو برنامج تسيير الجمعية؟', a: `هو الأداة التي يستعملها المكتب والمنخرطون خلف الموقع. يمسك بطاقة لكل منخرط، وحالة كل اشتراك (مطلوب، مدفوع، متأخر، أُرسل الوصل)، والتسجيلات في النشاطات مع الأماكن وقائمة الانتظار، والفروع، والمتطوعين، والرسائل حسب المجموعة، والدعم المستلَم، وسجلّاً لما أُنجز. ويُبحث عنه كثيراً بكلمات ${I('« logiciel association »')} أو ${I('« logiciel gestion association »')}.` },
        { q: 'كيف يُنشأ موقع لجمعية؟', a: `ابدؤوا بقائمة الأسئلة التي يطرحها القادم الجديد، واكتبوا صفحة لكل سؤال. سجّلوا اسم النطاق باسم الجمعية، لا باسم متطوع. وللموقع البسيط، تكفي أداة لإنشاء المواقع أو وكالة ويب. وسمّوا أخيراً الشخص الذي سيحدّث الرزنامة والأخبار: الموقع الذي لا يحدّثه أحد يضرّ الجمعية.` },
        { q: 'ألا تكفي صفحة في شبكة اجتماعية؟', a: `هي مفيدة لإظهار حياة الجمعية، ويجب الاحتفاظ بها. لكنها لا تجيب مباشرة عن «كيف أنخرط»، و«متى النشاط القادم»، و«بمن أتصل»: يجب التصفح، أو السؤال. وهي في الغالب مربوطة بالحساب الشخصي لمتطوع. والموقع يعطي الأجوبة في مكان ثابت، تملكه الجمعية.` },
        { q: 'هل يكفي جدول لتسيير المنخرطين؟', a: `نعم، لقائمة صغيرة يمسكها شخص واحد، في نسخة واحدة: في مثالنا المركّب، جمعية من ثلاثين منخرطاً يكفيها ذلك تماماً. ويتوقف حين يعدّله عدة أشخاص، أو حين توجد منه عدة نسخ، أو حين يتطلب الجواب عن «من دفع هذه السنة؟» مقارنة الملف بدفتر وبرسائل.` },
        { q: 'كيف تُتابَع الاشتراكات، ومنها المدفوعة نقداً؟', a: `لكل اشتراك حالة: مطلوب، مدفوع، متأخر، أُرسل الوصل. والدفع نقداً يُسجَّل فوراً، على هاتف من يستلم المال، مع التاريخ والاسم؛ والمنخرط يستلم وصله، وأمين المال يرى الدفع في القائمة نفسها مع الدفع عبر الإنترنت. والبرنامج يُظهر أيضاً النقد المستلَم الذي لم يُسلَّم بعدُ لأمين المال.` },
        { q: 'هل تستطيع الجمعية تحصيل اشتراكاتها عبر الإنترنت؟', a: `الآلية معروفة: صفحة دفع، وتأكيد يرسله المزوّد، ثم وصل. وما تستطيع الجمعية استعماله يُتحقَّق منه عند مزوّد خدمة الدفع، قبل بناء أي شيء. وهذه الصفحة لا تسرد وسائل الدفع ولا شروطها.` },
        { q: 'كيف تُسيَّر التسجيلات في نشاط؟', a: `بصفحة لكل نشاط، وعدد أماكن، وتسجيل يُغلق وحده حين يُحجز المكان الأخير. ومن يأتي بعد ذلك يذهب إلى قائمة الانتظار، ويُعلَم الأول حين يتحرّر مكان. وفي اليوم نفسه، متطوع يسجّل الحاضرين على هاتفه. وتبقى القائمة بعد ذلك، للحصيلة.` },
        { q: 'ماذا يحدث حين يتغيّر المكتب؟', a: `يجب ألّا يضيع شيء. إذا كان لكل شخص حسابه، فالمكتب المنتهية عهدته يسحب صلاحياته والجديد يستلم صلاحياته. والقائمة والوصولات والرسائل المرسَلة والسجلّ تبقى في المكان نفسه. وهذا يفترض أن يكون الموقع والبرنامج واسم النطاق وصناديق البريد مفتوحة باسم الجمعية، لا باسم شخص.` },
        { q: 'هل يجب أن يكون الموقع بالعربية والفرنسية؟', a: `غالباً، نعم: جزء من المنخرطين والأولياء يقرأ العربية، وجزء آخر الفرنسية. ويجب عندئذ أن تكون اللغتان كاملتين، حتى استمارة الانخراط والرسائل الإلكترونية المرسَلة، ولكل لغة عنوانها. والعربية تُقرأ من اليمين إلى اليسار، وهذا يُحسَب له منذ التصميم الأول.` },
        { q: 'أداة جاهزة للجمعيات أم منصة على المقاس: كيف تختارون؟', a: `اطرحوا خمسة أسئلة: كم عدد المنخرطين وكم شخصاً يمسّ القائمة، وهل عندكم فروع أو فرق، وهل تريدون الانخراط والدفع عبر الإنترنت، وهل تنظّمون نشاطات بأماكن معدودة، وهل عندكم عدة مكاتب محلية. إذا بقيت أجوبتكم بسيطة، فخذوا أداة جاهزة واحتفظوا بتصدير منتظم لبياناتكم. وإذا لم تدخل قواعدكم في أي أداة، فالمنصة على المقاس مبرَّرة.` },
        { q: 'من يستطيع إنشاء موقع إلكتروني للجمعية أو برنامج لتسيير الجمعية في الجزائر، وكم يكلّف؟', a: `الموقع البسيط يُطلب من وكالة ويب أو من مستقل متعوّد عليه. والمنصة المكتوبة للجمعية تُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لمنصة ويب أو تطبيق جوال أو برنامج على المقاس؛ ولموقع تعريفي وحده، وكالة ويب أنسب. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على ما يُبنى، وعلى الأداة، وعلى الصيانة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الناقص هو مكان تملكه الجمعية، لا شخص واحد.' },
      { after: 5, text: 'مع حالة لكل اشتراك، يُقرأ جواب «من دفع هذه السنة؟» بنظرة واحدة.' },
    ],
    cta: { eyebrow: 'موقع جمعيتكم وبرنامجها', title: 'لنتحدث عما يجب أن تستطيعه جمعيتكم', body: `أرسلوا ثلاثة أسطر: ما تفعله الجمعية، والأداة الموجودة عندكم، وما يعطّلكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association/', kind: 'الجمعية العامة', name: 'تطبيق التصويت الإلكتروني: القائمة قبل العدّ' },
      { href: L.wp, kind: 'اختيار الأداة', name: 'الموقع: أداة جاهزة، أم متجر مستأجَر، أم على المقاس، كيف تختارون' },
      { href: L.vitrine, kind: 'موقع تعريفي', name: 'الموقع التعريفي الذي لا يجلب أي طلب' },
      { href: L.multilingue, kind: 'اللغات', name: 'موقع متعدد اللغات: العربية، الفرنسية، الإنجليزية، عنوان لكل لغة' },
      { href: L.formulaire, kind: 'الاستمارة', name: 'إنشاء استمارة عبر الإنترنت: التسجيلات، التكرار، إشعار الاستلام' },
      { href: L.billetterie, kind: 'النشاطات', name: 'إنشاء منصة تذاكر عبر الإنترنت: من التذكرة إلى الباب' },
      { href: L.salle, kind: 'النادي', name: 'تطبيق قاعة رياضة: الاشتراك، الدخول، التجديد' },
      { href: '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/', kind: 'الفرق', name: 'برنامج تسيير نادي رياضي: الفرق، الاستدعاءات، المباريات، الملاعب، وملفات اللاعبين' },
      { href: L.domaine, kind: 'الحسابات', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.maintenance, kind: 'الصيانة', name: 'صيانة الموقع الإلكتروني: ما يجب فعله كل شهر' },
      { href: L.roles, kind: 'الأدوار', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا، ومن يعدّل ماذا' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن موقع جمعيتكم أو برنامجها' },
    ] },
  },
};

const KEYWORDS = "site web pour association, site web pour association algérie, site web pour association algérie 2027, logiciel association, logiciel gestion association, logiciel de gestion d'association, créer un site pour une association, création site web pour association, site internet pour association sportive, site internet association, meilleur site web pour association, logiciel gestion adhérents, logiciel gestion cotisations, espace adhérent, adhésion en ligne association, inscription événement association, site web club sportif algérie, logiciel club sportif, agence création site web association algérie, qui peut créer un site pour une association en algérie, website for an association algeria, association management software, membership management software, club website, members dues events software, موقع إلكتروني للجمعية, موقع جمعية, برنامج تسيير الجمعية, برنامج تسيير المنخرطين, تسيير اشتراكات الجمعية, موقع نادي رياضي";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
