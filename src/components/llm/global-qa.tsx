"use client";

import { useState } from "react";

export default function GlobalQa() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk() {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/llm/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Failed to answer.");
      }
      setAnswer(data.answer ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <header className="panel-header">
        <h3>Freeform Q&A</h3>
      </header>
      <div className="panel-form">
        <input
          className="input"
          placeholder="Ask anything..."
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
        />
        <button className="button" onClick={handleAsk} disabled={loading}>
          {loading ? "Thinking..." : "Ask"}
        </button>
      </div>
      {error ? <p className="panel-error">{error}</p> : null}
      {answer ? <pre className="panel-output">{answer}</pre> : null}
    </section>
  );
}
