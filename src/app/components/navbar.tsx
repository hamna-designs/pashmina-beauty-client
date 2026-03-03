import { useState, useEffect } from "react"
import { Link } from "react-router"
import { ShoppingBag, User, X } from "lucide-react"
import { useCart } from "../context/cart-context"
import { useAuth } from "../contexts/auth-context"
import { ProfileDropdown } from "./profile-dropdown"
import { AuthModal } from "./auth-modal"

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/shop", label: "Shop" },
  { to: "#", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { setIsCartOpen, getTotalItems } = useCart()
  const { isAuthenticated, user } = useAuth()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
    setIsProfileOpen(false)
  }

  const handleOpenAuth = () => {
    setShowAuthModal(true)
  }

  const linkClass = "relative text-[11px] sm:text-xs tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground transition-colors duration-300 group"
  const underline = "absolute left-1/2 -translate-x-1/2 -bottom-1 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-[400ms] ease-in-out
        h-14 sm:h-16 ${scrolled ? "md:h-14 lg:h-16" : "md:h-16 lg:h-20"}
        ${scrolled ? "bg-warm-white/85 backdrop-blur-xl shadow-[0_1px_0_0_var(--border)]" : "bg-transparent"}
      `}
    >
      <nav className="flex items-center justify-between h-full px-4 sm:px-6 lg:px-12 xl:px-16 max-w-[1440px] mx-auto relative">
        {/* Desktop: Left Nav */}
        <ul className="hidden md:flex items-center gap-5 xl:gap-8">
          {navLinks.slice(0, 4).map(({ to, label }) => (
            <li key={label}>
              {to.startsWith("#") ? (
                <a href={to} className={linkClass}>{label}<span className={underline} /></a>
              ) : (
                <Link to={to} className={linkClass}>{label}<span className={underline} /></Link>
              )}
            </li>
          ))}
        </ul>

        {/* Logo: center on mobile, center on desktop (absolute) */}
        <h1
          className="absolute left-1/2 -translate-x-1/2 font-serif tracking-[0.12em] sm:tracking-widest transition-all duration-[400ms] text-lg sm:text-xl md:text-2xl xl:text-3xl text-foreground pointer-events-auto z-10"
          style={{ fontWeight: 400 }}
        >
          <Link to="/">{"PÁSHMINA BEAUTY"}</Link>
        </h1>

        {/* Desktop: Right Nav (About, Contact, Profile, Cart) */}
        <div className="hidden md:flex items-center gap-5 xl:gap-8">
          <Link to="/about" className={linkClass}>About<span className={underline} /></Link>
          <Link to="/contact" className={linkClass}>Contact<span className={underline} /></Link>
          <div className="relative">
            {isAuthenticated ? (
              <Link
                to="/profile"
                aria-label="Profile"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 bg-gradient-to-br from-blush/60 to-accent/30 hover:shadow-lg hover:shadow-accent/20 shrink-0"
              >
                <span className="text-foreground font-serif text-sm" style={{ fontWeight: 400 }}>
                  {user?.name?.charAt(0).toUpperCase() ?? "?"}
                </span>
              </Link>
            ) : (
              <>
                <button
                  aria-label="Account"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 text-foreground/70 hover:text-foreground hover:bg-secondary/30 shrink-0"
                >
                  <User className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.5} />
                </button>
                <ProfileDropdown
                  isOpen={isProfileOpen}
                  onClose={() => setIsProfileOpen(false)}
                  onOpenAuth={handleOpenAuth}
                />
              </>
            )}
          </div>
          <button
            aria-label="Cart"
            className="relative text-foreground/70 hover:text-foreground transition-colors duration-300 p-1"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.5} />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-accent text-warm-white text-[10px] flex items-center justify-center rounded-full">
              {getTotalItems()}
            </span>
          </button>
        </div>

        {/* Responsive only: [Menu][Cart] (left) | Logo (center) | [Profile] (right) */}
        <div className="flex md:hidden items-center justify-between w-full absolute inset-0 px-4 sm:px-6 pointer-events-none [&>*]:pointer-events-auto relative z-10">
          <div className="flex items-center gap-0">
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground/80 hover:text-foreground transition-colors touch-manipulation"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden />
              ) : (
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                  <line x1="0" y1="1" x2="20" y2="1" />
                  <line x1="0" y1="7" x2="20" y2="7" />
                  <line x1="0" y1="13" x2="20" y2="13" />
                </svg>
              )}
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground/80 touch-manipulation"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute top-2 right-2 min-w-[18px] h-[18px] px-1 bg-accent text-warm-white text-[9px] flex items-center justify-center rounded-full">
                {getTotalItems()}
              </span>
            </button>
          </div>
          <div className="flex items-center">
            {isAuthenticated ? (
              <Link
                to="/profile"
                aria-label="Profile"
                className="min-w-[44px] min-h-[44px] w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-blush/60 to-accent/30 text-foreground font-serif shrink-0 hover:shadow-md hover:shadow-accent/20 transition-all active:scale-95 touch-manipulation"
                style={{ fontWeight: 400 }}
              >
                <span className="text-sm leading-none">
                  {user?.name?.charAt(0).toUpperCase() ?? "?"}
                </span>
              </Link>
            ) : (
              <button
                type="button"
                aria-label="Account"
                onClick={() => handleOpenAuth()}
                className="min-w-[44px] min-h-[44px] w-10 h-10 flex items-center justify-center text-foreground/80 rounded-full hover:bg-secondary/50 transition-colors shrink-0 touch-manipulation"
              >
                <User className="w-5 h-5" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile only: one overlay — fixed top (header is always h-14 sm:h-16 on mobile) */}
      <div
        className={`fixed top-14 left-0 right-0 bottom-0 sm:top-16 bg-background/95 backdrop-blur-md z-[90] md:hidden transition-[opacity,visibility] duration-300 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col pt-8 px-6 pb-12 h-full overflow-y-auto">
          <ul className="space-y-0">
            {navLinks.map(({ to, label }) => (
              <li key={label}>
                {to.startsWith("#") ? (
                  <a href={to} className="block py-3 text-sm tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground border-b border-border/50" onClick={() => setMobileOpen(false)}>{label}</a>
                ) : (
                  <Link to={to} className="block py-3 text-sm tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground border-b border-border/50" onClick={() => setMobileOpen(false)}>{label}</Link>
                )}
              </li>
            ))}
            {isAuthenticated && (
              <li>
                <Link to="/profile" className="block py-3 text-sm tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground border-b border-border/50" onClick={() => setMobileOpen(false)}>Profile</Link>
              </li>
            )}
          </ul>
        </nav>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </header>
  )
}