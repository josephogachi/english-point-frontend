'use client'

import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'

interface NavigationProps {
  siteLogo?: string | null;
  onOpenEnquiry: () => void;
}

export function Navigation({ siteLogo, onOpenEnquiry }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (isOpen) {
      // Fade in the dark background click-away overlay
      gsap.to(backdropRef.current, { opacity: 1, duration: 0.5, display: 'block' })

      // Slide drawer in from the left
      gsap.to(drawerRef.current, {
        x: '0%',
        duration: 0.8,
        ease: 'power4.out',
      })
      
      // Staggered text reveal sliding slightly from left-to-right
      gsap.fromTo(
        linksRef.current?.children || [],
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.2 }
      )
    } else {
      // Slide drawer back out to the left
      gsap.to(drawerRef.current, {
        x: '-100%',
        duration: 0.6,
        ease: 'power4.inOut',
      })

      // Fade out the backdrop
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.5, display: 'none', delay: 0.2 })
    }
  }, [isOpen])

  return (
    <>
      {/* Floating Header (Unchanged) */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-6 md:px-12 text-white">
        <button
          onClick={() => setIsOpen(true)}
          className="group flex flex-col space-y-1.5 p-2 hover:opacity-80 transition-opacity mix-blend-difference"
        >
          <span className="w-8 h-[1px] bg-white group-hover:bg-brand-orange transition-colors duration-300" />
          <span className="w-6 h-[1px] bg-white group-hover:bg-brand-orange transition-colors duration-300" />
        </button>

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

        <button
          onClick={onOpenEnquiry}
          className="text-[11px] uppercase tracking-[0.25em] font-medium border-b border-white pb-1 hover:text-brand-orange hover:border-brand-orange transition-colors duration-300 mix-blend-difference"
        >
          Enquire
        </button>
      </header>

      {/* Invisible Click-Away Backdrop */}
      <div 
        ref={backdropRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm hidden opacity-0 cursor-pointer"
      />

      {/* Left-Side Drawer Menu */}
      <div
        ref={drawerRef}
        className="fixed top-0 left-0 bottom-0 z-50 w-[85vw] md:w-1/2 lg:w-[40vw] bg-brand-dark/90 backdrop-blur-xl border-r border-white/10 text-white flex flex-col justify-center px-10 md:px-16 -translate-x-full shadow-2xl"
      >
        {/* Drawer Logo (Top Left) */}
        <div className="absolute top-8 left-10 md:left-16 w-24 h-8">
           {siteLogo ? (
             <Image 
              src={siteLogo} 
              alt="English Point"
              fill
              sizes="96px"
              unoptimized={true}
              className="object-contain object-left" 
            />
           ) : (
             <span className="text-white text-[10px] uppercase tracking-[0.2em]">
               English Point
             </span>
           )}
        </div>

        {/* Close Button (Top Right of Drawer) */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 group flex items-center space-x-3 text-[11px] uppercase tracking-[0.25em]"
        >
          <span className="group-hover:text-brand-orange transition-colors duration-300">Close</span>
          <span className="w-8 h-[1px] bg-white group-hover:bg-brand-orange group-hover:w-12 transition-all duration-300" />
        </button>

        {/* Navigation Links - Scaled down & Left Aligned */}
        <nav ref={linksRef} className="flex flex-col items-start space-y-6 mt-12">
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
              className="group relative text-2xl md:text-3xl font-light tracking-wide text-white transition-colors"
            >
              <span className="relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-orange transition-all duration-300">
                {link.name}
              </span>
            </a>
          ))}
          
          <button
            onClick={() => {
              setIsOpen(false)
              onOpenEnquiry()
            }}
            className="mt-8 text-[10px] uppercase tracking-[0.3em] px-8 py-4 border border-white/20 hover:border-brand-orange hover:bg-brand-orange/10 hover:text-brand-orange transition-all duration-300"
          >
            Request Allocation
          </button>
        </nav>
      </div>
    </>
  )
}