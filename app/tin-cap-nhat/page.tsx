'use client';

import { useState } from 'react';
import FloatingButtons from '@/components/floating-buttons';
import Footer from '@/components/footer';
import Header from '@/components/header';
import NewsFilterTabs from '@/components/news-filter-tabs';
import NewsGridList from '@/components/news-grid-list';
import NewsHero from '@/components/news-hero';
import NewsPageSidebar from '@/components/news-page-sidebar';
import NewsPagination from '@/components/news-pagination';

export default function NewsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-[#f8f8f8]">
      <Header variant="light" />

      <div className="pt-[74px]">
        <NewsHero />
        <NewsFilterTabs onCategoryChange={() => setCurrentPage(1)} />

        <section className="px-5 pb-12">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <NewsGridList />
              <NewsPagination
                currentPage={currentPage}
                totalPages={10}
                onPageChange={handlePageChange}
              />
            </div>
            <NewsPageSidebar />
          </div>
        </section>
      </div>

      <Footer />
      <FloatingButtons />
    </main>
  );
}
