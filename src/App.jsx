import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openService, setOpenService] = useState(null)

  const services = [
    {
      name: 'Développement web, mobile et desktop',
      description: 'Des sites et applications adaptés à votre activité, de la conception à la mise en ligne.',
    },
    {
      name: 'Automatisation WhatsApp',
      description: 'Simplifiez les échanges répétitifs avec vos clients et gagnez du temps au quotidien.',
    },
    {
      name: 'Création de contenu',
      description: 'Des contenus clairs et engageants pour présenter votre marque et vos offres.',
    },
    {
      name: 'Design graphique et montage vidéo',
      description: 'Des visuels et vidéos soignés pour donner vie à votre identité.',
    },
    {
      name: 'Gestion des réseaux sociaux',
      description: 'Une présence régulière et cohérente sur les réseaux où se trouve votre public.',
    },
  ]

  const sectors = [
    'PME et entreprises',
    'Commerces et boutiques',
    'Startups et entrepreneurs',
    'Services professionnels',
    'Associations et organisations',
    'Créateurs et marques personnelles',
  ]

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => {
        element.dataset.revealed = 'true'
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.revealed = 'true'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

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

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <header className="relative z-20 min-h-[72px] bg-white sm:h-[80px]">
        <div className="mx-auto grid min-h-[72px] max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:h-full sm:px-6 lg:px-10">
          <nav className="hidden items-center gap-4 text-[15px] lg:flex xl:gap-8 xl:text-[18px]">
            <a href="#apropos">À propos</a>
            <a href="#services">Services</a>
            <a href="#ressources">Ressources</a>
            <a href="#contact">Contact</a>
          </nav>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md text-black lg:hidden"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              {isMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          <a href="#apropos" className="flex items-center justify-self-center gap-2 sm:gap-3">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" fill="currentColor">
              <path d="M4 3h4v11.2l3.8 2.7V7a4 4 0 0 1 4-4H20v18h-4V9.8l-3.8-2.7V17a4 4 0 0 1-4 4H4z" />
            </svg>
            <span className="text-[27px] leading-none tracking-tight sm:text-[34px] xl:text-[42px]">
              Nexoria
            </span>
          </a>

          <button type="button" className="justify-self-end text-[13px] text-black sm:text-[16px]">
            fr / en
          </button>
        </div>
        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            className="menu-entry absolute left-0 right-0 top-full flex flex-col border-t border-[#e6e3d8] bg-white px-6 py-3 shadow-lg lg:hidden"
          >
            {[
              ['À propos', '#apropos'],
              ['Services', '#services'],
              ['Ressources', '#ressources'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-[#e6e3d8] py-3 text-base last:border-0"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="bg-[#fffdef] py-12 text-black lg:py-10" id="apropos">
          <div className="mx-auto grid max-w-[1056px] items-center gap-12 px-6 lg:min-h-[560px] lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-0">
            <div className="max-w-[540px]" data-reveal>
              <h1 className="mb-7 max-w-[540px] text-[38px] font-bold leading-[1.03] tracking-[-0.035em] sm:text-[48px] md:text-[56px] lg:text-[64px]">
                Création et Technique un seul interlocuteur
              </h1>
              <p className="mb-8 max-w-[480px] text-[18px] leading-[1.5] text-[#333333] sm:text-[21px]">
                Nexoria est une entreprise de services numériques qui accompagne
                les entreprises dans leur transformation digitale, grâce à la
                création, à la communication et à des solutions technologiques.
              </p>
              <div className="flex flex-wrap gap-3 text-black">
                <a
                  href="#contact"
                  className="inline-flex h-[54px] min-w-[168px] items-center justify-center bg-black px-7 text-[16px] font-semibold text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Nous suivre
                </a>
                <a
                  href="#services"
                  className="inline-flex h-[54px] min-w-[148px] items-center justify-center border border-[#c8c5b9] px-7 text-[16px] font-semibold text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  À propos
                </a>
              </div>
            </div>

            <div className="group relative h-[320px] overflow-hidden rounded-tl-[100px] rounded-br-[100px] sm:h-[400px] sm:rounded-tl-[140px] sm:rounded-br-[140px] lg:h-[560px]" data-reveal data-reveal-delay="1">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85"
                alt="Professionnel travaillant sur ordinateur"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-[#fffdef]/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-6 sm:left-6">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6654c8] opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#6654c8]" />
                </span>
                <span className="text-sm font-semibold text-[#171717]">Du digital, utile et humain</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#fffdef] py-16 lg:min-h-[643px] lg:py-20" id="services">
          <div className="mx-auto grid max-w-[1066px] items-center gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-[70px] lg:px-0">
            <div data-reveal>
              <p className="mb-5 text-[14px] font-bold uppercase tracking-[0.14em]">
                01 / Expertise
              </p>
              <h2 className="mb-6 max-w-[500px] text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[42px] lg:text-[50px]">
                Ce que nous faisons
              </h2>
              <p className="mb-7 max-w-[470px] text-[17px] leading-[1.55] sm:text-[18px] lg:text-[20px]">
                Nexoria accompagne les entreprises, les organisations et les entrepreneurs au
                Congo-Brazzaville et en Afrique centrale.
              </p>
              <p className="mb-7 max-w-[470px] text-[17px] leading-[1.55] sm:text-[18px] lg:text-[20px]">
                Nous collaborons avec nos clients pour réunir les compétences créatives et techniques
                nécessaires à la conception de solutions numériques complètes, qui simplifient leur
                quotidien et font évoluer leurs activités.
              </p>
              <a
                href="#contact"
                className="flex h-[52px] max-w-[366px] items-center justify-center bg-black text-[16px] font-bold text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Contact
              </a>
            </div>

            <div className="rounded-[20px] border border-[#e1dfd5] bg-white px-4 py-4 transition-shadow duration-300 hover:shadow-lg sm:px-6 sm:py-6" data-reveal data-reveal-delay="1">
              {services.map((service, index) => {
                const isOpen = openService === index
                const detailsId = `service-details-${index}`

                return (
                  <div key={service.name} className="border-b border-[#e5e5e5] last:border-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={detailsId}
                      onClick={() => setOpenService(isOpen ? null : index)}
                      className="group flex min-h-[62px] w-full cursor-pointer items-center gap-3 py-3 text-left text-[18px] font-medium text-black transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:gap-4 sm:text-[21px] lg:text-[24px]"
                    >
                      <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full border border-[#e3e0d4] text-[19px] font-normal transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                        <span className={isOpen ? 'rotate-45 transition-transform duration-300' : 'transition-transform duration-300'}>
                          +
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">{service.name}</span>
                    </button>
                    <div
                      id={detailsId}
                      aria-hidden={!isOpen}
                      className={`grid overflow-hidden transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="m-0 pb-4 pl-11 pr-2 text-sm leading-6 text-[#555] sm:text-base">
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

        <section className="bg-black py-16 text-white lg:min-h-[698px] lg:py-[65px]" id="ressources">
          <div className="mx-auto grid max-w-[940px] items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[100px] lg:px-0">
            <div data-reveal>
              <p className="mb-5 text-[14px] font-bold uppercase tracking-[0.14em]">
                02 / Secteurs
              </p>
              <h2 className="mb-8 max-w-[480px] text-[36px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[42px] lg:text-[44px]">
                Secteurs que nous accompagnons
              </h2>
              <div className="mb-9 space-y-4">
                {sectors.map((sector) => (
                  <p key={sector} className="text-[18px] leading-7 text-white sm:text-[20px]">
                    <span className="mr-2">+</span>
                    {sector}
                  </p>
                ))}
              </div>
              <a
                href="#contact"
                className="flex h-[46px] max-w-[325px] items-center justify-center bg-white text-[16px] font-bold text-black transition-colors hover:bg-[#e9e9e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact
              </a>
            </div>

            <div className="group h-[320px] overflow-hidden rounded-tl-[100px] rounded-br-[110px] sm:h-[420px] sm:rounded-tl-[120px] sm:rounded-br-[130px] lg:h-[568px]" data-reveal data-reveal-delay="1">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85"
                alt="Professionnels travaillant ensemble"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#fffdef] py-16 sm:py-20 lg:py-24" id="contact">
          <div className="mx-auto grid max-w-[1066px] gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-0">
            <div data-reveal>
              <p className="mb-5 text-[14px] font-bold uppercase tracking-[0.14em]">
                03 / Contact
              </p>
              <h2 className="mb-6 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Travaillons ensemble
              </h2>
              <p className="max-w-[420px] text-[17px] leading-[1.6] text-[#424242] sm:text-[19px]">
                Parlez-nous de votre projet. Dites-nous ce dont vous avez besoin et nous
                vous recontacterons pour en discuter.
              </p>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="rounded-[20px] border border-[#e1dfd5] bg-white p-5 transition-shadow duration-300 hover:shadow-lg sm:p-8"
              data-reveal
              data-reveal-delay="1"
            >
              <div className="mb-5 grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold" htmlFor="contact-name">
                  Votre nom
                  <input
                    className="h-12 min-w-0 rounded-md border border-[#d5d5d5] px-4 text-base font-normal outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Nom et prénom"
                    required
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold" htmlFor="contact-email">
                  Votre adresse e-mail
                  <input
                    className="h-12 min-w-0 rounded-md border border-[#d5d5d5] px-4 text-base font-normal outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    required
                  />
                </label>
              </div>

              <label className="mb-5 grid gap-2 text-sm font-semibold" htmlFor="contact-service">
                Le service qui vous intéresse
                <select
                  className="h-12 w-full rounded-md border border-[#d5d5d5] bg-white px-4 text-base font-normal outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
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

              <label className="mb-6 grid gap-2 text-sm font-semibold" htmlFor="contact-need">
                Décrivez votre besoin
                <textarea
                  className="min-h-36 w-full resize-y rounded-md border border-[#d5d5d5] px-4 py-3 text-base font-normal outline-none transition placeholder:text-[#777] focus:border-black focus:ring-2 focus:ring-black/10"
                  id="contact-need"
                  name="need"
                  placeholder="Parlez-nous de votre projet, de vos objectifs et de vos délais..."
                  required
                />
              </label>

              <button
                type="submit"
                className="flex min-h-12 w-full items-center justify-center bg-black px-6 text-base font-bold text-white transition-colors hover:bg-[#333333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:w-auto sm:min-w-48"
              >
                Envoyer ma demande
              </button>
              <p className="mt-4 text-sm leading-6 text-[#666666]">
                Votre logiciel de messagerie s’ouvrira avec votre demande préremplie.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e6e3d8] bg-[#fffdef]">
        <div className="mx-auto flex min-h-[182px] max-w-[922px] flex-col items-start justify-between gap-8 px-6 py-10 md:flex-row md:items-center lg:px-0">
          <div className="flex min-w-0 items-center gap-5 sm:gap-8">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-14 w-14 shrink-0 text-[#252525] sm:h-[68px] sm:w-[68px]" fill="currentColor">
              <path d="M4 3h4v11.2l3.8 2.7V7a4 4 0 0 1 4-4H20v18h-4V9.8l-3.8-2.7V17a4 4 0 0 1-4 4H4z" />
            </svg>
            <div className="text-[16px] leading-[1.75] sm:text-[17px]">
              <p className="break-all font-semibold sm:break-normal">nexoria.contact@gmail.com</p>
              <p>30 rue Bernar Mampouya</p>
              <p>Plateau ville, Brazzaville</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-[14px] bg-white px-3 py-2">
            {[
              { name: 'LinkedIn', icon: <span className="text-[22px] font-bold">in</span> },
              { name: 'Facebook', icon: <span className="text-[28px] font-bold">f</span> },
              {
                name: 'Instagram',
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.8]">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
                  </svg>
                ),
              },
              {
                name: 'YouTube',
                icon: (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
                    <rect x="2" y="5" width="20" height="14" rx="4" className="fill-current" />
                    <path d="M10 9v6l5-3z" className="fill-white" />
                  </svg>
                ),
              },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 border-[#252525] text-[#252525] transition-all duration-200 hover:-translate-y-1 hover:bg-[#252525] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#252525]"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
