import { Card, CardContent } from '@/components/ui/card';

interface ReviewCardProps {
  name: string;
  service?: string;
  review: string;
  showStars?: boolean;
}

export default function ReviewCard({ name, service, review, showStars = true }: ReviewCardProps) {
  return (
    <Card className="bg-martinez-white border-2 border-martinez-gold hover:shadow-gold-glow transition-all duration-300 gold-glow-hover">
      <CardContent className="p-6 md:p-8">
        {showStars && (
          <div className="flex items-center gap-1.5 mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-martinez-gold text-2xl leading-none" aria-hidden="true">
                ★
              </span>
            ))}
          </div>
        )}
        <p className="text-martinez-charcoal text-base md:text-lg leading-relaxed mb-4 italic">
          "{review}"
        </p>
        <div className="border-t-2 border-martinez-gold pt-4">
          <p className="font-bold text-martinez-charcoal text-lg">{name}</p>
          {service && (
            <p className="text-martinez-gold text-sm font-medium mt-1">{service}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
