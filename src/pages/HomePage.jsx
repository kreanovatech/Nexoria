import { useState } from 'react'
import {
  MaskedHeadline,
  ParallaxLeaf,
  Reveal,
  ScrollScaleStage,
  SegmentedControl,
} from '../components/Motion.jsx'
import {
  processSteps,
  sectorDetails,
  services,
  siteInfo,
} from '../content.js'
import { Link } from '../router.jsx'

const serviceVisuals = {
  developpement: {
    src: '/photo4-recadree.webp',
    alt: 'Développement d’interfaces web et mobiles sur ordinateur',
  },
  whatsapp: {
    src: '/photo5.webp',
    alt: 'Outils connectés et automatisation du suivi client',
  },
  contenu: {
    src: '/photo1.webp',
    alt: 'Équipe concevant le discours de marque et les contenus',
  },
  'design-motion': {
    src: '/photo3-recadree.webp',
    alt: 'Direction artistique et création visuelle chez Nexoria',
  },
  'reseaux-sociaux': {
    src: '/photo2.webp',
    alt: 'Collaboration et stratégie digitale',
  },
}

const serviceTabs = [
  { id: 'developpement', label: 'Web & Apps' },
  { id: 'whatsapp', label: 'WhatsApp & IA' },
  { id: 'contenu', label: 'Contenu' },
  { id: 'design-motion', label: 'Design & Motion' },
  { id: 'reseaux-sociaux', label: 'Réseaux sociaux' },
]

function HomePage() {
  const [activeServiceId, setActiveServiceId] = useState(services[0].id)

  const currentService =
    services.find((s) => s.id === activeServiceId) || services[0]
  const currentVisual =
    serviceVisuals[currentService.id] || serviceVisuals.developpement

  function handleContactSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = formData.get('name').toString().trim()
    const email = formData.get('email').toString().trim()
    const service = formData.get('service').toString()
    const need = formData.get('need').toString().trim()
    const subject = encodeURIComponent(`Demande de contact — ${service}`)
    const body = encodeURIComponent(
      `Bonjour Nexoria,\n\nJe m'appelle ${name} (${email}).\n\nMon besoin concerne : ${service}.\n\n${need}`,
    )

    window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${body}`
  }

  return (
    <div>
      {/* Band 1 : Hero centré façon Apple + scène visuelle pilotée au scroll */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-24" id="accueil">
        <div className="site-container">
          <div className="mx-auto max-w-[820px] text-center">
            <Reveal delay={0}>
              <p className="eyebrow mb-5 text-muted">
                Nexoria · Brazzaville, République du Congo
              </p>
            </Reveal>

            <MaskedHeadline
              immediate
              lines={['Création et technique,', 'un seul interlocuteur.']}
              className="text-h1 mb-6"
            />

            <Reveal delay={2}>
              <p className="text-intro mx-auto mb-9 max-w-[580px] text-muted">
                Nous accompagnons les entreprises et organisations dans leur
                transformation numérique : développement web et mobile,
                automatisation WhatsApp, design et communication.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/services" className="btn btn-primary">
                  Découvrir nos services
                </Link>
                <Link to="/contact" className="link-arrow px-3 py-2 text-ink">
                  <span>Démarrer un projet</span>
                  <span aria-hidden="true">›</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <ScrollScaleStage className="mt-12 sm:mt-16">
            <ParallaxLeaf
              variant="stage"
              src="/photo3-recadree.webp"
              alt="Professionnel travaillant sur ordinateur chez Nexoria"
              className="h-[320px] shadow-2xl sm:h-[460px] lg:h-[560px]"
              fetchPriority="high"
              loading="eager"
              delay={1}
            />
          </ScrollScaleStage>
        </div>
      </section>

      {/* Band 2 : Sélecteur interactif façon Microsoft 365 (Fond Blanc) */}
      <section className="border-y border-line bg-paper py-18 sm:py-24" id="services">
        <div className="site-container">
          <div className="mx-auto mb-10 max-w-[720px] text-center">
            <Reveal>
              <p className="eyebrow mb-4 text-muted">Nos domaines d’action</p>
              <h2 className="text-h2 mb-5">
                Tout ce dont votre activité a besoin pour avancer en ligne.
              </h2>
              <p className="text-body mx-auto text-muted">
                Sélectionnez un pôle pour découvrir l’approche Nexoria et les
                livrables concrets associés.
              </p>
            </Reveal>
          </div>

          <Reveal delay={1} className="mb-10 flex justify-center">
            <SegmentedControl
              items={serviceTabs}
              activeId={activeServiceId}
              onChange={setActiveServiceId}
              ariaLabel="Explorer les services Nexoria"
            />
          </Reveal>

          <Reveal delay={2}>
            <div className="bento-card overflow-hidden p-6 sm:p-10 lg:p-12">
              <div
                key={currentService.id}
                className="panel-swap grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12"
              >
                <div>
                  <p className="eyebrow mb-3 text-muted">{currentService.tag}</p>
                  <h3 className="text-h2 mb-4">{currentService.name}</h3>
                  <p className="text-body mb-6 text-muted">
                    {currentService.description}
                  </p>

                  <ul className="mb-8 space-y-2.5 border-t border-line pt-5 text-sm text-ink">
                    {currentService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-muted">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-5">
                    <Link to="/services" className="btn btn-primary">
                      Voir les offres
                    </Link>
                    <Link to="/realisations" className="link-arrow text-ink">
                      <span>Voir un cas d’usage</span>
                      <span aria-hidden="true">›</span>
                    </Link>
                  </div>
                </div>

                <div className="img-stage h-[260px] sm:h-[360px] lg:h-[420px]">
                  <img src={currentVisual.src} alt={currentVisual.alt} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 3 : Grille Bento façon Apple (Fond Crème) */}
      <section className="py-18 sm:py-24">
        <div className="site-container">
          <Reveal className="mb-12 max-w-[680px]">
            <p className="eyebrow mb-4 text-muted">Approche Nexoria</p>
            <h2 className="text-h2">
              Conçue pour la clarté, la fiabilité et la durée.
            </h2>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal delay={1} className="lg:col-span-7">
              <div className="bento-card-dark flex h-full flex-col justify-between p-8 sm:p-10">
                <div>
                  <p className="eyebrow mb-4 text-cream/60">Modèle intégré</p>
                  <h3 className="text-h2 mb-4 text-cream">
                    Création et technique avancent d’un seul bloc.
                  </h3>
                  <p className="text-body text-cream/75">
                    Plus besoin de coordonner un graphiste, un développeur et un
                    prestataire communication séparément. Un seul interlocuteur
                    pilote l’ensemble pour garantir la cohérence et les délais.
                  </p>
                </div>
                <div className="mt-8">
                  <Link to="/apropos" className="link-arrow text-cream">
                    <span>Rencontrer l’équipe</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={2} className="lg:col-span-5">
              <div className="bento-card flex h-full flex-col justify-between p-8 sm:p-10">
                <div>
                  <p className="eyebrow mb-4 text-muted">Exigence mobile</p>
                  <h3 className="text-h3 mb-3">
                    Pensé pour les usages réels sur téléphone.
                  </h3>
                  <p className="text-body text-muted">
                    Pages légères, visuels optimisés, parcours courts et lisibles
                    même sur connexion mobile standard au Congo-Brazzaville.
                  </p>
                </div>
                <div className="mt-8">
                  <Link to="/realisations" className="link-arrow text-ink">
                    <span>Explorer notre savoir-faire</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-5">
              <div className="bento-card flex h-full flex-col justify-between p-8 sm:p-10">
                <div>
                  <p className="eyebrow mb-4 text-muted">Automatisation & IA</p>
                  <h3 className="text-h3 mb-3">
                    Gain de temps mesuré, reprise humaine garantie.
                  </h3>
                  <p className="text-body text-muted">
                    Des automatisations WhatsApp utiles pour vos échanges
                    fréquents, toujours doublées d’une validation et d’un mode
                    manuel pour votre équipe.
                  </p>
                </div>
                <div className="mt-8">
                  <Link to="/services" className="link-arrow text-ink">
                    <span>Découvrir l’automatisation</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={2} className="lg:col-span-7">
              <div className="bento-card grid h-full items-center gap-6 overflow-hidden p-8 sm:grid-cols-[1.05fr_0.95fr] sm:p-10">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="eyebrow mb-4 text-muted">Méthode en 5 étapes</p>
                    <h3 className="text-h3 mb-3">
                      De la découverte au suivi après lancement.
                    </h3>
                    <ul className="mt-4 space-y-1.5 text-sm text-muted">
                      {processSteps.map((s) => (
                        <li key={s.step}>
                          <strong className="text-ink">{s.step}</strong> · {s.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7">
                    <Link to="/services" className="link-arrow text-ink">
                      <span>Voir le processus complet</span>
                      <span aria-hidden="true">›</span>
                    </Link>
                  </div>
                </div>
                <div className="img-leaf h-[220px] sm:h-[260px]">
                  <img
                    src="/photo2.webp"
                    alt="Collaboration sur projet numérique"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 4 : Secteurs — section sombre sticky façon Apple / Akieni (Graphite #262626) */}
      <section className="scroll-mt-20 bg-graphite py-20 text-cream sm:py-28" id="secteurs">
        <div className="site-container grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow mb-4 text-cream/65">Secteurs accompagnés</p>
              <h2 className="text-h2 mb-6">
                Des réponses adaptées à chaque organisation.
              </h2>
              <p className="text-body mb-8 text-cream/75">
                Commerces, PME, services B2B ou startups : nous partons de vos
                contraintes concrètes pour construire des outils qui servent
                vraiment votre activité.
              </p>
              <Link to="/contact" className="btn btn-light">
                Parler de votre secteur
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {sectorDetails.map((sector, idx) => (
              <Reveal key={sector.name} delay={(idx % 2) + 1}>
                <article className="card-dark flex h-full flex-col p-6">
                  <span className="eyebrow mb-3 text-cream/55">0{idx + 1}</span>
                  <h3 className="text-h4 mb-3 text-cream">{sector.name}</h3>
                  <p className="text-small mb-3 text-cream/70">{sector.challenge}</p>
                  <p className="text-small mt-auto border-t border-cream/10 pt-3 text-cream/95">
                    {sector.solution}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5 : Contact épuré (Fond Blanc) */}
      <section className="scroll-mt-20 bg-paper py-18 sm:py-24" id="contact">
        <div className="site-container grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4 text-muted">Contact</p>
            <h2 className="text-h2 mb-5">Travaillons ensemble.</h2>
            <p className="text-body mb-6 max-w-[400px] text-muted">
              Parlez-nous de votre projet. Dites-nous ce dont vous avez besoin et
              nous vous recontacterons pour en discuter.
            </p>
            <p className="text-small font-semibold text-ink">{siteInfo.email}</p>
            <p className="text-small mt-1 text-muted">
              {siteInfo.addressLine1}, {siteInfo.addressLine2}
            </p>
            <Link to="/contact" className="link-arrow mt-7 text-ink">
              <span>Ouvrir le configurateur de projet</span>
              <span aria-hidden="true">›</span>
            </Link>
          </Reveal>

          <Reveal delay={1}>
            <form
              onSubmit={handleContactSubmit}
              className="rounded-[28px] border border-line bg-cream/60 p-6 sm:p-10"
            >
              <div className="mb-5 grid gap-5 sm:grid-cols-2">
                <label className="form-label" htmlFor="contact-name">
                  Votre nom
                  <input
                    className="form-field"
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Nom et prénom"
                    required
                  />
                </label>
                <label className="form-label" htmlFor="contact-email">
                  Votre adresse e-mail
                  <input
                    className="form-field"
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    required
                  />
                </label>
              </div>

              <label className="form-label mb-5" htmlFor="contact-service">
                Le service qui vous intéresse
                <select
                  className="form-field"
                  id="contact-service"
                  name="service"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Choisissez un service
                  </option>
                  {services.map((service) => (
                    <option key={service.name} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-label mb-6" htmlFor="contact-need">
                Décrivez votre besoin
                <textarea
                  className="form-field min-h-36"
                  id="contact-need"
                  name="need"
                  placeholder="Parlez-nous de votre projet, de vos objectifs et de vos délais..."
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary w-full sm:w-auto">
                Envoyer ma demande
              </button>
              <p className="text-small mt-4 text-muted">
                Votre logiciel de messagerie s’ouvrira avec votre demande
                préremplie.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default HomePage
