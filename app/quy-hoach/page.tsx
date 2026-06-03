import { QuyHoachHeader } from '@/components/quy-hoach-header'
import { QuyHoachTabs } from '@/components/quy-hoach-tabs'
import { QuyHoachContent } from '@/components/quy-hoach-content'
import { QuyHoachSidebar } from '@/components/quy-hoach-sidebar'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata = {
  title: 'Quy Hoạch Thủ Thiêm - Master Plan Chi Tiết',
  description: 'Xem chi tiết quy hoạch tổng thể Thủ Thiêm với bản đồ, phân khu chức năng, hạ tầng giao thông và các tài liệu quy hoạch.',
}

export default function QuyHoachPage() {
  return (
    <main className="bg-background">
      <Header />
      <QuyHoachHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <QuyHoachTabs />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <QuyHoachContent />
          </div>
          <div className="lg:col-span-1">
            <QuyHoachSidebar />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
