import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

type RequestBody = {
  text?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const { text = "This is a long text that needs to be summarized." } = body;

    const { text: summarizedText } = await generateText({
      model: openai("gpt-5"),
      prompt: `Summarize the following text:\n\n${text}`,
    });

    return NextResponse.json({ text: summarizedText });
  } catch (error) {
    console.error("summarization route error", error);
    return NextResponse.json(
      { error: "Unable to generate response. Please try again." },
      { status: 500 },
    );
  }
}
