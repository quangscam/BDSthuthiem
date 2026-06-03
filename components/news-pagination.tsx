import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NewsPaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export default function NewsPagination({
  currentPage = 1,
  totalPages = 10,
  onPageChange,
}: NewsPaginationProps) {
  const pages = [1, 2, 3, 4];

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
        className="grid h-9 w-9 place-items-center rounded-md border border-[#e7e7e7] bg-white text-[#777]"
        aria-label="Trang trước"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange?.(page)}
          className={`grid h-9 w-9 place-items-center rounded-md border text-[14px] font-semibold ${
            page === currentPage
              ? 'border-[#c9972d] bg-[#c9972d] text-white'
              : 'border-[#e7e7e7] bg-white text-[#151515]'
          }`}
        >
          {page}
        </button>
      ))}
      <span className="grid h-9 w-9 place-items-center rounded-md border border-[#e7e7e7] bg-white text-[14px] text-[#777]">
        ...
      </span>
      <button
        type="button"
        onClick={() => onPageChange?.(totalPages)}
        className="grid h-9 w-9 place-items-center rounded-md border border-[#e7e7e7] bg-white text-[14px] font-semibold text-[#151515]"
      >
        {totalPages}
      </button>
      <button
        type="button"
        onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
        className="grid h-9 w-9 place-items-center rounded-md border border-[#e7e7e7] bg-white text-[#777]"
        aria-label="Trang sau"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
