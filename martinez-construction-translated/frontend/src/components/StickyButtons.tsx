import { Phone, FileText } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function StickyButtons() {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-6 left-4 right-4 z-50 flex gap-3 justify-between lg:hidden">
      <a
        href="tel:2547182151"
        className="flex-1 bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-6 py-4 rounded-full flex items-center justify-center gap-2 shadow-lg transition-all min-h-touch"
        aria-label="Call now 254-718-2151"
      >
        <Phone className="w-5 h-5" />
        <span className="text-base">Call Now</span>
      </a>
      <button
        onClick={() => navigate({ to: '/request-estimate' })}
        className="flex-1 bg-gradient-to-r from-martinez-gold to-yellow-500 hover:shadow-gold-glow text-martinez-charcoal font-bold px-6 py-4 rounded-full flex items-center justify-center gap-2 shadow-lg transition-all min-h-touch"
        aria-label="Get free estimate"
      >
        <FileText className="w-5 h-5" />
        <span className="text-base">Free Estimate</span>
      </button>
    </div>
  );
}
