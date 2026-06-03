const heroImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1800&h=720&fit=crop&crop=entropy';

export function AmenitiesHero() {
  return (
    <section className="relative h-[315px] overflow-hidden bg-[#0b1823] md:h-[340px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.88)_0%,rgba(5,16,25,0.55)_42%,rgba(5,16,25,0.16)_100%)]" />
      <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-center px-5 lg:px-20">
        <p className="mb-3 text-[19px] font-black uppercase tracking-wide text-[#d7a83b]">
          Tiện ích Thủ Thiêm
        </p>
        <h1 className="max-w-[640px] text-[38px] font-black uppercase leading-tight text-white md:text-[48px]">
          Hệ sinh thái tiện ích đẳng cấp
        </h1>
        <p className="mt-5 max-w-[650px] text-[16px] font-medium leading-8 text-white/95">
          Thủ Thiêm được quy hoạch trở thành trung tâm mới với hệ sinh thái tiện
          ích đa dạng, hiện đại, đáp ứng mọi nhu cầu sống - làm việc - giải trí.
        </p>
      </div>
    </section>
  );
}
