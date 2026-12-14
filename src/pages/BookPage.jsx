import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, ShieldCheck, Clock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import BookingForm from '../components/BookingForm';
import HowItWorks from '../components/HowItWorks';
import { COMPANY_INFO, BOOKING_SERVICE_OPTIONS } from '../data/siteData';

export default function BookPage() {
  const [searchParams] = useSearchParams();
  const nameInputRef = useRef(null);

  const requestedService = searchParams.get('service');
  const validService = BOOKING_SERVICE_OPTIONS.includes(requestedService)
    ? requestedService
    : 'Residential Cleaning';

  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus({ preventScroll: true });
    }
  }, [validService]);

  return (
    <>
      <PageHeader
        eyebrow="Free Cleaning Quote"
        title="Book Your Home or Office Cleaning"
        description="Complete the quick form below to generate a pre-filled WhatsApp quote request for our Lagos cleaning team."
        currentPage="Book a Cleaning"
      />

      <section className="py-16 lg:py-24 bg-[#F7F9F8]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2">
                  Fast &amp; Transparent Estimates
                </p>
                <h2 className="font-poppins font-bold text-[28px] sm:text-[34px] leading-[1.2] text-zinc-900">
                  Tell Us About Your Space
                </h2>
                <p className="text-[15.5px] text-zinc-600 leading-[1.65] mt-3">
                  Whether you need routine apartment upkeep, deep kitchen and bathroom sanitizing,
                  post-construction cleanup, or a monthly commercial office contract, we tailor our
                  quote to your space.
                </p>
              </div>

              <div className="bg-white border border-zinc-200/80 rounded-[4px] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#27B889] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-poppins font-semibold text-[15px] text-zinc-900">
                      Background-Checked Nigerian Professionals
                    </h3>
                    <p className="text-[13.5px] text-zinc-600 mt-0.5">
                      Every cleaner is uniformed, trained, and arrives with professional equipment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#27B889] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-poppins font-semibold text-[15px] text-zinc-900">
                      Flexible Scheduling Across Lagos
                    </h3>
                    <p className="text-[13.5px] text-zinc-600 mt-0.5">
                      Available Monday to Saturday, 7:30 AM – 6:30 PM, including after-hours office
                      slots.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#27B889] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-poppins font-semibold text-[15px] text-zinc-900">
                      Lagos Office
                    </h3>
                    <p className="text-[13.5px] text-zinc-600 mt-0.5">{COMPANY_INFO.fullAddress}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-[14px] px-5 py-3 rounded-[4px] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-zinc-300 bg-white hover:border-[#27B889] text-zinc-800 hover:text-[#159B70] font-semibold text-[14px] px-5 py-3 rounded-[4px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#27B889]" aria-hidden="true" />
                  <span>Direct WhatsApp Chat</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-start lg:justify-end">
              <BookingForm selectedService={validService} nameInputRef={nameInputRef} />
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
    </>
  );
}
