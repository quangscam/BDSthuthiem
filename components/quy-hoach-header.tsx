'use client'

import Image from 'next/image'
import Link from 'next/link'

export function QuyHoachHeader() {
  return (
    <div className="relative w-full h-96 bg-cover bg-center">
      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zd6cdzJCYPOMxZgKUYKHQBiHy5i1Mc.png"
        alt="Thủ Thiêm Master Plan"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 flex flex-col justify-between p-8">
        <div>
          <div className="text-white text-sm mb-4">
            <Link href="/" className="hover:text-accent">Trang chủ</Link>
            <span className="mx-2">{'>'}</span>
            <span className="text-accent">Quy hoạch Thủ Thiêm</span>
          </div>
        </div>
        <div>
          <h1 className="text-5xl font-bold text-white mb-4">QUY HOẠCH THỨ THIÊM</h1>
          <p className="text-white text-lg max-w-2xl">
            Định hướng phát triển Thủ Thiêm trở thành trung tâm tài chính – thương mại – dịch vụ quốc tế của TP. Hồ Chí Minh, sánh ngang tầm khu vực và thế giới.
          </p>
        </div>
      </div>
    </div>
  )
}
