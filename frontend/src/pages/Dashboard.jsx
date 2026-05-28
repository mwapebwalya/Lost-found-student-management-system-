import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [stats, setStats] = useState({ lost: 0, found: 0 })

  useEffect(() => {
    async function load() {
      try {
        const lost = await api.get('/lost')
        const found = await api.get('/found')
        setStats({ lost: lost.data.length, found: found.data.length })
      } catch (err) {
        console.error(err)
      }
    }
    load()
  }, [])

  return (
    <div>
      <div className="bg-gradient-to-r from-sky-600 to-emerald-500 text-white p-6 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Campus Lost &amp; Found</h1>
            <p className="mt-1 text-sky-100">Quickly report items or help reconnect lost property with their owners.</p>
          </div>
          <div className="space-x-3">
            <Link to="/create-lost" className="inline-flex px-4 py-2 bg-white text-slate-900 rounded font-semibold">Report Lost</Link>
            <Link to="/create-found" className="inline-flex px-4 py-2 bg-black/10 text-white rounded font-semibold">Report Found</Link>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded shadow">
          <div className="text-sm text-slate-500">Lost items</div>
          <div className="text-3xl font-bold">{stats.lost}</div>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <div className="text-sm text-slate-500">Found items</div>
          <div className="text-3xl font-bold">{stats.found}</div>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <div className="text-sm text-slate-500">Quick Actions</div>
          <div className="mt-2"><Link to="/lost" className="text-slate-700 underline">View lost items</Link></div>
        </div>
      </div>
    </div>
  )
}
