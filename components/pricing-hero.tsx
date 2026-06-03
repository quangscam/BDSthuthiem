'use client'

import { motion } from 'framer-motion'

export function PricingHero() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full h-[400px] bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(15, 61, 102, 0.7), rgba(15, 61, 102, 0.5)), url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&h=400&fit=crop')`,
        backgroundSize: 'cover',
      }}
    >
      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 text-white/80 text-sm md:text-base mb-4">
            <a href="/" className="hover:text-accent transition-colors">Trang chủ</a>
            <span>&gt;</span>
            <span className="text-accent">Giá bán</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-2xl"
        >
          GIÁ BẢN THỨ THIÊM
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg text-white/90 max-w-2xl leading-relaxed"
        >
          Cập nhật bảng giá bán mới nhất của các dự án bất động sản tại Thủ Thiêm. Thông tin minh bạch – Giá tốt – Pháp lý rõ ràng.
        </motion.p>
      </div>
    </motion.div>
  )
}
