import { useEffect, useRef } from "react"

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.2 }
    )

    const children = sectionRef.current?.querySelectorAll("[data-animate]")
    children?.forEach((child) => observer.observe(child))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-28 bg-background"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
        <p
          data-animate
          className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase text-muted-foreground opacity-0"
        >
          Our Philosophy
        </p>

        <h2
          data-animate
          className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mt-4 sm:mt-6 text-foreground leading-[1.2] opacity-0 text-balance"
        >
          Beauty is not a pursuit.{" "}
          <span className="italic text-accent">It is a practice.</span>
        </h2>

        <div className="w-10 sm:w-12 h-px bg-accent mx-auto mt-6 sm:mt-10 mb-6 sm:mb-10" />

        <div className="flex flex-col gap-6 sm:gap-8">
          <div data-animate className="opacity-0">
            <h3 className="font-serif text-base sm:text-lg text-foreground mb-1.5 sm:mb-2">
              Rare Formulations
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Each product is crafted from the rarest botanicals, sourced from
              the valleys of Kashmir, the gardens of Grasse, and the volcanic
              shores of Jeju Island.
            </p>
          </div>

          <div className="w-full h-px bg-border" />

          <div data-animate className="opacity-0">
            <h3 className="font-serif text-base sm:text-lg text-foreground mb-1.5 sm:mb-2">
              Intentional Ritual
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our treatments are ceremonies, not appointments. Every touch is
              deliberate, every moment designed to restore balance and reveal
              your most luminous self.
            </p>
          </div>

          <div className="w-full h-px bg-border" />

          <div data-animate className="opacity-0">
            <h3 className="font-serif text-base sm:text-lg text-foreground mb-1.5 sm:mb-2">
              Timeless Heritage
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Drawing from centuries of Middle Eastern and Korean beauty wisdom,
              we honor traditions that have stood the test of time while
              embracing modern precision.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
