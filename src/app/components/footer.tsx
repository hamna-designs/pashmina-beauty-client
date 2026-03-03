import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="w-full h-px bg-border" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-8 sm:py-10 lg:py-12">
        <div className="text-center">
          <Link
            to="/"
            className="font-serif text-lg sm:text-xl md:text-2xl tracking-[0.12em] sm:tracking-widest text-foreground inline-block"
            style={{ fontWeight: 400 }}
          >
            {"PÁSHMINA BEAUTY"}
          </Link>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-4 sm:mt-6">
          <Link
            to="/"
            className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            to="/services"
            className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Services
          </Link>
          <Link
            to="/shop"
            className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Shop
          </Link>
          <a
            href="#"
            className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Gallery
          </a>
          <Link
            to="/about"
            className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Contact
          </Link>
        </nav>

        {/* Contact */}
        <p className="text-center text-[10px] sm:text-xs text-muted-foreground mt-4 sm:mt-6 tracking-wider">
          hello@pashminabeauty.com
        </p>

        <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-6">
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
        <p className="text-center text-[9px] sm:text-[10px] text-muted-foreground/60 mt-6 sm:mt-8 tracking-wider">
          {"© 2026 Pashmína Beauty. All rights reserved."}
        </p>
      </div>
    </footer>
  )
}