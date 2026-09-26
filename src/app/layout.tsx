import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'English Point Residence & Marina',
  description: 'Experience unparalleled luxury at the edge of the Indian Ocean.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${inter.className} bg-white text-slate-900 min-h-screen`}>
        <Providers>
          <main className="relative flex flex-col w-full min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}