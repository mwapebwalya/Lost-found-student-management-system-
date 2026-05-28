import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ItemCard({ item, variant = 'lost' }) {
  const base = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const [expanded, setExpanded] = useState(false)
  const created = item.created_at ? new Date(item.created_at).toLocaleDateString() : ''
  const shortDesc = item.description && item.description.length > 120 ? item.description.slice(0, 120) + '...' : item.description

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition mb-4">
      <div className="relative">
        {item.image_url ? (
          <img src={`${base}${item.image_url}`} className="w-full h-48 object-cover" alt={item.item_name} />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-600">No image</div>
        )}
        <div className={`absolute top-3 left-3 bg-white/90 text-xs px-2 py-1 rounded ${variant === 'lost' ? 'text-red-600' : variant === 'found' ? 'text-emerald-600' : ''}`}>{item.category}</div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-slate-900">{item.item_name}</h3>
          <div className="text-sm text-slate-500">{created}</div>
        </div>
        <p className="text-sm text-slate-600 mt-2">{shortDesc}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-slate-500">{item.location_lost || item.location_found}</div>
          <div className="flex items-center space-x-2">
            <Link to={`/item/${variant}/${item.id}`} className="px-3 py-1 bg-slate-900 text-white rounded text-sm">View</Link>
            {item.status === 'claimed' ? (
              <span className="text-sm text-amber-600">Claimed</span>
            ) : (
              <span className={`text-sm ${variant === 'lost' ? 'text-red-600' : 'text-emerald-600'}`}>{variant === 'lost' ? 'Lost' : 'Found'}</span>
            )}
          </div>
        </div>
        {expanded && (
          <div className="mt-3 text-sm text-slate-700 border-t pt-3">
            <div>{item.description}</div>
            <div className="mt-3">
              <Link to={`/item/${variant}/${item.id}`} className="px-3 py-1 bg-emerald-600 text-white rounded">View details</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
