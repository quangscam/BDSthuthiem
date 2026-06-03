'use client';

import Link from 'next/link';
import { Menu, Phone, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const menuItems = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Quy hoạch', href: '/quy-hoach' },
  { label: 'Tiện ích', href: '/tien-ich' },
  { label: 'Giá bán', href: '/gia-ban' },
  { label: 'Giá thuê', href: '/gia-thue' },
  { label: 'Tin cập nhật', href: '/tin-cap-nhat' },
  { label: 'Liên hệ', href: '/lien-he' },
];

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

interface HeaderProps {
  variant?: 'dark' | 'light';
}

export default function Header({ variant = 'dark' }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const light = variant === 'light';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-sm ${
        light
          ? 'border-[#ededed] bg-white/96 shadow-[0_2px_14px_rgba(0,0,0,0.04)]'
          : 'border-white/10 bg-[#071421]/55'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1480px] items-center justify-between px-5 lg:px-8">
        <Link href="/" className={`flex items-center gap-3 ${light ? 'text-[#101820]' : 'text-white'}`}>
          <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-white/80 bg-[#c3972e] text-xl font-black text-[#102033] shadow-sm">
            TT
          </div>
          <div className="leading-none">
            <div className="font-serif text-[22px] font-bold tracking-wide text-[#d7a83b]">
              THU THIEM
            </div>
            <div className={`text-center text-[11px] font-semibold tracking-[0.24em] ${light ? 'text-[#1c2730]/80' : 'text-white/85'}`}>
              URBAN
            </div>
            <div className={`mt-1 text-[11px] ${light ? 'text-[#1c2730]/60' : 'text-white/75'}`}>
              Tầm nhìn mới, giá trị vươn xa
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {menuItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-2 text-[15px] font-semibold transition-colors ${
                  active
                    ? 'text-[#d7a83b]'
                    : light
                      ? 'text-[#111] hover:text-[#d7a83b]'
                      : 'text-white hover:text-[#d7a83b]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#d7a83b]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:0944899339"
            className={`flex h-10 items-center gap-2 rounded-md border border-[#d7a83b]/70 px-4 text-sm font-bold ${
              light ? 'text-[#151515]' : 'text-white'
            }`}
          >
            <Phone className="h-4 w-4 fill-[#d7a83b] text-[#d7a83b]" />
            0944 899 339
          </a>
          <Link
            href="/lien-he"
            className="grid h-10 place-items-center rounded-md bg-[#c9972d] px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(201,151,45,0.3)]"
          >
            Liên hệ tư vấn
          </Link>
        </div>

        <button
          type="button"
          className={`grid h-10 w-10 place-items-center rounded-md border lg:hidden ${
            light ? 'border-[#d7a83b]/50 text-[#151515]' : 'border-white/30 text-white'
          }`}
          onClick={() => setOpen((value) => !value)}
          aria-label="Mở menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className={`border-t px-5 py-4 lg:hidden ${
            light ? 'border-[#ededed] bg-white' : 'border-white/10 bg-[#071421]/95'
          }`}
        >
          <div className="mx-auto grid max-w-[1480px] gap-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-semibold ${
                  isActive(pathname, item.href)
                    ? 'bg-white/10 text-[#d7a83b]'
                    : light
                      ? 'text-[#151515] hover:bg-[#f4f4f4]'
                      : 'text-white hover:bg-white/10'
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
