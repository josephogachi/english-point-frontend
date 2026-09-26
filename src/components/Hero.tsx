'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollLineRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      "-=1"
    )
    .fromTo(
      scrollLineRef.current,
      { scaleY: 0, transformOrigin: "top" },
      { scaleY: 1, duration: 1.5, ease: "power2.inOut", repeat: -1, yoyo: true },
      "-=0.5"
    )
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-brand-dark">
      {/* Background Media Container - Replace src with actual English Point imagery later */}
      <div className="absolute inset-0 z-0 opacity-70">
        <img
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2500&q=85"
          alt="English Point Ocean View"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-brand-dark/40" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1
          ref={titleRef}
          className="text-white text-4xl md:text-6xl lg:text-7xl font-extralight tracking-wide leading-tight max-w-5xl drop-shadow-lg"
        >
          A coastal sanctuary unlike any other
        </h1>
        <p 
          ref={subtitleRef}
          className="mt-8 text-brand-orange text-xs md:text-sm uppercase tracking-[0.4em] font-medium"
        >
          Mombasa Peninsula · Oceanfront Luxury
        </p>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-3">
        <span className="text-white/60 text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <div ref={scrollLineRef} className="w-[1px] h-12 bg-brand-orange" />
      </div>
    </section>
  )
}