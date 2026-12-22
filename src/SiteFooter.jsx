import { siteInfo } from './content.js'
import { Link } from './router.jsx'

const socials = [
  {
    name: 'LinkedIn',
    href: siteInfo.socials.linkedin,
    icon: <span className="text-h4">in</span>,
  },
  {
    name: 'Facebook',
    href: siteInfo.socials.facebook,
    icon: <span className="text-h4">f</span>,
  },
  {
    name: 'TikTok',
    href: siteInfo.socials.tiktok,
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-current"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.01a6.33 6.33 0 0 0-.96-.08A6.34 6.34 0 0 0 3.15 15.27a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.76a8.28 8.28 0 0 0 4.85 1.56V6.87a4.83 4.83 0 0 1-1.09-.18z" />
      </svg>
    ),
  },
]

function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-stone">
      <div className="site-container grid gap-10 py-14 md:grid-cols-[1.3fr_0.8fr_0.8fr_auto]">
        <div className="flex min-w-0 items-start gap-4">
          <img
            src="/Nexoria icone claire 1024.png"
            alt=""
            className="h-12 w-12 shrink-0 rounded-2xl border border-line sm:h-14 sm:w-14"
          />
          <div className="space-y-1">
            <p className="font-heading text-base font-semibold text-ink">
              {siteInfo.name}
            </p>
            <p className="text-small text-muted">{siteInfo.tagline}</p>
            <p className="pt-2 text-sm font-medium text-ink">
              <a
                href={`mailto:${siteInfo.email}`}
                className="underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
              >
                {siteInfo.email}
              </a>
            </p>
            <p className="text-sm text-muted">
              {siteInfo.addressLine1}, {siteInfo.addressLine2}
            </p>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ink">Découvrir</p>
          <ul className="space-y-2.5 text-sm text-muted">
            <li>
              <Link to="/" className="transition-colors hover:text-ink">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/services" className="transition-colors hover:text-ink">
                Services
              </Link>
            </li>
            <li>
              <Link to="/realisations" className="transition-colors hover:text-ink">
                Savoir-faire
              </Link>
            </li>
            <li>
              <Link to="/apropos" className="transition-colors hover:text-ink">
                À propos
              </Link>
            </li>
            <li>
              <Link to="/assistant" className="transition-colors hover:text-ink">
                Assistant
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-ink">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ink">Informations</p>
          <ul className="space-y-2.5 text-sm text-muted">
            <li>
              <Link to="/mentions-legales" className="transition-colors hover:text-ink">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link to="/confidentialite" className="transition-colors hover:text-ink">
                Confidentialité
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start md:items-end">
          <p className="eyebrow mb-4 text-ink">Suivre</p>
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 bg-paper text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                aria-label={`${social.name} (nouvel onglet)`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="site-container text-footer flex flex-col gap-2 py-5 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteInfo.name}. Tous droits réservés.</p>
          <p>Brazzaville, {siteInfo.country}</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
