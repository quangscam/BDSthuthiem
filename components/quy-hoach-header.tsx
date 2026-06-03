import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1800&h=760&fit=crop&crop=entropy';

export function QuyHoachHeader() {
  return (
    <section className="relative h-[330px] overflow-hidden bg-[#0b1823] md:h-[360px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.86)_0%,rgba(5,16,25,0.5)_45%,rgba(5,16,25,0.18)_100%),linear-gradient(180deg,rgba(5,16,25,0.7)_0%,rgba(5,16,25,0.16)_58%,rgba(5,16,25,0.35)_100%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-end px-5 pb-14 pt-24 lg:px-20">
        <div className="mb-5 flex items-center gap-2 text-sm font-medium text-white/90">
          <Link href="/" className="hover:text-[#d7a83b]">
            Trang chủ
          </Link>
          <ChevronRight className="h-4 w-4 text-white/70" />
          <span>Quy hoạch Thủ Thiêm</span>
        </div>
        <h1 className="text-[38px] font-black uppercase leading-tight tracking-wide text-white md:text-[46px]">
          Quy hoạch Thủ Thiêm
        </h1>
        <p className="mt-4 max-w-[740px] text-[16px] font-medium leading-7 text-white/95">
          Định hướng phát triển Thủ Thiêm trở thành trung tâm tài chính - thương
          mại - dịch vụ quốc tế của TP. Hồ Chí Minh, sánh ngang tầm khu vực và
          thế giới.
        </p>
      </div>
    </section>
  );
}
