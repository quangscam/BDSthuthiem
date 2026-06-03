import { Bus, ChevronRight, Cross, GraduationCap, Leaf, Play, ShoppingBag, Theater } from 'lucide-react';

const nearbyAmenities = [
  { icon: GraduationCap, name: 'Trường Quốc tế AIS', distance: '5 phút' },
  { icon: Cross, name: 'Bệnh viện FV', distance: '7 phút' },
  { icon: ShoppingBag, name: 'Vincom Mega Mall', distance: '6 phút' },
  { icon: Leaf, name: 'Công viên Thủ Thiêm', distance: '3 phút' },
  { icon: Theater, name: 'Nhà hát Giao hưởng', distance: '8 phút' },
  { icon: Bus, name: 'Ga Metro Thủ Thiêm', distance: '5 phút' },
];

export function AmenitiesSidebar() {
  return (
    <aside className="space-y-6">
      <section className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
        <h2 className="mb-4 text-[18px] font-black uppercase text-[#151515]">
          Tiện ích theo khoảng cách
        </h2>
        <div className="space-y-1">
          {nearbyAmenities.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <div
                key={amenity.name}
                className="flex h-[40px] items-center gap-3 border-b border-[#f0f0f0] last:border-b-0"
              >
                <Icon className="h-5 w-5 shrink-0 stroke-[1.5] text-[#b48925]" />
                <span className="min-w-0 flex-1 text-[14px] text-[#444]">{amenity.name}</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#b48925]" />
                <span className="text-[13px] font-bold text-[#151515]">{amenity.distance}</span>
              </div>
            );
          })}
        </div>
        <a
          href="#"
          className="mt-5 flex items-center justify-center gap-2 text-[13px] font-medium text-[#9a6e16]"
        >
          Xem chi tiết khoảng cách
          <ChevronRight className="h-4 w-4" />
        </a>
      </section>

      <section className="rounded-md border border-[#ededed] bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
        <h2 className="mb-4 text-[18px] font-black uppercase text-[#151515]">
          Trải nghiệm thực tế tiện ích
        </h2>
        <div className="relative aspect-[1.9] overflow-hidden rounded-md bg-[#dce5e3]">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=620&h=360&fit=crop"
            alt="Trải nghiệm tiện ích Thủ Thiêm"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 grid place-items-center bg-black/5">
            <button
              type="button"
              className="grid h-14 w-14 place-items-center rounded-full bg-[#102033]/85 text-white shadow-lg"
              aria-label="Xem video"
            >
              <Play className="ml-1 h-7 w-7 fill-white" />
            </button>
          </div>
        </div>
        <p className="mt-4 text-center text-[13px] text-[#555]">
          Khám phá hệ sinh thái tiện ích hiện đại tại Thủ Thiêm
        </p>
        <div className="mt-4 text-center">
          <a
            href="#"
            className="inline-flex h-10 items-center justify-center rounded-md border border-[#c9972d] px-8 text-[13px] font-semibold text-[#9a6e16]"
          >
            Xem video
          </a>
        </div>
      </section>
    </aside>
  );
}
