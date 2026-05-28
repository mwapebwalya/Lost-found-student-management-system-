import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ fullname: '', student_id: '', email: '', currentPassword: '', newPassword: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/user/profile');
        setProfile(res.data);
        setForm({ fullname: res.data.fullname || '', student_id: res.data.student_id || '', email: res.data.email || '', currentPassword: '', newPassword: '' });
      } catch (e) {
        console.error(e);
      } finally { setLoading(false); }
    };
    load();
  }, []);

  const handleChange = (e) => setForm(s => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.student_id) return alert('Student ID is required');
    try {
      const payload = { fullname: form.fullname, student_id: form.student_id, email: form.email };
      if (form.newPassword) { payload.currentPassword = form.currentPassword; payload.newPassword = form.newPassword; }
      const res = await api.put('/user/profile', payload);
      setProfile(res.data);
      const stored = JSON.parse(localStorage.getItem('user') || 'null');
      if (stored) { stored.fullname = res.data.fullname; localStorage.setItem('user', JSON.stringify(stored)); }
      alert('Profile updated');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm">Full Name</label>
          <input name="fullname" value={form.fullname} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Student ID (required)</label>
          <input name="student_id" value={form.student_id} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Change Password</label>
          <input name="currentPassword" type="password" placeholder="Current password" value={form.currentPassword} onChange={handleChange} className="w-full border px-3 py-2 rounded mb-2" />
          <input name="newPassword" type="password" placeholder="New password" value={form.newPassword} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
        </div>
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-slate-900 text-white rounded">Save Changes</button>
        </div>
      </form>
    </div>
  )
}
