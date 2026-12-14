import { Phone } from 'lucide-react';
import { COMPANY_INFO, HERO_IMAGE } from '../data/siteData';
import BookingForm from './BookingForm';

export default function Hero({ selectedService, nameInputRef }) {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-zinc-900"
    >
      {/* Full-bleed Commercial Cleaning Background Photography */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        role="img"
        aria-label="Professional janitorial cleaners vacuuming and mopping a modern corporate office"
      />

      {/* Dark Transparent Overlay */}
      <div className="absolute inset-0 bg-black/45 hero-overlay-gradient" aria-hidden="true" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 pt-28 pb-14 lg:py-24 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-12">
        {/* Left Side: Vertically Centered Hero Headline & CTA */}
        <div className="w-full lg:max-w-[590px] text-white hero-fade-in">
          <p className="font-poppins text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-white/90 mb-3.5">
            CLEANING SERVICES TAILORED TO YOUR NEEDS.
          </p>

          <h1
            className="font-poppins font-bold text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.06] tracking-tight text-white mb-5"
            style={{ textWrap: 'balance' }}
          >
            Personalized
            <br />
            <span className="text-[#27B889]">Clean</span> Services
          </h1>

          <p className="text-[15.5px] sm:text-[17px] leading-[1.65] text-white/95 max-w-[495px] mb-7">
            Book your home or office cleaning in minutes. Reliable, professional, and
            background-checked cleaners. Satisfaction guaranteed.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2.5 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[15px] px-6 py-3.5 rounded-[4px] shadow-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right Side: Vertically Centered White Floating Booking Form */}
        <div className="w-full lg:w-auto hero-fade-in-delay">
          <BookingForm selectedService={selectedService} nameInputRef={nameInputRef} />
        </div>
      </div>
    </section>
  );
}
