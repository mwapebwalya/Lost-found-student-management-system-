import React, { useEffect, useRef, useState } from 'react'
import api from '../services/api'

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null)
  const [categories, setCategories] = useState({ lost: [], found: [] })
  const [monthly, setMonthly] = useState([])
  const [claims, setClaims] = useState([])
  const [processingClaim, setProcessingClaim] = useState(null)
  const catRef = useRef(null)
  const monthlyRef = useRef(null)
  const catChartRef = useRef(null)
  const monthlyChartRef = useRef(null)

  useEffect(() => {
    async function load() {
      try {
        const [ov, cat, mon] = await Promise.all([
          api.get('/admin/stats/overview'),
          api.get('/admin/stats/categories'),
          api.get('/admin/stats/monthly'),
        ])
        setOverview(ov.data)
        setCategories(cat.data)
        setMonthly(mon.data)
      } catch (err) { console.error(err) }
    }
    load()
  }, [])

  useEffect(() => {
    async function loadClaims() {
      try {
        const res = await api.get('/claims')
        setClaims(res.data)
      } catch (err) {
        console.error('Failed to load claims', err)
      }
    }
    loadClaims()
  }, [])

  useEffect(() => {
    if (!categories || !window.Chart) return
    const labels = Array.from(new Set([...(categories.lost||[]).map(r=>r.category), ...(categories.found||[]).map(r=>r.category)]))
    const lostData = labels.map(l => {
      const r = (categories.lost||[]).find(x => x.category === l)
      return r ? parseInt(r.count, 10) : 0
    })
    const foundData = labels.map(l => {
      const r = (categories.found||[]).find(x => x.category === l)
      return r ? parseInt(r.count, 10) : 0
    })
    const ctx = catRef.current && catRef.current.getContext('2d')
    if (!ctx) return
    if (catChartRef.current) catChartRef.current.destroy()
    catChartRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Lost', data: lostData, backgroundColor: 'rgba(14,165,233,0.85)' },
          { label: 'Found', data: foundData, backgroundColor: 'rgba(34,197,94,0.85)' },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false }
    })
  }, [categories])

  useEffect(() => {
    if (!monthly || !monthly.length || !window.Chart) return
    const labels = monthly.map(r => r.month)
    const lostData = monthly.map(r => parseInt(r.lost_count, 10))
    const foundData = monthly.map(r => parseInt(r.found_count, 10))
    const ctx = monthlyRef.current && monthlyRef.current.getContext('2d')
    if (!ctx) return
    if (monthlyChartRef.current) monthlyChartRef.current.destroy()
    monthlyChartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          { label: 'Lost', data: lostData, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)', fill: true },
          { label: 'Found', data: foundData, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.06)', fill: true }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false }
    })
  }, [monthly])

  if (!overview) return <div className="mt-8">Loading admin stats...</div>

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Users</div>
          <div className="text-2xl font-bold">{overview.users}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Lost items</div>
          <div className="text-2xl font-bold">{overview.lost}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Found items</div>
          <div className="text-2xl font-bold">{overview.found}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-slate-500">Claims (approved)</div>
          <div className="text-2xl font-bold">{overview.approvedClaims} ({overview.recoveryRate}%)</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow h-96">
          <h3 className="font-semibold mb-2">Category distribution</h3>
          <canvas ref={catRef} />
        </div>
        <div className="bg-white p-4 rounded shadow h-96">
          <h3 className="font-semibold mb-2">Monthly trend (last 12 months)</h3>
          <canvas ref={monthlyRef} />
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-4">Claims</h3>
        {claims.length === 0 ? (
          <div className="text-sm text-slate-500">No claims yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2">ID</th>
                  <th className="py-2">Found Item</th>
                  <th className="py-2">User</th>
                  <th className="py-2">Description</th>
                  <th className="py-2">Evidence</th>
                  <th className="py-2">Status</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {claims.map(c => (
                  <tr key={c.id} className="border-b">
                    <td className="py-2">{c.id}</td>
                    <td className="py-2">{c.found_item_id}</td>
                    <td className="py-2">{c.user_id}</td>
                    <td className="py-2">{c.proof_description}</td>
                    <td className="py-2">
                      {c.evidence_image ? <img src={c.evidence_image} alt="evidence" className="h-12 w-12 object-cover rounded" /> : <span className="text-slate-500">—</span>}
                    </td>
                    <td className="py-2">{c.status}</td>
                    <td className="py-2 space-x-2">
                      <button
                        className="px-2 py-1 bg-green-500 text-white rounded disabled:opacity-50"
                        disabled={processingClaim === c.id}
                        onClick={async () => {
                          setProcessingClaim(c.id)
                          try {
                            await api.put(`/claims/${c.id}`, { status: 'approved' })
                            const res = await api.get('/claims')
                            setClaims(res.data)
                          } catch (err) { console.error(err) }
                          setProcessingClaim(null)
                        }}
                      >
                        Approve
                      </button>
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded disabled:opacity-50"
                        disabled={processingClaim === c.id}
                        onClick={async () => {
                          setProcessingClaim(c.id)
                          try {
                            await api.put(`/claims/${c.id}`, { status: 'rejected' })
                            const res = await api.get('/claims')
                            setClaims(res.data)
                          } catch (err) { console.error(err) }
                          setProcessingClaim(null)
                        }}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
