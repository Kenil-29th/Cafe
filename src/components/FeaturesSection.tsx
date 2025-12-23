import { Coffee, Leaf, Heart, Clock } from 'lucide-react';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Coffee,
    title: 'Fresh Beans',
    description: 'Ethically sourced and roasted in-house weekly for peak freshness and flavor.',
  },
  {
    icon: Heart,
    title: 'Handcrafted',
    description: 'Every drink is made with love by our skilled baristas who care about quality.',
  },
  {
    icon: Leaf,
    title: 'Sustainable',
    description: 'Committed to eco-friendly practices from farm to cup, for a better tomorrow.',
  },
  {
    icon: Clock,
    title: 'Cozy Ambience',
    description: 'A warm, welcoming space designed for connection, creativity, and relaxation.',
  },
];

const FeatureCard = ({ feature, index }: { feature: Feature; index: number }) => {
  const Icon = feature.icon;
  return (
    <div
      className="group text-center p-8 rounded-3xl bg-card shadow-soft hover:shadow-card transition-all duration-500 opacity-0 animate-fade-up"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sage/10 text-sage mb-6 group-hover:bg-sage group-hover:text-accent-foreground transition-all duration-300">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-heading text-xl text-foreground font-semibold mb-3">
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm tracking-[0.2em] uppercase font-medium">
            Why Choose Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6">
            The Brewly
            <span className="italic text-coffee-light"> Difference</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            What sets us apart is our unwavering dedication to creating moments 
            that matter, one cup at a time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
