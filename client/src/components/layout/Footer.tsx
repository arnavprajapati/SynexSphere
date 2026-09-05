import React from 'react';
import { Mail, Phone, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import OptimizedImage from '../common/OptimizedImage';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Dashboard', href: '/#dashboard' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Contact', href: '/#contact' },
];

const stakeholderLinks = [
  { label: 'Citizens', path: '/citizens' },
  { label: 'Universities', path: '/universities' },
  { label: 'Industry Partners', path: '/industry' },
  { label: 'Government Departments', path: '/government' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-footer-dark text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-1 select-none mb-3">
              <OptimizedImage
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
                alt="SYNEXSPHERE"
                className="h-12 w-auto object-contain"
                containerClassName="h-12 w-12 flex items-center justify-center shrink-0"
              />
              <div className="flex flex-col justify-center">
                <span className="font-extrabold tracking-tight leading-tight text-[19px]">
                  <span className="text-white">SYNEX</span>
                  <span className="text-[#FF6B00]">SPHERE</span>
                </span>
                <div className="flex items-center gap-1">
                  <span className="block h-px w-3 bg-white/50 shrink-0"></span>
                  <span className="text-[7.6px] text-white/60 font-medium tracking-[0.03em] whitespace-nowrap">
                    Societal Innovation Platform
                  </span>
                  <span className="block h-px w-3 bg-white/50 shrink-0"></span>
                </div>
              </div>
            </Link>
            <p className="text-xs text-gray-500 mt-2">
              © 2026 Government of Jharkhand
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-white mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col items-start space-y-1">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="inline-block py-1 text-sm text-gray-400 hover:text-saffron transition">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-white mb-4 uppercase tracking-wider">For Stakeholders</h3>
            <ul className="flex flex-col items-start space-y-1">
              {stakeholderLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="inline-block py-1 text-sm text-gray-400 hover:text-saffron transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-white mb-4 uppercase tracking-wider">Connect With Us</h3>
            <div className="flex flex-col items-start space-y-3">
              <a href="mailto:helpdesk@synexsphere.jharkhand.gov.in" className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white transition">
                <Mail size={14} className="flex-shrink-0" />
                <span className="break-all text-[12px] leading-tight">helpdesk@synexsphere.jharkhand.gov.in</span>
              </a>
              <a href="tel:1800XXXXXXX" className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white transition">
                <Phone size={14} className="flex-shrink-0" />
                <span>1800-XXX-XXXX (Toll Free)</span>
              </a>

              <div className="flex items-center gap-3 mt-4 pt-2">
                <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-saffron hover:text-white transition">
                  <Twitter size={16} />
                </a>
                <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-saffron hover:text-white transition">
                  <Facebook size={16} />
                </a>
                <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-saffron hover:text-white transition">
                  <Instagram size={16} />
                </a>
                <a href="#" aria-label="Youtube" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-saffron hover:text-white transition">
                  <Youtube size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6">
          <p className="text-center text-xs text-gray-500">
            Designed & Developed for Government of Jharkhand | NIC Compliant | GIGW Guidelines | WCAG 2.0 Accessible
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
