'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1800&h=900&fit=crop&crop=entropy';

export default function HeroBanner() {
  return (
    <section className="relative h-[530px] overflow-hidden bg-[#0b1823] md:h-[560px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.86)_0%,rgba(5,16,25,0.54)_38%,rgba(5,16,25,0.1)_72%),linear-gradient(180deg,rgba(5,16,25,0.72)_0%,rgba(5,16,25,0.1)_45%,rgba(5,16,25,0.35)_100%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1480px] items-center px-5 pt-16 lg:px-20">
        <div className="max-w-[620px] text-white">
          <p className="mb-2 text-[26px] font-bold uppercase tracking-tight md:text-[28px]">
            Khu đô thị mới
          </p>
          <h1 className="text-[58px] font-black uppercase leading-[0.95] tracking-normal md:text-[76px]">
            Thủ Thiêm
          </h1>
          <p className="mt-5 max-w-[560px] text-[18px] font-medium leading-8 text-white/95">
            Trung tâm mới của TP. Hồ Chí Minh - Biểu tượng của sự phát triển,
            hiện đại và bền vững.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <button className="h-12 rounded-md bg-[#c9972d] px-7 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(201,151,45,0.32)]">
              Khám phá quy hoạch
            </button>
            <button className="h-12 rounded-md border border-white/85 px-7 text-[15px] font-bold text-white hover:bg-white/10">
              Xem dự án nổi bật
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="absolute left-5 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/75 text-white backdrop-blur-sm hover:bg-white/15"
        aria-label="Slide trước"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        className="absolute right-5 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/75 text-white backdrop-blur-sm hover:bg-white/15"
        aria-label="Slide sau"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-[62px] left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {[0, 1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`h-2.5 w-2.5 rounded-full ${dot === 0 ? 'bg-white' : 'bg-white/55'}`}
          />
        ))}
      </div>
    </section>
  );
}
