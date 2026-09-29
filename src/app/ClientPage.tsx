'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { BookingRating } from '@/components/BookingRating'
import { ExploreVillas } from '@/components/ExploreVillas'
import { AboutBrief } from '@/components/AboutBrief'
import { Attractions, Attraction } from '@/components/Attractions'
import { AttractionModal } from '@/components/AttractionModal'
import { SuitesShowcase } from '@/components/SuitesShowcase'
import { EnquiryModal } from '@/components/EnquiryModal'

interface ClientPageProps {
  heroData?: {
    title?: string;
    videoUrl?: string | null;
    siteLogo?: string | null;
    bookingCertUrl?: string | null;
    // NEW: Backend fields for the additional sections
    villasBgUrl?: string | null;
    aboutImageUrl?: string | null;
    attractionsBgUrl?: string | null;
    attractions?: Attraction[];
  }
}

// Temporary backend data until Filament is populated
const tempAttractions: Attraction[] = [
  { id: 1, name: "Fort Jesus", distance: "2.5 km away", image_url: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop", description: "Explore the 16th-century Portuguese fortress, a UNESCO World Heritage site showcasing the rich history of the East African coast." },
  { id: 2, name: "Mombasa Marine Park", distance: "15 mins by boat", image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop", description: "Dive into crystal-clear waters to experience vibrant coral reefs, sea turtles, and a spectacular array of marine life." },
  { id: 3, name: "Old Town Walk", distance: "3.0 km away", image_url: "https://images.unsplash.com/photo-1614531341773-3bff8b7cb3fc?q=80&w=1000&auto=format&fit=crop", description: "Wander through narrow, bustling streets featuring magnificent Swahili architecture and intricately carved wooden doors." },
  { id: 4, name: "Haller Park", distance: "20 mins drive", image_url: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop", description: "A renowned ecological paradise where transformed limestone quarries now host giraffes, hippos, and giant tortoises." },
  { id: 5, name: "Tamarind Dhow", distance: "5 mins walk", image_url: "https://images.unsplash.com/photo-1515238152791-8216bfbc61eea?q=80&w=1000&auto=format&fit=crop", description: "Set sail on a traditional Arab sailing boat for a romantic evening of world-class seafood dining and live Swahili music under the stars." }
]

export default function ClientPage({ heroData = {} }: ClientPageProps) {
  // Enquiry Modal States
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [selectedSuiteId, setSelectedSuiteId] = useState<number | null>(null)

  // Attraction Modal States
  const [isAttractionOpen, setIsAttractionOpen] = useState(false)
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null)

  const handleOpenEnquiryWithSuite = (suiteId: number) => {
    setSelectedSuiteId(suiteId)
    setIsEnquiryOpen(true)
  }

  const handleOpenAttraction = (attraction: Attraction) => {
    setSelectedAttraction(attraction)
    setIsAttractionOpen(true)
  }

  // Safe data extraction
  const title = heroData?.title || 'Welcome To English Point Residency'
  const videoUrl = heroData?.videoUrl || null
  const siteLogo = heroData?.siteLogo || null
  const bookingCertUrl = heroData?.bookingCertUrl || null
  
  // Extracting the new section URLs and arrays
  const villasBgUrl = heroData?.villasBgUrl || null
  const aboutImageUrl = heroData?.aboutImageUrl || null
  const attractionsBgUrl = heroData?.attractionsBgUrl || null
  
  // Use uploaded attractions if they exist in the backend, otherwise use fallbacks
  const activeAttractions = heroData?.attractions && heroData.attractions.length > 0 
    ? heroData.attractions 
    : tempAttractions

  return (
    <div className="relative min-h-screen bg-[#FAFAFA]">
      <Navigation 
        siteLogo={siteLogo} 
        onOpenEnquiry={() => setIsEnquiryOpen(true)} 
      />
      
      <Hero title={title} videoUrl={videoUrl} />
      <BookingRating certImageUrl={bookingCertUrl} />
      
      {/* Passing the dynamic backend URLs directly to the components */}
      <ExploreVillas mediaUrl={villasBgUrl} />
      <AboutBrief imageUrl={aboutImageUrl} />
      
      {/* Passing the background video and dynamic list of attractions */}
      <Attractions 
        bgVideoUrl={attractionsBgUrl}
        attractions={activeAttractions} 
        onSelectAttraction={handleOpenAttraction} 
      />
      
      <div id="suites-showcase" className="relative z-10 bg-[#FAFAFA]">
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

      <AttractionModal
        isOpen={isAttractionOpen}
        attraction={selectedAttraction}
        onClose={() => {
          setIsAttractionOpen(false)
          setTimeout(() => setSelectedAttraction(null), 300) 
        }}
      />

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