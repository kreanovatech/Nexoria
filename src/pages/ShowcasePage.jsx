import { useState } from 'react'
import {
  MaskedHeadline,
  ParallaxLeaf,
  Reveal,
  SegmentedControl,
} from '../components/Motion.jsx'
import { showcaseDemos } from '../content.js'
import { Link } from '../router.jsx'

const demoTabs = [
  { id: 'vitrine-mobile', label: 'Vitrine mobile' },
  { id: 'whatsapp-flow', label: 'WhatsApp & IA' },
  { id: 'studio-motion', label: 'Identité & Motion' },
  { id: 'mvp-dashboard', label: 'Application métier' },
]

const demoVisuals = {
  web: {
    src: '/photo3-recadree.webp',
    alt: 'Conception de site web rapide et mobile',
    caption: 'Parcours mobile léger, conçu pour convertir sans friction.',
  },
  whatsapp: {
    src: '/photo5.webp',
    alt: 'Coordination d’outils numériques et suivi client',
    caption: 'Réponses rapides automatisées avec reprise humaine fluide.',
  },
  motion: {
    src: '/photo1.webp',
    alt: 'Travail créatif sur identité visuelle et motion design',
    caption: 'Direction artistique unifiée entre identité, vidéo et interfaces.',
  },
  app: {
    src: '/photo4-recadree.webp',
    alt: 'Développement d’application web sur ordinateur',
    caption: 'Outils métier sobres, fiables et adaptés au quotidien.',
  },
}

function ShowcasePage() {
  const [activeId, setActiveId] = useState(showcaseDemos[0].id)
  const currentDemo =
    showcaseDemos.find((d) => d.id === activeId) || showcaseDemos[0]
  const visual = demoVisuals[currentDemo.previewType] || demoVisuals.web

  return (
    <div>
      {/* Hero centré */}
      <section className="py-14 lg:py-24">
        <div className="site-container mx-auto max-w-[820px] text-center">
          <Reveal>
            <p className="eyebrow mb-5 text-muted">Savoir-faire & Cas d’usage</p>
          </Reveal>
          <MaskedHeadline
            immediate
            lines={['Ce que nous concevons', 'au quotidien.']}
            className="text-h1 mb-7"
          />
          <Reveal delay={2}>
            <p className="text-intro mx-auto mb-9 max-w-[590px] text-muted">
              Quatre typologies de solutions que nous réalisons pour les
              entreprises et organisations : sobres, rapides sur mobile et
              pensées pour durer.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn btn-primary">
                Démarrer un projet
              </Link>
              <Link to="/services" className="link-arrow px-2 py-2 text-ink">
                <span>Voir nos offres</span>
                <span aria-hidden="true">›</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sélecteur interactif Microsoft 365 / Apple */}
      <section className="border-y border-line bg-paper py-16 sm:py-24">
        <div className="site-container">
          <Reveal className="mb-10 flex justify-center">
            <SegmentedControl
              items={demoTabs}
              activeId={activeId}
              onChange={setActiveId}
              ariaLabel="Choisir un cas d'usage"
            />
          </Reveal>

          <div className="bento-card p-6 sm:p-10 lg:p-12">
            <div
              key={currentDemo.id}
              className="panel-swap grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14"
            >
              <div>
                <p className="eyebrow mb-4 text-muted">{currentDemo.context}</p>
                <h2 className="text-h2 mb-5">{currentDemo.title}</h2>
                <p className="text-body mb-7 text-muted">
                  {currentDemo.description}
                </p>

                <div className="border-t border-line pt-6">
                  <p className="eyebrow mb-4 text-ink">Points clés</p>
                  <ul className="space-y-2.5 text-sm text-ink">
                    {currentDemo.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-muted">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link to="/contact" className="btn btn-primary">
                    Adapter ce format à mon besoin
                  </Link>
                </div>
              </div>

              <figure>
                <ParallaxLeaf
                  variant="stage"
                  src={visual.src}
                  alt={visual.alt}
                  className="h-[300px] sm:h-[400px] lg:h-[460px]"
                />
                <figcaption className="text-small mt-3 text-muted">
                  {visual.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Grille Bento des 4 cas d'usage */}
      <section className="py-18 sm:py-24">
        <div className="site-container">
          <Reveal className="mb-12 max-w-[600px]">
            <p className="eyebrow mb-4 text-muted">Vue d’ensemble</p>
            <h2 className="text-h2">Tous les cas d’usage.</h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {showcaseDemos.map((demo, idx) => (
              <Reveal key={demo.id} delay={(idx % 2) + 1}>
                <article className="bento-card flex h-full flex-col p-7 sm:p-9">
                  <p className="eyebrow mb-3 text-muted">0{idx + 1}</p>
                  <h3 className="text-h3 mb-2">{demo.title}</h3>
                  <p className="text-small mb-4 text-muted">{demo.context}</p>
                  <p className="text-body mb-6 text-muted">{demo.description}</p>
                  <ul className="mt-auto space-y-2 border-t border-line pt-5 text-sm text-ink">
                    {demo.highlights.map((h) => (
                      <li key={h}>— {h}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bannière CTA */}
      <section className="bg-graphite py-18 text-cream sm:py-22">
        <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Reveal className="max-w-[600px]">
            <p className="eyebrow mb-4 text-cream/65">Prochaine étape</p>
            <h2 className="text-h2 mb-3">
              Vous souhaitez une démonstration adaptée à votre activité ?
            </h2>
            <p className="text-body text-cream/80">
              Nous préparons un cadrage clair et une première proposition
              contextualisée avant tout engagement.
            </p>
          </Reveal>
          <Reveal delay={1}>
            <Link to="/contact" className="btn btn-light">
              Demander un échange
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default ShowcasePage
