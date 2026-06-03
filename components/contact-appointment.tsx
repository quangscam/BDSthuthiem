import { CalendarDays } from 'lucide-react';

export default function ContactAppointment() {
  return (
    <section className="rounded-md border border-[#eadfcf] bg-[#fbf8f3] px-6 py-4 shadow-[0_4px_14px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-[#c9972d] text-white">
            <CalendarDays className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-[17px] font-black uppercase text-[#151515]">
              Đặt lịch tư vấn trực tiếp
            </h2>
            <p className="mt-1 text-[13px] text-[#555]">
              Đặt lịch hẹn với chuyên viên để được tư vấn chi tiết về dự án và cơ hội đầu tư tại Thủ Thiêm.
            </p>
          </div>
        </div>
        <a
          href="#"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#c9972d] bg-white px-6 text-[13px] font-semibold text-[#9a6e16]"
        >
          Đặt lịch ngay
          <CalendarDays className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
