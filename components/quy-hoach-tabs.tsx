'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export function QuyHoachTabs() {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'Tổng quan' },
    { id: 'districts', label: 'Phân khu chức năng' },
    { id: 'infrastructure', label: 'Hạ tầng giao thông' },
    { id: 'amenities', label: 'Tiện độ quy hoạch' },
    { id: 'documents', label: 'Tài liệu quy hoạch' },
  ]

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <div className="flex flex-wrap gap-0 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? 'text-accent'
                : 'text-foreground/60 hover:text-foreground'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-1 bg-accent"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="mt-6 min-h-96">
        {activeTab === 'overview' && <OverviewContent />}
        {activeTab === 'districts' && <DistrictsContent />}
        {activeTab === 'infrastructure' && <InfrastructureContent />}
        {activeTab === 'amenities' && <AmenitiesContent />}
        {activeTab === 'documents' && <DocumentsContent />}
      </div>
    </div>
  )
}

function OverviewContent() {
  return <div className="text-center text-foreground/60">Nội dung tổng quan sẽ được cập nhật</div>
}

function DistrictsContent() {
  return <div className="text-center text-foreground/60">Thông tin phân khu chức năng sẽ được cập nhật</div>
}

function InfrastructureContent() {
  return <div className="text-center text-foreground/60">Thông tin hạ tầng giao thông sẽ được cập nhật</div>
}

function AmenitiesContent() {
  return <div className="text-center text-foreground/60">Thông tin tiện ích sẽ được cập nhật</div>
}

function DocumentsContent() {
  return <div className="text-center text-foreground/60">Các tài liệu sẽ được cập nhật</div>
}
