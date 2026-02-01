import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import ServicePageLayout from '../components/ServicePageLayout';
import { ServiceType } from '../backend';

export default function RoofingPage() {
  const navigate = useNavigate();

  const benefits = [
    'Expert installation of all roofing types',
    'Storm damage assessment and repair',
    'Emergency leak repair services',
    'Comprehensive roof inspections',
    'Gutter installation and maintenance',
    'Insurance claim assistance',
    'Quality materials from trusted manufacturers',
    'Warranty on all workmanship',
  ];

  const faqs = [
    {
      question: 'How long does a typical roof installation take?',
      answer:
        'Most residential roof installations can be completed in 1-3 days, depending on the size and complexity of the project. We work efficiently while maintaining the highest quality standards.',
    },
    {
      question: 'Do you offer warranties on your roofing work?',
      answer:
        'Yes, we provide comprehensive warranties on both materials and workmanship. The specific warranty terms depend on the roofing materials chosen and the scope of work.',
    },
    {
      question: 'Can you help with insurance claims for storm damage?',
      answer:
        'Absolutely! We have extensive experience working with insurance companies and can help document damage, provide estimates, and communicate with adjusters on your behalf.',
    },
    {
      question: 'What types of roofing materials do you work with?',
      answer:
        'We work with all major roofing materials including asphalt shingles, metal roofing, tile, and flat roofing systems. We can help you choose the best option for your needs and budget.',
    },
  ];

  return (
    <ServicePageLayout
      title="Professional Roofing Services"
      subtitle="Expert roof installation, repair, and maintenance for Bell County"
      heroImage="/assets/generated/roofing-hero.dim_1200x800.jpg"
      benefits={benefits}
      faqs={faqs}
      serviceType={ServiceType.roofing}
    />
  );
}
