import { VibeProfile } from "./gemini";

export type FontConfig = {
  heading: string;
  body: string;
  googleFontsUrl: string;
};

export const FONT_MAP: Record<VibeProfile["fontPairing"], FontConfig> = {
  "serif-elegant": {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Lora', Georgia, serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lora:wght@400;500&display=swap",
  },
  "mono-glitch": {
    heading: "'Space Mono', monospace",
    body: "'IBM Plex Mono', monospace",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
  "rounded-playful": {
    heading: "'Baloo 2', cursive",
    body: "'Nunito', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@400;600&display=swap",
  },
  "brutalist-condensed": {
    heading: "'Archivo Black', sans-serif",
    body: "'Archivo', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500&display=swap",
  },
  "retro-display": {
    heading: "'Righteous', cursive",
    body: "'Poppins', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Righteous&family=Poppins:wght@400;500&display=swap",
  },
  "minimal-grotesk": {
    heading: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500&display=swap",
  },
};

export function getFontConfig(
  fontPairing: VibeProfile["fontPairing"]
): FontConfig {
  return FONT_MAP[fontPairing] ?? FONT_MAP["minimal-grotesk"];
}
