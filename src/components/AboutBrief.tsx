'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface AboutBriefProps {
  imageUrl?: string | null;
  text?: string;
}

export function AboutBrief({ 
  imageUrl, 
  text = "Nestled along the pristine Mombasa coastline, English Point Residency redefines the standard of luxury living in East Africa. Our visionary architecture seamlessly blends modern sophistication with the organic beauty of the Indian Ocean, creating an unparalleled sanctuary for those who seek the extraordinary." 
}: AboutBriefProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      }
    })

    // Slide text elegantly up from the bottom to match the centered alignment
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    )
    // Reveal image smoothly
    .fromTo(
      imageRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
      "-=0.8"
    )
  }, { scope: containerRef })

  return (
    // items-stretch forces both the left and right sides to be the exact same height
    <section ref={containerRef} className="relative z-10 w-full bg-white flex flex-col md:flex-row items-stretch">
      
      {/* Left Half: Text Content (Padding increased slightly for a better balanced height) */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-16 lg:p-24">
        {/* items-center added here to center the button horizontally */}
        <div ref={textRef} className="max-w-md w-full flex flex-col items-center opacity-0">
          
          {/* text-center added to perfectly center the paragraph */}
          <p className="text-gray-600 font-light leading-relaxed text-sm md:text-base text-center mb-10">
            {text}
          </p>

          <Link 
            href="/about"
            className="group relative inline-flex items-center text-[10px] uppercase tracking-[0.25em] font-medium text-brand-dark hover:text-brand-orange transition-colors duration-300"
          >
            <span className="mr-4">View More</span>
            <span className="w-10 h-[1px] bg-brand-dark group-hover:bg-brand-orange group-hover:w-16 transition-all duration-300" />
          </Link>
        </div>
      </div>

      {/* Right Half: Edge-to-Edge Image */}
      {/* min-h-[350px] provides a good mobile height before flex-col stacks it */}
      <div className="w-full md:w-1/2 relative min-h-[350px] md:min-h-auto">
        <div ref={imageRef} className="absolute inset-0 w-full h-full opacity-0">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="About English Point" 
              className="w-full h-full object-cover"
            />
          ) : (
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2500&auto=format&fit=crop" 
              alt="Luxury Architecture" 
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>
      
    </section>
  )
}