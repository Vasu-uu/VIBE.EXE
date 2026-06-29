import { NextRequest, NextResponse } from "next/server";
import { SYSTEM_PROMPT, VIBE_SCHEMA } from "@/lib/gemini";
import { FALLBACK_VIBES } from "@/lib/fallbacks";

export async function POST(req: NextRequest) {
  const { mood } = await req.json();
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: "user", parts: [{ text: mood }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: VIBE_SCHEMA,
            temperature: 0.9,
          },
        }),
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) throw new Error("Gemini request failed");
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    const vibe = JSON.parse(text);
    if (!vibe?.palette || !vibe?.headline) throw new Error("Malformed vibe");
    return NextResponse.json(vibe);
  } catch {
    const fallback =
      FALLBACK_VIBES[Math.floor(Math.random() * FALLBACK_VIBES.length)];
    return NextResponse.json(fallback);
  }
}
