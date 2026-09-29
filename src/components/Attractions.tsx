'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Great_Vibes } from 'next/font/google'

// Load the sweeping script font for the top heading
const greatVibes = Great_Vibes({ 
  subsets: ['latin'], 
  weight: ['400'],
  display: 'swap',
})

// Define the interface for your backend integration
export interface Attraction {
  id: number;
  name: string;
  image_url: string;
  distance: string;
  description: string;
}

interface AttractionsProps {
  bgVideoUrl?: string | null;
  attractions: Attraction[];
  onSelectAttraction: (attraction: Attraction) => void;
}

export function Attractions({ bgVideoUrl, attractions, onSelectAttraction }: AttractionsProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Creates a seamless infinite scroll effect
    if (trackRef.current) {
      gsap.to(trackRef.current, {
        xPercent: -50, // Move exactly half the width of the duplicated track
        ease: 'none',
        duration: 35,  // Smooth, luxurious sliding pace
        repeat: -1,
      })
    }
  }, [])

  // Duplicate the array so the GSAP loop is perfectly seamless
  const seamlessAttractions = [...attractions, ...attractions]

  return (
    <section className="relative z-10 w-full min-h-[70vh] flex flex-col justify-center py-20 overflow-hidden bg-brand-dark">
      
      {/* Background Video with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        {bgVideoUrl ? (
          <video
            src={bgVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2500&auto=format&fit=crop"
            alt="Mombasa Coastline Backdrop"
            className="w-full h-full object-cover scale-105"
          />
        )}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
      </div>

      {/* Top Heading: Slightly reduced size */}
      <div className="relative z-10 w-full text-center px-6 mb-12">
        <h2 className={`${greatVibes.className} text-4xl md:text-6xl text-brand-orange drop-shadow-md`}>
          Discover the Surroundings
        </h2>
      </div>

      {/* Tightly Packed Continuous Image Slider (Square Cards) */}
      <div className="relative z-10 w-full overflow-hidden mb-12 flex">
        <div ref={trackRef} className="flex w-max">
          {seamlessAttractions.map((attr, index) => (
            <div 
              key={`${attr.id}-${index}`}
              onClick={() => onSelectAttraction(attr)}
              className="relative w-56 h-56 md:w-72 md:h-72 flex-shrink-0 cursor-pointer group border-r border-brand-dark/50 overflow-hidden"
            >
              <img 
                src={attr.image_url} 
                alt={attr.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Permanent Bottom Gradient & Place Name */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end justify-center pb-6 z-10">
                <span className="text-white text-sm md:text-base font-medium tracking-wide text-center px-4 drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-2">
                  {attr.name}
                </span>
              </div>

              {/* Soft hover overlay to indicate it's clickable */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center z-20">
                <span className="opacity-0 group-hover:opacity-100 text-white text-[10px] uppercase tracking-[0.2em] font-medium transition-opacity duration-300 drop-shadow-md mb-8">
                  View Details
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Text: Brief one-line paragraph */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center text-white">
        <p className="text-white/80 font-light text-sm md:text-base leading-relaxed">
          Explore pristine beaches, rich coastal heritage, and thrilling adventures just moments from your suite.
        </p>
      </div>

    </section>
  )
}