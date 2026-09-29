'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Cormorant_Garamond } from 'next/font/google'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500'],
  display: 'swap',
})

// We define the Suite interface now so it perfectly matches the database structure later
export interface Suite {
  id: number;
  name: string;
  description?: string;
  image_url?: string;
  size?: string;
}

interface SuitesShowcaseProps {
  suites?: Suite[];
  onSelectSuite: (id: number) => void;
}

// Temporary breathtaking fallback data until the API is connected
const defaultSuites: Suite[] = [
  {
    id: 1,
    name: "The Royal Ocean Penthouse",
    description: "Panoramic Indian Ocean views featuring a private wrap-around terrace, infinity plunge pool, and bespoke Swahili-inspired furnishings.",
    image_url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2500&auto=format&fit=crop",
    size: "3,200 sq ft"
  },
  {
    id: 2,
    name: "Marina Grand Suite",
    description: "Overlooking the vibrant marina, this suite offers expansive open-plan living, floor-to-ceiling glass, and a dedicated hosting dining area.",
    image_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2500&auto=format&fit=crop",
    size: "2,400 sq ft"
  },
  {
    id: 3,
    name: "Coastal Garden Villa",
    description: "A serene retreat enveloped by lush coastal greenery, featuring a private courtyard, outdoor rainfall shower, and direct boardwalk access.",
    image_url: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2500&auto=format&fit=crop",
    size: "1,850 sq ft"
  },
  {
    id: 4,
    name: "Executive Horizon Suite",
    description: "Designed for the modern traveler, offering seamless smart-home integration, a private study, and sunset views over the Mombasa peninsula.",
    image_url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2500&auto=format&fit=crop",
    size: "1,500 sq ft"
  }
]

export function SuitesShowcase({ suites = defaultSuites, onSelectSuite }: SuitesShowcaseProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  
  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    )
  }, [])

  return (
    <section className="relative w-full py-20 md:py-32 bg-[#FAFAFA] overflow-hidden">
      
      {/* Section Header */}
      <div ref={headerRef} className="px-6 md:px-16 mb-12 flex flex-col md:flex-row md:items-end justify-between opacity-0">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-8 h-[1px] bg-brand-orange" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-orange font-semibold">
              The Residences
            </span>
          </div>
          <h2 className={`${cormorant.className} text-4xl md:text-6xl text-brand-dark leading-tight`}>
            Our Signature Suites
          </h2>
        </div>
        
        {/* Subtle scroll indicator for desktop users */}
        <div className="hidden md:flex items-center space-x-4 mt-6 md:mt-0 text-gray-400 text-[9px] uppercase tracking-[0.3em]">
          <span>Scroll to explore</span>
          <span className="w-16 h-[1px] bg-gray-300" />
        </div>
      </div>

      {/* 
        Horizontal Scroll Container 
        - Uses native CSS snap scrolling for flawless mobile & desktop performance
        - Custom Tailwind classes hide the ugly default scrollbar
      */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 px-6 md:px-16 pb-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        {suites.map((suite) => (
          <div 
            key={suite.id}
            onClick={() => onSelectSuite(suite.id)}
            // Tall, editorial card aspect ratio
            className="group relative flex-none w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[30vw] h-[60vh] md:h-[75vh] snap-center overflow-hidden cursor-pointer shadow-lg bg-brand-dark"
          >
            {/* Background Image with Slow Zoom on Hover */}
            <img 
              src={suite.image_url || "https://images.unsplash.com/photo-1540555700478-4be289fbecef"} 
              alt={suite.name}
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
            />
            
            {/* Double Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-700 group-hover:from-black z-10" />

            {/* Card Content - Slides up gracefully on hover */}
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 z-20 flex flex-col justify-end translate-y-12 md:translate-y-16 transition-transform duration-700 ease-out group-hover:translate-y-0">
              
              {/* Suite Size/Tag */}
              <span className="text-brand-orange text-[9px] uppercase tracking-[0.3em] font-medium mb-3">
                {suite.size || 'Premium Suite'}
              </span>
              
              <h3 className={`${cormorant.className} text-white text-3xl md:text-4xl leading-tight mb-4 drop-shadow-md`}>
                {suite.name}
              </h3>
              
              {/* Description - Fades in on hover */}
              <p className="text-white/80 font-light text-sm md:text-base leading-relaxed mb-6 opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100 line-clamp-3">
                {suite.description}
              </p>
              
              {/* Animated Enquire Button */}
              <div className="flex items-center text-white text-[10px] uppercase tracking-[0.25em] font-medium opacity-0 transition-opacity duration-500 delay-200 group-hover:opacity-100">
                <span className="mr-4 group-hover:text-brand-orange transition-colors duration-300">Enquire Now</span>
                <span className="w-8 h-[1px] bg-white group-hover:bg-brand-orange transition-colors duration-300" />
              </div>
            </div>

          </div>
        ))}

        {/* Spacer div to ensure the last card can scroll completely into view with proper right-side padding */}
        <div className="flex-none w-[1px] sm:w-[6vw]" />
      </div>

    </section>
  )
}