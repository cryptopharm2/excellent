import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Star, Menu, X, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

export function BrandMark({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 22.5C11 19.4624 13.4624 17 16.5 17H28.5C30.433 17 32 18.567 32 20.5C32 22.433 30.433 24 28.5 24H19.5"
        stroke="#27B889"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 22.5V29.5C11 31.433 12.567 33 14.5 33H27C30.3137 33 33 30.3137 33 27V25.5C33 24.6716 32.3284 24 31.5 24H23"
        stroke="#27B889"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 7L14.3 10.7L18 12L14.3 13.3L13 17L11.7 13.3L8 12L11.7 10.7L13 7Z"
        fill="#27B889"
      />
      <path
        d="M25.5 6L26.35 8.65L29 9.5L26.35 10.35L25.5 13L24.65 10.35L22 9.5L24.65 8.65L25.5 6Z"
        fill="#27B889"
      />
      <circle cx="31.5" cy="12" r="1.5" fill="#27B889" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'bg-zinc-950/92 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-gradient-to-b from-black/55 to-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand logo and company name */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-white shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27B889] rounded-sm"
        >
          <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <span className="font-poppins font-semibold text-[15px] sm:text-[17px] tracking-tight whitespace-nowrap">
            {COMPANY_INFO.name}
          </span>
        </Link>

        {/* Center: Clean single-line multi-page navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7 text-[14px] font-medium text-white/90"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `transition-colors duration-150 whitespace-nowrap shrink-0 py-1 ${
                  isActive ? 'text-[#27B889] font-semibold' : 'text-white/90 hover:text-[#27B889]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: 5-star trust rating + Book a Cleaning CTA */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <div className="hidden md:flex items-center gap-3">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-[11px] text-white/85 leading-tight mt-0.5 whitespace-nowrap">
                Spotless, on time &amp; dependable
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-white/90 text-[12px] font-medium border-l border-white/25 pl-3 whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 text-[#27B889]" aria-hidden="true" />
              <span>Vetted Team</span>
            </div>
          </div>

          <Link
            to="/book"
            className="hidden sm:inline-flex items-center justify-center bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[13px] sm:text-[14px] px-4 sm:px-5 py-2.5 rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book a Cleaning
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#27B889] transition-colors rounded-[4px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#27B889]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-zinc-950/98 border-t border-white/10 px-6 py-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 md:hidden">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs text-white/85">Trusted Lagos Janitorial Team</span>
            </div>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-[15px] font-medium py-2.5 transition-colors ${
                    isActive ? 'text-[#27B889]' : 'text-white/90 hover:text-[#27B889]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              to="/book"
              className="w-full text-center bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] px-5 py-3 rounded-[4px] transition-colors"
            >
              Book a Cleaning
            </Link>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-full text-center border border-white/25 hover:border-[#27B889] text-white font-medium text-[14px] px-5 py-3 rounded-[4px] transition-colors"
            >
              Call {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
