'use client'

import Image from 'next/image'
import { Building2, Users, MapPin, Landmark, Leaf, Network } from 'lucide-react'

export function QuyHoachContent() {
  const stats = [
    { icon: Building2, value: '657 ha', label: 'Tổng diện tích' },
    { icon: Landmark, value: '6', label: 'Phân khu chức năng' },
    { icon: Users, value: '200,000+', label: 'Dân số dự kiến' },
    { icon: MapPin, value: '10+ km', label: 'Đường giao thông chính' },
    { icon: Landmark, value: '14', label: 'Cầu kết nối' },
    { icon: Building2, value: '1.8 tỷ USD', label: 'Tổng vốn đầu tư tu tăng' },
  ]

  const visions = [
    {
      icon: Landmark,
      title: 'Trung tâm tài chính quốc tế',
      description: 'Thế là cầu cấp cho chính, ngân hàng và đoàn thể pháp lý của quốc tế.'
    },
    {
      icon: Building2,
      title: 'Độ thông minh',
      description: 'Ứng dụng công nghệ hiện đại nâng cao chất lượng sống và quản lý đô thị.'
    },
    {
      icon: Leaf,
      title: 'Không gian xanh bền vững',
      description: 'Phát triển bền vững với hài hòa thiên nhiên, bền vững.'
    },
    {
      icon: Network,
      title: 'Kết nối đa trung tâm',
      description: 'Kết nối trung tâm với các khu vực khác trong thành phố và vùng kinh tế.'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <h2 className="section-title mb-4">TỔNG QUAN QUY HOẠCH THỨ THIÊM</h2>
          <p className="text-foreground/70 mb-6">
            Khu đô thị mới Thủ Thiêm có diện tích 657 ha, được quy hoạch bài bản theo mô hình đô thị hiện đại, thông minh, bền vững và môi trường.
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div key={idx} className="text-center">
                  <Icon className="w-8 h-8 mx-auto mb-2 text-accent" />
                  <div className="text-xl font-bold text-accent">{stat.value}</div>
                  <div className="text-xs text-foreground/60">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Map Section */}
        <div className="lg:col-span-2">
          <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zd6cdzJCYPOMxZgKUYKHQBiHy5i1Mc.png"
              alt="Master Plan Map"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Development Vision */}
      <div>
        <h2 className="section-title mb-8">ĐỊNH HƯỚNG PHÁT TRIỂN</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visions.map((vision, idx) => {
            const Icon = vision.icon
            return (
              <div
                key={idx}
                className="p-6 bg-white rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <Icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{vision.title}</h3>
                <p className="text-sm text-foreground/60">{vision.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
