# siRNA Tutor — Gemini Edition

A Next.js application that provides an interactive siRNA tutoring workflow
powered by Google's Gemini model.

## Local Setup

1. Clone the repo.
2. Create `.env.local` with:
   GEMINI_API_KEY=your_key_here
3. Install dependencies:
   npm install
4. Run locally:
   npm run dev
5. Open http://localhost:3000

## Deployment on Vercel

- Import the GitHub repo into Vercel.
- Add Environment Variable:
  GEMINI_API_KEY=your_key_here
- Deploy.

## Features

- Three master flows:
  - Beginner Teaching
  - siRNA Design
  - Troubleshooting
- Automatic Gemini-generated explanations for every step.
- Blue-white biotech UI design.
