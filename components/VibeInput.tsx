"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CYCLING_MOODS = [
  "just got dumped and it's raining...",
  "3am deadline panic mode...",
  "beach sunset with best friends...",
  "monday morning, barely surviving...",
  "fell in love with a stranger on the train...",
  "just landed my dream job...",
  "cozy sunday, nowhere to be...",
  "existential dread but make it cute...",
];

const QUICK_VIBES = [
  { label: "🌅 beach sunset with friends", value: "beach sunset with friends" },
  { label: "⚡ 3am coding deadline panic", value: "3am coding deadline panic" },
  { label: "🌧 cozy sunday morning rain", value: "cozy sunday morning rain" },
];

type Props = { onSubmit: (mood: string) => void };

export default function VibeInput({ onSubmit }: Props) {
  const [mood, setMood] = useState("");
  const [moodIndex, setMoodIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const t = setInterval(() => setMoodIndex((i) => (i + 1) % CYCLING_MOODS.length), 3000);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = (value: string) => {
    if (value.trim()) onSubmit(value.trim());
  };

  return (
    <div className="relative min-h-screen bg-[#060611] flex flex-col items-center justify-center px-5 overflow-hidden">

      {/* ── Aurora background blobs ──────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="aurora-1 absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full opacity-[0.12]"
          style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
        />
        <div
          className="aurora-2 absolute -bottom-40 -right-20 w-[600px] h-[600px] rounded-full opacity-[0.09]"
          style={{ background: "radial-gradient(circle, #0ea5e9, transparent 70%)" }}
        />
        <div
          className="aurora-3 absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #ec4899, transparent 70%)" }}
        />
      </div>

      {/* ── Grid lines ───────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center gap-0">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col items-center"
        >
          <div className="flex items-baseline gap-1 select-none">
            <span
              className="text-[clamp(4rem,12vw,7rem)] font-black leading-none tracking-tighter text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              VIBE
            </span>
            {/* Glitch .EXE */}
            <span className="relative text-[clamp(2rem,6vw,3.5rem)] font-black leading-none tracking-tighter">
              {/* Base */}
              <span
                className="relative z-10"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  background: "linear-gradient(135deg, #a855f7, #38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                .EXE
              </span>
              {/* Glitch layer 1 */}
              <span
                aria-hidden
                className="glitch-layer-1 absolute inset-0 z-20"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  color: "#00ffcc",
                  WebkitTextFillColor: "#00ffcc",
                }}
              >
                .EXE
              </span>
              {/* Glitch layer 2 */}
              <span
                aria-hidden
                className="glitch-layer-2 absolute inset-0 z-20"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  color: "#ff00ff",
                  WebkitTextFillColor: "#ff00ff",
                }}
              >
                .EXE
              </span>
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-2 text-sm uppercase tracking-[0.35em] text-white/30"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            mood → aesthetic engine
          </motion.p>
        </motion.div>

        {/* Cycling placeholder tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mb-5 h-6 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={moodIndex}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="text-center text-sm text-white/25 italic"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              e.g. "{CYCLING_MOODS[moodIndex]}"
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Input card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          {/* Gradient border wrapper */}
          <div className="relative rounded-2xl p-[1.5px]" style={{
            backgroundImage: focused
              ? "linear-gradient(135deg, #7c3aed, #0ea5e9, #ec4899, #7c3aed)"
              : "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))",
            backgroundSize: "300% 300%",
            transition: "background-image 0.4s",
          }}>
            {focused && (
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-60 blur-md"
                style={{ background: "linear-gradient(135deg, #7c3aed40, #0ea5e940, #ec489940)" }}
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
            <div
              className="relative rounded-[14px] overflow-hidden"
              style={{ background: "rgba(10,8,22,0.9)", backdropFilter: "blur(20px)" }}
            >
              <textarea
                ref={textareaRef}
                id="mood-input"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Describe your mood, day, or feeling..."
                rows={3}
                className="w-full bg-transparent px-6 pt-5 pb-3 text-white text-lg placeholder-white/15 resize-none focus:outline-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(mood);
                  }
                }}
              />
              {/* Bottom bar inside card */}
              <div className="flex items-center justify-between px-6 pb-4 pt-1">
                <span className="text-[11px] text-white/15" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {mood.length > 0 ? `${mood.length} chars` : "↵ enter to submit"}
                </span>
                <motion.button
                  type="button"
                  id="reveal-vibe-btn"
                  data-cursor="hover"
                  data-cursor-label="Reveal"
                  onClick={() => handleSubmit(mood)}
                  disabled={!mood.trim()}
                  whileHover={{ scale: mood.trim() ? 1.04 : 1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden px-5 py-2 rounded-xl font-semibold text-sm transition-all disabled:opacity-25"
                  style={{
                    background: mood.trim()
                      ? "linear-gradient(135deg, #7c3aed, #ec4899)"
                      : "rgba(255,255,255,0.06)",
                    color: "white",
                    fontFamily: "'Space Grotesk', sans-serif",
                    boxShadow: mood.trim() ? "0 0 20px rgba(124,58,237,0.4)" : "none",
                    transition: "all 0.3s",
                  }}
                >
                  Reveal My Vibe ✦
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick vibes */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="w-full mt-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span
              className="text-[10px] uppercase tracking-[0.3em] text-white/25"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Quick Vibes
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {QUICK_VIBES.map((v) => (
              <button
                key={v.value}
                id={`quick-${v.value.replace(/\s+/g, "-")}`}
                data-cursor="hover"
                onClick={() => handleSubmit(v.value)}
                className="chip-hover px-4 py-2 rounded-full border border-white/[0.08] text-white/40 text-sm hover:text-white/80 hover:border-white/20 transition-all duration-200"
                style={{ fontFamily: "'Inter', sans-serif", backdropFilter: "blur(8px)" }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-[10px] uppercase tracking-[0.3em] text-white/15"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Powered by Gemini · Every vibe unique
        </motion.p>
      </div>
    </div>
  );
}
