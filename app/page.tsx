'use client'

import { SiteChrome } from '@/components/site-chrome'
import { useUserSettings } from '@/components/user-settings-context'
import { useChat } from '@ai-sdk/react'
import {
  DefaultChatTransport,
  type FileUIPart,
  type TextUIPart,
  type UIMessage,
} from 'ai'
import {
  Bot,
  Image as ImageIcon,
  Loader2,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'

function renderMessageParts(message: UIMessage) {
  return message.parts.map((part, index) => {
    if (part.type === 'text') {
      const p = part as TextUIPart
      if (!p.text) return null
      return (
        <div key={index} className="whitespace-pre-wrap break-words">
          {p.text}
        </div>
      )
    }
    if (part.type === 'file') {
      const p = part as FileUIPart
      return (
        <img
          key={index}
          src={p.url}
          alt=""
          className="mt-3 max-h-64 w-full max-w-md rounded-xl border border-white/10 object-contain"
        />
      )
    }
    return null
  })
}

const features = [
  {
    icon: Zap,
    title: 'Rapide',
    desc: 'Réponses instantanées pour une productivité maximale',
  },
  {
    icon: Shield,
    title: 'Sécurisé',
    desc: 'Vos données sont protégées et confidentielles',
  },
  {
    icon: Sparkles,
    title: 'Intelligent',
    desc: 'IA avancée qui comprend vos besoins',
  },
] as const

export default function Home() {
  const { settings } = useUserSettings()

  const transport = useMemo(
    () => new DefaultChatTransport({ api: '/api/chat' }),
    [],
  )

  const { messages, sendMessage, status, setMessages } = useChat({ transport })
  const [input, setInput] = useState('')
  const [imageBusy, setImageBusy] = useState(false)
  const [imageError, setImageError] = useState<string | null>(null)

  const busy = status === 'submitted' || status === 'streaming' || imageBusy

  const chatPad = settings.compactChat ? 'p-3 md:p-4' : 'p-5 md:p-6'
  const bubblePad = settings.compactChat ? 'px-3 py-2' : 'px-4 py-3'
  const msgGap = settings.compactChat ? 'space-y-2' : 'space-y-4'

  const sendTextMessage = useCallback(async () => {
    const text = input.trim()
    if (!text || busy) return
    setInput('')
    setImageError(null)
    await sendMessage({ text })
  }, [input, busy, sendMessage])

  const onChatSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      await sendTextMessage()
    },
    [sendTextMessage],
  )

  const onGenerateImage = useCallback(async () => {
    const prompt = input.trim()
    if (!prompt) {
      setImageError('Décrivez l’image dans le champ avant de générer.')
      return
    }
    if (busy) return

    setImageError(null)
    setImageBusy(true)
    try {
      const res = await fetch('/api/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      const data: { base64?: string; mediaType?: string; error?: string } =
        await res.json()

      if (!res.ok || !data.base64 || !data.mediaType) {
        throw new Error(data.error || 'Génération impossible')
      }

      const dataUrl = `data:${data.mediaType};base64,${data.base64}`

      const userMsg: UIMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        parts: [{ type: 'text', text: `Génération d’image : ${prompt}` }],
      }
      const assistantMsg: UIMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        parts: [
          { type: 'text', text: 'Voici le rendu généré :' },
          {
            type: 'file',
            url: dataUrl,
            mediaType: data.mediaType,
          },
        ],
      }

      setMessages((prev) => [...prev, userMsg, assistantMsg])
      setInput('')
    } catch (err) {
      setImageError(err instanceof Error ? err.message : 'Erreur inconnue')
    } finally {
      setImageBusy(false)
    }
  }, [input, busy, setMessages])

  return (
    <SiteChrome>
      <div className="relative min-h-screen bg-[#050505] text-white antialiased">
        <main className="relative z-10">
          <section
            id="accueil"
            className="mx-auto max-w-3xl px-5 pb-16 pt-12 text-center md:px-8 md:pt-16"
          >
            <div className="mx-auto mb-8 flex justify-center">
              <img
                src="/logo.png"
                alt="SCP Network"
                className="h-28 w-28 rounded-full border border-green-500/35 object-cover shadow-[0_0_60px_rgba(34,197,94,0.2)] md:h-36 md:w-36"
              />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Bienvenue sur{' '}
              <span className="text-[#22c55e]">SCP AI</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
              Explorez nos services et discutez avec notre IA propulsée par
              Groq — instantanée, intelligente, gratuite.
            </p>
            <div className="mt-10 flex flex-col items-center gap-3">
              <a
                href="#ia"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#22c55e] px-10 py-4 text-base font-bold text-[#050505] shadow-[0_0_40px_rgba(34,197,94,0.35)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Bot className="h-5 w-5" />
                Ouvrir l&apos;IA
              </a>
              <p className="text-xs text-zinc-500">
                Propulsé par Groq · LLaMA 3
              </p>
            </div>
          </section>

          <section
            id="services"
            className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16"
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {features.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] p-6 shadow-xl transition-colors hover:border-[#22c55e]/25"
                >
                  <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-black/50 p-2.5">
                    <Icon
                      className="h-6 w-6 text-[#22c55e]"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h2 className="text-lg font-bold text-white">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="ia" className="mx-auto max-w-5xl px-5 pb-20 md:px-8">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500">
                Assistant
              </h2>
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#22c55e]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
                </span>
                En ligne
              </span>
            </div>

            <div className="flex h-[min(520px,calc(100vh-12rem))] flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0a0a0a] shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.03] px-4 py-3.5">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
                  <Zap className="h-3.5 w-3.5 text-[#22c55e]" />
                  IA Assistant &amp; Design
                </span>
              </div>

              <div
                className={`min-h-0 flex-1 overflow-y-auto ${chatPad} ${msgGap}`}
              >
                {messages.length === 0 && settings.showEmptyChatHint ? (
                  <p className="text-center text-sm text-zinc-500">
                    Posez une question ou décrivez une image à générer.
                  </p>
                ) : null}
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl ${bubblePad} ${
                        m.role === 'user'
                          ? 'bg-[#22c55e] text-[#050505]'
                          : 'border border-white/10 bg-white/[0.04] text-zinc-100'
                      }`}
                    >
                      {renderMessageParts(m)}
                    </div>
                  </div>
                ))}
              </div>

              {imageError ? (
                <div className="px-4 text-sm text-red-400 md:px-6">
                  {imageError}
                </div>
              ) : null}

              <form
                onSubmit={onChatSubmit}
                className="flex items-center gap-2 border-t border-white/[0.06] bg-black/30 p-4 md:px-5"
              >
                <button
                  type="button"
                  title="Générer une image (gratuit, sans compte)"
                  disabled={busy}
                  onClick={() => void onGenerateImage()}
                  className="group shrink-0 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-[#22c55e]/40 hover:bg-[#22c55e]/10 disabled:pointer-events-none disabled:opacity-40"
                >
                  {imageBusy ? (
                    <Loader2 className="h-5 w-5 animate-spin text-[#22c55e]" />
                  ) : (
                    <ImageIcon className="h-5 w-5 text-zinc-300 transition-colors group-hover:text-[#22c55e]" />
                  )}
                </button>
                <input
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#22c55e]/40 focus:outline-none disabled:opacity-50"
                  value={input}
                  placeholder="Message ou description d’image…"
                  disabled={busy}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (!settings.enterSendsMessage || e.key !== 'Enter')
                      return
                    if (e.shiftKey) return
                    if (e.nativeEvent.isComposing) return
                    e.preventDefault()
                    void sendTextMessage()
                  }}
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="shrink-0 rounded-xl bg-[#22c55e] px-5 py-3 text-sm font-bold text-[#050505] shadow-lg shadow-green-900/30 transition-colors hover:bg-[#4ade80] disabled:opacity-40"
                >
                  {status === 'submitted' || status === 'streaming' ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    'Envoyer'
                  )}
                </button>
              </form>
            </div>
          </section>
        </main>
      </div>
    </SiteChrome>
  )
}
