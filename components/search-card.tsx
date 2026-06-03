'use client';

import { Building2, ChevronDown, MapPin, Ruler, Search, WalletCards } from 'lucide-react';

const filters = [
  { icon: MapPin, label: 'Loại bất động sản', value: 'Chọn loại' },
  { icon: Building2, label: 'Khu vực', value: 'Chọn khu vực' },
  { icon: WalletCards, label: 'Mức giá', value: 'Chọn mức giá' },
  { icon: Ruler, label: 'Diện tích', value: 'Chọn diện tích' },
];

export default function SearchCard() {
  return (
    <section className="relative z-20 -mt-9 px-5">
      <div className="mx-auto flex max-w-[1120px] flex-col overflow-hidden rounded-lg bg-white shadow-[0_12px_34px_rgba(0,0,0,0.12)] md:h-[72px] md:flex-row">
        {filters.map((filter) => {
          const Icon = filter.icon;
          return (
            <button
              key={filter.label}
              type="button"
              className="flex min-h-[72px] flex-1 items-center gap-4 border-b border-[#ececec] px-6 text-left md:border-b-0 md:border-r"
            >
              <Icon className="h-5 w-5 shrink-0 text-[#1d1d1d]" />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-medium text-[#4f4f4f]">{filter.label}</span>
                <span className="mt-1 block text-[14px] text-[#222]">{filter.value}</span>
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#777]" />
            </button>
          );
        })}
        <div className="grid min-h-[72px] place-items-center px-5">
          <button className="flex h-11 min-w-[116px] items-center justify-center gap-2 rounded-md bg-[#c9972d] px-6 text-sm font-bold text-white">
            <Search className="h-4 w-4" />
            Tìm kiếm
          </button>
        </div>
      </div>
    </section>
  );
}
