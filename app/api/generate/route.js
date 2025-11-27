import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const GEMINI_KEY = process.env.GEMINI_API_KEY;

    if (!GEMINI_KEY) {
      return NextResponse.json(
        { error: "Gemini API key not set." },
        { status: 500 }
      );
    }

    const { flow, step, title, content } = body;

    const prompt = `
You are an siRNA assistant.
User is at: flow="${flow}", step="${step}", title="${title}".
Base explanation: ${content}

Provide a clear, concise explanation suitable for a beginner researcher.
    `.trim();

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_KEY}`;

    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await resp.json();

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response from Gemini.";

    return NextResponse.json({ output: text });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
