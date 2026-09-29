'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface ExploreVillasProps {
  mediaUrl?: string | null;
  heading?: string;
  bodyText?: string;
  menuItems?: string[];
}

export function ExploreVillas({ 
  mediaUrl, 
  heading = "Our Villas", 
  bodyText = "EXPLORE",
  menuItems = ["CLIFF", "GARDEN", "BEACH"]
}: ExploreVillasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)

  useGSAP(() => {
    // We add a delay to the timeline so it pauses briefly before animating on entrance
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      delay: 0.3 // Delay the entrance animation for a dramatic effect
    })

    // Slide and fade in the Heading and "Explore" text
    tl.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    )
    // Stagger the horizontal sub-menu items below it
    .fromTo(
      menuRef.current?.children || [],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
      "-=0.6" // Overlaps the animation so it flows smoothly
    )
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative z-10 w-full h-[80vh] md:h-[90vh] overflow-hidden bg-brand-dark">
      
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        {mediaUrl && mediaUrl.endsWith('.mp4') ? (
          <video
            src={mediaUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            // Stunning aerial fallback image until you upload from the admin dashboard
            src={mediaUrl || "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2500&auto=format&fit=crop"}
            alt="Villas Aerial View"
            className="w-full h-full object-cover scale-105"
          />
        )}
        
        {/* Dark bottom gradient to ensure text readability */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Bottom Content Container - Everything aligned left */}
      <div className="absolute inset-x-6 md:inset-x-16 bottom-12 md:bottom-16 z-10 flex flex-col items-start text-white">
        
        {/* Heading & Body Content */}
        <div ref={contentRef} className="flex flex-col items-start opacity-0">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6">
            {heading}
          </h2>
          
          <div className="group cursor-pointer flex flex-col items-start mb-8">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium mb-2 group-hover:text-brand-orange transition-colors duration-300">
              {bodyText}
            </span>
            <span className="w-12 h-[1px] bg-white group-hover:w-full group-hover:bg-brand-orange transition-all duration-500" />
          </div>
        </div>

        {/* Horizontal Sub-Menu Items */}
        <ul ref={menuRef} className="flex flex-row flex-wrap items-center gap-8 md:gap-12 text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium">
          {menuItems.map((item, index) => (
            <li 
              key={index} 
              className="opacity-0 relative group cursor-pointer"
            >
              <span className="group-hover:text-brand-orange transition-colors duration-300">
                {item}
              </span>
              {/* Optional tiny dot indicator that shows on hover */}
              <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block" />
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}