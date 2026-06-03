import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

const links = ['Trang chủ', 'Quy hoạch', 'Dự án', 'Tin tức', 'Liên hệ'];
const services = ['Mua bán', 'Cho thuê', 'Tư vấn đầu tư', 'Quản lý tài sản', 'Định giá'];

export default function Footer() {
  return (
    <footer className="bg-[#0b1720] px-5 py-12 text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#c9972d] font-black text-[#0b1720]">
              TT
            </div>
            <div>
              <div className="font-serif text-lg font-bold text-[#d7a83b]">THU THIEM</div>
              <div className="text-xs tracking-[0.22em] text-white/75">URBAN</div>
            </div>
          </div>
          <p className="text-sm leading-6 text-white/70">
            Trung tâm mới của TP. Hồ Chí Minh với quy hoạch hiện đại, kết nối
            thuận tiện và tiện ích đẳng cấp.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Thông tin</h3>
          <div className="grid gap-2">
            {links.map((item) => (
              <Link key={item} href="#" className="text-sm text-white/70 hover:text-[#d7a83b]">
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Dịch vụ</h3>
          <div className="grid gap-2">
            {services.map((item) => (
              <Link key={item} href="#" className="text-sm text-white/70 hover:text-[#d7a83b]">
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Liên hệ</h3>
          <div className="grid gap-3 text-sm text-white/75">
            <a href="tel:0944899339" className="flex gap-3 hover:text-[#d7a83b]">
              <Phone className="h-5 w-5 text-[#d7a83b]" />
              0944 899 339
            </a>
            <a href="mailto:info@thuthiem.com" className="flex gap-3 hover:text-[#d7a83b]">
              <Mail className="h-5 w-5 text-[#d7a83b]" />
              info@thuthiem.com
            </a>
            <div className="flex gap-3">
              <MapPin className="h-5 w-5 text-[#d7a83b]" />
              Thủ Thiêm, TP.HCM
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1200px] border-t border-white/10 pt-6 text-center text-sm text-white/55">
        © 2024 Thủ Thiêm Urban. Tất cả quyền được bảo lưu.
      </div>
    </footer>
  );
}
