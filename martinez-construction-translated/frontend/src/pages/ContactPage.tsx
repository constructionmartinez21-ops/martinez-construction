import { useState } from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import AddressAutocomplete from '../components/AddressAutocomplete';
import StaticMap from '../components/StaticMap';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    address: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', phone: '', email: '', message: '', address: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-martinez-charcoal to-martinez-charcoal/90 text-martinez-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl md:text-2xl text-martinez-white/90 max-w-3xl mx-auto">
            Get in touch for a free estimate or consultation
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-martinez-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <div className="text-center p-6 rounded-xl border-2 border-martinez-gold hover:border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-martinez-gold/20 rounded-full mb-4">
                <Phone className="w-8 h-8 text-martinez-gold" />
              </div>
              <h3 className="text-xl font-bold text-martinez-charcoal mb-2">Call Us</h3>
              <a
                href="tel:254-718-2151"
                className="text-martinez-charcoal hover:text-martinez-gold transition-colors text-lg block mb-1"
                aria-label="Call primary phone number 254-718-2151"
              >
                254-718-2151
              </a>
              <a
                href="tel:254-952-9069"
                className="text-martinez-charcoal hover:text-martinez-gold transition-colors text-lg block"
                aria-label="Call secondary phone number 254-952-9069"
              >
                254-952-9069
              </a>
            </div>

            <div className="text-center p-6 rounded-xl border-2 border-martinez-gold hover:border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-martinez-gold/20 rounded-full mb-4">
                <Mail className="w-8 h-8 text-martinez-gold" />
              </div>
              <h3 className="text-xl font-bold text-martinez-charcoal mb-2">Email Us</h3>
              <a
                href="mailto:constructionmartinez21@gmail.com"
                className="text-martinez-charcoal hover:text-martinez-gold transition-colors break-all"
                aria-label="Email us at constructionmartinez21@gmail.com"
              >
                constructionmartinez21@gmail.com
              </a>
            </div>

            <div className="text-center p-6 rounded-xl border-2 border-martinez-gold hover:border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-martinez-gold/20 rounded-full mb-4">
                <Clock className="w-8 h-8 text-martinez-gold" />
              </div>
              <h3 className="text-xl font-bold text-martinez-charcoal mb-2">Business Hours</h3>
              <p className="text-martinez-charcoal/70">Monday - Saturday</p>
              <p className="text-martinez-charcoal/70">7:00 AM - 6:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-martinez-charcoal mb-8 text-center">
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-10 rounded-xl shadow-gold-glow-soft border-2 border-martinez-gold">
              <div>
                <Label htmlFor="name" className="text-lg font-semibold text-martinez-charcoal">Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-lg font-semibold text-martinez-charcoal">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-lg font-semibold text-martinez-charcoal">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-3 h-14 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
                />
              </div>

              <div>
                <Label htmlFor="address" className="text-lg font-semibold text-martinez-charcoal">Address (Optional)</Label>
                <AddressAutocomplete
                  value={formData.address}
                  onChange={(value) => setFormData({ ...formData, address: value })}
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-lg font-semibold text-martinez-charcoal">Message *</Label>
                <Textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-3 text-lg border-2 border-martinez-gold focus:border-martinez-gold focus:ring-martinez-gold"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold py-7 text-xl rounded-lg transition-all duration-300"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-martinez-light-gray pb-32 md:pb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-martinez-charcoal mb-4">
            Serving Bell County, TX
          </h2>
          <p className="text-center text-lg text-martinez-charcoal/70 mb-8 max-w-2xl mx-auto">
            Serving Killeen, Harker Heights, Temple, Belton, and all of Bell County, Texas
          </p>
          <div className="max-w-4xl mx-auto">
            <StaticMap />
          </div>
        </div>
      </section>
    </div>
  );
}
