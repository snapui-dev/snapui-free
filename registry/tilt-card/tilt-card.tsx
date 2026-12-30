"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";

export function TiltCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [12, -12]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-14, 14]), { stiffness: 180, damping: 18 });
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.28), transparent 42%)`;
  const [pressed, setPressed] = useState(false);

  return (
    <div className="grid min-h-[360px] w-full max-w-xl place-items-center rounded-[28px] border border-zinc-200 bg-white p-8 dark:border-white/10 dark:bg-[#0b0d12]" style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onMouseMove={(event) => {
          const rect = ref.current?.getBoundingClientRect();
          if (!rect) return;
          px.set((event.clientX - rect.left) / rect.width);
          py.set((event.clientY - rect.top) / rect.height);
        }}
        onMouseLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        onClick={() => setPressed((value) => !value)}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-sm cursor-pointer overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0d12] p-6 text-zinc-100 shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
      >
        <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} />
        <p className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200/80">Tilt card</p>
        <h2 className="relative mt-3 text-2xl font-semibold tracking-[-0.03em]">The surface follows the pointer.</h2>
        <p className="relative mt-2 text-sm leading-6 text-zinc-400">Move across the card. A highlight tracks the cursor, then the card settles.</p>
        <div className="relative mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300">
          <span>Pro Lifetime · $49</span>
          <span>{pressed ? "Selected" : "Click to select"}</span>
        </div>
      </motion.div>
    </div>
  );
}

export default TiltCard;
