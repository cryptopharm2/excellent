import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/siteData';

export default function PageHeader({ eyebrow, title, description, currentPage, backgroundImage }) {
  const bgUrl = backgroundImage || HERO_IMAGE;

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 bg-zinc-900 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${bgUrl}')` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/65" aria-hidden="true" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10 text-white">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[13px] text-white/80 mb-4"
        >
          <Link to="/" className="hover:text-[#27B889] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
          <span className="text-[#27B889] font-medium">{currentPage}</span>
        </nav>

        {eyebrow && (
          <p className="font-poppins text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#27B889] mb-2.5">
            {eyebrow}
          </p>
        )}

        <h1
          className="font-poppins font-bold text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.12] tracking-tight text-white max-w-3xl"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h1>

        {description && (
          <p className="text-[15.5px] sm:text-[17px] text-white/90 leading-[1.65] max-w-2xl mt-4">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
