"use client"

import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-secondary">
      {/* Soft ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blush/30 via-transparent to-secondary/50 animate-breathe" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-[1440px] mx-auto px-8 lg:px-16 pt-24 pb-16 gap-12 lg:gap-8">
        {/* Text content */}
        <div className="flex flex-col items-start lg:max-w-xl">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.1] text-foreground animate-fade-in-up text-balance">
            Where Beauty
            <br />
            <span className="italic text-accent">Becomes</span> Ritual.
          </h1>
          <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground max-w-md animate-fade-in-up-delay-1">
            A sanctuary of refined indulgence. Curated treatments and rare
            formulations that honor the art of timeless beauty.
          </p>
          <div className="flex items-center gap-4 mt-10 animate-fade-in-up-delay-2">
            <a
              href="#"
              className="px-8 py-3 bg-foreground text-primary-foreground text-xs tracking-[0.2em] uppercase rounded-full hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg hover:shadow-foreground/10"
            >
              Book Treatment
            </a>
            <a
              href="#"
              className="px-8 py-3 border border-foreground/20 text-foreground text-xs tracking-[0.2em] uppercase rounded-full hover:border-foreground/50 transition-all duration-300"
            >
              Discover Products
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative w-full lg:w-[45%] aspect-[3/4] max-h-[70vh] animate-fade-in-up-delay-1">
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
            <Image
              src="/images/hero.jpg"
              alt="Luxury beauty portrait with flawless dewy skin"
              fill
              className="object-cover animate-[fade-in-up_0.8s_ease-out_forwards] scale-[1.05] hover:scale-100 transition-transform duration-[1.2s] ease-out"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
