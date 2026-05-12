import { Buffer } from 'node:buffer'

export const runtime = 'nodejs'
export const maxDuration = 120

/**
 * Génération d’images sans clé API ni carte bancaire : service public Pollinations.
 * (Qualité / délais variables selon la charge du service.)
 */
export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Corps JSON invalide' }, { status: 400 })
  }

  const prompt =
    typeof body === 'object' &&
    body !== null &&
    'prompt' in body &&
    typeof (body as { prompt: unknown }).prompt === 'string'
      ? (body as { prompt: string }).prompt.trim()
      : ''

  if (!prompt) {
    return Response.json({ error: 'Le prompt est requis' }, { status: 400 })
  }

  const safePrompt = prompt.slice(0, 2000)

  const params = new URLSearchParams({
    width: '1024',
    height: '1024',
    nologo: 'true',
  })

  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(safePrompt)}?${params}`

  try {
    const upstream = await fetch(imageUrl, {
      signal: req.signal,
      headers: { Accept: 'image/*' },
    })

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => '')
      return Response.json(
        {
          error: `Service d’image indisponible (${upstream.status}). ${errText.slice(0, 200)}`,
        },
        { status: 502 },
      )
    }

    const buf = Buffer.from(await upstream.arrayBuffer())
    const mediaType =
      upstream.headers.get('content-type')?.split(';')[0]?.trim() ||
      'image/jpeg'

    return Response.json({
      base64: buf.toString('base64'),
      mediaType,
    })
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Erreur inconnue'
    return Response.json({ error: message }, { status: 500 })
  }
}
