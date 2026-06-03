import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';

const contactDetails = [
  {
    icon: MapPin,
    label: 'Địa chỉ',
    content: '20 Mai Chí Thọ, Phường Thủ Thiêm,\nTP. Thủ Đức, TP. Hồ Chí Minh',
  },
  {
    icon: Phone,
    label: 'Hotline',
    content: '0944 899 339',
    href: 'tel:0944899339',
  },
  {
    icon: Mail,
    label: 'Email',
    content: 'info@thuthiemurban.vn',
    href: 'mailto:info@thuthiemurban.vn',
  },
  {
    icon: Clock,
    label: 'Giờ làm việc',
    content: 'Thứ 2 - Thứ 7: 8:30 - 17:30\nChủ nhật: 9:00 - 12:00',
  },
  {
    icon: Globe,
    label: 'Website',
    content: 'www.thuthiemurban.vn',
    href: 'https://www.thuthiemurban.vn',
  },
];

export default function ContactInfo() {
  return (
    <aside className="h-full rounded-md border border-[#ededed] bg-white p-6 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
      <h2 className="text-[18px] font-black uppercase text-[#151515]">Thông tin liên hệ</h2>
      <div className="mt-2 h-0.5 w-16 bg-[#c9972d]" />

      <div className="mt-7 space-y-6">
        {contactDetails.map((detail) => {
          const Icon = detail.icon;
          const content = (
            <span className="whitespace-pre-line text-[13px] leading-6 text-[#444]">
              {detail.content}
            </span>
          );
          return (
            <div key={detail.label} className="flex gap-4">
              <Icon className="mt-1 h-8 w-8 shrink-0 stroke-[1.5] text-[#b48925]" />
              <div>
                <h3 className="text-[14px] font-bold text-[#202020]">{detail.label}</h3>
                {detail.href ? (
                  <a href={detail.href} className="mt-1 block text-[13px] leading-6 text-[#444]">
                    {detail.content}
                  </a>
                ) : (
                  <p className="mt-1">{content}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
