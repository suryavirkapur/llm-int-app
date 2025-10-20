import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";

type FormalityLevel = "intimate" | "casual" | "formal" | "professional";

type RequestBody = {
  topic?: string;
  audienceContext?: string;
  language?: string;
  formality?: FormalityLevel;
};

const levelGuidance: Record<FormalityLevel, string> = {
  intimate:
    "Use deeply familiar honorifics or pronouns reserved for close family or loved ones. Keep sentences short and affectionate.",
  casual:
    "Use relaxed, everyday speech you would use with friends or close colleagues. Allow colloquialisms while staying respectful.",
  formal:
    "Maintain polite address forms, respectful pronouns, and complete sentences suitable for elders or formal gatherings.",
  professional:
    "Use highly respectful address, business-appropriate vocabulary, and honorifics befitting corporate or official communication.",
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const {
      topic = "Introduce yourself",
      audienceContext = "A new acquaintance",
      language = "Hindi",
      formality = "formal",
    } = body;

    const guidance = levelGuidance[formality];

    const { text } = await generateText({
      model: openai("gpt-5"),
      system: `You are Polygot Lang Master, an expert linguistic assistant specializing in controllable formality levels in ${language}. Always generate responses that precisely match the specified formality guidelines, using appropriate honorifics, pronouns, vocabulary, and sentence structures tailored to the cultural and social context of the language.`,
      prompt: `Topic: "${topic}"

Audience/Context: ${audienceContext}

Formality Level: ${formality}

Follow these guidelines strictly: ${guidance}

Generate a single, concise response in ${language} addressing the topic for the given audience and formality. After the response, add a one-sentence English gloss explaining the key formality choices made, such as specific honorifics or phrasing adjustments.`,
    });

    return NextResponse.json({ text });
  } catch (error) {
    console.error("formality route error", error);
    return NextResponse.json(
      { error: "Unable to generate response. Please try again." },
      { status: 500 },
    );
  }
}
