'use client';

import { MapPin, Home, DollarSign, Zap } from 'lucide-react';
import { useState } from 'react';

export default function SearchCard() {
  const [formData, setFormData] = useState({
    location: '',
    area: '',
    price: '',
    type: '',
  });

  return (
    <div className="relative -mt-12 mx-4 sm:mx-6 lg:mx-8 mb-12">
      <div className="glass-effect rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                Loại bất động sản
              </div>
            </label>
            <select
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="w-full px-4 py-2.5 bg-white/50 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
            >
              <option value="">Chọn loại</option>
              <option value="apartment">Căn hộ</option>
              <option value="office">Văn phòng</option>
              <option value="retail">Bán lẻ</option>
            </select>
          </div>

          {/* Area */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-accent" />
                Khu vực
              </div>
            </label>
            <select
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className="w-full px-4 py-2.5 bg-white/50 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
            >
              <option value="">Chọn khu vực</option>
              <option value="area1">Khu 1</option>
              <option value="area2">Khu 2</option>
              <option value="area3">Khu 3</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-accent" />
                Mức giá
              </div>
            </label>
            <select
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="w-full px-4 py-2.5 bg-white/50 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
            >
              <option value="">Chọn mức giá</option>
              <option value="under-1b">Dưới 1 tỷ</option>
              <option value="1-3b">1 - 3 tỷ</option>
              <option value="above-3b">Trên 3 tỷ</option>
            </select>
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" />
                Diện tích
              </div>
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className="w-full px-4 py-2.5 bg-white/50 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
            >
              <option value="">Chọn diện tích</option>
              <option value="50-100">50 - 100m²</option>
              <option value="100-200">100 - 200m²</option>
              <option value="above-200">Trên 200m²</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <button className="w-full mt-4 luxury-button-primary rounded-lg">
          Tìm kiếm
        </button>
      </div>
    </div>
  );
}
