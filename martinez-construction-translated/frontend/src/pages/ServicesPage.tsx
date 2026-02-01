import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Roofing',
      icon: '/assets/generated/roofing-icon-luxury.dim_100x100.png',
      image: '/assets/generated/roofing-hero.dim_1200x800.jpg',
      description: 'With over 23 years of roofing expertise in Bell County, we deliver quality installations, repairs, and replacements backed by comprehensive warranties and insurance assistance.',
      benefits: [
        'New roof installation',
        'Roof repair and maintenance',
        'Storm damage restoration',
        'Insurance claim assistance',
        'Free inspections',
        'Quality materials and warranties',
      ],
      path: '/services/roofing',
    },
    {
      title: 'Concrete',
      icon: '/assets/generated/concrete-icon-luxury.dim_100x100.png',
      image: '/assets/generated/concrete-hero.dim_1200x800.jpg',
      description: 'Expert concrete craftsmanship for driveways, patios, foundations, and decorative features. We combine durability with aesthetic appeal for results that last decades.',
      benefits: [
        'Driveways and parking areas',
        'Patios and walkways',
        'Foundation work',
        'Decorative concrete',
        'Concrete repair',
        'Stamped and stained options',
      ],
      path: '/services/concrete',
    },
    {
      title: 'Fencing',
      icon: '/assets/generated/fencing-icon-luxury.dim_100x100.png',
      image: '/assets/generated/fencing-hero.dim_1200x800.jpg',
      description: 'Custom fence design and installation that enhances your property\'s security, privacy, and curb appeal. Quality materials and expert craftsmanship guaranteed.',
      benefits: [
        'Wood fencing',
        'Vinyl fencing',
        'Chain link fencing',
        'Ornamental iron',
        'Privacy and security fencing',
        'Gate installation',
      ],
      path: '/services/fencing',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-martinez-charcoal via-martinez-deep-charcoal to-martinez-charcoal text-martinez-white py-24 md:py-28">
        <div className="container mx-auto px-8 md:px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 px-4">Our Services</h1>
          <p className="text-xl md:text-2xl text-martinez-white/95 max-w-3xl mx-auto leading-[1.9] px-4">
            Comprehensive construction services for Bell County homeowners and businesses
          </p>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => (
        <section
          key={index}
          className={`py-20 md:py-24 ${index % 2 === 0 ? 'bg-martinez-white' : 'bg-martinez-light-gray'} ${index === services.length - 1 ? 'pb-36 md:pb-24' : ''}`}
        >
          <div className="container mx-auto px-8 md:px-4">
            <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 md:gap-16 items-center max-w-6xl mx-auto`}>
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-xl overflow-hidden shadow-gold-glow-soft border-2 border-martinez-gold hover:border-martinez-gold hover:shadow-gold-glow transition-all duration-300">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[300px] md:h-[400px] object-cover"
                  />
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="flex items-center gap-4 mb-8">
                  <img src={service.icon} alt="" className="w-14 h-14 md:w-16 md:h-16" />
                  <h2 className="text-3xl md:text-4xl font-bold text-martinez-charcoal">
                    {service.title}
                  </h2>
                </div>
                <p className="text-lg md:text-xl text-martinez-charcoal mb-10 leading-[1.9] font-medium">
                  {service.description}
                </p>
                <div className="space-y-5 mb-12">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-martinez-gold flex-shrink-0 mt-1" />
                      <span className="text-lg text-martinez-charcoal">{benefit}</span>
                    </div>
                  ))}
                </div>
                <Button
                  onClick={() => navigate({ to: service.path })}
                  className="w-full md:w-auto bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-10 py-6 rounded-full text-lg min-h-touch transition-all duration-300"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-martinez-charcoal via-martinez-deep-charcoal to-martinez-charcoal text-martinez-white pb-36 md:pb-24">
        <div className="container mx-auto px-8 md:px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 px-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-martinez-white/95 mb-12 max-w-2xl mx-auto leading-[1.9] px-4">
            Contact us today for a free estimate and consultation. We're here to bring your vision to life.
          </p>
          <Button
            onClick={() => navigate({ to: '/request-estimate' })}
            className="w-full sm:w-auto bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-12 py-6 rounded-full text-lg min-h-touch transition-all duration-300"
          >
            Get Your Free Estimate
          </Button>
        </div>
      </section>
    </div>
  );
}
