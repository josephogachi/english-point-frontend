'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchSuites } from '@/lib/api'

interface Suite {
  id: number
  name: string
  slug: string
  type: string
  bedrooms: number
  price_per_night: number
  description: string
  images: {
    hero: string
  }
}

interface SuitesShowcaseProps {
  onSelectSuite: (suiteId: number) => void
}

export function SuitesShowcase({ onSelectSuite }: SuitesShowcaseProps) {
  const { data: suites, isLoading, error } = useQuery<Suite[]>({
    queryKey: ['suites'],
    queryFn: fetchSuites,
  })

  if (isLoading) {
    return (
      <section className="py-32 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Loading Residences...</p>
      </section>
    )
  }

  if (error || !suites) {
    return (
      <section className="py-32 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-red-400">
          Unable to load residences at this time.
        </p>
      </section>
    )
  }

  return (
    <section id="residences" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8 mb-16 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-slate-400 block mb-3">
          Accommodation
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-wide text-slate-900">
          Our Suites & Apartments
        </h2>
      </div>

      <div className="space-y-24 max-w-7xl mx-auto px-6">
        {suites.map((suite, idx) => (
          <div
            key={suite.id}
            className={`flex flex-col lg:flex-row items-center gap-12 ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image Box */}
            <div className="w-full lg:w-3/5 h-[450px] md:h-[550px] relative overflow-hidden bg-slate-100">
              <img
                src={
                  suite.images?.hero ||
                  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
                }
                alt={suite.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Content Box */}
            <div className="w-full lg:w-2/5 flex flex-col items-start space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                {suite.bedrooms} Bedroom · {suite.type.replace('_', ' ')}
              </span>
              <h3 className="text-2xl md:text-4xl font-light tracking-wide text-slate-900">
                {suite.name}
              </h3>
              <p className="text-slate-600 text-sm font-light leading-relaxed">
                {suite.description}
              </p>
              {suite.price_per_night && (
                <p className="text-xs uppercase tracking-[0.2em] text-slate-900 font-medium">
                  From ${suite.price_per_night} / Night
                </p>
              )}
              <button
                onClick={() => onSelectSuite(suite.id)}
                className="pt-2 text-xs uppercase tracking-[0.25em] text-slate-900 border-b border-slate-900/30 hover:border-slate-900 transition-colors"
              >
                Request Allocation
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}