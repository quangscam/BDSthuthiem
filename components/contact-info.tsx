'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react'

const contactDetails = [
  {
    icon: MapPin,
    label: 'Địa chỉ',
    content: '20 Mai Chi Tho, Phường Thủ Thiêm, TP. Thủ Đức, TP. Hồ Chí Minh',
  },
  {
    icon: Phone,
    label: 'Hotline',
    content: '0944 899 339',
    href: 'tel:0944899339',
  },
  {
    icon: Mail,
    label: 'Email',
    content: 'info@thutheimurban.vn',
    href: 'mailto:info@thutheimurban.vn',
  },
  {
    icon: Clock,
    label: 'Giờ làm việc',
    content: 'Thứ 2 - Thứ 7: 8:30 - 17:30\nChủ nhật: 9:00 - 12:00',
  },
  {
    icon: Globe,
    label: 'Website',
    content: 'www.thutheimurban.vn',
    href: 'https://www.thutheimurban.vn',
  },
]

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-sm p-6 md:p-8"
    >
      <h3 className="text-2xl font-bold text-foreground mb-8">THÔNG TIN LIÊN HỆ</h3>

      <div className="space-y-6">
        {contactDetails.map((detail, index) => {
          const Icon = detail.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0">
                <Icon className="w-6 h-6 text-accent mt-1" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">{detail.label}</h4>
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="text-muted-foreground hover:text-accent transition-colors break-all"
                  >
                    {detail.content}
                  </a>
                ) : (
                  <p className="text-muted-foreground whitespace-pre-line">{detail.content}</p>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
