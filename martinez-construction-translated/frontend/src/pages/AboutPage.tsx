import { Award, Users, Clock, Shield, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import ReviewCard from '../components/ReviewCard';

export default function AboutPage() {
  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
    },
    {
      icon: Award,
      title: '23+ Years Experience',
    },
    {
      icon: Users,
      title: 'Local Family Business',
    },
    {
      icon: Clock,
      title: 'Quality Guaranteed',
    },
  ];

  const aboutTestimonials = [
    {
      name: 'Jennifer Lee',
      review: 'Martinez Construction transformed our backyard with a beautiful concrete patio. The attention to detail and professionalism throughout the project was outstanding.',
    },
    {
      name: 'David Garcia',
      review: 'From our initial consultation to the final walkthrough, Martinez Construction exceeded our expectations. Their fencing work is top-quality and built to last.',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-martinez-charcoal via-martinez-deep-charcoal to-martinez-charcoal text-martinez-white py-24 md:py-28">
        <div className="container mx-auto px-8 md:px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 px-4">About Martinez Construction</h1>
          <p className="text-xl md:text-2xl text-martinez-white/90 max-w-3xl mx-auto leading-relaxed px-4">
            23+ Years of Quality Craftsmanship in Bell County
          </p>
          <div className="flex items-center justify-center gap-2 mt-10">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-martinez-gold text-martinez-gold" />
            ))}
            <span className="ml-2 text-xl font-semibold">5.0 Rated by Bell County Homeowners</span>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-24 bg-martinez-white">
        <div className="container mx-auto px-8 md:px-4 max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold text-martinez-charcoal mb-12 md:mb-16 text-center px-4">
            Our Story
          </h2>
          <div className="space-y-8 text-lg text-martinez-charcoal/80 leading-[1.9]">
            <p>
              Martinez Construction was founded over 23 years ago with a simple mission: <span className="font-bold text-black">to provide Bell County homeowners and businesses with honest, quality construction services they can trust.</span> What started as a small family operation has grown into one of the area's most respected contractors, but our core values remain unchanged.
            </p>
            
            <div className="h-px bg-gradient-to-r from-transparent via-martinez-gold/30 to-transparent my-8"></div>
            
            <p>
              <span className="font-bold text-black">We specialize in three essential services—roofing, concrete, and fencing—because we believe in doing a few things exceptionally well rather than many things adequately.</span> This focused approach allows us to maintain the highest standards of craftsmanship and stay current with the best materials and techniques in our fields.
            </p>
            
            <div className="h-px bg-gradient-to-r from-transparent via-martinez-gold/30 to-transparent my-8"></div>
            
            <p>
              As a family-owned business, we understand that <span className="font-bold text-black">your home is more than just a building—it's where your family lives, grows, and creates memories.</span> That's why we treat every project with the care and attention we'd give our own homes. When you work with Martinez Construction, you're not just hiring a contractor; <span className="font-bold text-black">you're partnering with neighbors who are invested in the community we all share.</span>
            </p>
            
            <div className="h-px bg-gradient-to-r from-transparent via-martinez-gold/30 to-transparent my-8"></div>
            
            <p>
              Over the years, we've built our reputation one satisfied customer at a time. <span className="font-bold text-black">We're proud that much of our business comes from referrals and repeat customers who trust us with their homes and recommend us to their friends and family.</span> That trust is something we never take for granted.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-24 bg-martinez-light-gray">
        <div className="container mx-auto px-8 md:px-4 max-w-5xl">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-12 md:mb-16 px-4">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 gap-10 md:gap-10 mb-16">
            <Card className="border-2 border-martinez-gold hover:shadow-gold-glow transition-all bg-martinez-white gold-glow-hover">
              <CardContent className="p-10 md:p-10">
                <div className="text-3xl font-bold text-martinez-gold mb-6">Integrity</div>
                <p className="text-lg text-martinez-charcoal/80 leading-[1.9]">
                  We believe in honest assessments, transparent pricing, and doing what we say we'll do. Your trust is our most valuable asset.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-martinez-gold hover:shadow-gold-glow transition-all bg-martinez-white gold-glow-hover">
              <CardContent className="p-10 md:p-10">
                <div className="text-3xl font-bold text-martinez-gold mb-6">Quality</div>
                <p className="text-lg text-martinez-charcoal/80 leading-[1.9]">
                  We never cut corners. Every project receives the same attention to detail and commitment to excellence, regardless of size.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-martinez-gold hover:shadow-gold-glow transition-all bg-martinez-white gold-glow-hover">
              <CardContent className="p-10 md:p-10">
                <div className="text-3xl font-bold text-martinez-gold mb-6">Community</div>
                <p className="text-lg text-martinez-charcoal/80 leading-[1.9]">
                  As a local family business, we're invested in Bell County. Your neighbors are our neighbors, and we treat every property like our own.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-martinez-gold hover:shadow-gold-glow transition-all bg-martinez-white gold-glow-hover">
              <CardContent className="p-10 md:p-10">
                <div className="text-3xl font-bold text-martinez-gold mb-6">Service</div>
                <p className="text-lg text-martinez-charcoal/80 leading-[1.9]">
                  We measure success by customer satisfaction. From the first call to the final walkthrough, we're here to make your experience exceptional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Martinez Construction */}
      <section className="py-20 md:py-24 bg-martinez-white">
        <div className="container mx-auto px-8 md:px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-12 md:mb-16 px-4">
            Why Choose Martinez Construction?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-10 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="text-center border-2 border-martinez-gold hover:shadow-gold-glow transition-all gold-glow-hover">
                  <CardContent className="p-10 md:p-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-martinez-gold/20 rounded-full mb-8">
                      <Icon className="w-10 h-10 text-martinez-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-martinez-charcoal mb-3">{item.title}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proudly Serving Bell County */}
      <section className="py-20 md:py-24 bg-martinez-light-gray">
        <div className="container mx-auto px-8 md:px-4 max-w-5xl">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-12 md:mb-16 px-4">
            Proudly Serving Bell County
          </h2>
          <p className="text-lg text-martinez-charcoal/80 leading-[1.9] text-center mb-12 max-w-3xl mx-auto px-4">
            We proudly serve Bell County and its surrounding areas, including:
          </p>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto px-4">
            <span className="text-lg text-martinez-charcoal font-medium">Killeen</span>
            <span className="text-martinez-gold text-lg">•</span>
            <span className="text-lg text-martinez-charcoal font-medium">Temple</span>
            <span className="text-martinez-gold text-lg">•</span>
            <span className="text-lg text-martinez-charcoal font-medium">Harker Heights</span>
            <span className="text-martinez-gold text-lg">•</span>
            <span className="text-lg text-martinez-charcoal font-medium">Belton</span>
            <span className="text-martinez-gold text-lg">•</span>
            <span className="text-lg text-martinez-charcoal font-medium">Copperas Cove</span>
            <span className="text-martinez-gold text-lg">•</span>
            <span className="text-lg text-martinez-charcoal font-medium">Fort Hood</span>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 md:py-24 bg-martinez-white pb-36 md:pb-24">
        <div className="container mx-auto px-8 md:px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-martinez-charcoal mb-16 px-4">
            Customer Testimonials
          </h2>
          <div className="grid md:grid-cols-2 gap-10 md:gap-10 max-w-5xl mx-auto">
            {aboutTestimonials.map((testimonial, index) => (
              <ReviewCard
                key={index}
                name={testimonial.name}
                review={testimonial.review}
                showStars={false}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
