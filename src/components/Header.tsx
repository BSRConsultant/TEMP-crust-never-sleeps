import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
    { to: '/reviews', label: 'Reviews' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brown-700/95 backdrop-blur-sm py-3 shadow-lg' : 'bg-brown-700/85 py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Logo />

        <nav className="hidden md:flex items-center gap-3 lg:gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-heading font-semibold text-sm lg:text-base text-warm-cream hover:text-golden-300 transition-colors ${
                location.pathname === link.to ? 'text-golden-300' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/visit"
            className="bg-golden-300 text-brown-800 px-4 lg:px-6 py-2 rounded-full font-heading font-bold text-sm lg:text-base hover:bg-golden-400 transition-all hover:shadow-lg hover:scale-105 border-2 border-brown-800 whitespace-nowrap"
          >
            Visit
          </Link>
        </nav>

        <button
          className="md:hidden text-warm-cream"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-brown-700 border-t border-golden-300/20 mt-4">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-heading font-semibold text-warm-cream hover:text-golden-300 transition-colors py-2 ${
                  location.pathname === link.to ? 'text-golden-300' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/visit"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-golden-300 text-brown-800 px-6 py-3 rounded-full font-heading font-bold hover:bg-golden-400 transition-all text-center border-2 border-brown-800"
            >
              Visit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
