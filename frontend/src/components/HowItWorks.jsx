import React from 'react'

export default function HowItWorks() {
  const steps = [
    { title: 'Report an item', desc: 'Quickly submit a lost or found report with details and an image.' },
    { title: 'Search listings', desc: 'Use search and filters to find matching items near you.' },
    { title: 'Contact/Claim', desc: 'Connect via the platform to confirm ownership and arrange handoff.' },
  ]

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-2xl font-semibold mb-4">How it works</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {steps.map((s, i) => (
          <div key={i} className="flex flex-col items-center text-center p-4">
            <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl mb-3">{i+1}</div>
            <div className="font-semibold">{s.title}</div>
            <div className="text-sm text-slate-600 mt-2">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
