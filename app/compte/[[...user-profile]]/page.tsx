import { SiteChrome } from '@/components/site-chrome'
import { clerkAppearance } from '@/lib/clerk-appearance'
import { UserProfile } from '@clerk/nextjs'
import { auth } from '@clerk/nextjs/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function ComptePage() {
  const { userId } = await auth()
  if (!userId) {
    redirect('/sign-in')
  }

  return (
    <SiteChrome>
      <div className="relative min-h-screen bg-[#050505] text-white antialiased">
        <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
          <Link
            href="/parametres"
            className="mb-6 inline-block text-sm text-zinc-400 transition-colors hover:text-white"
          >
            ← Paramètres
          </Link>
          <div className="flex justify-center overflow-x-auto">
            <UserProfile
              path="/compte"
              routing="path"
              appearance={clerkAppearance}
            />
          </div>
        </div>
      </div>
    </SiteChrome>
  )
}
