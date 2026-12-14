import heroCommercialImg from '../assets/images/hero_commercial_cleaning_ng_1797260384920.jpg';
import aboutTeamImg from '../assets/images/about_janitorial_team_1797259870519.jpg';
import residentialHomeImg from '../assets/images/service_residential_home_1797259868502.jpg';
import corporateOfficeImg from '../assets/images/service_corporate_office_1797259868963.jpg';
import deepSanitizingImg from '../assets/images/service_deep_sanitizing_ng_1797260383012.jpg';
import carpetUpholsteryImg from '../assets/images/service_carpet_upholstery_ng_1797260384894.jpg';

export const COMPANY_INFO = {
  name: 'Excellent Janitorial Services',
  shortName: 'Excellent Janitorial',
  addressLine1: 'R12A, South View Estate,',
  addressLine2: 'Orchid, Ajah,',
  addressLine3: 'Lagos State, Nigeria.',
  fullAddress: 'R12A, South View Estate, Orchid, Ajah, Lagos State, Nigeria.',
  phoneDisplay: '+234 805 864 0760',
  phoneRaw: '+2348058640760',
  whatsappNumber: '2348058640760',
  whatsappBaseUrl: 'https://wa.me/2348058640760',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R12A+South+View+Estate+Orchid+Ajah+Lagos+State+Nigeria',
};

export const BOOKING_SERVICE_OPTIONS = [
  'Residential Cleaning',
  'Office Cleaning',
  'Deep Cleaning',
  'Commercial Cleaning',
  'Post-Construction Cleaning',
  'Move-In / Move-Out Cleaning',
  'Carpet Cleaning',
  'Floor Cleaning',
  'Window Cleaning',
  'Other Services',
];

export const HERO_IMAGE = heroCommercialImg;
export const ABOUT_TEAM_IMAGE = aboutTeamImg;

export const SERVICES_LIST = [
  {
    id: 'residential',
    category: 'residential',
    title: 'Residential Cleaning',
    bookingOption: 'Residential Cleaning',
    description:
      'Thorough routine and scheduled upkeep for apartments, duplexes, and family homes across Ajah, Lekki, and Victoria Island.',
    highlights: ['Living areas, bedrooms & bathrooms', 'Kitchen degreasing & floor care'],
    image: residentialHomeImg,
    imageAlt: 'Spotless modern residential living room and open kitchen cleaned to a high shine',
  },
  {
    id: 'office',
    category: 'commercial',
    title: 'Office Cleaning',
    bookingOption: 'Office Cleaning',
    description:
      'Consistent daily or weekly janitorial care for workspaces, reception lobbies, boardrooms, and shared washrooms.',
    highlights: ['Workstation & glass sanitizing', 'Flexible after-hours scheduling'],
    image: corporateOfficeImg,
    imageAlt: 'Clean modern corporate boardroom and glass office interior',
  },
  {
    id: 'deep-cleaning',
    category: 'specialty',
    title: 'Deep Cleaning',
    bookingOption: 'Deep Cleaning',
    description:
      'Intensive top-to-bottom scrubbing targeting built-up grime, tile grout, vents, cabinetry, and high-touch fixtures.',
    highlights: ['Detailed kitchen & bath descaling', 'Hard-to-reach corners & skirting'],
    image: deepSanitizingImg,
    imageAlt: 'Nigerian cleaning specialist sanitizing a modern marble kitchen countertop',
  },
  {
    id: 'commercial',
    category: 'commercial',
    title: 'Commercial Janitorial Services',
    bookingOption: 'Commercial Cleaning',
    description:
      'Dedicated uniformed janitorial teams equipped for plazas, retail showrooms, clinics, schools, and corporate buildings.',
    highlights: ['Commercial vacuums & floor care', 'Supervised quality inspections'],
    image: heroCommercialImg,
    imageAlt: 'Nigerian janitorial professionals vacuuming and mopping a commercial office floor',
  },
  {
    id: 'post-construction',
    category: 'specialty',
    title: 'Post-Construction Cleaning',
    bookingOption: 'Post-Construction Cleaning',
    description:
      'Complete dust extraction, paint splatter removal, window polishing, and floor restoration before handover or move-in.',
    highlights: ['Fine cement & plaster dust removal', 'Move-in ready surface finishing'],
    image: residentialHomeImg,
    imageAlt: 'Newly finished spotless modern apartment ready for handover',
    imagePosition: 'object-right',
  },
  {
    id: 'carpet-upholstery',
    category: 'specialty',
    title: 'Carpet and Upholstery Cleaning',
    bookingOption: 'Carpet Cleaning',
    description:
      'Deep hot-water extraction and fabric-safe stain treatment for area rugs, fitted carpets, sofas, and office chairs.',
    highlights: ['Stain, odor & allergen lift', 'Fast-drying fabric protection'],
    image: carpetUpholsteryImg,
    imageAlt: 'Nigerian technician cleaning fabric sofa upholstery with commercial extraction equipment',
  },
];

export const LAGOS_SERVICE_AREAS = [
  'Orchid & Chevron, Ajah',
  'Lekki Phase 1 & Ikate',
  'Victoria Island',
  'Ikoyi & Banana Island',
  'Sangotedo & Abraham Adesanya',
  'Ikeja & Lagos Mainland Offices',
];

export function buildWhatsAppEnquiryUrl({
  name,
  phone,
  email,
  service,
  date,
  location,
  message,
}) {
  const lines = [
    'Hello Excellent Janitorial Services,',
    'I would like to request a cleaning quote:',
    '',
    `Name: ${name}`,
    `Phone Number: ${phone}`,
    `Email: ${email}`,
    `Selected Service: ${service}`,
    `Preferred Date: ${date || 'Flexible'}`,
    `Location: ${location}`,
    `Message: ${message || 'Please share pricing and availability.'}`,
  ];
  return `${COMPANY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}
