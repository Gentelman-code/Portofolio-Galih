import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

export function BottomContactBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 hidden lg:block">
      <div className="max-w-7xl mx-auto px-6 pb-4">
        <div className="liquid-glass px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a
              href="mailto:adamgalih489@gmail.com"
              className="flex items-center gap-2 text-xs font-body text-gray hover:text-gold transition-colors duration-300"
            >
              <Mail size={14} />
              <span>adamgalih489@gmail.com</span>
            </a>
            <span className="flex items-center gap-2 text-xs font-body text-gray">
              <MapPin size={14} />
              <span>Yogyakarta, Indonesia</span>
            </span>
          </div>
          <Link
            to="/contact"
            className="flex items-center gap-2 text-xs font-body text-gold hover:text-white transition-colors duration-300 group"
          >
            <span>Get in Touch</span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
