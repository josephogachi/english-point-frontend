'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { Cormorant_Garamond } from 'next/font/google'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export interface Suite {
  id: number;
  name: string;
  description?: string;
  image_url?: string;
  amenities?: string[]; 
}

interface SuitesShowcaseProps {
  suites?: Suite[];
}

// Minimal, classic SVG Icon Mapper
const getAmenityIcon = (name: string) => {
  const iconClass = "w-4 h-4 md:w-5 md:h-5 opacity-70 stroke-[1.5] text-[#1A100A]";
  const n = name.toLowerCase();
  
  if (n.includes('wifi')) {
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" /></svg>;
  } else if (n.includes('ac') || n.includes('air')) {
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-1.5-1.5m0 0l-1.5 1.5m1.5-1.5v4.5m-15 4.5l1.5 1.5m0 0l1.5-1.5m-1.5 1.5V13.5m15 4.5l-1.5-1.5m0 0l-1.5 1.5m1.5-1.5V13.5m-15-4.5l1.5-1.5m0 0l1.5 1.5m-1.5-1.5V8.25M12 3v18" /></svg>;
  } else if (n.includes('tv') || n.includes('television')) {
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" /></svg>;
  } else if (n.includes('balcony') || n.includes('view')) {
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" /></svg>;
  } else if (n.includes('pool')) {
    return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8.25V18a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18V8.25m-18 0V6a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6v2.25m-18 0h18M5.25 6h.008v.008H5.25V6zM7.5 6h.008v.008H7.5V6zm2.25 0h.008v.008H9.75V6z" /></svg>;
  }
  
  return <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}

export function SuitesShowcase({ suites = [] }: SuitesShowcaseProps) {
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

  if (!suites || suites.length === 0) return null;

  return (
    <section ref={containerRef} className="relative w-full py-24 bg-[#F9F9F9] opacity-0">
      
      {/* Section Header */}
      <div className="text-center mb-16 px-6">
        <h2 className={`${cormorant.className} text-4xl md:text-5xl text-[#1A100A] tracking-wide`}>
          Accommodation
        </h2>
        <div className="w-12 h-[1px] bg-[#A67540] mx-auto mt-6" />
      </div>

      {/* Horizontal Sliding Container */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-8 md:gap-12 px-6 md:px-[10vw] pb-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        {suites.map((suite) => (
          <div 
            key={suite.id}
            className="flex-none w-[90vw] lg:w-[75vw] xl:w-[65vw] snap-center flex flex-col md:flex-row bg-white shadow-lg overflow-hidden group border border-gray-100"
          >
            {/* Left Side: Image (50%) */}
            <div className="relative w-full md:w-1/2 h-[40vh] md:h-[60vh] overflow-hidden">
              <img 
                src={suite.image_url || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"} 
                alt={suite.name}
                className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              />
            </div>

            {/* Right Side: Content (50%) */}
            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white relative">
              
              <h3 className={`${cormorant.className} text-3xl md:text-4xl text-[#1A100A] mb-4 font-medium`}>
                {suite.name}
              </h3>
              
              {/* Truncated Description */}
              <p className="text-[#1A100A]/70 font-light text-sm md:text-base leading-relaxed mb-8 line-clamp-3">
                {suite.description}
              </p>
              
              {/* Curated Amenities - Sliced to max 4 items to keep it clean */}
              {suite.amenities && suite.amenities.length > 0 && (
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-10">
                  {suite.amenities.slice(0, 4).map((amenity, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      {getAmenityIcon(amenity)}
                      <span className="text-xs md:text-sm text-[#1A100A]/80 font-light tracking-wide capitalize">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Classic View Button */}
              <div className="mt-auto md:mt-4">
                <Link 
                  href={`/suites/${suite.id}`}
                  className="inline-block border border-[#A67540] bg-[#A67540] text-white px-8 py-3 text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white hover:text-[#A67540] transition-colors duration-300"
                >
                  View Suite
                </Link>
              </div>

            </div>
          </div>
        ))}

        {/* Right padding spacer for horizontal scroll */}
        <div className="flex-none w-[1px] sm:w-[5vw]" />
      </div>

    </section>
  )
}