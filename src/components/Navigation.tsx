'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Cormorant_Garamond } from 'next/font/google'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600'],
  display: 'swap',
})

interface NavigationProps {
  siteLogo?: string | null;
  onOpenEnquiry: () => void;
}

// Updated navigation structure with sub-menus
const navLinks = [
  { name: 'Home', href: '/' },
  { 
    name: 'The Residency', 
    href: '#about',
    subItems: [
      { name: 'Our Story', href: '/about-us' },
      { name: 'Amenities', href: '/amenities' },
    ]
  },
  { 
    name: 'Accommodation', 
    href: '#suites-showcase',
    subItems: [
      { name: 'Ocean Suites', href: '/suites/ocean' },
      { name: 'Penthouses', href: '/suites/penthouse' },
    ]
  },
  { name: 'Experiences', href: '#attractions' },
  { name: 'Gallery', href: '/gallery' },
]

export function Navigation({ siteLogo, onOpenEnquiry }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  const handleLinkClick = (link: typeof navLinks[0], e: React.MouseEvent) => {
    if (link.subItems) {
      e.preventDefault()
      setOpenSubMenu(openSubMenu === link.name ? null : link.name)
    } else {
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* 1. MAIN TOP NAVBAR */}
      <nav 
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          <Link href="/" className="relative z-50">
            {siteLogo ? (
              <img src={siteLogo} alt="English Point Logo" className="h-10 w-auto object-contain" />
            ) : (
              <span className={`${cormorant.className} text-2xl text-white tracking-widest uppercase`}>
                English Point
              </span>
            )}
          </Link>

          <div className="flex items-center space-x-8 z-50">
            <button 
              onClick={onOpenEnquiry}
              className="hidden md:block border border-white/40 hover:border-white text-white px-6 py-2 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-300"
            >
              Book Now
            </button>

            <button 
              onClick={() => setIsOpen(true)}
              className="group flex flex-col items-end justify-center w-8 h-8 space-y-1.5 focus:outline-none"
            >
              <span className="w-8 h-[1px] bg-white transition-all duration-300 group-hover:w-6" />
              <span className="w-6 h-[1px] bg-white transition-all duration-300 group-hover:w-8" />
              <span className="w-4 h-[1px] bg-white transition-all duration-300 group-hover:w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. INVISIBLE CLICK-AWAY ZONE */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 cursor-w-resize"
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* 3. THE SLIDING DRAWER MENU */}
      <div 
        className={`fixed top-0 right-0 h-screen w-[85vw] md:w-[50vw] bg-[#1A100A] z-50 transform transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col justify-center border-l border-white/5 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        
        {/* Close Button Inside Drawer */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 md:top-12 md:right-12 p-2 text-white/50 hover:text-[#A67540] transition-colors focus:outline-none"
        >
          <svg className="w-8 h-8 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Inner Menu Container */}
        <div className="flex flex-col items-start pl-12 md:pl-24 lg:pl-32">
          
          <p className="text-[#A67540] text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-medium mb-12">
            Navigation
          </p>

          <div className="space-y-6 md:space-y-8 w-full pr-12">
            {navLinks.map((link, index) => (
              <div key={index} className="flex flex-col">
                <Link 
                  href={link.href}
                  onClick={(e) => handleLinkClick(link, e)}
                  className="group relative flex items-center justify-between w-max overflow-hidden"
                >
                  <div className="flex items-center">
                    <span className="absolute left-0 w-4 h-[1px] bg-[#A67540] opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out" />
                    
                    {/* Refined normal font size matching the reference[cite: 4] */}
                    <span 
                      className={`${cormorant.className} block text-3xl md:text-4xl text-white font-light tracking-wide transition-all duration-500 ease-out group-hover:translate-x-8 group-hover:text-[#A67540]`}
                    >
                      {link.name}
                    </span>
                  </div>

                  {/* Sub-menu Chevron Indicator */}
                  {link.subItems && (
                    <svg 
                      className={`w-4 h-4 ml-6 text-white/40 transition-transform duration-300 ${openSubMenu === link.name ? 'rotate-180 text-[#A67540]' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>

                {/* Sub-menu Expansion */}
                <div 
                  className={`grid transition-all duration-500 ease-in-out ${
                    openSubMenu === link.name ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden flex flex-col space-y-3 pl-4 border-l border-white/10 ml-2">
                    {link.subItems?.map((sub, idx) => (
                      <Link 
                        key={idx} 
                        href={sub.href}
                        onClick={() => setIsOpen(false)}
                        className="text-[10px] md:text-xs text-white/50 hover:text-[#A67540] uppercase tracking-widest transition-colors py-1"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Details[cite: 4] */}
          <div className="pt-12 mt-12 border-t border-white/10 flex flex-col space-y-4 w-4/5">
            <a href="mailto:info@englishpoint.com" className="text-white/60 text-[9px] md:text-[10px] tracking-[0.2em] hover:text-[#A67540] transition-colors uppercase">
              INFO@ENGLISHPOINT.COM
            </a>
            <a href="tel:+254700000000" className="text-white/60 text-[9px] md:text-[10px] tracking-[0.2em] hover:text-[#A67540] transition-colors">
              +254 700 000 000
            </a>
          </div>

        </div>
      </div>
    </>
  )
}