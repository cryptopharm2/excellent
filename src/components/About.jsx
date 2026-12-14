import { useState } from 'react';
import { Check, MapPin, Users } from 'lucide-react';
import { ABOUT_TEAM_IMAGE } from '../data/siteData';

const COMMITMENTS = [
  'Background-checked, uniformed Lagos cleaning specialists',
  'Commercial-grade equipment and eco-safe disinfectants',
  'Flexible schedules for residences, offices, and estates',
];

export default function About({ onBookClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-24 bg-[#F7F9F8]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Professional Cleaning Team Photograph */}
          <div className="lg:col-span-6">
            {imgError ? (
              <div className="w-full h-full min-h-[340px] bg-gradient-to-br from-emerald-50 to-zinc-100 border border-zinc-200 rounded-[4px] flex flex-col items-center justify-center p-8 text-center">
                <Users className="w-10 h-10 text-[#27B889] mb-3" aria-hidden="true" />
                <p className="font-poppins font-semibold text-zinc-800">
                  Excellent Janitorial Services Team
                </p>
              </div>
            ) : (
              <div className="w-full h-full min-h-[320px] rounded-[4px] overflow-hidden border border-zinc-200/80 bg-zinc-100">
                <img
                  src={ABOUT_TEAM_IMAGE}
                  alt="Uniformed cleaning professionals from Excellent Janitorial Services in a modern lobby"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            )}
          </div>

          {/* Right: Company Narrative & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
              About Our Company
            </p>
            <h2
              className="font-poppins font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-tight text-zinc-900 mb-5"
              style={{ textWrap: 'balance' }}
            >
              Professional Cleaning. Exceptional Results.
            </h2>

            <p className="text-[15.5px] sm:text-[16px] text-zinc-700 leading-[1.7] mb-6">
              Excellent Janitorial Services is committed to providing reliable, professional, and
              high-quality cleaning solutions for homes, offices, and commercial spaces. We believe
              every environment deserves to be clean, fresh, healthy, and welcoming.
            </p>

            <ul className="space-y-3 mb-7">
              {COMMITMENTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-zinc-700">
                  <span className="w-5 h-5 rounded-full bg-[#27B889]/15 text-[#159B70] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-zinc-200/80">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] px-6 py-3 rounded-[4px] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B70]"
              >
                Request a Free Quote
              </button>

              <div className="flex items-center gap-2 text-[13.5px] text-zinc-600">
                <MapPin className="w-4 h-4 text-[#159B70] shrink-0" aria-hidden="true" />
                <span>Serving Ajah, Lekki, VI &amp; Lagos Mainland</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
