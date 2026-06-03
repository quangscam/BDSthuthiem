'use client'

import { MapPin, Play } from 'lucide-react'

const nearbyAmenities = [
  { name: 'Trường Quốc tế AIS', distance: '5 phút' },
  { name: 'Bệnh viện FV', distance: '6 phút' },
  { name: 'Vincom Mega Mall', distance: '6 phút' },
  { name: 'Công viên Thủ Thiêm', distance: '3 phút' },
  { name: 'Nhà hát Giao hưởng', distance: '8 phút' },
  { name: 'Ga Metro Thủ Thiêm', distance: '5 phút' },
]

const news = [
  {
    id: 1,
    title: 'Thủ Thiêm - Trung tâm tài chính quốc tế của TP.HCM',
    date: '20/05/2024',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop'
  },
  {
    id: 2,
    title: 'Cập nhật tiến độ các dự án hạ tầng tại Thủ Thiêm',
    date: '19/05/2024',
    image: 'https://images.unsplash.com/photo-1486152032851-4e55dc3dd404?w=300&h=200&fit=crop'
  },
  {
    id: 3,
    title: 'Đông lực phát triển đô thị sáng tạo tại Thủ Thiêm',
    date: '19/05/2024',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=300&h=200&fit=crop'
  },
]

export function AmenitiesSidebar() {
  return (
    <div className="space-y-8">
      {/* Amenities by Distance */}
      <div className="bg-card rounded-lg p-6 shadow-md">
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-accent" />
          TIỆN ÍCH THEO KHOẢNG CÁCH
        </h3>
        <div className="space-y-3">
          {nearbyAmenities.map((amenity, index) => (
            <div key={index} className="flex justify-between items-center pb-3 border-b border-border last:border-0">
              <span className="text-sm text-foreground">{amenity.name}</span>
              <span className="text-sm font-semibold text-accent">{amenity.distance}</span>
            </div>
          ))}
        </div>
        <a href="#" className="text-accent text-sm font-semibold mt-4 inline-flex items-center gap-1 hover:underline">
          Xem chi tiết khoảng cách →
        </a>
      </div>

      {/* Video Showcase */}
      <div className="bg-card rounded-lg overflow-hidden shadow-md">
        <div className="relative h-64 bg-gray-800">
          <img
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&h=400&fit=crop"
            alt="Amenities Experience"
            className="w-full h-full object-cover opacity-70"
          />
          <button className="absolute inset-0 flex items-center justify-center hover:bg-black/20 transition-colors">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center hover:bg-accent/90">
              <Play className="w-8 h-8 text-accent-foreground fill-accent-foreground" />
            </div>
          </button>
        </div>
        <div className="p-6">
          <h4 className="font-bold text-foreground mb-2">TRẢI NGHIỆM THỰC TẾ TIỆN ÍCH</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Khám phá hệ tiện thể tiện ích hiện đại tại Thủ Thiêm
          </p>
          <button className="w-full border border-accent text-accent font-semibold py-2 rounded-lg hover:bg-accent/10 transition-colors">
            Xem video
          </button>
        </div>
      </div>

      {/* Related News */}
      <div className="bg-card rounded-lg p-6 shadow-md">
        <h3 className="text-lg font-bold text-foreground mb-4">TIN LIÊN QUAN</h3>
        <div className="space-y-4">
          {news.map((item) => (
            <div key={item.id} className="flex gap-3 pb-4 border-b border-border last:border-0">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground line-clamp-2 hover:text-accent cursor-pointer">
                  {item.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
