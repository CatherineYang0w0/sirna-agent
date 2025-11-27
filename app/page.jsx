"use client";
import { useState, useEffect } from "react";

const FLOWS = {
  teaching: {
    label: "Beginner Teaching Flow",
    steps: [
      { title: "Understand RNAi Basics", content: "Intro to RNAi, siRNA, Dicer, RISC and target mRNA." },
      { title: "Identify Research Goal", content: "Define your disease, phenotype, or pathway." },
      { title: "Find Target Gene", content: "Use NCBI Gene or Ensembl to locate transcripts." },
      { title: "Select Transcript Region", content: "Understand CDS, UTRs, isoforms, off-target risks." },
      { title: "Prepare for siRNA Design", content: "Collect sequence or gene ID." }
    ]
  },
  design: {
    label: "siRNA Design Master Flow",
    steps: [
      { title: "Input Gene or Sequence", content: "Provide gene symbol or FASTA." },
      { title: "Check Transcripts", content: "Check isoforms and coding regions." },
      { title: "Use Design Tools", content: "Guide use of Eurofins / ThermoFisher." },
      { title: "Evaluate Candidate siRNAs", content: "GC%, off-target scoring, seed region rules." },
      { title: "Output Final siRNA", content: "Summarize selected siRNAs." }
    ]
  },
  troubleshooting: {
    label: "Troubleshooting Flow",
    steps: [
      { title: "Define the Problem", content: "Low KD? Cytotoxicity? Off-target effects?" },
      { title: "Collect Context", content: "Cell line, confluency, reagent, dose, incubation." },
      { title: "Match Known Scenarios", content: "Compare to curated troubleshooting dataset." },
      { title: "Recommend Fix", content: "Provide prioritized troubleshooting steps." },
      { title: "Validate", content: "qPCR, Western, rescue experiments." }
    ]
  }
};

export default function Home() {
  const [flow, setFlow] = useState("teaching");
  const [step, setStep] = useState(0);
  const current = FLOWS[flow];
  const stepInfo = current.steps[step];

  const [gptOutput, setGptOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchAI() {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flow, step, title: stepInfo.title, content: stepInfo.content })
      });
      const data = await res.json();
      setGptOutput(data.output);
    } catch (err) {
      setGptOutput("Error fetching AI output.");
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchAI();
  }, [flow, step]);

  return (
    <div className="min-h-screen flex bg-white text-gray-900">
      <aside className="w-64 bg-blue-50 border-r p-6">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">siRNA Tutor</h1>
        <nav className="space-y-4">
          {Object.keys(FLOWS).map((key) => (
            <button
              key={key}
              onClick={() => { setFlow(key); setStep(0); }}
              className={`w-full text-left px-4 py-2 rounded-lg shadow-sm 
                ${flow === key ? "bg-blue-600 text-white" : "bg-white hover:bg-blue-100"}`}
            >
              {FLOWS[key].label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h2 className="text-3xl font-semibold text-blue-800 mb-3">{current.label}</h2>
        <p className="mb-8 text-gray-600">Step {step + 1} of {current.steps.length}</p>

        <div className="bg-white border shadow-lg rounded-lg p-8 max-w-4xl">
          <h3 className="text-2xl font-bold text-blue-700 mb-4">{stepInfo.title}</h3>
          <p className="text-gray-700 text-lg mb-6">{stepInfo.content}</p>

          <div className="border rounded-lg p-4 bg-blue-50 shadow-inner">
            <h4 className="text-lg text-blue-700 font-semibold mb-2">AI Guidance</h4>
            <div className="whitespace-pre-wrap text-gray-800 min-h-[80px]">
              {loading ? "Loading..." : gptOutput}
            </div>
          </div>
        </div>

        <div className="mt-10 flex space-x-4">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="px-6 py-3 bg-white border rounded-lg hover:bg-gray-100 disabled:opacity-40"
          >
            Back
          </button>

          <button
            onClick={() => setStep(Math.min(current.steps.length - 1, step + 1))}
            disabled={step === current.steps.length - 1}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
