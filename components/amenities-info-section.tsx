'use client'

import { motion } from 'framer-motion'
import { Users, Building2, Leaf, ChevronRight } from 'lucide-react'

const infoBoxes = [
  {
    icon: Users,
    title: 'Quy hoạch động bộ',
    subtitle: 'Tiện ích hiện đại',
    description: 'Thị trường được quy hoạch toàn diện, từng tiện ích được thiết kế kỹ lưỡng.'
  },
  {
    icon: Building2,
    title: 'Kết nối thuận tiện',
    subtitle: 'Đa dạng trải nghiệm',
    description: 'Các tiện ích kết nối liền mạch nhau, tạo nên trải nghiệm sống tuyệt vời.'
  },
  {
    icon: Leaf,
    title: 'Nâng tầm chất lượng sống',
    subtitle: 'Giá trị bền vững',
    description: 'Giá trị bền vững với mục tiêu phát triển xanh, lành mạnh cho cộng đồng.'
  },
]

const ctaSection = {
  title: 'Nhận tư vấn chi tiết về tiện ích',
  subtitle: 'Đội ngũ chuyên viên sẵn sàng hỗ trợ bạn',
  icon: Users,
}

export function AmenitiesInfoSection() {
  return (
    <div className="space-y-12">
      {/* Info Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {infoBoxes.map((box, index) => {
          const Icon = box.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-primary/10 border-l-4 border-accent p-6 rounded-lg hover:shadow-md transition-shadow"
            >
              <Icon className="w-8 h-8 text-accent mb-3" />
              <h4 className="font-bold text-foreground mb-1">{box.title}</h4>
              <p className="text-xs text-accent font-semibold mb-2">{box.subtitle}</p>
              <p className="text-sm text-muted-foreground">{box.description}</p>
            </motion.div>
          )
        })}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-accent to-accent/80 rounded-lg p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-accent-foreground mb-2">
              {ctaSection.title}
            </h3>
            <p className="text-accent-foreground/90">{ctaSection.subtitle}</p>
          </div>
          <div></div>
          <div className="flex items-center justify-end md:justify-start">
            <button className="bg-white text-accent font-bold py-3 px-8 rounded-lg hover:shadow-lg transition-all inline-flex items-center gap-2">
              <span>Liên hệ ngay</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
