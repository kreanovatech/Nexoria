import { useState } from 'react'

const navigation = [
  ['À propos', '/apropos'],
  ['Services', '/#services'],
  ['Secteurs', '/#secteurs'],
]

function SiteHeader({ currentPath }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-cream">
      <div className="site-container grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:h-20">
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 text-[15px] font-medium lg:flex xl:gap-8"
        >
          {navigation.map(([label, href]) => {
            const isCurrent = href === currentPath
            return (
              <a
                key={href}
                href={href}
                aria-current={isCurrent ? 'page' : undefined}
                className={
                  isCurrent
                    ? 'font-semibold text-accent underline underline-offset-8'
                    : 'transition-colors hover:text-accent'
                }
              >
                {label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md text-black lg:hidden"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {isMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <a
          href="/"
          className="flex items-center justify-self-center"
          aria-label="Nexoria — retour à l'accueil"
        >
          <img
            src="/Nexoria logo transparent.png"
            alt="Nexoria"
            className="h-10 w-auto sm:h-12"
          />
        </a>

        <a
          href="/#contact"
          className="btn btn-primary hidden min-h-11 justify-self-end px-5 text-sm lg:inline-flex"
        >
          Démarrer un projet
        </a>
        {/* Espace réservé pour garder le logo centré sur mobile */}
        <span aria-hidden="true" className="lg:hidden" />
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="menu-entry absolute inset-x-0 top-full flex flex-col border-t border-line bg-cream px-6 py-3 shadow-lg lg:hidden"
        >
          {[['Accueil', '/'], ...navigation, ['Contact', '/#contact']].map(
            ([label, href]) => {
              const isCurrent = href === currentPath
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`border-b border-line py-3 text-base last:border-0 ${
                    isCurrent ? 'font-semibold text-accent' : ''
                  }`}
                >
                  {label}
                </a>
              )
            },
          )}
        </nav>
      )}
    </header>
  )
}

export default SiteHeader
