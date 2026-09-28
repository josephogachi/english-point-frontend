'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Cormorant_Garamond } from 'next/font/google'

// Load a bespoke luxury font tailored for high-end real estate
const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500'],
  display: 'swap',
})

interface HeroProps {
  title: string;
  videoUrl: string | null;
}

export function Hero({ title, videoUrl }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollLineRef = useRef<HTMLDivElement>(null)
  const scrollTextRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    // Extended delay (2.5s) lets the 4K video play and establish the mood before text reveals
    const tl = gsap.timeline({ delay: 2.5 })
    
    // 1. Reveal Subtitle
    tl.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    )
    // 2. Typing Effect: Stagger the opacity of each individual character instantly
    .to(
      '.hero-char',
      { opacity: 1, duration: 0.01, stagger: 0.06, ease: 'none' },
      "-=0.5" // Start typing slightly before the subtitle finishes appearing
    )
    // 3. Fade in the Scroll Indicator text
    .fromTo(
      scrollTextRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      "+=0.2"
    )
    // 4. Animate the pulsing scroll line
    .fromTo(
      scrollLineRef.current,
      { scaleY: 0, transformOrigin: "top" },
      { scaleY: 1, duration: 1.5, ease: "power2.inOut", repeat: -1, yoyo: true },
      "<" // Start at the exact same time as the scroll text
    )
  }, { scope: containerRef })

  return (
    // 'sticky top-0 z-0' locks the hero in place so content below slides up over it on scroll
    <section ref={containerRef} className="sticky top-0 z-0 w-full h-screen overflow-hidden bg-brand-dark">
      
      {/* Background Video - Displayed at 100% opacity and true native resolution */}
      <div className="absolute inset-0 z-0">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2500&q=85"
            alt="English Point Ocean View"
            className="w-full h-full object-cover"
          />
        )}
        
        {/* Soft gradient so the video pops while keeping text readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Cinematic Hero Content Positioned Center-Bottom */}
      <div className="absolute bottom-24 left-0 right-0 z-10 flex flex-col items-center justify-center text-center px-6 w-full">
        <p 
          ref={subtitleRef}
          className="mb-4 text-brand-orange text-[9px] sm:text-[10px] uppercase tracking-[0.4em] font-medium opacity-0 drop-shadow-md"
        >
          Mombasa Peninsula &middot; Oceanfront Luxury
        </p>
        
        {/* Smaller, centered, luxury typography mapped for a GSAP typing effect */}
        <h1
          className={`${cormorant.className} text-white text-2xl sm:text-3xl md:text-4xl font-light tracking-wider leading-tight drop-shadow-lg`}
        >
          {title.split('').map((char, index) => (
            <span key={index} className="hero-char opacity-0">
              {/* Preserve spaces by converting them to non-breaking spaces */}
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-3">
        <span ref={scrollTextRef} className="text-white/80 text-[8px] uppercase tracking-[0.3em] opacity-0">Scroll</span>
        <div ref={scrollLineRef} className="w-[1px] h-10 bg-brand-orange" />
      </div>
    </section>
  )
}