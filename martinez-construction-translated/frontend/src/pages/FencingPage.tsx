import ServicePageLayout from '../components/ServicePageLayout';
import { ServiceType } from '../backend';

export default function FencingPage() {
  const benefits = [
    'Custom fence design and installation',
    'Wood, vinyl, and chain link options',
    'Privacy and security fencing',
    'Decorative and ornamental fencing',
    'Fence repair and replacement',
    'Gate installation and automation',
    'Commercial and residential fencing',
    'Free estimates and consultations',
  ];

  const faqs = [
    {
      question: 'What type of fence is best for privacy?',
      answer:
        'Wood privacy fences and vinyl fences are excellent choices for privacy. We typically recommend 6-8 foot tall fences with minimal gaps between boards for maximum privacy.',
    },
    {
      question: 'How long does fence installation take?',
      answer:
        'Most residential fence installations can be completed in 1-3 days, depending on the length and complexity. We work efficiently while ensuring quality installation.',
    },
    {
      question: 'Do I need a permit for fence installation?',
      answer:
        'Permit requirements vary by location. We can help you determine if a permit is needed and assist with the application process if required.',
    },
    {
      question: 'How do I maintain my fence?',
      answer:
        'Maintenance depends on the material. Wood fences benefit from annual staining or sealing, while vinyl fences just need occasional cleaning. We provide specific care instructions for your fence type.',
    },
  ];

  return (
    <ServicePageLayout
      title="Professional Fencing Services"
      subtitle="Quality fence installation and repair for security and beauty"
      heroImage="/assets/generated/fencing-hero.dim_1200x800.jpg"
      benefits={benefits}
      faqs={faqs}
      serviceType={ServiceType.fencing}
    />
  );
}
