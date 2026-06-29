"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STATUS = [
  "reading the room…",
  "mixing colors…",
  "writing your headline…",
  "almost there…",
];

export default function LoadingState() {
  const [si, setSi] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSi((i) => (i + 1) % STATUS.length), 700);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#060611] flex flex-col items-center justify-center relative overflow-hidden">

      {/* Slow-morphing background wash */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(ellipse at 30% 40%, rgba(124,58,237,0.18) 0%, transparent 65%), radial-gradient(ellipse at 70% 60%, rgba(14,165,233,0.1) 0%, transparent 65%)",
            "radial-gradient(ellipse at 70% 30%, rgba(124,58,237,0.18) 0%, transparent 65%), radial-gradient(ellipse at 30% 70%, rgba(236,72,153,0.1) 0%, transparent 65%)",
            "radial-gradient(ellipse at 50% 70%, rgba(124,58,237,0.18) 0%, transparent 65%), radial-gradient(ellipse at 50% 30%, rgba(14,165,233,0.1) 0%, transparent 65%)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-10">

        {/* Triple-ring spinner */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Outer ring */}
          <div
            className="spin-slow absolute inset-0 rounded-full"
            style={{ border: "1.5px solid rgba(139,92,246,0.35)", borderTopColor: "rgba(139,92,246,0.9)" }}
          />
          {/* Middle ring */}
          <div
            className="spin-rev absolute"
            style={{
              inset: 10,
              borderRadius: "50%",
              border: "1.5px solid rgba(14,165,233,0.25)",
              borderBottomColor: "rgba(14,165,233,0.9)",
            }}
          />
          {/* Inner dot */}
          <div className="relative w-3 h-3">
            <div className="absolute inset-0 rounded-full bg-violet-400 opacity-90" />
            <motion.div
              className="absolute inset-0 rounded-full bg-violet-400"
              animate={{ scale: [1, 2.5], opacity: [0.7, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Status text */}
        <div className="h-7 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={si}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="text-white/40 text-base text-center"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {STATUS[si]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Dot progress trail */}
        <div className="flex gap-1.5">
          {STATUS.map((_, i) => (
            <motion.div
              key={i}
              className="rounded-full bg-violet-500"
              animate={{ opacity: i <= si ? 1 : 0.15, scale: i === si ? 1.4 : 1 }}
              transition={{ duration: 0.3 }}
              style={{ width: 6, height: 6 }}
            />
          ))}
        </div>

        <motion.span
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-[10px] uppercase tracking-[0.35em] text-white/20"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          VIBE.EXE
        </motion.span>
      </div>
    </div>
  );
}
