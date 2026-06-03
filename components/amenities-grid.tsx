const amenities = [
  {
    title: 'GIÁO DỤC QUỐC TẾ',
    description: 'Hệ thống trường học quốc tế và cơ sở giáo dục chất lượng cao.',
    category: 'education',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=520&h=360&fit=crop',
  },
  {
    title: 'Y TẾ CHẤT LƯỢNG CAO',
    description: 'Bệnh viện quốc tế, phòng khám hiện đại, dịch vụ chăm sóc sức khỏe toàn diện.',
    category: 'health',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=520&h=360&fit=crop',
  },
  {
    title: 'TRUNG TÂM MUA SẮM',
    description: 'Các trung tâm thương mại, cửa hàng, siêu thị, đáp ứng mọi nhu cầu mua sắm.',
    category: 'shopping',
    image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=520&h=360&fit=crop',
  },
  {
    title: 'GIẢI TRÍ ĐA DẠNG',
    description: 'Rạp chiếu phim, nhà hát, khu vui chơi, phố đi bộ ven sông sôi động.',
    category: 'entertainment',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=520&h=360&fit=crop',
  },
  {
    title: 'CÔNG VIÊN & KHÔNG GIAN XANH',
    description: 'Hệ thống công viên ven sông, không gian xanh rộng lớn, mang lại cuộc sống trong lành.',
    category: 'parks',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=520&h=360&fit=crop',
  },
  {
    title: 'GIAO THÔNG KẾT NỐI',
    description: 'Kết nối thuận tiện với các quận trung tâm qua cầu Thủ Thiêm 1, 2, 3, 4 và hầm Thủ Thiêm.',
    category: 'transport',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=520&h=360&fit=crop',
  },
  {
    title: 'THỂ THAO & SỨC KHỎE',
    description: 'Trung tâm thể thao, phòng gym, hồ bơi và các tiện ích rèn luyện sức khỏe.',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=520&h=360&fit=crop',
  },
  {
    title: 'DỊCH VỤ ĐẲNG CẤP',
    description: 'Ngân hàng, văn phòng, khách sạn, dịch vụ chuyên nghiệp, tiện nghi.',
    category: 'services',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=520&h=360&fit=crop',
  },
];

interface AmenitiesGridProps {
  activeCategory: string;
}

export function AmenitiesGrid({ activeCategory }: AmenitiesGridProps) {
  const filteredAmenities =
    activeCategory === 'all'
      ? amenities
      : amenities.filter((amenity) => amenity.category === activeCategory);

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {filteredAmenities.map((amenity) => (
        <article
          key={amenity.title}
          className="overflow-hidden rounded-md border border-[#ededed] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.06)]"
        >
          <div className="aspect-[1.62] overflow-hidden bg-[#e9edf0]">
            <img src={amenity.image} alt={amenity.title} className="h-full w-full object-cover" />
          </div>
          <div className="p-4">
            <h3 className="text-[15px] font-black text-[#151515]">{amenity.title}</h3>
            <p className="mt-2 text-[13px] leading-6 text-[#555]">{amenity.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
