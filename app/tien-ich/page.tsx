'use client';

import { useState } from 'react';
import { AmenitiesFilter } from '@/components/amenities-filter';
import { AmenitiesGrid } from '@/components/amenities-grid';
import { AmenitiesHero } from '@/components/amenities-hero';
import { AmenitiesInfoSection } from '@/components/amenities-info-section';
import { AmenitiesSidebar } from '@/components/amenities-sidebar';
import Footer from '@/components/footer';
import Header from '@/components/header';

export default function AmenitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header variant="light" />

      <main className="pt-[74px]">
        <AmenitiesHero />
        <AmenitiesFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <section className="px-5 pb-10">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
            <div>
              <div className="mb-5">
                <h2 className="text-[22px] font-black uppercase text-[#151515]">
                  Tiện ích nổi bật
                </h2>
                <div className="mt-2 h-0.5 w-14 bg-[#c9972d]" />
              </div>
              <AmenitiesGrid activeCategory={activeCategory} />
              <div className="mt-6 text-center">
                <button className="h-11 min-w-[230px] rounded-md border border-[#c9972d] px-8 text-[14px] font-semibold text-[#9a6e16]">
                  Xem tất cả tiện ích
                </button>
              </div>
            </div>

            <AmenitiesSidebar />
          </div>

          <div className="mx-auto mt-8 max-w-[1400px]">
            <AmenitiesInfoSection />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
