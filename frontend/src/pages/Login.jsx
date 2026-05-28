import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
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
            <h2 className="text-2xl font-semibold">Welcome back</h2>
            <p className="text-sm text-slate-500">Sign in to your account</p>
          </div>
        </div>
        {error && <div className="mb-4 text-sm text-red-600" role="alert">{error}</div>}
        <form onSubmit={submit} className="space-y-4" aria-label="Login form">
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input type="email" required aria-label="Email" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input type="password" required aria-label="Password" className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <div className="flex items-center justify-between">
            <Link to="/forgot" className="text-sm text-slate-600 hover:underline">Forgot password?</Link>
            <button type="submit" disabled={loading} className="ml-2 inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-md disabled:opacity-50">
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </div>
        </form>
        <div className="mt-4 text-sm text-slate-600">Don't have an account? <Link to="/register" className="text-slate-900 font-medium hover:underline">Create one</Link></div>
      </div>
    </div>
  )
}
