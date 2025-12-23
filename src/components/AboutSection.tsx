import coffeeBeansImage from '@/assets/coffee-beans.jpg';
import baristaImage from '@/assets/barista.jpg';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src={coffeeBeansImage}
                alt="Fresh roasted coffee beans"
                className="w-full max-w-md rounded-3xl shadow-card"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-12 w-48 sm:w-64 z-20">
              <img
                src={baristaImage}
                alt="Barista crafting latte art"
                className="rounded-2xl shadow-hover border-4 border-background"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-sage/20 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-sage text-sm tracking-[0.2em] uppercase font-medium">
              Our Story
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6 leading-tight">
              Crafted with Passion,
              <span className="block text-coffee-light italic">
                Served with Love
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nestled in the heart of the neighborhood, Brewly began as a simple dream: 
                to create a space where coffee lovers could escape the rush of everyday life 
                and savor moments of pure bliss.
              </p>
              <p>
                Every cup we serve is a testament to our commitment to quality. We source 
                our beans directly from sustainable farms, roast them in small batches, and 
                prepare each drink with the precision and care it deserves.
              </p>
              <p>
                But Brewly is more than just coffee. It's the warmth of a familiar smile, 
                the comfort of your favorite corner seat, and the joy of community gathering 
                over shared moments.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
              <div>
                <span className="block font-heading text-3xl sm:text-4xl text-primary font-semibold">
                  6+
                </span>
                <span className="text-sm text-muted-foreground">Years of Love</span>
              </div>
              <div>
                <span className="block font-heading text-3xl sm:text-4xl text-primary font-semibold">
                  50k+
                </span>
                <span className="text-sm text-muted-foreground">Cups Served</span>
              </div>
              <div>
                <span className="block font-heading text-3xl sm:text-4xl text-primary font-semibold">
                  12
                </span>
                <span className="text-sm text-muted-foreground">Coffee Origins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
