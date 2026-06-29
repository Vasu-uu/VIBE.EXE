"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [label, setLabel] = useState("");
  const rafRef = useRef<number>(0);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  // Dot follows instantly
  const dotX = useSpring(mx, { stiffness: 2000, damping: 80 });
  const dotY = useSpring(my, { stiffness: 2000, damping: 80 });

  // Ring follows with elastic lag
  const ringX = useSpring(mx, { stiffness: 280, damping: 28 });
  const ringY = useSpring(my, { stiffness: 280, damping: 28 });

  // Outer glow follows even slower
  const glowX = useSpring(mx, { stiffness: 120, damping: 22 });
  const glowY = useSpring(my, { stiffness: 120, damping: 22 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        mx.set(e.clientX);
        my.set(e.clientY);
        if (!visible) setVisible(true);
      });

      const el = e.target as HTMLElement;
      const interactive = el.closest("button, a, [data-cursor]");
      setHovered(!!interactive);
      setLabel(interactive?.getAttribute("data-cursor-label") ?? "");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown  = () => setClicked(true);
    const onUp    = () => setClicked(false);

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, [mx, my, visible]);

  return (
    <>
      {/* Outer ambient glow — slowest */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9994] rounded-full"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          width: 120,
          height: 120,
          background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
        }}
        animate={{ opacity: visible ? (hovered ? 1 : 0.6) : 0, scale: hovered ? 1.6 : clicked ? 0.7 : 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Ring — medium lag */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9995]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 1.8 : clicked ? 0.6 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: hovered
              ? "1.5px solid rgba(168,85,247,0.9)"
              : "1.5px solid rgba(255,255,255,0.35)",
            boxShadow: hovered
              ? "0 0 16px rgba(168,85,247,0.5), inset 0 0 8px rgba(168,85,247,0.1)"
              : "none",
            transition: "border-color 0.2s, box-shadow 0.2s",
          }}
        />
      </motion.div>

      {/* Center dot — fastest */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9996] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: clicked ? 0.4 : hovered ? 1.8 : 1,
        }}
        transition={{ duration: 0.12 }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: "white",
          }}
        />
      </motion.div>

      {/* Cursor label */}
      {label && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[9996]"
          style={{
            x: ringX,
            y: ringY,
            translateX: "16px",
            translateY: "-50%",
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: visible ? 1 : 0, scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          <span
            className="text-[10px] font-semibold uppercase tracking-widest text-white/70 whitespace-nowrap"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {label}
          </span>
        </motion.div>
      )}
    </>
  );
}
