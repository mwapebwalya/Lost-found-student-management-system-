import React, { useEffect, useState } from 'react'
import api from '../services/api'
import ItemCard from '../components/ItemCard'
import { Link, useSearchParams } from 'react-router-dom'

export default function FoundItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [query, setQuery] = useState(q)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const params = {}
        if (q) params.item_name = q
        const res = await api.get('/found', { params })
        setItems(res.data)
      } catch (err) { console.error(err) } finally { setLoading(false) }
    }
    load()
  }, [q])

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Found Items</h2>
          <div className="text-sm text-slate-500">Browse items found on campus to reunite with owners</div>
        </div>
        <div className="flex items-center space-x-3">
          <form onSubmit={(e) => { e.preventDefault(); setSearchParams({ q: query }); }} className="hidden sm:flex">
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search items or locations" className="px-3 py-1 rounded border" />
            <button className="ml-2 px-3 py-1 bg-slate-900 text-white rounded">Search</button>
          </form>
          <Link to="/create-found" className="inline-flex px-3 py-2 bg-emerald-600 text-white rounded">Report Found Item</Link>
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="bg-white rounded-lg p-4 shadow animate-pulse h-56" />)}
          </div>
        ) : (
          items.length === 0 ? (
            <div className="">
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <div className="mb-4 text-slate-600">No found items yet.</div>
                <Link to="/create-found" className="px-4 py-2 bg-emerald-600 text-white rounded">Report a found item</Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map(i => <ItemCard key={i.id} item={i} variant="found" />)}
            </div>
          )
        )}
      </div>
    </div>
  )
}
