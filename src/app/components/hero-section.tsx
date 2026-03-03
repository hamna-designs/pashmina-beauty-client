import { ImageWithFallback } from "./image/ImageWithFallback"
import { Link } from "react-router"
import heroImage from "@/assets/1fd951de375b4e24667fc49b4fe913f24b3c1625.png"

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-screen flex items-center overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-gradient-to-br from-blush/30 via-transparent to-secondary/50 animate-breathe" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 pt-20 sm:pt-24 pb-10 sm:pb-16 gap-8 sm:gap-10 lg:gap-8">
        <div className="flex flex-col items-start lg:max-w-md xl:max-w-xl w-full">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-light leading-[1.12] text-foreground animate-fade-in-up text-balance">
            Where Beauty
            <br />
            <span className="italic text-accent">Becomes</span> Ritual.
          </h1>
          <p className="mt-4 sm:mt-6 text-xs sm:text-sm md:text-base leading-relaxed text-muted-foreground max-w-md animate-fade-in-up-delay-1">
            A sanctuary of refined indulgence. Curated treatments and rare
            formulations that honor the art of timeless beauty.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-8 animate-fade-in-up-delay-2">
            <Link
              to="/services"
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-foreground text-primary-foreground text-[10px] sm:text-xs tracking-[0.2em] uppercase rounded-full hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg hover:shadow-foreground/10"
            >
              Book Treatment
            </Link>
            <Link
              to="/shop"
              className="px-5 py-2.5 sm:px-6 sm:py-3 border border-foreground/20 text-foreground text-[10px] sm:text-xs tracking-[0.2em] uppercase rounded-full hover:border-foreground/50 transition-all duration-300"
            >
              Discover Products
            </Link>
          </div>
        </div>

        <div className="relative w-full lg:w-[42%] xl:w-[45%] aspect-[3/4] max-h-[55vh] sm:max-h-[65vh] lg:max-h-[70vh] animate-fade-in-up-delay-1 shrink-0">
          <div className="relative w-full h-full rounded-xl sm:rounded-2xl lg:rounded-[2rem] overflow-hidden shadow-lg">
            <img
              src={heroImage}
              alt="Luxury beauty portrait with flawless dewy skin"
              className="object-cover w-full h-full animate-[fade-in-up_0.8s_ease-out_forwards] scale-[1.03] hover:scale-100 transition-transform duration-[1.2s] ease-out"
            />
          </div>
        </div>
      </div>
    </section>
  )
}