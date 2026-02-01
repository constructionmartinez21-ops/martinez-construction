import { CheckCircle, Phone, Camera, FileText, Handshake, CheckCircle2, Shield, Clock, Award, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import StaticMap from '@/components/StaticMap';

export default function InsurancePage() {
  const navigate = useNavigate();

  const expertHelp = [
    {
      icon: Shield,
      title: 'Expert Documentation',
      description: 'Professional assessment and detailed documentation of all damage to support your claim',
    },
    {
      icon: Users,
      title: 'Direct Communication',
      description: 'We work directly with insurance adjusters to streamline the process',
    },
    {
      icon: FileText,
      title: 'Comprehensive Estimates',
      description: 'Detailed, accurate estimates that meet insurance company requirements',
    },
    {
      icon: Award,
      title: 'Maximize Coverage',
      description: 'Ensure you receive the full coverage you deserve for your repairs',
    },
  ];

  const claimsProcess = [
    {
      icon: Phone,
      title: 'Contact Us',
      description: 'Call us as soon as you discover damage. We\'ll schedule a free inspection at your convenience.',
    },
    {
      icon: Camera,
      title: 'Documentation',
      description: 'We thoroughly document all damage with photos and detailed notes for your insurance claim.',
    },
    {
      icon: FileText,
      title: 'Estimate & Filing',
      description: 'We prepare a comprehensive estimate and can help you file your claim with your insurance company.',
    },
    {
      icon: Handshake,
      title: 'Work with Adjuster',
      description: 'We meet with your insurance adjuster to ensure all damage is properly assessed and covered.',
    },
    {
      icon: CheckCircle2,
      title: 'Repairs Completed',
      description: 'Once approved, we complete the repairs quickly and professionally, restoring your property.',
    },
  ];

  const insuranceServices = [
    'Storm and hail damage assessment',
    'Wind damage documentation',
    'Water damage evaluation',
    'Structural damage inspection',
    'Emergency tarping and temporary repairs',
    'Complete restoration services',
    'Detailed photo documentation',
    'Insurance adjuster meetings',
    'Claim paperwork assistance',
    'Material and labor estimates',
  ];

  const whyWorkWithUs = [
    {
      icon: Clock,
      title: 'Fast Response',
      description: 'We respond quickly to assess damage and begin the claims process immediately',
    },
    {
      icon: Award,
      title: '23+ Years Experience',
      description: 'Extensive experience working with all major insurance companies',
    },
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed and insured for your protection and peace of mind',
    },
    {
      icon: Users,
      title: 'Customer Advocacy',
      description: 'We advocate for you to ensure fair treatment and maximum coverage',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-martinez-charcoal via-martinez-deep-charcoal to-martinez-charcoal text-martinez-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-martinez-gold/10 to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Insurance Claims Assistance
          </h1>
          <p className="text-xl md:text-2xl text-martinez-white/95 max-w-3xl mx-auto leading-relaxed mb-10">
            We work directly with your insurance company to make the claims process smooth and stress-free.
          </p>
          <Button
            onClick={() => navigate({ to: '/request-estimate' })}
            className="bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-10 py-6 rounded-full text-lg min-h-touch transition-all duration-300"
          >
            Schedule Free Inspection
          </Button>
        </div>
      </section>

      {/* Expert Help Section */}
      <section className="py-20 bg-martinez-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-6">
            Expert Help with Insurance Claims
          </h2>
          <p className="text-lg md:text-xl text-center text-martinez-charcoal/80 max-w-3xl mx-auto mb-16 leading-relaxed">
            Navigating insurance claims can be complex. Our experienced team guides you through every step, ensuring you receive the coverage you deserve.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {expertHelp.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index} 
                  className="text-center border-2 border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover"
                >
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-martinez-gold/20 to-martinez-gold/10 rounded-full mb-6">
                      <Icon className="w-10 h-10 text-martinez-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-martinez-charcoal mb-3">{item.title}</h3>
                    <p className="text-martinez-charcoal/75 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Claims Process Section */}
      <section className="py-20 bg-martinez-light-gray">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-6">
            Our Claims Process
          </h2>
          <p className="text-lg md:text-xl text-center text-martinez-charcoal/80 max-w-3xl mx-auto mb-16 leading-relaxed">
            A clear, step-by-step approach to getting your property restored
          </p>
          <div className="max-w-4xl mx-auto space-y-6">
            {claimsProcess.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card 
                  key={index} 
                  className="border-2 border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover"
                >
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 rounded-full bg-martinez-white border-2 border-martinez-charcoal flex items-center justify-center group-hover:border-martinez-gold transition-colors duration-300">
                          <Icon className="w-10 h-10 text-martinez-charcoal group-hover:text-martinez-gold transition-colors duration-300" strokeWidth={1.5} />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-martinez-charcoal mb-3">{step.title}</h3>
                        <p className="text-lg text-martinez-charcoal/80 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Insurance Services Section */}
      <section className="py-20 bg-martinez-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-6">
            Insurance Services We Provide
          </h2>
          <p className="text-lg md:text-xl text-center text-martinez-charcoal/80 max-w-3xl mx-auto mb-16 leading-relaxed">
            Comprehensive support for all aspects of your insurance claim
          </p>
          <Card className="max-w-4xl mx-auto border-2 border-martinez-gold shadow-gold-glow-soft">
            <CardContent className="p-10">
              <div className="grid md:grid-cols-2 gap-6">
                {insuranceServices.map((service, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle className="w-7 h-7 text-martinez-gold flex-shrink-0 mt-1" />
                    <span className="text-lg text-martinez-charcoal leading-relaxed">{service}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="py-20 bg-martinez-light-gray">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-6">
            Why Work With Us on Your Claim?
          </h2>
          <p className="text-lg md:text-xl text-center text-martinez-charcoal/80 max-w-3xl mx-auto mb-16 leading-relaxed">
            Experience, expertise, and dedication to getting you the coverage you deserve
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {whyWorkWithUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index} 
                  className="text-center border-2 border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover"
                >
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-martinez-gold/20 to-martinez-gold/10 rounded-full mb-6">
                      <Icon className="w-10 h-10 text-martinez-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-martinez-charcoal mb-3">{item.title}</h3>
                    <p className="text-martinez-charcoal/75 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bell County Map Section */}
      <section className="py-20 bg-martinez-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-6">
            Proudly Serving Bell County
          </h2>
          <p className="text-lg md:text-xl text-center text-martinez-charcoal/80 max-w-3xl mx-auto mb-16 leading-relaxed">
            We're your local insurance claims experts, serving all of Bell County and surrounding areas
          </p>
          <div className="max-w-3xl mx-auto">
            <StaticMap />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-martinez-charcoal via-martinez-deep-charcoal to-martinez-charcoal text-martinez-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-martinez-gold/10 to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Need Help With Your Insurance Claim?
          </h2>
          <p className="text-lg md:text-xl text-martinez-white/95 mb-10 max-w-2xl mx-auto leading-relaxed">
            Contact us today for a free inspection and consultation. We'll help you understand your coverage and get your claim processed quickly.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a
              href="tel:2547182151"
              className="bg-martinez-white hover:bg-martinez-off-white text-martinez-charcoal font-bold px-10 py-5 rounded-full text-lg transition-all duration-300 hover:shadow-gold-glow inline-flex items-center justify-center min-h-touch"
              aria-label="Call now 254-718-2151"
            >
              Call Now
            </a>
            <Button
              onClick={() => navigate({ to: '/request-estimate' })}
              className="bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-10 py-5 rounded-full text-lg min-h-touch transition-all duration-300"
            >
              Schedule Free Inspection
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
