"use client";

import { useState } from "react";
import Link from "next/link";

type SearchResult = {
  slug: string;
  title: string;
  summary: string;
  reason?: string;
};

export default function SearchPanel() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/llm/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Search failed.");
      }
      setResults(data.results ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <header className="panel-header">
        <h3>Semantic search</h3>
      </header>
      <div className="panel-form">
        <input
          className="input"
          placeholder="Search notes..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button className="button" onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
      {error ? <p className="panel-error">{error}</p> : null}
      <div className="panel-results">
        {results.map((result) => (
          <article key={result.slug} className="panel-result">
            <Link href={`/blog/${result.slug}`} className="link">
              {result.title}
            </Link>
            <p>{result.summary}</p>
            {result.reason ? <p className="hint">{result.reason}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
