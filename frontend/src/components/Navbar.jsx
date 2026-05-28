import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [unread, setUnread] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef();

  useEffect(() => {
    let mounted = true;
    const fetchCount = async () => {
      try {
        if (!user) return setUnread(0);
        const res = await api.get('/notifications/unread/count');
        if (mounted) setUnread(res.data.count || 0);
      } catch (e) {
        // ignore
      }
    };
    fetchCount();
    const id = setInterval(fetchCount, 30000);
    return () => { mounted = false; clearInterval(id); };
  }, []);

  useEffect(() => {
    function onClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data || []);
      const unreadCount = (res.data || []).filter(n => !n.is_read).length;
      setUnread(unreadCount);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleDropdown = async () => {
    const next = !dropdownOpen;
    setDropdownOpen(next);
    if (next) await fetchNotifications();
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(n => n.map(x => x.id === id ? { ...x, is_read: true } : x));
      setUnread(n => Math.max(0, n - 1));
    } catch (e) { console.error(e); }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query) return navigate('/lost');
    navigate(`/lost?q=${encodeURIComponent(query)}`)
    setQuery('')
    setOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-6">
            <Link to="/" className="text-xl font-semibold text-slate-900 flex items-center space-x-3">
              <div className="h-8 w-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">LF</div>
              <span>Campus Lost &amp; Found</span>
            </Link>

              <div className="hidden md:flex bg-slate-100 rounded-lg px-3 py-1 items-center">
              <form onSubmit={handleSearch} className="flex items-center space-x-2">
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search items, locations..." className="bg-transparent outline-none text-sm w-72" />
                <button className="text-sm text-slate-600">Search</button>
              </form>
            </div>
          </div>

          <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3 text-sm">
              <Link to="/" className="text-slate-600 hover:text-slate-900">Home</Link>
              <Link to="/lost" className="text-slate-600 hover:text-slate-900">Lost Items</Link>
              <Link to="/found" className="text-slate-600 hover:text-slate-900">Found Items</Link>
              <Link to="/create-lost" className="text-slate-600 hover:text-slate-900">Report Item</Link>
              <Link to="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
            </div>

            {user ? (
              <>
                <div className="hidden md:flex items-center space-x-3">
                  <div className="relative" ref={dropdownRef}>
                    <button onClick={toggleDropdown} className="p-2 rounded-full text-slate-600 hover:bg-slate-100 relative" title="Notifications">
                      <span>🔔</span>
                      {unread > 0 && <span className="absolute -top-2 -right-1 bg-rose-500 text-white text-xs rounded-full px-1.5">{unread}</span>}
                    </button>
                    {dropdownOpen && (
                      <div className="absolute right-0 mt-2 w-80 bg-white border rounded shadow-lg z-50">
                        <div className="p-3 border-b flex items-center justify-between">
                          <strong>Notifications</strong>
                          <Link to="/notifications" onClick={() => setDropdownOpen(false)} className="text-sm text-sky-600">View all</Link>
                        </div>
                        <div className="max-h-64 overflow-auto">
                          {notifications.length === 0 && <div className="p-4 text-sm text-slate-500">No notifications</div>}
                          {notifications.slice(0,8).map(n => (
                            <div key={n.id} className={`p-3 hover:bg-slate-50 flex justify-between ${n.is_read ? 'opacity-70' : ''}`}>
                              <div>
                                <div className="text-sm">{n.message}</div>
                                <div className="text-xs text-slate-400 mt-1">{new Date(n.created_at).toLocaleString()}</div>
                              </div>
                              <div className="flex flex-col items-end">
                                {!n.is_read && <button onClick={() => markAsRead(n.id)} className="text-xs text-sky-600 mb-2">Mark</button>}
                                {n.metadata && (n.metadata.itemId) && (
                                  <Link to={`/item/${n.type && n.type.includes('found') ? 'found' : 'lost'}/${n.metadata.itemId}`} onClick={() => setDropdownOpen(false)} className="text-xs text-slate-600">Open</Link>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <Link to="/profile" className="text-slate-600 hover:text-slate-900">Profile</Link>
                  {user.role === 'admin' && <Link to="/admin" className="text-slate-600 hover:text-slate-900">Admin</Link>}
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 text-sm">{user.fullname ? user.fullname.charAt(0) : 'U'}</div>
                    <span className="text-slate-700">{user.fullname}</span>
                  </div>
                  <button className="px-3 py-1.5 bg-slate-900 text-white rounded" onClick={handleLogout}>Logout</button>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link to="/login" className="text-slate-600 hover:text-slate-900">Login</Link>
                <Link to="/register" className="ml-2 inline-flex items-center px-3 py-1.5 bg-slate-900 text-white rounded">Register</Link>
              </div>
            )}

            <div className="md:hidden">
              <button onClick={() => setOpen(o => !o)} className="p-2 rounded-md bg-slate-100">☰</button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-4 py-3 space-y-3">
          <form onSubmit={handleSearch} className="flex">
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search items, locations..." className="w-full px-2 py-1 rounded border" />
            <button className="ml-2 px-3 py-1 bg-slate-900 text-white rounded">Go</button>
          </form>
          <div className="pt-2">
            <Link to="/" className="block py-1">Home</Link>
            <Link to="/lost" className="block py-1">Lost Items</Link>
            <Link to="/found" className="block py-1">Found Items</Link>
            <Link to="/create-lost" className="block py-1">Report Item</Link>
            <a href="#contact" className="block py-1">Contact</a>
            {user ? (
              <>
                {user.role === 'admin' && <Link to="/admin" className="block py-1">Admin</Link>}
                <button onClick={handleLogout} className="w-full text-left py-1">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-1">Login</Link>
                <Link to="/register" className="block py-1">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
