import { clerkAppearance } from '@/lib/clerk-appearance'
import { SignUp } from '@clerk/nextjs'
import Link from 'next/link'

export default function SignUpPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <div
        className="landing-grid pointer-events-none fixed inset-0 opacity-50"
        aria-hidden
      />
      <div className="landing-glow pointer-events-none fixed inset-0" aria-hidden />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-6">
        <Link
          href="/"
          className="mb-6 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          ← Accueil
        </Link>
        <SignUp path="/sign-up" routing="path" appearance={clerkAppearance} />
      </div>
    </div>
  )
}
