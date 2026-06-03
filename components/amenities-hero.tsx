'use client'

import { motion } from 'framer-motion'

export function AmenitiesHero() {
  return (
    <div className="relative h-96 md:h-[500px] mb-12 rounded-lg overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=600&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"></div>
      </div>

      <div className="relative h-full flex flex-col justify-center items-start px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-semibold uppercase tracking-widest text-sm md:text-base mb-2">
            TIỆN ÍCH THỨ THIÊM
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-3xl">
            HỆ SINH THÁI TIỆN ÍCH ĐẲNG CẤP
          </h1>
          <p className="text-white/90 text-base md:text-lg max-w-2xl leading-relaxed">
            Thủ Thiêm được quy hoạch trở thành trung tâm mới với hệ sinh thái tiện ích đa dạng, hiện đại, đáp ứng mọi nhu cầu sống - làm việc - giải trí.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
