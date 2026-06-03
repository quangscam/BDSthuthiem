import { Facebook, Linkedin, Send, Youtube } from 'lucide-react';
import Link from 'next/link';

export default function ContactFooter() {
  return (
    <footer className="overflow-hidden rounded-md bg-[#0d2031] text-white">
      <div className="grid grid-cols-1 gap-8 px-8 py-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr_1.35fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#c9972d] font-black text-[#0d2031]">
              TT
            </div>
            <div>
              <div className="font-serif text-[21px] font-bold text-[#d7a83b]">THU THIEM</div>
              <div className="text-center text-[11px] tracking-[0.22em] text-white/75">URBAN</div>
              <div className="mt-1 text-[10px] text-white/55">Tầm nhìn mới, giá trị vươn xa</div>
            </div>
          </div>
          <p className="text-[13px] leading-6 text-white/72">
            Thu Thiem Urban - Nơi hội tụ những giá trị vượt trội, kiến tạo một
            tương lai thịnh vượng tại trung tâm mới của TP. Hồ Chí Minh.
          </p>
        </div>

        <FooterColumn title="Dự án" items={['Tổng quan dự án', 'Quy hoạch tổng thể', 'Tiến độ dự án', 'Mặt bằng dự án']} />
        <FooterColumn title="Thông tin" items={['Quy hoạch', 'Tiện ích', 'Giá bán', 'Giá thuê']} />
        <FooterColumn title="Hỗ trợ" items={['Tin cập nhật', 'Chính sách', 'Câu hỏi thường gặp', 'Liên hệ']} />

        <div>
          <h3 className="mb-4 text-[14px] font-black uppercase">Kết nối với chúng tôi</h3>
          <div className="mb-5 flex gap-3">
            {[Facebook, Send, Youtube, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-white/82"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="mb-2 text-[12px] text-white/75">Đăng ký nhận thông tin mới nhất</p>
          <div className="flex h-10 overflow-hidden rounded-md border border-white/18 bg-white/5">
            <input
              placeholder="Nhập email của bạn..."
              className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-white outline-none placeholder:text-white/45"
            />
            <button className="grid w-12 place-items-center bg-[#c9972d] text-white">
              <Send className="h-4 w-4 fill-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-8 py-4 text-[12px] text-white/58 md:flex-row md:items-center md:justify-between">
        <span>© 2024 Thu Thiem Urban. All rights reserved.</span>
        <span className="flex gap-5">
          <Link href="#">Chính sách bảo mật</Link>
          <Link href="#">Điều khoản sử dụng</Link>
        </span>
        <span>Thiết kế và phát triển bởi Thu Thiem Urban</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 text-[14px] font-black uppercase">{title}</h3>
      <div className="grid gap-2">
        {items.map((item) => (
          <Link key={item} href="#" className="text-[13px] text-white/72 hover:text-[#d7a83b]">
            {item}
          </Link>
        ))}
      </div>
    </div>
  );
}
