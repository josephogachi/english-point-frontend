'use client'

import { ReactNode } from 'react'
import { ReactLenis } from 'lenis/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  // Initialize QueryClient within state to prevent data loss across route changes
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        refetchOnWindowFocus: false,
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <ReactLenis root options={{ lerp: 0.05, duration: 1.2, smoothWheel: true }}>
        {children}
      </ReactLenis>
    </QueryClientProvider>
  )
}