"use client"

import { useState, useEffect } from "react"
import { ShoppingBag, User } from "lucide-react"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[400ms] ease-in-out ${
        scrolled
          ? "h-16 bg-warm-white/70 backdrop-blur-xl shadow-[0_1px_0_0_var(--border)]"
          : "h-20 bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between h-full px-8 lg:px-16 max-w-[1440px] mx-auto">
        {/* Left Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {["Home", "Services", "Shop", "Gallery"].map((item) => (
            <li key={item}>
              <a
                href="#"
                className="relative text-xs tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground transition-colors duration-300 group"
              >
                {item}
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Centered Logo */}
        <h1
          className={`absolute left-1/2 -translate-x-1/2 font-serif transition-all duration-[400ms] ease-in-out ${
            scrolled ? "text-2xl xl:text-4xl text-foreground" : "text-2xl xl:text-4xl text-foreground"
          } tracking-widest`}
          style={{ fontWeight: 400 }}
        >
          <a href="#">{"P\u00C1SHMINA BEAUTY"}</a>
        </h1>

        {/* Right Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["About", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative text-xs tracking-[0.2em] uppercase text-foreground/80 hover:text-foreground transition-colors duration-300 group"
            >
              {item}
              <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button
            aria-label="Account"
            className="text-foreground/70 hover:text-foreground transition-colors duration-300"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
          </button>
          <button
            aria-label="Cart"
            className="relative text-foreground/70 hover:text-foreground transition-colors duration-300"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent text-warm-white text-[9px] flex items-center justify-center rounded-full">
              2
            </span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label="Menu"
          className="md:hidden text-foreground/70 hover:text-foreground transition-colors"
        >
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.2">
            <line x1="0" y1="1" x2="20" y2="1" />
            <line x1="0" y1="7" x2="20" y2="7" />
            <line x1="0" y1="13" x2="20" y2="13" />
          </svg>
        </button>
      </nav>
    </header>
  )
}
