import { useNavigate } from 'react-router-dom';
import { MapPin, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import { ABOUT_TEAM_IMAGE, LAGOS_SERVICE_AREAS } from '../data/siteData';

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <>
      <PageHeader
        eyebrow="About Our Company"
        title="Trusted Cleaning Professionals Serving Lagos"
        description="Learn how Excellent Janitorial Services maintains high hygiene, reliability, and care standards for homes and businesses."
        currentPage="About Us"
        backgroundImage={ABOUT_TEAM_IMAGE}
      />

      <About onBookClick={() => navigate('/book')} />

      <WhyChooseUs />

      <section className="py-16 lg:py-20 bg-[#F7F9F8] border-t border-zinc-200/70">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
                Coverage Across Lagos
              </p>
              <h2 className="font-poppins font-bold text-[28px] sm:text-[34px] leading-[1.2] text-zinc-900">
                Dispatched Promptly From Orchid, Ajah
              </h2>
              <p className="text-[15px] text-zinc-600 leading-[1.65] mt-3">
                From residential estates along Orchid Road and Lekki to corporate offices in Victoria
                Island, Ikoyi, and Ikeja, our teams arrive equipped and on schedule.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LAGOS_SERVICE_AREAS.map((area) => (
                <div
                  key={area}
                  className="bg-white border border-zinc-200/80 rounded-[4px] px-5 py-4 flex items-center gap-3"
                >
                  <MapPin className="w-4 h-4 text-[#27B889] shrink-0" aria-hidden="true" />
                  <span className="text-[14.5px] font-medium text-zinc-800">{area}</span>
                </div>
              ))}
              <div className="sm:col-span-2 bg-emerald-50/70 border border-emerald-200/80 rounded-[4px] px-5 py-4 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#159B70] shrink-0" aria-hidden="true" />
                <span className="text-[14px] text-emerald-950 font-medium">
                  Background-checked staff, supervised quality checks, and transparent Lagos pricing.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
