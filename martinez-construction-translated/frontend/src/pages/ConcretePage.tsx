import ServicePageLayout from '../components/ServicePageLayout';
import { ServiceType } from '../backend';

export default function ConcretePage() {
  const benefits = [
    'Custom concrete design and installation',
    'Durable driveways and parking areas',
    'Beautiful patios and outdoor living spaces',
    'Strong foundations and structural work',
    'Decorative and stamped concrete options',
    'Concrete repair and resurfacing',
    'Commercial and residential projects',
    'Free estimates and consultations',
  ];

  const faqs = [
    {
      question: 'How long does concrete take to cure?',
      answer:
        'Concrete typically takes 24-48 hours to set enough for light foot traffic, but full curing takes about 28 days. We provide specific care instructions for your project to ensure optimal results.',
    },
    {
      question: 'Can you match existing concrete?',
      answer:
        'Yes, we can closely match existing concrete color and texture for repairs and additions. We use various techniques including staining and stamping to achieve seamless results.',
    },
    {
      question: 'Do you offer decorative concrete options?',
      answer:
        'Absolutely! We offer stamped concrete, colored concrete, exposed aggregate, and other decorative finishes to enhance the appearance of your concrete surfaces.',
    },
    {
      question: 'What is the lifespan of a concrete driveway?',
      answer:
        'A properly installed and maintained concrete driveway can last 30-40 years or more. Regular sealing and proper drainage help maximize the lifespan of your concrete.',
    },
  ];

  return (
    <ServicePageLayout
      title="Professional Concrete Services"
      subtitle="Quality concrete work for driveways, patios, foundations, and more"
      heroImage="/assets/generated/concrete-hero.dim_1200x800.jpg"
      benefits={benefits}
      faqs={faqs}
      serviceType={ServiceType.concrete}
    />
  );
}
