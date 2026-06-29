"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import VibeInput from "@/components/VibeInput";
import LoadingState from "@/components/LoadingState";
import VibeReveal from "@/components/VibeReveal";
import { VibeProfile } from "@/lib/gemini";

type AppState = "input" | "loading" | "reveal";

export default function Home() {
  const [state, setState] = useState<AppState>("input");
  const [vibe, setVibe] = useState<VibeProfile | null>(null);

  const handleSubmit = useCallback(async (mood: string) => {
    setState("loading");
    const loadStart = Date.now();

    try {
      const res = await fetch("/api/vibe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood }),
      });
      const data = await res.json();

      // Enforce minimum 1.5s loading to avoid instant flash
      const elapsed = Date.now() - loadStart;
      const remaining = Math.max(0, 1500 - elapsed);
      if (remaining > 0) {
        await new Promise((r) => setTimeout(r, remaining));
      }

      setVibe(data);
      setState("reveal");
    } catch {
      // Even on network error, transition gracefully
      const elapsed = Date.now() - loadStart;
      const remaining = Math.max(0, 1500 - elapsed);
      if (remaining > 0) {
        await new Promise((r) => setTimeout(r, remaining));
      }
      setState("input");
    }
  }, []);

  const handleReset = useCallback(() => {
    setState("input");
    setVibe(null);
  }, []);

  return (
    <main>
      <AnimatePresence mode="wait">
        {state === "input" && (
          <VibeInput key="input" onSubmit={handleSubmit} />
        )}
        {state === "loading" && <LoadingState key="loading" />}
        {state === "reveal" && vibe && (
          <VibeReveal key="reveal" vibe={vibe} onReset={handleReset} />
        )}
      </AnimatePresence>
    </main>
  );
}
