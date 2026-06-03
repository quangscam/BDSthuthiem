'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { AmenitiesHero } from '@/components/amenities-hero'
import { AmenitiesFilter } from '@/components/amenities-filter'
import { AmenitiesGrid } from '@/components/amenities-grid'
import { AmenitiesSidebar } from '@/components/amenities-sidebar'
import { AmenitiesInfoSection } from '@/components/amenities-info-section'

export default function AmenitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <div className="container mx-auto px-4 md:px-8 py-8">
          <AmenitiesHero />
        </div>

        {/* Category Filter */}
        <div className="container mx-auto px-4 md:px-8">
          <AmenitiesFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        </div>

        {/* Main Content with Sidebar */}
        <div className="container mx-auto px-4 md:px-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Featured Amenities Grid */}
              <div className="mb-8">
                <h2 className="section-title">TIỆN ÍCH NỘI BẬT</h2>
                <AmenitiesGrid activeCategory={activeCategory} />
              </div>

              {/* View All Button */}
              <div className="text-center mb-12">
                <button className="luxury-button-secondary">
                  Xem tất cả tiện ích
                </button>
              </div>

              {/* Info Section */}
              <AmenitiesInfoSection />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <AmenitiesSidebar />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
