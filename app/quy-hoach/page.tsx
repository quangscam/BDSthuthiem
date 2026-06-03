import Footer from '@/components/footer';
import Header from '@/components/header';
import { QuyHoachContent } from '@/components/quy-hoach-content';
import { QuyHoachHeader } from '@/components/quy-hoach-header';
import { QuyHoachSidebar } from '@/components/quy-hoach-sidebar';
import { QuyHoachTabs } from '@/components/quy-hoach-tabs';

export const metadata = {
  title: 'Quy hoạch Thủ Thiêm - Master Plan chi tiết',
  description:
    'Xem chi tiết quy hoạch tổng thể Thủ Thiêm với bản đồ, phân khu chức năng, hạ tầng giao thông và các tài liệu quy hoạch.',
};

export default function QuyHoachPage() {
  return (
    <main className="bg-[#f8f8f8]">
      <Header />
      <QuyHoachHeader />
      <QuyHoachTabs />

      <section className="px-5 pb-12">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          <QuyHoachContent />
          <QuyHoachSidebar />
        </div>
      </section>

      <Footer />
    </main>
  );
}
