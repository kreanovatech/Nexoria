const socials = [
  { name: 'LinkedIn', icon: <span className="text-[20px] font-bold">in</span> },
  { name: 'Facebook', icon: <span className="text-[26px] font-bold">f</span> },
  {
    name: 'Instagram',
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 fill-none stroke-current stroke-[1.8]"
      >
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
]

function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-cream">
      <div className="site-container flex flex-col gap-10 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-5 sm:gap-8">
          <img
            src="/Nexoria icone claire 1024.png"
            alt=""
            className="h-14 w-14 shrink-0 sm:h-[68px] sm:w-[68px]"
          />
          <div className="text-[16px] leading-[1.75] sm:text-[17px]">
            <p className="font-semibold">
              <a
                href="mailto:nexoria.contact@gmail.com"
                className="transition-colors hover:text-accent"
              >
                nexoria.contact@gmail.com
              </a>
            </p>
            <p>30 rue Bernar Mampouya</p>
            <p>Plateau ville, Brazzaville</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href="#"
              className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 border-black text-black transition-all duration-200 hover:-translate-y-1 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="site-container flex flex-col gap-1 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Nexoria. Tous droits réservés.</p>
          <p>Brazzaville, Congo-Brazzaville</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
