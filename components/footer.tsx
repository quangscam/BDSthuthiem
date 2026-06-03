'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 md:pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TT</span>
              </div>
              THỨ THIÊM
            </h3>
            <p className="text-white/70 text-sm mb-4">
              Trung tâm mới của TP.Hồ Chí Minh với kiến trúc hiện đại và tiện ích đẳng cấp.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-accent/20 hover:bg-accent rounded-lg flex items-center justify-center transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-accent/20 hover:bg-accent rounded-lg flex items-center justify-center transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-accent/20 hover:bg-accent rounded-lg flex items-center justify-center transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Thông tin</h4>
            <ul className="space-y-2">
              {['Trang chủ', 'Quy hoạch', 'Dự án', 'Tin tức', 'Liên hệ'].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-white/70 hover:text-accent transition-colors text-sm"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Dịch vụ</h4>
            <ul className="space-y-2">
              {['Mua bán', 'Cho thuê', 'Tư vấn đầu tư', 'Quản lý tài sản', 'Định giá'].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-white/70 hover:text-accent transition-colors text-sm"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">Điện thoại</p>
                  <a
                    href="tel:0944899339"
                    className="text-accent font-semibold hover:underline"
                  >
                    0944 899 339
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">Email</p>
                  <a
                    href="mailto:info@tuthiem.com"
                    className="text-accent font-semibold hover:underline"
                  >
                    info@tuthiem.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/70 text-sm">Địa chỉ</p>
                  <p className="text-accent font-semibold">
                    Thủ Thiêm, TP.HCM
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 text-sm text-center md:text-left">
            &copy; 2024 Thủ Thiêm Urban Center. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-white/70 hover:text-accent transition-colors text-sm"
            >
              Chính sách bảo mật
            </Link>
            <Link
              href="#"
              className="text-white/70 hover:text-accent transition-colors text-sm"
            >
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
