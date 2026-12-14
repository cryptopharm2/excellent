import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import { SERVICES_LIST } from '../data/siteData';

const SERVICE_FILTERS = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Home & Residential' },
  { id: 'commercial', label: 'Office & Commercial' },
  { id: 'specialty', label: 'Deep & Specialty' },
];

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const navigate = useNavigate();

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((item) => item.category === activeFilter);

  const handleBookService = (serviceOption) => {
    navigate(`/book?service=${encodeURIComponent(serviceOption)}`);
  };

  return (
    <>
      <PageHeader
        eyebrow="Our Cleaning Services"
        title="Residential, Office & Commercial Janitorial Solutions"
        description="Tailored cleaning programs delivered by trained, background-checked Nigerian janitorial professionals across Lagos State."
        currentPage="Services"
      />

      <Services
        services={filteredServices}
        onBookService={handleBookService}
        filterControls={
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-zinc-200/80 rounded-[4px] mb-10"
            role="group"
            aria-label="Filter services by category"
          >
            {SERVICE_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-[13.5px] font-medium rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#27B889] text-white'
                      : 'text-zinc-700 hover:text-[#159B70] hover:bg-zinc-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        }
      />

      <HowItWorks />
    </>
  );
}
