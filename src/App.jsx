import AboutPage from './AboutPage.jsx'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'
import AssistantWidget from './components/AssistantWidget.jsx'
import { ScrollProgress } from './components/Motion.jsx'
import AssistantPage from './pages/AssistantPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import { LegalPage, NotFoundPage, PrivacyPage } from './pages/LegalPages.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ShowcasePage from './pages/ShowcasePage.jsx'
import { RouterProvider } from './router.jsx'
import { useRouter } from './routerContext.js'
import useReveal from './useReveal.js'

const routeTitles = {
  '/': 'Nexoria — Création et technique, un seul interlocuteur',
  '/apropos': 'À propos de Nexoria — Équipe, mission et méthode',
  '/services': 'Services & Offres — Nexoria Congo-Brazzaville',
  '/realisations': 'Savoir-faire & Cas d’usage — Nexoria',
  '/assistant': 'Assistant Nexoria — Poser une question',
  '/contact': 'Contact & Démarrer un projet — Nexoria',
  '/mentions-legales': 'Mentions légales — Nexoria',
  '/confidentialite': 'Politique de confidentialité — Nexoria',
  '*': 'Page introuvable — Nexoria',
}

function AppShell() {
  const { path, transitionKey } = useRouter()
  useReveal(`${path}-${transitionKey}`)

  function renderPage() {
    switch (path) {
      case '/':
        return <HomePage />
      case '/apropos':
        return <AboutPage />
      case '/services':
        return <ServicesPage />
      case '/realisations':
        return <ShowcasePage />
      case '/assistant':
        return <AssistantPage />
      case '/contact':
        return <ContactPage />
      case '/mentions-legales':
        return <LegalPage />
      case '/confidentialite':
        return <PrivacyPage />
      default:
        return <NotFoundPage />
    }
  }

  return (
    <div className="min-h-screen bg-cream pt-16 text-ink sm:pt-[68px]">
      <ScrollProgress />
      <SiteHeader />
      <main key={`${path}-${transitionKey}`} className="page-transition">
        {renderPage()}
      </main>
      <SiteFooter />
      <AssistantWidget />
    </div>
  )
}

function App() {
  return (
    <RouterProvider titles={routeTitles}>
      <AppShell />
    </RouterProvider>
  )
}

export default App
