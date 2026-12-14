import { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { SERVICES_LIST } from '../data/siteData';

function ServiceCardImage({ src, alt, title, imagePosition }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full aspect-[4/3] bg-gradient-to-br from-emerald-50 to-zinc-100 flex flex-col items-center justify-center p-6 text-center">
        <Sparkles className="w-8 h-8 text-[#27B889] mb-2" aria-hidden="true" />
        <span className="font-poppins font-semibold text-sm text-zinc-700">{title}</span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/3] overflow-hidden bg-zinc-100">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
        loading="lazy"
      />
    </div>
  );
}

export default function Services({
  services = SERVICES_LIST,
  onBookService,
  filterControls,
  footerAction,
}) {
  return (
    <section id="services" className="py-20 lg:py-24 bg-[#F7F9F8]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
            Our Cleaning Services
          </p>
          <h2
            className="font-poppins font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-tight text-zinc-900"
            style={{ textWrap: 'balance' }}
          >
            Complete Care for Homes, Offices &amp; Commercial Facilities
          </h2>
          <p className="text-[15.5px] sm:text-[16px] text-zinc-600 leading-[1.65] mt-3.5">
            From scheduled residential upkeep in Ajah and Lekki to full commercial janitorial
            contracts across Lagos, our trained specialists deliver consistent results.
          </p>
        </div>

        {filterControls}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="group bg-white border border-zinc-200/80 rounded-[4px] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
            >
              <ServiceCardImage
                src={service.image}
                alt={service.imageAlt}
                title={service.title}
                imagePosition={service.imagePosition}
              />

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[12px] font-medium text-[#159B70] tabular-nums">
                    0{index + 1} · Professional Service
                  </span>
                </div>

                <h3 className="font-poppins font-semibold text-[20px] text-zinc-900 leading-snug mb-2.5">
                  {service.title}
                </h3>

                <p className="text-[14.5px] text-zinc-600 leading-[1.6] mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6 pt-4 border-t border-zinc-100">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[13.5px] text-zinc-700"
                    >
                      <Check className="w-4 h-4 text-[#27B889] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={() => onBookService(service.bookingOption)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] py-3 px-4 rounded-[4px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B70]"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {footerAction}
      </div>
    </section>
  );
}
