'use client'

import { useState } from 'react'
import { submitEnquiry } from '@/lib/api'

interface EnquiryModalProps {
  isOpen: boolean
  selectedSuiteId: number | null
  onClose: () => void
}

export function EnquiryModal({ isOpen, selectedSuiteId, onClose }: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    guest_name: '',
    email: '',
    arrival_date: '',
    nights: 3,
    dates_flexible: false,
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      await submitEnquiry({
        ...formData,
        suite_id: selectedSuiteId,
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-xl w-full p-8 md:p-12 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-xs uppercase tracking-widest text-slate-400 hover:text-black"
        >
          Close [×]
        </button>

        {status === 'success' ? (
          <div className="py-12 text-center space-y-4">
            <h3 className="text-2xl font-light tracking-wide text-slate-900">Enquiry Received</h3>
            <p className="text-sm text-slate-600 font-light">
              Our concierge team will review your dates and respond within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-6 text-xs uppercase tracking-[0.25em] px-6 py-3 bg-slate-900 text-white"
            >
              Return to Site
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center mb-8">
              <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 block mb-2">
                Reservations
              </span>
              <h3 className="text-2xl font-light tracking-wide text-slate-900">
                Traveller Enquiry
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.guest_name}
                  onChange={(e) => setFormData({ ...formData, guest_name: e.target.value })}
                  className="w-full border-b border-slate-300 py-2 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border-b border-slate-300 py-2 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Arrival Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.arrival_date}
                  onChange={(e) => setFormData({ ...formData, arrival_date: e.target.value })}
                  className="w-full border-b border-slate-300 py-2 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                  Number of Nights *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formData.nights}
                  onChange={(e) =>
                    setFormData({ ...formData, nights: parseInt(e.target.value) || 1 })
                  }
                  className="w-full border-b border-slate-300 py-2 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <input
                type="checkbox"
                id="flexible"
                checked={formData.dates_flexible}
                onChange={(e) => setFormData({ ...formData, dates_flexible: e.target.checked })}
                className="accent-slate-900"
              />
              <label htmlFor="flexible" className="text-xs text-slate-600 font-light">
                My travel dates are flexible
              </label>
            </div>

            {status === 'error' && (
              <p className="text-xs text-red-500 text-center">
                Submission failed. Please verify your details and try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full mt-4 py-4 bg-slate-900 text-white text-xs uppercase tracking-[0.3em] hover:bg-slate-800 transition-colors"
            >
              {status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}