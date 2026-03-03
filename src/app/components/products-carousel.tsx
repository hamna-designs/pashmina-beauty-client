import { useState } from "react"
import { Link } from "react-router"
import product1 from "@/assets/7371a4d04b0c444bc8137ae9a9a210fa927815a9.png"
import product2 from "@/assets/4c955c0369905dde247174dd1f1ae583633d3dcb.png"
import product3 from "@/assets/e83b747243d5bea50e52a3be79119f79405c652e.png"
import product4 from "@/assets/cb831a25bc6cf775a6639e6d2326d8e4abce3b44.png"
import product5 from "@/assets/ac6fa2a1d3869fe9ad422525697a3158e7fa4e44.png"
import product6 from "@/assets/7d83e187192e8fee24a4efc4be0bbbd2b2a5a29d.png"

const products = [
  { 
    name: "Velvet Rose Serum", 
    price: "$185", 
    image: product1
  },
  { 
    name: "Silk Renewal Cream", 
    price: "$210", 
    image: product2
  },
  { 
    name: "Rose Petal Oil", 
    price: "$165", 
    image: product4
  },
  { 
    name: "Luminous Eye Elixir", 
    price: "$140", 
    image: product6
  },
  { 
    name: "Golden Body Oil", 
    price: "$195", 
    image: product5
  },
  { 
    name: "Petal Lip Treatment", 
    price: "$75", 
    image: product3
  },
]

function ArabicLampSilhouette({ visible }: { visible: boolean }) {
  return (
    <svg
      className={`absolute -top-8 sm:-top-12 left-1/2 -translate-x-1/2 w-6 h-9 sm:w-8 sm:h-12 transition-opacity duration-500 animate-sway ${
        visible ? "opacity-20" : "opacity-0"
      }`}
      viewBox="0 0 32 48"
      fill="none"
      stroke="var(--gold)"
      strokeWidth="0.8"
    >
      <line x1="16" y1="0" x2="16" y2="8" />
      <path d="M10 8 Q10 16 16 20 Q22 16 22 8 Z" />
      <path d="M12 20 Q12 28 16 32 Q20 28 20 20" />
      <circle cx="16" cy="34" r="2" />
      <line x1="16" y1="36" x2="16" y2="40" />
      <circle cx="16" cy="42" r="1" />
    </svg>
  )
}

function ProductCard({ product }: { product: typeof products[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      to="/shop"
      className="relative flex-shrink-0 w-40 sm:w-48 md:w-56 lg:w-60 group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ArabicLampSilhouette visible={hovered} />
      <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-card">
        <img
          src={product.image}
          alt={product.name}
          className={`object-cover w-full h-full transition-transform duration-500 ease-out ${
            hovered ? "scale-[1.03]" : "scale-100"
          }`}
        />
        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-foreground/5 flex flex-col items-center justify-end pb-6 transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-warm-white/90 backdrop-blur-sm rounded-full px-4 py-2 sm:px-6 sm:py-3 text-center">
            <p className="font-serif text-xs sm:text-sm text-foreground">{product.name}</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground tracking-wider mt-0.5">
              {product.price}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function ProductsCarousel() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 overflow-hidden bg-background">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mb-8 sm:mb-12">
        <p className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase text-muted-foreground text-center">
          Curated Collection
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-center mt-2 sm:mt-3 text-foreground text-balance">
          Discover the Collection
        </h2>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-4 sm:gap-6 lg:gap-8 animate-carousel hover:[animation-play-state:paused]">
          {/* Duplicate items for seamless loop */}
          {[...products, ...products].map((product, i) => (
            <ProductCard key={`${product.name}-${i}`} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}