import { HeroSection } from "../components/hero-section"
import { PhilosophySection } from "../components/philosophy-section"
import { FeaturedServices } from "../components/featured-services"
import { ProductsCarousel } from "../components/products-carousel"
import { GallerySection } from "../components/gallery-section"
import { GoldParticles } from "../components/gold-particles"

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <GoldParticles />
      <HeroSection />
      <ProductsCarousel />
      <FeaturedServices />
      <GallerySection />
      <PhilosophySection />
    </div>
  )
}