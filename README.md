# Nexoria

**Création et technique : un seul interlocuteur.**

Nexoria est une entreprise de services numériques basée à Brazzaville, en République du Congo. Nous accompagnons les entreprises, les organisations et les entrepreneurs dans leur transformation digitale, au Congo-Brazzaville et en Afrique centrale.

Notre approche réunit compétences créatives et techniques pour concevoir des solutions numériques utiles, adaptées aux besoins de chaque activité.

## Nos services

- **Développement web, mobile et desktop** — conception de sites et d’applications adaptés à votre activité.
- **Automatisation WhatsApp** — simplification des échanges récurrents avec vos clients.
- **Création de contenu** — contenus pour présenter votre marque et vos offres.
- **Design graphique et montage vidéo** — création de visuels et de vidéos pour votre communication.
- **Gestion des réseaux sociaux** — accompagnement de votre présence sur les réseaux sociaux.

## Les organisations que nous accompagnons

Nous travaillons notamment avec :

- les PME et entreprises ;
- les commerces et boutiques ;
- les startups et entrepreneurs ;
- les services professionnels ;
- les associations et organisations ;
- les créateurs et marques personnelles.

## Contact

Pour discuter de votre projet, écrivez-nous à [nexoria.contact@gmail.com](mailto:nexoria.contact@gmail.com) ou retrouvez-nous au 30 rue Bernar Mampouya, Plateau ville, Brazzaville.

Le formulaire du site prépare un e-mail avec vos coordonnées, le service choisi et la description de votre besoin. Il ouvre votre logiciel de messagerie par défaut ; vous devez ensuite envoyer le message.

## Site web

Le site vitrine est développé avec React, Vite et Tailwind CSS v4.

### Démarrer en local

Prérequis : Node.js et npm.

```bash
npm install
npm run dev
```

### Commandes disponibles

| Commande | Utilisation |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Vite. |
| `npm run build` | Génère la version de production dans `dist/`. |
| `npm run preview` | Prévisualise localement la version de production. |
| `npm run lint` | Vérifie le code avec ESLint. |

## Agent IA intégré (OpenRouter via `/api/chat`)

L’assistant conversationnel (widget flottant et page `/assistant`) est connecté directement à **OpenRouter** via le handler serveur `api/chat.js`, sans passer par n8n.

1. Renseignez votre clé OpenRouter dans `.env.local` (en local) :

```env
OPENROUTER_API_KEY=sk-or-v1-...
OPENROUTER_MODEL=openai/gpt-4o-mini
```

2. **En local**, `npm run dev` expose automatiquement `POST /api/chat` grâce au middleware intégré dans `vite.config.js`.
3. **En production** (ex. Vercel), `api/chat.js` est exécuté automatiquement en tant que fonction serverless : ajoutez simplement `OPENROUTER_API_KEY` (et optionnellement `OPENROUTER_MODEL` / `OPENROUTER_SITE_URL`) dans les variables d’environnement de votre hébergeur.

> Sécurité : ne préfixez jamais `OPENROUTER_API_KEY` par `VITE_`, afin que la clé reste strictement côté serveur et ne soit pas exposée dans le navigateur.
