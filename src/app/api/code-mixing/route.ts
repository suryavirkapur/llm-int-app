import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

type MixLevel = "light" | "balanced" | "rich";

type RequestBody = {
  theme?: string;
  baseLanguage?: string;
  mixLanguage?: string;
  mixLevel?: MixLevel;
};

const levelGuidance: Record<MixLevel, string> = {
  light:
    "Mostly use the base language with only key nouns or phrases borrowed from the mix language.",
  balanced:
    "Blend both languages evenly and transition smoothly between them within sentences.",
  rich: "Aggressively mix both languages, borrowing idioms and sentence fragments freely while keeping meaning clear.",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const {
      theme = "Planning a weekend trip",
      baseLanguage = "Hindi",
      mixLanguage = "English",
      mixLevel = "balanced",
    } = body;

    const guidance = levelGuidance[mixLevel];

    const { text } = await generateText({
      model: openai("gpt-5"),
      prompt: `Your name is Polygot Lang Master. You are an expert in controlled Hindi-English code-mixing.
Create a short paragraph about "${theme}".
Base language: ${baseLanguage}.
Secondary language for code-mixing: ${mixLanguage}.
Code-mixing density: ${mixLevel}.
Guidance: ${guidance}
Provide the output in the blended language. After the paragraph, add a bullet list showing two notable code-mixed phrases along with brief explanations in English.`,
    });

    return NextResponse.json({ text });
  } catch (error) {
    console.error("code-mixing route error", error);
    return NextResponse.json(
      { error: "Unable to generate response. Please try again." },
      { status: 500 },
    );
  }
}
