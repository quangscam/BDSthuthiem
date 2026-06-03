import { CalendarDays, Eye } from 'lucide-react';
import Link from 'next/link';

const newsItems = [
  {
    title: 'Cầu Thủ Thiêm 4 chính thức được chấp thuận chủ trương đầu tư',
    description:
      'UBND TP.HCM đã chấp thuận chủ trương đầu tư Cầu Thủ Thiêm 4, kết nối Thủ Thiêm với Quận 7, góp phần hoàn thiện hạ tầng giao thông và thúc đẩy phát triển khu đô thị mới Thủ Thiêm.',
    category: 'QUY HOẠCH',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=640&h=420&fit=crop',
    date: '15/05/2024',
    views: '1.256',
  },
  {
    title: 'Thị trường bất động sản Thủ Thiêm quý II/2024: Nguồn cung tăng mạnh',
    description:
      'Báo cáo mới nhất cho thấy nguồn cung căn hộ và văn phòng tại Thủ Thiêm tăng 15% so với quý trước. Mặt bằng giá tiếp tục duy trì ở mức ổn định với thanh khoản tích cực.',
    category: 'THỊ TRƯỜNG',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=640&h=420&fit=crop',
    date: '10/05/2024',
    views: '987',
  },
  {
    title: 'Metropole Thủ Thiêm ra mắt phân khu mới The Galleria Residences',
    description:
      'SonKim Land chính thức giới thiệu phân khu The Galleria Residences với thiết kế đẳng cấp, tầm nhìn trực diện sông Sài Gòn và loạt tiện ích chuẩn quốc tế.',
    category: 'DỰ ÁN',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=640&h=420&fit=crop',
    date: '05/05/2024',
    views: '1.102',
  },
];

export default function NewsGridList() {
  return (
    <div className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
      <div className="space-y-5">
        {newsItems.map((item) => (
          <article
            key={item.title}
            className="grid grid-cols-1 gap-6 border-b border-[#eeeeee] pb-5 last:border-b-0 last:pb-0 md:grid-cols-[350px_1fr]"
          >
            <div className="overflow-hidden rounded-md bg-[#e9edf0]">
              <img src={item.image} alt={item.title} className="h-[210px] w-full object-cover" />
            </div>
            <div className="flex min-w-0 flex-col justify-between py-2">
              <div>
                <span className="inline-flex rounded bg-[#c9972d]/12 px-2 py-1 text-[12px] font-bold text-[#b48721]">
                  {item.category}
                </span>
                <h2 className="mt-3 text-[22px] font-black leading-7 text-[#151515]">
                  {item.title}
                </h2>
                <p className="mt-4 text-[14px] leading-7 text-[#444]">{item.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6 text-[13px] text-[#555]">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[#777]" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-[#777]" />
                    {item.views} lượt xem
                  </span>
                </div>
                <Link href="#" className="text-[14px] font-semibold text-[#b48721]">
                  Đọc thêm →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
