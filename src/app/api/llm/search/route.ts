import { NextResponse } from "next/server";
import { getPublicNotes } from "@/lib/content";
import { callLlm } from "@/lib/llm";

export const runtime = "nodejs";

type SearchRequest = {
  query?: string;
};

type SearchResult = {
  slug: string;
  title: string;
  summary: string;
  reason?: string;
};

function safeJsonParse(input: string) {
  try {
    return JSON.parse(input) as SearchResult[];
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SearchRequest;
    const query = body.query?.trim();

    if (!query) {
      return NextResponse.json({ error: "Missing query." }, { status: 400 });
    }

    const notes = await getPublicNotes();
    const catalog = notes
      .map(
        (note) =>
          `- ${note.slug} | ${note.title} | ${note.summary} | ${note.tags.join(", ")}`
      )
      .join("\n");

    const prompt = [
      "Given the query and catalog, return a JSON array of up to 5 results.",
      "Each result should include slug, title, summary, and reason.",
      "Only return JSON and no extra text.",
      "Query:",
      query,
      "Catalog:",
      catalog,
    ].join("\n\n");

    const { content } = await callLlm([
      { role: "system", content: "You are a search ranking assistant." },
      { role: "user", content: prompt },
    ]);

    const parsed = safeJsonParse(content);
    if (parsed) {
      return NextResponse.json({ results: parsed });
    }

    const fallback = notes
      .filter(
        (note) =>
          note.title.toLowerCase().includes(query.toLowerCase()) ||
          note.summary.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 5)
      .map((note) => ({
        slug: note.slug,
        title: note.title,
        summary: note.summary,
        reason: "Matched by keyword fallback.",
      }));

    return NextResponse.json({ results: fallback });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
