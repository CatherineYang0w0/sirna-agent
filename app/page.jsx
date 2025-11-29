/*
siRNA Agent — Next.js + React Starter (Single-file starter + API proxy example)

How to use:
1) Create a Next.js 13 project (app router) with Tailwind CSS.
   - npx create-next-app@latest --experimental-app
   - Follow Tailwind setup: https://tailwindcss.com/docs/guides/nextjs
2) Copy the files below into your project:
   - app/page.jsx           (main UI)
   - app/api/generate/route.js   (server-side API route to proxy OpenAI)
3) Set environment variable OPENAI_API_KEY on your server (never expose on client).
4) Run: npm run dev

Files below are separated with `// ----- FILE: <path>` markers. Paste each file into the corresponding path.

This starter implements:
- Blue/green modern theme (Tailwind)
- Stepper driven Design / Teaching / Troubleshooting UI
- Client -> server API call to /api/generate (server proxies to OpenAI)
- State machine hooks for flow switching (basic)

You must install dependencies: none extra (uses native fetch). For icons, you can add lucide-react if you like.

*/

// ----- FILE: app/page.jsx

'use client'
import React, { useState } from 'react'

export default function Page() {
  const [mode, setMode] = useState('design') // 'design' | 'teaching' | 'troubleshoot'
  const [gene, setGene] = useState('')
  const [species, setSpecies] = useState('Homo sapiens')
  const [transcript, setTranscript] = useState('')
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [messages, setMessages] = useState([])

  const startDesign = async () => {
    // simple missing info check
    if (!gene) {
      alert('Please enter a gene symbol (e.g. TP53)')
      return
    }
    setLoading(true)
    setResult(null)
    const payload = {
      mode: 'design',
      gene,
      species,
      transcript
    }
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      setResult(data)
      setMessages(prev => [...prev, {role:'assistant', content: data.text || JSON.stringify(data)}])
    } catch (e) {
      setResult({error: e.message})
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="bg-gradient-to-r from-cyan-400 to-sky-600 text-slate-900 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 font-semibold text-2xl">siRNA Design Tutor — Demo</div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-12 gap-6">
        <aside className="col-span-3 bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-cyan-300 font-semibold mb-4">Modes</h2>
          <div className="flex flex-col gap-3">
            <button onClick={() => { setMode('teaching'); setStep(1)}} className={`py-3 rounded-lg font-medium ${mode==='teaching' ? 'bg-gradient-to-r from-cyan-500 to-sky-600 text-slate-900' : 'bg-slate-700 text-slate-200'}`}>Teaching</button>
            <button onClick={() => { setMode('design'); setStep(1)}} className={`py-3 rounded-lg font-medium ${mode==='design' ? 'bg-gradient-to-r from-cyan-500 to-sky-600 text-slate-900' : 'bg-slate-700 text-slate-200'}`}>Design</button>
            <button onClick={() => { setMode('troubleshoot'); setStep(1)}} className={`py-3 rounded-lg font-medium ${mode==='troubleshoot' ? 'bg-gradient-to-r from-cyan-500 to-sky-600 text-slate-900' : 'bg-slate-700 text-slate-200'}`}>Troubleshooting</button>
          </div>

          <div className="mt-8 text-slate-400 text-sm">
            <p className="font-medium text-slate-200">Quick actions</p>
            <button className="mt-3 w-full py-2 px-3 rounded-md bg-slate-700 border border-slate-600">Load Example: TP53</button>
            <button className="mt-2 w-full py-2 px-3 rounded-md bg-slate-700 border border-slate-600">Open Glossary</button>
          </div>
        </aside>

        <main className="col-span-6">
          <section className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-cyan-200 font-semibold">{mode === 'design' ? 'siRNA Design' : mode === 'teaching' ? 'Teaching Mode' : 'Troubleshooting'}</h3>
              <div className="text-sm text-slate-400">Step {step} / 5</div>
            </div>

            {/* stepper */}
            <div className="flex gap-3 mb-6">
              {[1,2,3,4,5].map(s => (
                <div key={s} className={`px-3 py-2 rounded-md text-sm ${s===step ? 'bg-cyan-500 text-slate-900 font-semibold' : 'bg-slate-700 text-slate-300'}`}>Step {s}</div>
              ))}
            </div>

            {/* main form content changes by mode */}
            {mode === 'design' && (
              <div>
                <div className="mb-4">
                  <label className="block text-sm text-slate-300 mb-1">Gene Symbol</label>
                  <input value={gene} onChange={e=>setGene(e.target.value)} className="w-full rounded-md p-3 bg-slate-800 border border-slate-700" placeholder="e.g. TP53" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Species</label>
                    <select value={species} onChange={e=>setSpecies(e.target.value)} className="w-full rounded-md p-3 bg-slate-800 border border-slate-700">
                      <option>Homo sapiens</option>
                      <option>Mus musculus</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Transcript (optional)</label>
                    <input value={transcript} onChange={e=>setTranscript(e.target.value)} placeholder="NM_... or leave blank" className="w-full rounded-md p-3 bg-slate-800 border border-slate-700" />
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(s => Math.max(1, s-1))} className="px-4 py-2 rounded-md bg-slate-700">Back</button>
                  <button onClick={() => setStep(s => Math.min(5, s+1))} className="px-4 py-2 rounded-md bg-slate-700">Next</button>
                  <button onClick={startDesign} className="ml-auto px-4 py-2 rounded-md bg-cyan-500 text-slate-900 font-semibold">Run Design</button>
                </div>
              </div>
            )}

            {mode === 'teaching' && (
              <div>
                <h4 className="text-slate-200 font-medium">Quick primer</h4>
                <p className="text-slate-400 mt-2">siRNA are short double-stranded RNAs that guide RISC to complementary mRNA sequences and induce degradation or translational repression. Use the stepper to go from concept → tools → experiment setup.</p>
                <div className="mt-4">
                  <button onClick={()=>setStep(2)} className="px-4 py-2 rounded-md bg-cyan-500 text-slate-900 font-semibold">Start Lesson</button>
                </div>
              </div>
            )}

            {mode === 'troubleshoot' && (
              <div>
                <h4 className="text-slate-200 font-medium">Troubleshooting Wizard</h4>
                <p className="text-slate-400 mt-2">Select common symptom and the assistant will guide you through checks.</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button className="py-2 px-3 bg-slate-700 rounded-md">Low knockdown</button>
                  <button className="py-2 px-3 bg-slate-700 rounded-md">High toxicity</button>
                  <button className="py-2 px-3 bg-slate-700 rounded-md">Inconsistent replicates</button>
                  <button className="py-2 px-3 bg-slate-700 rounded-md">Off-target phenotype</button>
                </div>
              </div>
            )}

          </section>

          <section className="mt-6">
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <h4 className="text-slate-200 font-semibold">Assistant Output</h4>
              <div className="mt-3 text-slate-300 min-h-[80px] p-3 rounded-md bg-slate-900 border border-slate-800">
                {loading ? 'Running...' : result ? <pre className="whitespace-pre-wrap text-sm">{result.text || JSON.stringify(result, null, 2)}</pre> : 'No output yet.'}
              </div>
            </div>
          </section>

        </main>

        <aside className="col-span-3">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
            <h4 className="text-cyan-200 font-semibold">Conversation</h4>
            <div className="mt-3 space-y-3 max-h-72 overflow-auto">
              {messages.length === 0 && <div className="text-slate-400 text-sm">No messages yet.</div>}
              {messages.map((m, i) => (
                <div key={i} className={`p-3 rounded-md ${m.role==='assistant' ? 'bg-slate-700 text-slate-100' : 'bg-slate-900 text-slate-200'}`}>
                  <div className="text-sm whitespace-pre-wrap">{m.content}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h4 className="text-cyan-200 font-semibold">Quick Glossary</h4>
            <ul className="mt-3 text-slate-300 text-sm space-y-2">
              <li><strong>siRNA</strong>: small interfering RNA</li>
              <li><strong>RISC</strong>: RNA-induced silencing complex</li>
              <li><strong>GC%</strong>: guanine-cytosine ratio</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

// ----- FILE: app/api/generate/route.js

'use server'

import { NextResponse } from 'next/server'

export async function POST(req) {
  const body = await req.json()
  // Basic server-side proxy to OpenAI. Requires env var OPENAI_API_KEY.
  // IMPORTANT: DO NOT expose OPENAI_API_KEY to the browser.

  const OPENAI_KEY = process.env.OPENAI_API_KEY
  if (!OPENAI_KEY) {
    return NextResponse.json({ error: 'OpenAI API key not configured on server.' }, { status: 500 })
  }

  // Build a prompt based on body.mode and inputs — keep it concise
  let prompt = ''
  if (body.mode === 'design') {
    prompt = `You are an siRNA design assistant. Gene=${body.gene} Species=${body.species} Transcript=${body.transcript}. Provide 3 candidate siRNAs, each with GC%, target position, and short rationale.`
  } else if (body.mode === 'teaching') {
    prompt = 'You are an siRNA tutor. Provide a short lesson.'
  } else if (body.mode === 'troubleshoot') {
    prompt = 'You are an siRNA troubleshooting assistant.'
  }

  try {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 600
      })
    })

    const data = await resp.json()
    const text = data.choices?.[0]?.message?.content || JSON.stringify(data)
    return NextResponse.json({ text })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
