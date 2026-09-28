'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

interface HeroProps {
  title: string;
  videoUrl: string | null;
}

export function Hero({ title, videoUrl }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollLineRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Cinematic delay: lets the 4K video play cleanly for nearly 2 seconds before text reveals
    const tl = gsap.timeline({ delay: 1.8 })
    
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.8, ease: 'power3.out' }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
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
      {/* Background 4K Video */}
      <div className="absolute inset-0 z-0 opacity-75">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2500&q=85"
            alt="English Point Ocean View"
            className="w-full h-full object-cover scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
      </div>

      {/* Cinematic Hero Content Positioned in the Lower Quarter */}
      <div className="absolute bottom-20 left-6 md:left-16 right-6 z-10 flex flex-col items-start max-w-4xl">
        <p 
          ref={subtitleRef}
          className="mb-3 text-brand-orange text-[10px] sm:text-xs uppercase tracking-[0.4em] font-medium opacity-0"
        >
          Mombasa Peninsula &middot; Oceanfront Luxury
        </p>
        <h1
          ref={titleRef}
          className="text-white text-2xl sm:text-4xl lg:text-5xl font-serif font-light tracking-wide leading-tight drop-shadow-2xl opacity-0"
        >
          {title}
        </h1>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-3">
        <span className="text-white/60 text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <div ref={scrollLineRef} className="w-[1px] h-12 bg-brand-orange" />
      </div>
    </section>
  )
}