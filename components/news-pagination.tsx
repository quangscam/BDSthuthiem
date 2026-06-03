'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface NewsPaginationProps {
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
}

export default function NewsPagination({
  currentPage = 1,
  totalPages = 10,
  onPageChange,
}: NewsPaginationProps) {
  const pages = Array.from({ length: Math.min(7, totalPages) }, (_, i) => i + 1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center items-center gap-2 mt-12 mb-8"
    >
      <button
        onClick={() => onPageChange?.(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="flex gap-2">
        {pages.map((page) => (
          <motion.button
            key={page}
            onClick={() => onPageChange?.(page)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-10 h-10 rounded-full font-medium transition-colors ${
              page === currentPage
                ? 'bg-accent text-accent-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            {page}
          </motion.button>
        ))}
        {totalPages > 7 && (
          <>
            <span className="px-2">...</span>
            <motion.button
              onClick={() => onPageChange?.(totalPages)}
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 rounded-full font-medium bg-muted text-foreground hover:bg-muted/80 transition-colors"
            >
              {totalPages}
            </motion.button>
          </>
        )}
      </div>

      <button
        onClick={() => onPageChange?.(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </motion.div>
  )
}
