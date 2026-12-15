import { useState } from 'react'
import AboutPage from './AboutPage.jsx'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'
import { sectors, services } from './content.js'
import useReveal from './useReveal.js'

function App() {
  const [openService, setOpenService] = useState(null)
  const currentPath = window.location.pathname
  useReveal()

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

    window.location.href = `mailto:nexoria.contact@gmail.com?subject=${subject}&body=${body}`
  }

  if (currentPath === '/apropos') {
    return <AboutPage currentPath={currentPath} />
  }

  return (
    <div className="min-h-screen bg-cream pt-[72px] text-ink sm:pt-20">
      <SiteHeader currentPath={currentPath} />

      <main>
        {/* Hero */}
        <section className="py-14 lg:py-20" id="accueil">
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <div className="max-w-[560px]" data-reveal>
              <p className="eyebrow mb-6 text-accent">
                Entreprise de services numériques — Congo-Brazzaville
              </p>
              <h1 className="mb-7 text-[38px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[52px] lg:text-[64px]">
                Création et technique, un seul interlocuteur
              </h1>
              <p className="mb-9 max-w-[500px] text-[18px] leading-[1.55] text-muted sm:text-[20px]">
                Nexoria accompagne les entreprises dans leur transformation
                digitale, grâce à la création, à la communication et à des
                solutions technologiques.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#services" className="btn btn-primary">
                  Découvrir nos services
                </a>
                <a href="/apropos" className="btn btn-outline">
                  À propos de Nexoria
                </a>
              </div>
            </div>

            <div
              className="img-leaf relative h-[340px] sm:h-[440px] lg:h-[560px]"
              data-reveal
              data-reveal-delay="1"
            >
              <img
                src="/photo3-recadree.webp"
                alt="Professionnel travaillant sur ordinateur"
                fetchPriority="high"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-cream/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-6 sm:left-6"
              >
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
                </span>
                <span className="text-sm font-semibold text-ink">
                  Du digital, utile et humain
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="scroll-mt-24 py-16 sm:py-20 lg:py-24" id="services">
          <div className="site-container grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-5 text-accent">01 / Expertise</p>
              <h2 className="mb-6 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[42px] lg:text-[48px]">
                Ce que nous faisons
              </h2>
              <p className="mb-5 max-w-[480px] text-[17px] leading-[1.6] sm:text-[19px]">
                Nexoria accompagne les entreprises, les organisations et les
                entrepreneurs au Congo-Brazzaville et en Afrique centrale.
              </p>
              <p className="mb-8 max-w-[480px] text-[17px] leading-[1.6] sm:text-[19px]">
                Nous réunissons les compétences créatives et techniques
                nécessaires à la conception de solutions numériques complètes,
                qui simplifient votre quotidien et font évoluer votre activité.
              </p>
              <a href="#contact" className="btn btn-primary">
                Nous contacter
              </a>
            </div>

            <div className="card px-4 py-4 sm:px-6 sm:py-6" data-reveal data-reveal-delay="1">
              {services.map((service, index) => {
                const isOpen = openService === index
                const detailsId = `service-details-${index}`

                return (
                  <div key={service.name} className="border-b border-line last:border-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={detailsId}
                      onClick={() => setOpenService(isOpen ? null : index)}
                      className="group flex min-h-[62px] w-full cursor-pointer items-center gap-3 py-3 text-left text-[18px] font-medium text-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-4 sm:text-[21px] lg:text-[23px]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-[19px] font-normal text-black transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                        <span
                          className={
                            isOpen
                              ? 'rotate-45 transition-transform duration-300'
                              : 'transition-transform duration-300'
                          }
                        >
                          +
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">{service.name}</span>
                    </button>
                    <div
                      id={detailsId}
                      aria-hidden={!isOpen}
                      className={`grid overflow-hidden transition-all duration-300 ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="m-0 pb-4 pl-11 pr-2 text-sm leading-6 text-muted sm:text-base">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Secteurs */}
        <section className="scroll-mt-24 bg-ink py-16 text-cream sm:py-20 lg:py-24" id="secteurs">
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-5 text-cream/70">02 / Secteurs</p>
              <h2 className="mb-8 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[42px] lg:text-[48px]">
                Secteurs que nous accompagnons
              </h2>
              <div className="mb-9 space-y-4">
                {sectors.map((sector) => (
                  <p key={sector} className="text-[18px] leading-7 sm:text-[20px]">
                    <span className="mr-2 font-semibold text-accent">+</span>
                    {sector}
                  </p>
                ))}
              </div>
              <a href="#contact" className="btn btn-light">
                Nous contacter
              </a>
            </div>

            <div
              className="img-leaf h-[340px] sm:h-[440px] lg:h-[560px]"
              data-reveal
              data-reveal-delay="1"
            >
              <img src="/photo2.webp" alt="Professionnels travaillant ensemble" loading="lazy" />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="scroll-mt-24 py-16 sm:py-20 lg:py-24" id="contact">
          <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-5 text-accent">03 / Contact</p>
              <h2 className="mb-6 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Travaillons ensemble
              </h2>
              <p className="max-w-[420px] text-[17px] leading-[1.6] text-muted sm:text-[19px]">
                Parlez-nous de votre projet. Dites-nous ce dont vous avez
                besoin et nous vous recontacterons pour en discuter.
              </p>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="card p-5 sm:p-8"
              data-reveal
              data-reveal-delay="1"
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
              <p className="mt-4 text-sm leading-6 text-muted">
                Votre logiciel de messagerie s’ouvrira avec votre demande préremplie.
              </p>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
