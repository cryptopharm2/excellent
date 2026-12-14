import { ClipboardList, CalendarCheck2, Sparkles } from 'lucide-react';

const STEPS = [
  {
    stepNumber: '01',
    icon: ClipboardList,
    title: 'Request a Quote',
    description:
      'Share your property type, preferred cleaning service, and location using our quick booking form or WhatsApp.',
  },
  {
    stepNumber: '02',
    icon: CalendarCheck2,
    title: 'Schedule Your Cleaning',
    description:
      'Pick a date and time window that fits your household or business hours—same-week and recurring slots available.',
  },
  {
    stepNumber: '03',
    icon: Sparkles,
    title: 'Enjoy a Spotless Space',
    description:
      'Our uniformed team arrives promptly with full equipment and cleans every corner to our quality checklist.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
            How It Works
          </p>
          <h2
            className="font-poppins font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-tight text-zinc-900"
            style={{ textWrap: 'balance' }}
          >
            From Quote to Spotless in Three Simple Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {STEPS.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.stepNumber}
                className="bg-[#F7F9F8] border border-zinc-200/80 rounded-[4px] p-7 sm:p-8 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-[4px] bg-[#27B889] text-white flex items-center justify-center">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-poppins font-bold text-[28px] text-zinc-300 tabular-nums leading-none">
                    {step.stepNumber}
                  </span>
                </div>

                <h3 className="font-poppins font-semibold text-[20px] text-zinc-900 mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-zinc-600 leading-[1.65]">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
