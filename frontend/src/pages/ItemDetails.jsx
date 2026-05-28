import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../services/api'
import ItemCard from '../components/ItemCard'

export default function ItemDetails() {
  const { type, id } = useParams()
  const [item, setItem] = useState(null)
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(true)
  const [claiming, setClaiming] = useState(false)
  const [proof, setProof] = useState(null)
  const [desc, setDesc] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/${type}/${id}`)
        setItem(res.data)
        if (res.data.category) {
          const sim = await api.get(`/${type}`, { params: { category: res.data.category } })
          setSimilar(sim.data.filter(s => s.id !== res.data.id).slice(0,4))
        }
      } catch (err) { console.error(err) } finally { setLoading(false) }
    }
    load()
  }, [type, id])

  const submitClaim = async (e) => {
    e.preventDefault()
    if (!item) return
    try {
      setClaiming(true)
      const fd = new FormData()
      fd.append('found_item_id', item.id)
      fd.append('proof_description', desc)
      if (proof) fd.append('evidence_image', proof)
      await api.post('/claims', fd)
      alert('Claim submitted')
    } catch (err) { console.error(err); alert('Failed to submit claim') }
    setClaiming(false)
  }

  if (loading) return <div className="mt-8">Loading...</div>
  if (!item) return <div className="mt-8">Item not found</div>

  return (
    <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white rounded shadow p-4">
        {item.image_url ? <img src={`${(import.meta.env.VITE_API_URL||'http://localhost:5000')}${item.image_url}`} className="w-full h-96 object-cover rounded" /> : <div className="w-full h-96 bg-slate-100 rounded" />}
        <h2 className="text-2xl font-semibold mt-4">{item.item_name}</h2>
        <div className="text-sm text-slate-500 mt-1">{item.location_lost || item.location_found} • {item.date_lost || item.date_found}</div>
        <p className="mt-4 text-slate-700">{item.description}</p>
        <div className="mt-6">
          {type === 'found' ? (
            <div className="bg-slate-50 p-4 rounded">
              <h4 className="font-semibold">Claim this item</h4>
              <form onSubmit={submitClaim} className="space-y-3 mt-3">
                <div>
                  <label className="text-sm">Proof description</label>
                  <textarea className="w-full border rounded px-3 py-2" value={desc} onChange={e=>setDesc(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm">Evidence image</label>
                  <input type="file" className="block mt-1" onChange={e=>setProof(e.target.files[0])} />
                </div>
                <div>
                  <button className="px-4 py-2 bg-emerald-600 text-white rounded" disabled={claiming}>{claiming ? 'Submitting...' : 'Submit Claim'}</button>
                </div>
              </form>
            </div>
          ) : (
            <div className="p-4 bg-amber-50 rounded">If you found this item, please use the <Link to="/create-found" className="underline">Report Found</Link> form to provide details so the owner can be contacted.</div>
          )}
        </div>
      </div>
      <aside className="bg-white rounded shadow p-4">
        <div className="text-sm text-slate-500">Details</div>
        <div className="mt-3">
          <div><strong>Category:</strong> {item.category}</div>
          <div className="mt-2"><strong>Status:</strong> {item.status}</div>
          <div className="mt-2"><strong>Reported:</strong> {new Date(item.created_at).toLocaleString()}</div>
        </div>
        {similar && similar.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold">Similar items</h4>
            <div className="mt-3 space-y-3">
              {similar.map(s => <ItemCard key={s.id} item={s} variant={type} />)}
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
