import { useState } from 'react';
import { Link } from 'react-router';
import { GoldParticles } from '../components/gold-particles';
import { ImageWithFallback } from '../components/image/ImageWithFallback';
import { services } from '../data/services';
import { Clock } from 'lucide-react';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');

  // Extract unique categories
  const allCategories = Array.from(new Set(services.flatMap(s => s.categories)));
  const categories = ['All', ...allCategories];

  // Filter services
  const filteredServices = services.filter((service) => {
    const categoryMatch = selectedCategory === 'All' || service.categories.includes(selectedCategory);
    
    let priceMatch = true;
    if (priceRange === 'Under $200') {
      priceMatch = service.price < 200;
    } else if (priceRange === '$200-$400') {
      priceMatch = service.price >= 200 && service.price <= 400;
    } else if (priceRange === 'Over $400') {
      priceMatch = service.price > 400;
    }
    
    return categoryMatch && priceMatch;
  });

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      <div className="pt-20 sm:pt-24 pb-12 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-8 sm:mb-12 pt-4 sm:pt-8">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-2 sm:mb-3">
              Our Services
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Experience transformative treatments tailored to your unique beauty needs
            </p>
          </div>

          <div className="mb-10 sm:mb-16 space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">
                Category
              </h3>
              <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 sm:px-6 py-1.5 sm:py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-300 rounded-[3px] ${
                      selectedCategory === category
                        ? 'bg-foreground text-primary-foreground hover:bg-foreground/90 shadow-lg shadow-foreground/10'
                        : 'border border-foreground/20 text-foreground hover:border-foreground/50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4 text-center">
                Price Range
              </h3>
              <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                {['All', 'Under $200', '$200-$400', 'Over $400'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setPriceRange(range)}
                    className={`px-4 sm:px-6 py-1.5 sm:py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-300 rounded-[3px] ${
                      priceRange === range
                        ? 'bg-foreground text-primary-foreground hover:bg-foreground/90 shadow-lg shadow-foreground/10'
                        : 'border border-foreground/20 text-foreground hover:border-foreground/50'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Responsive: 2 per row, more rounded. Desktop: 3 per row, subtle radius */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {filteredServices.map((service) => (
              <div key={service.id} className="group">
                <div className="bg-card border border-border overflow-hidden rounded-2xl lg:rounded-[3px] transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 hover:border-accent">
                  <div className="aspect-[4/3] relative overflow-hidden bg-secondary/20">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-all duration-500" />
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                      {service.categories.map((category) => (
                        <span
                          key={category}
                          className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-accent bg-blush/30 px-2 py-0.5 sm:py-1 rounded-md lg:rounded-[2px]"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-2 sm:mb-3 group-hover:text-accent transition-colors" style={{ fontWeight: 400 }}>
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-3">
                      {service.shortDescription}
                    </p>
                    <div className="flex items-center justify-between mb-4 sm:mb-5 pb-4 sm:pb-5 border-b border-border">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.5} />
                        <span className="text-xs sm:text-sm">{service.duration}</span>
                      </div>
                      <p className="text-lg sm:text-xl text-accent font-serif" style={{ fontWeight: 400 }}>
                        ${service.price}
                      </p>
                    </div>
                    <Link
                      to={`/services/${service.id}`}
                      className="block w-full text-center px-6 sm:px-8 py-2.5 sm:py-3 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] bg-foreground text-primary-foreground rounded-xl lg:rounded-[3px] hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg hover:shadow-foreground/20"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}