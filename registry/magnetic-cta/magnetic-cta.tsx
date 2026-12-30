"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function MagneticCta() {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const [label, setLabel] = useState("Start building");

  return (
    <div className="grid min-h-[320px] w-full max-w-2xl place-items-center rounded-[28px] border border-zinc-200 bg-white p-8 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Pointer field</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">The button leans before you click.</h2>
        <motion.button
          ref={ref}
          type="button"
          style={{ x: springX, y: springY }}
          onMouseMove={(event) => {
            const rect = ref.current?.getBoundingClientRect();
            if (!rect) return;
            x.set((event.clientX - rect.left - rect.width / 2) * 0.35);
            y.set((event.clientY - rect.top - rect.height / 2) * 0.35);
          }}
          onMouseLeave={() => {
            x.set(0);
            y.set(0);
          }}
          onClick={() => setLabel((value) => (value === "Start building" ? "Queued" : "Start building"))}
          className="mt-8 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white dark:bg-white dark:text-[#1a0b08]"
        >
          {label}
        </motion.button>
      </div>
    </div>
  );
}

export default MagneticCta;
