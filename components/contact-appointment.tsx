'use client'

import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'

export default function ContactAppointment() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-sm p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <Calendar className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-foreground mb-2">ĐẶT LỊCH TƯ VẤN TRỰC TIẾP</h3>
          <p className="text-muted-foreground mb-4">
            Đặt lịch hẹn với chuyên viên để được tư vấn chi tiết và đủ đầy tại Thủ Thiêm.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold transition-colors"
          >
            Đặt lịch ngay
            <Calendar className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}
