'use client'

import { useState } from 'react'
import NewsHero from '@/components/news-hero'
import NewsFilterTabs from '@/components/news-filter-tabs'
import NewsGridList from '@/components/news-grid-list'
import NewsSidebar from '@/components/news-sidebar'
import NewsPagination from '@/components/news-pagination'
import Header from '@/components/header'
import Footer from '@/components/footer'

export default function NewsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [activeCategory, setActiveCategory] = useState('all')

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="bg-background min-h-screen">
      <Header />
      
      <NewsHero />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <NewsFilterTabs onCategoryChange={handleCategoryChange} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <NewsGridList />
            <NewsPagination
              currentPage={currentPage}
              totalPages={10}
              onPageChange={handlePageChange}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <NewsSidebar />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
