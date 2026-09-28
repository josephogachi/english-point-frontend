'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Cormorant_Garamond } from 'next/font/google'

// Register ScrollTrigger for scroll-based animations
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

interface BookingRatingProps {
  certImageUrl?: string | null;
  heading?: string | null;
  text?: string | null;
}

export function BookingRating({ certImageUrl, heading, text }: BookingRatingProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%', // Animation starts when the section is 20% visible from the bottom
        toggleActions: 'play none none reverse',
      }
    })

    // Slide in text from the left
    tl.fromTo(
      textRef.current,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' }
    )
    // Slide in image from the right, slightly scaled down
    .fromTo(
      imageRef.current,
      { opacity: 0, x: 40, scale: 0.95 },
      { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'power3.out' },
      "-=0.8" // Overlap the animations
    )
  }, { scope: containerRef })

  // Elegant fallback text if not yet configured in the CMS
  const activeHeading = heading || "A Benchmark of Coastal Excellence"
  const activeText = text || "Recognized globally for our unwavering commitment to luxury and guest satisfaction. With a remarkable Booking.com rating of 9.6, we invite you to experience the pinnacle of oceanfront hospitality, where every detail is meticulously curated for your comfort."

  return (
    // 'relative z-10 bg-white' forces this section to slide OVER your sticky Hero video
    <section ref={containerRef} className="relative z-10 w-full bg-white py-20 md:py-32 px-6 shadow-2xl">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        
        {/* Left: Creative Text Content */}
        <div ref={textRef} className="flex flex-col items-start opacity-0">
          <div className="flex items-center space-x-3 mb-6">
            <span className="w-12 h-[1px] bg-brand-orange" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-orange font-semibold">
              Award-Winning Hospitality
            </span>
          </div>
          
          <h2 className={`${cormorant.className} text-3xl md:text-5xl text-brand-dark leading-tight mb-6`}>
            {activeHeading}
          </h2>
          
          <p className="text-gray-600 font-light leading-relaxed text-sm md:text-base mb-10">
            {activeText}
          </p>
          
          {/* Aesthetic Rating Badge */}
          <div className="inline-flex items-center space-x-5 border-l-2 border-brand-orange pl-5 py-1">
            <span className={`${cormorant.className} text-5xl text-brand-dark leading-none`}>9.6</span>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-1">Rated Exceptional</span>
              <span className="text-xs text-brand-dark font-semibold tracking-wider">Booking.com</span>
            </div>
          </div>
        </div>

        {/* Right: Certificate Image */}
        <div ref={imageRef} className="relative w-full aspect-[4/3] flex items-center justify-center opacity-0">
          {certImageUrl ? (
            <img 
              src={certImageUrl} 
              alt="Booking.com Rating Certificate" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          ) : (
            <div className="w-full h-full border border-dashed border-gray-300 flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-6 text-center">
              <span className="text-xs uppercase tracking-widest mb-2">Certificate Image Placeholder</span>
              <span className="text-[10px]">Upload via Filament Admin Dashboard</span>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}