'use client'

import { SiteChrome } from '@/components/site-chrome'
import { useUserSettings } from '@/components/user-settings-context'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { SignInButton, useAuth } from '@clerk/nextjs'
import Link from 'next/link'

export default function ParametresPage() {
  const { settings, setSettings, resetSettings } = useUserSettings()
  const { isSignedIn, isLoaded } = useAuth()

  return (
    <SiteChrome>
      <div className="relative min-h-screen bg-[#050505] text-white antialiased">
        <div className="mx-auto max-w-3xl px-5 py-10 md:px-8">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Paramètres
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Compte sécurisé via Clerk ; préférences enregistrées sur cet
            appareil.
          </p>

          <section className="mt-10 space-y-4 rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6">
            <h2 className="text-lg font-semibold text-white">Compte</h2>

            {!isLoaded ? (
              <p className="text-sm text-zinc-500">Chargement…</p>
            ) : isSignedIn ? (
              <>
                <p className="text-sm text-zinc-400">
                  Modifiez votre profil, votre e-mail, votre mot de passe et la
                  sécurité du compte sur la page dédiée.
                </p>
                <Link
                  href="/compte"
                  className="inline-flex rounded-xl bg-[#22c55e]/15 px-5 py-2.5 text-sm font-semibold text-[#22c55e] ring-1 ring-[#22c55e]/30 transition-colors hover:bg-[#22c55e]/25"
                >
                  Gérer mon compte →
                </Link>
              </>
            ) : (
              <>
                <p className="text-sm text-zinc-400">
                  Créez un compte ou connectez-vous pour enregistrer votre
                  identité, activer la double authentification et gérer vos
                  moyens de connexion.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      className="rounded-xl bg-[#22c55e] px-5 py-2.5 text-sm font-bold text-[#050505] transition-colors hover:bg-[#4ade80]"
                    >
                      Se connecter
                    </button>
                  </SignInButton>
                  <Link
                    href="/sign-up"
                    className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
                  >
                    Créer un compte
                  </Link>
                </div>
              </>
            )}
          </section>

          <section className="mt-8 space-y-2 rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6">
            <h2 className="text-lg font-semibold text-white">
              Préférences de l&apos;application
            </h2>
            <p className="pb-4 text-sm text-zinc-500">
              Stockées dans votre navigateur (localStorage), sans compte requis.
            </p>

            <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] py-4">
              <div className="space-y-1">
                <Label htmlFor="enter-send" className="text-white">
                  Entrée pour envoyer
                </Label>
                <p className="text-xs text-zinc-500">
                  La touche Entrée envoie le message (champ sur une ligne).
                </p>
              </div>
              <Switch
                id="enter-send"
                checked={settings.enterSendsMessage}
                onCheckedChange={(v) => setSettings({ enterSendsMessage: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] py-4">
              <div className="space-y-1">
                <Label htmlFor="compact" className="text-white">
                  Chat compact
                </Label>
                <p className="text-xs text-zinc-500">
                  Réduit les marges des bulles et de la zone de défilement.
                </p>
              </div>
              <Switch
                id="compact"
                checked={settings.compactChat}
                onCheckedChange={(v) => setSettings({ compactChat: v })}
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] py-4">
              <div className="space-y-1">
                <Label htmlFor="hint" className="text-white">
                  Message d&apos;accueil dans le chat
                </Label>
                <p className="text-xs text-zinc-500">
                  Affiche une courte aide lorsque la conversation est vide.
                </p>
              </div>
              <Switch
                id="hint"
                checked={settings.showEmptyChatHint}
                onCheckedChange={(v) => setSettings({ showEmptyChatHint: v })}
              />
            </div>

            <button
              type="button"
              onClick={resetSettings}
              className="mt-2 w-full rounded-xl border border-white/10 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5"
            >
              Réinitialiser les préférences
            </button>
          </section>

          <p className="mt-8 text-center text-xs text-zinc-600">
            <Link href="/" className="text-[#22c55e] hover:underline">
              ← Retour à l&apos;accueil
            </Link>
          </p>
        </div>
      </div>
    </SiteChrome>
  )
}
