import type { ReactNode } from 'react'
import { AuthProvider } from './AuthProvider'
import { AppUIProvider } from './AppUIProvider'
import { QueryProvider } from './QueryProvider'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppUIProvider>{children}</AppUIProvider>
      </AuthProvider>
    </QueryProvider>
  )
}

