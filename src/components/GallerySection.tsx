import { useState } from 'react';
import coffeeLatte from '@/assets/coffee-latte.jpg';
import cappuccino from '@/assets/cappuccino.jpg';
import icedCoffee from '@/assets/iced-coffee.jpg';
import pastries from '@/assets/pastries.jpg';
import cafeInterior from '@/assets/cafe-interior.jpg';
import barista from '@/assets/barista.jpg';

const galleryImages = [
  { src: cafeInterior, alt: 'Cozy café interior', span: 'col-span-2 row-span-2' },
  { src: coffeeLatte, alt: 'Beautiful latte art', span: '' },
  { src: pastries, alt: 'Fresh baked croissants', span: '' },
  { src: barista, alt: 'Barista crafting coffee', span: 'col-span-2' },
  { src: cappuccino, alt: 'Cappuccino with heart', span: '' },
  { src: icedCoffee, alt: 'Refreshing cold brew', span: '' },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="section-padding bg-secondary/30">
      <div className="container-narrow mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm tracking-[0.2em] uppercase font-medium">
            Our Gallery
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6">
            Moments at
            <span className="italic text-coffee-light"> Brewly</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Peek into the warmth and charm of our café through these captured moments.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`${image.span} relative overflow-hidden rounded-2xl cursor-pointer group opacity-0 animate-scale-in`}
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] animate-scale-in">
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
            />
            <button
              className="absolute -top-12 right-0 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              Close ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
