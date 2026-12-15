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

// Aucun fichier portrait n'existe pour l'instant dans public/ :
// les avatars utilisent les initiales, avec le même traitement pour tout le monde.
export const team = [
  {
    name: 'Esdras Thychel MBOULOUKOUE',
    initials: 'EM',
    role: 'CEO',
    description: 'Vision et pilotage de Nexoria.',
  },
  {
    name: 'Samuel YOKA',
    initials: 'SY',
    role: 'Directeur technique',
    description: 'Solutions web, mobile et automatisations.',
  },
  {
    name: 'Maria BAKEKOLO',
    initials: 'MB',
    role: 'Directrice créative',
    description: 'Contenu, design et image de marque.',
  },
]
