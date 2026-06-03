import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1800&h=620&fit=crop&crop=entropy';

export default function NewsHero() {
  return (
    <section className="relative h-[300px] overflow-hidden bg-[#0b1823] md:h-[320px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.88)_0%,rgba(5,16,25,0.54)_46%,rgba(5,16,25,0.12)_100%)]" />
      <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-center px-5 lg:px-20">
        <div className="mb-5 flex items-center gap-2 text-sm font-medium text-white/90">
          <Link href="/" className="hover:text-[#d7a83b]">
            Trang chủ
          </Link>
          <ChevronRight className="h-4 w-4 text-white/70" />
          <span>Tin cập nhật</span>
        </div>
        <h1 className="text-[38px] font-black uppercase leading-tight tracking-wide text-white md:text-[48px]">
          Tin cập nhật
        </h1>
        <p className="mt-4 max-w-[620px] text-[16px] font-medium leading-7 text-white/95">
          Cập nhật nhanh chóng và chính xác những thông tin mới nhất về thị
          trường, quy hoạch, dự án và sự kiện tại Thủ Thiêm.
        </p>
      </div>
    </section>
  );
}
