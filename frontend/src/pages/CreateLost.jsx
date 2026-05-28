import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function CreateLost() {
  const [item_name, setItemName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [location_lost, setLocation] = useState('')
  const [date_lost, setDateLost] = useState('')
  const [image, setImage] = useState(null)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const fd = new FormData()
      fd.append('item_name', item_name)
      fd.append('category', category)
      fd.append('description', description)
      fd.append('location_lost', location_lost)
      fd.append('date_lost', date_lost)
      if (image) fd.append('image', image)
      await api.post('/lost', fd)
      navigate('/lost')
    } catch (err) { console.error(err) }
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Report Lost Item</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Item name</label>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={item_name} onChange={e => setItemName(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Category</label>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={category} onChange={e => setCategory(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Description</label>
          <textarea className="mt-1 block w-full border rounded px-3 py-2" value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Location lost</label>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={location_lost} onChange={e => setLocation(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Date lost</label>
          <input type="date" className="mt-1 block w-full border rounded px-3 py-2" value={date_lost} onChange={e => setDateLost(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Image</label>
          <input type="file" className="mt-1 block w-full" onChange={e => setImage(e.target.files[0])} />
        </div>
        <div>
          <button className="inline-flex px-4 py-2 bg-slate-900 text-white rounded">Submit</button>
        </div>
      </form>
    </div>
  )
}
