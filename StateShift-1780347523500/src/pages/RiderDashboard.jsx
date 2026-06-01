import React, { useState, useEffect, useCallback } from 'react'
import { Car, Bike, CheckCircle2, RefreshCw, Loader2, AlertCircle, X } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import DeliveryCard from '../components/DeliveryCard.jsx'
import { getDeliveries, acceptDelivery } from '../api.js'

function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#0F172A] text-white px-5 py-3 rounded-full shadow-xl text-sm font-medium animate-[fadeInUp_0.3s_ease]">
      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
      {message}
      <button onClick={onClose} className="ml-1 text-slate-400 hover:text-white transition-colors">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

export default function RiderDashboard() {
  const [deliveries, setDeliveries] = useState([])
  const [loadingDeliveries, setLoadingDeliveries] = useState(true)
  const [fetchError, setFetchError] = useState('')
  const [acceptingId, setAcceptingId] = useState(null)
  const [toast, setToast] = useState(null)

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
      // Riders see only pending deliveries
      const all = res.data.data || []
      setDeliveries(all.filter(d => d.status === 'pending'))
    } catch (err) {
      setFetchError(err.message || 'Failed to load deliveries.')
    } finally {
      setLoadingDeliveries(false)
    }
  }, [])

  useEffect(() => {
    fetchDeliveries()
  }, [fetchDeliveries])

  const handleAccept = async (id) => {
    setAcceptingId(id)
    try {
      await acceptDelivery(id)
      // Remove from list
      setDeliveries(prev => prev.filter(d => d.id !== id))
      setToast('Job accepted! Check your active deliveries.')
    } catch (err) {
      setToast(`Error: ${err.message}`)
    } finally {
      setAcceptingId(null)
    }
  }

  const vehicleType = user?.vehicleType || 'car'
  const VehicleIcon = vehicleType === 'bike' ? Bike : Car

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {toast && (
        <Toast message={toast} onClose={() => setToast(null)} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-[#0F172A]">
                Hey, {user?.name?.split(' ')[0] || 'Rider'} 👋
              </h1>
              <div className="flex items-center gap-1.5 bg-[#0F172A] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                <VehicleIcon className="w-3.5 h-3.5 text-[#F97316]" />
                {vehicleType.charAt(0).toUpperCase() + vehicleType.slice(1)} Rider
              </div>
            </div>
            <p className="text-slate-500 text-sm">Accept delivery jobs and earn on the go.</p>
          </div>

          {/* Stats */}
          <div className="flex gap-3">
            <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 text-center shadow-sm">
              <p className="text-2xl font-bold text-[#F97316]">{deliveries.length}</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Available Jobs</p>
            </div>
          </div>
        </div>

        {/* Section header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">Available Deliveries</h2>
            <p className="text-xs text-slate-500 mt-0.5">Tap "Accept Job" to claim a delivery</p>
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
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin mb-3 text-[#F97316]" />
            <p className="text-sm">Looking for deliveries…</p>
          </div>
        )}

        {/* Error state */}
        {!loadingDeliveries && fetchError && (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[12px] border border-slate-200">
            <AlertCircle className="w-10 h-10 mb-3 text-red-400" />
            <p className="text-sm font-medium text-red-500 mb-4">{fetchError}</p>
            <button
              onClick={fetchDeliveries}
              className="px-4 py-2 bg-[#F97316] text-white text-sm rounded-lg font-medium hover:bg-[#ea6c0a] transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loadingDeliveries && !fetchError && deliveries.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[12px] border border-slate-200 border-dashed">
            <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-700 mb-1.5">All caught up!</h3>
            <p className="text-sm text-slate-400 text-center max-w-xs">
              No pending deliveries right now. Check back soon — new jobs get posted regularly.
            </p>
            <button
              onClick={fetchDeliveries}
              className="mt-5 flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-medium rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh jobs
            </button>
          </div>
        )}

        {/* Deliveries grid */}
        {!loadingDeliveries && !fetchError && deliveries.length > 0 && (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {deliveries.map(delivery => (
              <DeliveryCard
                key={delivery.id}
                delivery={delivery}
                onAccept={handleAccept}
                accepting={acceptingId === delivery.id}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, 16px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  )
}
