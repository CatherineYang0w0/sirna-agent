import { NextResponse } from 'next/server'

export async function POST(req) {
  const body = await req.json()
  const GEMINI_KEY = process.env.GEMINI_API_KEY

  if (!GEMINI_KEY) {
    return NextResponse.json({ error: 'Gemini API key not configured on server.' }, { status: 500 })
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
    // Support both API key (query) and bearer token (Authorization) styles.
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
      }),
      // set a reasonable timeout via AbortController if desired in future
    })

    const status = resp.status
    const textBody = await resp.text()

    if (!resp.ok) {
      // Return Gemini status and body to help debugging (does not expose key)
      return NextResponse.json({ error: 'gemini_error', status, body: textBody }, { status: 502 })
    }

    let data
    try {
      data = JSON.parse(textBody)
    } catch (_) {
      data = null
    }

    const out =
      data?.candidates?.[0]?.content?.[0]?.text ||
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      textBody ||
      JSON.stringify(data)

    return NextResponse.json({ text: out })
  } catch (e) {
    // Network / fetch-level error
    return NextResponse.json({ error: 'fetch_failed', message: e.message }, { status: 500 })
  }
}
