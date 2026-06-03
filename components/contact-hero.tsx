import Link from 'next/link';
import { CheckCircle, ChevronRight, Clock, Handshake, Headphones } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1800&h=620&fit=crop&crop=entropy';

const services = [
  {
    icon: Headphones,
    title: 'Tư vấn chuyên nghiệp',
    description: 'Đội ngũ chuyên viên am hiểu thị trường',
  },
  {
    icon: CheckCircle,
    title: 'Thông tin chính xác',
    description: 'Cung cấp thông tin minh bạch, đầy đủ và cập nhật',
  },
  {
    icon: Clock,
    title: 'Hỗ trợ nhanh chóng',
    description: 'Phản hồi nhanh mọi yêu cầu của khách hàng',
  },
  {
    icon: Handshake,
    title: 'Đồng hành tận tâm',
    description: 'Luôn đồng hành cùng bạn trong suốt quá trình',
  },
];

export default function ContactHero() {
  return (
    <section className="relative h-[300px] overflow-hidden bg-[#0b1823] md:h-[320px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.9)_0%,rgba(5,16,25,0.55)_46%,rgba(5,16,25,0.12)_100%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-center px-5 lg:px-20">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-white/90">
          <Link href="/" className="hover:text-[#d7a83b]">
            Trang chủ
          </Link>
          <ChevronRight className="h-4 w-4 text-white/70" />
          <span>Liên hệ</span>
        </div>
        <h1 className="text-[36px] font-black uppercase leading-tight tracking-wide text-white md:text-[43px]">
          Liên hệ với chúng tôi
        </h1>
        <p className="mt-3 max-w-[600px] text-[15px] font-medium leading-7 text-white/95">
          Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn về
          quy hoạch, dự án và cơ hội đầu tư tại Thủ Thiêm.
        </p>

        <div className="mt-8 grid max-w-[900px] grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="flex items-start gap-3 text-white">
                <Icon className="mt-1 h-8 w-8 shrink-0 stroke-[1.5] text-[#c9972d]" />
                <div>
                  <h3 className="text-[13px] font-bold">{service.title}</h3>
                  <p className="mt-1 text-[12px] leading-5 text-white/82">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
