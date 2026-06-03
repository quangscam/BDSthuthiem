import type { Metadata } from 'next';
import ContactAppointment from '@/components/contact-appointment';
import ContactFooter from '@/components/contact-footer';
import ContactForm from '@/components/contact-form';
import ContactHero from '@/components/contact-hero';
import ContactInfo from '@/components/contact-info';
import ContactMap from '@/components/contact-map';
import FloatingButtons from '@/components/floating-buttons';
import Header from '@/components/header';

export const metadata: Metadata = {
  title: 'Liên hệ - Thủ Thiêm Urban',
  description:
    'Liên hệ với Thủ Thiêm Urban để được tư vấn về dự án, quy hoạch và cơ hội đầu tư tại Thủ Thiêm.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f8f8f8]">
      <Header variant="light" />

      <div className="pt-[74px]">
        <ContactHero />

        <section className="px-5 py-8">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr_360px]">
              <ContactInfo />
              <ContactMap />
              <ContactForm />
            </div>

            <div className="mt-6">
              <ContactAppointment />
            </div>

            <div className="mt-3">
              <ContactFooter />
            </div>
          </div>
        </section>
      </div>

      <FloatingButtons />
    </main>
  );
}
