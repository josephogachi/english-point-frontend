import Link from 'next/link'
import { Cormorant_Garamond } from 'next/font/google'

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600'],
  display: 'swap',
})

export function Footer() {
  return (
    <footer className="relative z-20 w-full bg-[#1A100A] text-white pt-24 pb-12 px-6 md:px-12 lg:px-24 border-t border-white/10">
      
      {/* Top Grid Section */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
        
        {/* Column 1: Brand */}
        <div className="flex flex-col space-y-6">
          <Link href="/">
            <span className={`${cormorant.className} text-3xl tracking-widest uppercase text-white`}>
              English Point
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed font-light pr-4">
            A bespoke residence and marina offering unparalleled luxury, breathtaking ocean views, and exclusive experiences on the coast.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col space-y-6 lg:pl-12">
          <h4 className="text-[#A67540] text-[10px] uppercase tracking-[0.25em] font-semibold">
            Explore
          </h4>
          <nav className="flex flex-col space-y-4">
            {['The Residency', 'Accommodation', 'Experiences', 'Gallery', 'Contact Us'].map((item) => (
              <Link 
                key={item} 
                href={`/${item.toLowerCase().replace(' ', '-')}`}
                className="text-white/70 hover:text-[#A67540] text-sm tracking-wide transition-colors duration-300 w-max"
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3: Contact Info */}
        <div className="flex flex-col space-y-6">
          <h4 className="text-[#A67540] text-[10px] uppercase tracking-[0.25em] font-semibold">
            Contact
          </h4>
          <div className="flex flex-col space-y-4 text-white/70 text-sm font-light">
            <p>
              Silos Road, English Point<br />
              Mombasa, Kenya
            </p>
            <a href="tel:+254700000000" className="hover:text-[#A67540] transition-colors">
              +254 700 000 000
            </a>
            <a href="mailto:info@englishpoint.com" className="hover:text-[#A67540] transition-colors uppercase tracking-wider text-xs">
              info@englishpoint.com
            </a>
          </div>
        </div>

        {/* Column 4: Newsletter */}
        <div className="flex flex-col space-y-6">
          <h4 className="text-[#A67540] text-[10px] uppercase tracking-[0.25em] font-semibold">
            Newsletter
          </h4>
          <p className="text-white/60 text-sm font-light">
            Subscribe to receive updates on exclusive offers and new experiences.
          </p>
          <form className="relative group mt-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="w-full bg-transparent border-b border-white/20 text-white text-xs tracking-[0.1em] py-3 pr-10 focus:outline-none focus:border-[#A67540] transition-colors placeholder:text-white/30"
              required
            />
            <button 
              type="submit" 
              className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 group-hover:text-[#A67540] transition-colors p-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Legal & Social Section */}
      <div className="max-w-[1400px] mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <p className="text-[10px] uppercase tracking-widest text-white/40">
          © {new Date().getFullYear()} English Point Residency. All Rights Reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center space-x-6">
          <a href="#" className="text-white/40 hover:text-[#A67540] transition-colors">
            <span className="sr-only">Instagram</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#" className="text-white/40 hover:text-[#A67540] transition-colors">
            <span className="sr-only">Facebook</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>

    </footer>
  )
}