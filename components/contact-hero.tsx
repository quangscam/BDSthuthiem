'use client'

import { motion } from 'framer-motion'
import { Headphones, CheckCircle, Clock, Heart } from 'lucide-react'

const services = [
  {
    icon: Headphones,
    title: 'Tư vấn chuyên nghiệp',
    description: 'Đội ngũ chuyên viên am hiểu thị trường',
  },
  {
    icon: CheckCircle,
    title: 'Thông tin chính xác',
    description: 'Cung cấp thông tin minh bạch, đầy đủ và cập nhật',
  },
  {
    icon: Clock,
    title: 'Hỗ trợ nhanh chóng',
    description: 'Phản hồi nhanh mọi yêu cầu của khách hàng',
  },
  {
    icon: Heart,
    title: 'Dòng hành tấn tâm',
    description: 'Luôn đồng hành cùng bạn trong suốt quá trình',
  },
]

export default function ContactHero() {
  return (
    <div className="relative bg-gradient-to-b from-primary/80 to-primary min-h-[500px] flex items-end overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop)',
        }}
      />

      <div className="relative z-10 w-full">
        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-6 md:px-12 lg:px-20 pt-20 pb-12 max-w-7xl mx-auto w-full"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4 text-balance">
            LIÊN HỆ VỚI CHÚNG TÔI
          </h1>
          <p className="text-base md:text-lg text-primary-foreground/90 max-w-2xl">
            Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn
            về quy hoạch, dự án và cơ hội đầu tư tại Thủ Thiêm.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 md:px-12 lg:px-20 pb-12 max-w-7xl mx-auto w-full"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex flex-col items-start gap-2 text-primary-foreground"
              >
                <Icon className="w-8 h-8 text-accent" />
                <h3 className="font-semibold text-sm md:text-base">{service.title}</h3>
                <p className="text-xs md:text-sm opacity-80">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
