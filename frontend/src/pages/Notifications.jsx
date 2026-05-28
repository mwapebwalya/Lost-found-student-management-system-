import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/notifications');
        setItems(res.data || []);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    load();
  }, []);

  const mark = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setItems(i => i.map(x => x.id === id ? { ...x, is_read: true } : x));
    } catch (e) { console.error(e); }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      {items.length === 0 && <div className="text-sm text-slate-500">You have no notifications.</div>}
      <div className="space-y-3">
        {items.map(n => (
          <div key={n.id} className={`p-3 border rounded flex justify-between ${n.is_read ? 'opacity-70' : ''}`}>
            <div>
              <div className="text-sm">{n.message}</div>
              <div className="text-xs text-slate-400">{new Date(n.created_at).toLocaleString()}</div>
            </div>
            <div className="flex flex-col items-end">
              {!n.is_read && <button onClick={() => mark(n.id)} className="text-xs text-sky-600 mb-2">Mark as read</button>}
              {n.metadata && n.metadata.itemId && (
                <Link to={`/item/${n.type && n.type.includes('found') ? 'found' : 'lost'}/${n.metadata.itemId}`} className="text-xs text-slate-600">Open item</Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
