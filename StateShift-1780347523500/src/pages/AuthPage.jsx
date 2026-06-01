import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Truck, Package, Bike, Car, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'
import { signup, login } from '../api.js'

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa',
  'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
  'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa',
  'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun',
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
]

export default function AuthPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('login') // 'login' | 'signup'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Login form state
  const [loginData, setLoginData] = useState({ email: '', password: '' })

  // Signup form state
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    vehicleType: ''
  })

  const handleLoginChange = (e) => {
    setLoginData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSignupChange = (e) => {
    setSignupData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    if (!loginData.email || !loginData.password) {
      setError('Please fill in all fields.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await login({ email: loginData.email, password: loginData.password })
      const { token, user } = res.data.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      navigate(user.role === 'customer' ? '/customer' : '/rider', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSignupSubmit = async (e) => {
    e.preventDefault()
    if (!signupData.name || !signupData.email || !signupData.password || !signupData.role) {
      setError('Please fill in all required fields.')
      return
    }
    if (signupData.role === 'rider' && !signupData.vehicleType) {
      setError('Please select a vehicle type.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const payload = {
        name: signupData.name,
        email: signupData.email,
        password: signupData.password,
        role: signupData.role
      }
      if (signupData.role === 'rider') {
        payload.vehicleType = signupData.vehicleType
      }
      const res = await signup(payload)
      const { token, user } = res.data.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      navigate(user.role === 'customer' ? '/customer' : '/rider', { replace: true })
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const switchTab = (t) => {
    setTab(t)
    setError('')
    setShowPassword(false)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0F172A] flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316] opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F97316] opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 border border-[#F97316] opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F97316] flex items-center justify-center shadow-lg">
            <Truck className="w-6 h-6 text-white" />
          </div>
          <span className="text-white font-bold text-2xl tracking-tight">
            Swift<span className="text-[#F97316]">Deliver</span>
          </span>
        </div>

        {/* Hero content */}
        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Move anything,<br />
            <span className="text-[#F97316]">anywhere</span><br />
            in Nigeria.
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-sm">
            Connect with verified riders for fast interstate deliveries across all 36 states and FCT.
          </p>

          {/* Feature list */}
          <div className="space-y-4">
            {[
              'Real-time tracking across states',
              'Verified riders with rated vehicles',
              'Insured deliveries up to ₦500,000'
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#F97316] bg-opacity-20 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#F97316]" />
                </div>
                <span className="text-slate-300 text-sm">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <p className="relative z-10 text-slate-600 text-xs">
          © 2024 SwiftDeliver. All rights reserved.
        </p>
      </div>

      {/* Right panel — auth form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 lg:bg-white">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 justify-center mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] flex items-center justify-center">
              <Truck className="w-5 h-5 text-[#F97316]" />
            </div>
            <span className="text-[#0F172A] font-bold text-xl tracking-tight">
              Swift<span className="text-[#F97316]">Deliver</span>
            </span>
          </div>

          {/* Tab switcher */}
          <div className="bg-slate-100 rounded-xl p-1 flex mb-8">
            <button
              onClick={() => switchTab('login')}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === 'login'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => switchTab('signup')}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === 'signup'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {tab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-1">Welcome back</h2>
                <p className="text-slate-500 text-sm">Enter your credentials to continue</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-11 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#F97316] hover:bg-[#ea6c0a] disabled:bg-orange-300 text-white font-semibold rounded-xl text-sm transition-all duration-150 shadow-sm hover:shadow-md flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Logging in…
                  </>
                ) : (
                  'Login to SwiftDeliver'
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchTab('signup')}
                  className="text-[#F97316] font-semibold hover:underline"
                >
                  Sign up free
                </button>
              </p>
            </form>
          )}

          {/* SIGNUP FORM */}
          {tab === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-1">Create account</h2>
                <p className="text-slate-500 text-sm">Join thousands of users on SwiftDeliver</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={signupData.name}
                  onChange={handleSignupChange}
                  placeholder="John Okafor"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  autoComplete="name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
                <input
                  type="email"
                  name="email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    placeholder="At least 8 characters"
                    className="w-full px-4 py-3 pr-11 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Role selector */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2.5">I am a…</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => { setSignupData(prev => ({ ...prev, role: 'customer', vehicleType: '' })); setError('') }}
                    className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-all duration-150 ${
                      signupData.role === 'customer'
                        ? 'border-[#F97316] bg-orange-50 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      signupData.role === 'customer' ? 'bg-[#F97316]' : 'bg-slate-100'
                    }`}>
                      <Package className={`w-5 h-5 ${signupData.role === 'customer' ? 'text-white' : 'text-slate-500'}`} />
                    </div>
                    <div className="text-center">
                      <p className={`text-sm font-semibold ${signupData.role === 'customer' ? 'text-[#F97316]' : 'text-slate-700'}`}>
                        Customer
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">Send packages</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setSignupData(prev => ({ ...prev, role: 'rider' })); setError('') }}
                    className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-all duration-150 ${
                      signupData.role === 'rider'
                        ? 'border-[#F97316] bg-orange-50 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      signupData.role === 'rider' ? 'bg-[#F97316]' : 'bg-slate-100'
                    }`}>
                      <Truck className={`w-5 h-5 ${signupData.role === 'rider' ? 'text-white' : 'text-slate-500'}`} />
                    </div>
                    <div className="text-center">
                      <p className={`text-sm font-semibold ${signupData.role === 'rider' ? 'text-[#F97316]' : 'text-slate-700'}`}>
                        Rider
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">Deliver packages</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Vehicle type — only shown for rider */}
              {signupData.role === 'rider' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2.5">Vehicle type</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSignupData(prev => ({ ...prev, vehicleType: 'car' }))}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all duration-150 ${
                        signupData.vehicleType === 'car'
                          ? 'border-[#F97316] bg-orange-50 text-[#F97316]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Car className="w-4 h-4" />
                      Car
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignupData(prev => ({ ...prev, vehicleType: 'bike' }))}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all duration-150 ${
                        signupData.vehicleType === 'bike'
                          ? 'border-[#F97316] bg-orange-50 text-[#F97316]'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Bike className="w-4 h-4" />
                      Bike
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#F97316] hover:bg-[#ea6c0a] disabled:bg-orange-300 text-white font-semibold rounded-xl text-sm transition-all duration-150 shadow-sm hover:shadow-md flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account…
                  </>
                ) : (
                  'Create Account'
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchTab('login')}
                  className="text-[#F97316] font-semibold hover:underline"
                >
                  Login
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
