import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/siteData';
import { BrandMark } from './Navbar';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Book a Cleaning', to: '/book' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Short Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="w-8 h-8 shrink-0" />
              <span className="font-poppins font-semibold text-[17px] tracking-tight">
                {COMPANY_INFO.name}
              </span>
            </Link>

            <p className="text-[14px] text-zinc-400 leading-[1.7] max-w-sm">
              Reliable, professional, and background-checked residential, office, and commercial
              janitorial services based in Ajah, serving clients across Lagos State, Nigeria.
            </p>

            <div className="pt-1">
              <a
                href={COMPANY_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[13.5px] px-4 py-2.5 rounded-[4px] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-poppins font-semibold text-[15px] text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-[14px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-zinc-400 hover:text-[#27B889] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cleaning Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-poppins font-semibold text-[15px] text-white mb-4">
              Cleaning Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/book?service=${encodeURIComponent(service.bookingOption)}`}
                    className="text-zinc-400 hover:text-[#27B889] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-poppins font-semibold text-[15px] text-white mb-4">
              Contact Information
            </h3>

            <div className="flex items-start gap-2.5 text-[14px] text-zinc-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#27B889] shrink-0 mt-1" aria-hidden="true" />
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
                <br />
                {COMPANY_INFO.addressLine3}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-[14px]">
              <Phone className="w-4 h-4 text-[#27B889] shrink-0" aria-hidden="true" />
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="text-zinc-300 hover:text-[#27B889] transition-colors tabular-nums"
              >
                {COMPANY_INFO.phoneRaw}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-zinc-800/80">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-zinc-500">
          <p>© 2026 Excellent Janitorial Services. All Rights Reserved.</p>
          <p>Ajah, Lagos State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
