import { Car, ChevronRight } from 'lucide-react';

export default function ContactMap() {
  return (
    <section className="overflow-hidden rounded-md border border-[#ededed] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
      <div className="h-[360px] bg-[#edf1ef]">
        <iframe
          src="https://www.google.com/maps?q=Thu%20Thiem%2C%20Ho%20Chi%20Minh%20City&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-col gap-4 border-t border-[#ededed] bg-white px-6 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <Car className="mt-1 h-6 w-6 shrink-0 stroke-[1.5] text-[#b48925]" />
          <div>
            <h3 className="text-[14px] font-black uppercase text-[#202020]">Hướng dẫn đường đi</h3>
            <p className="mt-1 text-[13px] text-[#555]">
              Vị trí thuận tiện, kết nối dễ dàng đến Thủ Thiêm từ trung tâm thành phố.
            </p>
          </div>
        </div>
        <a
          href="#"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#c9972d] px-7 text-[13px] font-semibold text-[#9a6e16]"
        >
          Xem chi tiết
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
