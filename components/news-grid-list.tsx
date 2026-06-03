'use client'

import { motion } from 'framer-motion'
import { Eye, Calendar } from 'lucide-react'
import Link from 'next/link'

interface NewsItem {
  id: string
  title: string
  description: string
  category: string
  categoryLabel: string
  image: string
  date: string
  views: number
}

const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'Câu Thủ Thiêm 4 chính thức được chấp thuận chủ trương đầu tư',
    description:
      'UBND TP.HCM đã chấp thuận chủ trương đầu tư câu Thủ Thiêm 4, kết nối Thủ Thiêm với Quận 7, góp phần hoàn thiện hạ tầng giao thông.',
    category: 'QUY HOẠCH',
    categoryLabel: 'planning',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=300&fit=crop',
    date: '15/05/2024',
    views: 1256,
  },
  {
    id: '2',
    title: 'Thị trường bất động sản Thủ Thiêm quý II/2024: Nguồn cung tăng mạnh',
    description:
      'Báo cáo mới nhất cho thấy nguồn cung căn hộ và văn phòng tại Thủ Thiêm tăng 15% so với quý trước với thanh khoản tích cực.',
    category: 'THỊ TRƯỜNG',
    categoryLabel: 'market',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=500&h=300&fit=crop',
    date: '10/05/2024',
    views: 987,
  },
  {
    id: '3',
    title: 'Metropole Thủ Thiêm ra mắt phân khu mới The Galleria Residences',
    description:
      'SonKim Land chính thức giới thiệu phân khu The Galleria Residences với thiết kế đẳng cấp và tầm nhìn trực diện sông Sài Gòn.',
    category: 'DỰ ÁN',
    categoryLabel: 'project',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=300&fit=crop',
    date: '05/05/2024',
    views: 1102,
  },
]

export default function NewsGridList() {
  return (
    <div className="space-y-6">
      {newsItems.map((item, index) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          className="flex gap-6 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex-shrink-0 w-64 h-48">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="inline-block mb-3">
                <span className="text-accent text-sm font-semibold tracking-wider">
                  {item.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground mb-4 line-clamp-2">
                {item.description}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{item.views.toLocaleString()} lượt xem</span>
                </div>
              </div>
              <Link
                href="#"
                className="text-accent font-medium hover:text-accent/80 transition-colors"
              >
                Đọc thêm →
              </Link>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
