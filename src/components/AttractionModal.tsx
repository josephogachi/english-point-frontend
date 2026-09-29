'use client'

import { useEffect } from 'react'
import { Cormorant_Garamond } from 'next/font/google'
import { Attraction } from './Attractions'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['400', '500'],
  display: 'swap',
})

interface AttractionModalProps {
  isOpen: boolean;
  attraction: Attraction | null;
  onClose: () => void;
}

export function AttractionModal({ isOpen, attraction, onClose }: AttractionModalProps) {
  
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  if (!isOpen || !attraction) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md transition-opacity">
      
      {/* Invisible Click-away background */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#FAFAFA] flex flex-col md:flex-row shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-brand-dark/50 hover:text-brand-orange transition-colors mix-blend-difference md:mix-blend-normal"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left Side: Image */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          <img 
            src={attraction.image_url} 
            alt={attraction.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-6 h-[1px] bg-brand-orange" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-orange font-semibold">
              {attraction.distance}
            </span>
          </div>
          
          <h2 className={`${cormorant.className} text-3xl md:text-4xl text-brand-dark mb-6 leading-tight`}>
            {attraction.name}
          </h2>
          
          <p className="text-gray-600 font-light text-sm md:text-base leading-relaxed">
            {attraction.description}
          </p>
        </div>

      </div>
    </div>
  )
}