import { NextResponse } from "next/server";
import { callLlm } from "@/lib/llm";

export const runtime = "nodejs";

type ChatRequest = {
  prompt?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;
    const prompt = body.prompt?.trim();

    if (!prompt) {
      return NextResponse.json({ error: "Missing prompt." }, { status: 400 });
    }

    const { content } = await callLlm([
      { role: "system", content: "You are a helpful general assistant." },
      { role: "user", content: prompt },
    ]);

    return NextResponse.json({ answer: content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
