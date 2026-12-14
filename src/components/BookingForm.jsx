import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, ChevronDown } from 'lucide-react';
import { BOOKING_SERVICE_OPTIONS, buildWhatsAppEnquiryUrl } from '../data/siteData';

const INITIAL_FORM = {
  name: '',
  service: 'Residential Cleaning',
  email: '',
  phone: '',
  date: '',
  location: '',
  message: '',
};

export default function BookingForm({ selectedService, nameInputRef }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [dateFieldType, setDateFieldType] = useState('text');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({
        ...prev,
        service: selectedService,
      }));
      setSubmittedQuote(null);
      setErrorMsg('');
    }
  }, [selectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const validateForm = () => {
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedLocation = formData.location.trim();

    if (!trimmedName) {
      return 'Please enter your full name.';
    }
    if (!formData.service) {
      return 'Please select a cleaning service type.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      return 'Please enter a valid email address.';
    }
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formData.date) {
      return 'Please choose your preferred cleaning date.';
    }
    if (!trimmedLocation) {
      return 'Please enter your area or street location (e.g. Ajah, Lekki).';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const cleanData = {
      name: formData.name.trim(),
      service: formData.service,
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      date: formData.date,
      location: formData.location.trim(),
      message: formData.message.trim(),
    };

    const whatsappUrl = buildWhatsAppEnquiryUrl(cleanData);
    setSubmittedQuote({
      ...cleanData,
      whatsappUrl,
    });
    setErrorMsg('');
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setDateFieldType('text');
    setSubmittedQuote(null);
    setErrorMsg('');
  };

  return (
    <div
      id="booking-form"
      className="bg-white text-[#333333] w-full lg:w-[400px] xl:w-[420px] shrink-0 rounded-[4px] shadow-[0_24px_56px_rgba(0,0,0,0.28)] p-6 sm:p-8"
    >
      <div className="mb-5">
        <h2 className="font-poppins font-semibold text-[18px] text-[#1F2937] leading-snug">
          Get Your Free Cleaning Quote
        </h2>
        <p className="text-[12.5px] text-zinc-500 mt-1">
          Fast estimate via WhatsApp for homes &amp; offices in Lagos.
        </p>
      </div>

      {submittedQuote ? (
        <div className="space-y-4 py-2" role="status" aria-live="polite">
          <div className="flex items-start gap-3 p-4 rounded-[4px] bg-emerald-50 border border-emerald-200 text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-[#159B70] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-[13px] leading-relaxed">
              <p className="font-semibold text-emerald-950">Quote request prepared!</p>
              <p className="mt-1 text-emerald-800">
                Click below to send your pre-filled enquiry directly to our Lagos team on WhatsApp
                for immediate pricing.
              </p>
            </div>
          </div>

          <div className="text-[12.5px] text-zinc-600 bg-zinc-50 border border-[#E5E5E5] rounded-[4px] p-3.5 space-y-1">
            <div>
              <span className="font-medium text-zinc-800">Service:</span> {submittedQuote.service}
            </div>
            <div>
              <span className="font-medium text-zinc-800">Date:</span> {submittedQuote.date}
            </div>
            <div>
              <span className="font-medium text-zinc-800">Location:</span> {submittedQuote.location}
            </div>
          </div>

          <a
            href={submittedQuote.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] py-3.5 px-4 rounded-[4px] transition-colors duration-150"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="w-full text-center text-[13px] font-medium text-zinc-500 hover:text-[#159B70] py-1.5 transition-colors cursor-pointer"
          >
            Edit or submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-[4px] bg-red-50 border border-red-200 text-red-800 text-[12.5px]"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Row 1: Name + Cleaning Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-name" className="sr-only">
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="booking-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="booking-input"
              />
            </div>

            <div className="relative">
              <label htmlFor="booking-service" className="sr-only">
                Cleaning Type
              </label>
              <select
                id="booking-service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="booking-input appearance-none pr-6 font-medium text-[#1F2937] cursor-pointer"
              >
                {BOOKING_SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-zinc-500 pointer-events-none absolute right-1 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Row 2: Email + Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-email" className="sr-only">
                Email Address
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="booking-input"
              />
            </div>

            <div>
              <label htmlFor="booking-phone" className="sr-only">
                Phone Number
              </label>
              <input
                id="booking-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="booking-input"
              />
            </div>
          </div>

          {/* Row 3: Preferred Date + Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-date" className="sr-only">
                Preferred Date
              </label>
              <input
                id="booking-date"
                name="date"
                type={dateFieldType}
                required
                value={formData.date}
                onFocus={() => setDateFieldType('date')}
                onBlur={() => {
                  if (!formData.date) setDateFieldType('text');
                }}
                onChange={handleChange}
                placeholder="Preferred Date"
                min={new Date().toISOString().split('T')[0]}
                className="booking-input"
              />
            </div>

            <div>
              <label htmlFor="booking-location" className="sr-only">
                Location
              </label>
              <input
                id="booking-location"
                name="location"
                type="text"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="Location"
                className="booking-input"
              />
            </div>
          </div>

          {/* Row 4: Message Textarea */}
          <div>
            <label htmlFor="booking-message" className="sr-only">
              How can we help you?
            </label>
            <textarea
              id="booking-message"
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="How can we help you?"
              className="booking-textarea"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#27B889] hover:bg-[#159B70] text-white font-semibold text-[14px] py-3.5 px-4 rounded-[4px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B70]"
          >
            Get Price
          </button>
        </form>
      )}
    </div>
  );
}
