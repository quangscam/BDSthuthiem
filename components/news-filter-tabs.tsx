'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'market', label: 'Thị trường' },
  { id: 'planning', label: 'Quy hoạch' },
  { id: 'project', label: 'Dự án' },
  { id: 'event', label: 'Sự kiện' },
  { id: 'policy', label: 'Chính sách' },
  { id: 'infrastructure', label: 'Hạ tầng' },
  { id: 'lifestyle', label: 'Phong cách sống' },
]

interface NewsFilterTabsProps {
  onCategoryChange?: (category: string) => void
  onSearch?: (query: string) => void
}

export default function NewsFilterTabs({ onCategoryChange, onSearch }: NewsFilterTabsProps) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId)
    onCategoryChange?.(categoryId)
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    onSearch?.(query)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white shadow-md rounded-lg p-6 mb-8"
    >
      <div className="flex flex-wrap gap-3 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
              activeCategory === category.id
                ? 'bg-accent text-accent-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <input
          type="text"
          placeholder="Tìm kiếm tin tức..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full px-4 py-3 pl-12 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      </div>
    </motion.div>
  )
}
