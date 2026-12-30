"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const LINES = ["Interfaces that look lit", "from the inside."];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%";

function scrambleToward(target: string, progress: number) {
  return target
    .split("")
    .map((char, index) => {
      if (char === " ") return " ";
      if (index / target.length < progress) return char;
      return GLYPHS[(index * 7 + Math.floor(progress * 20)) % GLYPHS.length];
    })
    .join("");
}

export function TextScrambleReveal() {
  const [progress, setProgress] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / 1400);
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hover]);

  return (
    <div className="w-full max-w-2xl rounded-[28px] border border-zinc-200 bg-white p-8 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Reveal</p>
      <button type="button" onMouseEnter={() => setHover((value) => !value)} className="mt-4 block text-left">
        {LINES.map((line) => (
          <motion.span key={line} className="block text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            {scrambleToward(line, progress)}
          </motion.span>
        ))}
      </button>
      <p className="mt-4 max-w-md text-sm leading-6 text-zinc-500">Hover the headline to replay the resolve. Reduced motion still lands on the final words.</p>
      <button
        type="button"
        onClick={() => setHover((value) => !value)}
        className="mt-5 rounded-full border border-zinc-200 px-3 py-1.5 text-sm dark:border-white/10"
      >
        Replay scramble
      </button>
    </div>
  );
}

export default TextScrambleReveal;
