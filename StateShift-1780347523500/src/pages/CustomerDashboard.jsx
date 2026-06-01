import React, { useState, useEffect, useCallback } from 'react'
import { Package, Send, RefreshCw, Loader2, AlertCircle, CheckCircle } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import DeliveryCard from '../components/DeliveryCard.jsx'
import { getDeliveries, createDelivery } from '../api.js'

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa',
  'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
  'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa',
  'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun',
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
]

export default function CustomerDashboard() {
  const [deliveries, setDeliveries] = useState([])
  const [loadingDeliveries, setLoadingDeliveries] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const [form, setForm] = useState({ fromState: '', toState: '', description: '' })
  const [formError, setFormError] = useState('')
  const [posting, setPosting] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')

  let user = null
  try {
    const raw = localStorage.getItem('user')
    if (raw) user = JSON.parse(raw)
  } catch {}

  const fetchDeliveries = useCallback(async () => {
    setLoadingDeliveries(true)
    setFetchError('')
    try {
      const res = await getDeliveries()
      setDeliveries(res.data.data || [])
    } catch (err) {
      setFetchError(err.message || 'Failed to load deliveries.')
    } finally {
      setLoadingDeliveries(false)
    }
  }, [])

  useEffect(() => {
    fetchDeliveries()
  }, [fetchDeliveries])

  const handleFormChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setFormError('')
  }

  const handlePost = async (e) => {
    e.preventDefault()
    if (!form.fromState || !form.toState || !form.description.trim()) {
      setFormError('Please fill in all fields.')
      return
    }
    if (form.fromState === form.toState) {
      setFormError('From and To states cannot be the same.')
      return
    }
    setPosting(true)
    setFormError('')
    setSuccessMsg('')
    try {
      const res = await createDelivery(form)
      const newDelivery = res.data.data
      setDeliveries(prev => [newDelivery, ...prev])
      setForm({ fromState: '', toState: '', description: '' })
      setSuccessMsg('Delivery posted successfully!')
      setTimeout(() => setSuccessMsg(''), 4000)
    } catch (err) {
      setFormError(err.message || 'Failed to post delivery.')
    } finally {
      setPosting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Hello, {user?.name?.split(' ')[0] || 'Customer'} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage your deliveries and post new ones.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Post Delivery form — left */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[12px] border border-slate-200 shadow-sm sticky top-24">
              <div className="px-6 pt-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#0F172A] flex items-center justify-center">
                    <Send className="w-4 h-4 text-[#F97316]" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#0F172A]">Post a Delivery</h2>
                    <p className="text-xs text-slate-500">Riders will pick up your request</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handlePost} className="p-6 space-y-4">
                {/* Success message */}
                {successMsg && (
                  <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    {successMsg}
                  </div>
                )}

                {/* Form error */}
                {formError && (
                  <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    {formError}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">From State</label>
                  <select
                    name="fromState"
                    value={form.fromState}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select origin state…</option>
                    {NIGERIAN_STATES.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">To State</label>
                  <select
                    name="toState"
                    value={form.toState}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select destination state…</option>
                    {NIGERIAN_STATES.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Package Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleFormChange}
                    placeholder="Describe your package — contents, size, special handling notes…"
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={posting}
                  className="w-full py-3.5 bg-[#F97316] hover:bg-[#ea6c0a] disabled:bg-orange-300 text-white font-semibold rounded-xl text-sm transition-all duration-150 shadow-sm hover:shadow-md flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-2"
                >
                  {posting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Posting…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Post Delivery
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Deliveries list — right */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">My Deliveries</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {deliveries.length} {deliveries.length === 1 ? 'delivery' : 'deliveries'} total
                </p>
              </div>
              <button
                onClick={fetchDeliveries}
                disabled={loadingDeliveries}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-[#F97316] transition-colors px-3 py-2 rounded-lg hover:bg-orange-50"
              >
                <RefreshCw className={`w-4 h-4 ${loadingDeliveries ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {/* Loading state */}
            {loadingDeliveries && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <Loader2 className="w-8 h-8 animate-spin mb-3 text-[#F97316]" />
                <p className="text-sm">Loading your deliveries…</p>
              </div>
            )}

            {/* Error state */}
            {!loadingDeliveries && fetchError && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <AlertCircle className="w-10 h-10 mb-3 text-red-400" />
                <p className="text-sm font-medium text-red-500">{fetchError}</p>
                <button
                  onClick={fetchDeliveries}
                  className="mt-4 px-4 py-2 bg-[#F97316] text-white text-sm rounded-lg font-medium hover:bg-[#ea6c0a] transition-colors"
                >
                  Try again
                </button>
              </div>
            )}

            {/* Empty state */}
            {!loadingDeliveries && !fetchError && deliveries.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[12px] border border-slate-200 border-dashed">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-base font-semibold text-slate-700 mb-1.5">No deliveries yet</h3>
                <p className="text-sm text-slate-400 text-center max-w-xs">
                  Post your first delivery using the form on the left and a rider will pick it up.
                </p>
              </div>
            )}

            {/* Deliveries grid */}
            {!loadingDeliveries && !fetchError && deliveries.length > 0 && (
              <div className="space-y-4">
                {deliveries.map(delivery => (
                  <DeliveryCard key={delivery.id} delivery={delivery} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
