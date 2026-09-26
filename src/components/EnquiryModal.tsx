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
      await submitEnquiry({ ...formData, suite_id: selectedSuiteId })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-brand-dark/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6">
      <div className="bg-white max-w-2xl w-full p-10 md:p-16 relative shadow-2xl overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-8 right-8 text-[10px] uppercase tracking-widest text-slate-400 hover:text-brand-orange transition-colors"
        >
          Close [×]
        </button>

        {status === 'success' ? (
          <div className="py-16 text-center space-y-6">
            <h3 className="text-3xl font-light tracking-wide text-brand-dark">Enquiry Received</h3>
            <p className="text-sm text-slate-500 font-light">
              Our concierge team will review your requested dates and respond shortly.
            </p>
            <button
              onClick={onClose}
              className="mt-8 text-[11px] uppercase tracking-[0.25em] px-8 py-4 bg-brand-dark text-white hover:bg-brand-orange transition-colors duration-300"
            >
              Return to Site
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="text-center mb-12">
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-orange block mb-3 font-medium">
                Reservations
              </span>
              <h3 className="text-3xl font-light tracking-wide text-brand-dark">
                Traveller Enquiry
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              <div className="relative group">
                <input
                  type="text" required placeholder=" "
                  value={formData.guest_name}
                  onChange={(e) => setFormData({ ...formData, guest_name: e.target.value })}
                  className="peer w-full border-b border-slate-300 py-2 text-sm bg-transparent focus:outline-none focus:border-brand-orange transition-colors"
                />
                <label className="absolute left-0 -top-4 text-[10px] uppercase tracking-[0.2em] text-slate-400 peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-brand-orange transition-all">
                  Full Name *
                </label>
              </div>

              <div className="relative group">
                <input
                  type="email" required placeholder=" "
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="peer w-full border-b border-slate-300 py-2 text-sm bg-transparent focus:outline-none focus:border-brand-orange transition-colors"
                />
                <label className="absolute left-0 -top-4 text-[10px] uppercase tracking-[0.2em] text-slate-400 peer-placeholder-shown:top-2 peer-focus:-top-4 peer-focus:text-brand-orange transition-all">
                  Email Address *
                </label>
              </div>

              <div className="flex flex-col justify-end">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                  Arrival Date *
                </label>
                <input
                  type="date" required
                  value={formData.arrival_date}
                  onChange={(e) => setFormData({ ...formData, arrival_date: e.target.value })}
                  className="w-full border-b border-slate-300 py-2 text-sm focus:outline-none focus:border-brand-orange transition-colors text-slate-700"
                />
              </div>

              <div className="flex flex-col justify-end">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                  Number of Nights *
                </label>
                <input
                  type="number" min="1" required
                  value={formData.nights}
                  onChange={(e) => setFormData({ ...formData, nights: parseInt(e.target.value) || 1 })}
                  className="w-full border-b border-slate-300 py-2 text-sm focus:outline-none focus:border-brand-orange transition-colors text-slate-700"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-4">
              <input
                type="checkbox" id="flexible"
                checked={formData.dates_flexible}
                onChange={(e) => setFormData({ ...formData, dates_flexible: e.target.checked })}
                className="accent-brand-orange w-4 h-4 cursor-pointer"
              />
              <label htmlFor="flexible" className="text-xs text-slate-500 font-light cursor-pointer">
                My travel dates are flexible
              </label>
            </div>

            {status === 'error' && (
              <p className="text-[11px] text-red-500 text-center uppercase tracking-widest bg-red-50 py-3">
                Submission failed. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full mt-6 py-5 bg-brand-dark text-white text-[11px] uppercase tracking-[0.3em] font-medium hover:bg-brand-orange transition-colors duration-500 disabled:opacity-50"
            >
              {status === 'submitting' ? 'Processing...' : 'Submit Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}