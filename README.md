<div align="center">
  <img src="public/logo.png" alt="VIBE.EXE Logo" width="160" />
  <h1>✦ VIBE.EXE</h1>
  <p><strong>Mood → Aesthetic Engine</strong></p>
  <p>Type one sentence about how you feel. Get a fully restyled one-page mini-site back.</p>
  <br/>
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" />
  <img src="https://img.shields.io/badge/Gemini-2.5_Flash-blue?style=flat-square&logo=google" />
  <img src="https://img.shields.io/badge/Framer_Motion-purple?style=flat-square" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel" />
</div>

---

VIBE.EXE sends your mood to Gemini AI, which returns a structured "vibe profile" (color palette, font pairing, layout style, headline copy, affirmations, CTA, emoji). The app then animates into a completely different visual identity — every single time.

---

## ✨ Features

- **AI-generated aesthetics** — Gemini 2.5 Flash returns a structured JSON vibe profile every time
- **6 distinct layout variants** — zen-minimal, cyberpunk-glow, pastel-dream, brutalist-bold, retro-wave, cozy-cottage — structurally different, not just recolored
- **Custom cursor** — 3-layer spring cursor (ambient glow → lagging ring → instant dot with `mix-blend-difference`)
- **Glitch .EXE title** — layered CSS clip-path animation on the landing logo
- **Aurora background** — 3 slowly drifting radial gradient blobs + subtle grid overlay
- **Glassmorphism input** — animated gradient border that glows on focus
- **Confetti burst** — fires in the revealed palette's exact colors on every reveal
- **Google Fonts per vibe** — each font pairing injects only its needed fonts at reveal time
- **Bulletproof fallback** — 3 pre-baked vibes ensure the demo never visibly breaks if the API fails
- **Server-side API** — Gemini key never reaches the client bundle

---

## 🗂 Project Structure

```
vibe-exe/
├── app/
│   ├── page.tsx              # State machine: input | loading | reveal
│   ├── layout.tsx            # Root layout, CustomCursor, Google Fonts preconnect
│   ├── globals.css           # Tailwind v4, cursor hide, grain texture, all keyframes
│   └── api/
│       └── vibe/
│           └── route.ts      # POST /api/vibe — Gemini call, 8s timeout, auto-fallback
├── components/
│   ├── CustomCursor.tsx      # 3-layer spring cursor with hover detection
│   ├── VibeInput.tsx         # Landing page: aurora bg, glitch title, glassmorphism input
│   ├── LoadingState.tsx      # Triple-ring spinner, morphing bg, cycling status text
│   └── VibeReveal.tsx        # All 6 layout variants + confetti burst + font injection
├── lib/
│   ├── gemini.ts             # SYSTEM_PROMPT, VIBE_SCHEMA constants, VibeProfile type
│   ├── theme-maps.ts         # fontPairing enum → Google Fonts URL + CSS font-family
│   └── fallbacks.ts          # 3 complete hardcoded vibe objects (safety net)
├── .env.local                # GEMINI_API_KEY (gitignored)
├── next.config.ts            # devIndicators: false
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Gemini API key

Open `.env.local` and replace the placeholder:

```env
GEMINI_API_KEY=your_actual_key_here
```

Get a free key at [aistudio.google.com](https://aistudio.google.com/app/apikey).

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🎨 Vibe Schema

Gemini returns a structured JSON object matching this schema on every request:

| Field | Type | Description |
|---|---|---|
| `vibeName` | `string` | 2–4 word evocative name |
| `palette.background` | `hex` | Page background color |
| `palette.surface` | `hex` | Card / surface color |
| `palette.primary` | `hex` | Headlines + buttons |
| `palette.accent` | `hex` | Highlights + borders |
| `palette.text` | `hex` | Body text |
| `textMode` | `"light" \| "dark"` | Contrast mode |
| `fontPairing` | enum (6 values) | Heading + body font pair |
| `layoutStyle` | enum (6 values) | Which layout variant to render |
| `headline` | `string` | < 9 words |
| `subheadline` | `string` | < 16 words |
| `affirmations` | `string[3]` | Exactly 3 punchy lines, < 8 words each |
| `cta` | `string` | < 4 words |
| `emoji` | `string` | Single emoji |

---

## 🔤 Font Pairings

| Enum value | Heading | Body |
|---|---|---|
| `serif-elegant` | Playfair Display | Lora |
| `mono-glitch` | Space Mono | IBM Plex Mono |
| `rounded-playful` | Baloo 2 | Nunito |
| `brutalist-condensed` | Archivo Black | Archivo |
| `retro-display` | Righteous | Poppins |
| `minimal-grotesk` | Space Grotesk | Inter |

---

## 🖼 Layout Variants

| Enum value | Character |
|---|---|
| `zen-minimal` | Huge centered headline, hairline dividers, left-accented vertical affirmations |
| `cyberpunk-glow` | Neon text-shadow, scanline overlay, horizontal scrolling marquee ticker |
| `pastel-dream` | Animated blobs, frosted-glass affirmation cards, soft rounded corners |
| `brutalist-bold` | Hard 4px borders, no rounded corners, stacked type blocks, emoji side column |
| `retro-wave` | Perspective grid horizon, floating emoji, numbered retro badges |
| `cozy-cottage` | Dot texture, warm corner glows, slightly rotated affirmation cards |

---

## 🛡 Fallback System

If the Gemini API call fails (network error, timeout > 8s, malformed response), the server returns one of 3 pre-baked vibe objects at random from `lib/fallbacks.ts`:

- **Golden Hour Reverie** — cozy-cottage / serif-elegant
- **Midnight Grid Panic** — cyberpunk-glow / mono-glitch  
- **Soft Cloud Float** — pastel-dream / rounded-playful

The client never sees an error — it always gets a fully styled reveal.

---

## 🖱 Custom Cursor

Three concentric layers, each with different spring physics:

| Layer | Size | Spring | Effect |
|---|---|---|---|
| Ambient glow | 120px | `stiffness: 120` | Purple radial gradient, slowest |
| Ring | 36px | `stiffness: 280` | Hollow circle, mid lag |
| Dot | 8px | `stiffness: 2000` | Instant, `mix-blend-difference` |

On hover over `button`, `a`, or `[data-cursor]` elements: ring scales 1.8×, turns purple, glows. On click: dot shrinks to 0.4×, ring collapses to 0.6×.

Add `data-cursor-label="text"` to any element to show a floating label next to the cursor.

---

## ⚙️ Tech Stack

| | |
|---|---|
| Framework | Next.js 16, App Router, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Confetti | canvas-confetti |
| AI | Google Gemini 2.5 Flash (`gemini-2.5-flash`) |
| Fonts | Google Fonts (loaded per-vibe at reveal time) |
| Deploy | Vercel |

---

## 🚢 Deploy to Vercel

```bash
npx vercel --prod
```

In your Vercel project settings → Environment Variables, add:

```
GEMINI_API_KEY = your_actual_key_here
```

---

## 📝 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ Yes | Google AI Studio API key. Without it, all requests fall back to pre-baked vibes. |

---

*Built with ✦ and a little bit of chaos.*
