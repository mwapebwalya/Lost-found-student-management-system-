import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import ItemCard from '../components/ItemCard'
import LoadingSkeleton from '../components/LoadingSkeleton'
import EmptyState from '../components/EmptyState'
import HowItWorks from '../components/HowItWorks'

export default function Homepage() {
  const [lost, setLost] = useState([])
  const [found, setFound] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      try {
        const [lres, fres] = await Promise.all([api.get('/lost'), api.get('/found')])
        setLost(lres.data.slice(0, 6))
        setFound(fres.data.slice(0, 6))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const onSearch = (e) => {
    e.preventDefault()
    const params = {}
    if (search) params.q = search
    if (category) params.category = category
    if (location) params.location = location
    const qs = new URLSearchParams(params).toString()
    navigate(`/lost${qs ? `?${qs}` : ''}`)
  }

  return (
    <div className="space-y-12">
      <section className="relative bg-gradient-to-br from-sky-600 to-emerald-500 text-white rounded-lg p-8 md:p-16 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">Reconnect lost items with their owners</h1>
            <p className="mt-4 text-sky-100 max-w-xl">A simple, secure platform for reporting and finding lost items across campus. Report items, search listings, and help reunite lost property.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link to="/create-lost" className="inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold shadow hover:scale-[1.02] transition">Report Lost Item</Link>
              <Link to="/create-found" className="inline-flex items-center justify-center px-6 py-3 bg-black/10 text-white rounded-lg font-semibold shadow hover:scale-[1.02] transition">Report Found Item</Link>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md">
              <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                <defs>
                  <linearGradient id="grad1" x1="0" x2="1">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#fff" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="600" height="400" rx="20" fill="url(#grad1)" />

                {/* Backpack */}
                <g transform="translate(120,90)">
                  <rect x="0" y="40" width="160" height="120" rx="20" fill="#0ea5a2" />
                  <path d="M20 40 C20 10,140 10,140 40" fill="#06b6d4" />
                  <rect x="28" y="72" width="104" height="56" rx="10" fill="#ffffff" opacity="0.06" />
                  <circle cx="80" cy="100" r="6" fill="#fff" opacity="0.6" />
                </g>

                {/* Keys */}
                <g transform="translate(330,200) rotate(-15)">
                  <circle cx="0" cy="0" r="18" fill="#f59e0b" />
                  <rect x="12" y="-6" width="40" height="8" rx="2" fill="#f59e0b" />
                  <rect x="44" y="-2" width="6" height="12" fill="#f59e0b" />
                </g>

                {/* Tag */}
                <g transform="translate(360,110) rotate(12)">
                  <rect x="0" y="0" width="110" height="52" rx="8" fill="#ef4444" />
                  <circle cx="18" cy="26" r="6" fill="#fff" opacity="0.9" />
                  <rect x="36" y="12" width="58" height="6" rx="3" fill="#fff" opacity="0.6" />
                  <rect x="36" y="26" width="42" height="6" rx="3" fill="#fff" opacity="0.6" />
                </g>

                {/* Magnifier */}
                <g transform="translate(260,120)">
                  <circle cx="0" cy="0" r="44" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="6" />
                  <rect x="30" y="30" width="60" height="12" rx="6" transform="rotate(40 30 30)" fill="#fff" opacity="0.9" />
                </g>

                {/* Accent dots */}
                <g fill="#fff" opacity="0.6">
                  <circle cx="520" cy="320" r="4" />
                  <circle cx="480" cy="60" r="3" />
                  <circle cx="70" cy="320" r="3" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto -mt-10 relative z-10">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <form onSubmit={onSearch} className="flex flex-col sm:flex-row gap-3">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items, e.g. " className="flex-1 px-4 py-3 border rounded-lg outline-none" />
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-48 px-4 py-3 border rounded-lg">
              <option value="">All categories</option>
              <option>Phone</option>
              <option>Wallet</option>
              <option>Keys</option>
              <option>Bag</option>
            </select>
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" className="w-48 px-4 py-3 border rounded-lg" />
            <button className="px-6 py-3 bg-slate-900 text-white rounded-lg">Search</button>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Recent Lost Items</h2>
          <Link to="/lost" className="text-slate-600 hover:underline">View all</Link>
        </div>
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : (lost.length === 0 ? <EmptyState title="No lost items yet" description="No items have been reported lost." ctaText="Report a lost item" ctaLink="/create-lost" /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lost.map(i => <ItemCard key={i.id} item={i} variant="lost" />)}
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Recent Found Items</h2>
          <Link to="/found" className="text-slate-600 hover:underline">View all</Link>
        </div>
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : (found.length === 0 ? <EmptyState title="No found items yet" description="No items have been reported found." ctaText="Report found item" ctaLink="/create-found" /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {found.map(i => <ItemCard key={i.id} item={i} variant="found" />)}
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto">
        <HowItWorks />
      </section>

      <section className="max-w-7xl mx-auto p-6 text-center">
        <div className="bg-sky-50 rounded-lg p-8">
          <h3 className="text-xl font-semibold">Help us reunite lost items</h3>
          <p className="mt-2 text-slate-600">Report an item or browse listings — your action can make someone's day.</p>
          <div className="mt-4 flex justify-center gap-3">
            <Link to="/create-lost" className="px-5 py-3 bg-slate-900 text-white rounded-lg">Report Lost</Link>
            <Link to="/create-found" className="px-5 py-3 bg-emerald-600 text-white rounded-lg">Report Found</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
