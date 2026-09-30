'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export interface Suite {
  id: number;
  name: string;
  description?: string;
  image_url?: string;
  amenities?: string[]; 
}

// TEMPORARY MOCK DATA (To be replaced by your Filament API data)
const defaultSuites: Suite[] = [
  {
    id: 1,
    name: "Deluxe Ocean Suite",
    description: "This exceptional suite features sweeping ocean views, bespoke furnishings, and premium amenities for ultimate relaxation.",
    image_url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2500&auto=format&fit=crop",
    amenities: ['telephone', 'tv', 'balcony', 'ac', 'wifi']
  },
  {
    id: 2,
    name: "Standard Marina Twin",
    description: "This twin room has a beautiful marble floor, contemporary design, and a private terrace overlooking the marina.",
    image_url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2500&auto=format&fit=crop",
    amenities: ['telephone', 'tv', 'balcony', 'ac', 'wifi']
  }
]

// Professional SVG Icon Mapper
const getAmenityIcon = (name: string) => {
  const iconClass = "w-5 h-5 md:w-6 md:h-6 mb-2 opacity-90 stroke-[1.5]";
  switch (name.toLowerCase()) {
    case 'wifi':
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
        </svg>
      );
    case 'ac':
    case 'air conditioning':
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-1.5-1.5m0 0l-1.5 1.5m1.5-1.5v4.5m-15 4.5l1.5 1.5m0 0l1.5-1.5m-1.5 1.5V13.5m15 4.5l-1.5-1.5m0 0l-1.5 1.5m1.5-1.5V13.5m-15-4.5l1.5-1.5m0 0l1.5 1.5m-1.5-1.5V8.25M12 3v18" />
        </svg>
      );
    case 'tv':
    case 'television':
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      );
    case 'balcony':
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
      );
    case 'telephone':
    case 'phone':
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      );
    default:
      return (
        <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
  }
}

interface SuitesShowcaseProps {
  suites?: Suite[];
  // Kept optional to prevent breaking ClientPage.tsx, though we now use Next/Link for navigation
  onSelectSuite?: (id: number) => void;
}

export function SuitesShowcase({ suites = defaultSuites, onSelectSuite }: SuitesShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  useGSAP(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    )
  }, [])

  return (
    <section ref={containerRef} className="relative w-full py-20 bg-[#F4F8FA] overflow-hidden opacity-0">
      
      <div className="text-center mb-12 px-6">
        <h2 className="text-3xl md:text-5xl font-light text-brand-dark tracking-wide">
          Accommodation
        </h2>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-10 px-6 md:px-16 pb-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        {suites.map((suite) => (
          <div 
            key={suite.id}
            className="group relative flex-none w-[90vw] md:w-[65vw] lg:w-[45vw] h-[60vh] md:h-[65vh] snap-center overflow-hidden bg-brand-dark shadow-xl"
          >
            <img 
              src={suite.image_url || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"} 
              alt={suite.name}
              className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end text-white">
              
              <div className="max-w-xl">
                {/* Reduced heading size so it doesn't overpower the image */}
                <h3 className="text-2xl md:text-3xl font-light mb-2 drop-shadow-md">
                  {suite.name}
                </h3>
                <p className="text-white/80 font-light text-sm leading-relaxed mb-6 drop-shadow-sm line-clamp-2">
                  {suite.description}
                </p>
              </div>
              
              {suite.amenities && suite.amenities.length > 0 && (
                <div className="flex flex-wrap items-center gap-6 md:gap-8 mb-8">
                  {suite.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex flex-col items-center justify-center">
                      {getAmenityIcon(amenity)}
                      <span className="text-[9px] md:text-[10px] capitalize tracking-wider font-light text-white/80">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              
              <div>
                {/* Replaced generic button with Next.js Link routing to dedicated suite page */}
                <Link 
                  href={`/suites/${suite.id}`}
                  className="inline-block bg-[#A67540] text-white px-8 py-3 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#8c6235] transition-colors duration-300 shadow-lg"
                >
                  View Suite
                </Link>
              </div>

            </div>
          </div>
        ))}

        <div className="flex-none w-[1px] sm:w-[5vw]" />
      </div>

    </section>
  )
}