import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'

export default function Register() {
  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [studentId, setStudentId] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      const res = await api.post('/auth/register', { fullname, email, password, student_id: studentId })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
        <div className="flex items-center space-x-3 mb-4">
          <div className="h-10 w-10 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">LF</div>
          <div>
            <h2 className="text-2xl font-semibold">Create an account</h2>
            <p className="text-sm text-slate-500">Get started — it's free and simple.</p>
          </div>
        </div>
        {error && <div className="mb-4 text-sm text-red-600" role="alert">{error}</div>}
        <form onSubmit={submit} className="space-y-4" aria-label="Register form">
          <div>
            <label className="block text-sm font-medium text-slate-700">Full name</label>
            <input type="text" required aria-label="Full name" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={fullname} onChange={e => setFullname(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input type="email" required aria-label="Email" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Student ID</label>
            <input type="text" required aria-label="Student ID" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={studentId} onChange={e => setStudentId(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input type="password" required aria-label="Password" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={password} onChange={e => setPassword(e.target.value)} />
            <div className="text-xs text-slate-500 mt-1">Minimum 8 characters.</div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Confirm password</label>
            <input type="password" required aria-label="Confirm password" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          </div>
          <div>
            <button type="submit" disabled={loading} className="w-full inline-flex justify-center px-4 py-2 bg-slate-900 text-white rounded-md disabled:opacity-50">
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </div>
        </form>
        <div className="mt-4 text-sm text-slate-600">Already have an account? <Link to="/login" className="text-slate-900 font-medium hover:underline">Sign in</Link></div>
      </div>
    </div>
  )
}
