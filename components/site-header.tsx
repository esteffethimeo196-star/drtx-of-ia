'use client'

import { SignInButton, UserButton, useAuth } from '@clerk/nextjs'
import { Bot, Settings, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function SiteHeader() {
  const pathname = usePathname()
  const { isSignedIn, isLoaded } = useAuth()
  const isHome = pathname === '/'

  const accueil = isHome ? '#accueil' : '/#accueil'
  const services = isHome ? '#services' : '/#services'
  const ia = isHome ? '#ia' : '/#ia'

  return (
    <header className="relative z-50 border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 md:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <img
            src="/logo.png"
            alt=""
            className="h-9 w-9 shrink-0 rounded-full border border-green-500/40 object-cover shadow-[0_0_20px_rgba(34,197,94,0.25)] sm:h-10 sm:w-10"
          />
          <span className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">
            SCP <span className="text-[#22c55e]">Network</span>
          </span>
        </Link>

        <nav className="flex shrink-0 items-center gap-3 text-xs text-zinc-400 sm:gap-6 sm:text-sm md:gap-8">
          <a href={accueil} className="transition-colors hover:text-white">
            Accueil
          </a>
          <a href={services} className="transition-colors hover:text-white">
            Services
          </a>
          <a href={ia} className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-3">
          <Link
            href="/parametres"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-300 transition-colors hover:border-[#22c55e]/30 hover:bg-white/10 hover:text-white"
            title="Paramètres"
            aria-label="Paramètres"
          >
            <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>

          <a
            href={ia}
            className="flex items-center gap-1.5 rounded-full border border-[#22c55e]/50 bg-[#22c55e]/10 px-2.5 py-2 text-xs font-semibold text-[#22c55e] transition-colors hover:bg-[#22c55e]/20 sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Bot className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">IA Assistant</span>
            <span className="sm:hidden">IA</span>
          </a>

          {!isLoaded ? (
            <div className="h-9 w-9 shrink-0 rounded-full border border-white/10 bg-white/5" />
          ) : isSignedIn ? (
            <UserButton />
          ) : (
            <SignInButton mode="modal">
              <button
                type="button"
                aria-label="Connexion"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 sm:px-3"
              >
                <User className="h-4 w-4 text-[#22c55e] sm:hidden" aria-hidden />
                <span className="hidden sm:inline">Connexion</span>
              </button>
            </SignInButton>
          )}
        </div>
      </div>
    </header>
  )
}
