import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Insurance', path: '/insurance' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleNavigation = (path: string) => {
    setIsMenuOpen(false);
    navigate({ to: path });
  };

  return (
    <header className="bg-martinez-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img 
            src="/assets/LOGO.png" 
            alt="Martinez Construction" 
            className="h-12 md:h-16 w-auto object-contain" 
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-martinez-charcoal hover:text-martinez-gold transition-colors font-medium text-lg"
            >
              {item.label}
            </Link>
          ))}
          <Button
            onClick={() => navigate({ to: '/request-estimate' })}
            className="bg-martinez-gold hover:bg-martinez-gold/90 hover:shadow-gold-glow text-martinez-charcoal font-bold px-6 py-3 min-h-touch transition-all"
          >
            Get Free Estimate
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-martinez-charcoal hover:text-martinez-gold transition-colors min-h-touch min-w-touch flex items-center justify-center"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-martinez-white z-40 flex flex-col items-center justify-center lg:hidden">
          <nav className="flex flex-col items-center gap-6">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className="text-3xl md:text-4xl font-bold text-martinez-charcoal hover:text-martinez-gold transition-colors min-h-touch"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-12">
            <Button
              onClick={() => handleNavigation('/request-estimate')}
              className="bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold text-lg px-8 py-6 min-h-touch"
            >
              Get Free Estimate
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
