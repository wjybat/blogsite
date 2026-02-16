"use client";

import { useState } from "react";

type SummaryPanelProps = {
  slug: string;
};

export default function SummaryPanel({ slug }: SummaryPanelProps) {
  const [summary, setSummary] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  async function handleSummarize() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/llm/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Failed to summarize.");
      }
      setSummary(data.summary ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <header className="panel-header">
        <h3>Instant summary</h3>
        <button className="button" onClick={handleSummarize} disabled={loading}>
          {loading ? "Summarizing..." : "Generate"}
        </button>
      </header>
      {error ? <p className="panel-error">{error}</p> : null}
      {summary ? <pre className="panel-output">{summary}</pre> : null}
    </section>
  );
}
