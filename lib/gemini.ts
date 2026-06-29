export const SYSTEM_PROMPT = `You are the aesthetic engine behind an app called VIBE.EXE. The user will
send you one or two sentences describing their current mood, day, or
feeling — often casual or slangy. Translate that feeling into a complete
visual and verbal identity package for a one-page website that embodies
that exact vibe.

Rules:
- Be bold and specific. Avoid generic results — go for evocative, slightly
  surreal combinations (e.g. '3am deadline panic' might mean acid green,
  near-black, and a glitchy mono font, not a calm blue).
- The palette must have strong contrast between background and text colors.
- Pick fontPairing and layoutStyle ONLY from the enum lists in the schema —
  never invent new values outside them.
- affirmations must be exactly 3 short punchy lines, under 8 words each,
  written in the voice of that vibe.
- headline under 9 words. subheadline under 16 words. cta under 4 words.
- Output must match the schema exactly. No prose, no markdown fences.`;

export const VIBE_SCHEMA = {
  type: "object",
  properties: {
    vibeName: {
      type: "string",
      description: "2-4 word evocative name for this vibe",
    },
    palette: {
      type: "object",
      properties: {
        background: { type: "string", description: "hex color" },
        surface: { type: "string", description: "hex color, for cards" },
        primary: {
          type: "string",
          description: "hex color, for headline/buttons",
        },
        accent: { type: "string", description: "hex color, for highlights" },
        text: { type: "string", description: "hex color, for body text" },
      },
      required: ["background", "surface", "primary", "accent", "text"],
    },
    textMode: { type: "string", enum: ["light", "dark"] },
    fontPairing: {
      type: "string",
      enum: [
        "serif-elegant",
        "mono-glitch",
        "rounded-playful",
        "brutalist-condensed",
        "retro-display",
        "minimal-grotesk",
      ],
    },
    layoutStyle: {
      type: "string",
      enum: [
        "zen-minimal",
        "cyberpunk-glow",
        "pastel-dream",
        "brutalist-bold",
        "retro-wave",
        "cozy-cottage",
      ],
    },
    headline: { type: "string" },
    subheadline: { type: "string" },
    affirmations: {
      type: "array",
      items: { type: "string" },
      minItems: 3,
      maxItems: 3,
    },
    cta: { type: "string" },
    emoji: { type: "string", description: "a single emoji capturing the vibe" },
  },
  required: [
    "vibeName",
    "palette",
    "textMode",
    "fontPairing",
    "layoutStyle",
    "headline",
    "subheadline",
    "affirmations",
    "cta",
    "emoji",
  ],
};

export type VibeProfile = {
  vibeName: string;
  palette: {
    background: string;
    surface: string;
    primary: string;
    accent: string;
    text: string;
  };
  textMode: "light" | "dark";
  fontPairing:
    | "serif-elegant"
    | "mono-glitch"
    | "rounded-playful"
    | "brutalist-condensed"
    | "retro-display"
    | "minimal-grotesk";
  layoutStyle:
    | "zen-minimal"
    | "cyberpunk-glow"
    | "pastel-dream"
    | "brutalist-bold"
    | "retro-wave"
    | "cozy-cottage";
  headline: string;
  subheadline: string;
  affirmations: [string, string, string];
  cta: string;
  emoji: string;
};
