import { Award, ShieldCheck, Wallet, HeartHandshake } from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    title: 'Experienced Cleaning Professionals',
    description:
      'Trained, uniformed janitorial staff equipped with modern vacuums, microfiber systems, and surface-safe cleaning solutions.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable and Trusted Service',
    description:
      'Every cleaner undergoes thorough background checks, identity verification, and ongoing quality supervision for peace of mind.',
  },
  {
    icon: Wallet,
    title: 'Affordable Cleaning Packages',
    description:
      'Transparent, tailored pricing for one-off deep cleans, recurring home visits, and monthly corporate janitorial retainers.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction Guaranteed',
    description:
      'We inspect every completed space carefully and promptly address any touch-up requests until your environment shines.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
            Why Choose Us
          </p>
          <h2
            className="font-poppins font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-tight text-zinc-900"
            style={{ textWrap: 'balance' }}
          >
            Dependable Standards Built for Lagos Homes &amp; Workplaces
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((reason) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={reason.title}
                className="bg-[#F7F9F8] border border-zinc-200/80 rounded-[4px] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#27B889]/60"
              >
                <div className="w-11 h-11 rounded-[4px] bg-[#27B889]/12 text-[#159B70] flex items-center justify-center mb-5">
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-poppins font-semibold text-[18px] text-zinc-900 leading-snug mb-2.5">
                  {reason.title}
                </h3>
                <p className="text-[14.5px] text-zinc-600 leading-[1.6]">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
