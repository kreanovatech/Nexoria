// Contenus partagés entre l'accueil et la page À propos :
// une seule source pour les services, les secteurs et l'équipe.

export const services = [
  {
    name: 'Développement web, mobile et desktop',
    description:
      'Sites vitrines et applications adaptés à votre activité, de la conception à la mise en ligne.',
  },
  {
    name: 'Automatisation WhatsApp',
    description:
      'Reliez les tâches répétitives de vos échanges clients (réponses, relances, suivi) pour gagner du temps au quotidien, avec des outils d\u2019IA adaptés quand c\u2019est pertinent.',
  },
  {
    name: 'Création de contenu',
    description:
      'Des contenus clairs et engageants pour présenter votre marque et vos offres.',
  },
  {
    name: 'Design graphique et montage vidéo',
    description:
      'Identité visuelle, visuels, motion design et montages soignés pour donner vie à votre marque.',
  },
  {
    name: 'Gestion des réseaux sociaux',
    description:
      'Community management et pilotage de vos réseaux : une présence régulière et cohérente là où se trouve votre public.',
  },
]

// Familles de prestations détaillées, utilisées sur la page À propos.
// Elles correspondent aux services ci-dessus, sans les contredire.
export const serviceFamilies = [
  {
    title: 'Web et applications',
    items: [
      'Création de sites web : présenter une activité et permettre aux visiteurs de contacter l\u2019entreprise.',
      'Applications web et mobiles : concevoir des outils numériques adaptés à un besoin défini.',
    ],
  },
  {
    title: 'Automatisation et IA',
    items: [
      'Automatisation WhatsApp : relier des tâches répétitives pour simplifier leur suivi.',
      'Intégration de l\u2019intelligence artificielle : étudier comment l\u2019IA peut aider une entreprise et intégrer des outils adaptés à ses activités.',
    ],
  },
  {
    title: 'Création et image',
    items: [
      'Création de contenu, design graphique, montage vidéo et motion design.',
    ],
  },
  {
    title: 'Communication et réseaux sociaux',
    items: [
      'Community management, gestion des réseaux sociaux et communication.',
    ],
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

// Portraits dans public/ (team-esdras.webp, team-samuel.webp, team-maria.webp).
export const team = [
  {
    name: 'Esdras Thychel MBOULOUKOUE',
    photo: '/team-esdras.webp',
    role: 'CEO',
    description:
      'Esdras Thychel Mbouloukoue, alias KoniG.dev, est le CEO de Nexoria. Développeur freelance autodidacte basé à Brazzaville, spécialisé en développement full-stack et en intelligence artificielle, il accompagne les entreprises dans leur transformation digitale. Il conçoit des agents IA et des automatisations pour simplifier le quotidien, des sites vitrines pour présenter une activité, des applications sur mesure et des interfaces soignées — des solutions utiles, simples et pensées pour durer.',
    portfolio: '#',
    linkedin: '#',
  },
  {
    name: 'Samuel YOKA',
    photo: '/team-samuel.webp',
    role: 'Directeur technique',
    description:
      'Directeur technique de Nexoria, Samuel conçoit les sites web, les applications et les automatisations qui font gagner du temps aux entreprises. Spécialiste des outils WhatsApp et des intégrations sur mesure, il veille à ce que chaque solution soit fiable, rapide et simple à utiliser au quotidien.',
    portfolio: '#',
    linkedin: '#',
  },
  {
    name: 'Maria BAKEKOLO',
    photo: '/team-maria.webp',
    role: 'Directrice créative',
    description:
      'Directrice créative de Nexoria, Maria donne vie à l\u2019image des marques accompagnées par l\u2019entreprise. Contenus, identité visuelle, design graphique et montage vidéo : elle imagine des créations claires et soignées, pensées pour toucher le public et faire grandir chaque projet.',
    portfolio: '#',
    linkedin: '#',
  },
]
