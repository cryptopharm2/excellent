import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Client Experiences"
        title="Consistent Quality Homes & Offices Rely On"
        description="See the standards our clients expect across residential, corporate office, and post-construction cleaning engagements."
        currentPage="Testimonials"
      />

      <Testimonials />

      <WhyChooseUs />

      <section className="py-16 bg-zinc-950 text-white">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-poppins font-bold text-[26px] sm:text-[32px] leading-tight">
              Ready to Schedule Your Cleaning?
            </h2>
            <p className="text-zinc-400 text-[15px] mt-2">
              Request a free quote in under a minute and connect directly on WhatsApp.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center justify-center bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14.5px] px-7 py-3.5 rounded-[4px] transition-colors whitespace-nowrap shrink-0"
          >
            Book a Cleaning
          </Link>
        </div>
      </section>
    </>
  );
}
