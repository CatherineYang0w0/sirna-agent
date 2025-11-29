import { NextResponse } from 'next/server'

export async function POST(req) {
  const body = await req.json()
  const GEMINI_KEY = process.env.GEMINI_API_KEY
  const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY
  const DEEPSEEK_ENDPOINT = process.env.DEEPSEEK_ENDPOINT

  // Prefer Deepseek if configured (DEEPSEEK_API_KEY + DEEPSEEK_ENDPOINT)
  const useDeepseek = Boolean(DEEPSEEK_KEY && DEEPSEEK_ENDPOINT)

  if (!GEMINI_KEY && !useDeepseek) {
    return NextResponse.json({ error: 'No AI API key configured on server (GEMINI_API_KEY or DEEPSEEK_API_KEY required).' }, { status: 500 })
  }

  const { mode: bodyMode, gene = '', species = '', transcript = '', flow } = body
  const mode = bodyMode || flow || 'design'

  let prompt = ''
  if (mode === 'design') {
    prompt = `You are an siRNA design assistant. Gene=${gene} Species=${species} Transcript=${transcript}. Provide 3 candidate siRNAs, each with GC%, target position, and a short rationale.`
  } else if (mode === 'teaching') {
    prompt = 'You are an siRNA tutor. Provide a short lesson appropriate for a beginner researcher.'
  } else if (mode === 'troubleshoot' || mode === 'troubleshooting') {
    prompt = 'You are an siRNA troubleshooting assistant. Ask clarifying questions and provide prioritized checks and fixes.'
  } else {
    prompt = 'You are an siRNA assistant.'
  }

  try {
    if (useDeepseek) {
      // Generic Deepseek adapter: many vendor APIs accept a JSON { prompt } body and Bearer auth.
      // Configure DEEPSEEK_ENDPOINT and DEEPSEEK_API_KEY in your .env.local.
      const url = DEEPSEEK_ENDPOINT
      const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_KEY}`
      }

      const resp = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify({ prompt })
      })

      const status = resp.status
      const bodyText = await resp.text()

      if (!resp.ok) {
        return NextResponse.json({ error: 'deepseek_error', status, body: bodyText }, { status: 502 })
      }

      // Try parse response JSON; support common shapes
      let json
      try { json = JSON.parse(bodyText) } catch (_) { json = null }

      const out = json?.result || json?.text || json?.output || bodyText || JSON.stringify(json)
      return NextResponse.json({ text: out })
    }

    // Fallback to Gemini
    const isBearer = /^ya29\./.test(String(GEMINI_KEY))
    const baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent'
    const url = isBearer ? baseUrl : `${baseUrl}?key=${encodeURIComponent(GEMINI_KEY)}`

    const headers = { 'Content-Type': 'application/json' }
    if (isBearer) headers['Authorization'] = `Bearer ${GEMINI_KEY}`

    const resp = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }]
          }
        ]
      })
    })

    const status = resp.status
    const textBody = await resp.text()

    if (!resp.ok) return NextResponse.json({ error: 'gemini_error', status, body: textBody }, { status: 502 })

    let data
    try { data = JSON.parse(textBody) } catch (_) { data = null }

    const out =
      data?.candidates?.[0]?.content?.[0]?.text ||
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      textBody ||
      JSON.stringify(data)

    return NextResponse.json({ text: out })
  } catch (e) {
    // Network / fetch-level error
    return NextResponse.json({ error: 'fetch_failed', message: e.message }, { status: 500 })
  }
}
