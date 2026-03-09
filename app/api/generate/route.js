import { NextResponse } from 'next/server'

// 强制动态渲染，避免 Next.js 静态缓存
export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const body = await req.json()
    const { messages, mode, step, formData } = body

    // 1. 获取 API Key
    const API_KEY = process.env.DEEPSEEK_API_KEY
    if (!API_KEY) {
      return NextResponse.json({ text: 'Error: Server API Key not configured.' }, { status: 500 })
    }

    // 2. 构建 System Prompt (根据 Mode 和 Flow 上下文)
    let systemInstruction = "You are Silence RNArchitect, an expert AI agent in RNAi and siRNA design."
    
    if (mode === 'design') {
      systemInstruction += `\nCurrent Mode: Design. Step: ${step}. User Data: ${JSON.stringify(formData)}.\nFocus on guiding the user through siRNA sequence selection, validation, and experimental parameters.`
    } else if (mode === 'troubleshoot') {
      systemInstruction += `\nCurrent Mode: Troubleshooting. Step: ${step}.\nAnalyze symptoms like low knockdown, toxicity, or off-target effects. Suggest logical checks.`
    } else if (mode === 'teaching') {
      systemInstruction += `\nCurrent Mode: Teaching. Step: ${step}.\nExplain concepts simply. Current topic level corresponds to step number.`
    } else if (mode === 'smart_search') {
      systemInstruction += `\nCurrent Mode: Smart Search.\nHelp find latest papers, news, or clinical trials about RNAi.`
    }

    // 3. 构建发送给 DeepSeek 的消息列表
    const apiMessages = [
      { role: "system", content: systemInstruction },
      ...messages
    ]

    // 4. 调用 DeepSeek API
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat", // 或者 "deepseek-coder"
        messages: apiMessages,
        stream: false,
        temperature: 0.7,
        max_tokens: 1000
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("DeepSeek API Error:", errorText)
      throw new Error(`DeepSeek API Error: ${response.status}`)
    }

    const data = await response.json()
    const aiText = data.choices?.[0]?.message?.content || "No response from AI."

    return NextResponse.json({ text: aiText })

  } catch (error) {
    console.error("Route Handler Error:", error)
    return NextResponse.json({ text: `System Error: ${error.message}` }, { status: 500 })
  }
}