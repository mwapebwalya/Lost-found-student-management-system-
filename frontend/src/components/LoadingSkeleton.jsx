import React from 'react'

function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg p-4 shadow animate-pulse">
      <div className="h-40 bg-slate-200 rounded mb-4" />
      <div className="h-4 bg-slate-200 rounded mb-2 w-3/4" />
      <div className="h-3 bg-slate-200 rounded mb-2 w-1/2" />
      <div className="h-3 bg-slate-200 rounded w-1/3" />
    </div>
  )
}

export default function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  )
}
