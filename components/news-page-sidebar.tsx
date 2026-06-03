const featuredNews = [
  {
    title: 'Quy hoạch Thủ Thiêm trở thành trung tâm tài chính quốc tế',
    date: '20/04/2024',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=220&h=150&fit=crop',
  },
  {
    title: 'Tuyến Metro số 2 kết nối Thủ Thiêm - Bến Thành đạt 85% tiến độ',
    date: '18/04/2024',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=220&h=150&fit=crop',
  },
  {
    title: 'Loạt dự án hạ tầng tỷ đô thúc đẩy giá trị bất động sản Thủ Thiêm',
    date: '12/04/2024',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=220&h=150&fit=crop',
  },
  {
    title: 'Thủ Thiêm thu hút hơn 1,5 tỷ USD vốn đầu tư trong năm 2023',
    date: '05/04/2024',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=220&h=150&fit=crop',
  },
];

const tags = [
  'Quy hoạch',
  'Thị trường',
  'Dự án',
  'Hạ tầng',
  'Chính sách',
  'Đầu tư',
  'Cầu Thủ Thiêm',
  'Metro',
  'Tiện ích',
  'Sự kiện',
];

export default function NewsPageSidebar() {
  return (
    <aside className="space-y-6">
      <section className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
        <h2 className="mb-4 text-[18px] font-black uppercase text-[#151515]">Tin nổi bật</h2>
        <div className="space-y-4">
          {featuredNews.map((item) => (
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
      </section>

      <section className="relative overflow-hidden rounded-md bg-[#102232] p-5 text-white shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <h2 className="text-[18px] font-black uppercase">Đăng ký nhận tin</h2>
          <p className="mt-2 text-[13px] leading-5 text-white/85">
            Nhận thông tin mới nhất về thị trường, dự án và chính sách tại Thủ Thiêm.
          </p>
          <input
            type="email"
            placeholder="Nhập email của bạn..."
            className="mt-4 h-10 w-full rounded-md border border-white/25 bg-white/10 px-3 text-[13px] text-white placeholder:text-white/70 outline-none"
          />
          <button className="mt-3 h-10 w-full rounded-md bg-[#c9972d] text-[13px] font-bold text-white">
            Đăng ký ngay
          </button>
        </div>
      </section>

      <section className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
        <h2 className="mb-4 text-[18px] font-black uppercase text-[#151515]">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <a
              key={tag}
              href="#"
              className="rounded bg-[#f5f5f5] px-3 py-2 text-[12px] font-medium text-[#444] hover:text-[#b48721]"
            >
              #{tag}
            </a>
          ))}
        </div>
      </section>
    </aside>
  );
}
