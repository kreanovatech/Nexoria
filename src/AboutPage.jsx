import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'
import { serviceFamilies, team } from './content.js'

function AboutPage({ currentPath }) {
  return (
    <div className="min-h-screen bg-cream pt-[72px] text-ink sm:pt-20">
      <SiteHeader currentPath={currentPath} />

      <main>
        {/* Hero */}
        <section className="py-14 lg:py-20">
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-6 text-accent">À propos de Nexoria</p>
              <h1 className="mb-7 text-[38px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[52px] lg:text-[64px]">
                Création et technique, un seul interlocuteur
              </h1>
              <p className="mb-9 max-w-[520px] text-[18px] leading-[1.55] text-muted sm:text-[20px]">
                Nexoria est une startup de services numériques basée au
                Congo-Brazzaville. Nous accompagnons les PME, les organisations
                et les particuliers, avec un seul interlocuteur du début à la fin.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="/#contact" className="btn btn-primary">
                  Nous contacter
                </a>
                <a href="/#services" className="btn btn-outline">
                  Découvrir nos services
                </a>
              </div>
            </div>

            <figure className="img-leaf h-[340px] sm:h-[440px] lg:h-[560px]" data-reveal data-reveal-delay="1">
              <img
                src="/photo1.webp"
                alt="Deux professionnels travaillant ensemble sur un ordinateur"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        {/* Qui nous sommes */}
        <section className="border-y border-line bg-paper py-16 sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="max-w-[760px]" data-reveal>
              <h2 className="mb-6 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Qui nous sommes
              </h2>
              <div className="space-y-5 text-[17px] leading-[1.65] text-muted sm:text-[19px]">
                <p>
                  Nexoria est une startup de services numériques basée au
                  Congo-Brazzaville.
                </p>
                <p>
                  Nous accompagnons les PME, les autres organisations et les
                  particuliers dans leurs projets numériques : sites et
                  applications, automatisation, création et communication.
                </p>
                <p>
                  Nous commençons au Congo-Brazzaville, puis nous développerons
                  nos activités à l’international.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-ink py-16 text-cream sm:py-20 lg:py-24">
          <div className="site-container" data-reveal>
            <p className="eyebrow mb-6 text-cream/70">Notre mission</p>
            <p className="max-w-[960px] text-[30px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[42px] lg:text-[52px]">
              Faciliter le quotidien des entreprises et des individus grâce à
              des solutions technologiques.
            </p>
          </div>
        </section>

        {/* Ce que nous faisons */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="mb-12 max-w-[640px]" data-reveal>
              <p className="eyebrow mb-5 text-accent">Nos prestations</p>
              <h2 className="mb-5 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Ce que nous faisons
              </h2>
              <p className="text-[17px] leading-[1.65] text-muted sm:text-[19px]">
                Les prestations peuvent être réunies selon les besoins du
                projet, avec un seul interlocuteur.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {serviceFamilies.map((family, index) => (
                <article
                  key={family.title}
                  className="card p-6 sm:p-8"
                  data-reveal
                  data-reveal-delay={index % 2 === 0 ? '0' : '1'}
                >
                  <h3 className="mb-4 text-[20px] font-semibold sm:text-[22px]">
                    {family.title}
                  </h3>
                  <div className="space-y-4 text-[16px] leading-[1.65] text-muted">
                    {family.items.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Comment nous travaillons */}
        <section className="border-y border-line bg-paper py-16 sm:py-20 lg:py-24">
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-5 text-accent">Notre méthode</p>
              <h2 className="mb-6 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Comment nous travaillons
              </h2>
              <div className="max-w-[540px] space-y-5 text-[17px] leading-[1.65] text-muted sm:text-[19px]">
                <p>
                  Les prestations peuvent être réunies selon les besoins du
                  projet : création et technique avancent ensemble, sans
                  allers-retours entre plusieurs prestataires.
                </p>
                <p>
                  Vous avez un seul interlocuteur du début à la fin, qui
                  coordonne les compétences créatives et techniques nécessaires
                  à votre projet.
                </p>
              </div>
              <a href="/#contact" className="btn btn-primary mt-8">
                Nous contacter
              </a>
            </div>

            <figure className="img-leaf h-[320px] sm:h-[420px] lg:h-[520px]" data-reveal data-reveal-delay="1">
              <img
                src="/photo2.webp"
                alt="Deux professionnels travaillant ensemble sur un ordinateur portable"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* En images */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="mb-12 max-w-[640px]" data-reveal>
              <p className="eyebrow mb-5 text-accent">En images</p>
              <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Notre quotidien au travail
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <figure data-reveal>
                <div className="img-leaf h-[340px] sm:h-[440px]">
                  <img
                    src="/photo4-recadree.webp"
                    alt="Mains posées sur le clavier d’un ordinateur portable, vu du dessus"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-muted">
                  Concevoir, développer et tester au quotidien.
                </figcaption>
              </figure>
              <figure data-reveal data-reveal-delay="1">
                <div className="img-leaf h-[340px] sm:h-[440px]">
                  <img
                    src="/photo3-recadree.webp"
                    alt="Professionnel souriant travaillant devant son ordinateur"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-muted">
                  Un accompagnement humain, du digital utile.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Équipe */}
        <section className="scroll-mt-24 border-y border-line bg-paper py-16 sm:py-20 lg:py-24" id="equipe">
          <div className="site-container">
            <div className="mb-12 max-w-[640px]" data-reveal>
              <p className="eyebrow mb-5 text-accent">Les personnes</p>
              <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                L’équipe
              </h2>
            </div>

            <div className="grid gap-12 md:grid-cols-3 md:gap-8">
              {team.map((member, index) => (
                <article
                  key={member.name}
                  className="flex h-full flex-col text-center"
                  data-reveal
                  data-reveal-delay={index}
                >
                  <img
                    src={member.photo}
                    alt={`Portrait de ${member.name}`}
                    className="mx-auto aspect-square w-44 rounded-full object-cover object-top sm:w-52"
                    loading="lazy"
                  />
                  <h3 className="mt-7 text-[22px] font-normal leading-[1.35]">
                    {member.name}
                  </h3>
                  <p className="mt-2 font-bold text-ink">{member.role}</p>
                  <p className="mx-auto mt-5 max-w-[320px] text-[15px] leading-[1.75] text-ink">
                    {member.description}
                  </p>
                  <div className="mt-auto flex flex-wrap justify-center gap-3 pt-7">
                    <a
                      href={member.portfolio}
                      aria-label={`Portfolio de ${member.name}`}
                      className="btn btn-primary min-h-11 px-5 text-sm"
                    >
                      Portfolio
                    </a>
                    <a
                      href={member.linkedin}
                      aria-label={`LinkedIn de ${member.name}`}
                      className="btn btn-outline min-h-11 px-5 text-sm"
                    >
                      LinkedIn
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Où nous en sommes */}
        <section className="bg-ink py-16 text-cream sm:py-20 lg:py-24">
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-5 text-cream/70">Notre développement</p>
              <h2 className="mb-6 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Où nous en sommes
              </h2>
              <p className="max-w-[540px] text-[18px] leading-[1.6] sm:text-[21px]">
                Nous commençons au Congo-Brazzaville, puis nous développerons
                nos activités à l’international.
              </p>
            </div>

            <figure className="img-leaf h-[320px] sm:h-[420px] lg:h-[520px]" data-reveal data-reveal-delay="1">
              <img
                src="/photo5.webp"
                alt="Professionnel travaillant sur un ordinateur portable à côté d’un café et d’un téléphone"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div
            className="site-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
            data-reveal
          >
            <div>
              <p className="eyebrow mb-5 text-accent">Contact</p>
              <h2 className="max-w-[640px] text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                Parlons de votre projet
              </h2>
            </div>
            <a href="/#contact" className="btn btn-primary">
              Nous contacter
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export default AboutPage
