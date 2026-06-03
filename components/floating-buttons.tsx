import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-8 right-6 z-40 grid gap-3">
      <a
        href="https://zalo.me"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#0ea5e9] px-4 text-sm font-bold text-white shadow-lg"
      >
        <MessageCircle className="h-4 w-4" />
        Zalo
      </a>
      <a
        href="tel:0944899339"
        className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#16a34a] px-4 text-sm font-bold text-white shadow-lg"
      >
        <MessageCircle className="h-4 w-4" />
        Tư vấn
      </a>
      <a
        href="tel:0944899339"
        className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#b98724] px-4 text-sm font-bold text-white shadow-lg"
      >
        <Phone className="h-4 w-4 fill-white" />
        0944 899 339
      </a>
    </div>
  );
}
