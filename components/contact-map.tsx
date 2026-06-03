'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function ContactMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-sm overflow-hidden"
    >
      <div className="relative w-full h-96 md:h-[500px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.8827633872524!2d106.71321!3d10.800621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174d9ad6f0c0001%3A0x28e9e0a5e9e0e0e!2sThu%20Thiem%20Urban%20Center!5e0!3m2!1svi!2s!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </div>

      {/* Directions Box */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="flex gap-3 p-4 bg-accent/10 border-t border-border"
      >
        <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
        <div className="flex-1">
          <p className="text-sm text-foreground">
            <span className="font-semibold">HƯỚNG DẪN ĐƯỜNG ĐI</span>
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Vị trí thuận lợi, kết nối dễ dàng đến Thủ Thiêm từ trung tâm thành phố.
          </p>
        </div>
        <a href="#" className="text-accent hover:text-accent/80 font-semibold text-sm flex-shrink-0 whitespace-nowrap">
          Xem chi tiết →
        </a>
      </motion.div>
    </motion.div>
  )
}
