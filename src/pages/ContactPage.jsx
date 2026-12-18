import { useState } from 'react'
import { MaskedHeadline, Reveal } from '../components/Motion.jsx'
import { sectors, services, siteInfo } from '../content.js'

function ContactPage() {
  const [selectedServices, setSelectedServices] = useState([services[0].name])
  const [selectedSector, setSelectedSector] = useState(sectors[0])
  const [timeline, setTimeline] = useState('Dans les 30 prochains jours')
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function toggleService(name) {
    setSelectedServices((prev) =>
      prev.includes(name)
        ? prev.length > 1
          ? prev.filter((item) => item !== name)
          : prev
        : [...prev, name],
    )
  }

  function handleCopyEmail() {
    navigator.clipboard?.writeText(siteInfo.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2400)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name').toString().trim()
    const email = formData.get('email').toString().trim()
    const company = formData.get('company').toString().trim()
    const need = formData.get('need').toString().trim()

    const servicesList = selectedServices.join(', ')
    const subject = encodeURIComponent(`Nouveau projet Nexoria — ${servicesList}`)
    const body = encodeURIComponent(
      [
        'Bonjour Nexoria,',
        '',
        `Nom : ${name}`,
        `E-mail : ${email}`,
        company ? `Structure : ${company}` : null,
        `Secteur : ${selectedSector}`,
        `Services souhaités : ${servicesList}`,
        `Horizon souhaité : ${timeline}`,
        '',
        'Description du besoin :',
        need,
      ]
        .filter(Boolean)
        .join('\n'),
    )

    setSubmitted(true)
    window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${body}`
  }

  return (
    <div>
      {/* Hero Contact */}
      <section className="py-14 lg:py-20">
        <div className="site-container max-w-[740px]">
          <Reveal>
            <p className="eyebrow mb-5 text-muted">Contact & Cadrage</p>
          </Reveal>
          <MaskedHeadline
            immediate
            lines={['Parlons de votre projet,', 'simplement.']}
            className="text-h1 mb-6"
          />
          <Reveal delay={2}>
            <p className="text-intro max-w-[540px] text-muted">
              Décrivez-nous votre besoin. Vous échangez directement avec un
              interlocuteur unique qui coordonne création et technique.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Grille Formulaire + Infos */}
      <section className="border-t border-line bg-paper py-14 sm:py-18 lg:py-20">
        <div className="site-container grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="space-y-6">
            <Reveal>
              <div className="bento-card bg-cream/60 p-7 sm:p-8">
                <p className="eyebrow mb-4 text-muted">Coordonnées</p>
                <h2 className="text-h3 mb-3">{siteInfo.name}</h2>
                <p className="text-body mb-6 text-muted">
                  Basés à Brazzaville, nous accompagnons les entreprises et
                  organisations au Congo-Brazzaville, en Afrique centrale et à
                  distance.
                </p>

                <div className="space-y-4 border-t border-line pt-5 text-sm">
                  <div>
                    <p className="text-muted">Adresse e-mail</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${siteInfo.email}`}
                        className="font-heading text-base font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                      >
                        {siteInfo.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="cursor-pointer rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink"
                      >
                        {copied ? 'Copié' : 'Copier'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-muted">Adresse</p>
                    <p className="mt-1 text-ink">
                      {siteInfo.addressLine1}
                      <br />
                      {siteInfo.addressLine2}
                      <br />
                      {siteInfo.country}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="bento-card-dark p-7 sm:p-8">
                <p className="eyebrow mb-3 text-cream/65">Engagement</p>
                <h3 className="text-h4 mb-3 text-cream">
                  Un cadrage clair avant tout démarrage
                </h3>
                <ul className="space-y-2 text-sm text-cream/80">
                  <li>— Échange initial pour comprendre votre activité</li>
                  <li>— Périmètre et livrables écrits sans ambiguïté</li>
                  <li>— Un seul interlocuteur entre création et technique</li>
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <form
              onSubmit={handleSubmit}
              className="bento-card p-6 sm:p-10"
            >
              <div className="mb-7">
                <p className="form-label mb-3">1. Domaines concernés</p>
                <div className="flex flex-wrap gap-2">
                  {services.map((service) => {
                    const active = selectedServices.includes(service.name)
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => toggleService(service.name)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                          active
                            ? 'border-ink bg-ink text-cream'
                            : 'border-line bg-cream/70 text-ink hover:border-ink'
                        }`}
                      >
                        {service.name}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mb-7 grid gap-5 sm:grid-cols-2">
                <label className="form-label" htmlFor="page-sector">
                  2. Votre profil / secteur
                  <select
                    id="page-sector"
                    className="form-field"
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                  >
                    {sectors.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-label" htmlFor="page-timeline">
                  3. Horizon souhaité
                  <select
                    id="page-timeline"
                    className="form-field"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="Urgent (sous 2 semaines)">Urgent (sous 2 semaines)</option>
                    <option value="Dans les 30 prochains jours">Dans les 30 prochains jours</option>
                    <option value="Dans 1 à 3 mois">Dans 1 à 3 mois</option>
                    <option value="Réflexion / exploration">Réflexion / exploration</option>
                  </select>
                </label>
              </div>

              <div className="mb-5 grid gap-5 sm:grid-cols-2">
                <label className="form-label" htmlFor="page-name">
                  Votre nom complet
                  <input
                    id="page-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Nom et prénom"
                    className="form-field"
                  />
                </label>
                <label className="form-label" htmlFor="page-email">
                  Votre e-mail
                  <input
                    id="page-email"
                    name="email"
                    type="email"
                    required
                    placeholder="vous@entreprise.com"
                    className="form-field"
                  />
                </label>
              </div>

              <label className="form-label mb-5" htmlFor="page-company">
                Nom de votre entreprise ou projet (optionnel)
                <input
                  id="page-company"
                  name="company"
                  type="text"
                  placeholder="Ex. Boutique, cabinet, startup..."
                  className="form-field"
                />
              </label>

              <label className="form-label mb-6" htmlFor="page-need">
                Décrivez votre besoin
                <textarea
                  id="page-need"
                  name="need"
                  required
                  className="form-field min-h-36"
                  placeholder="Expliquez vos objectifs, ce que vous souhaitez améliorer ou lancer..."
                />
              </label>

              <button type="submit" className="btn btn-primary w-full sm:w-auto">
                Préparer et envoyer ma demande
              </button>

              <p className="text-small mt-4 text-muted">
                Votre messagerie s’ouvrira avec votre demande préremplie vers{' '}
                <strong className="text-ink">{siteInfo.email}</strong>.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="menu-entry mt-5 rounded-xl border border-ink bg-cream px-4 py-3 text-sm text-ink"
                >
                  Votre message a été préparé. Si votre messagerie ne s’est pas
                  ouverte automatiquement, écrivez-nous directement à{' '}
                  <a href={`mailto:${siteInfo.email}`} className="font-semibold underline">
                    {siteInfo.email}
                  </a>
                  .
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
