import { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'
import FloatingButtons from '@/components/floating-buttons'
import ContactHero from '@/components/contact-hero'
import ContactInfo from '@/components/contact-info'
import ContactForm from '@/components/contact-form'
import ContactMap from '@/components/contact-map'
import ContactAppointment from '@/components/contact-appointment'

export const metadata: Metadata = {
  title: 'Liên Hệ - Thủ Thiêm Urban Center',
  description: 'Liên hệ với Thủ Thiêm Urban Center để được tư vấn về dự án, quy hoạch, và cơ hội đầu tư tại Thủ Thiêm.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <ContactHero />

      {/* Main Content */}
      <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-12 text-sm">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Trang chủ
            </a>
            <span className="text-muted-foreground">›</span>
            <span className="text-foreground font-medium">Liên hệ</span>
          </div>

          {/* Contact Info and Map Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div>
              <ContactInfo />
            </div>
            <div className="lg:col-span-2">
              <ContactMap />
            </div>
          </div>

          {/* Form and Additional Info Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div>
              <ContactAppointment />
            </div>
          </div>
        </div>
      </section>

      {/* Floating Buttons */}
      <FloatingButtons />

      {/* Footer */}
      <Footer />
    </main>
  )
}
