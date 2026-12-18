import { useEffect, useState } from 'react'
import { Link } from './router.jsx'
import { useRouter } from './routerContext.js'

const navigation = [
  ['Accueil', '/'],
  ['Services', '/services'],
  ['Savoir-faire', '/realisations'],
  ['À propos', '/apropos'],
  ['Contact', '/contact'],
]

function SiteHeader() {
  const { path } = useRouter()
  const [openForPath, setOpenForPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const isMenuOpen = openForPath === path

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line/80 bg-cream/85 backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-line/50 bg-cream/95 backdrop-blur-md'
      }`}
    >
      <div className="site-container flex h-16 items-center justify-between gap-6 sm:h-[68px]">
        <Link
          to="/"
          className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-80"
          aria-label="Nexoria — retour à l'accueil"
        >
          <img
            src="/Nexoria logo transparent.png"
            alt="Nexoria"
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="text-nav hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {navigation.map(([label, href]) => {
            const isCurrent = href === path
            return (
              <Link
                key={href}
                to={href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative py-1 transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-center after:rounded-full after:bg-ink after:transition-transform after:duration-300 ${
                  isCurrent
                    ? 'font-semibold text-ink after:scale-x-100'
                    : 'text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="btn btn-primary hidden min-h-[38px] px-4 text-xs sm:text-sm lg:inline-flex"
          >
            Démarrer un projet
          </Link>

          <button
            type="button"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5 lg:hidden"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenForPath((prev) => (prev === path ? null : path))}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              {isMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="menu-entry absolute inset-x-0 top-full flex flex-col border-b border-line bg-cream/98 px-6 py-5 shadow-lg backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col divide-y divide-line">
            {navigation.map(([label, href]) => {
              const isCurrent = href === path
              return (
                <Link
                  key={href}
                  to={href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => setOpenForPath(null)}
                  className={`text-nav flex items-center justify-between py-3.5 ${
                    isCurrent ? 'font-semibold text-ink' : 'text-muted'
                  }`}
                >
                  <span>{label}</span>
                  <span aria-hidden="true" className="text-xs">
                    ›
                  </span>
                </Link>
              )
            })}
          </div>
          <Link
            to="/contact"
            onClick={() => setOpenForPath(null)}
            className="btn btn-primary mt-5 w-full"
          >
            Démarrer un projet
          </Link>
        </nav>
      )}
    </header>
  )
}

export default SiteHeader
