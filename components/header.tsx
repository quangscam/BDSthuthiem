'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Quy hoạch', href: '/quy-hoach' },
    { label: 'Tiện ích', href: '/tien-ich' },
    { label: 'Giá bán', href: '/gia-ban' },
    { label: 'Giá thuê', href: '/gia-thue' },
    { label: 'Tin cập nhật', href: '/tin-cap-nhat' },
    { label: 'Liên hệ', href: '/lien-he' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSticky ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">TT</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-primary font-bold text-lg">THỨ THIÊM</span>
              <span className="text-accent text-xs">Urban Center</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-primary hover:text-accent transition-colors text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:0944899339"
              className="text-primary hover:text-accent transition-colors text-sm font-medium"
            >
              ☎ 0944 899 339
            </a>
            <button className="luxury-button-primary rounded-lg">
              Liên hệ tư vấn
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-primary hover:bg-accent hover:text-white rounded transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:0944899339"
              className="block px-4 py-2 text-primary hover:bg-accent hover:text-white rounded transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ☎ 0944 899 339
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
