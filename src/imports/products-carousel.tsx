"use client"

import Image from "next/image"
import { useState } from "react"

const products = [
  { name: "Velvet Rose Serum", price: "$185", image: "/images/product-1.jpg" },
  { name: "Silk Renewal Cream", price: "$210", image: "/images/product-2.jpg" },
  { name: "Rose Petal Oil", price: "$165", image: "/images/product-3.jpg" },
  { name: "Luminous Eye Elixir", price: "$140", image: "/images/product-4.jpg" },
  { name: "Golden Body Oil", price: "$195", image: "/images/product-5.jpg" },
  { name: "Petal Lip Treatment", price: "$75", image: "/images/product-6.jpg" },
]

function ArabicLampSilhouette({ visible }: { visible: boolean }) {
  return (
    <svg
      className={`absolute -top-12 left-1/2 -translate-x-1/2 w-8 h-12 transition-opacity duration-500 animate-sway ${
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
    <div
      className="relative flex-shrink-0 w-56 lg:w-64 group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ArabicLampSilhouette visible={hovered} />
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-card">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-500 ease-out ${
            hovered ? "scale-[1.03]" : "scale-100"
          }`}
          sizes="(max-width: 768px) 224px, 256px"
        />
        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-foreground/5 flex flex-col items-center justify-end pb-6 transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-warm-white/90 backdrop-blur-sm rounded-full px-6 py-3 text-center">
            <p className="font-serif text-sm text-foreground">{product.name}</p>
            <p className="text-xs text-muted-foreground tracking-wider mt-0.5">
              {product.price}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProductsCarousel() {
  return (
    <section className="py-24 lg:py-32 overflow-hidden bg-background">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 mb-12">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground text-center">
          Curated Collection
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-center mt-3 text-foreground text-balance">
          Discover the Collection
        </h2>
      </div>

      {/* Auto-moving carousel */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-6 lg:gap-10 animate-carousel hover:[animation-play-state:paused]">
          {/* Duplicate items for seamless loop */}
          {[...products, ...products].map((product, i) => (
            <ProductCard key={`${product.name}-${i}`} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
