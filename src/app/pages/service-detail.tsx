import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { GoldParticles } from '../components/gold-particles';
import { ImageWithFallback } from '../components/image/ImageWithFallback';
import { services } from '../data/services';
import { Clock, Check, ArrowRight, Sparkles, Star } from 'lucide-react';
import { useAuth } from '../contexts/auth-context';
import { AuthModal } from '../components/auth-modal';

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = services.find(s => s.id === id);
  const { isAuthenticated, setPendingServiceId } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleBookTreatment = () => {
    if (isAuthenticated) {
      // User is logged in, go directly to booking
      navigate(`/booking/${id}`);
    } else {
      // User not logged in, show auth modal
      setPendingServiceId(id || null);
      setShowAuthModal(true);
    }
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    // Navigate to booking after successful auth
    navigate(`/booking/${id}`);
  };

  if (!service) {
    return (
      <div className="relative min-h-screen bg-background">
        <GoldParticles />
        <div className="pt-32 pb-20 text-center">
          <h1 className="font-serif text-4xl text-foreground mb-4">Service Not Found</h1>
          <Link to="/services" className="text-accent hover:text-accent/80 transition-colors">
            View All Services
          </Link>
        </div>
      </div>
    );
  }

  // Get related services (same category, excluding current)
  const relatedServices = services
    .filter(s => s.id !== service.id && s.categories.some(cat => service.categories.includes(cat)))
    .slice(0, 3);

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      <div className="pt-20 pb-12 sm:pb-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-6 sm:mb-8 pt-4 sm:pt-6">
            <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-[0.15em]">
              <Link to="/services" className="hover:text-accent transition-colors">
                Services
              </Link>
              <span className="text-accent/40">/</span>
              <span className="text-foreground/60 truncate max-w-[180px] sm:max-w-none">{service.name}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 sm:gap-12 mb-16 sm:mb-20">
            <div className="lg:col-span-3">
              <div className="sticky top-28">
                <div className="relative rounded-[3px] overflow-hidden group shadow-2xl">
                  <div className="aspect-[3/2] relative">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-60" />
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-all duration-700" />
                  </div>
                  
                  <div className="absolute top-0 left-0 w-12 h-12 sm:w-20 sm:h-20 border-l-2 border-t-2 border-accent/30 rounded-tl-[3px]" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-20 sm:h-20 border-r-2 border-b-2 border-accent/30 rounded-br-[3px]" />
                </div>
              </div>
            </div>

            {/* Service Info - Takes 2 columns */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                {service.categories.map((category) => (
                  <span
                    key={category}
                    className="text-[9px] uppercase tracking-[0.25em] text-accent bg-blush/40 backdrop-blur-sm px-4 py-2 rounded-[3px] border border-accent/20 shadow-sm"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-5 leading-[1.1]" style={{ fontWeight: 400 }}>
                {service.name}
              </h1>
              
              <div className="bg-gradient-to-br from-blush/40 to-accent/10 backdrop-blur-sm border border-accent/30 rounded-[3px] p-5 mb-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Duration</p>
                      <p className="text-sm text-foreground font-medium">{service.duration}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Investment</p>
                    <p className="text-3xl text-accent font-serif" style={{ fontWeight: 400 }}>
                      ${service.price}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-foreground/80 leading-relaxed text-[14px] mb-5">
                  {service.description}
                </p>
                
                {/* Decorative Divider */}
                <div className="flex items-center gap-3 my-6">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                  <Star className="w-4 h-4 text-accent fill-accent/20" strokeWidth={1.5} />
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                </div>
              </div>

              <button
                className="w-full px-10 py-4 text-[10px] uppercase tracking-[0.25em] bg-foreground text-primary-foreground rounded-[3px] hover:bg-foreground/90 transition-all duration-500 hover:shadow-2xl hover:shadow-foreground/30 hover:scale-[1.02] group relative overflow-hidden"
                onClick={handleBookTreatment}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Book This Treatment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </button>
              <p className="text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-3 mb-2">
                Professional aestheticians • Luxury products
              </p>
            </div>
          </div>

          <div className="py-12 sm:py-16 mb-12 sm:mb-16 border-t border-border/30">
            <div className="text-center mb-10 sm:mb-12">
              <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">The Experience</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground" style={{ fontWeight: 400 }}>
                Your Treatment Journey
              </h2>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="relative rounded-[3px] p-6 sm:p-10 md:p-12 bg-gradient-to-br from-blush/10 via-background/50 to-background backdrop-blur-sm">
                <div className="absolute inset-0 rounded-[3px] overflow-hidden pointer-events-none">
                  <div className="absolute inset-[-2px] rounded-[3px] animate-border-glow opacity-60" 
                       style={{
                         background: 'linear-gradient(60deg, rgba(198, 160, 109, 0.2), rgba(198, 160, 109, 0.6), rgba(240, 210, 190, 0.3), rgba(198, 160, 109, 0.6), rgba(198, 160, 109, 0.2))',
                         backgroundSize: '300% 300%',
                       }} />
                  <div className="absolute inset-[1px] rounded-[3px] bg-background" />
                </div>
                <div className="absolute top-0 left-0 w-12 h-12 sm:w-20 sm:h-20 border-l border-t border-accent/20 rounded-tl-[3px] animate-pulse-subtle" />
                <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-20 sm:h-20 border-r border-b border-accent/20 rounded-br-[3px] animate-pulse-subtle" style={{ animationDelay: '1s' }} />
                
                <div className="relative z-10 grid md:grid-cols-5 gap-12 md:gap-8">
                  {/* Benefits Column - 2 cols */}
                  <div className="md:col-span-2 space-y-8">
                    <div>
                      <div className="flex items-baseline gap-3 mb-6">
                        <span className="text-[10px] text-accent/40 font-serif" style={{ fontWeight: 400 }}>01</span>
                        <h3 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
                          Benefits
                        </h3>
                      </div>
                      <div className="space-y-4">
                        {service.benefits.map((benefit, index) => (
                          <p
                            key={index}
                            className="text-[13px] text-foreground/75 leading-relaxed pl-6 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-accent/40"
                          >
                            {benefit}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Vertical Divider */}
                  <div className="hidden md:block md:col-span-1 relative">
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-accent/15 to-transparent" />
                  </div>

                  {/* What to Expect Column - 2 cols */}
                  <div className="md:col-span-2 space-y-8">
                    <div>
                      <div className="flex items-baseline gap-3 mb-6">
                        <span className="text-[10px] text-accent/40 font-serif" style={{ fontWeight: 400 }}>02</span>
                        <h3 className="font-serif text-2xl text-foreground" style={{ fontWeight: 400 }}>
                          What to Expect
                        </h3>
                      </div>
                      <div className="space-y-4">
                        {service.whatToExpect.map((step, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-4"
                          >
                            <span className="text-[11px] text-accent/30 font-serif flex-shrink-0 w-5 mt-0.5" style={{ fontWeight: 400 }}>
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <p className="text-[13px] text-foreground/75 leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {relatedServices.length > 0 && (
            <div className="border-t border-border/50 pt-10 sm:pt-14">
              <div className="text-center mb-8 sm:mb-10">
                <p className="text-[9px] uppercase tracking-[0.3em] text-accent mb-3">Explore More</p>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4" style={{ fontWeight: 400 }}>
                  Related Treatments
                </h2>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors group"
                >
                  View All Services
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {relatedServices.map((relatedService) => (
                  <Link
                    key={relatedService.id}
                    to={`/services/${relatedService.id}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="group"
                  >
                    <div className="bg-card border border-border overflow-hidden rounded-[3px] transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:border-accent hover:-translate-y-1">
                      <div className="aspect-[4/3] relative overflow-hidden bg-secondary/20">
                        <ImageWithFallback
                          src={relatedService.image}
                          alt={relatedService.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-60" />
                        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-all duration-500" />
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif text-2xl text-foreground mb-3 group-hover:text-accent transition-colors" style={{ fontWeight: 400 }}>
                          {relatedService.name}
                        </h3>
                        <div className="flex items-center justify-between text-sm border-t border-border pt-3">
                          <span className="text-muted-foreground flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                            {relatedService.duration}
                          </span>
                          <span className="text-xl text-accent font-serif" style={{ fontWeight: 400 }}>${relatedService.price}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}