import { useState } from 'react'
import {
  MaskedHeadline,
  ParallaxLeaf,
  Reveal,
  SegmentedControl,
} from '../components/Motion.jsx'
import { faqs, offerPackages, processSteps, services } from '../content.js'
import { Link } from '../router.jsx'

const offerFilters = [
  { id: 'all', label: 'Toutes les offres' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'ia', label: 'WhatsApp & IA' },
  { id: 'creation', label: 'Création & Réseaux' },
]

function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [openFaq, setOpenFaq] = useState(0)

  const filteredOffers =
    activeFilter === 'all'
      ? offerPackages
      : offerPackages.filter((offer) => offer.category === activeFilter)

  return (
    <div>
      {/* Hero Services */}
      <section className="py-14 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-5 text-muted">Services & Offres</p>
            </Reveal>
            <MaskedHeadline
              immediate
              lines={['Des solutions numériques', 'claires et durables.']}
              className="text-h1 mb-7"
            />
            <Reveal delay={2}>
              <p className="text-intro mb-9 max-w-[510px] text-muted">
                Web, mobile, automatisation WhatsApp, contenu, design et
                réseaux sociaux : chaque prestation est cadrée avec des
                livrables précis et un seul interlocuteur du début à la fin.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn btn-primary">
                  Discuter de votre besoin
                </Link>
                <Link to="/realisations" className="link-arrow px-2 py-2 text-ink">
                  <span>Voir notre savoir-faire</span>
                  <span aria-hidden="true">›</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <ParallaxLeaf
            variant="stage"
            src="/photo4-recadree.webp"
            alt="Conception et développement numérique chez Nexoria"
            className="h-[320px] shadow-xl sm:h-[420px] lg:h-[500px]"
            fetchPriority="high"
            loading="eager"
          />
        </div>
      </section>

      {/* 5 Expertises avec colonne gauche sticky (Apple / Akieni) */}
      <section className="border-y border-line bg-paper py-18 sm:py-24">
        <div className="site-container grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow mb-4 text-muted">Domaines d’intervention</p>
              <h2 className="text-h2 mb-5">Cinq pôles complémentaires.</h2>
              <p className="text-body mb-8 text-muted">
                Nos compétences techniques et créatives peuvent être mobilisées
                séparément ou réunies au sein d’un accompagnement global.
              </p>
              <Link to="/contact" className="btn btn-outline">
                Demander un cadrage
              </Link>
            </Reveal>
          </div>

          <div className="space-y-5">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 2) + 1}>
                <article className="bento-card p-7 sm:p-8">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="eyebrow text-muted">{service.tag}</span>
                    <span className="font-heading text-xs font-semibold text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-h3 mb-3">{service.name}</h3>
                  <p className="text-body mb-5 text-muted">{service.description}</p>
                  <ul className="grid gap-2 border-t border-line pt-5 text-sm text-ink sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-muted">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue d'offres filtrable avec SegmentedControl Microsoft 365 */}
      <section className="py-18 sm:py-24">
        <div className="site-container">
          <div className="mx-auto mb-10 max-w-[680px] text-center">
            <Reveal>
              <p className="eyebrow mb-4 text-muted">Formats d’accompagnement</p>
              <h2 className="text-h2 mb-4">Des offres cadrées et évolutives.</h2>
              <p className="text-body mx-auto text-muted">
                Chaque proposition précise le problème traité, les livrables
                inclus et les modalités de suivi.
              </p>
            </Reveal>
          </div>

          <Reveal delay={1} className="mb-10 flex justify-center">
            <SegmentedControl
              items={offerFilters}
              activeId={activeFilter}
              onChange={setActiveFilter}
              ariaLabel="Filtrer les offres par domaine"
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredOffers.map((offer) => (
              <article
                key={offer.id}
                className="panel-swap bento-card flex flex-col p-7 sm:p-9"
              >
                <p className="eyebrow mb-2 text-muted">{offer.audience}</p>
                <h3 className="text-h3 mb-3">{offer.name}</h3>
                <p className="text-body mb-6 text-muted">{offer.summary}</p>
                <ul className="mb-7 space-y-2.5 text-sm text-ink">
                  {offer.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-muted">
                        +
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <span className="text-small text-muted">{offer.cadence}</span>
                  <Link to="/contact" className="link-arrow text-sm text-ink">
                    <span>Choisir ce format</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Processus de livraison */}
      <section className="bg-graphite py-18 text-cream sm:py-24">
        <div className="site-container">
          <Reveal className="mb-12 max-w-[600px]">
            <p className="eyebrow mb-4 text-cream/65">Livraison & continuité</p>
            <h2 className="text-h2 mb-4">Comment nous travaillons</h2>
            <p className="text-body text-cream/80">
              Le support et la continuité font partie intégrante de chaque
              projet, de la phase de découverte jusqu’au suivi après lancement.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={(index % 3) + 1}>
                <div className="card-dark flex h-full flex-col p-6">
                  <span className="font-heading text-xl font-bold text-cream/55">
                    {step.step}
                  </span>
                  <h3 className="text-h4 mt-3 mb-2 text-cream">{step.title}</h3>
                  <p className="text-small mb-5 text-cream/75">{step.description}</p>
                  <ul className="mt-auto space-y-1.5 border-t border-cream/15 pt-4 text-xs text-cream/70">
                    {step.checks.map((c) => (
                      <li key={c}>— {c}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-18 sm:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4 text-muted">Questions fréquentes</p>
            <h2 className="text-h2 mb-5">Des réponses directes.</h2>
            <p className="text-body mb-7 text-muted">
              Une question sur les délais, le fonctionnement ou un besoin
              spécifique ? Échangeons directement.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Poser une question
            </Link>
          </Reveal>

          <Reveal delay={1} className="border-t border-line">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-h4 transition-colors"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-ink bg-ink text-cream'
                          : 'group-hover:border-ink'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-350 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-body pb-6 pr-8 text-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
