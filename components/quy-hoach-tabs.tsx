'use client';

import { useState } from 'react';

const tabs = [
  'Tổng quan',
  'Phân khu chức năng',
  'Hạ tầng giao thông',
  'Tiến độ quy hoạch',
  'Tài liệu quy hoạch',
];

export function QuyHoachTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="relative z-20 -mt-10 mb-8 px-5">
      <div className="mx-auto flex max-w-[1040px] overflow-x-auto rounded-md bg-white shadow-[0_8px_26px_rgba(0,0,0,0.14)]">
        {tabs.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative h-[64px] min-w-[180px] flex-1 px-6 text-center text-[15px] font-semibold transition-colors ${
                active ? 'text-[#b48721]' : 'text-[#222] hover:text-[#b48721]'
              }`}
            >
              {tab}
              {active && (
                <span className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-[#c9972d]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
