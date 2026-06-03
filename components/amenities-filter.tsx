'use client';

import {
  Briefcase,
  Bus,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Leaf,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

const categories = [
  { id: 'education', label: 'Giáo dục', icon: GraduationCap },
  { id: 'health', label: 'Y tế', icon: HeartPulse },
  { id: 'shopping', label: 'Mua sắm', icon: ShoppingBag },
  { id: 'entertainment', label: 'Giải trí', icon: Sparkles },
  { id: 'parks', label: 'Công viên', icon: Leaf },
  { id: 'transport', label: 'Giao thông', icon: Bus },
  { id: 'sports', label: 'Thể thao', icon: Dumbbell },
  { id: 'services', label: 'Dịch vụ', icon: Briefcase },
];

interface AmenitiesFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function AmenitiesFilter({ activeCategory, onCategoryChange }: AmenitiesFilterProps) {
  return (
    <section className="relative z-20 -mt-9 mb-8 px-5">
      <div className="mx-auto grid max-w-[960px] grid-cols-2 overflow-hidden rounded-md bg-white shadow-[0_8px_26px_rgba(0,0,0,0.14)] sm:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => {
          const Icon = category.icon;
          const active = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              className={`flex h-[70px] items-center justify-center gap-2 text-[12px] font-semibold transition-colors ${
                active ? 'text-[#b48925]' : 'text-[#222] hover:text-[#b48925]'
              }`}
            >
              <Icon className="h-5 w-5 stroke-[1.5] text-[#b48925]" />
              {category.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
