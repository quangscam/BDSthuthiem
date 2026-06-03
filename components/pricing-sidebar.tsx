'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

interface FeaturedProject {
  id: number
  name: string
  location: string
  price: number
  image: string
}

const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    name: 'The River Thủ Thiêm',
    location: 'Khu 3, Thủ Thiêm',
    price: 120,
    image: 'https://images.unsplash.com/photo-1545731173-98ad3bacc2ac?w=150&h=100&fit=crop',
  },
  {
    id: 2,
    name: 'Metropole Thủ Thiêm',
    location: 'Khu 1, Thủ Thiêm',
    price: 180,
    image: 'https://images.unsplash.com/photo-1486718448742-163732cd3d3e?w=150&h=100&fit=crop',
  },
  {
    id: 3,
    name: 'Empire City',
    location: 'Khu 2B, Thủ Thiêm',
    price: 150,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=150&h=100&fit=crop',
  },
  {
    id: 4,
    name: 'Zeit River Thủ Thiêm',
    location: 'Khu 3, Thủ Thiêm',
    price: 130,
    image: 'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?w=150&h=100&fit=crop',
  },
  {
    id: 5,
    name: "D'Edge Thủ Thiêm",
    location: 'Khu 2B, Thủ Thiêm',
    price: 160,
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=150&h=100&fit=crop',
  },
]

export function PricingSidebar() {
  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      {/* Featured Projects */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-primary/80 px-6 py-4">
          <h3 className="font-bold text-white text-lg">DỰ ÁN BẢN CHẠY</h3>
        </div>

        <div className="p-6 space-y-4">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm">{project.name}</p>
                <p className="text-xs text-muted-foreground">{project.location}</p>
                <p className="text-accent font-bold mt-1">Giá từ {project.price} triệu/m²</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Market Overview */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="bg-white rounded-lg shadow-lg p-6"
      >
        <h3 className="font-bold text-foreground text-lg mb-4 flex items-center gap-2">
          <span className="text-2xl">📊</span>
          TỔNG QUAN THỊ TRƯỜNG
        </h3>

        <div className="space-y-4">
          <div className="text-center pb-4 border-b border-border">
            <p className="text-muted-foreground text-sm">Mức giá trung bình</p>
            <p className="text-3xl font-bold text-accent">120 - 200</p>
            <p className="text-xs text-muted-foreground">triệu/m²</p>
          </div>

          <div className="text-center pb-4 border-b border-border">
            <p className="text-muted-foreground text-sm">So với năm trước</p>
            <p className="text-2xl font-bold text-green-500">+15%</p>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground text-sm">Giao dịch thành công</p>
            <p className="text-2xl font-bold text-foreground">8.500+</p>
          </div>
        </div>
      </motion.div>

      {/* Consultation */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-accent to-accent/80 rounded-lg shadow-lg p-6 text-accent-foreground"
      >
        <h3 className="font-bold text-lg mb-2">NHẬN THÔNG TIN & BÁO GIÁ</h3>
        <p className="text-sm opacity-90 mb-4">
          Để lại thông tin, chuyên viên của chúng tôi sẽ tư vấn chi tiết từ vận chí tôi.
        </p>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Họ và tên"
            className="w-full px-4 py-2 rounded bg-white/20 text-accent-foreground placeholder:text-white/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <input
            type="email"
            placeholder="Số điện thoại"
            className="w-full px-4 py-2 rounded bg-white/20 text-accent-foreground placeholder:text-white/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>

        <div className="flex gap-3 mt-4">
          <button className="flex-1 bg-white text-accent py-2 rounded font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
            <MessageCircle size={18} />
            Zalo
          </button>
          <button className="flex-1 bg-white/20 border border-white/30 text-accent-foreground py-2 rounded font-semibold hover:bg-white/30 transition-colors flex items-center justify-center gap-2">
            <Phone size={18} />
            Gọi
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
