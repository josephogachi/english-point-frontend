'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Great_Vibes } from 'next/font/google'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// Load the sweeping script font
const greatVibes = Great_Vibes({ 
  subsets: ['latin'], 
  weight: ['400'],
  display: 'swap',
})

interface BookingRatingProps {
  certImageUrl?: string | null;
  heading?: string | null;
  text?: string | null;
  bookingUrl?: string | null;
}

export function BookingRating({ certImageUrl, heading, text, bookingUrl }: BookingRatingProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      }
    })

    tl.fromTo(
      textRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' }
    )
    .fromTo(
      imageRef.current,
      { opacity: 0, x: 30, filter: 'blur(5px)' },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' },
      "-=0.8"
    )
  }, { scope: containerRef })

  const activeHeading = heading || "A Touch of Coastal Magic"
  const activeText = text || "A 9.6 rating is more than a number—it is a reflection of genuine, soulful Kenyan hospitality. We blend the tranquil rhythm of the Indian Ocean with uncompromising luxury, ensuring every arrival feels perfectly like coming home."
  const activeBookingUrl = bookingUrl || "https://www.booking.com/"

  return (
    <section ref={containerRef} className="relative z-10 w-full bg-white py-12 px-6 shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.3)] overflow-hidden">
      
      {/* Organic Swahili Plaster Texture Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1604147706283-d7119b5b822c?q=80&w=2500&auto=format&fit=crop" 
          alt="White rough plaster texture" 
          className="w-full h-full object-cover opacity-40 mix-blend-multiply"
        />
        {/* Soft whitewash overlay to ensure text remains highly readable over the texture */}
        <div className="absolute inset-0 bg-white/60" />
      </div>

      {/* Content Container (z-10 ensures it sits above the texture) */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left: Script Heading, Text, and Booking Button */}
        <div ref={textRef} className="w-full md:w-5/12 flex flex-col items-start opacity-0">
          
          {/* Hardcoded #A67540 ensures the rich bronze/brown color applies instantly */}
          <h2 className={`${greatVibes.className} text-[3.5rem] md:text-7xl text-[#A67540] leading-[1.1] mb-6 drop-shadow-sm`}>
            {activeHeading}
          </h2>
          
          <p className="text-gray-700 font-light leading-relaxed text-sm md:text-base mb-8">
            {activeText}
          </p>

          <a 
            href={activeBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[#003B95] text-white text-sm font-semibold tracking-wide rounded hover:bg-[#00225A] transition-colors duration-300 shadow-md"
          >
            View on Booking.com
          </a>
        </div>

        {/* Right: Certificate Image */}
        <div ref={imageRef} className="w-full md:w-1/2 flex justify-end opacity-0">
          {certImageUrl ? (
            <img 
              src={certImageUrl} 
              alt="Booking.com Rating Certificate" 
              className="w-full max-w-md h-auto object-contain drop-shadow-xl"
            />
          ) : (
            <div className="w-full max-w-md aspect-[4/3] border border-dashed border-gray-400 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm text-gray-500 p-6 text-center">
              <span className="text-xs uppercase tracking-widest mb-2">Certificate Placeholder</span>
              <span className="text-[10px]">Upload via Filament</span>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}