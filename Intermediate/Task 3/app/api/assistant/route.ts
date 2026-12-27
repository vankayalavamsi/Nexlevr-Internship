import { NextResponse } from "next/server";
import { answerFromFaq } from "@/lib/assistant";

/**
 * AI helper — answers internship questions strictly from the short FAQ.
 * POST { question: string } → { answer, source: {id, q, index} | null, mode }
 * mode: "ai" (grounded LLM) | "faq" (direct FAQ fallback) | "none" (not covered)
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const question = typeof (body as { question?: unknown })?.question === "string"
    ? (body as { question: string }).question.trim()
    : "";

  if (question.length < 2 || question.length > 300) {
    return NextResponse.json(
      { error: "Ask a question between 2 and 300 characters." },
      { status: 400 },
    );
  }

  const reply = await answerFromFaq(question);
  return NextResponse.json(reply);
}
