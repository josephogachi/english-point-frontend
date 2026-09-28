'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { SuitesShowcase } from '@/components/SuitesShowcase'
import { EnquiryModal } from '@/components/EnquiryModal'

interface ClientPageProps {
  heroData: {
    title: string;
    videoUrl: string | null;
    siteLogo: string | null; // <-- Added
  }
}

export default function ClientPage({ heroData }: ClientPageProps) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [selectedSuiteId, setSelectedSuiteId] = useState<number | null>(null)

  const handleOpenEnquiryWithSuite = (suiteId: number) => {
    setSelectedSuiteId(suiteId)
    setIsEnquiryOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-[#FAFAFA]">
      {/* Pass siteLogo into Navigation */}
      <Navigation 
        siteLogo={heroData.siteLogo} 
        onOpenEnquiry={() => setIsEnquiryOpen(true)} 
      />
      
      <Hero title={heroData.title} videoUrl={heroData.videoUrl} />
      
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