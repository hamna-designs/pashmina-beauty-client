import React from "react"
import { Link } from "react-router"
import { ImageWithFallback } from "./image/ImageWithFallback"

const services = [
  {
    id: 'radiant-glow-facial',
    title: "Signature Facial",
    description: "A bespoke facial ritual tailored to your skin's unique needs, combining ancient techniques with modern science.",
    duration: "90 min",
    price: "$350",
    image: "https://images.unsplash.com/photo-1722350766824-f8520e9676ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzcGElMjBmYWNpYWwlMjB0cmVhdG1lbnQlMjBtYXNzYWdlfGVufDF8fHx8MTc3MjM5MTYzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral",
  },
  {
    id: 'golden-radiance-therapy',
    title: "Gold Radiance Treatment",
    description: "Luxurious 24k gold-infused therapy that restores luminosity and lifts the skin for a youthful glow.",
    duration: "120 min",
    price: "$520",
    image: "https://images.unsplash.com/photo-1758297679736-2e6ff92d2021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwYSUyMGJhdGglMjBnb2xkZW4lMjBsdXh1cnl8ZW58MXx8fHwxNzcyMzkxNjQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral",
  },
  {
    id: 'rose-quartz-renewal',
    title: "Rose Quartz Facial",
    description: "A cooling crystal massage paired with rare botanical extracts to soothe, sculpt, and rejuvenate.",
    duration: "75 min",
    price: "$295",
    image: "https://images.unsplash.com/photo-1707812343087-c9ff9e5abb43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMGhhaXIlMjB0cmVhdG1lbnQlMjBzYWxvbnxlbnwxfHx8fDE3NzIzOTE2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral",
  },
]

export function FeaturedServices() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-secondary">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase text-muted-foreground">
            Featured Treatments
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mt-2 sm:mt-3 text-foreground text-balance">
            Signature Experiences
          </h2>
        </div>

        {/* Desktop: original 3 cards in one row */}
        <div className="hidden md:grid grid-cols-3 gap-6 lg:gap-10">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        {/* Responsive only: 2 cards first row, 1 card second row (same size as first row) */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:hidden">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service }: { service: (typeof services)[0] }) {
  return (
    <div className="group">
      <div className="relative rounded-[3px] overflow-hidden aspect-[3/4]">
        <ImageWithFallback
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
      </div>
      <div className="mt-4 sm:mt-6 text-center">
        <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-foreground mb-2 sm:mb-3">
          {service.title}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3 sm:mb-4 max-w-sm mx-auto px-2">
          {service.description}
        </p>
        <div className="flex items-center justify-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-muted-foreground tracking-wider mb-4 sm:mb-6">
          <span>{service.duration}</span>
          <span>•</span>
          <span className="font-serif text-base sm:text-lg text-foreground">{service.price}</span>
        </div>
        <Link
          to={`/booking/${service.id}`}
          className="inline-block px-5 py-2 sm:px-6 sm:py-2.5 border border-foreground/20 text-foreground text-[10px] sm:text-xs tracking-[0.2em] uppercase rounded-[3px] hover:bg-foreground hover:text-primary-foreground transition-all duration-300"
        >
          Book Now
        </Link>
      </div>
    </div>
  )
}
