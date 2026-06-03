'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Heart, ShoppingBag, Zap, Trees, Bus, Dumbbell, Briefcase } from 'lucide-react'

const categories = [
  { id: 'education', label: 'Giáo dục', icon: GraduationCap },
  { id: 'health', label: 'Y tế', icon: Heart },
  { id: 'shopping', label: 'Mua sắm', icon: ShoppingBag },
  { id: 'entertainment', label: 'Giải trí', icon: Zap },
  { id: 'parks', label: 'Công viên', icon: Trees },
  { id: 'transport', label: 'Giao thông', icon: Bus },
  { id: 'sports', label: 'Thể thao', icon: Dumbbell },
  { id: 'services', label: 'Dịch vụ', icon: Briefcase },
]

interface AmenitiesFilterProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export function AmenitiesFilter({ activeCategory, onCategoryChange }: AmenitiesFilterProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((category) => {
          const Icon = category.icon
          const isActive = activeCategory === category.id

          return (
            <motion.button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-secondary hover:bg-secondary/80 text-foreground'
              }`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <span className="text-xs md:text-sm font-medium text-center">{category.label}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
