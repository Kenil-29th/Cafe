import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import heroImage from '@/assets/hero-cafe.jpg';

const HeroSection = () => {
  const scrollToMenu = () => {
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-espresso/40 to-espresso/70" />

      {/* Content */}
      <div className="relative z-10 container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Tagline */}
          <p className="text-primary-foreground/80 text-sm sm:text-base tracking-[0.3em] uppercase mb-6 animate-fade-up opacity-0 stagger-1">
            Est. 2018 · Artisan Coffee
          </p>

          {/* Main Heading */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground font-semibold leading-tight mb-6 animate-fade-up opacity-0 stagger-2">
            Where Every Cup
            <span className="block italic font-normal text-beige mt-2">
              Tells a Story
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-primary-foreground/90 text-lg sm:text-xl max-w-xl mx-auto mb-10 animate-fade-up opacity-0 stagger-3">
            Discover the warmth of handcrafted coffee in our cozy corner of the neighborhood. Made with love, served with care.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0 stagger-4">
            <Button variant="hero" size="xl" onClick={scrollToMenu}>
              Explore Menu
            </Button>
            <Button variant="heroOutline" size="xl" onClick={scrollToContact}>
              Visit Us
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <button
          onClick={scrollToMenu}
          className="flex flex-col items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
