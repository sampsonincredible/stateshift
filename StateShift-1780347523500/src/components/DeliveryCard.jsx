import React from 'react'
import { ArrowRight, Calendar, CheckCircle, Loader2 } from 'lucide-react'

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    className: 'bg-yellow-100 text-yellow-700 border border-yellow-200'
  },
  accepted: {
    label: 'Accepted',
    className: 'bg-blue-100 text-blue-700 border border-blue-200'
  },
  in_transit: {
    label: 'In Transit',
    className: 'bg-purple-100 text-purple-700 border border-purple-200'
  },
  delivered: {
    label: 'Delivered',
    className: 'bg-green-100 text-green-700 border border-green-200'
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  try {
    return new Date(dateStr).toLocaleDateString('en-NG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  } catch {
    return dateStr
  }
}

export default function DeliveryCard({ delivery, onAccept, accepting }) {
  const status = delivery.status || 'pending'
  const statusConfig = STATUS_CONFIG[status] || STATUS_CONFIG.pending

  return (
    <div className="bg-white rounded-[12px] border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Top accent bar based on status */}
      <div
        className={`h-1 w-full ${
          status === 'pending'
            ? 'bg-yellow-400'
            : status === 'accepted'
            ? 'bg-blue-500'
            : status === 'in_transit'
            ? 'bg-purple-500'
            : 'bg-green-500'
        }`}
      />

      <div className="p-5">
        {/* Top row: route + status badge */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-3 py-1.5 border border-slate-200">
              <span className="text-sm font-semibold text-[#0F172A] truncate max-w-[90px]">
                {delivery.fromState}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#F97316] flex-shrink-0" />
            <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-3 py-1.5 border border-slate-200">
              <span className="text-sm font-semibold text-[#0F172A] truncate max-w-[90px]">
                {delivery.toState}
              </span>
            </div>
          </div>

          <span className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${statusConfig.className}`}>
            {statusConfig.label}
          </span>
        </div>

        {/* Description */}
        {delivery.description && (
          <p className="text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed">
            {delivery.description}
          </p>
        )}

        {/* Bottom row: date + action */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(delivery.createdAt)}</span>
          </div>

          {onAccept && status === 'pending' && (
            <button
              onClick={() => onAccept(delivery.id)}
              disabled={accepting}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#F97316] hover:bg-[#ea6c0a] disabled:bg-orange-300 text-white text-sm font-semibold rounded-lg transition-all duration-150 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-1"
            >
              {accepting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Accepting…
                </>
              ) : (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  Accept Job
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
