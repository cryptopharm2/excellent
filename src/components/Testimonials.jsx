import { Star, Quote } from 'lucide-react';

const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 'residential-ajah',
    quote:
      '“The team arrived right on time in uniform and left our living room, kitchen cabinets, and bathrooms completely spotless. Booking took less than two minutes.”',
    clientType: 'Residential Homeowner',
    area: 'Orchid Road, Ajah · Deep Cleaning',
  },
  {
    id: 'office-lekki',
    quote:
      '“Our glass conference room and workstations look fresh every morning. Their cleaners are courteous, thorough, and respect our office equipment and schedule.”',
    clientType: 'Corporate Office Lead',
    area: 'Lekki Phase 1 · Office Cleaning',
  },
  {
    id: 'post-renovation-vi',
    quote:
      '“After our apartment renovation, fine dust was everywhere. Excellent Janitorial Services cleared every surface and polished the tiles ready for move-in.”',
    clientType: 'Property Manager',
    area: 'Victoria Island · Post-Construction Cleaning',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-[#F7F9F8]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
            Client Feedback
          </p>
          <h2
            className="font-poppins font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-tight text-zinc-900"
            style={{ textWrap: 'balance' }}
          >
            What Clients Expect From Every Visit
          </h2>
          <p className="text-[14px] text-zinc-500 mt-2.5">
            Illustrative client feedback reflecting the residential, office, and post-construction
            standards we deliver across Lagos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIAL_PLACEHOLDERS.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-zinc-200/80 rounded-[4px] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-0.5" aria-label="5 star rating">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#27B889]/50" aria-hidden="true" />
                </div>

                <p className="text-[15px] text-zinc-700 leading-[1.7] mb-6">{item.quote}</p>
              </div>

              <div className="pt-4 border-t border-zinc-100">
                <p className="font-poppins font-semibold text-[15px] text-zinc-900">
                  {item.clientType}
                </p>
                <p className="text-[13px] text-zinc-500 mt-0.5">{item.area}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
