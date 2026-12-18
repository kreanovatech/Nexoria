import AssistantPanel from '../components/AssistantPanel.jsx'
import { MaskedHeadline, Reveal } from '../components/Motion.jsx'
import { siteInfo } from '../content.js'
import { Link } from '../router.jsx'

function AssistantPage() {
  return (
    <div>
      <section className="py-14 lg:py-20">
        <div className="site-container grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow mb-5 text-muted">Assistant Nexoria</p>
            </Reveal>
            <MaskedHeadline
              immediate
              lines={['Un renseignement ?', 'Posez votre question.']}
              className="text-h1 mb-6"
            />
            <Reveal delay={2}>
              <p className="text-intro mb-8 max-w-[460px] text-muted">
                Obtenez immédiatement des précisions sur nos services, notre
                méthode d’accompagnement ou la préparation de votre projet.
              </p>

              <div className="space-y-4 border-t border-line pt-6 text-sm">
                <p className="font-semibold text-ink">
                  Vous préférez un échange direct avec l’équipe ?
                </p>
                <p className="text-muted">
                  Écrivez-nous à{' '}
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    {siteInfo.email}
                  </a>{' '}
                  ou utilisez le formulaire de cadrage.
                </p>
                <div className="pt-2">
                  <Link to="/contact" className="link-arrow text-ink">
                    <span>Ouvrir la page Contact</span>
                    <span aria-hidden="true">›</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div className="bento-card overflow-hidden">
              <AssistantPanel />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default AssistantPage
