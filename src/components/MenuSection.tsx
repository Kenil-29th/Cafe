import coffeeLatte from '@/assets/coffee-latte.jpg';
import cappuccino from '@/assets/cappuccino.jpg';
import icedCoffee from '@/assets/iced-coffee.jpg';
import pastries from '@/assets/pastries.jpg';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

const menuItems: MenuItem[] = [
  {
    name: 'Classic Latte',
    description: 'Smooth espresso with velvety steamed milk and beautiful latte art',
    price: '$4.50',
    image: coffeeLatte,
    tag: 'Popular',
  },
  {
    name: 'Cappuccino',
    description: 'Bold espresso balanced with thick, creamy foam and a hint of cocoa',
    price: '$4.25',
    image: cappuccino,
  },
  {
    name: 'Cold Brew',
    description: 'Slow-steeped for 18 hours, smooth and refreshing with subtle sweetness',
    price: '$5.00',
    image: icedCoffee,
    tag: 'Refreshing',
  },
  {
    name: 'Fresh Croissants',
    description: 'Buttery, flaky pastries baked fresh every morning',
    price: '$3.75',
    image: pastries,
  },
];

const MenuCard = ({ item }: { item: MenuItem }) => (
  <div className="group bg-card rounded-3xl overflow-hidden shadow-soft card-hover">
    {/* Image */}
    <div className="relative aspect-square overflow-hidden">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {item.tag && (
        <span className="absolute top-4 left-4 bg-sage text-accent-foreground text-xs font-medium px-3 py-1 rounded-full">
          {item.tag}
        </span>
      )}
    </div>
    
    {/* Content */}
    <div className="p-6">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-heading text-xl text-foreground font-semibold">
          {item.name}
        </h3>
        <span className="font-heading text-xl text-primary font-semibold shrink-0">
          {item.price}
        </span>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {item.description}
      </p>
    </div>
  </div>
);

const MenuSection = () => {
  return (
    <section id="menu" className="section-padding bg-secondary/30">
      <div className="container-narrow mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm tracking-[0.2em] uppercase font-medium">
            Our Offerings
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6">
            Crafted for Your
            <span className="italic text-coffee-light"> Delight</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From expertly pulled espressos to house-baked pastries, every item on our 
            menu is made with love and the finest ingredients.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {menuItems.map((item, index) => (
            <div
              key={item.name}
              className="opacity-0 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>

        {/* View Full Menu */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
          >
            View Full Menu
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
