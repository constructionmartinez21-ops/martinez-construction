import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { Phone, Shield, Award, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import TestimonialCard from '../components/TestimonialCard';
import ReviewCard from '../components/ReviewCard';
import EstimateForm from '../components/EstimateForm';
import StaticMap from '../components/StaticMap';
import { useGetApprovedTestimonials } from '../hooks/useQueries';

export default function HomePage() {
  const navigate = useNavigate();
  const { data: testimonials = [] } = useGetApprovedTestimonials();

  const services = [
    {
      title: 'Roofing',
      icon: '/assets/generated/roofing-icon-luxury.dim_100x100.png',
      image: '/assets/generated/gallery-roofing-1.dim_800x600.jpg',
      path: '/services/roofing',
      description: 'Expert roof installation, repair, and replacement services',
    },
    {
      title: 'Concrete',
      icon: '/assets/generated/concrete-icon-luxury.dim_100x100.png',
      image: '/assets/generated/gallery-concrete-1.dim_800x600.jpg',
      path: '/services/concrete',
      description: 'Professional concrete work for driveways, patios, and more',
    },
    {
      title: 'Fencing',
      icon: '/assets/generated/fencing-icon-luxury.dim_100x100.png',
      image: '/assets/generated/gallery-fencing-1.dim_800x600.jpg',
      path: '/services/fencing',
      description: 'Custom fence installation for residential and commercial',
    },
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Full protection and peace of mind',
    },
    {
      icon: Award,
      title: '5.0 Star Rated',
      description: 'Trusted by Bell County homeowners',
    },
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description: 'Quality work completed on time',
    },
    {
      icon: CheckCircle,
      title: 'Free Estimates',
      description: 'No obligation consultations',
    },
  ];

  const customerReviews = [
    {
      name: 'Sarah Johnson',
      service: 'Roofing',
      review: 'Martinez Construction replaced our roof after storm damage. Professional, timely, and the quality exceeded our expectations. Highly recommend!',
    },
    {
      name: 'Michael Davis',
      service: 'Concrete',
      review: 'Outstanding concrete work on our driveway. Clean, precise, and built to last. Great communication throughout the project.',
    },
    {
      name: 'Linda Martinez',
      service: 'Fencing',
      review: 'Beautiful fence installation that perfectly matches our home\'s style. The team was courteous and completed everything on schedule.',
    },
    {
      name: 'Robert Thompson',
      service: 'Roofing',
      review: 'Excellent roofing service from start to finish. Fair pricing, quality materials, and exceptional craftsmanship. Very satisfied!',
    },
    {
      name: 'Jennifer Lee',
      service: 'Concrete',
      review: 'Professional concrete patio installation. The crew was knowledgeable, clean, and delivered exactly what we wanted.',
    },
    {
      name: 'David Garcia',
      service: 'Fencing',
      review: 'Top-notch fencing work. Strong, attractive, and installed with attention to detail. Would definitely use them again.',
    },
  ];

  // Add JSON-LD Schema for SEO
  useEffect(() => {
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Martinez Construction',
      image: 'https://martinez-construction.com/assets/LOGO.png',
      '@id': 'https://martinez-construction.com',
      url: 'https://martinez-construction.com',
      telephone: '254-718-2151',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Killeen',
        addressRegion: 'TX',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 31.1171,
        longitude: -97.7278,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '18:00',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: customerReviews.length,
        bestRating: '5',
        worstRating: '5',
      },
      review: customerReviews.map((review) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: review.name,
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
        },
        reviewBody: review.review,
      })),
    };

    // Check if script already exists
    let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script') as HTMLScriptElement;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaData);

    return () => {
      // Cleanup on unmount
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section 
        className="relative bg-martinez-charcoal text-martinez-white py-24 md:py-36 overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/Lucid_Origin_A_highquality_photograph_of_a_residential_street__0.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-martinez-charcoal/90 via-martinez-charcoal/80 to-martinez-gold/20"></div>
        <div className="container mx-auto px-8 md:px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Martinez Construction
          </h1>
          <p className="text-xl md:text-3xl mb-4 text-martinez-white/95 font-medium px-4">
            Bell County's Trusted Roofing, Concrete & Fencing Professionals
          </p>
          <p className="text-lg md:text-xl mb-10 text-martinez-gold font-semibold px-4">
            We respond within 24 hours
          </p>
          
          {/* Trust Line with Premium Stars */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-5 md:gap-5 mb-14 text-base md:text-lg px-4">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-martinez-gold text-2xl leading-none" aria-hidden="true">
                  ★
                </span>
              ))}
              <span className="ml-2 font-semibold">5.0 Rated</span>
            </div>
            <span className="text-martinez-gold hidden sm:inline">•</span>
            <span className="font-semibold">Licensed & Insured</span>
            <span className="text-martinez-gold hidden sm:inline">•</span>
            <span className="font-semibold">Proudly Serving Bell County, TX</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-8 px-4">
            <a
              href="tel:254-718-2151"
              className="w-full sm:w-auto bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-10 py-5 rounded-full text-lg transition-all inline-flex items-center justify-center gap-2 min-h-touch min-w-[200px]"
              aria-label="Call now 254-718-2151"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <Button
              onClick={() => navigate({ to: '/request-estimate' })}
              className="w-full sm:w-auto bg-martinez-white hover:bg-martinez-off-white text-martinez-charcoal font-bold px-10 py-5 rounded-full text-lg min-h-touch min-w-[200px]"
            >
              Get Free Estimate
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-24 bg-martinez-off-white">
        <div className="container mx-auto px-8 md:px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-16 md:mb-20 px-4">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-10 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden border-2 border-martinez-gold hover:shadow-gold-glow transition-all cursor-pointer group gold-glow-hover"
                onClick={() => navigate({ to: service.path })}
              >
                <div className="relative h-56">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-martinez-charcoal/90 via-martinez-charcoal/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <img src={service.icon} alt="" className="w-10 h-10" />
                      <h3 className="text-2xl font-bold text-martinez-white">{service.title}</h3>
                    </div>
                  </div>
                </div>
                <CardContent className="p-8 md:p-8 bg-martinez-white">
                  <p className="text-martinez-charcoal/80 mb-8 text-lg leading-[1.9]">
                    {service.description}
                  </p>
                  <Button
                    className="w-full bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold min-h-touch"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate({ to: service.path });
                    }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-24 bg-martinez-light-gray">
        <div className="container mx-auto px-8 md:px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-16 md:mb-20 px-4">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-10 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="text-center border-2 border-martinez-gold hover:shadow-gold-glow transition-all bg-martinez-white gold-glow-hover">
                  <CardContent className="p-10 md:p-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-martinez-gold/20 rounded-full mb-8">
                      <Icon className="w-10 h-10 text-martinez-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-martinez-charcoal mb-5">{item.title}</h3>
                    <p className="text-martinez-charcoal/70 text-lg leading-[1.9]">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-24 bg-martinez-white">
        <div className="container mx-auto px-8 md:px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-martinez-charcoal mb-10 px-4">
            About Martinez Construction
          </h2>
          <p className="text-lg md:text-xl text-martinez-charcoal/80 leading-[1.9] mb-12 px-4">
            As a family-owned business proudly serving Bell County, TX, we bring years of experience 
            and dedication to every project. Our commitment to quality craftsmanship and customer 
            satisfaction has made us the trusted choice for roofing, concrete, and fencing services.
          </p>
          <Button
            onClick={() => navigate({ to: '/about' })}
            className="bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold px-10 py-5 rounded-full text-lg min-h-touch"
          >
            Learn More About Us
          </Button>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-20 md:py-24 bg-martinez-off-white">
        <div className="container mx-auto px-8 md:px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-6 px-4">
            What Our Customers Say
          </h2>
          <p className="text-center text-lg md:text-xl text-martinez-charcoal/70 mb-16 md:mb-20 px-4">
            Real reviews from homeowners across Bell County, TX
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-10 max-w-7xl mx-auto mb-16">
            {customerReviews.map((review, index) => (
              <ReviewCard
                key={index}
                name={review.name}
                service={review.service}
                review={review.review}
                showStars={true}
              />
            ))}
          </div>
          <div className="text-center">
            <p className="text-xl md:text-2xl font-bold text-martinez-charcoal mb-8">
              Ready to start your project?
            </p>
            <Button
              onClick={() => navigate({ to: '/request-estimate' })}
              className="bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-12 py-6 rounded-full text-lg min-h-touch transition-all duration-300"
            >
              Request Free Estimate
            </Button>
          </div>
        </div>
      </section>

      {/* Estimate Form */}
      <section className="py-20 md:py-24 bg-martinez-light-gray pb-36 md:pb-24">
        <div className="container mx-auto px-8 md:px-4 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-8 px-4">
            Request Your Free Estimate
          </h2>
          <p className="text-center text-lg text-martinez-charcoal/70 mb-12 px-4">
            Get started on your project today with a no-obligation consultation
          </p>
          <EstimateForm />
        </div>
      </section>

      {/* Service Area Map */}
      <section className="py-20 md:py-24 bg-martinez-white pb-36 md:pb-24">
        <div className="container mx-auto px-8 md:px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-8 px-4">
            Proudly Serving Bell County, TX
          </h2>
          <p className="text-center text-lg text-martinez-charcoal/70 mb-12 max-w-2xl mx-auto px-4">
            From Killeen to Temple and everywhere in between, we're your local construction experts
          </p>
          <div className="max-w-5xl mx-auto">
            <StaticMap />
          </div>
        </div>
      </section>
    </div>
  );
}
