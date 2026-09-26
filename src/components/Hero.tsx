'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
      )
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0 opacity-80">
        <img
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=85"
          alt="English Point Ocean View"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1
          ref={titleRef}
          className="text-white text-3xl md:text-6xl lg:text-7xl font-extralight tracking-widest leading-tight max-w-5xl"
        >
          Welcome to your coastal sanctuary
        </h1>
        <p className="mt-6 text-white/80 text-xs md:text-sm uppercase tracking-[0.4em] font-light">
          Mombasa Peninsula · Oceanfront Luxury
        </p>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2">
        <span className="text-white/50 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  )
}