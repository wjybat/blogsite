import { NextResponse } from "next/server";
import matter from "gray-matter";
import { getNoteSource } from "@/lib/content";
import { callLlm } from "@/lib/llm";

export const runtime = "nodejs";

type ArticleQuestionRequest = {
  slug?: string;
  question?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ArticleQuestionRequest;
    const slug = body.slug?.trim();
    const question = body.question?.trim();

    if (!slug || !question) {
      return NextResponse.json(
        { error: "Missing slug or question." },
        { status: 400 }
      );
    }

    const source = await getNoteSource(slug);
    const { content } = matter(source);
    const prompt = [
      "Answer the question using only the provided note content.",
      "If the note does not contain the answer, say so clearly.",
      "Note:",
      content,
      "Question:",
      question,
    ].join("\n\n");

    const { content: answer } = await callLlm([
      { role: "system", content: "You are a precise study assistant." },
      { role: "user", content: prompt },
    ]);

    return NextResponse.json({ answer });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
