'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, X } from 'lucide-react';

export default function FloatingButtons() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.a
              href="https://zalo.me"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: -80 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              transition={{ duration: 0.3, type: 'spring' }}
              className="absolute bottom-0 right-0 w-14 h-14 bg-blue-400 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg transition-all"
              title="Zalo"
            >
              <MessageCircle className="w-6 h-6" />
            </motion.a>

            <motion.a
              href="tel:0944899339"
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: -160 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              transition={{ duration: 0.3, type: 'spring', delay: 0.05 }}
              className="absolute bottom-0 right-0 w-14 h-14 bg-green-400 hover:bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg transition-all"
              title="Gọi ngay"
            >
              <Phone className="w-6 h-6" />
            </motion.a>
          </>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 bg-accent hover:bg-accent/90 text-white rounded-full flex items-center justify-center shadow-xl transition-all relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
