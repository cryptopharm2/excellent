import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import About from '../components/About';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function HomePage({ selectedService, nameInputRef, onBookService }) {
  return (
    <>
      <Hero selectedService={selectedService} nameInputRef={nameInputRef} />
      <Services
        onBookService={onBookService}
        footerAction={
          <div className="mt-10 flex justify-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-zinc-300 bg-white hover:border-[#27B889] text-zinc-900 hover:text-[#159B70] font-semibold text-[14px] px-6 py-3 rounded-[4px] transition-colors"
            >
              <span>Explore All Services &amp; Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        }
      />
      <WhyChooseUs />
      <About onBookClick={() => onBookService()} />
      <HowItWorks />
      <Testimonials />
      <Contact />
    </>
  );
}
