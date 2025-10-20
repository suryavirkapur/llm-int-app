import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

type RequestBody = {
  text?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const {
      text = "Hello, how are you?",
      sourceLanguage = "English",
      targetLanguage = "Spanish",
    } = body;

    const { text: translatedText } = await generateText({
      model: openai("gpt-5"),
      prompt: `Translate the following text from ${sourceLanguage} to ${targetLanguage}:\n\n${text}`,
    });

    return NextResponse.json({ text: translatedText });
  } catch (error) {
    console.error("translation route error", error);
    return NextResponse.json(
      { error: "Unable to generate response. Please try again." },
      { status: 500 },
    );
  }
}
