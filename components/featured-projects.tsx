import { ChevronRight, MapPin } from 'lucide-react';

const projects = [
  {
    name: 'The River Thủ Thiêm',
    location: 'Khu 3, Thủ Thiêm',
    price: '120',
    unit: 'triệu/m²',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=520&h=420&fit=crop',
    badge: 'MỞ BÁN',
  },
  {
    name: 'Empire City',
    location: 'Khu 2B, Thủ Thiêm',
    price: '150',
    unit: 'triệu/m²',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=520&h=420&fit=crop',
    badge: 'SẮP RA MẮT',
  },
  {
    name: 'Metropole Thủ Thiêm',
    location: 'Khu 1, Thủ Thiêm',
    price: '180',
    unit: 'triệu/m²',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=520&h=420&fit=crop',
    badge: 'MỞ BÁN',
  },
  {
    name: 'Sala Thủ Thiêm',
    location: 'Khu 2, Thủ Thiêm',
    price: '30',
    unit: 'triệu/tháng',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=520&h=420&fit=crop',
    badge: 'CHO THUÊ',
  },
];

export default function FeaturedProjects() {
  return (
    <section>
      <div className="mb-6 text-center">
        <h2 className="text-[22px] font-black uppercase tracking-wide text-[#151515]">
          Dự án nổi bật tại Thủ Thiêm
        </h2>
        <div className="mx-auto mt-2 h-0.5 w-20 bg-[#c9972d]" />
      </div>

      <div className="relative">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <article
              key={project.name}
              className="overflow-hidden rounded-md border border-[#ededed] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.06)]"
            >
              <div className="relative aspect-[1.28] overflow-hidden bg-[#e9edf0]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-3 top-3 rounded bg-[#c9972d] px-3 py-1 text-[11px] font-bold text-white">
                  {project.badge}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-[17px] font-bold text-[#151515]">{project.name}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[#666]">
                  <MapPin className="h-3.5 w-3.5 text-[#777]" />
                  {project.location}
                </p>
                <p className="mt-4 text-[14px] text-[#555]">
                  Giá từ <span className="text-[20px] font-black text-[#c9972d]">{project.price}</span>{' '}
                  {project.unit}
                </p>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="absolute -right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#222] shadow-[0_8px_24px_rgba(0,0,0,0.16)] xl:grid"
          aria-label="Dự án tiếp theo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
