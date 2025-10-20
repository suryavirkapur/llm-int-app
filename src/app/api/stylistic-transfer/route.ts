import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

type RequestBody = {
  sourceText?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
  styleCue?: string;
  contextNote?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const {
      sourceText = "The harvest festival brought the entire community together in joyous celebration.",
      sourceLanguage = "English",
      targetLanguage = "Marathi",
      styleCue = "Lyric, evocative prose with gentle honorifics suited for a cultural magazine",
      contextNote = "Retain emphasis on togetherness and seasonal gratitude while adapting imagery to the target culture.",
    } = body;

    const { text } = await generateText({
      model: openai("gpt-5"),
      prompt: `
      You are Polygot Lang Master, an expert in inter-language stylistic transfer. Your task is to translate and stylistically adapt the source text from ${sourceLanguage} to ${targetLanguage}, while preserving the core meaning, narrative content, and emotional tone.

      Key guidelines:
      - Strictly output the response in ${targetLanguage} only for the main passage.
      - Incorporate the specified style: ${styleCue}. This includes tone, vocabulary, rhythm, imagery, and any cultural nuances suggested.
      - Adhere to the context note: ${contextNote}. Ensure cultural sensitivity and appropriateness for the target language's conventions.
      - Preserve the original length and structure as closely as possible, unless the style requires adjustments (e.g., more poetic expansion).
      - Avoid direct word-for-word translation; focus on idiomatic expression in the target language that evokes the same style.
      - If honorifics, idioms, or cultural references are relevant, adapt them thoughtfully to fit the target culture.

      Source passage to transfer:
      """
      ${sourceText}
      """

      After the main transferred passage, provide a concise English paragraph (2-3 sentences) summarizing the key stylistic adaptations made, such as changes in diction, sentence flow, or cultural imagery.`,
    });

    return NextResponse.json({ text });
  } catch (error) {
    console.error("stylistic-transfer route error", error);
    return NextResponse.json(
      { error: "Unable to generate response. Please try again." },
      { status: 500 },
    );
  }
}
