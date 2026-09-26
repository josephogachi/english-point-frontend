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
      <section className="py-40 flex justify-center items-center bg-[#FAFAFA]">
        <div className="w-8 h-8 border-t-2 border-brand-orange rounded-full animate-spin" />
      </section>
    )
  }

  if (error || !suites) {
    return (
      <section className="py-40 text-center bg-[#FAFAFA]">
        <p className="text-xs uppercase tracking-[0.3em] text-red-500">
          Unable to load inventory. Please try again later.
        </p>
      </section>
    )
  }

  return (
    <section id="residences" className="py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-24 text-center">
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-orange block mb-4 font-medium">
          The Collection
        </span>
        <h2 className="text-4xl md:text-5xl font-light tracking-wide text-brand-dark">
          Our Suites & Penthouses
        </h2>
      </div>

      <div className="space-y-32 max-w-7xl mx-auto px-6 md:px-12">
        {suites.map((suite, idx) => (
          <div
            key={suite.id}
            className={`flex flex-col lg:flex-row items-center gap-16 ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image Box */}
            <div className="w-full lg:w-3/5 h-[500px] md:h-[650px] relative overflow-hidden bg-slate-200">
              <img
                src={
                  suite.images?.hero ||
                  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
                }
                alt={suite.name}
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>

            {/* Content Box */}
            <div className="w-full lg:w-2/5 flex flex-col items-start space-y-8">
              <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                {suite.bedrooms} Bedroom · {suite.type.replace('_', ' ')}
              </span>
              <h3 className="text-3xl md:text-4xl font-light tracking-wide text-brand-dark">
                {suite.name}
              </h3>
              <p className="text-slate-600 text-sm font-light leading-relaxed">
                {suite.description}
              </p>
              {suite.price_per_night && (
                <p className="text-[11px] uppercase tracking-[0.2em] text-brand-dark font-medium">
                  From ${suite.price_per_night} / Night
                </p>
              )}
              <button
                onClick={() => onSelectSuite(suite.id)}
                className="pt-4 text-[11px] uppercase tracking-[0.25em] text-brand-dark border-b border-brand-dark/20 pb-2 hover:border-brand-orange hover:text-brand-orange transition-all duration-300"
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