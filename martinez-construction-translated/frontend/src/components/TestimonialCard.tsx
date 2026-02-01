import { Card, CardContent } from '@/components/ui/card';
import type { Testimonial } from '../backend';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const rating = Number(testimonial.rating);

  return (
    <Card className="border-2 border-martinez-gold hover:shadow-gold-glow transition-all gold-glow-hover">
      <CardContent className="p-6">
        <div className="flex items-center gap-1.5 mb-4">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-2xl leading-none ${
                i < rating ? 'text-martinez-gold' : 'text-gray-300'
              }`}
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>
        <p className="testimonial-text text-martinez-charcoal mb-4 text-lg leading-relaxed">
          "{testimonial.comment}"
        </p>
        <div className="border-t-2 border-martinez-gold/30 pt-4">
          <p className="font-bold text-martinez-charcoal">{testimonial.name}</p>
          <p className="text-sm text-martinez-charcoal/60 capitalize">
            {testimonial.serviceType} Service
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
