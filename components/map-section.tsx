export default function MapSection() {
  return (
    <section className="px-5 pb-10">
      <div className="mx-auto overflow-hidden rounded-md border border-[#e8e8e8] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.05)] max-w-[1200px]">
        <div className="py-3 text-center">
          <h2 className="text-[19px] font-black uppercase text-[#151515]">Quy hoạch Thủ Thiêm</h2>
          <p className="mt-1 text-[13px] text-[#555]">
            Tầm nhìn trở thành trung tâm tài chính - thương mại - dịch vụ quốc tế
          </p>
        </div>
        <div className="h-[260px] bg-[#edf1ef] md:h-[330px]">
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
      </div>
    </section>
  );
}
