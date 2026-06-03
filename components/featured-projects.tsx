'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import { MapPin, DollarSign } from 'lucide-react';

const projects = [
  {
    id: 1,
    name: 'The River Thủ Thiêm',
    location: 'Khu 3, Thủ Thiêm',
    price: '120 triệu/m²',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=500&fit=crop',
    badge: 'MỚI BẢN',
  },
  {
    id: 2,
    name: 'Empire City',
    location: 'Khu 2B, Thủ Thiêm',
    price: '150 triệu/m²',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=500&fit=crop',
    badge: 'SẮP RA MẮT',
  },
  {
    id: 3,
    name: 'Metropole Thủ Thiêm',
    location: 'Khu 1, Thủ Thiêm',
    price: '180 triệu/m²',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=500&h=500&fit=crop',
    badge: 'MỚI BẢN',
  },
  {
    id: 4,
    name: 'Sala Thủ Thiêm',
    location: 'Khu 2, Thủ Thiêm',
    price: '30 triệu/tháng',
    image: 'https://images.unsplash.com/photo-1512207736139-c586b2713598?w=500&h=500&fit=crop',
    badge: 'CHO THUÊ',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="section-subtitle mb-3">DỰ ÁN NỔI BẬT TẠI THỨ THIÊM</div>
          <div className="h-1 w-20 bg-accent mx-auto mb-6" />
          <h2 className="section-title">Các Dự Án Hàng Đầu</h2>
        </motion.div>

        {/* Projects Carousel */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          navigation={{
            nextEl: '.swiper-button-next-projects',
            prevEl: '.swiper-button-prev-projects',
          }}
          pagination={{ clickable: true }}
          className="!pb-12"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer h-full"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  {/* Image Container */}
                  <div className="relative h-80 overflow-hidden bg-secondary">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Badge */}
                    <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {project.badge}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span className="text-sm">{project.location}</span>
                    </div>

                    {/* Price */}
                    <div className="mt-auto pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-accent font-semibold">
                        <DollarSign className="w-4 h-4" />
                        <span>Giá từ {project.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button className="swiper-button-prev-projects w-12 h-12 rounded-full bg-accent text-white hover:bg-accent/90 transition-all flex items-center justify-center">
            ←
          </button>
          <button className="swiper-button-next-projects w-12 h-12 rounded-full bg-accent text-white hover:bg-accent/90 transition-all flex items-center justify-center">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
