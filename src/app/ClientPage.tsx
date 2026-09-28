'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { BookingRating } from '@/components/BookingRating'
import { SuitesShowcase } from '@/components/SuitesShowcase'
import { EnquiryModal } from '@/components/EnquiryModal'

interface ClientPageProps {
  heroData?: {
    title?: string;
    videoUrl?: string | null;
    siteLogo?: string | null;
    bookingCertUrl?: string | null;
  }
}

export default function ClientPage({ heroData = {} }: ClientPageProps) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [selectedSuiteId, setSelectedSuiteId] = useState<number | null>(null)

  const handleOpenEnquiryWithSuite = (suiteId: number) => {
    setSelectedSuiteId(suiteId)
    setIsEnquiryOpen(true)
  }

  // Safe data extraction with fallbacks - no crashing!
  const title = heroData?.title || 'Welcome To English Point Residency'
  const videoUrl = heroData?.videoUrl || null
  const siteLogo = heroData?.siteLogo || null
  const bookingCertUrl = heroData?.bookingCertUrl || null

  return (
    <div className="relative min-h-screen bg-[#FAFAFA]">
      {/* Pass siteLogo securely into Navigation */}
      <Navigation 
        siteLogo={siteLogo} 
        onOpenEnquiry={() => setIsEnquiryOpen(true)} 
      />
      
      {/* Pass dynamic CMS content into your Hero */}
      <Hero title={title} videoUrl={videoUrl} />
      
      {/* Booking Rating Section - Slides over the sticky Hero */}
      <BookingRating certImageUrl={bookingCertUrl} />
      
      {/* Ensure SuitesShowcase sits properly below the BookingRating */}
      <div className="relative z-10 bg-[#FAFAFA]">
        <SuitesShowcase onSelectSuite={handleOpenEnquiryWithSuite} />
      </div>
      
      <EnquiryModal
        isOpen={isEnquiryOpen}
        selectedSuiteId={selectedSuiteId}
        onClose={() => {
          setIsEnquiryOpen(false)
          setSelectedSuiteId(null)
        }}
      />

      {/* Footer covers the sticky hero when scrolled to bottom */}
      <footer className="relative z-10 py-20 bg-brand-dark text-white text-center flex flex-col items-center justify-center space-y-6">
        <div className="w-24 h-[1px] bg-white/20 mb-4" />
        <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-brand-orange">
          English Point Residence & Marina
        </p>
        <p className="text-[9px] uppercase tracking-widest text-white/40">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </footer>
    </div>
  )
}