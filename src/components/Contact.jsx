import { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { COMPANY_INFO, BOOKING_SERVICE_OPTIONS, buildWhatsAppEnquiryUrl } from '../data/siteData';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  service: 'Residential Cleaning',
  location: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_CONTACT);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!trimmedMessage) {
      setErrorMsg('Please enter your enquiry or cleaning details.');
      return;
    }

    const whatsappUrl = buildWhatsAppEnquiryUrl({
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      service: formData.service,
      date: 'To be scheduled',
      location: formData.location.trim() || 'Lagos, Nigeria',
      message: trimmedMessage,
    });

    setSubmittedEnquiry({ whatsappUrl, name: trimmedName });
    setErrorMsg('');
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Company Address, Phone, WhatsApp, and Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.14em] text-[#159B70] mb-2.5">
                Contact Us
              </p>
              <h2
                className="font-poppins font-bold text-[30px] sm:text-[36px] leading-[1.18] tracking-tight text-zinc-900"
                style={{ textWrap: 'balance' }}
              >
                Speak With Our Lagos Cleaning Team
              </h2>
              <p className="text-[15.5px] text-zinc-600 leading-[1.65] mt-3">
                Ready for a spotless home or workplace? Reach us directly by phone, WhatsApp, or
                send your enquiry below.
              </p>
            </div>

            <div className="bg-[#F7F9F8] border border-zinc-200/80 rounded-[4px] p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-poppins font-semibold text-[17px] text-zinc-900 mb-3">
                  {COMPANY_INFO.name}
                </h3>

                <div className="flex items-start gap-3 text-[14.5px] text-zinc-700 leading-relaxed">
                  <MapPin className="w-5 h-5 text-[#27B889] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p>{COMPANY_INFO.addressLine1}</p>
                    <p>{COMPANY_INFO.addressLine2}</p>
                    <p>{COMPANY_INFO.addressLine3}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[15px]">
                <Phone className="w-5 h-5 text-[#27B889] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="font-semibold text-zinc-900 hover:text-[#159B70] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneRaw}
                </a>
              </div>

              <div className="flex items-center gap-3 text-[14.5px] text-zinc-600">
                <Clock className="w-5 h-5 text-[#27B889] shrink-0" aria-hidden="true" />
                <span>Mon – Sat: 7:30 AM – 6:30 PM</span>
              </div>

              <div className="pt-3 border-t border-zinc-200/80 flex flex-col sm:flex-row gap-3">
                <a
                  href={COMPANY_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] px-5 py-3 rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-zinc-300 bg-white hover:border-[#27B889] text-zinc-800 hover:text-[#159B70] font-medium text-[14px] px-5 py-3 rounded-[4px] transition-colors whitespace-nowrap"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F9F8] border border-zinc-200/80 rounded-[4px] p-6 sm:p-8 lg:p-10">
            <h3 className="font-poppins font-semibold text-[22px] text-zinc-900 mb-2">
              Send a Direct Enquiry
            </h3>
            <p className="text-[14px] text-zinc-600 mb-6">
              Tell us about your home, office, or commercial space and we will prepare a custom
              quote on WhatsApp.
            </p>

            {submittedEnquiry ? (
              <div className="bg-white border border-emerald-200 rounded-[4px] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#159B70] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-poppins font-semibold text-[17px] text-zinc-900">
                      Enquiry Ready to Send
                    </h4>
                    <p className="text-[14px] text-zinc-600 mt-1">
                      Thank you, {submittedEnquiry.name}. Open WhatsApp below to send your enquiry
                      directly to our team at {COMPANY_INFO.phoneDisplay}.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={submittedEnquiry.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] px-6 py-3 rounded-[4px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp Conversation</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setFormData(INITIAL_CONTACT);
                      setSubmittedEnquiry(null);
                    }}
                    className="inline-flex items-center justify-center border border-zinc-300 bg-white hover:border-zinc-400 text-zinc-700 font-medium text-[14px] px-5 py-3 rounded-[4px] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-[4px] bg-red-50 border border-red-200 text-red-800 text-[13.5px]"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-zinc-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-white border border-[#E5E5E5] focus:border-[#27B889] focus:outline-none rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#333333]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-medium text-zinc-700 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+234 800 000 0000"
                      className="w-full bg-white border border-[#E5E5E5] focus:border-[#27B889] focus:outline-none rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#333333]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-zinc-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-white border border-[#E5E5E5] focus:border-[#27B889] focus:outline-none rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#333333]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[13px] font-medium text-zinc-700 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#E5E5E5] focus:border-[#27B889] focus:outline-none rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#333333]"
                    >
                      {BOOKING_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-[13px] font-medium text-zinc-700 mb-1.5"
                  >
                    Property Location
                  </label>
                  <input
                    id="contact-location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Orchid Road, Ajah, Lekki, Victoria Island"
                    className="w-full bg-white border border-[#E5E5E5] focus:border-[#27B889] focus:outline-none rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#333333]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-zinc-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us the size of your space, number of rooms, or preferred cleaning schedule..."
                    className="w-full bg-white border border-[#E5E5E5] focus:border-[#27B889] focus:outline-none rounded-[4px] px-3.5 py-2.5 text-[14px] text-[#333333] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14.5px] px-7 py-3.5 rounded-[4px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B70]"
                >
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
