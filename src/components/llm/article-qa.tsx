"use client";

import { useState } from "react";

type ArticleQaProps = {
  slug: string;
};

export default function ArticleQa({ slug }: ArticleQaProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk() {
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/llm/article", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, question }),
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
        <h3>Ask this note</h3>
      </header>
      <div className="panel-form">
        <input
          className="input"
          placeholder="Ask a question about this note..."
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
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
