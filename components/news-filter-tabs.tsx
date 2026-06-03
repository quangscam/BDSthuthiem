'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'market', label: 'Thị trường' },
  { id: 'planning', label: 'Quy hoạch' },
  { id: 'project', label: 'Dự án' },
  { id: 'event', label: 'Sự kiện' },
  { id: 'policy', label: 'Chính sách' },
  { id: 'infrastructure', label: 'Hạ tầng' },
  { id: 'lifestyle', label: 'Phong cách sống' },
];

interface NewsFilterTabsProps {
  onCategoryChange?: (category: string) => void;
  onSearch?: (query: string) => void;
}

export default function NewsFilterTabs({ onCategoryChange, onSearch }: NewsFilterTabsProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <section className="relative z-20 -mt-6 mb-8 px-5">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 rounded-md bg-white p-4 shadow-[0_8px_26px_rgba(0,0,0,0.14)] lg:h-[68px] lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto">
          {categories.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setActiveCategory(category.id);
                  onCategoryChange?.(category.id);
                }}
                className={`h-10 shrink-0 rounded-md px-5 text-[14px] font-semibold transition-colors ${
                  active ? 'bg-[#c9972d] text-white' : 'text-[#151515] hover:text-[#b48721]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
        <label className="relative block w-full lg:w-[285px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              onSearch?.(event.target.value);
            }}
            placeholder="Tìm kiếm tin tức..."
            className="h-10 w-full rounded-md border border-[#e7e7e7] bg-white pl-4 pr-10 text-[14px] outline-none focus:border-[#c9972d]"
          />
          <Search className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#c9972d]" />
        </label>
      </div>
    </section>
  );
}
