'use client';

import { motion } from 'framer-motion';
import {
  MessageSquare,
  Shield,
  Users,
  TrendingUp,
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Quy hoạch độc đáo',
    description: 'Hạ tầng hiện đại, tiêu chuẩn quốc tế',
  },
  {
    icon: Shield,
    title: 'Vị trí chiến lược',
    description: 'Kết nối trung tâm, giao thông thuận tiện',
  },
  {
    icon: Users,
    title: 'Tiện ích đẳng cấp',
    description: 'Hệ sinh thái sống - làm việc - giải trí',
  },
  {
    icon: TrendingUp,
    title: 'Tiềm năng đầu tư',
    description: 'Gia tăng giá trị theo thời gian',
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-block p-4 bg-accent/10 rounded-lg mb-4">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
