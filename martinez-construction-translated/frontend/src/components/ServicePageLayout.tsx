import { Phone, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import TestimonialCard from './TestimonialCard';
import { useGetApprovedTestimonials } from '../hooks/useQueries';
import { ServiceType } from '../backend';

interface ServicePageLayoutProps {
  title: string;
  subtitle: string;
  heroImage: string;
  benefits: string[];
  faqs: { question: string; answer: string }[];
  serviceType: ServiceType;
}

export default function ServicePageLayout({
  title,
  subtitle,
  heroImage,
  benefits,
  faqs,
  serviceType,
}: ServicePageLayoutProps) {
  const navigate = useNavigate();
  const { data: allTestimonials = [] } = useGetApprovedTestimonials();

  const serviceTestimonials = allTestimonials
    .filter((t) => t.serviceType === serviceType)
    .slice(0, 2);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-martinez-charcoal to-martinez-charcoal/90 text-white py-20 md:py-32 overflow-hidden"
      >
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${heroImage})` }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">{subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold text-lg px-8 py-6"
              >
                <a href="tel:254-718-2151">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button
                onClick={() => navigate({ to: '/request-estimate' })}
                size="lg"
                variant="outline"
                className="bg-white hover:bg-white/90 text-martinez-charcoal border-2 border-martinez-gold font-bold text-lg px-8 py-6"
              >
                Request Free Estimate
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-martinez-charcoal mb-8 text-center">
              What We <span className="text-martinez-gold">Offer</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-martinez-gold flex-shrink-0 mt-1" />
                  <p className="text-lg text-martinez-charcoal/80">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-martinez-charcoal mb-8 text-center">
              Frequently Asked <span className="text-martinez-gold">Questions</span>
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white rounded-lg shadow-md px-6"
                >
                  <AccordionTrigger className="text-left font-semibold text-martinez-charcoal hover:text-martinez-gold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-martinez-charcoal/80">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {serviceTestimonials.length > 0 && (
        <section className="py-20 bg-martinez-charcoal text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Our <span className="text-martinez-gold">Customers Say</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {serviceTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-martinez-charcoal mb-6">
              Ready to Get <span className="text-martinez-gold">Started?</span>
            </h2>
            <p className="text-xl text-martinez-charcoal/80 mb-8">
              Contact us today for a free estimate on your project
            </p>
            <Button
              onClick={() => navigate({ to: '/request-estimate' })}
              size="lg"
              className="bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold text-lg px-8 py-6"
            >
              Request Free Estimate
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
