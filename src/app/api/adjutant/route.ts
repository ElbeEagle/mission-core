import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt";

export async function POST(request: Request) {
  const body = (await request.json()) as { message?: string };
  const message = body.message?.trim();

  if (!message) {
    return NextResponse.json({ error: "message is required" }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      events: [],
      logLine: "OPENAI_API_KEY missing. Running local placeholder mode.",
    });
  }

  const result = await generateText({
    model: openai("gpt-5-mini"),
    system: SYSTEM_PROMPT,
    prompt: message,
    temperature: 0.2,
  });

  return NextResponse.json({
    rawText: result.text,
  });
}
