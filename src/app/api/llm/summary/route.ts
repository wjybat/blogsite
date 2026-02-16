import { NextResponse } from "next/server";
import matter from "gray-matter";
import { getNoteSource } from "@/lib/content";
import { callLlm } from "@/lib/llm";

export const runtime = "nodejs";

type SummaryRequest = {
  slug?: string;
  content?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SummaryRequest;
    let source = body.content ?? "";

    if (body.slug) {
      source = await getNoteSource(body.slug);
    }

    if (!source.trim()) {
      return NextResponse.json(
        { error: "Missing content or slug." },
        { status: 400 }
      );
    }

    const { content } = matter(source);
    const prompt = [
      "Summarize the note in 5 to 7 bullet points.",
      "Be concise and highlight key concepts.",
      content,
    ].join("\n\n");

    const { content: summary } = await callLlm([
      { role: "system", content: "You are a helpful study assistant." },
      { role: "user", content: prompt },
    ]);

    return NextResponse.json({ summary });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
