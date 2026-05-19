import { Link } from 'react-router-dom';
import { Instagram, Globe, Linkedin, Dribbble } from 'lucide-react';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/works', label: 'Works' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

const workCategories = [
  { to: '/works/branding', label: 'Branding' },
  { to: '/works/packaging', label: 'Packaging' },
  { to: '/works/editorial', label: 'Editorial' },
  { to: '/works/digital', label: 'Digital' },
  { to: '/works/photograph', label: 'Photograph' },

  { to: '/works/poster', label: 'Poster' },
];

const socialLinks = [
  { name: 'Instagram', url: 'https://www.instagram.com/g_man_gentle?igsh=MW96c3ZjejN5N3R1ZQ==', Icon: Instagram },
  { name: 'Behance', url: 'https://www.behance.net/rakunmati', Icon: Globe },
  { name: 'Dribbble', url: 'https://dribbble.com/galih-adam', Icon: Dribbble },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/galih-adam-arkani-676506354/', Icon: Linkedin },
];

export function Footer() {
  return (
    <footer className="bg-black-surface border-t border-[#D4AF3720]">
      <div className="max-w-7xl mx-auto section-padding py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img
                src="/assets/logo-gal.png"
                alt="Galih Adam Logo"
                className="w-12 h-12 object-contain"
              />
              <span className="font-body font-bold text-white text-sm tracking-[0.2em] uppercase">
                Galih Adam
              </span>
            </Link>
            <p className="font-body text-sm text-gray leading-relaxed mb-6">
              Multidisciplinary Visual Communication Designer crafting premium digital and print experiences.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${name} profile`}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-[#D4AF3730] text-gray hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-gray hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-6">
              Works
            </h3>
            <ul className="space-y-3">
              {workCategories.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-gray hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-6">
              Contact
            </h3>
            <ul className="space-y-3 font-body text-sm text-gray">
              <li>
                <a
                  href="mailto:adamgalih489@gmail.com"
                  className="hover:text-gold transition-colors duration-300"
                >
                  adamgalih489@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6285742512993" target="_blank"
                  className="hover:text-gold transition-colors duration-300"
                >
                  +62 857-4251-2993
                </a>
              </li>
              <li>Yogyakarta, Indonesia</li>
            </ul>
            <div className="mt-6">
              <Link
                to="/privacy-policy"
                className="font-body text-xs text-gray hover:text-gold transition-colors duration-300"
              >
                Privacy Policy (Dedicated)
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#333] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-gray">
            &copy; {new Date().getFullYear()} Galih Adam. All rights reserved.
          </p>
          <p className="font-mono text-xs text-gray">
            Designed & Built with passion in Yogyakarta
          </p>
        </div>
      </div>
    </footer>
  );
}

