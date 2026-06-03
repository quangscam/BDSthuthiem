'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react'

interface PricingProject {
  id: string
  name: string
  location: string
  price: number
  image: string
  badge?: string
  details: {
    units: number
    area: string
    amenities: string[]
  }
}

const projects: PricingProject[] = [
  {
    id: '1',
    name: 'The River Thủ Thiêm',
    location: 'Khu 3, Thủ Thiêm',
    price: 120,
    image: 'https://images.unsplash.com/photo-1545731173-98ad3bacc2ac?w=500&h=300&fit=crop',
    badge: 'MỚI BẢN',
    details: {
      units: 500,
      area: '45 - 250 m²',
      amenities: ['Căn hộ', 'Shophouse', 'Đứng một bàn'],
    },
  },
  {
    id: '2',
    name: 'Empire City',
    location: 'Khu 2B, Thủ Thiêm',
    price: 150,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=300&fit=crop',
    badge: 'SẮP RA MẮT',
    details: {
      units: 600,
      area: '45 - 250 m²',
      amenities: ['Căn hộ', 'Sảp ra mắt'],
    },
  },
  {
    id: '3',
    name: 'Metropole Thủ Thiêm',
    location: 'Khu 1, Thủ Thiêm',
    price: 180,
    image: 'https://images.unsplash.com/photo-1486718448742-163732cd3d3e?w=500&h=300&fit=crop',
    badge: 'MỚI BẢN',
    details: {
      units: 400,
      area: '60 - 200 m²',
      amenities: ['Căn hộ', 'Cho thuê'],
    },
  },
  {
    id: '4',
    name: 'Sala Thủ Thiêm',
    location: 'Khu 2, Thủ Thiêm',
    price: 30,
    image: 'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?w=500&h=300&fit=crop',
    badge: 'CHO THUÊ',
    details: {
      units: 300,
      area: '60 - 200 m²',
      amenities: ['Căn hộ', 'Cho thuê'],
    },
  },
]

export function PricingProjectsGrid() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) {
      newFavorites.delete(id)
    } else {
      newFavorites.add(id)
    }
    setFavorites(newFavorites)
  }

  return (
    <div className="px-6 md:px-12 lg:px-24 mb-12">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title mb-8">DỰ ÁN NỔI BẬT</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                {project.badge && (
                  <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded text-xs font-bold">
                    {project.badge}
                  </div>
                )}
              </div>

              <div className="p-4">
                <h3 className="font-bold text-foreground mb-1">{project.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{project.location}</p>

                <div className="text-lg font-bold text-accent mb-3">
                  Giá từ <span className="text-2xl">{project.price}</span> triệu/m²
                </div>

                <div className="space-y-2 text-xs text-muted-foreground mb-4">
                  {project.details.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full"></span>
                      {amenity}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 text-accent border border-accent rounded py-2 text-sm font-medium hover:bg-accent/10 transition-colors">
                    Xem chi tiết
                  </button>
                  <button
                    onClick={() => toggleFavorite(project.id)}
                    className="px-3 py-2 border border-muted rounded hover:bg-muted transition-colors"
                  >
                    <Heart
                      size={18}
                      className={favorites.has(project.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button className="border border-accent text-accent px-8 py-3 rounded-lg font-medium hover:bg-accent/10 transition-colors">
            Xem tất cả dự án
          </button>
        </div>
      </motion.div>
    </div>
  )
}
