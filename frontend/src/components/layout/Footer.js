import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-blueprint-navy text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h3 className="text-white text-2xl font-bold mb-4" data-testid="footer-brand">RENOVATE</h3>
            <p className="text-slate-400 leading-relaxed">
              Transforming spaces into dream homes with expert renovation services. Quality craftsmanship, innovative designs.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-safety-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Contact Info</h4>
            <div className="space-y-2 text-slate-400">
              <p data-testid="footer-phone">Phone: (555) 123-4567</p>
              <p data-testid="footer-email">Email: info@renovate.com</p>
              <p data-testid="footer-address">123 Main St, City, State 12345</p>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-safety-orange transition-colors" data-testid="social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-safety-orange transition-colors" data-testid="social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-safety-orange transition-colors" data-testid="social-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-safety-orange transition-colors" data-testid="social-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-slate-400 text-sm">
          <p data-testid="footer-copyright">&copy; {new Date().getFullYear()} Renovate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
