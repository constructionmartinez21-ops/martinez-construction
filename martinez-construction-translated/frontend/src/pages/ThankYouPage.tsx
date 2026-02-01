import { Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function ThankYouPage() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in min-h-[70vh] flex items-center bg-martinez-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-martinez-gold/20 rounded-full mb-6 border-2 border-martinez-gold shadow-gold-glow-soft">
              <svg
                className="w-10 h-10 text-martinez-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-martinez-charcoal mb-4">
              Thank You!
            </h1>
            <p className="text-xl text-martinez-charcoal/70 mb-8">
              We've received your estimate request and will get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-martinez-off-white rounded-lg p-8 mb-8 border-2 border-martinez-gold shadow-gold-glow-soft">
            <h2 className="text-2xl font-bold text-martinez-charcoal mb-6">
              Need Immediate Assistance?
            </h2>
            <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
              <a
                href="tel:254-718-2151"
                className="flex items-center justify-center gap-2 text-lg text-martinez-charcoal hover:text-martinez-gold transition-colors"
                aria-label="Call primary phone number 254-718-2151"
              >
                <Phone className="w-5 h-5" />
                <span>254-718-2151</span>
              </a>
              <a
                href="mailto:constructionmartinez21@gmail.com"
                className="flex items-center justify-center gap-2 text-lg text-martinez-charcoal hover:text-martinez-gold transition-colors"
                aria-label="Email us at constructionmartinez21@gmail.com"
              >
                <Mail className="w-5 h-5" />
                <span>constructionmartinez21@gmail.com</span>
              </a>
            </div>
            <a
              href="tel:254-718-2151"
              className="inline-block bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all duration-300"
              aria-label="Call now 254-718-2151"
            >
              Call Now
            </a>
          </div>

          <Button
            onClick={() => navigate({ to: '/' })}
            variant="outline"
            className="border-2 border-martinez-gold text-martinez-charcoal hover:bg-martinez-gold/10 hover:shadow-gold-glow-soft transition-all duration-300"
          >
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
