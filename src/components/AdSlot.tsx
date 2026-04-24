import React from 'react'

interface AdSlotProps {
  position: 'header' | 'sidebar' | 'content' | 'footer'
  className?: string
}

export default function AdSlot({ position, className = '' }: AdSlotProps) {
  const getAdContent = () => {
    switch (position) {
      case 'header':
        return (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="text-sm text-blue-600 font-medium">Advertisement</div>
            <div className="text-xs text-blue-500 mt-1">728x90 Header Banner</div>
          </div>
        )
      case 'sidebar':
        return (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center sticky top-20">
            <div className="text-sm text-green-600 font-medium">Advertisement</div>
            <div className="text-xs text-green-500 mt-1">300x250 Sidebar Ad</div>
          </div>
        )
      case 'content':
        return (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center my-6">
            <div className="text-sm text-yellow-600 font-medium">Advertisement</div>
            <div className="text-xs text-yellow-500 mt-1">468x60 In-Content Ad</div>
          </div>
        )
      case 'footer':
        return (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <div className="text-sm text-purple-600 font-medium">Advertisement</div>
            <div className="text-xs text-purple-500 mt-1">728x90 Footer Banner</div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className={`ad-slot ${className}`}>
      {getAdContent()}
    </div>
  )
}
