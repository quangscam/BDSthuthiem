const news = [
  {
    title: 'Cầu Thủ Thiêm 2 chính thức thông xe',
    date: '15/05/2024',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=220&h=150&fit=crop',
  },
  {
    title: 'Tuyến Metro số 2 kết nối Thủ Thiêm - Bến Thành',
    date: '10/05/2024',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=220&h=150&fit=crop',
  },
  {
    title: 'Thị trường bất động sản Thủ Thiêm quý II/2024',
    date: '05/05/2024',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=220&h=150&fit=crop',
  },
];

export default function NewsSidebar() {
  return (
    <aside className="rounded-md border border-[#ededed] bg-white px-5 py-6 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
      <div className="mb-6 text-center">
        <h2 className="text-[19px] font-black uppercase text-[#151515]">Tin cập nhật</h2>
        <div className="mx-auto mt-2 h-0.5 w-14 bg-[#c9972d]" />
      </div>

      <div className="space-y-4">
        {news.map((item) => (
          <a key={item.title} href="#" className="flex gap-4">
            <img
              src={item.image}
              alt={item.title}
              className="h-[64px] w-[92px] shrink-0 rounded object-cover"
            />
            <span className="min-w-0">
              <span className="line-clamp-2 text-[14px] font-bold leading-5 text-[#1b1b1b]">
                {item.title}
              </span>
              <span className="mt-1 block text-[12px] text-[#777]">{item.date}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-6 text-center">
        <a
          href="/tin-cap-nhat"
          className="inline-flex h-10 items-center justify-center rounded-md border border-[#c9972d] px-8 text-[13px] font-semibold text-[#9a6e16]"
        >
          Xem tất cả tin tức
        </a>
      </div>
    </aside>
  );
}
