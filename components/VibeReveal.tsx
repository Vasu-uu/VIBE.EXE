"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { VibeProfile } from "@/lib/gemini";
import { getFontConfig } from "@/lib/theme-maps";

type Props = { vibe: VibeProfile; onReset: () => void };
type LayoutProps = {
  vibe: VibeProfile;
  fonts: ReturnType<typeof getFontConfig>;
  onReset: () => void;
};

/* ─── SHARED RESET BUTTON ─────────────────────────────────────────────────── */
function ResetBtn({
  onReset,
  color,
  borderColor,
  font,
}: {
  onReset: () => void;
  color: string;
  borderColor: string;
  font: string;
}) {
  return (
    <motion.button
      id="try-another-vibe-btn"
      data-cursor="hover"
      data-cursor-label="Reset"
      onClick={onReset}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.93 }}
      style={{ color, border: `1.5px solid ${borderColor}30`, fontFamily: font }}
      className="px-6 py-3 rounded-full text-sm font-semibold hover:opacity-80 transition-all"
    >
      Try Another Vibe ↺
    </motion.button>
  );
}

/* ─── ROOT ────────────────────────────────────────────────────────────────── */
export default function VibeReveal({ vibe, onReset }: Props) {
  const fonts = getFontConfig(vibe.fontPairing);
  const { palette, layoutStyle } = vibe;
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    // Inject fonts
    const old = document.getElementById("vibe-fonts");
    if (old) old.remove();
    const link = document.createElement("link");
    link.id = "vibe-fonts";
    link.rel = "stylesheet";
    link.href = fonts.googleFontsUrl;
    document.head.appendChild(link);

    // Confetti burst
    (async () => {
      const confetti = (await import("canvas-confetti")).default;
      const colors = Object.values(palette);
      confetti({ particleCount: 130, spread: 90, origin: { y: 0.55 }, colors, scalar: 1.3, gravity: 0.75 });
      setTimeout(() => {
        confetti({ particleCount: 70, spread: 110, origin: { x: 0.08, y: 0.6 }, colors });
        confetti({ particleCount: 70, spread: 110, origin: { x: 0.92, y: 0.6 }, colors });
      }, 400);
    })();
  }, [vibe, fonts.googleFontsUrl, palette]);

  const cssVars = {
    "--bg": palette.background,
    "--surface": palette.surface,
    "--primary": palette.primary,
    "--accent": palette.accent,
    "--text": palette.text,
  } as React.CSSProperties;

  return (
    <motion.div
      style={{ ...cssVars, backgroundColor: palette.background, color: palette.text, minHeight: "100vh" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      {layoutStyle === "zen-minimal"       && <ZenMinimal       vibe={vibe} fonts={fonts} onReset={onReset} />}
      {layoutStyle === "cyberpunk-glow"    && <CyberpunkGlow    vibe={vibe} fonts={fonts} onReset={onReset} />}
      {layoutStyle === "pastel-dream"      && <PastelDream      vibe={vibe} fonts={fonts} onReset={onReset} />}
      {layoutStyle === "brutalist-bold"    && <BrutalistBold    vibe={vibe} fonts={fonts} onReset={onReset} />}
      {layoutStyle === "retro-wave"        && <RetroWave        vibe={vibe} fonts={fonts} onReset={onReset} />}
      {layoutStyle === "cozy-cottage"      && <CozyCottage      vibe={vibe} fonts={fonts} onReset={onReset} />}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   1. ZEN MINIMAL
   Ultra-sparse. Single column. Enormous headline. Thin hairlines. Breathing space.
   ══════════════════════════════════════════════════════════════════════════ */
function ZenMinimal({ vibe, fonts, onReset }: LayoutProps) {
  const { palette } = vibe;
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: palette.background, fontFamily: fonts.body }}
    >
      {/* Top bar */}
      <div
        className="w-full flex justify-between items-center px-8 py-6"
        style={{ borderBottom: `1px solid ${palette.text}10` }}
      >
        <span className="text-xs uppercase tracking-[0.35em] opacity-30" style={{ fontFamily: fonts.body, color: palette.text }}>
          VIBE.EXE
        </span>
        <span className="text-xs uppercase tracking-[0.35em] opacity-30" style={{ fontFamily: fonts.body, color: palette.text }}>
          {vibe.vibeName}
        </span>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-16 max-w-3xl mx-auto w-full">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="block text-5xl mb-8">{vibe.emoji}</span>
          <h1
            className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.08] tracking-tight mb-6"
            style={{ color: palette.primary, fontFamily: fonts.heading }}
          >
            {vibe.headline}
          </h1>
          <p
            className="text-lg opacity-55 max-w-lg mx-auto leading-relaxed"
            style={{ color: palette.text }}
          >
            {vibe.subheadline}
          </p>
        </motion.div>

        {/* Hairline divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 mb-16"
          style={{ height: 1, backgroundColor: palette.accent, transformOrigin: "left" }}
        />

        {/* Affirmations — vertical, left-accented */}
        <div className="w-full space-y-10 mb-16">
          {vibe.affirmations.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.16, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-6 items-start"
            >
              <div
                className="flex-shrink-0 mt-1 w-[2px] h-6"
                style={{ backgroundColor: palette.accent, opacity: 0.6 }}
              />
              <p className="text-lg opacity-70 leading-snug" style={{ color: palette.text }}>
                {line}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            data-cursor="hover"
            style={{
              backgroundColor: palette.primary,
              color: palette.background,
              fontFamily: fonts.body,
            }}
            className="px-8 py-3 rounded-full font-semibold text-sm hover:opacity-80 transition-opacity"
          >
            {vibe.cta}
          </button>
          <ResetBtn onReset={onReset} color={palette.text} borderColor={palette.text} font={fonts.body} />
        </motion.div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   2. CYBERPUNK GLOW
   Dark. Neon glow. Scanlines. Glitch accents. Horizontal marquee affirmations.
   ══════════════════════════════════════════════════════════════════════════ */
function CyberpunkGlow({ vibe, fonts, onReset }: LayoutProps) {
  const { palette } = vibe;
  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* Scanlines */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.6) 3px, rgba(255,255,255,0.6) 4px)",
        }}
      />

      {/* Corner neon glow orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: palette.primary }} />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-15"
        style={{ backgroundColor: palette.accent }} />

      <div className="relative z-20 flex-1 flex flex-col justify-between px-8 sm:px-14 py-12">

        {/* Header row */}
        <div className="flex justify-between items-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.4em] opacity-40"
            style={{ color: palette.accent, fontFamily: fonts.body }}>
            // VIBE.EXE
          </span>
          <span className="text-xs uppercase tracking-widest opacity-30"
            style={{ color: palette.text, fontFamily: fonts.body }}>
            {vibe.emoji} {vibe.vibeName}
          </span>
        </div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[clamp(2.5rem,8vw,6rem)] font-bold uppercase leading-tight mb-4 break-words"
            style={{
              color: palette.primary,
              fontFamily: fonts.heading,
              textShadow: `0 0 30px ${palette.primary}70, 0 0 80px ${palette.primary}30`,
            }}
          >
            {vibe.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-base max-w-lg opacity-60"
            style={{ color: palette.text, fontFamily: fonts.body }}
          >
            {vibe.subheadline}
          </motion.p>
        </motion.div>

        {/* Marquee ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="overflow-hidden py-4 mb-10"
          style={{ borderTop: `1px solid ${palette.accent}30`, borderBottom: `1px solid ${palette.accent}30` }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="flex gap-16 whitespace-nowrap"
          >
            {[...vibe.affirmations, ...vibe.affirmations, ...vibe.affirmations, ...vibe.affirmations].map((a, i) => (
              <span key={i} className="text-sm font-medium" style={{ color: palette.text, fontFamily: fonts.body }}>
                <span style={{ color: palette.accent, marginRight: 8 }}>▸</span>
                {a}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom row */}
        <div className="flex flex-wrap gap-4">
          <button
            data-cursor="hover"
            style={{
              background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})`,
              color: palette.background,
              fontFamily: fonts.body,
              boxShadow: `0 0 28px ${palette.primary}50`,
            }}
            className="px-8 py-3 font-bold text-sm uppercase tracking-widest hover:opacity-80 transition-all"
          >
            {vibe.cta}
          </button>
          <ResetBtn onReset={onReset} color={palette.text} borderColor={palette.accent} font={fonts.body} />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   3. PASTEL DREAM
   Soft, dreamy. Blurred blob BG. Frosted glass affirmation cards. Rounded.
   ══════════════════════════════════════════════════════════════════════════ */
function PastelDream({ vibe, fonts, onReset }: LayoutProps) {
  const { palette } = vibe;
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-3xl opacity-50"
          style={{ backgroundColor: palette.accent }}
        />
        <motion.div
          animate={{ x: [0, -15, 0], y: [0, 15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full blur-3xl opacity-40"
          style={{ backgroundColor: palette.primary }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: palette.surface }}
        />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-7xl block mb-6"
          >
            {vibe.emoji}
          </motion.span>
          <p className="text-xs uppercase tracking-[0.3em] mb-3 opacity-50"
            style={{ color: palette.accent, fontFamily: fonts.body }}>
            {vibe.vibeName}
          </p>
          <h1
            className="text-[clamp(2rem,6vw,3.5rem)] font-bold leading-tight mb-4"
            style={{ color: palette.primary, fontFamily: fonts.heading }}
          >
            {vibe.headline}
          </h1>
          <p className="text-base opacity-60 leading-relaxed"
            style={{ color: palette.text, fontFamily: fonts.body }}>
            {vibe.subheadline}
          </p>
        </motion.div>

        {/* Glass affirmation cards */}
        <div className="space-y-3 mb-10">
          {vibe.affirmations.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.14, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: `${palette.surface}bb`,
                border: `1px solid ${palette.accent}30`,
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
              className="p-5 rounded-2xl text-center"
            >
              <p className="text-base font-medium" style={{ color: palette.text, fontFamily: fonts.body }}>
                {line}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <button
            data-cursor="hover"
            style={{
              backgroundColor: palette.primary,
              color: palette.background,
              fontFamily: fonts.body,
              boxShadow: `0 8px 24px ${palette.primary}40`,
            }}
            className="px-8 py-3 rounded-full font-semibold text-base hover:opacity-85 transition-all"
          >
            {vibe.cta}
          </button>
          <ResetBtn onReset={onReset} color={palette.text} borderColor={palette.text} font={fonts.body} />
        </motion.div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   4. BRUTALIST BOLD
   Zero mercy. Thick borders. No rounded corners. Oversized stacked type.
   ══════════════════════════════════════════════════════════════════════════ */
function BrutalistBold({ vibe, fonts, onReset }: LayoutProps) {
  const { palette } = vibe;
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: palette.background }}
    >
      {/* Top bar */}
      <div
        className="flex justify-between items-center px-6 py-4"
        style={{ borderBottom: `4px solid ${palette.primary}` }}
      >
        <span className="text-xs font-black uppercase tracking-widest"
          style={{ color: palette.accent, fontFamily: fonts.heading }}>
          VIBE.EXE ✦
        </span>
        <span className="text-xs font-bold uppercase tracking-widest"
          style={{ color: palette.text, fontFamily: fonts.body }}>
          {vibe.vibeName.toUpperCase()} {vibe.emoji}
        </span>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">
        {/* Left — main content */}
        <div className="flex flex-col justify-between p-8 sm:p-12" style={{ borderRight: `4px solid ${palette.primary}` }}>

          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(3rem,10vw,7rem)] font-black uppercase leading-none mb-8 break-words"
            style={{ color: palette.primary, fontFamily: fonts.heading }}
          >
            {vibe.headline}
          </motion.h1>

          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-base font-medium mb-8 max-w-md"
              style={{ color: palette.text, fontFamily: fonts.body }}
            >
              {vibe.subheadline}
            </motion.p>

            {/* Stacked affirmation blocks */}
            {vibe.affirmations.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                style={{
                  borderLeft: `6px solid ${i === 0 ? palette.primary : i === 1 ? palette.accent : palette.text + "60"}`,
                  backgroundColor: i % 2 === 0 ? palette.surface : "transparent",
                }}
                className="px-6 py-4 mb-0"
              >
                <p className="text-base font-black uppercase" style={{ color: palette.text, fontFamily: fonts.heading }}>
                  {line}
                </p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <button
                data-cursor="hover"
                style={{
                  backgroundColor: palette.accent,
                  color: palette.background,
                  fontFamily: fonts.heading,
                  border: `4px solid ${palette.primary}`,
                }}
                className="px-8 py-4 font-black uppercase text-sm tracking-widest hover:opacity-80 transition-all"
              >
                {vibe.cta}
              </button>
              <ResetBtn onReset={onReset} color={palette.text} borderColor={palette.primary} font={fonts.body} />
            </motion.div>
          </div>
        </div>

        {/* Right — big emoji column */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden lg:flex flex-col items-center justify-center p-12"
          style={{ borderBottom: `4px solid ${palette.primary}`, minWidth: 180, backgroundColor: palette.surface }}
        >
          <span className="text-[8rem] leading-none select-none">{vibe.emoji}</span>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: `4px solid ${palette.primary}`, backgroundColor: palette.surface }}
        className="px-6 py-3 flex justify-between items-center"
      >
        <span className="text-[10px] uppercase tracking-widest opacity-40" style={{ color: palette.text, fontFamily: fonts.body }}>
          © VIBE.EXE
        </span>
        <span className="text-[10px] uppercase tracking-widest opacity-40" style={{ color: palette.text, fontFamily: fonts.body }}>
          Powered by Gemini AI
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   5. RETRO WAVE
   Perspective grid floor. Sunset sky gradient. Diagonal shapes. Numbered badges.
   ══════════════════════════════════════════════════════════════════════════ */
function RetroWave({ vibe, fonts, onReset }: LayoutProps) {
  const { palette } = vibe;
  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* Sunset gradient sky */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${palette.background} 0%, ${palette.surface} 55%, ${palette.background} 100%)`,
        }}
      />

      {/* Horizontal neon lines — horizon */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          bottom: "8%",
          height: "42%",
          backgroundImage: `repeating-linear-gradient(
            180deg,
            transparent,
            transparent 22px,
            ${palette.accent}25 22px,
            ${palette.accent}25 23px
          )`,
          transform: "perspective(500px) rotateX(40deg)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)",
        }}
      />

      {/* Vertical neon lines — converging */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          bottom: "8%",
          height: "42%",
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 48px,
            ${palette.primary}18 48px,
            ${palette.primary}18 49px
          )`,
          transform: "perspective(500px) rotateX(40deg)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)",
        }}
      />

      {/* Diagonal accent shape top-right */}
      <div
        className="absolute top-0 right-0 w-40 h-full opacity-[0.08] pointer-events-none"
        style={{
          background: `linear-gradient(160deg, ${palette.accent}, transparent)`,
          clipPath: "polygon(100% 0, 30% 0, 100% 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-16">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] uppercase tracking-[0.5em] mb-3 opacity-60"
          style={{ color: palette.accent, fontFamily: fonts.body }}
        >
          ◈ {vibe.vibeName} ◈
        </motion.p>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-6xl mb-6"
        >
          {vibe.emoji}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-center mb-4 leading-tight"
          style={{
            color: palette.primary,
            fontFamily: fonts.heading,
            textShadow: `0 0 40px ${palette.primary}50`,
          }}
        >
          {vibe.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-base text-center opacity-60 mb-12 max-w-md"
          style={{ color: palette.text, fontFamily: fonts.body }}
        >
          {vibe.subheadline}
        </motion.p>

        {/* Numbered retro badges */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl mb-12">
          {vibe.affirmations.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
              style={{
                border: `1.5px solid ${palette.accent}50`,
                backgroundColor: `${palette.surface}cc`,
                backdropFilter: "blur(10px)",
              }}
              className="flex-1 px-5 py-5 rounded-lg"
            >
              <span
                className="block text-xs font-black mb-2"
                style={{ color: palette.accent, fontFamily: fonts.heading, letterSpacing: "0.15em" }}
              >
                0{i + 1}
              </span>
              <p className="text-sm leading-snug" style={{ color: palette.text, fontFamily: fonts.body }}>
                {line}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            data-cursor="hover"
            style={{
              backgroundColor: palette.primary,
              color: palette.background,
              fontFamily: fonts.body,
              boxShadow: `0 0 30px ${palette.primary}50`,
            }}
            className="px-8 py-3 rounded-lg font-semibold hover:opacity-80 transition-all"
          >
            {vibe.cta}
          </button>
          <ResetBtn onReset={onReset} color={palette.text} borderColor={palette.accent} font={fonts.body} />
        </motion.div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   6. COZY COTTAGE
   Warm. Tactile. Dot texture. Slightly rotated cards. Soft shadows. Organic.
   ══════════════════════════════════════════════════════════════════════════ */
function CozyCottage({ vibe, fonts, onReset }: LayoutProps) {
  const { palette } = vibe;
  const rotations = [-1.2, 0.7, -0.6];
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      {/* Dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(${palette.text} 1.5px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Corner warm glows */}
      <div className="pointer-events-none absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: palette.accent }} />
      <div className="pointer-events-none absolute bottom-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: palette.primary }} />

      <div className="relative z-10 w-full max-w-md">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-10"
        >
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 250, damping: 18 }}
            className="block text-8xl mb-5"
          >
            {vibe.emoji}
          </motion.span>
          <p className="text-[10px] uppercase tracking-[0.35em] mb-3 opacity-50"
            style={{ color: palette.accent, fontFamily: fonts.body }}>
            {vibe.vibeName}
          </p>
          <h1
            className="text-[clamp(2rem,6vw,3.5rem)] font-bold leading-tight mb-3"
            style={{ color: palette.primary, fontFamily: fonts.heading }}
          >
            {vibe.headline}
          </h1>
          <p className="text-base opacity-60 leading-relaxed"
            style={{ color: palette.text, fontFamily: fonts.body }}>
            {vibe.subheadline}
          </p>
        </motion.div>

        {/* Affirmation cards — slightly rotated */}
        <div className="space-y-4 mb-10">
          {vibe.affirmations.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: rotations[i] }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6, type: "spring", stiffness: 180 }}
              style={{
                backgroundColor: palette.surface,
                boxShadow: `5px 5px 0 ${palette.accent}35`,
                border: `1px solid ${palette.accent}20`,
              }}
              className="px-6 py-5 rounded-2xl"
            >
              <p style={{ color: palette.text, fontFamily: fonts.heading }} className="text-base">
                ✿ {line}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <button
            data-cursor="hover"
            style={{
              backgroundColor: palette.primary,
              color: palette.background,
              fontFamily: fonts.heading,
              boxShadow: `4px 4px 0 ${palette.accent}`,
            }}
            className="px-8 py-3 rounded-xl font-bold hover:opacity-80 transition-all"
          >
            {vibe.cta}
          </button>
          <ResetBtn onReset={onReset} color={palette.text} borderColor={palette.primary} font={fonts.body} />
        </motion.div>
      </div>
    </div>
  );
}
