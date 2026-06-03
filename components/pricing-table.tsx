'use client'

import { motion } from 'framer-motion'

interface PricingType {
  name: string
  priceRange: string
  icon: string
  areaRange: string
}

const pricingTypes: PricingType[] = [
  {
    name: 'Căn hộ',
    priceRange: '120 - 200',
    icon: '🏢',
    areaRange: '45 - 180 m²',
  },
  {
    name: 'Shophouse',
    priceRange: '250 - 400',
    icon: '🏪',
    areaRange: '80 - 300 m²',
  },
  {
    name: 'Biệt thự',
    priceRange: '300 - 600',
    icon: '🏡',
    areaRange: '200 - 500 m²',
  },
  {
    name: 'Penthouse',
    priceRange: '250 - 500',
    icon: '👑',
    areaRange: '150 - 400 m²',
  },
  {
    name: 'Đất nền',
    priceRange: '350 - 800',
    icon: '📍',
    areaRange: '200 - 500 m²',
  },
]

export function PricingTable() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="px-6 md:px-12 lg:px-24 mb-12"
    >
      <h2 className="section-title mb-8">BẢNG GIÁ THAM KHẢO THEO LOẠI HÌNH</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {pricingTypes.map((type, index) => (
          <motion.div
            key={type.name}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="text-4xl mb-4">{type.icon}</div>
            <h3 className="font-bold text-foreground mb-2">{type.name}</h3>
            <div className="text-2xl text-accent font-bold mb-2">
              {type.priceRange}
              <div className="text-xs text-muted-foreground font-normal">triệu/m²</div>
            </div>
            <p className="text-sm text-muted-foreground">Diện tích phổ biến: {type.areaRange}</p>
          </motion.div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mt-6 text-center">
        * Bảng giá chỉ mang tính chất khảo sát. Vui lòng liên hệ để nhận thông tin giá chính xác nhất.
      </p>
    </motion.div>
  )
}
