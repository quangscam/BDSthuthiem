'use client'

import { motion } from 'framer-motion'

export default function NewsHero() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative w-full h-96 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=500&fit=crop")'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
      <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white"
        >
          <div className="text-sm md:text-base mb-4 flex items-center gap-2">
            <span className="text-accent">Trang chủ</span>
            <span>&gt;</span>
            <span>Tin cập nhật</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">TIN CẬP NHẬT</h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-2xl">
            Cập nhật nhanh chóng và chính xác những thông tin mới nhất về thị trường, quy hoạch, dự án và sự kiện tại Thủ Thiêm.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
