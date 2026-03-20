"use client";
import { useState } from "react";

export default function Home() {
  const [questionType, setQuestionType] = useState("");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    if (!questionType || !input.trim()) return;

    setLoading(true);
    setOutput("");

    setTimeout(() => {
      setOutput(
        `Clinical Question Type: ${questionType}\n\nSummary:\n${input}\n\nSuggested next step: Structure this into a focused clinical question (e.g., PICO format) and evaluate the appropriate evidence hierarchy.`
      );
      setLoading(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center p-10">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Clinical Decision Dashboard
        </h1>

        <h2 className="text-lg font-semibold mb-4">
          🔎 Qual é o tipo da sua dúvida clínica?
        </h2>

        <div className="space-y-2 mb-6">
          {[
            "Terapêutica",
            "Diagnóstica",
            "Prognóstica",
            "Segurança",
            "Etiológica",
          ].map((type) => (
            <label key={type} className="flex items-center space-x-2">
              <input
                type="radio"
                name="questionType"
                value={type}
                onChange={(e) => setQuestionType(e.target.value)}
                className="accent-blue-600"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>

        <h2 className="text-lg font-semibold mb-2">
          📝 Descreva sua dúvida clínica:
        </h2>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Descreva o paciente, contexto clínico e sua dúvida..."
          className="w-full h-32 border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleAnalyze}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Analisando..." : "Analisar Caso"}
        </button>

        <div className="mt-6 p-4 bg-gray-100 rounded-lg min-h-[100px] whitespace-pre-line">
          {output && <p className="text-gray-800">{output}</p>}
        </div>
      </div>
    </main>
  );
}