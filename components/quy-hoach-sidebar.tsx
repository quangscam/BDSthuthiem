'use client'

import Image from 'next/image'
import { Download, ArrowRight } from 'lucide-react'

export function QuyHoachSidebar() {
  const documents = [
    {
      title: 'Độ dài quy hoạch chung',
      size: '23.6 MB',
      icon: 'pdf'
    },
    {
      title: 'Bản đồ ưu quy hoạch sử dụng đất',
      size: '18.4 MB',
      icon: 'pdf'
    },
    {
      title: 'Quy hoạch giao thông',
      size: '15.7 MB',
      icon: 'pdf'
    },
    {
      title: 'Quy hoạch hạ tầng kỹ thuật',
      size: '22.1 MB',
      icon: 'pdf'
    },
  ]

  const news = [
    {
      title: 'Thủ Thiêm - Trung tâm tài chính quốc tế mới của TPHCM',
      date: '20/05/2024',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VyXcSqTF0K2QplpcVRJ21yB8itE8vC.png'
    },
    {
      title: 'Cập nhật tiến độ các dự án hạ tầng tại Thủ Thiêm',
      date: '18/05/2024',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VyXcSqTF0K2QplpcVRJ21yB8itE8vC.png'
    },
    {
      title: 'Dòng luận phát triển đô thị sáng tạo tại Thủ Thiêm',
      date: '10/05/2024',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VyXcSqTF0K2QplpcVRJ21yB8itE8vC.png'
    },
  ]

  return (
    <div className="space-y-6">
      {/* Documents Section */}
      <div>
        <h3 className="section-title mb-4">TÀI LIỆU QUY HOẠCH</h3>
        <div className="space-y-3">
          {documents.map((doc, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between p-4 bg-white border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{doc.title}</p>
                <p className="text-xs text-foreground/60 mt-1">PDF - {doc.size}</p>
              </div>
              <Download className="w-5 h-5 text-accent flex-shrink-0 ml-3" />
            </div>
          ))}
        </div>
      </div>

      {/* Consultant Section */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-white">
        <h3 className="font-bold text-lg mb-4">TƯ VẤN CHỈ TIẾT QUY HOẠCH</h3>
        <p className="text-sm mb-4 opacity-90">
          Nhận thông tin chi tiết và tư vấn chuyên sâu từ chuyên viên quy hoạch.
        </p>
        <div className="flex gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 flex-shrink-0" />
          <button className="px-4 py-2 bg-accent text-primary font-semibold rounded hover:bg-accent/90 transition-colors">
            Liên hệ ngay
          </button>
        </div>
      </div>

      {/* News Section */}
      <div>
        <h3 className="section-title mb-4">TIN LIÊN QUAN</h3>
        <div className="space-y-4">
          {news.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-3 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="relative w-20 h-20 flex-shrink-0 rounded overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-2">
                  {item.title}
                </p>
                <p className="text-xs text-foreground/60 mt-1">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 px-4 py-3 border border-accent text-accent font-semibold rounded hover:bg-accent/10 transition-colors flex items-center justify-center gap-2">
          Xem tất cả tin tức
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
