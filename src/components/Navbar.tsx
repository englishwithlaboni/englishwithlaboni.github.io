import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', to: '/#about' },
    { name: 'Services', to: '/#services' },
    { name: 'Why Me', to: '/#why-me' },
    { name: 'FAQ', to: '/#faq' },
    { name: 'Blog', to: '/blog' },
    { name: 'Contact', to: '/#contact' },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2.5 group">
            <picture>
              <source srcSet="/images/logo-mark.webp" type="image/webp" />
              <img
                src="/images/logo-mark.png"
                alt=""
                aria-hidden="true"
                width={419}
                height={419}
                className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
            </picture>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-semibold text-brand-teal leading-tight">
                English with Laboni
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-wider text-brand-rose font-medium leading-tight">
                Grammar. Accuracy. Expression.
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="text-sm font-medium text-brand-teal/80 hover:text-brand-rose transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/#contact"
              className="px-5 py-2.5 rounded-full bg-brand-teal text-brand-cream text-sm font-medium hover:bg-brand-teal/90 transition-colors"
            >
              Book a Class
            </Link>
          </div>

          {/* Mobile Quick Call + Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href="tel:+919599663831"
              aria-label="Call Laboni"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-teal text-brand-cream text-xs font-medium"
            >
              <Phone className="w-3.5 h-3.5" />
              Call
            </a>
            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="p-2 text-brand-teal"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-cream border-t border-brand-teal/10 shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="text-base font-medium text-brand-teal/80 hover:text-brand-rose transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/#contact"
            className="px-5 py-3 rounded-lg bg-brand-teal text-brand-cream text-center font-medium hover:bg-brand-teal/90 transition-colors mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book a Class
          </Link>
        </div>
      )}
    </nav>
  );
}
