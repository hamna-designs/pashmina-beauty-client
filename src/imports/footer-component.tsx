export function Footer() {
  return (
    <footer className="bg-secondary">
      {/* Subtle top divider */}
      <div className="w-full h-px bg-border" />

      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-16 lg:py-20">
        {/* Logo */}
        <div className="text-center">
          <a
            href="#"
            className="font-serif text-3xl tracking-[0.15em] text-foreground inline-block"
          >
            {"Pashm\u00EDn\u00E1"}
          </a>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-6 lg:gap-10 mt-8">
          {["Home", "Services", "Shop", "Gallery", "About", "Contact"].map(
            (link) => (
              <a
                key={link}
                href="#"
                className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link}
              </a>
            )
          )}
        </nav>

        {/* Contact */}
        <p className="text-center text-xs text-muted-foreground mt-8 tracking-wider">
          hello@pashminabeauty.com
        </p>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-6 mt-8">
          {/* Instagram */}
          <a
            href="#"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          {/* Pinterest */}
          <a
            href="#"
            aria-label="Pinterest"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 12a4 4 0 1 1 8 0c0 4-3 5-3 8" />
              <path d="M9.5 17l1.5 4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          </a>
          {/* Twitter/X */}
          <a
            href="#"
            aria-label="X (formerly Twitter)"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-center text-[10px] text-muted-foreground/60 mt-10 tracking-wider">
          {"© 2026 Pashm\u00EDn\u00E1 Beauty. All rights reserved."}
        </p>
      </div>
    </footer>
  )
}
