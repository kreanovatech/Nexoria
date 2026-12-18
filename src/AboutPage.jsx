import {
  MaskedHeadline,
  ParallaxLeaf,
  Reveal,
  ScrollScaleStage,
} from './components/Motion.jsx'
import { roadmapMilestones, serviceFamilies, team } from './content.js'
import { Link } from './router.jsx'

function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-14 lg:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-6 text-muted">À propos de Nexoria</p>
            </Reveal>
            <MaskedHeadline
              immediate
              lines={['Création et technique,', 'un seul interlocuteur.']}
              className="text-h1 mb-7"
            />
            <Reveal delay={2}>
              <p className="text-intro mb-9 max-w-[520px] text-muted">
                Nexoria est une entreprise de services numériques basée au
                Congo-Brazzaville. Nous accompagnons les PME, les organisations
                et les particuliers, avec un seul interlocuteur du début à la
                fin.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn btn-primary">
                  Nous contacter
                </Link>
                <Link to="/services" className="link-arrow px-2 py-2 text-ink">
                  <span>Découvrir nos services</span>
                  <span aria-hidden="true">›</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <ScrollScaleStage>
            <ParallaxLeaf
              src="/photo1.webp"
              alt="Deux professionnels travaillant ensemble sur un ordinateur"
              className="h-[340px] shadow-xl sm:h-[440px] lg:h-[540px]"
              fetchPriority="high"
              loading="eager"
            />
          </ScrollScaleStage>
        </div>
      </section>

      {/* Qui nous sommes */}
      <section className="border-y border-line bg-paper py-18 sm:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4 text-muted">Identité</p>
            <h2 className="text-h2">Qui nous sommes.</h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="text-body space-y-5 text-muted">
              <p>
                Nexoria est une startup de services numériques basée à
                Brazzaville, en République du Congo.
              </p>
              <p>
                Nous accompagnons les PME, les autres organisations et les
                particuliers dans leurs projets numériques : sites et
                applications, automatisation, création et communication.
              </p>
              <p>
                Nous commençons au Congo-Brazzaville, puis nous développerons
                nos activités en Afrique centrale et à l’international.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-graphite py-18 text-cream sm:py-24">
        <div className="site-container">
          <Reveal>
            <p className="eyebrow mb-6 text-cream/65">Notre mission</p>
            <p className="text-h2 max-w-[920px]">
              Faciliter le quotidien des entreprises et des individus grâce à
              des solutions technologiques utiles, claires et humaines.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Ce que nous faisons */}
      <section className="py-18 sm:py-24">
        <div className="site-container">
          <Reveal className="mb-12 max-w-[620px]">
            <p className="eyebrow mb-5 text-muted">Nos prestations</p>
            <h2 className="text-h2 mb-5">Ce que nous faisons.</h2>
            <p className="text-body text-muted">
              Les prestations peuvent être réunies selon les besoins du projet,
              avec un seul interlocuteur.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {serviceFamilies.map((family, index) => (
              <Reveal key={family.title} delay={(index % 2) + 1}>
                <article className="bento-card h-full p-7 sm:p-9">
                  <p className="eyebrow mb-3 text-muted">0{index + 1}</p>
                  <h3 className="text-h3 mb-4">{family.title}</h3>
                  <div className="text-body space-y-3 text-muted">
                    {family.items.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comment nous travaillons */}
      <section className="border-y border-line bg-paper py-18 sm:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-5 text-muted">Notre méthode</p>
            <h2 className="text-h2 mb-6">Comment nous travaillons.</h2>
            <div className="text-body max-w-[540px] space-y-5 text-muted">
              <p>
                Les prestations peuvent être réunies selon les besoins du
                projet : création et technique avancent ensemble, sans
                allers-retours entre plusieurs prestataires.
              </p>
              <p>
                Vous avez un seul interlocuteur du début à la fin, qui coordonne
                les compétences créatives et techniques nécessaires à votre
                projet.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn btn-primary">
                Nous contacter
              </Link>
              <Link to="/realisations" className="link-arrow px-2 py-2 text-ink">
                <span>Voir notre savoir-faire</span>
                <span aria-hidden="true">›</span>
              </Link>
            </div>
          </Reveal>

          <ParallaxLeaf
            src="/photo2.webp"
            alt="Deux professionnels travaillant ensemble sur un ordinateur portable"
            className="h-[320px] sm:h-[420px] lg:h-[500px]"
          />
        </div>
      </section>

      {/* En images */}
      <section className="py-18 sm:py-24">
        <div className="site-container">
          <Reveal className="mb-12 max-w-[640px]">
            <p className="eyebrow mb-5 text-muted">En images</p>
            <h2 className="text-h2">Notre quotidien au travail.</h2>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal delay={1}>
              <figure>
                <ParallaxLeaf
                  src="/photo4-recadree.webp"
                  alt="Mains posées sur le clavier d’un ordinateur portable, vu du dessus"
                  className="h-[340px] sm:h-[440px]"
                />
                <figcaption className="text-small mt-3 text-muted">
                  Concevoir, développer et tester au quotidien.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={2}>
              <figure>
                <ParallaxLeaf
                  src="/photo3-recadree.webp"
                  alt="Professionnel souriant travaillant devant son ordinateur"
                  className="h-[340px] sm:h-[440px]"
                />
                <figcaption className="text-small mt-3 text-muted">
                  Un accompagnement humain, du digital utile.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section
        className="scroll-mt-24 border-y border-line bg-paper py-18 sm:py-24"
        id="equipe"
      >
        <div className="site-container">
          <Reveal className="mb-14 max-w-[640px]">
            <p className="eyebrow mb-5 text-muted">Les personnes</p>
            <h2 className="text-h2">L’équipe fondatrice.</h2>
          </Reveal>

          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index + 1}>
                <article className="flex h-full flex-col text-center">
                  <img
                    src={member.photo}
                    alt={`Portrait de ${member.name}`}
                    className="mx-auto aspect-square w-44 rounded-full object-cover object-top transition-transform duration-500 hover:scale-[1.03] sm:w-48"
                    loading="lazy"
                  />
                  <h3 className="text-h3 mt-6">{member.name}</h3>
                  <p className="text-h4 mt-1.5 text-ink">{member.role}</p>
                  <p className="text-small mt-1 text-muted">{member.focus}</p>
                  <p className="text-small mx-auto mt-5 max-w-[320px] leading-relaxed text-muted">
                    {member.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Où nous en sommes */}
      <section className="bg-graphite py-18 text-cream sm:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-5 text-cream/65">Notre développement</p>
            <h2 className="text-h2 mb-6">Où nous en sommes.</h2>
            <p className="text-intro mb-9 max-w-[540px] text-cream/85">
              Nous commençons au Congo-Brazzaville, puis nous développerons nos
              activités en Afrique centrale et à l’international.
            </p>

            <div className="divide-y divide-cream/15 border-y border-cream/15">
              {roadmapMilestones.map((item, idx) => (
                <div key={item.phase} className="py-4">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-heading text-sm font-semibold text-cream">
                      0{idx + 1} · {item.phase}
                    </span>
                    <span className="text-xs text-cream/60">{item.location}</span>
                  </div>
                  <p className="text-small text-cream/75">{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <ParallaxLeaf
            src="/photo5.webp"
            alt="Professionnel travaillant sur un ordinateur portable à côté d’un café et d’un téléphone"
            className="h-[320px] sm:h-[420px] lg:h-[520px]"
          />
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-18 sm:py-24">
        <div className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow mb-5 text-muted">Contact</p>
            <h2 className="text-h2 max-w-[640px]">Parlons de votre projet.</h2>
          </Reveal>
          <Reveal delay={1}>
            <Link to="/contact" className="btn btn-primary">
              Nous contacter
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
