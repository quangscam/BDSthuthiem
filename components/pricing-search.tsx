'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'

export function PricingSearch() {
  const [filters, setFilters] = useState({
    location: '',
    area: '',
    price: '',
    unitType: '',
  })

  const propertyTypes = [
    { id: 'all', label: 'Tất cả', icon: '🏢' },
    { id: 'apartment', label: 'Căn hộ', icon: '🏠' },
    { id: 'shophouse', label: 'Shophouse', icon: '🏪' },
    { id: 'villa', label: 'Biệt thự', icon: '🏡' },
    { id: 'townhouse', label: 'Nhà phố', icon: '🏘️' },
    { id: 'penthouse', label: 'Penthouse', icon: '👑' },
    { id: 'land', label: 'Đất nền', icon: '📍' },
  ]

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-lg shadow-lg p-6 md:p-8 mx-6 md:mx-12 lg:mx-24 -mt-16 relative z-10 mb-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div>
          <label className="block text-sm text-muted-foreground mb-2">Loại bất động sản</label>
          <select
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">Chọn loại</option>
            <option value="apartment">Căn hộ</option>
            <option value="shophouse">Shophouse</option>
            <option value="villa">Biệt thự</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-2">Khu vực</label>
          <select
            value={filters.area}
            onChange={(e) => setFilters({ ...filters, area: e.target.value })}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">Chọn khu vực</option>
            <option value="khu1">Khu 1</option>
            <option value="khu2">Khu 2</option>
            <option value="khu3">Khu 3</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-2">Mức giá</label>
          <select
            value={filters.price}
            onChange={(e) => setFilters({ ...filters, price: e.target.value })}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">Chọn mức giá</option>
            <option value="low">Dưới 2 tỷ</option>
            <option value="mid">2-5 tỷ</option>
            <option value="high">Trên 5 tỷ</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-muted-foreground mb-2">Diện tích</label>
          <select
            value={filters.unitType}
            onChange={(e) => setFilters({ ...filters, unitType: e.target.value })}
            className="w-full px-4 py-3 border border-border rounded-lg bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">Chọn diện tích</option>
            <option value="small">Dưới 50m²</option>
            <option value="medium">50-100m²</option>
            <option value="large">Trên 100m²</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button className="luxury-button-primary flex items-center gap-2">
          <Search size={20} />
          Tìm kiếm
        </button>

        <div className="text-right">
          <p className="text-sm text-muted-foreground">Sắp xếp theo:</p>
          <select className="text-sm text-accent font-medium border-b border-accent bg-transparent">
            <option>Mới nhất</option>
            <option>Giá cao nhất</option>
            <option>Giá thấp nhất</option>
          </select>
        </div>
      </div>

      {/* Property Type Filter Tabs */}
      <div className="flex gap-3 mt-6 overflow-x-auto pb-2">
        {propertyTypes.map((type) => (
          <button
            key={type.id}
            className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
              type.id === 'all'
                ? 'bg-accent text-accent-foreground'
                : 'bg-muted text-foreground hover:bg-accent/10'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>
    </motion.div>
  )
}
