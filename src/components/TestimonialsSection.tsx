import { Star, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Mitchell',
    role: 'Local Artist',
    content: 'Brewly has become my creative sanctuary. The atmosphere, the coffee, the people – everything here inspires my work. Best latte in town!',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Remote Worker',
    content: 'As someone who works from cafés, I\'ve found my home at Brewly. Great WiFi, amazing coffee, and the most welcoming staff.',
    rating: 5,
  },
  {
    name: 'Emily Watson',
    role: 'Coffee Enthusiast',
    content: 'I\'ve traveled the world tasting coffee, and Brewly stands among the best. Their cold brew is exceptional – smooth, rich, perfect.',
    rating: 5,
  },
];

const TestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => (
  <div
    className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-card transition-all duration-500 opacity-0 animate-fade-up"
    style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
  >
    {/* Quote Icon */}
    <Quote className="w-10 h-10 text-sage/30 mb-4" />
    
    {/* Content */}
    <p className="text-foreground leading-relaxed mb-6 italic">
      "{testimonial.content}"
    </p>
    
    {/* Rating */}
    <div className="flex gap-1 mb-4">
      {[...Array(testimonial.rating)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-sage text-sage" />
      ))}
    </div>
    
    {/* Author */}
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-beige flex items-center justify-center">
        <span className="font-heading text-lg text-primary font-semibold">
          {testimonial.name.charAt(0)}
        </span>
      </div>
      <div>
        <p className="font-semibold text-foreground">{testimonial.name}</p>
        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm tracking-[0.2em] uppercase font-medium">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6">
            Loved by Our
            <span className="italic text-coffee-light"> Community</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Don't just take our word for it – hear from the wonderful people 
            who make Brewly their home away from home.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
