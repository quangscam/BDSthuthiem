import { Building2, ChevronRight, Leaf, UserRound, Workflow } from 'lucide-react';

const infoBoxes = [
  {
    icon: Leaf,
    title: 'Quy hoạch đồng bộ',
    subtitle: 'Tiện ích hiện đại',
  },
  {
    icon: Building2,
    title: 'Kết nối thuận tiện',
    subtitle: 'Đa dạng trải nghiệm',
  },
  {
    icon: Workflow,
    title: 'Nâng tầm chất lượng sống',
    subtitle: 'Giá trị bền vững',
  },
];

export function AmenitiesInfoSection() {
  return (
    <section className="rounded-md bg-[#142b45] p-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_420px]">
        <div className="grid grid-cols-1 divide-y divide-white/20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {infoBoxes.map((box) => {
            const Icon = box.icon;
            return (
              <div key={box.title} className="flex min-h-[72px] items-center gap-4 px-8">
                <Icon className="h-10 w-10 shrink-0 stroke-[1.5] text-[#c9972d]" />
                <div>
                  <h3 className="text-[15px] font-bold">{box.title}</h3>
                  <p className="mt-1 text-[13px] text-white/78">{box.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        <a
          href="/lien-he"
          className="flex min-h-[72px] items-center justify-between rounded-md bg-[#c9972d] px-8 text-white"
        >
          <span className="flex items-center gap-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/20">
              <UserRound className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-[15px] font-bold">
                Nhận tư vấn chi tiết về tiện ích
              </span>
              <span className="mt-1 block text-[13px] text-white/85">
                Đội ngũ chuyên viên sẵn sàng hỗ trợ bạn
              </span>
            </span>
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#c9972d]">
            <ChevronRight className="h-5 w-5" />
          </span>
        </a>
      </div>
    </section>
  );
}
