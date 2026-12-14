import PageHeader from '../components/PageHeader';
import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Excellent Janitorial Services"
        description="Visit or reach our Ajah, Lagos team by phone, WhatsApp, or direct enquiry for fast scheduling and pricing."
        currentPage="Contact Us"
      />

      <Contact />
    </>
  );
}
