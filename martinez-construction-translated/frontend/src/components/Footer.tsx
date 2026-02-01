import { Mail, Phone } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { useNavigate } from '@tanstack/react-router';

export default function Footer() {
  const navigate = useNavigate();

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Insurance', path: '/insurance' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-martinez-deep-charcoal text-martinez-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-12">
            <img 
              src="/assets/LOGO.png" 
              alt="Martinez Construction" 
              className="h-20 w-auto object-contain brightness-0 invert" 
            />
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {quickLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate({ to: link.path })}
                className="text-martinez-white hover:text-martinez-gold transition-colors text-lg font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Contact Information */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8 mb-12">
            <a
              href="tel:254-718-2151"
              className="flex items-center gap-3 hover:text-martinez-gold transition-colors text-lg min-h-touch"
              aria-label="Call primary phone number 254-718-2151"
            >
              <Phone className="w-5 h-5 text-martinez-gold" />
              <span>254-718-2151</span>
            </a>
            <a
              href="tel:254-952-9069"
              className="flex items-center gap-3 hover:text-martinez-gold transition-colors text-lg min-h-touch"
              aria-label="Call secondary phone number 254-952-9069"
            >
              <Phone className="w-5 h-5 text-martinez-gold" />
              <span>254-952-9069</span>
            </a>
            <a
              href="mailto:constructionmartinez21@gmail.com"
              className="flex items-center gap-3 hover:text-martinez-gold transition-colors text-lg min-h-touch"
              aria-label="Email us at constructionmartinez21@gmail.com"
            >
              <Mail className="w-5 h-5 text-martinez-gold" />
              <span>constructionmartinez21@gmail.com</span>
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex justify-center items-center gap-8 mb-10">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-martinez-gold hover:text-martinez-gold/80 transition-colors"
              aria-label="Visit our Facebook page"
            >
              <SiFacebook className="w-8 h-8" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-martinez-gold hover:text-martinez-gold/80 transition-colors"
              aria-label="Visit our Instagram page"
            >
              <SiInstagram className="w-8 h-8" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-martinez-gold hover:text-martinez-gold/80 transition-colors"
              aria-label="Visit our X (Twitter) page"
            >
              <SiX className="w-8 h-8" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-martinez-white/70">
            <p className="text-base">© 2026 Martinez Construction. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
