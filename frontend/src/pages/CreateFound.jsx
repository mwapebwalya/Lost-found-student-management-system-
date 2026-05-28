import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function CreateFound() {
  const [item_name, setItemName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [location_found, setLocation] = useState('')
  const [date_found, setDateFound] = useState('')
  const [image, setImage] = useState(null)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const fd = new FormData()
      fd.append('item_name', item_name)
      fd.append('category', category)
      fd.append('description', description)
      fd.append('location_found', location_found)
      fd.append('date_found', date_found)
      if (image) fd.append('image', image)
      await api.post('/found', fd)
      navigate('/found')
    } catch (err) { console.error(err) }
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Report Found Item</h2>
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
          <label className="block text-sm font-medium text-slate-700">Location found</label>
          <input className="mt-1 block w-full border rounded px-3 py-2" value={location_found} onChange={e => setLocation(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Date found</label>
          <input type="date" className="mt-1 block w-full border rounded px-3 py-2" value={date_found} onChange={e => setDateFound(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Image</label>
          <input type="file" className="mt-1 block w-full" onChange={e => setImage(e.target.files[0])} />
        </div>
        <div>
          <button className="inline-flex px-4 py-2 bg-emerald-600 text-white rounded">Submit</button>
        </div>
      </form>
    </div>
  )
}
