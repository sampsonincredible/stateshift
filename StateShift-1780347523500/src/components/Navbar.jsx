import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Truck, LogOut, User } from 'lucide-react'

export default function Navbar() {
  const navigate = useNavigate()

  let user = null
  try {
    const raw = localStorage.getItem('user')
    if (raw) user = JSON.parse(raw)
  } catch {}

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/', { replace: true })
  }

  const roleLabel = user?.role === 'customer' ? 'Customer' : 'Rider'
  const roleBg = user?.role === 'customer'
    ? 'bg-blue-100 text-blue-700'
    : 'bg-orange-100 text-orange-700'

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] flex items-center justify-center shadow">
              <Truck className="w-5 h-5 text-[#F97316]" />
            </div>
            <span className="text-[#0F172A] font-bold text-xl tracking-tight">
              Swift<span className="text-[#F97316]">Deliver</span>
            </span>
          </div>

          {/* Right side */}
          {user && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <div className="w-7 h-7 rounded-full bg-[#0F172A] flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-600 text-slate-800 leading-tight font-semibold">{user.name}</p>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${roleBg}`}>
                    {roleLabel}
                    {user.vehicleType && ` · ${user.vehicleType}`}
                  </span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all duration-150 border border-transparent hover:border-red-100"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
