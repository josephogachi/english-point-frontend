'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { SuitesShowcase } from '@/components/SuitesShowcase'
import { EnquiryModal } from '@/components/EnquiryModal'

interface ClientHomeProps {
  initialHeroData?: {
    title?: string;
    videoUrl?: string | null;
    siteLogo?: string | null;
  }
}

export default function ClientHomeWrapper({ initialHeroData = {} }: ClientHomeProps) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [selectedSuiteId, setSelectedSuiteId] = useState<number | null>(null)

  const handleOpenEnquiryWithSuite = (suiteId: number) => {
    setSelectedSuiteId(suiteId)
    setIsEnquiryOpen(true)
  }

  // Safe data extraction with fallbacks
  const title = initialHeroData?.title || 'Welcome To English Point Residency'
  const videoUrl = initialHeroData?.videoUrl || null
  const siteLogo = initialHeroData?.siteLogo || null

  return (
    <div className="relative min-h-screen bg-[#FAFAFA]">
      {/* Pass siteLogo right into your Navigation component */}
      <Navigation 
        siteLogo={siteLogo} 
        onOpenEnquiry={() => setIsEnquiryOpen(true)} 
      />
      
      {/* Pass dynamic CMS content straight into your Hero */}
      <Hero title={title} videoUrl={videoUrl} />
      
      <SuitesShowcase onSelectSuite={handleOpenEnquiryWithSuite} />
      
      <EnquiryModal
        isOpen={isEnquiryOpen}
        selectedSuiteId={selectedSuiteId}
        onClose={() => {
          setIsEnquiryOpen(false)
          setSelectedSuiteId(null)
        }}
      />

      <footer className="py-20 bg-brand-dark text-white text-center flex flex-col items-center justify-center space-y-6">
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