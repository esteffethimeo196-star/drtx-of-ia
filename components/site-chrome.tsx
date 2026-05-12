'use client'

import { PageBackdrop } from '@/components/page-backdrop'
import { SiteHeader } from '@/components/site-header'
import type { ReactNode } from 'react'

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <PageBackdrop />
      <SiteHeader />
      <div className="relative z-10 min-h-[calc(100vh-5rem)]">{children}</div>
      <footer className="relative z-10 border-t border-white/[0.06] py-8 text-center text-sm text-zinc-500">
        © 2026 SCP AI — Tous droits réservés
      </footer>
    </>
  )
}
