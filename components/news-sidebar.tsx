'use client'

import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { useState } from 'react'

interface FeaturedNews {
  id: string
  title: string
  image: string
  date: string
}

const featuredNews: FeaturedNews[] = [
  {
    id: '1',
    title: 'Quy hoạch Thủ Thiêm trở thành trung tâm tài chính quốc tế',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=150&fit=crop',
    date: '20/04/2024',
  },
  {
    id: '2',
    title: 'Tuyến Metro số 2 kết nối Thủ Thiêm – Bến Thành đạt 85% tiến độ',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=200&h=150&fit=crop',
    date: '16/04/2024',
  },
  {
    id: '3',
    title: 'Loạt dự án hạ tầng tỷ đô thúc đẩy giá trị bất động sản',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=200&h=150&fit=crop',
    date: '12/04/2024',
  },
  {
    id: '4',
    title: 'Thủ Thiêm thu hút hơn 1,5 tỷ USD vốn đầu tư trong năm 2023',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=150&fit=crop',
    date: '05/04/2024',
  },
]

const tags = [
  'Quy hoạch', 'Thị trường', 'Dự án',
  'Hạ tầng', 'Chính sách', 'Đầu tư',
  'Câu Thủ Thiêm', 'Metro', 'Tiện ích',
  'Sự kiện',
]

export default function NewsSidebar() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setEmail('')
  }

  return (
    <div className="space-y-6">
      {/* Featured News */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-lg shadow-sm overflow-hidden"
      >
        <div className="bg-muted p-4 border-b border-border">
          <h3 className="font-bold text-foreground text-lg">TIN NỀN BẬT</h3>
        </div>
        <div className="p-4 space-y-4">
          {featuredNews.map((item, index) => (
            <motion.a
              key={item.id}
              href="#"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-3 hover:opacity-80 transition-opacity"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-2">
                  {item.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="bg-primary text-primary-foreground rounded-lg p-6"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          <Mail className="w-5 h-5" />
          ĐĂNG KỲ NHẬN TIN
        </h3>
        <p className="text-sm mb-4 opacity-90">
          Nhận thông tin mới nhất về thị trường, dự án và chính sách tại Thủ Thiêm.
        </p>
        <form onSubmit={handleSubscribe} className="space-y-3">
          <input
            type="email"
            placeholder="Nhập email của bạn..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 rounded text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="w-full bg-accent text-accent-foreground font-medium py-2 rounded hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
          >
            <span>Đăng ký ngay</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </motion.div>

      {/* Tags */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="bg-white rounded-lg shadow-sm p-6"
      >
        <h3 className="font-bold text-foreground text-lg mb-4">TAGS</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <motion.a
              key={tag}
              href="#"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="px-3 py-1 bg-muted text-foreground text-sm rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              #{tag}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
