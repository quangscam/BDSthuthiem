'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const slides = [
  {
    id: 1,
    title: 'THỨ THIÊM',
    subtitle: 'Trung tâm mới của TP.Hồ Chí Minh - Biểu tượng của sự phát triển, hiện đại và bền vững.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=700&fit=crop',
  },
  {
    id: 2,
    title: 'EMPIRE CITY',
    subtitle: 'Dự án bất động sản hàng đầu với kiến trúc hiện đại và tiện ích cao cấp.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1400&h=700&fit=crop',
  },
  {
    id: 3,
    title: 'METROPOLE',
    subtitle: 'Không gian sống đẳng cấp cho gia đình hiện đại với đầy đủ tiện ích.',
    image: 'https://images.unsplash.com/photo-1512207736139-c586b2713598?w=1400&h=700&fit=crop',
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoplay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoplay(false);
  };

  return (
    <div className="relative w-full h-[600px] md:h-[750px] overflow-hidden mt-20">
      {/* Slides */}
      {slides.map((slide, index) => (
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: index === currentSlide ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Content */}
          <motion.div
            className="absolute inset-0 flex flex-col items-start justify-center px-6 sm:px-12 lg:px-20"
            initial={{ opacity: 0, y: 20 }}
            animate={
              index === currentSlide
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={index === currentSlide ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="section-subtitle mb-4"
            >
              KHU ĐỐ THỊ MỚI
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
              {slide.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl text-balance mb-8">
              {slide.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 flex-wrap">
              <button className="luxury-button-primary rounded-lg">
                Khám phá quy hoạch
              </button>
              <button className="luxury-button-secondary rounded-lg">
                Xem dự án nổi bật
              </button>
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIsAutoplay(false);
            }}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'bg-accent w-8 h-2'
                : 'bg-white/50 hover:bg-white/75 w-2 h-2'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
