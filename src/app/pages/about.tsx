import { Link } from 'react-router';
import { GoldParticles } from '../components/gold-particles';
import { ImageWithFallback } from '../components/image/ImageWithFallback';
import { Heart, Sparkles, Shield, Leaf, Award, Users, Clock, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldParticles />
      <section className="relative py-12 sm:py-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blush/20 to-accent/10">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-2 sm:mb-4" style={{ fontWeight: 400 }}>
            About Pashmina
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 max-w-xl mx-auto">
            Where science meets beauty
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-3">Est. 2015</p>
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-4" style={{ fontWeight: 400 }}>
            Our Story
          </h2>
          <p className="text-sm sm:text-base text-foreground/80 leading-relaxed mb-8">
            Founded by Dr. Sophia Chen, Pashmina Beauty is a sanctuary where medical expertise and luxurious care converge. We reveal your skin's true potential through personalized treatments that honor both science and artistry.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="font-serif text-2xl sm:text-3xl text-accent mb-1" style={{ fontWeight: 400 }}>10K+</div>
              <div className="text-xs text-muted-foreground">Clients</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-2xl sm:text-3xl text-accent mb-1" style={{ fontWeight: 400 }}>50+</div>
              <div className="text-xs text-muted-foreground">Treatments</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-2xl sm:text-3xl text-accent mb-1" style={{ fontWeight: 400 }}>4.9</div>
              <div className="text-xs text-muted-foreground">Rating</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-2xl sm:text-3xl text-accent mb-1" style={{ fontWeight: 400 }}>9</div>
              <div className="text-xs text-muted-foreground">Years</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-br from-blush/20 to-accent/5">
        <div className="max-w-4xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-3 text-center">Our Values</p>
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground text-center mb-6" style={{ fontWeight: 400 }}>
            What We Believe
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[3px] bg-background border border-border/30 flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="font-serif text-sm sm:text-base text-foreground mb-1" style={{ fontWeight: 400 }}>Client-Centered</h3>
              <p className="text-xs text-foreground/70">Your journey guides every treatment</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[3px] bg-background border border-border/30 flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="font-serif text-sm sm:text-base text-foreground mb-1" style={{ fontWeight: 400 }}>Excellence</h3>
              <p className="text-xs text-foreground/70">Medical expertise meets luxury</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[3px] bg-background border border-border/30 flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="font-serif text-sm sm:text-base text-foreground mb-1" style={{ fontWeight: 400 }}>Safety</h3>
              <p className="text-xs text-foreground/70">Medical-grade protocols</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[3px] bg-background border border-border/30 flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="font-serif text-sm sm:text-base text-foreground mb-1" style={{ fontWeight: 400 }}>Sustainability</h3>
              <p className="text-xs text-foreground/70">Eco-conscious beauty</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-3 text-center">Our Team</p>
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground text-center mb-6" style={{ fontWeight: 400 }}>
            Expert Specialists
          </h2>
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center min-w-0">
              <div className="aspect-[3/4] max-h-48 sm:max-h-56 rounded-[3px] overflow-hidden mb-3">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1740153204545-ac8320c44a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                  alt="Dr. Sophia Chen"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-base sm:text-lg text-foreground" style={{ fontWeight: 400 }}>Dr. Sophia Chen</h3>
              <p className="text-xs text-accent">Medical Director</p>
            </div>
            <div className="text-center min-w-0">
              <div className="aspect-[3/4] max-h-48 sm:max-h-56 rounded-[3px] overflow-hidden mb-3">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1729337531424-198f880cb6c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                  alt="Marina Volkov"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-base sm:text-lg text-foreground" style={{ fontWeight: 400 }}>Marina Volkov</h3>
              <p className="text-xs text-accent">Lead Aesthetician</p>
            </div>
            <div className="text-center min-w-0">
              <div className="aspect-[3/4] max-h-48 sm:max-h-56 rounded-[3px] overflow-hidden mb-3">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1720271339065-c667a5070cca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                  alt="Isabella Martinez"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-base sm:text-lg text-foreground" style={{ fontWeight: 400 }}>Isabella Martinez</h3>
              <p className="text-xs text-accent">Senior Aesthetician</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-br from-secondary/30 to-blush/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.3em] text-accent mb-3 text-center">Credentials</p>
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground text-center mb-6" style={{ fontWeight: 400 }}>
            Certified Excellence
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-background border border-border/30 rounded-[3px] p-4 text-center">
              <Award className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="font-serif text-xl sm:text-2xl text-foreground" style={{ fontWeight: 400 }}>12+</div>
              <div className="text-xs text-muted-foreground">Awards</div>
            </div>
            <div className="bg-background border border-border/30 rounded-[3px] p-4 text-center">
              <Users className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="font-serif text-xl sm:text-2xl text-foreground" style={{ fontWeight: 400 }}>25+</div>
              <div className="text-xs text-muted-foreground">Team</div>
            </div>
            <div className="bg-background border border-border/30 rounded-[3px] p-4 text-center">
              <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="font-serif text-xl sm:text-2xl text-foreground" style={{ fontWeight: 400 }}>9+</div>
              <div className="text-xs text-muted-foreground">Years</div>
            </div>
            <div className="bg-background border border-border/30 rounded-[3px] p-4 text-center">
              <Star className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="font-serif text-xl sm:text-2xl text-foreground" style={{ fontWeight: 400 }}>98%</div>
              <div className="text-xs text-muted-foreground">Satisfaction</div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Medical Aesthetic Certification Board • International Spa Association • Clean Beauty Coalition
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground mb-3" style={{ fontWeight: 400 }}>
            Begin Your Journey
          </h2>
          <p className="text-sm text-foreground/70 mb-6">
            Discover personalized treatments designed for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/services" className="px-6 py-3 bg-foreground text-primary-foreground rounded-[3px] text-xs uppercase tracking-wider hover:bg-foreground/90 transition-all">
              Explore Services
            </Link>
            <Link to="/shop" className="px-6 py-3 border border-border rounded-[3px] text-xs uppercase tracking-wider text-foreground hover:border-accent/50 transition-all">
              Shop Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}