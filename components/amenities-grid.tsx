'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const amenities = [
  {
    id: 1,
    title: 'GIÁO DỤC QUỐC TẾ',
    description: 'Hệ thống giáo dục quốc tế và cơ sở giáo dục chất lượng cao.',
    category: 'education',
    image: 'https://images.unsplash.com/photo-1427504494785-cdaa41d4d126?w=500&h=400&fit=crop'
  },
  {
    id: 2,
    title: 'Y TẾ CHẤT LƯỢNG CAO',
    description: 'Bệnh viện quốc tế, phòng khám hiện đại, dịch vụ chăm sóc sức khỏe toàn diện.',
    category: 'health',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=400&fit=crop'
  },
  {
    id: 3,
    title: 'TRUNG TÂM MUA SẮM',
    description: 'Các trung tâm mua sắm hiện đại, siêu thị, đập ưng mọi nhu cầu mua sắm.',
    category: 'shopping',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=400&fit=crop'
  },
  {
    id: 4,
    title: 'GIẢI TRÍ ĐA DẠNG',
    description: 'Nhà hát, quán cà phê, phố cổ được sang lối sống, phố đi bộ vui chơi.',
    category: 'entertainment',
    image: 'https://images.unsplash.com/photo-1533609577275-8e9e0bd23d0a?w=500&h=400&fit=crop'
  },
  {
    id: 5,
    title: 'CÔNG VIÊN & KHÔNG GIAN XANH',
    description: 'Hệ thống công viên với hồ, nhiều cây cối, khu vui chơi, không gian xanh rộng lớn.',
    category: 'parks',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&h=400&fit=crop'
  },
  {
    id: 6,
    title: 'GIAO THÔNG KẾT NỐI',
    description: 'Kết nối thuận tiện với các quận trung tâm qua cầu Thủ Thiêm 1, 2, 3, 4 và nhân Thủ Thiêm.',
    category: 'transport',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=400&fit=crop'
  },
  {
    id: 7,
    title: 'THỂ THAO & SỨC KHỎE',
    description: 'Trung tâm thể thao, sân thượng bộ, hộ bơi vói các tiện ích hỗ trợ sức khỏe.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=400&fit=crop'
  },
  {
    id: 8,
    title: 'DỊCH VỤ ĐẲNG CẤP',
    description: 'Dịch vụ đẳng cấp, vận phòng, khách sạn 5 sao, dịch vụ chuyên nghiệp, tiện nghi.',
    category: 'services',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=400&fit=crop'
  },
]

interface AmenitiesGridProps {
  activeCategory: string
}

export function AmenitiesGrid({ activeCategory }: AmenitiesGridProps) {
  const filteredAmenities = activeCategory === 'all' 
    ? amenities 
    : amenities.filter(a => a.category === activeCategory)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {filteredAmenities.map((amenity, index) => (
        <motion.div
          key={amenity.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          viewport={{ once: true }}
          className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-card"
        >
          <div className="relative h-48 overflow-hidden bg-gray-200">
            <img
              src={amenity.image}
              alt={amenity.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-4">
            <h3 className="font-bold text-primary text-sm mb-2">{amenity.title}</h3>
            <p className="text-muted-foreground text-sm">{amenity.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
