'use client'
import React, { useState, useEffect, useRef } from 'react'
import { BookOpen, Search, PenTool, AlertTriangle, Send, MessageSquare, ChevronRight, CheckCircle } from 'lucide-react'

// --- 配置区域：根据 JSON Flow 定义步骤 ---
const FLOW_CONFIG = {
  design: {
    title: "siRNA Design Workflow",
    steps: [
      { id: 1, title: "Input Targets" },
      { id: 2, title: "Validation" },
      { id: 3, title: "Process Design" },
      { id: 4, title: "Output Candidates" },
      { id: 5, title: "Exp. Setup" }
    ],
    description: "Design validated siRNA sequences for your gene targets."
  },
  teaching: {
    title: "Interactive Tutor",
    steps: [
      { id: 1, title: "Concept Basics" },
      { id: 2, title: "Mechanism" },
      { id: 3, title: "Applications" },
      { id: 4, title: "Quiz" }
    ],
    description: "Learn RNAi concepts from basics to advanced applications."
  },
  smart_search: {
    title: "Smart Search & News",
    steps: [
      { id: 1, title: "Intent Analysis" },
      { id: 2, title: "Query & Filter" },
      { id: 3, title: "Results Review" }
    ],
    description: "Retrieve latest RNAi news or validate findings with trusted sources."
  },
  troubleshoot: {
    title: "Troubleshooting Wizard",
    steps: [
      { id: 1, title: "Symptom Check" },
      { id: 2, title: "Diagnostic" },
      { id: 3, title: "Solution Plan" }
    ],
    description: "Analyze failed experiments and suggest fixes."
  }
}

// 模拟的 Glossary 数据 (来自你的 glossary.json 概念)
const GLOSSARY_DATA = [
  { term: "siRNA", def: "Small interfering RNA, 20-25bp double-stranded RNA." },
  { term: "Knockdown", def: "The reduction of gene expression." },
  { term: "Off-target", def: "Unintended silencing of genes other than the target." },
  { term: "RISC", def: "RNA-induced silencing complex." },
  { term: "Transfection", def: "Process of introducing nucleic acids into cells." }
]

export default function Page() {
  // --- State Management ---
  const [mode, setMode] = useState('design') 
  const [currentStep, setCurrentStep] = useState(1)
  
  // Design Flow Inputs
  const [designForm, setDesignForm] = useState({
    gene: '',
    species: 'Homo sapiens',
    transcript: '',
    accession: ''
  })

  // Chat & Data State
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am Silence RNArchitect. Select a mode on the left to get started.' }
  ])
  const [loading, setLoading] = useState(false)
  const chatEndRef = useRef(null)

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // --- Handlers ---

  const handleModeChange = (newMode) => {
    setMode(newMode)
    setCurrentStep(1)
    // Optional: Add a system message when mode changes
    setMessages(prev => [...prev, { 
      role: 'system', 
      content: `Switched to **${FLOW_CONFIG[newMode].title}**. ${FLOW_CONFIG[newMode].description}` 
    }])
  }

  const handleSendMessage = async (textOverride = null) => {
    const text = textOverride || chatInput
    if (!text.trim()) return

    // 1. User Message
    const userMsg = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setChatInput('')
    setLoading(true)

    // 2. Call API (DeepSeek)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg], // Send context
          mode: mode,
          step: currentStep,
          formData: designForm // Context for the AI
        })
      })

      if (!res.ok) throw new Error('API Error')
      
      const data = await res.json()
      const aiMsg = { role: 'assistant', content: data.text }
      setMessages(prev => [...prev, aiMsg])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Could not connect to the agent. Please check your network or API key.' }])
    } finally {
      setLoading(false)
    }
  }

  const handleStarterClick = (prompt) => {
    handleSendMessage(prompt)
  }

  // --- Render Functions for Center Column ---

  const renderStepper = () => {
    const config = FLOW_CONFIG[mode]
    return (
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-700 -z-0 rounded-full"></div>
        {config.steps.map((s, idx) => {
          const isActive = s.id === currentStep
          const isCompleted = s.id < currentStep
          return (
            <div key={s.id} className="relative z-10 flex flex-col items-center group cursor-pointer" onClick={() => setCurrentStep(s.id)}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-4 ${
                isActive ? 'bg-cyan-500 border-slate-800 text-slate-900 scale-110' : 
                isCompleted ? 'bg-cyan-900 border-slate-800 text-cyan-400' : 'bg-slate-800 border-slate-700 text-slate-500'
              }`}>
                {isCompleted ? <CheckCircle size={16} /> : s.id}
              </div>
              <span className={`absolute top-12 text-xs font-medium whitespace-nowrap ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                {s.title}
              </span>
            </div>
          )
        })}
      </div>
    )
  }

  const renderStepContent = () => {
    // This function returns the "GUI" for the current step
    
    // --- DESIGN MODE UI ---
    if (mode === 'design') {
      if (currentStep === 1) {
        return (
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 space-y-4">
            <h3 className="text-lg font-medium text-cyan-100 mb-2">Step 1: Target Definition</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Gene Symbol</label>
                <input 
                  type="text" 
                  value={designForm.gene}
                  onChange={(e) => setDesignForm({...designForm, gene: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                  placeholder="e.g. TP53, GAPDH"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Species</label>
                <select 
                  value={designForm.species}
                  onChange={(e) => setDesignForm({...designForm, species: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                >
                  <option value="Homo sapiens">Homo sapiens (Human)</option>
                  <option value="Mus musculus">Mus musculus (Mouse)</option>
                  <option value="Rattus norvegicus">Rattus norvegicus (Rat)</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm text-slate-400 mb-1">Accession / Transcript ID (Optional)</label>
                <input 
                  type="text" 
                  value={designForm.transcript}
                  onChange={(e) => setDesignForm({...designForm, transcript: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                  placeholder="e.g. NM_000546"
                />
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button 
                onClick={() => setCurrentStep(2)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                Start Validation <ChevronRight size={16}/>
              </button>
            </div>
          </div>
        )
      }
      if (currentStep === 2) {
        return (
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center py-10">
            <div className="animate-spin w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-slate-300">Validating Gene ID and fetching transcripts...</p>
            <div className="mt-6 flex justify-center gap-3">
               <button onClick={() => setCurrentStep(1)} className="text-sm text-slate-500 hover:text-white">Back</button>
               <button onClick={() => setCurrentStep(3)} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded text-sm">Simulate Success</button>
            </div>
          </div>
        )
      }
      // Fallback for other steps
      return (
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex flex-col items-center justify-center min-h-[200px] text-slate-400">
           <PenTool size={32} className="mb-3 opacity-50"/>
           <p>Interface for <strong>{FLOW_CONFIG.design.steps.find(s=>s.id===currentStep)?.title}</strong> is ready for implementation.</p>
           <button onClick={() => setCurrentStep(s => Math.min(s+1, 5))} className="mt-4 text-cyan-400 hover:underline">Next Step Demo</button>
        </div>
      )
    }

    // --- TROUBLESHOOT MODE UI ---
    if (mode === 'troubleshoot') {
       if (currentStep === 1) {
         return (
           <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
             <h3 className="text-lg font-medium text-cyan-100 mb-4">What seems to be the problem?</h3>
             <div className="grid grid-cols-2 gap-3">
               {['No Knockdown (0-10%)', 'Low Knockdown (20-50%)', 'High Toxicity / Cell Death', 'Off-target Phenotypes', 'Inconsistent Replicates'].map((issue) => (
                 <button 
                   key={issue}
                   onClick={() => {
                     handleSendMessage(`I have a problem with: ${issue}. Help me troubleshoot.`);
                     setCurrentStep(2);
                   }}
                   className="p-4 bg-slate-900 hover:bg-slate-700 border border-slate-600 rounded-lg text-left text-sm transition-all hover:border-cyan-500/50"
                 >
                   {issue}
                 </button>
               ))}
             </div>
           </div>
         )
       }
    }

    // --- GENERIC FALLBACK UI ---
    return (
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex flex-col items-center justify-center min-h-[200px] text-slate-400">
        <p className="mb-4">Current Mode: {FLOW_CONFIG[mode].title}</p>
        <p className="text-sm">Use the chat below to interact with the AI for this step.</p>
        <button 
          onClick={() => setCurrentStep(prev => prev + 1)}
          className="mt-4 bg-slate-700 px-4 py-2 rounded-lg text-sm hover:bg-slate-600"
        >
          Skip to Next Step
        </button>
      </div>
    )
  }

  // --- Main Layout ---
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* 1. Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-slate-900 font-bold">S</div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-100">Silence <span className="text-cyan-400">RNArchitect</span></h1>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-12 gap-8 h-[calc(100vh-4rem)]">
        
        {/* 2.1 Left Sidebar: Modes & Starters */}
        <aside className="col-span-3 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          
          {/* Mode Selection */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">Workflows</h2>
            <button onClick={() => handleModeChange('smart_search')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${mode === 'smart_search' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
              <Search size={18} /> Smart Search
            </button>
            <button onClick={() => handleModeChange('teaching')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${mode === 'teaching' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
              <BookOpen size={18} /> Teaching
            </button>
            <button onClick={() => handleModeChange('design')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${mode === 'design' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
              <PenTool size={18} /> Design
            </button>
            <button onClick={() => handleModeChange('troubleshoot')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${mode === 'troubleshoot' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/50' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
              <AlertTriangle size={18} /> Troubleshoot
            </button>
          </div>

          {/* Conversation Starters */}
          <div className="mt-4">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">Quick Starters</h2>
            <div className="space-y-2">
              <div onClick={() => handleStarterClick("Design siRNA for TP53 targeting the CDS region.")} className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-400 hover:border-cyan-500/30 hover:text-cyan-100 cursor-pointer transition-colors">
                Design siRNA for TP53
              </div>
              <div onClick={() => handleStarterClick("Explain the mechanism of RISC loading.")} className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-400 hover:border-cyan-500/30 hover:text-cyan-100 cursor-pointer transition-colors">
                Teach me: RISC Loading
              </div>
              <div onClick={() => handleStarterClick("My knockdown efficiency is only 20%. What could be wrong?")} className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-400 hover:border-cyan-500/30 hover:text-cyan-100 cursor-pointer transition-colors">
                Troubleshoot: Low Knockdown
              </div>
              <div onClick={() => handleStarterClick("Search for latest RNAi delivery methods 2024.")} className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-400 hover:border-cyan-500/30 hover:text-cyan-100 cursor-pointer transition-colors">
                News: Delivery Methods
              </div>
            </div>
          </div>
        </aside>

        {/* 2.2 Center: Main Workspace */}
        <main className="col-span-6 flex flex-col h-full">
          
          {/* Top: Stepper & Mode Info */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">{FLOW_CONFIG[mode].title}</h2>
            <p className="text-slate-400 text-sm mb-6">{FLOW_CONFIG[mode].description}</p>
            {renderStepper()}
          </div>

          {/* Middle: Step Specific Content (Scrollable) */}
          <div className="flex-1 overflow-y-auto mb-6 custom-scrollbar pr-2">
             {renderStepContent()}
             
             {/* Chat Interface (Integrated at bottom of center) */}
             <div className="mt-6 bg-slate-900 rounded-xl border border-slate-800 flex flex-col flex-1 min-h-[400px]">
                {/* Chat Output */}
                <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[400px]">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                        m.role === 'user' 
                          ? 'bg-cyan-600 text-white rounded-br-none' 
                          : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                      }`}>
                         {m.role === 'assistant' && <div className="text-xs font-bold text-cyan-400 mb-1">Silence RNArchitect</div>}
                         <div className="whitespace-pre-wrap">{m.content}</div>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-slate-800 rounded-2xl p-4 text-sm text-slate-400 flex items-center gap-2">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-75"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-150"></div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-slate-800 bg-slate-900/50 rounded-b-xl">
                  <div className="relative">
                    <input 
                      type="text" 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask follow-up questions or provide details..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                    />
                    <button 
                      onClick={() => handleSendMessage()}
                      disabled={loading || !chatInput.trim()}
                      className="absolute right-2 top-2 p-1.5 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 disabled:opacity-50 disabled:hover:bg-cyan-600 transition-colors"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
             </div>
          </div>
        </main>

        {/* 2.3 Right Sidebar: History & Glossary */}
        <aside className="col-span-3 flex flex-col gap-6 h-full overflow-hidden">
          
          {/* History Panel (Simplified) */}
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 flex-1 overflow-y-auto custom-scrollbar">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <MessageSquare size={14}/> Recent Activity
            </h3>
            <div className="space-y-3">
              {messages.filter(m => m.role === 'user').slice(-5).reverse().map((m, i) => (
                <div key={i} className="text-xs p-2 rounded bg-slate-800/50 border border-slate-800 text-slate-400 truncate hover:text-slate-200 hover:border-slate-700 transition-all cursor-pointer">
                  {m.content}
                </div>
              ))}
              {messages.filter(m => m.role === 'user').length === 0 && (
                <p className="text-xs text-slate-600 italic">No history yet.</p>
              )}
            </div>
          </div>

          {/* Quick Glossary */}
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 h-1/2 overflow-y-auto custom-scrollbar">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Quick Glossary</h3>
             <div className="space-y-3">
               {GLOSSARY_DATA.map((item, i) => (
                 <div key={i} className="group">
                   <div className="text-cyan-400 text-sm font-medium mb-0.5 group-hover:underline cursor-help">{item.term}</div>
                   <div className="text-xs text-slate-500 leading-relaxed">{item.def}</div>
                 </div>
               ))}
             </div>
          </div>

        </aside>

      </div>
    </div>
  )
}