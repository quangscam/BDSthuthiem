import { Download, FileText } from 'lucide-react';

const documents = [
  { title: 'Đồ án quy hoạch chung', size: '25.6 MB' },
  { title: 'Bản đồ quy hoạch sử dụng đất', size: '18.4 MB' },
  { title: 'Quy hoạch giao thông', size: '15.7 MB' },
  { title: 'Quy hoạch hạ tầng kỹ thuật', size: '22.1 MB' },
];

const news = [
  {
    title: 'Thủ Thiêm - Trung tâm tài chính quốc tế mới của TP.HCM',
    date: '20/05/2024',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=220&h=150&fit=crop',
  },
  {
    title: 'Cập nhật tiến độ các dự án hạ tầng tại Thủ Thiêm',
    date: '15/05/2024',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=220&h=150&fit=crop',
  },
  {
    title: 'Động lực phát triển đô thị sáng tạo tại Thủ Thiêm',
    date: '10/05/2024',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=220&h=150&fit=crop',
  },
];

export function QuyHoachSidebar() {
  return (
    <aside className="space-y-6">
      <section className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
        <h2 className="mb-4 text-[18px] font-black uppercase text-[#151515]">
          Tải tài liệu quy hoạch
        </h2>
        <div className="space-y-4">
          {documents.map((doc) => (
            <button key={doc.title} className="flex w-full items-center gap-3 text-left">
              <FileText className="h-7 w-7 shrink-0 stroke-[1.5] text-[#b48925]" />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold text-[#202020]">{doc.title}</span>
                <span className="mt-1 block text-[12px] text-[#777]">PDF - {doc.size}</span>
              </span>
              <Download className="h-5 w-5 shrink-0 text-[#b48925]" />
            </button>
          ))}
        </div>
      </section>

      <section className="relative min-h-[126px] overflow-hidden rounded-md bg-[#102232] p-5 text-white shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
        <div className="relative z-10 max-w-[210px]">
          <h2 className="text-[17px] font-black uppercase leading-6">
            Tư vấn chi tiết quy hoạch
          </h2>
          <p className="mt-2 text-[12.5px] leading-5 text-white/82">
            Nhận thông tin chi tiết và tư vấn chuyên sâu từ chuyên viên quy hoạch.
          </p>
          <a
            href="/lien-he"
            className="mt-3 inline-flex h-9 items-center rounded bg-[#c9972d] px-5 text-[13px] font-bold text-white"
          >
            Liên hệ ngay
          </a>
        </div>
        <img
          src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=260&h=220&fit=crop&crop=faces"
          alt="Tư vấn quy hoạch"
          className="absolute bottom-0 right-0 h-full w-[150px] object-cover opacity-95"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#102232_0%,rgba(16,34,50,0.96)_48%,rgba(16,34,50,0.18)_100%)]" />
      </section>

      <section className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
        <h2 className="mb-4 text-[18px] font-black uppercase text-[#151515]">Tin liên quan</h2>
        <div className="space-y-4">
          {news.map((item) => (
            <a key={item.title} href="#" className="flex gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="h-[64px] w-[92px] shrink-0 rounded object-cover"
              />
              <span className="min-w-0">
                <span className="line-clamp-2 text-[13px] font-bold leading-5 text-[#202020]">
                  {item.title}
                </span>
                <span className="mt-1 block text-[12px] text-[#777]">{item.date}</span>
              </span>
            </a>
          ))}
        </div>
        <a
          href="/tin-cap-nhat"
          className="mt-5 flex h-10 items-center justify-center rounded-md border border-[#c9972d] text-[13px] font-semibold text-[#9a6e16]"
        >
          Xem tất cả tin tức
        </a>
      </section>
    </aside>
  );
}
