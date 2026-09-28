'use client'

import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'

interface NavigationProps {
  siteLogo?: string | null; // Dynamic logo streamed from Laravel backend
  onOpenEnquiry: () => void;
}

export function Navigation({ siteLogo, onOpenEnquiry }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (isOpen) {
      // Sophisticated curtain drop reveal
      gsap.to(overlayRef.current, {
        y: '0%',
        duration: 0.8,
        ease: 'power4.inOut',
      })
      // Staggered text reveal with slight rotation for a bespoke feel
      gsap.fromTo(
        linksRef.current?.children || [],
        { y: 50, opacity: 0, rotateX: -15 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.4 }
      )
    } else {
      // Pull the curtain back up
      gsap.to(overlayRef.current, {
        y: '-100%',
        duration: 0.7,
        ease: 'power4.inOut',
      })
    }
  }, [isOpen])

  return (
    <>
      {/* Floating Header (Removed blend-difference from wrapper so logo stays true color) */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-6 md:px-12 text-white">
        {/* Hamburger with mix-blend-difference applied individually for contrast */}
        <button
          onClick={() => setIsOpen(true)}
          className="group flex flex-col space-y-1.5 p-2 hover:opacity-80 transition-opacity mix-blend-difference"
        >
          <span className="w-8 h-[1px] bg-white group-hover:bg-brand-orange transition-colors duration-300" />
          <span className="w-6 h-[1px] bg-white group-hover:bg-brand-orange transition-colors duration-300" />
        </button>

        {/* Floating Brand Mark - Dynamic Admin Logo (Completely clean, true original colors) */}
        <div className="relative w-40 h-12 flex items-center justify-center">
          {siteLogo ? (
            <Image 
              src={siteLogo}
              alt="English Point"
              fill
              sizes="160px"
              unoptimized={true}
              className="object-contain" 
            />
          ) : (
            <span className="text-white text-xs uppercase tracking-[0.3em] font-medium">
              English Point
            </span>
          )}
        </div>

        {/* Enquire button with mix-blend-difference applied individually for contrast */}
        <button
          onClick={onOpenEnquiry}
          className="text-[11px] uppercase tracking-[0.25em] font-medium border-b border-white pb-1 hover:text-brand-orange hover:border-brand-orange transition-colors duration-300 mix-blend-difference"
        >
          Enquire
        </button>
      </header>

      {/* Full-Screen Jet Black Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-50 bg-brand-dark text-white flex flex-col justify-center items-center translate-y-[-100%]"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-8 left-8 md:left-12 group flex items-center space-x-3 text-[11px] uppercase tracking-[0.25em]"
        >
          <span className="w-8 h-[1px] bg-white group-hover:bg-brand-orange group-hover:w-12 transition-all duration-300" />
          <span className="group-hover:text-brand-orange transition-colors duration-300">Close</span>
        </button>

        {/* Centered Logo in Overlay */}
        <div className="absolute top-8 right-8 md:right-12 w-32 h-10 opacity-80 flex items-center justify-end">
           {siteLogo ? (
             <Image 
              src={siteLogo} 
              alt="English Point"
              fill
              sizes="128px"
              unoptimized={true}
              className="object-contain" 
            />
           ) : (
             <span className="text-white text-[10px] uppercase tracking-[0.2em]">
               English Point
             </span>
           )}
        </div>

        {/* Navigation Links */}
        <nav ref={linksRef} className="flex flex-col items-center space-y-8 text-center perspective-1000">
          {[
            { name: 'The Residences', href: '#residences' },
            { name: 'Marina & Boardwalk', href: '#marina' },
            { name: 'Ansui Spa & Dining', href: '#dining' },
            { name: 'The Penthouse Collection', href: '#penthouses' },
          ].map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="group relative text-4xl md:text-6xl font-extralight tracking-wide text-white transition-colors"
            >
              <span className="relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-orange transition-all duration-500">
                {link.name}
              </span>
            </a>
          ))}
          
          <button
            onClick={() => {
              setIsOpen(false)
              onOpenEnquiry()
            }}
            className="mt-12 text-[11px] uppercase tracking-[0.3em] px-10 py-5 border border-white/20 hover:border-brand-orange hover:bg-brand-orange/10 hover:text-brand-orange transition-all duration-300"
          >
            Request Allocation
          </button>
        </nav>
      </div>
    </>
  )
}