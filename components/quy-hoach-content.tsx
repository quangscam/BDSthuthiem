import {
  Banknote,
  Building2,
  Coins,
  Flower2,
  Landmark,
  Map,
  Network,
  Route,
  Sparkles,
  Users,
} from 'lucide-react';

const stats = [
  { icon: Map, value: '657 ha', label: 'Tổng diện tích' },
  { icon: Building2, value: '6', label: 'Phân khu chức năng' },
  { icon: Users, value: '200.000+', label: 'Dân số dự kiến' },
  { icon: Route, value: '10+ km', label: 'Đường giao thông chính' },
  { icon: Network, value: '14', label: 'Cầu kết nối' },
  { icon: Coins, value: '1.8 tỷ USD', label: 'Tổng vốn đầu tư hạ tầng' },
];

const visions = [
  {
    icon: Landmark,
    title: 'Trung tâm tài chính quốc tế',
    description: 'Thu hút các tổ chức tài chính, ngân hàng và tập đoàn đa quốc gia.',
  },
  {
    icon: Sparkles,
    title: 'Đô thị thông minh',
    description: 'Ứng dụng công nghệ hiện đại nâng cao chất lượng sống và quản lý đô thị.',
  },
  {
    icon: Flower2,
    title: 'Không gian xanh bền vững',
    description: 'Phát triển hài hòa với thiên nhiên, tạo môi trường sống trong lành.',
  },
  {
    icon: Banknote,
    title: 'Kết nối đa trung tâm',
    description: 'Kết nối thuận tiện với các khu vực trọng điểm của TP.HCM và vùng kinh tế.',
  },
];

export function QuyHoachContent() {
  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 gap-8 xl:grid-cols-[380px_1fr]">
        <div>
          <h2 className="text-[22px] font-black uppercase leading-tight text-[#151515]">
            Tổng quan quy hoạch Thủ Thiêm
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-[#444]">
            Khu đô thị mới Thủ Thiêm có diện tích 657 ha, được quy hoạch bài bản
            theo mô hình đô thị hiện đại, thông minh, bền vững và thân thiện với
            môi trường.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-x-6 gap-y-9 border-b border-[#e9e2d7] pb-9">
            {stats.slice(0, 3).map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label}>
                  <Icon className="mb-3 h-9 w-9 stroke-[1.5] text-[#b48925]" />
                  <div className="text-[21px] font-black text-[#b48925]">{stat.value}</div>
                  <div className="mt-1 text-[12px] text-[#555]">{stat.label}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 grid grid-cols-3 gap-x-6 gap-y-9">
            {stats.slice(3).map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label}>
                  <Icon className="mb-3 h-9 w-9 stroke-[1.5] text-[#b48925]" />
                  <div className="text-[21px] font-black text-[#b48925]">{stat.value}</div>
                  <div className="mt-1 text-[12px] text-[#555]">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-md border border-[#e7e7e7] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zd6cdzJCYPOMxZgKUYKHQBiHy5i1Mc.png"
            alt="Bản đồ quy hoạch Thủ Thiêm"
            className="h-[420px] w-full object-cover"
          />
        </div>
      </section>

      <section>
        <h2 className="mb-5 border-t border-[#e9e2d7] pt-6 text-[21px] font-black uppercase text-[#151515]">
          Định hướng phát triển
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {visions.map((vision) => {
            const Icon = vision.icon;
            return (
              <article
                key={vision.title}
                className="flex min-h-[142px] gap-5 rounded-md border border-[#e7e7e7] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
              >
                <Icon className="h-10 w-10 shrink-0 stroke-[1.5] text-[#b48925]" />
                <div>
                  <h3 className="text-[14px] font-bold leading-5 text-[#202020]">{vision.title}</h3>
                  <p className="mt-3 text-[12.5px] leading-6 text-[#555]">{vision.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
