"use client";

import { useEffect, useState } from "react";

const STATS = [
  { label: "Blocks", value: 104, suffix: "" },
  { label: "Free flagships", value: 19, suffix: "" },
  { label: "Install time", value: 12, suffix: "s" },
  { label: "Uptime", value: 99, suffix: "%" },
];

export function StatsBand() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / 700);
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="w-full max-w-3xl rounded-[28px] border border-zinc-200 bg-white p-6 text-zinc-900 dark:border-white/10 dark:bg-[#0b0d12] dark:text-zinc-100">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">Stats band</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">Numbers that land with the section.</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="font-mono text-3xl font-semibold tracking-tight">
              {Math.round(stat.value * progress)}
              {stat.suffix}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsBand;
