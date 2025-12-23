import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Phone, Mail, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon!",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="container-narrow mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sage text-sm tracking-[0.2em] uppercase font-medium">
            Get in Touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-foreground mt-4 mb-6">
            Visit Us at
            <span className="italic text-coffee-light"> Brewly</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We'd love to see you! Drop by for a cup, or send us a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-sage" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Location
                </h3>
                <p className="text-muted-foreground text-sm">
                  123 Coffee Street<br />
                  Brooklyn, NY 11201
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5 text-sage" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Hours
                </h3>
                <p className="text-muted-foreground text-sm">
                  Mon - Fri: 7am - 8pm<br />
                  Sat - Sun: 8am - 9pm
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5 text-sage" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Phone
                </h3>
                <p className="text-muted-foreground text-sm">
                  (555) 123-4567
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-sage" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Email
                </h3>
                <p className="text-muted-foreground text-sm">
                  hello@brewly.cafe
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-beige rounded-2xl h-64 flex items-center justify-center overflow-hidden">
              <div className="text-center p-6">
                <MapPin className="w-12 h-12 text-coffee-light mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Interactive map coming soon
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-3xl p-8 shadow-soft">
            <h3 className="font-heading text-2xl text-foreground font-semibold mb-2">
              Send Us a Message
            </h3>
            <p className="text-muted-foreground mb-8">
              Have a question or feedback? We'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none text-foreground"
                  placeholder="Your message..."
                />
              </div>

              <Button type="submit" variant="default" size="lg" className="w-full">
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
