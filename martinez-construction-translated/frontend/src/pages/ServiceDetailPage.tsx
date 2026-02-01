import { useParams, useNavigate } from '@tanstack/react-router';
import { Phone, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import ReviewCard from '../components/ReviewCard';

export default function ServiceDetailPage() {
  const { serviceType } = useParams({ strict: false });
  const navigate = useNavigate();

  const serviceData: Record<string, any> = {
    roofing: {
      title: 'Professional Roofing Solutions',
      heroImage: '/assets/istockphoto-2159416425-612x612.jpg',
      icon: '/assets/generated/roofing-icon-luxury.dim_100x100.png',
      summary: (
        <>
          With <span className="font-bold text-black">over 25 years of experience</span>, Martinez Construction delivers expert roofing solutions built to withstand Bell County's toughest weather. We use only <span className="font-bold text-black">premium materials and proven installation techniques</span> to ensure your roof protects your home for decades. <span className="font-bold text-black">Licensed, insured, and committed to excellence</span>, we stand behind every project with comprehensive warranties and unmatched craftsmanship.
        </>
      ),
      benefits: [
        'Storm-resistant materials and installation',
        'Comprehensive roof inspections',
        'Expert repair and replacement services',
        'Premium shingle and metal roofing options',
        'Full warranty coverage',
        'Licensed and insured professionals',
      ],
      faqs: [
        {
          question: 'How long does a typical roof installation take?',
          answer:
            'Most residential roof installations are completed within 1-3 days, depending on the size and complexity of your roof. We work efficiently while maintaining the highest quality standards.',
        },
        {
          question: 'Do you work with insurance companies?',
          answer:
            'Yes! We have extensive experience working with insurance companies on storm damage claims. We can help document damage, provide detailed estimates, and work directly with your adjuster to ensure a smooth claims process.',
        },
        {
          question: 'What roofing materials do you recommend?',
          answer:
            'We offer both asphalt shingles and metal roofing. The best choice depends on your budget, home style, and long-term goals. We\'ll help you select the perfect material for your needs during your free consultation.',
        },
        {
          question: 'How often should I have my roof inspected?',
          answer:
            'We recommend annual inspections, especially after severe weather events. Regular inspections help catch small issues before they become expensive problems.',
        },
      ],
      reviews: [
        {
          name: 'Sarah Johnson',
          service: 'Roofing',
          review:
            'Martinez Construction replaced our roof after storm damage. Professional, timely, and the quality exceeded our expectations. Highly recommend!',
        },
        {
          name: 'Robert Thompson',
          service: 'Roofing',
          review:
            'Excellent roofing service from start to finish. Fair pricing, quality materials, and exceptional craftsmanship. Very satisfied!',
        },
      ],
    },
    concrete: {
      title: 'Expert Concrete Solutions',
      heroImage: '/assets/istockphoto-1280667375-612x612.jpg',
      icon: '/assets/generated/concrete-icon-luxury.dim_100x100.png',
      summary: (
        <>
          Martinez Construction brings <span className="font-bold text-black">precision craftsmanship and weather-tested methods</span> to every concrete project. From driveways to patios, our expert team delivers <span className="font-bold text-black">durable, beautiful results</span> that enhance your property's value and curb appeal. We use <span className="font-bold text-black">high-quality materials and proven techniques</span> to ensure your concrete work stands the test of time in Bell County's climate.
        </>
      ),
      benefits: [
        'Driveways, patios, and walkways',
        'Foundation work and repairs',
        'Decorative concrete options',
        'Proper drainage and grading',
        'Weather-resistant finishes',
        'Long-lasting durability',
      ],
      faqs: [
        {
          question: 'How long does concrete take to cure?',
          answer:
            'Concrete typically takes 24-48 hours to set enough for light foot traffic, but full curing takes about 28 days. We\'ll provide specific care instructions for your project.',
        },
        {
          question: 'Can you match existing concrete?',
          answer:
            'Yes, we can closely match the color and finish of existing concrete for repairs and additions. We\'ll discuss options during your consultation to ensure a seamless look.',
        },
        {
          question: 'What maintenance does concrete require?',
          answer:
            'Concrete is relatively low-maintenance. We recommend periodic sealing (every 2-3 years) and prompt repair of any cracks to prevent water damage and extend the life of your concrete.',
        },
        {
          question: 'Do you offer decorative concrete options?',
          answer:
            'Absolutely! We offer stamped concrete, colored concrete, and various finish options to create beautiful, custom looks for patios, walkways, and driveways.',
        },
      ],
      reviews: [
        {
          name: 'Michael Davis',
          service: 'Concrete',
          review:
            'Outstanding concrete work on our driveway. Clean, precise, and built to last. Great communication throughout the project.',
        },
        {
          name: 'Jennifer Lee',
          service: 'Concrete',
          review:
            'Professional concrete patio installation. The crew was knowledgeable, clean, and delivered exactly what we wanted.',
        },
      ],
    },
    fencing: {
      title: 'Professional Fencing Solutions',
      heroImage: '/assets/istockphoto-869845924-612x612.jpg',
      icon: '/assets/generated/fencing-icon-luxury.dim_100x100.png',
      summary: (
        <>
          Martinez Construction specializes in <span className="font-bold text-black">custom fencing solutions</span> that combine security, privacy, and aesthetic appeal. Whether you need wood, vinyl, or metal fencing, our experienced team delivers <span className="font-bold text-black">quality installations</span> that complement your property and meet your specific needs. We work with <span className="font-bold text-black">premium materials and proven installation methods</span> to ensure your fence stands strong for years to come.
        </>
      ),
      benefits: [
        'Wood, vinyl, and metal fencing options',
        'Custom designs to match your property',
        'Privacy and security solutions',
        'Gate installation and automation',
        'Repair and replacement services',
        'Professional installation guaranteed',
      ],
      faqs: [
        {
          question: 'What type of fence is best for my property?',
          answer:
            'The best fence depends on your priorities—privacy, security, aesthetics, or maintenance. Wood offers natural beauty, vinyl is low-maintenance, and metal provides maximum security. We\'ll help you choose during your free consultation.',
        },
        {
          question: 'How long does fence installation take?',
          answer:
            'Most residential fence installations are completed within 2-5 days, depending on the size of your property and fence type. We\'ll provide a detailed timeline during your estimate.',
        },
        {
          question: 'Do I need a permit for fence installation?',
          answer:
            'Permit requirements vary by location. We\'re familiar with local regulations in Bell County and can help you navigate the permit process if needed.',
        },
        {
          question: 'How do I maintain my fence?',
          answer:
            'Maintenance varies by material. Wood fences benefit from periodic staining or sealing, vinyl fences need occasional cleaning, and metal fences may need rust prevention. We\'ll provide specific care instructions for your fence type.',
        },
      ],
      reviews: [
        {
          name: 'Linda Martinez',
          service: 'Fencing',
          review:
            'Beautiful fence installation that perfectly matches our home\'s style. The team was courteous and completed everything on schedule.',
        },
        {
          name: 'David Garcia',
          service: 'Fencing',
          review:
            'Top-notch fencing work. Strong, attractive, and installed with attention to detail. Would definitely use them again.',
        },
      ],
    },
  };

  const service = serviceData[serviceType as string];

  if (!service) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-martinez-charcoal mb-4">Service Not Found</h1>
        <Button onClick={() => navigate({ to: '/services' })}>View All Services</Button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section with Service Image */}
      <section
        className="relative bg-martinez-charcoal text-martinez-white py-20 md:py-32 overflow-hidden"
        style={{
          backgroundImage: `url(${service.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-martinez-charcoal/95 via-martinez-charcoal/85 to-martinez-gold/20"></div>
        <div className="container mx-auto px-6 md:px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img src={service.icon} alt="" className="w-16 h-16 md:w-20 md:h-20" />
            <h1 className="text-4xl md:text-6xl font-bold">{service.title}</h1>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <a
              href="tel:254-718-2151"
              className="w-full sm:w-auto bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all inline-flex items-center justify-center gap-2 min-h-touch min-w-[200px]"
              aria-label="Call now 254-718-2151"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <Button
              onClick={() => navigate({ to: '/request-estimate' })}
              className="w-full sm:w-auto bg-martinez-white hover:bg-martinez-off-white text-martinez-charcoal font-bold px-8 py-4 rounded-full text-lg min-h-touch min-w-[200px]"
            >
              Get Free Estimate
            </Button>
          </div>
        </div>
      </section>

      {/* Service Summary */}
      <section className="py-16 md:py-20 bg-martinez-white">
        <div className="container mx-auto px-6 md:px-4 max-w-4xl">
          <p className="text-lg md:text-xl text-martinez-charcoal leading-relaxed text-center">
            {service.summary}
          </p>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="py-16 md:py-20 bg-martinez-off-white">
        <div className="container mx-auto px-6 md:px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-martinez-charcoal mb-12">
            What We Offer
          </h2>
          <Card className="border-2 border-martinez-gold shadow-gold-glow-soft">
            <CardContent className="p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-6">
                {service.benefits.map((benefit: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-martinez-gold shrink-0 mt-1" />
                    <span className="text-lg text-martinez-charcoal">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-20 bg-martinez-light-gray">
        <div className="container mx-auto px-6 md:px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-martinez-charcoal mb-12">
            Frequently Asked Questions
          </h2>
          <Card className="border-2 border-martinez-gold shadow-gold-glow-soft">
            <CardContent className="p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full">
                {service.faqs.map((faq: any, index: number) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-martinez-gold/30">
                    <AccordionTrigger className="text-left text-lg font-semibold text-martinez-charcoal hover:text-martinez-gold">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-martinez-charcoal/80 text-base leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 md:py-20 bg-martinez-white">
        <div className="container mx-auto px-6 md:px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-martinez-charcoal mb-4">
            What Our Customers Say
          </h2>
          <p className="text-center text-lg text-martinez-charcoal/70 mb-12">
            Real reviews from satisfied {serviceType} customers
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {service.reviews.map((review: any, index: number) => (
              <ReviewCard
                key={index}
                name={review.name}
                service={review.service}
                review={review.review}
                showStars={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-martinez-charcoal text-martinez-white pb-32 md:pb-20">
        <div className="container mx-auto px-6 md:px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl mb-10 text-martinez-white/90">
            Contact us today for a free, no-obligation estimate on your {serviceType} project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:254-718-2151"
              className="w-full sm:w-auto bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all inline-flex items-center justify-center gap-2 min-h-touch min-w-[200px]"
              aria-label="Call now 254-718-2151"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <Button
              onClick={() => navigate({ to: '/request-estimate' })}
              className="w-full sm:w-auto bg-martinez-white hover:bg-martinez-off-white text-martinez-charcoal font-bold px-8 py-4 rounded-full text-lg min-h-touch min-w-[200px]"
            >
              Get Free Estimate
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
