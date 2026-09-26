'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { SuitesShowcase } from '@/components/SuitesShowcase'
import { EnquiryModal } from '@/components/EnquiryModal'

export default function Home() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [selectedSuiteId, setSelectedSuiteId] = useState<number | null>(null)

  const handleOpenEnquiryWithSuite = (suiteId: number) => {
    setSelectedSuiteId(suiteId)
    setIsEnquiryOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-white">
      <Navigation onOpenEnquiry={() => setIsEnquiryOpen(true)} />
      <Hero />
      <SuitesShowcase onSelectSuite={handleOpenEnquiryWithSuite} />
      
      <EnquiryModal
        isOpen={isEnquiryOpen}
        selectedSuiteId={selectedSuiteId}
        onClose={() => {
          setIsEnquiryOpen(false)
          setSelectedSuiteId(null)
        }}
      />

      <footer className="py-12 bg-[#0a1118] text-white/40 text-center text-[10px] uppercase tracking-[0.25em]">
        © {new Date().getFullYear()} English Point Residence & Marina. All Rights Reserved.
      </footer>
    </div>
  )
}