'use client'

import { UserSettingsProvider } from '@/components/user-settings-context'
import { clerkAppearance } from '@/lib/clerk-appearance'
import { ClerkProvider } from '@clerk/nextjs'
import type { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider appearance={clerkAppearance}>
      <UserSettingsProvider>{children}</UserSettingsProvider>
    </ClerkProvider>
  )
}
