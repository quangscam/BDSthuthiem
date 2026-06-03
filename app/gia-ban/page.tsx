import Header from '@/components/header'
import Footer from '@/components/footer'
import { PricingHero } from '@/components/pricing-hero'
import { PricingSearch } from '@/components/pricing-search'
import { PricingProjectsGrid } from '@/components/pricing-projects-grid'
import { PricingTable } from '@/components/pricing-table'
import { PricingSidebar } from '@/components/pricing-sidebar'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <PricingHero />
        <PricingSearch />

        <div className="px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <PricingProjectsGrid />
              <PricingTable />
            </div>

            <div className="lg:col-span-1">
              <PricingSidebar />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
