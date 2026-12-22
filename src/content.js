// Contenus partagés sur l'ensemble du site Nexoria :
// source unique pour la navigation, les services, les offres, les secteurs, les démos et l'équipe.

export const siteInfo = {
  name: 'Nexoria',
  tagline: 'Création et technique, un seul interlocuteur',
  email: 'nexoria.contact@gmail.com',
  addressLine1: '30 rue Bernar Mampouya',
  addressLine2: 'Plateau ville, Brazzaville',
  country: 'République du Congo',
  region: 'Congo-Brazzaville et Afrique centrale',
  socials: {
    linkedin: 'https://www.linkedin.com/in/nexoria-it-000a28455',
    facebook: 'https://www.facebook.com/profile.php?id=61597561946334',
    tiktok: 'https://www.tiktok.com/@nexoria.congo',
  },
}

export const marqueeItems = [
  'Développement Web & Mobile',
  'Automatisation WhatsApp',
  'Intégration IA maîtrisée',
  'Design Graphique & Motion',
  'Création de Contenu',
  'Gestion des Réseaux Sociaux',
  'Un seul interlocuteur',
]

export const services = [
  {
    id: 'developpement',
    tag: 'Web & Apps',
    name: 'Développement web, mobile et desktop',
    short: 'Sites vitrines, catalogues mobiles et applications sur mesure.',
    description:
      'Sites vitrines et applications adaptés à votre activité, de la conception à la mise en ligne, optimisés pour les connexions mobiles et la simplicité d’utilisation.',
    deliverables: [
      'Design responsive orienté mobile',
      'Architecture rapide, sécurisée et versionnée',
      'Parcours de prise de contact ou devis fluide',
      'Formation à la prise en main et documentation',
    ],
  },
  {
    id: 'whatsapp',
    tag: 'Automatisation & IA',
    name: 'Automatisation WhatsApp',
    short: 'Réponses rapides, qualification, relances et reprise humaine.',
    description:
      'Reliez les tâches répétitives de vos échanges clients (réponses, relances, suivi) pour gagner du temps au quotidien, avec des outils d’IA adaptés et une validation humaine quand c’est pertinent.',
    deliverables: [
      'Diagnostic des échanges et flux répétitifs',
      'Prototype testable avant mise en production',
      'Alertes vers votre équipe et mode manuel de secours',
      'Suivi et ajustements post-déploiement',
    ],
  },
  {
    id: 'contenu',
    tag: 'Éditorial & Marque',
    name: 'Création de contenu',
    short: 'Des messages clairs qui valorisent votre offre et rassurent.',
    description:
      'Des contenus clairs et engageants pour présenter votre marque, structurer vos offres et transformer les visiteurs en prospects qualifiés.',
    deliverables: [
      'Positionnement éditorial et clarté des offres',
      'Rédaction orientée conversion et confiance',
      'Formats adaptés au web et aux réseaux sociaux',
      'Cohérence entre discours commercial et visuels',
    ],
  },
  {
    id: 'design-motion',
    tag: 'Création & Motion',
    name: 'Design graphique et montage vidéo',
    short: 'Identité visuelle, visuels de marque, motion design et vidéos.',
    description:
      'Identité visuelle, visuels, motion design et montages soignés pour donner vie à votre marque et marquer les esprits sur chaque support.',
    deliverables: [
      'Charte graphique, logos et déclinaisons',
      'Visuels pour campagnes et présentations',
      'Animations motion design et habillages vidéo',
      'Montages dynamiques prêts pour la diffusion',
    ],
  },
  {
    id: 'reseaux-sociaux',
    tag: 'Visibilité',
    name: 'Gestion des réseaux sociaux',
    short: 'Une présence régulière, reliée à vos objectifs commerciaux.',
    description:
      'Community management et pilotage de vos réseaux : une présence régulière, soignée et cohérente là où se trouve votre public.',
    deliverables: [
      'Calendrier éditorial structuré',
      'Création et publication régulière de contenus',
      'Modération définie selon votre ton de marque',
      'Mini-reporting lisible sur l’activité et les demandes',
    ],
  },
]

export const serviceFamilies = [
  {
    title: 'Web et applications',
    badge: 'Technique',
    items: [
      'Création de sites web : présenter une activité, structurer l’offre et permettre aux visiteurs de contacter l’entreprise facilement.',
      'Applications web, mobiles et desktop : concevoir des outils numériques utiles et adaptés à un besoin métier défini.',
    ],
  },
  {
    title: 'Automatisation et IA',
    badge: 'Efficacité',
    items: [
      'Automatisation WhatsApp : relier des tâches répétitives (qualification, rendez-vous, relances) pour simplifier leur suivi.',
      'Intégration de l’intelligence artificielle : étudier comment l’IA peut aider une entreprise concrètement tout en gardant le contrôle humain.',
    ],
  },
  {
    title: 'Création et image',
    badge: 'Studio',
    items: [
      'Création de contenu, design graphique, montage vidéo et motion design pour bâtir une image de marque mémorable et cohérente.',
    ],
  },
  {
    title: 'Communication et réseaux sociaux',
    badge: 'Croissance',
    items: [
      'Community management, gestion des réseaux sociaux et communication reliés à vos prises de contact et objectifs commerciaux.',
    ],
  },
]

export const offerPackages = [
  {
    id: 'presence',
    category: 'web',
    name: 'Présence utile',
    audience: 'PME, artisans, cabinets et indépendants',
    summary:
      'Un site vitrine ou catalogue mobile clair, rapide et pensé pour déclencher des prises de contact concrètes.',
    includes: [
      'Conception UI/UX et intégration mobile-first',
      'Mise en forme des contenus et visuels clés',
      'Formulaire et canal de contact direct',
      'Formation prise en main et suivi après lancement',
    ],
    cadence: 'Forfait projet cadré + maintenance optionnelle',
  },
  {
    id: 'commerce',
    category: 'web',
    name: 'Commerce & conversion',
    audience: 'Commerces, boutiques et marques actives',
    summary:
      'Un catalogue structuré avec parcours de commande ou de devis fluide pour ne plus perdre de demandes.',
    includes: [
      'Catalogue produits/services clair sur mobile',
      'Parcours de commande ou demande contextualisée',
      'Connexion WhatsApp / e-mail pour le suivi client',
      'Critères de recette et accompagnement au lancement',
    ],
    cadence: 'Cadrage initial + déploiement par jalons',
  },
  {
    id: 'automatisation',
    category: 'ia',
    name: 'Automatisation WhatsApp & IA',
    audience: 'Structures recevant de nombreuses demandes',
    summary:
      'Un assistant et des scénarios cadrés qui répondent plus vite, trient les demandes et laissent la main à votre équipe.',
    includes: [
      'Audit des échanges fréquents et points de friction',
      'Prototype fonctionnel testé sur vos cas réels',
      'Validation humaine et mode manuel de secours',
      'Alertes, suivi et maintenance continue',
    ],
    cadence: 'Diagnostic + mise en œuvre + suivi mensuel',
  },
  {
    id: 'app-mvp',
    category: 'web',
    name: 'Application web & mobile (MVP)',
    audience: 'Startups, porteurs de projet et équipes métier',
    summary:
      'Valider votre outil numérique avec une première version fiable, bornée et évolutive avant d’aller plus loin.',
    includes: [
      'Atelier de découverte et priorisation du périmètre',
      'Prototype interactif validé avant développement',
      'Développement jalonné avec sauvegardes et tests',
      'Transfert des accès et documentation technique',
    ],
    cadence: 'Découverte + prototype + développement jalonné',
  },
  {
    id: 'communication',
    category: 'creation',
    name: 'Création, Motion & Réseaux',
    audience: 'Entreprises souhaitant une image régulière et forte',
    summary:
      'Identité visuelle, motion design, montages vidéo et pilotage éditorial réunis pour nourrir votre croissance.',
    includes: [
      'Calendrier éditorial et direction artistique',
      'Créations graphiques, motion design et vidéos',
      'Publication régulière et modération cadrée',
      'Bilan mensuel lisible sur l’impact',
    ],
    cadence: 'Accompagnement mensuel avec volumes convenus',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Découverte & diagnostic',
    subtitle: 'Comprendre le besoin réel avant d’écrire une ligne de code',
    description:
      'Nous clarifions vos objectifs, vos utilisateurs, vos contraintes terrain et vos outils actuels pour définir un périmètre réaliste.',
    checks: ['Objectifs et public ciblé', 'Critères de réussite partagés', 'Proposition et périmètre clairs'],
  },
  {
    step: '02',
    title: 'Conception & prototype',
    subtitle: 'Valider l’expérience et l’image ensemble',
    description:
      'Parcours, maquettes interactives, identité visuelle et contenus sont validés en amont afin d’éviter toute mauvaise surprise.',
    checks: ['Maquettes et parcours validés', 'Contenus et visuels alignés', 'Design pensé mobile d’abord'],
  },
  {
    step: '03',
    title: 'Développement & création',
    subtitle: 'Technique et studio créatif avancent d’un même pas',
    description:
      'Code versionné, performances soignées, automatisations testées et motion design intégré sans allers-retours entre plusieurs prestataires.',
    checks: ['Code propre et versionné', 'Tests sur mobile et connexions réelles', 'Protection des accès et sauvegardes'],
  },
  {
    step: '04',
    title: 'Lancement & transfert',
    subtitle: 'Mise en ligne sereine et autonomie complète',
    description:
      'Nous effectuons les tests finaux, mettons en ligne la solution, transférons vos accès et formons vos équipes à son utilisation.',
    checks: ['Tests complets pré-ouverture', 'Transfert des comptes et propriétés', 'Formation et prise en main'],
  },
  {
    step: '05',
    title: 'Maintenance & continuité',
    subtitle: 'Un partenaire présent dans la durée',
    description:
      'Support réactif, mises à jour de sécurité, sauvegardes vérifiées et suivi à 30 jours pour accompagner l’évolution de votre activité.',
    checks: ['Canal de support dédié', 'Mises à jour et sauvegardes testées', 'Évolutions progressives'],
  },
]

export const sectors = [
  'PME et entreprises',
  'Commerces et boutiques',
  'Startups et entrepreneurs',
  'Services professionnels',
  'Associations et organisations',
  'Créateurs et marques personnelles',
]

export const sectorDetails = [
  {
    name: 'Commerces et boutiques',
    challenge: 'Catalogue dispersé, commandes difficiles à suivre sur WhatsApp et manque de visibilité claire.',
    solution: 'Catalogue mobile rapide, fiche produit lisible et parcours de demande ou commande structuré.',
  },
  {
    name: 'PME et entreprises',
    challenge: 'Communication irrégulière et outils numériques déconnectés qui font perdre du temps aux équipes.',
    solution: 'Un interlocuteur unique qui aligne site vitrine, contenus, automatisation des échanges et suivi.',
  },
  {
    name: 'Services professionnels (B2B)',
    challenge: 'Prises de rendez-vous, demandes de devis et relances gérés manuellement au fil de l’eau.',
    solution: 'Site orienté prise de contact qualifiée, formulaires intelligents et suivi structuré.',
  },
  {
    name: 'Startups et entrepreneurs',
    challenge: 'Besoin de crédibilité rapide et d’une première version vendable sans exploser les délais.',
    solution: 'Page de lancement forte, identité visuelle soignée ou MVP web borné prêt à tester le marché.',
  },
  {
    name: 'Associations et organisations',
    challenge: 'Informer les membres, présenter les actions et faciliter les inscriptions ou dons.',
    solution: 'Plateforme accessible, claire sur mobile et facile à mettre à jour par les équipes.',
  },
  {
    name: 'Créateurs et marques personnelles',
    challenge: 'Se démarquer avec une image professionnelle et transformer l’audience en opportunités.',
    solution: 'Direction artistique, montage vidéo, motion design et page centrale de conversion.',
  },
]

export const showcaseDemos = [
  {
    id: 'vitrine-mobile',
    badge: 'Démonstrateur 01 · Web & Conversion',
    title: 'Parcours vitrine mobile & prise de devis rapide',
    context: 'Pensé pour les commerces et services locaux au Congo-Brazzaville',
    description:
      'Une interface légère qui charge rapidement sur connexion mobile, présente l’offre en trois secondes et transforme une visite en demande structurée prête à être traitée.',
    highlights: [
      'Chargement optimisé et visuels WebP légers',
      'Formulaire court en 3 étapes sans friction',
      'Passerelle directe vers WhatsApp ou e-mail',
    ],
    previewType: 'web',
  },
  {
    id: 'whatsapp-flow',
    badge: 'Démonstrateur 02 · Automatisation & IA',
    title: 'Accueil client WhatsApp avec reprise humaine',
    context: 'Pensé pour les équipes qui reçoivent des dizaines de messages par jour',
    description:
      'Le client obtient une réponse claire instantanément (horaires, tarifs indicatifs, prise de rendez-vous) tandis qu’un récapitulatif structuré remonte à votre équipe pour validation humaine.',
    highlights: [
      'Réponse immédiate 24/7 sur les questions fréquentes',
      'Qualification automatique du besoin client',
      'Bouton de reprise humaine à tout moment',
    ],
    previewType: 'whatsapp',
  },
  {
    id: 'studio-motion',
    badge: 'Démonstrateur 03 · Création & Motion Design',
    title: 'Identité visuelle, motion design et montage vidéo',
    context: 'Pensé pour les marques qui veulent marquer les esprits dès le premier regard',
    description:
      'Alignement complet entre logo, palette, typographie, habillages vidéo animés et publications sociales pour projeter une image sérieuse et contemporaine.',
    highlights: [
      'Charte graphique cohérente multi-supports',
      'Micro-animations et habillages motion design',
      'Formats optimisés Instagram, LinkedIn et YouTube',
    ],
    previewType: 'motion',
  },
  {
    id: 'mvp-dashboard',
    badge: 'Démonstrateur 04 · Application Web & Suivi',
    title: 'Outil métier & tableau de suivi léger',
    context: 'Pensé pour les startups et PME qui veulent centraliser leur activité',
    description:
      'Un espace clair pour suivre les demandes entrantes, l’avancement des prestations et les indicateurs clés sans usine à gaz.',
    highlights: [
      'Interface épurée adaptée au quotidien terrain',
      'Rôles et accès sécurisés par utilisateur',
      'Base évolutive prête à grandir avec l’entreprise',
    ],
    previewType: 'app',
  },
]

export const faqs = [
  {
    q: 'Pourquoi travailler avec un seul interlocuteur pour la création et la technique ?',
    a: 'Lorsque le design, le contenu et le développement avancent séparément, les projets prennent du retard et perdent en cohérence. Chez Nexoria, une seule équipe coordonne l’image, la communication et la technologie du premier échange jusqu’au suivi après lancement.',
  },
  {
    q: 'Comment se déroule le démarrage d’un projet chez Nexoria ?',
    a: 'Nous commençons toujours par un échange de cadrage pour comprendre votre activité, vos objectifs et vos contraintes. Nous proposons ensuite un périmètre clair, des livrables précis et un calendrier par étapes avant toute mise en production.',
  },
  {
    q: 'L’automatisation WhatsApp remplace-t-elle totalement le contact humain ?',
    a: 'Non. Nous concevons des automatisations utiles qui gèrent les réponses répétitives, qualifient la demande et font gagner du temps, mais qui prévoient toujours une alerte et une reprise humaine fluide pour les échanges sensibles ou complexes.',
  },
  {
    q: 'Accompagnez-vous uniquement des entreprises basées à Brazzaville ?',
    a: 'Nous sommes basés au Plateau ville à Brazzaville et accompagnons en priorité les entreprises et organisations du Congo-Brazzaville, tout en collaborant à distance avec des projets en Afrique centrale et à l’international.',
  },
]

export const roadmapMilestones = [
  {
    phase: 'Ancrage local',
    location: 'Brazzaville · Congo-Brazzaville',
    title: 'Partenaire numérique des PME et commerces',
    description:
      'Lancement opérationnel auprès des entreprises locales avec des solutions utiles, légères et pensées pour le terrain.',
  },
  {
    phase: 'Preuves & récurrence',
    location: 'République du Congo',
    title: 'Accompagnement continu et automatisation',
    description:
      'Développement d’offres de maintenance, d’automatisations WhatsApp fiables et de créations de marque régulières.',
  },
  {
    phase: 'Expansion',
    location: 'Afrique centrale & International',
    title: 'Développement hors frontières',
    description:
      'Ouverture progressive vers de nouveaux marchés en Afrique centrale et à l’international en gardant la même exigence de qualité.',
  },
]

export const team = [
  {
    name: 'Esdras Thychel MBOULOUKOUE',
    photo: '/team-esdras.webp',
    role: 'CEO',
    focus: 'Stratégie · Full-Stack · IA',
    description:
      'Esdras Thychel Mbouloukoue, alias KoniG.dev, est le CEO de Nexoria. Développeur freelance autodidacte basé à Brazzaville, spécialisé en développement full-stack et en intelligence artificielle, il accompagne les entreprises dans leur transformation digitale. Il conçoit des agents IA et des automatisations pour simplifier le quotidien, des sites vitrines pour présenter une activité, des applications sur mesure et des interfaces soignées — des solutions utiles, simples et pensées pour durer.',
    portfolio: '',
    linkedin: '',
  },
  {
    name: 'Samuel YOKA',
    photo: '/team-samuel.webp',
    role: 'Directeur technique',
    focus: 'Architecture · Web · Automatisations',
    description:
      'Directeur technique de Nexoria, Samuel conçoit les sites web, les applications et les automatisations qui font gagner du temps aux entreprises. Spécialiste des outils WhatsApp et des intégrations sur mesure, il veille à ce que chaque solution soit fiable, rapide et simple à utiliser au quotidien.',
    portfolio: '',
    linkedin: '',
  },
  {
    name: 'Maria BAKEKOLO',
    photo: '/team-maria.webp',
    role: 'Directrice créative',
    focus: 'Identité · Contenu · Motion & Vidéo',
    description:
      'Directrice créative de Nexoria, Maria donne vie à l’image des marques accompagnées par l’entreprise. Contenus, identité visuelle, design graphique et montage vidéo : elle imagine des créations claires et soignées, pensées pour toucher le public et faire grandir chaque projet.',
    portfolio: '',
    linkedin: '',
  },
]
