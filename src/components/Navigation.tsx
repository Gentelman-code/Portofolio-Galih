import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/works', label: 'Works' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 100);
      setVisible(currentY < 100 || currentY < lastScrollY.current);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileOpen && mobileMenuRef.current) {
      const items = mobileMenuRef.current.querySelectorAll('.mobile-nav-item');
      if (!prefersReduced) {
        gsap.from(items, {
          x: 40,
          opacity: 0,
          stagger: 0.05,
          duration: 0.4,
          ease: 'power3.out',
        });
      }
    }
  }, [mobileOpen, prefersReduced]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && mobileOpen) {
      setMobileOpen(false);
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      const firstFocusable = mobileMenuRef.current?.querySelector('a, button') as HTMLElement;
      firstFocusable?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav
      ref={navRef}
      onKeyDown={handleKeyDown}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled
          ? 'py-3 px-4 sm:px-6 lg:px-10'
          : 'py-5 px-4 sm:px-6 lg:px-10'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div
        className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'liquid-glass px-6 py-3' : 'px-2 py-2'
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-3 group"
          aria-label="Galih Adam - Home"
        >
          <img
            src="/assets/logo-gal.png"
            alt="Galih Adam Logo"
            className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <span className="font-body font-bold text-white text-sm tracking-[0.2em] uppercase">
            Galih Adam
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-body text-xs tracking-[0.15em] uppercase transition-colors duration-300 relative group ${
                location.pathname === link.to
                  ? 'text-gold'
                  : 'text-gray hover:text-white'
              }`}
              aria-current={location.pathname === link.to ? 'page' : undefined}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                  location.pathname === link.to
                    ? 'w-full'
                    : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden lg:inline-flex gold-button-secondary text-xs py-2 px-5"
        >
          Get in Touch
        </Link>

        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="fixed inset-0 top-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-nav-item font-display text-2xl transition-colors duration-300 ${
                  location.pathname === link.to
                    ? 'text-gold'
                    : 'text-white hover:text-gold'
                }`}
                onClick={() => setMobileOpen(false)}
                aria-current={location.pathname === link.to ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mobile-nav-item gold-button-primary mt-4"
              onClick={() => setMobileOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
