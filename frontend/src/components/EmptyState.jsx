import React from 'react'
import { Link } from 'react-router-dom'

export default function EmptyState({ title, description, ctaText, ctaLink }) {
  return (
    <div className="bg-white rounded-lg shadow p-8 text-center">
      <div className="mx-auto w-40 h-40 flex items-center justify-center bg-slate-50 rounded-full mb-4">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h18v18H3z"/><path d="M8 7v10"/><path d="M16 7v10"/></svg>
      </div>
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-sm text-slate-600 mt-2">{description}</p>
      {ctaText && ctaLink && (
        <div className="mt-4">
          <Link to={ctaLink} className="px-4 py-2 bg-slate-900 text-white rounded-lg">{ctaText}</Link>
        </div>
      )}
    </div>
  )
}
