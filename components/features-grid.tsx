import { Handshake, MapPinned, Medal, TrendingUp, UsersRound } from 'lucide-react';

const features = [
  {
    icon: MapPinned,
    title: 'Quy hoạch đồng bộ',
    description: 'Hạ tầng hiện đại, tầm nhìn dài hạn',
  },
  {
    icon: Medal,
    title: 'Vị trí chiến lược',
    description: 'Kết nối trung tâm, giao thông thuận tiện',
  },
  {
    icon: Handshake,
    title: 'Tiện ích đẳng cấp',
    description: 'Hệ sinh thái sống - làm việc - giải trí',
  },
  {
    icon: UsersRound,
    title: 'Cộng đồng tinh hoa',
    description: 'Môi trường sống văn minh, hiện đại',
  },
  {
    icon: TrendingUp,
    title: 'Tiềm năng đầu tư',
    description: 'Gia tăng giá trị bền vững',
  },
];

export default function FeaturesGrid() {
  return (
    <section className="bg-[#f8f8f8] px-5 pt-5">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article
              key={feature.title}
              className="flex min-h-[94px] items-center gap-4 rounded-md border border-[#eeeeee] bg-white px-5 shadow-[0_4px_18px_rgba(0,0,0,0.04)]"
            >
              <Icon className="h-9 w-9 shrink-0 stroke-[1.5] text-[#b48925]" />
              <div>
                <h3 className="text-[14px] font-bold text-[#222]">{feature.title}</h3>
                <p className="mt-1 text-[13px] leading-5 text-[#555]">{feature.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
